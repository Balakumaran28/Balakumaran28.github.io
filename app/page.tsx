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
import { fetchPublicRepos, type GitHubRepo } from "../lib/github";

import competitions from "../src/data/competitions.json";
import awards from "../src/data/awards.json";
import internships from "../src/data/internships.json";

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
} from "../src/components";

const asset = (path: string) => `/${path.replace(/^\//, "")}`;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HomePage() {
  const [view, setView] = useState<ViewId>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [selectedPaper, setSelectedPaper] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalPayload | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [repoStatus, setRepoStatus] = useState<RepoFetchStatus>("idle");
  const [repoError, setRepoError] = useState("");

  // Lock body scroll when a modal or room overlay is active
  useEffect(() => {
    if (!view && !modal) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [view, modal]);

  // Hierarchical Escape key listener
  useEffect(() => {
    if (!view && !modal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (modal) {
          setModal(null);
        } else if (view) {
          setView(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view, modal]);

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

  const openView = (next: Exclude<ViewId, null>) => {
    if (next === "projects" && repoStatus === "idle") setRepoStatus("loading");
    setView(next);
    setSelectedPaper(null);
    setMenuOpen(false);
  };

  const closeView = () => {
    setView(null);
    setSelectedPaper(null);
  };

  const openModal = (payload: ModalPayload) => setModal(payload);

  const competitionFrames: FrameEntry[] = useMemo(
    () =>
      competitions.entries.map((entry) => ({
        id: entry.id,
        name: entry.name,
        year: entry.year,
        result: entry.result,
        category: entry.category,
        asset: entry.asset,
        description: entry.description,
        organizer: entry.organizer,
      })),
    []
  );

  const awardFrames: FrameEntry[] = useMemo(
    () =>
      awards.entries.map((entry) => ({
        id: entry.id,
        name: entry.name,
        year: entry.year,
        result: "Excellence Award",
        category: "Recognition",
        asset: entry.supportingEvidence,
        description: entry.achievementDescription,
        organizer: entry.issuer,
      })),
    []
  );

  const modalForRepo = (repo: GitHubRepo): ModalPayload => ({
    title: repo.name,
    eyebrow: "Public project / GitHub",
    description: repo.description ?? "This public repository does not include a description yet.",
    tags: [
      repo.language ?? "Code",
      ...repo.topics.slice(0, 3),
      `${repo.stargazers_count} stars`,
    ],
    action: {
      label: "Open project",
      href: repo.html_url,
    },
  });

  return (
    <main className="sketch-page">
      {/* Top Floating HUD Controls */}
      <HUD
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        soundOn={soundOn}
        setSoundOn={setSoundOn}
        onTrophy={() => scrollToId("awards-floor")}
      />

      {/* Slide-out Menu Panel */}
      {menuOpen && (
        <MenuPanel
          onNavigate={(id) => {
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

        {/* Floor 03: Competitions */}
        <section className="floor floor--frames" id="competitions-floor">
          <FloorLabel
            eyebrow="03 / pinned papers"
            title="Competitions"
            copy="A few results, clipped to the line. Open a frame to see the evidence."
          />
          <Frames
            entries={competitionFrames}
            onOpen={(entry) =>
              openModal({
                title: entry.name,
                eyebrow: `${entry.year ?? "All-Time"} / Competition`,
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

        {/* Floor 04: Awards */}
        <section className="floor floor--frames" id="awards-floor">
          <FloorLabel
            eyebrow="04 / a small constellation"
            title="Awards"
            copy="Recognition belongs on the wall, but the work is what keeps the room warm."
          />
          <Frames
            entries={awardFrames}
            onOpen={(entry) =>
              openModal({
                title: entry.name,
                eyebrow: `${entry.year} / Award Recognition`,
                description: entry.description ?? entry.result,
                tags: [
                  entry.organizer ?? "Recognition",
                  "Anandham Youth Foundation",
                  "Verified Plaque & Certificate",
                ],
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
          papers={repos.map((repo) => ({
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
          onRetry={() => {
            setRepoStatus("loading");
            setRepoError("");
          }}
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

      {/* Room Overlays for Education, Certifications, Skills, and IEEE */}
      {view && !["projects", "internships"].includes(view) && (
        <RoomView view={view} onBack={closeView} onOpen={openModal} />
      )}

      {/* Parchment Detail Modal */}
      {modal && <DetailModal content={modal} onClose={() => setModal(null)} />}
    </main>
  );
}
