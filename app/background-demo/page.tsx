import Link from 'next/link'
import profile from '../../src/data/profile.json'
import contact from '../../src/data/contact.json'

export default function BackgroundDemoLanding() {
  return <main className="background-demo background-demo--landing">
    <DemoHud />
    <div className="background-demo__landing-grid">
      <aside className="background-demo__mascot">reserved<br />mascot space</aside>
      <article className="background-demo__parchment">
        <p className="background-demo__eyebrow">background image demo / landing</p>
        <h1>Balakumaran S S</h1>
        <p className="background-demo__role">creative developer</p>
        <h2>about me</h2>
        <p>{profile.summary}</p>
        <div className="background-demo__links">
          <a href={profile.socialLinks[0].url} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.socialLinks[1].url} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`mailto:${contact.email}`}>Email</a>
          <a href="#demo-footer">Resume</a>
        </div>
      </article>
      <figure className="background-demo__portrait"><img src={`/${profile.photo}`} alt="Balakumaran S S" /><figcaption>dynamic HTML content</figcaption></figure>
    </div>
    <div className="background-demo__nav-card">
      <p>These are separate-page destinations placed over the generated room artwork.</p>
      <div><Link href="/background-demo/floor">Open floor demo</Link><Link href="/background-demo/balcony">Open balcony demo</Link></div>
    </div>
    <footer id="demo-footer">background demo · landing / floor / balcony</footer>
  </main>
}

function DemoHud() { return <header className="background-demo__hud"><span>BSS / background study</span><span>☰　◧　♜</span></header> }
