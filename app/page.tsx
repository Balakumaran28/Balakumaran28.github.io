'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  Braces,
  Code2,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  Mail,
  Menu,
  Network,
  RefreshCw,
  ShieldCheck,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import profile from '../src/data/profile.json'
import education from '../src/data/education.json'
import certifications from '../src/data/certifications.json'
import internships from '../src/data/internships.json'
import competitions from '../src/data/competitions.json'
import awards from '../src/data/awards.json'
import skills from '../src/data/skills.json'
import ieee from '../src/data/ieee.json'
import contact from '../src/data/contact.json'
import { fetchPublicRepos, type GitHubRepo } from '../lib/github'

type ViewId = 'education' | 'certifications' | 'projects' | 'internships' | 'core' | 'ai' | 'ieee' | null
type PaperKind = 'competition' | 'award' | 'internship' | 'project'
type ModalPayload = { title: string; eyebrow: string; description: string; tags: string[]; image?: string | null; action?: { label: string; href: string } }

const asset = (path: string) => `/${path}`

const iconFor: Record<Exclude<ViewId, null>, typeof GraduationCap> = {
  education: GraduationCap,
  certifications: BadgeCheck,
  projects: FolderKanban,
  internships: BriefcaseBusiness,
  core: Braces,
  ai: ShieldCheck,
  ieee: Network,
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function HomePage() {
  const [view, setView] = useState<ViewId>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [selectedPaper, setSelectedPaper] = useState<string | null>(null)
  const [modal, setModal] = useState<ModalPayload | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [repoStatus, setRepoStatus] = useState<'idle' | 'loading' | 'error' | 'ready'>('idle')
  const [repoError, setRepoError] = useState('')

  useEffect(() => {
    if (!view && !modal) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [view, modal])

  useEffect(() => {
    if (!view && !modal) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') { setModal(null); setView(null) } }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [view, modal])

  useEffect(() => {
    if (view !== 'projects' || repoStatus !== 'loading') return
    fetchPublicRepos().then((items) => { setRepos(items); setRepoStatus('ready') }).catch((error: Error) => { setRepoError(error.message); setRepoStatus('error') })
  }, [view, repoStatus])

  const openView = (next: Exclude<ViewId, null>) => { if (next === 'projects' && repoStatus === 'idle') setRepoStatus('loading'); setView(next); setSelectedPaper(null); setMenuOpen(false) }
  const closeView = () => { setView(null); setSelectedPaper(null) }
  const openModal = (payload: ModalPayload) => setModal(payload)

  const competitionFrames = useMemo(() => competitions.entries.filter((entry) => entry.asset).slice(0, 5), [])
  const modalForRepo = (repo: GitHubRepo): ModalPayload => ({ title: repo.name, eyebrow: 'Public project / GitHub', description: repo.description ?? 'This public repository does not include a description yet.', tags: [repo.language ?? 'Code', ...repo.topics.slice(0, 3), `${repo.stargazers_count} stars`], action: { label: 'Open project', href: repo.html_url } })

  return (
    <main className="sketch-page">
      <HUD menuOpen={menuOpen} setMenuOpen={setMenuOpen} soundOn={soundOn} setSoundOn={setSoundOn} onTrophy={() => scrollToId('awards-floor')} />
      {menuOpen && <MenuPanel onNavigate={(id) => { setMenuOpen(false); scrollToId(id) }} />}
      <div className="hallway">
        <section className="floor floor--hero" id="about-floor">
          <div className="hero-stage">
            <aside className="mascot-reserve" aria-label="Reserved mascot space">
              <span className="mascot-reserve__tape mascot-reserve__tape--one" />
              <span className="mascot-reserve__tape mascot-reserve__tape--two" />
              <strong>mascot<br />space</strong>
              <small>(reserved)</small>
            </aside>
            <div className="hero-copy hero-copy--paper">
              <p className="hero-copy__kicker">Computer Science / KPRIET / 2026</p>
              <h1>Balakumaran S S</h1>
              <p className="hero-copy__role">creative developer</p>
              <span className="paper-rule">about me</span>
              <p className="hero-copy__summary">{profile.summary}</p>
              <span className="paper-rule">action links</span>
              <div className="hero-links" aria-label="Profile links">
                <a href={profile.socialLinks[0].url} target="_blank" rel="noreferrer"><Network size={18} /> LinkedIn</a>
                <a href={profile.socialLinks[1].url} target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub</a>
                <a href={`mailto:${contact.email}`}><Mail size={18} /> Email</a>
                <a href="#contact-floor"><FileText size={18} /> Resume</a>
              </div>
              <div className="hero-actions"><button className="wood-cta" type="button" onClick={() => scrollToId('education-floor')}>Scroll down to explore <ArrowRight size={17} /></button></div>
            </div>
            <Portrait />
          </div>
          <button className="scroll-sign" type="button" onClick={() => scrollToId('education-floor')}>scroll down to explore <ArrowRight size={16} /></button>
          <span className="floor__number">00</span>
        </section>

        <FloorWithDoors id="education-floor" number="01" label="the first shelf" title="Education & certifications" doors={[['education', 'Education', 'the road so far'], ['certifications', 'Certifications', 'proof of practice']]} onOpen={openView} />
        <FloorWithDoors id="projects-floor" number="02" label="the workroom" title="Projects & internships" doors={[['projects', 'Projects', 'public work from GitHub'], ['internships', 'Internships', 'things learned in motion']]} onOpen={openView} />

        <section className="floor floor--frames" id="competitions-floor">
          <FloorLabel eyebrow="03 / pinned papers" title="Competitions" copy="A few results, clipped to the line. Open a frame to see the evidence." />
          <Frames entries={competitionFrames} onOpen={(entry) => openModal({ title: entry.name, eyebrow: `${entry.year ?? 'year'} / competition`, description: entry.description ?? entry.result, tags: [entry.result, entry.category, entry.organizer ?? 'Organizer not listed'], image: entry.asset ? asset(entry.asset) : null })} />
          <span className="floor__number">03</span>
        </section>

        <section className="floor floor--frames" id="awards-floor">
          <FloorLabel eyebrow="04 / a small constellation" title="Awards" copy="Recognition belongs on the wall, but the work is what keeps the room warm." />
          <Frames entries={awards.entries.map((entry) => ({ ...entry, asset: entry.supportingEvidence, result: entry.achievementDescription, category: 'Recognition' }))} onOpen={(entry) => openModal({ title: entry.name, eyebrow: `${entry.year} / award`, description: entry.description ?? entry.result, tags: [entry.organizer ?? 'Recognition', 'Recognition'], image: entry.asset ? asset(entry.asset) : null })} />
          <span className="floor__number">04</span>
        </section>

        <section className="floor" id="skills-floor">
          <FloorLabel eyebrow="05 / tools on the table" title="Skills" copy="No percentage bars. Just the tools, languages and systems that appear in the archive." />
          <div className="skill-door-grid">
            <Door id="core" label="Core & languages" subtitle="the fundamentals" icon={<Code2 size={42} />} onOpen={openView} />
            <Door id="ai" label="AI/ML, security & tools" subtitle="the applied edge" icon={<ShieldCheck size={42} />} onOpen={openView} />
          </div>
          <span className="floor__number">05</span>
        </section>

        <section className="floor floor--ieee" id="ieee-floor">
          <FloorLabel eyebrow="06 / the society door" title="IEEE" copy="Leadership, workshops, school sessions and the people gathered around a useful idea." />
          <div className="ieee-door"><Door id="ieee" label="IEEE" subtitle="education society / KPRIET" icon={<Network size={42} />} onOpen={openView} /></div>
          <span className="floor__number">06</span>
        </section>

        <section className="floor floor--contact" id="contact-floor">
          <FloorLabel eyebrow="07 / leave a note" title="Contact me" copy="For a collaboration, a conversation, or simply a good technical question." />
          <div className="contact-wire">
            <ContactCard icon={<FileText size={24} />} label="Balakumaran S S" sub="name" />
            <ContactCard href={profile.socialLinks[0].url} icon={<Network size={24} />} label="LinkedIn" sub="connect" />
            <ContactCard href={profile.socialLinks[1].url} icon={<Code2 size={24} />} label="GitHub" sub="repositories" />
            <ContactCard href={`mailto:${contact.email}`} icon={<Mail size={24} />} label="Email" sub="write a note" />
            <ContactCard icon={<FileText size={24} />} label="Resume" sub="coming soon" />
          </div>
          <div className="footer-plaque">BALAKUMARAN S S — 2026 — BUILT WITH PIXELS &amp; CODE</div>
          <span className="floor__number">07</span>
        </section>
      </div>

      {view === 'projects' && <Balcony title="Projects" subtitle="public repositories / fetched from GitHub" papers={repos.map((repo) => ({ id: String(repo.id), title: repo.name, subtitle: repo.language ?? 'repository', kind: 'project' as const, image: null, description: repo.description ?? 'No description supplied.', payload: modalForRepo(repo) }))} selected={selectedPaper} onSelect={setSelectedPaper} onOpen={(payload) => openModal(payload)} onBack={closeView} status={repoStatus} error={repoError} onRetry={() => { setRepoStatus('loading'); setRepoError('') }} />}
      {view === 'internships' && <Balcony title="Internships" subtitle="work learned in motion" papers={internships.entries.map((entry) => ({ id: entry.id, title: entry.organization, subtitle: entry.role, kind: 'internship' as const, image: entry.supportingCertificates[0], description: entry.description, payload: { title: entry.organization, eyebrow: entry.role, description: entry.description, tags: entry.technologies, image: asset(entry.supportingCertificates[0]), action: { label: 'View certificate', href: asset(entry.supportingCertificates[0]) } } }))} selected={selectedPaper} onSelect={setSelectedPaper} onOpen={(payload) => openModal(payload)} onBack={closeView} status="ready" error="" onRetry={() => undefined} />}
      {view && !['projects', 'internships'].includes(view) && <RoomView view={view} onBack={closeView} onOpen={openModal} />}
      {modal && <DetailModal content={modal} onClose={() => setModal(null)} />}
    </main>
  )
}

function HUD({ menuOpen, setMenuOpen, soundOn, setSoundOn, onTrophy }: { menuOpen: boolean; setMenuOpen: (value: boolean) => void; soundOn: boolean; setSoundOn: (value: boolean) => void; onTrophy: () => void }) {
  return <header className="hud" aria-label="Portfolio controls"><div className="hud__logo">BSS / 2026</div><div className="hud__actions"><button className="hud__button" type="button" aria-label={soundOn ? 'Mute sound' : 'Sound muted'} aria-pressed={soundOn} onClick={() => setSoundOn(!soundOn)}>{soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}</button><button className="hud__button" type="button" aria-label="Go to achievements" onClick={onTrophy}><Trophy size={20} /></button><button className="hud__button" type="button" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu size={22} /></button></div>{soundOn && <div className="hud__status">Sound is on. Ambient audio is reserved for a later pass.</div>}</header>
}

function MenuPanel({ onNavigate }: { onNavigate: (id: string) => void }) {
  const links = [['about-floor', 'About Me'], ['education-floor', 'Education'], ['projects-floor', 'Projects'], ['competitions-floor', 'Competitions'], ['awards-floor', 'Awards'], ['skills-floor', 'Skills'], ['ieee-floor', 'IEEE'], ['contact-floor', 'Contact']]
  return <nav className="menu-panel menu-panel--open" id="portfolio-menu"><span className="menu-panel__caption">walk the hallway</span>{links.map(([id, label]) => <button type="button" key={id} onClick={() => onNavigate(id)}>{label}</button>)}</nav>
}

function Portrait() { return <div className="portrait-wrap"><span className="portrait-note portrait-note--top">open notebook</span><span className="portrait-note portrait-note--bottom">keep making</span><div className="portrait-paper"><img src={asset(profile.photo)} alt="Balakumaran S S in formal attire" /><div className="portrait-paper__caption"><span>Balakumaran S S</span><small>backend / AI / systems</small></div></div></div> }

function FloorLabel({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) { return <div className="floor__label"><p>{eyebrow}</p><h2>{title}</h2><small>{copy}</small></div> }

function FloorWithDoors({ id, number, label, title, doors, onOpen }: { id: string; number: string; label: string; title: string; doors: [Exclude<ViewId, null>, string, string][]; onOpen: (view: Exclude<ViewId, null>) => void }) { return <section className="floor" id={id}><FloorLabel eyebrow={`${number} / ${label}`} title={title} copy="Choose a door. Each one opens into a real part of the archive." /><div className="door-grid">{doors.map(([key, name, subtitle], index) => <div className="door-slot" key={key}><span className={`door-arrow door-arrow--${index ? 'right' : 'left'}`}>↝</span><Door id={key} label={name} subtitle={subtitle} icon={iconFor[key] ? (() => { const Icon = iconFor[key]; return <Icon size={44} /> })() : <Award size={44} />} onOpen={onOpen} /></div>)}</div><span className="floor__number">{number}</span></section> }

function Door({ id, label, subtitle, icon, onOpen }: { id: Exclude<ViewId, null>; label: string; subtitle: string; icon: React.ReactNode; onOpen: (view: Exclude<ViewId, null>) => void }) {
  const mark = id === 'projects' ? '</>' : id === 'internships' ? 'API' : id === 'education' ? 'learn' : id === 'certifications' ? 'verified' : id === 'core' ? 'code' : id === 'ai' ? 'AI' : 'IEEE'
  return <button className={`door door--${id}`} type="button" onClick={() => onOpen(id)} aria-label={`Open ${label}`}>
    <span className="door__sign">{label}</span>
    <span className="door__badge">{icon}</span>
    <span className="door__sticker door__sticker--one">{mark}</span>
    <span className="door__sticker door__sticker--two">{id === 'projects' ? 'repo' : id === 'internships' ? 'work' : 'note'}</span>
    <span className="door__paper-note">{id === 'ieee' ? 'society / events' : 'open archive'}</span>
    <span className="door__knob" /><span className="door__caption">{subtitle}</span>
  </button>
}

type FrameEntry = { id: string; name: string; year?: number | null; result: string; category: string; asset?: string | null; description?: string | null; organizer?: string | null }
function Frames({ entries, onOpen }: { entries: FrameEntry[]; onOpen: (entry: FrameEntry) => void }) { return <div className="frames-line">{entries.map((entry) => <button className="frame" type="button" key={entry.id} onClick={() => onOpen(entry)}>{entry.asset ? <img src={asset(entry.asset)} alt="" /> : <div className="frame__thumb">{entry.category}</div>}<span className="frame__label">{entry.name}</span><span className="frame__sub">{entry.result}</span></button>)}</div> }

function ContactCard({ href, icon, label, sub }: { href?: string; icon: React.ReactNode; label: string; sub: string }) { const content = <>{icon}<span>{label}</span><small>{sub}</small></>; return href ? <a className="contact-card" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{content}</a> : <div className="contact-card">{content}</div> }

type Paper = { id: string; title: string; subtitle: string; kind: PaperKind; image: string | null; description: string; payload: ModalPayload }
function Balcony({ title, subtitle, papers, selected, onSelect, onOpen, onBack, status, error, onRetry }: { title: string; subtitle: string; papers: Paper[]; selected: string | null; onSelect: (id: string) => void; onOpen: (payload: ModalPayload) => void; onBack: () => void; status: 'idle' | 'loading' | 'error' | 'ready'; error: string; onRetry: () => void }) {
  const handlePaper = (paper: Paper) => { if (selected === paper.id) onOpen(paper.payload); else onSelect(paper.id) }
  return <section className="balcony" aria-label={`${title} balcony`}><button className="back-button" type="button" onClick={onBack} aria-label="Return to hallway"><ArrowLeft size={22} /></button><div className="cloud cloud--one" /><div className="cloud cloud--two" /><div className="cloud cloud--three" /><div className="skyline" /><div className="balcony-rail" /><div className="balcony__title"><p>{subtitle}</p><h2>{title}</h2></div>{status === 'loading' && <div className="balcony__note">checking the GitHub shelves…</div>}{status === 'error' && <div className="balcony__note">{error} <button type="button" className="under-link" onClick={onRetry}><RefreshCw size={14} /> retry</button></div>}{status === 'ready' && papers.length === 0 && <div className="balcony__note">No public papers found yet.</div>}{status === 'ready' && papers.length > 0 && <div className="clothesline">{papers.map((paper, index) => <button className={`paper ${selected === paper.id ? 'paper--selected' : ''}`} aria-pressed={selected === paper.id} style={{ '--tilt': `${index % 2 ? 2 : -1}deg` } as React.CSSProperties} type="button" key={paper.id} onClick={() => handlePaper(paper)}><div className="paper__thumb">{paper.image ? <img src={asset(paper.image)} alt="" /> : <span className="paper__placeholder"><i /><i /><i /><b>{paper.kind === 'project' ? 'code sketch' : 'archive note'}</b></span>}</div><span className="paper__label">{paper.kind}</span><h3>{paper.title}</h3><span className="paper__hint">{selected === paper.id ? 'click again to open' : 'tap to preview'}</span></button>)}</div>}<div className="balcony__note">{status === 'ready' && papers.length > 0 ? 'select a paper, then open its note' : 'the balcony is still being pinned'}</div></section>
}

function RoomView({ view, onBack, onOpen }: { view: Exclude<ViewId, null>; onBack: () => void; onOpen: (payload: ModalPayload) => void }) {
  const heading = view === 'core' ? 'Core & languages' : view === 'ai' ? 'AI/ML, security & tools' : view === 'ieee' ? 'IEEE Education Society' : view[0].toUpperCase() + view.slice(1)
  let entries: { title: string; meta: string; description: string; tags?: string[]; asset?: string | null }[] = []
  if (view === 'education') entries = education.entries.map((entry) => ({ title: entry.degree, meta: entry.institution, description: entry.performance ? Object.values(entry.performance).join(' / ') : '', tags: entry.achievements }))
  if (view === 'certifications') entries = certifications.entries.map((entry) => ({ title: entry.name, meta: entry.issuer ?? 'Issuer not listed', description: entry.classification, tags: entry.relevantSkills, asset: entry.certificateAsset }))
  if (view === 'core') entries = skills.categories.filter((category) => ['programming-languages', 'java-backend', 'backend-technologies', 'core-cs'].includes(category.id)).map((category) => ({ title: category.name, meta: 'skills', description: category.skills.join(' · '), tags: category.skills }))
  if (view === 'ai') entries = skills.categories.filter((category) => ['frontend', 'ai-ml', 'databases', 'cybersecurity-networking', 'tools-platforms'].includes(category.id)).map((category) => ({ title: category.name, meta: 'skills', description: category.skills.join(' · '), tags: category.skills }))
  if (view === 'ieee') entries = ieee.events.map((event) => ({ title: event.name, meta: event.date ?? event.year?.toString() ?? 'date unresolved', description: event.description, tags: [event.role, event.participantCount ? `${event.participantCount} participants` : 'leadership'] }))
  return <section className="room-overlay" aria-label={`${heading} detail`}><button className="back-button room-close" type="button" onClick={onBack} aria-label="Return to hallway"><ArrowLeft size={22} /></button><div className="room-sheet"><p className="detail-modal__eyebrow">a room in the hallway</p><h2>{heading}</h2><div className="room-grid">{entries.map((entry, index) => <article className="room-entry" key={`${entry.title}-${index}`}><span className="room-entry__meta">{entry.meta}</span><h3>{entry.title}</h3><p>{entry.description}</p>{entry.tags && <ul>{entry.tags.slice(0, 5).map((tag) => <li key={tag}>{tag}</li>)}</ul>}{entry.asset && <button className="under-link" type="button" onClick={() => onOpen({ title: entry.title, eyebrow: entry.meta, description: entry.description, tags: entry.tags ?? [], image: entry.asset ? asset(entry.asset) : null })}>view evidence <ArrowUpRight size={14} /></button>}</article>)}</div></div></section>
}

function DetailModal({ content, onClose }: { content: ModalPayload; onClose: () => void }) { return <div className="modal-backdrop" role="presentation" onMouseDown={onClose}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onMouseDown={(event) => event.stopPropagation()}><button className="detail-modal__close" type="button" onClick={onClose} aria-label="Close details"><X size={20} /></button><div className="detail-modal__paper-head"><span>project details</span><small>{content.eyebrow}</small></div><h2 id="detail-title">{content.title}</h2><p className="detail-modal__body">{content.description}</p>{content.image && <img className="detail-modal__media" src={content.image} alt="Supporting evidence" />}{content.tags.length > 0 && <><div className="detail-modal__section-title">tech stack</div><div className="tech-list">{content.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></>}{content.action && <a className="modal-action" href={content.action.href} target="_blank" rel="noreferrer">{content.action.label} <ExternalLink size={16} /></a>}</section></div> }
