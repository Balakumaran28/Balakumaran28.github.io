"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Code2, Network, ShieldCheck } from "lucide-react";
import type {
  FrameEntry,
  ModalPayload,
  PaperItem,
  RepoFetchStatus,
  ViewId,
} from "../src/types/portfolio";
import { fetchPublicRepos, type GitHubRepo, getRepoCategory } from "../lib/github";

import competitions from "../src/data/competitions.json";
import awards from "../src/data/awards.json";
import internships from "../src/data/internships.json";
import education from "../src/data/education.json";
import certifications from "../src/data/certifications.json";
import skills from "../src/data/skills.json";
import ieee from "../src/data/ieee.json";

// Modular Component Architecture
import {
  HUD,
  MenuPanel,
  FloorLabel,
  Door,
  HeroFloor,
  FloorWithDoors,
  ContactFloor,
  Frames,
  Balcony,
  RoomView,
  DetailModal,
  TrophyModal,
} from "../src/components";
import { sound } from "../src/lib/audio";

const asset = (path: string) => `/${path.replace(/^\//, "")}`;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HomePage() {
  const [view, setView] = useState<ViewId>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [trophyOpen, setTrophyOpen] = useState(false);
  const [selectedPaper, setSelectedPaper] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalPayload | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [repoStatus, setRepoStatus] = useState<RepoFetchStatus>("idle");
  const [repoError, setRepoError] = useState("");
  const [projectCategory, setProjectCategory] = useState<string>("all");
  const [projectPage, setProjectPage] = useState<number>(1);

  // Sound toggle handler
  const handleToggleSound = (enabled: boolean) => {
    setSoundOn(enabled);
    sound.setEnabled(enabled);
    if (enabled) {
      sound.playTrophyChime();
    }
  };

  // Lock body scroll when a modal, trophy drawer, or room overlay is active
  useEffect(() => {
    if (!view && !modal && !trophyOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [view, modal, trophyOpen]);

  // Hierarchical Escape key listener
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (modal) {
          sound.playClick();
          setModal(null);
        } else if (trophyOpen) {
          sound.playClick();
          setTrophyOpen(false);
        } else if (view) {
          sound.playClick();
          setView(null);
        } else if (menuOpen) {
          sound.playClick();
          setMenuOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view, modal, trophyOpen, menuOpen]);

  // Fetch GitHub repos on opening projects balcony
  useEffect(() => {
    if (view !== "projects" || repoStatus !== "loading") return;
    fetchPublicRepos()
      .then((items) => {
        setRepos(items);
        setRepoStatus("ready");
      })
      .catch((error: Error) => {
        setRepoError(error.message);
        setRepoStatus("error");
      });
  }, [view, repoStatus]);

  const refreshRepos = () => {
    setRepoStatus("loading");
    setRepoError("");
    fetchPublicRepos(true)
      .then((items) => {
        setRepos(items);
        setRepoStatus("ready");
      })
      .catch((error: Error) => {
        setRepoError(error.message);
        setRepoStatus("error");
      });
  };

  const projectCategories = useMemo(() => {
    const counts = { all: repos.length, ai: 0, backend: 0, systems: 0, tools: 0 };
    repos.forEach((r) => {
      const cat = getRepoCategory(r);
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return [
      { id: "all", label: "All Projects", count: counts.all },
      { id: "ai", label: "AI & Vision", count: counts.ai },
      { id: "backend", label: "Backend", count: counts.backend },
      { id: "systems", label: "Systems & Security", count: counts.systems },
      { id: "tools", label: "Tools", count: counts.tools },
    ].filter((c) => c.id === "all" || c.count > 0);
  }, [repos]);

  const filteredRepos = useMemo(() => {
    if (projectCategory === "all") return repos;
    return repos.filter((r) => getRepoCategory(r) === projectCategory);
  }, [repos, projectCategory]);

  const PAGE_SIZE = 6;
  const totalPages = Math.max(1, Math.ceil(filteredRepos.length / PAGE_SIZE));
  const paginatedRepos = useMemo(() => {
    const start = (projectPage - 1) * PAGE_SIZE;
    return filteredRepos.slice(start, start + PAGE_SIZE);
  }, [filteredRepos, projectPage]);

  const openView = (next: Exclude<ViewId, null>) => {
    sound.playDoorKnock();
    if (next === "projects" && repoStatus === "idle") setRepoStatus("loading");
    setView(next);
    setSelectedPaper(null);
    setMenuOpen(false);
  };

  const closeView = () => {
    sound.playClick();
    setView(null);
    setSelectedPaper(null);
  };

  const openModal = (payload: ModalPayload) => {
    sound.playPaperRustle();
    setModal(payload);
  };

  const closeModal = () => {
    sound.playClick();
    setModal(null);
  };

  const handleTrophyClick = () => {
    sound.playTrophyChime();
    setTrophyOpen(true);
  };

  // Floor 03: Hall of Fame (Part 1 - Tournaments & Hackathons)
  const hallOfFameFloor3: FrameEntry[] = useMemo(
    () => [
      {
        id: "competition-international-hackathon-360-2026",
        name: "International Hackathon 360 - 3.0",
        year: 2026,
        result: "Winner (Domain 1: Open Challenge)",
        category: "International Hackathon",
        asset: "assets/competitions/international-hackathon-360-2026-winner.png",
        description: "Team hackathon victory in Open Challenge Solutions at KPR Institute and ECLearnix.",
        organizer: "KPR Institute & ECLearnix",
      },
      {
        id: "competition-campus-innovation-2026",
        name: "Campus Innovation 2026",
        year: 2026,
        result: "Winner & Lead (INR 10,000 Seed Grant)",
        category: "Campus Innovation",
        asset: null,
        description: "Team project for a campus ride-sharing application for staff carpooling. Awarded INR 10,000 seed grant.",
        organizer: "KPR Institute of Engineering & Technology",
      },
      {
        id: "competition-bug-hunt-thiran-2026",
        name: "Bug Hunt Showdown, THIRAN 2026",
        year: 2026,
        result: "Second Prize",
        category: "Bug Hunting",
        asset: "assets/competitions/bug-hunt-thiran-2026-second-place.png",
        description: "Second-position achievement in technical bug hunting at Sri Eshwar THIRAN 2026.",
        organizer: "Sri Eshwar College of Engineering",
      },
      {
        id: "competition-aavishkar-2025",
        name: "AAVISHKAR '25",
        year: 2025,
        result: "First Place (Poster Presentation)",
        category: "Poster Presentation",
        asset: "assets/competitions/aavishkar-2025-certificate.png",
        description: "First-place poster-presentation achievement at Coimbatore Institute of Technology.",
        organizer: "Coimbatore Institute of Technology",
      },
      {
        id: "competition-cryptera-2025",
        name: "CRYPTERA 2025",
        year: 2025,
        result: "Third Place (Paper Presentation)",
        category: "Paper Presentation",
        asset: "assets/competitions/cryptera-2025-third-place.png",
        description: "Third-place paper-presentation achievement at Coimbatore Institute of Technology.",
        organizer: "Coimbatore Institute of Technology",
      },
      {
        id: "competition-innovesense-2026",
        name: "Innovesense 2026",
        year: 2026,
        result: "College-Level Finalist",
        category: "Innovation Competition",
        asset: "assets/competitions/innovesense-2026-certificate.png",
        description: "College-level finalist at Centre for Innovation, Incubation and Entrepreneurship Development.",
        organizer: "KPR Institute CIIED",
      },
    ],
    []
  );

  // Floor 04: Hall of Fame (Part 2 - Honors, Awards & Premier Challenges)
  const hallOfFameFloor4: FrameEntry[] = useMemo(
    () => [
      {
        id: "award-anandham-excellence-2026",
        name: "Anandham Excellence Award",
        year: 2026,
        result: "Excellence Award",
        category: "Youth Foundation Honor",
        asset: "assets/awards/anandham-excellence-award-2026.jpeg",
        description: "Received an Anandham Excellence Award on 2026-10-04 from Anandham Youth Foundation.",
        organizer: "Anandham Youth Foundation",
      },
      {
        id: "competition-ieee-xtreme-20",
        name: "IEEE Xtreme 20.0",
        year: 2026,
        result: "Global Team Rank 372 / 8,683",
        category: "Global Programming Competition",
        asset: null,
        description: "Team global rank 372 among 8,683 participants in IEEE Xtreme 20.0.",
        organizer: "IEEE",
      },
      {
        id: "competition-ieee-xtreme-19",
        name: "IEEE Xtreme 19.0",
        year: 2025,
        result: "Programming Competitor",
        category: "Global Programming Competition",
        asset: null,
        description: "Participated in IEEE Xtreme 19.0 global virtual programming challenge.",
        organizer: "IEEE",
      },
      {
        id: "competition-smart-india-hackathon",
        name: "Smart India Hackathon",
        year: 2025,
        result: "College-Level Finalist",
        category: "National Hackathon",
        asset: null,
        description: "College-level finalist for Smart India Hackathon solving nationwide challenges.",
        organizer: "Government of India & AICTE",
      },
      {
        id: "competition-ai-healthx-2025",
        name: "AI HealthX Hackathon",
        year: 2025,
        result: "Hackathon Finalist",
        category: "AI Hackathon",
        asset: null,
        description: "Finalist in AI HealthX Hackathon developing AI-driven healthcare solutions.",
        organizer: "HealthX Innovation Forum",
      },
    ],
    []
  );

  const modalForRepo = (repo: GitHubRepo): ModalPayload => ({
    title: repo.name,
    eyebrow: "Public project / GitHub",
    description:
      repo.description ??
      "Public open-source repository on GitHub featuring source code, documentation, and implementation details.",
    tags: [
      repo.language ?? "Code",
      ...repo.topics.slice(0, 4),
      `${repo.stargazers_count} stars`,
      `Updated ${new Date(repo.updated_at).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })}`,
    ].filter(Boolean) as string[],
    action: {
      label: "Open repository on GitHub",
      href: repo.html_url,
    },
  });

  return (
    <main className="sketch-page">
      {/* Accessibility: Skip to Main Content Link */}
      <a href="#hero-floor" className="skip-link">
        Skip to main content
      </a>

      {/* Top Floating HUD Controls */}
      <HUD
        menuOpen={menuOpen}
        setMenuOpen={(open) => {
          sound.playClick();
          setMenuOpen(open);
        }}
        soundOn={soundOn}
        setSoundOn={handleToggleSound}
        onTrophy={handleTrophyClick}
      />

      {/* Slide-out Menu Panel */}
      {menuOpen && (
        <MenuPanel
          onNavigate={(id) => {
            sound.playClick();
            setMenuOpen(false);
            scrollToId(id);
          }}
        />
      )}

      {/* Main Hallway Progression */}
      <div className="hallway">
        {/* Floor 00: Landing Room / About Me */}
        <HeroFloor onExplore={() => scrollToId("education-floor")} />

        {/* Floor 01: Education & Certifications */}
        <FloorWithDoors
          id="education-floor"
          number="01"
          label="the first shelf"
          title="Education & certifications"
          doors={[
            ["education", "Education", "the road so far"],
            ["certifications", "Certifications", "proof of practice"],
          ]}
          onOpen={openView}
        />

        {/* Floor 02: Projects & Internships */}
        <FloorWithDoors
          id="projects-floor"
          number="02"
          label="the workroom"
          title="Projects & internships"
          doors={[
            ["projects", "Projects", "public work from GitHub"],
            ["internships", "Internships", "things learned in motion"],
          ]}
          onOpen={openView}
        />

        {/* Floor 03: Hall of Fame (Part 1 - Tournaments & Hackathons) */}
        <section className="floor floor--hall-of-fame" id="competitions-floor">
          <FloorLabel
            eyebrow="03 / Hall of Fame"
            title="Hall of Fame"
            copy="Tournament victories, hackathon championships, and innovation awards."
          />
          <Frames
            entries={hallOfFameFloor3}
            onOpen={(entry) =>
              openModal({
                title: entry.name,
                eyebrow: `${entry.year ?? "All-Time"} / Hall of Fame`,
                description:
                  entry.description ??
                  `${entry.result}${entry.organizer ? ` at ${entry.organizer}` : ""}.`,
                tags: [
                  entry.result,
                  entry.category,
                  entry.organizer ?? "Organizer not listed",
                  entry.asset ? "Verified Certificate" : "Owner Verified",
                ].filter(Boolean) as string[],
                image: entry.asset ? asset(entry.asset) : null,
              })
            }
          />
          <span className="floor__number">03</span>
        </section>

        {/* Floor 04: Hall of Fame (Part 2 - Honors, Awards & Premier Challenges) */}
        <section className="floor floor--hall-of-fame" id="awards-floor">
          <FloorLabel
            eyebrow="04 / Hall of Fame"
            title="Hall of Fame"
            copy="Special recognitions, global programming ranks, and merit distinctions."
          />
          <Frames
            entries={hallOfFameFloor4}
            onOpen={(entry) =>
              openModal({
                title: entry.name,
                eyebrow: `${entry.year ?? "All-Time"} / Hall of Fame`,
                description:
                  entry.description ??
                  `${entry.result}${entry.organizer ? ` at ${entry.organizer}` : ""}.`,
                tags: [
                  entry.result,
                  entry.category,
                  entry.organizer ?? "Recognition",
                  entry.asset ? "Verified Plaque & Certificate" : "Owner Verified",
                ].filter(Boolean) as string[],
                image: entry.asset ? asset(entry.asset) : null,
              })
            }
          />
          <span className="floor__number">04</span>
        </section>

        {/* Floor 05: Skills Corridor */}
        <section className="floor floor--corridor" id="skills-floor">
          <FloorLabel
            eyebrow="05 / tools on the table"
            title="Skills"
            copy="No percentage bars. Just the tools, languages and systems that appear in the archive."
          />
          <div className="door-grid door-grid--2">
            <div className="door-slot">
              <span className="door-arrow door-arrow--left" aria-hidden="true">↶</span>
              <Door
                id="core"
                label="Core & languages"
                subtitle="the fundamentals"
                icon={<Code2 size={42} />}
                onOpen={openView}
              />
            </div>
            <div className="door-slot">
              <span className="door-arrow door-arrow--right" aria-hidden="true">↷</span>
              <Door
                id="ai"
                label="AI/ML, security & tools"
                subtitle="the applied edge"
                icon={<ShieldCheck size={42} />}
                onOpen={openView}
              />
            </div>
          </div>
          <span className="floor__number">05</span>
        </section>

        {/* Floor 06: IEEE Centered Single Door */}
        <section className="floor floor--corridor floor--ieee" id="ieee-floor">
          <FloorLabel
            eyebrow="06 / the society door"
            title="IEEE"
            copy="Leadership, workshops, school sessions and the people gathered around a useful idea."
          />
          <div className="ieee-door-slot">
            <span className="door-arrow door-arrow--left" aria-hidden="true">↝</span>
            <Door
              id="ieee"
              label="IEEE"
              subtitle="education society / KPRIET"
              icon={<Network size={42} />}
              onOpen={openView}
            />
            <span className="door-arrow door-arrow--right" aria-hidden="true">↜</span>
          </div>
          <span className="floor__number">06</span>
        </section>

        {/* Floor 07: Contact Floor & Footer Plaque */}
        <ContactFloor />
      </div>

      {/* Balcony Overlays for Projects & Internships */}
      {view === "projects" && (
        <Balcony
          title="Projects"
          subtitle="public repositories / fetched from GitHub"
          papers={paginatedRepos.map((repo) => ({
            id: String(repo.id),
            title: repo.name,
            subtitle: repo.language ?? "repository",
            kind: "project" as const,
            image: null,
            description: repo.description ?? "No description supplied.",
            payload: modalForRepo(repo),
          }))}
          selected={selectedPaper}
          onSelect={setSelectedPaper}
          onOpen={(payload) => openModal(payload)}
          onBack={closeView}
          status={repoStatus}
          error={repoError}
          onRetry={refreshRepos}
          categories={projectCategories}
          activeCategory={projectCategory}
          onSelectCategory={(cat) => {
            setProjectCategory(cat);
            setProjectPage(1);
          }}
          onRefresh={refreshRepos}
          page={projectPage}
          totalPages={totalPages}
          onPageChange={setProjectPage}
        />
      )}

      {view === "internships" && (
        <Balcony
          title="Internships"
          subtitle="work learned in motion"
          papers={internships.entries.map((entry) => ({
            id: entry.id,
            title: entry.organization,
            subtitle: entry.role,
            kind: "internship" as const,
            image: entry.supportingCertificates[0],
            description: entry.description,
            payload: {
              title: entry.organization,
              eyebrow: entry.role,
              description: entry.description,
              tags: entry.technologies,
              image: asset(entry.supportingCertificates[0]),
              action: {
                label: "View certificate",
                href: asset(entry.supportingCertificates[0]),
              },
            },
          }))}
          selected={selectedPaper}
          onSelect={setSelectedPaper}
          onOpen={(payload) => openModal(payload)}
          onBack={closeView}
          status="ready"
          error=""
          onRetry={() => undefined}
        />
      )}

      {view === "education" && (
        <Balcony
          title="Education"
          subtitle="academic foundation / the road so far"
          papers={education.entries.map((entry) => ({
            id: entry.id,
            title: entry.degree,
            subtitle: entry.institution,
            kind: "education" as const,
            image: null,
            description: entry.performance
              ? (entry.performance.cgpa
                  ? `CGPA: ${entry.performance.cgpa} (${entry.performance.scope})`
                  : `Score: ${entry.performance.percentage} (${entry.performance.marks})`)
              : (entry.department || "Academic Record"),
            payload: {
              title: entry.degree,
              eyebrow: `${entry.institution} (${entry.startDate}${entry.endDate ? ` – ${entry.endDate}` : " – Present"})`,
              description: entry.department
                ? `Department: ${entry.department}. ${entry.performance?.cgpa ? `Cumulative GPA: ${entry.performance.cgpa} (${entry.performance.scope}).` : `Academic performance: ${entry.performance?.percentage} with ${entry.performance?.marks}.`}`
                : `Academic performance: ${entry.performance?.percentage} with ${entry.performance?.marks}.`,
              tags: [
                entry.institution,
                entry.performance?.cgpa ? `CGPA ${entry.performance.cgpa}` : `Score ${entry.performance?.percentage}`,
                entry.department,
                entry.startDate ? `Batch ${entry.startDate}` : null,
              ].filter(Boolean) as string[],
            },
          }))}
          selected={selectedPaper}
          onSelect={setSelectedPaper}
          onOpen={(payload) => openModal(payload)}
          onBack={closeView}
          status="ready"
          error=""
          onRetry={() => undefined}
        />
      )}

      {view === "certifications" && (
        <Balcony
          title="Certifications"
          subtitle="proof of practice / industry credentials"
          papers={certifications.entries.map((entry) => ({
            id: entry.id,
            title: entry.name,
            subtitle: entry.issuer ?? "Professional Certification",
            kind: "certification" as const,
            image: entry.certificateAsset,
            description: entry.classification.replace(/-/g, " ").toUpperCase() + (entry.issueDate ? ` · Issued ${entry.issueDate}` : ""),
            payload: {
              title: entry.name,
              eyebrow: `${entry.issuer ?? "Professional Certification"} · ${entry.issueDate ?? "Certified"}`,
              description: entry.verificationStatus ?? "Verified industry credential demonstrating technical competence.",
              tags: [
                entry.issuer,
                entry.classification,
                ...(entry.relevantSkills || []),
              ].filter(Boolean) as string[],
              image: entry.certificateAsset ? asset(entry.certificateAsset) : null,
              action: entry.verificationUrl
                ? {
                    label: "Verify credential online",
                    href: entry.verificationUrl,
                  }
                : undefined,
            },
          }))}
          selected={selectedPaper}
          onSelect={setSelectedPaper}
          onOpen={(payload) => openModal(payload)}
          onBack={closeView}
          status="ready"
          error=""
          onRetry={() => undefined}
        />
      )}

      {view === "core" && (
        <Balcony
          title="Core & Languages"
          subtitle="the fundamentals / engineering base"
          papers={skills.categories
            .filter((cat) =>
              [
                "programming-languages",
                "java-backend",
                "backend-technologies",
                "core-cs",
              ].includes(cat.id)
            )
            .map((cat) => ({
              id: cat.id,
              title: cat.name,
              subtitle: `${cat.skills.length} core technologies`,
              kind: "skill" as const,
              image: null,
              description: cat.skills.join(" · "),
              payload: {
                title: cat.name,
                eyebrow: "Core Computer Science & Backend Stack",
                description: `Documented technical competencies in ${cat.name.toLowerCase()}: ${cat.skills.join(", ")}.`,
                tags: cat.skills,
              },
            }))}
          selected={selectedPaper}
          onSelect={setSelectedPaper}
          onOpen={(payload) => openModal(payload)}
          onBack={closeView}
          status="ready"
          error=""
          onRetry={() => undefined}
        />
      )}

      {view === "ai" && (
        <Balcony
          title="AI/ML, Security & Tools"
          subtitle="the applied edge / systems & intelligence"
          papers={skills.categories
            .filter((cat) =>
              [
                "ai-ml",
                "cybersecurity-networking",
                "databases",
                "tools-platforms",
                "frontend",
              ].includes(cat.id)
            )
            .map((cat) => ({
              id: cat.id,
              title: cat.name,
              subtitle: `${cat.skills.length} applied technologies`,
              kind: "skill" as const,
              image: null,
              description: cat.skills.join(" · "),
              payload: {
                title: cat.name,
                eyebrow: "Applied Intelligence, Systems & Tools",
                description: `Applied tooling and systems in ${cat.name.toLowerCase()}: ${cat.skills.join(", ")}.`,
                tags: cat.skills,
              },
            }))}
          selected={selectedPaper}
          onSelect={setSelectedPaper}
          onOpen={(payload) => openModal(payload)}
          onBack={closeView}
          status="ready"
          error=""
          onRetry={() => undefined}
        />
      )}

      {view === "ieee" && (
        <Balcony
          title="IEEE Education Society"
          subtitle="leadership, workshops & technical advocacy"
          papers={ieee.events.map((event) => ({
            id: event.id,
            title: event.name,
            subtitle: event.role,
            kind: "ieee" as const,
            image: event.assets && event.assets[0] ? event.assets[0] : null,
            description: event.description,
            payload: {
              title: event.name,
              eyebrow: `${event.role} · ${event.date ?? (event.year ? String(event.year) : "IEEE KPRIET")}`,
              description: event.description,
              tags: [
                event.role,
                event.participantCount ? `${event.participantCount} participants` : null,
                "IEEE Education Society",
                event.year ? String(event.year) : null,
              ].filter(Boolean) as string[],
              image: event.assets && event.assets[0] ? asset(event.assets[0]) : null,
            },
          }))}
          selected={selectedPaper}
          onSelect={setSelectedPaper}
          onOpen={(payload) => openModal(payload)}
          onBack={closeView}
          status="ready"
          error=""
          onRetry={() => undefined}
        />
      )}

      {/* Parchment Detail Modal */}
      {modal && <DetailModal content={modal} onClose={closeModal} />}

      {/* Portfolio Achievements & Discoveries Modal */}
      {trophyOpen && (
        <TrophyModal
          onClose={() => {
            sound.playClick();
            setTrophyOpen(false);
          }}
          onJumpToAwards={() => {
            sound.playClick();
            setTrophyOpen(false);
            scrollToId("awards-floor");
          }}
        />
      )}
    </main>
  );
}
