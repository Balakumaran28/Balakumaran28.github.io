import Link from 'next/link'

export default function BackgroundDemoFloor() {
  return <main className="background-demo background-demo--floor">
    <DemoHud />
    <Link className="background-demo__back" href="/background-demo">← landing demo</Link>
    <div className="background-demo__floor-heading"><p>background image demo / reusable floor</p><h1>Education &amp; certifications</h1></div>
    <div className="background-demo__doors">
      <Link className="background-demo__door" href="/background-demo"><span>education</span><strong>learn</strong><small>dynamic door layer</small></Link>
      <Link className="background-demo__door" href="/background-demo/balcony"><span>certifications</span><strong>verified</strong><small>dynamic door layer</small></Link>
    </div>
    <div className="background-demo__hint">The corridor, walls and floor come from one generated image. Doors and signs remain HTML.</div>
  </main>
}

function DemoHud() { return <header className="background-demo__hud"><span>BSS / background study</span><span>☰　◧　♜</span></header> }
