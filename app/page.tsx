"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import type {
  FrameEntry,
  ModalPayload,
  RepoFetchStatus,
  ViewId,
} from "../src/types/portfolio";
import { fetchPublicRepos, type GitHubRepo, getRepoCategory } from "../lib/github";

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
  HeroFloor,
  Frames,
  Balcony,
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
  const [darkTheme, setDarkTheme] = useState<boolean>(false);
  const [hofPage, setHofPage] = useState<0 | 1>(0);
  const [hofDir, setHofDir] = useState<"next" | "prev">("next");

  // Sound toggle handler
  const handleToggleSound = (enabled: boolean) => {
    setSoundOn(enabled);
    sound.setEnabled(enabled);
    if (enabled) {
      sound.playTrophyChime();
    }
  };

  // Sync active theme attribute to <html> so landing, balconies, modals, and Hall of Fame share it
  useEffect(() => {
    document.documentElement.dataset.theme = darkTheme ? "dark" : "light";
  }, [darkTheme]);

  // Lock body scroll when a modal, trophy drawer, or room overlay is active
  useEffect(() => {
    if (!view && !modal && !trophyOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [view, modal, trophyOpen]);

  // Hierarchical Escape + Hall of Fame Left/Right Arrow listener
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
      } else if (view === "hall-of-fame" && !modal && !trophyOpen) {
        if (event.key === "ArrowRight" && hofPage === 0) {
          sound.playPaperRustle();
          setHofDir("next");
          setHofPage(1);
        } else if (event.key === "ArrowLeft" && hofPage === 1) {
          sound.playPaperRustle();
          setHofDir("prev");
          setHofPage(0);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view, modal, trophyOpen, menuOpen, hofPage]);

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
    const counts = { all: repos.length, ai: 0, backend: 0, systems: 0, competitive: 0, tools: 0 };
    repos.forEach((r) => {
      const cat = getRepoCategory(r);
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return [
      { id: "all", label: "All Projects", count: counts.all },
      { id: "ai", label: "AI & Vision", count: counts.ai },
      { id: "backend", label: "Backend", count: counts.backend },
      { id: "systems", label: "Systems & Security", count: counts.systems },
      { id: "competitive", label: "Competitive Coding", count: counts.competitive },
      { id: "tools", label: "Tools", count: counts.tools },
    ].filter((c) => c.id === "all" || c.count > 0);
  }, [repos]);

  const filteredRepos = useMemo(() => {
    if (projectCategory === "all") return repos;
    return repos.filter((r) => getRepoCategory(r) === projectCategory);
  }, [repos, projectCategory]);

  const openView = (next: Exclude<ViewId, null>) => {
    sound.playDoorKnock();
    if (next === "projects" && repoStatus === "idle") setRepoStatus("loading");
    if (next === "hall-of-fame") {
      setHofPage(0);
      setHofDir("next");
    }
    setView(next);
    setSelectedPaper(null);
    setMenuOpen(false);
  };

  const switchHofPage = (target: 0 | 1) => {
    if (target === hofPage) return;
    sound.playPaperRustle();
    setHofDir(target > hofPage ? "next" : "prev");
    setHofPage(target);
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

  const openHallOfFameEntry = (entry: FrameEntry, verifiedLabel: string) => {
    openModal({
      title: entry.name,
      eyebrow: `${entry.year ?? "All-Time"} / Hall of Fame`,
      description:
        entry.description ??
        `${entry.result}${entry.organizer ? ` at ${entry.organizer}` : ""}.`,
      tags: [
        entry.result,
        entry.category,
        entry.organizer ?? verifiedLabel,
        entry.asset ? verifiedLabel : "Owner Verified",
      ].filter(Boolean) as string[],
      image: entry.asset ? asset(entry.asset) : null,
    });
  };

  const hallOfFamePages = useMemo(
    () => [
      {
        id: "competitions",
        eyebrow: "01 / 02 • Hall of Fame",
        copy: "Tournament victories, hackathon championships, and recognitions",
        entries: hallOfFameFloor3,
        verifiedLabel: "Verified Certificate",
      },
      {
        id: "awards",
        eyebrow: "02 / 02 • Hall of Fame",
        copy: "Special recognitions, global programming ranks, and merit distinctions",
        entries: hallOfFameFloor4,
        verifiedLabel: "Verified Plaque & Certificate",
      },
    ],
    [hallOfFameFloor3, hallOfFameFloor4]
  );

  const activeHof = hallOfFamePages[hofPage];

  return (
    <main className="sketch-page">
      {/* Accessibility: Skip to Main Content Link */}
      <a href="#about-floor" className="skip-link">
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
          onOpenView={(next) => openView(next)}
        />
      )}

      {/* Main Landing Room View */}
      <div className="hallway">
        <HeroFloor
          onExplore={() => openView("hall-of-fame")}
          onOpenView={openView}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          darkTheme={darkTheme}
          onToggleTheme={() => setDarkTheme((prev) => !prev)}
        />
      </div>

      {/* Single-Room Interactive Hall of Fame Gallery Overlay */}
      {view === "hall-of-fame" && (
        <div
          className="hof-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Hall of Fame Gallery"
        >
          <button
            type="button"
            className="balcony-back-btn hof-overlay__back"
            onClick={closeView}
            aria-label="Return to Landing Room"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Return to Landing</span>
          </button>

          <section
            className="floor floor--hall-of-fame floor--hall-of-fame-single"
            id="competitions-floor"
          >
            <FloorLabel
              eyebrow={activeHof.eyebrow}
              title="Hall of Fame"
              copy={activeHof.copy}
              variant="museum"
            />

            {/* Animated Content Stage — Museum Room Stays Anchored, Only Contents Slide */}
            <div key={hofPage} className={`hof-stage-content is-${hofDir}`}>
              <Frames
                entries={activeHof.entries}
                onOpen={(entry) => openHallOfFameEntry(entry, activeHof.verifiedLabel)}
              />
            </div>

            {/* Side Pilaster Prev / Next Gallery Arrows */}
            <button
              type="button"
              className="hof-side-arrow hof-side-arrow--prev"
              onClick={() => switchHofPage(0)}
              disabled={hofPage === 0}
              aria-label="Previous Hall of Fame exhibits"
              title="Previous exhibits (01 / 02)"
            >
              <ChevronLeft size={26} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="hof-side-arrow hof-side-arrow--next"
              onClick={() => switchHofPage(1)}
              disabled={hofPage === 1}
              aria-label="Next Hall of Fame exhibits"
              title="Next exhibits (02 / 02)"
            >
              <ChevronRight size={26} aria-hidden="true" />
            </button>

            {/* Bottom Page Switcher Bar & Return to Landing */}
            <div className="hof-controls-footer">
              <div className="hof-page-pill" role="group" aria-label="Hall of Fame page controls">
                <button
                  type="button"
                  className="hof-page-pill__btn"
                  onClick={() => switchHofPage(0)}
                  disabled={hofPage === 0}
                  aria-label="Go to Hall of Fame page 1"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <span className="hof-page-pill__status">
                  0{hofPage + 1} / 0{hallOfFamePages.length}
                </span>
                <button
                  type="button"
                  className="hof-page-pill__btn"
                  onClick={() => switchHofPage(1)}
                  disabled={hofPage === 1}
                  aria-label="Go to Hall of Fame page 2"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Balcony Overlays for Projects & Internships */}
      {view === "projects" && (
        <Balcony
          title="Projects"
          subtitle="public repositories / fetched from GitHub"
          papers={filteredRepos.map((repo) => ({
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
          onSelectCategory={(cat) => setProjectCategory(cat)}
          onRefresh={refreshRepos}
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

      {view === "skills" && (
        <Balcony
          title="Skills & Tech Stack"
          subtitle="languages, backend, AI/ML, security & tools"
          papers={skills.categories.map((cat) => ({
            id: cat.id,
            title: cat.name,
            subtitle: `${cat.skills.length} ${cat.skills.length === 1 ? "technology" : "technologies"}`,
            kind: "skill" as const,
            image: null,
            description: cat.skills.join(" · "),
            payload: {
              title: cat.name,
              eyebrow: "Technical Skills Archive",
              description: `Documented technical competencies and tools in ${cat.name.toLowerCase()}: ${cat.skills.join(", ")}.`,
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
            setTrophyOpen(false);
            openView("hall-of-fame");
          }}
        />
      )}
    </main>
  );
}
