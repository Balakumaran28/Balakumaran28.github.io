'use client'

import Link from 'next/link'
import { useState } from 'react'

const papers = ['ServiceFlow', 'AI Response Evaluator', 'TimberKitty', 'IEEE Day 2026', 'Young Multi']

export default function BackgroundDemoBalcony() {
  const [selected, setSelected] = useState(1)
  return <main className="background-demo background-demo--balcony">
    <DemoHud />
    <Link className="background-demo__back" href="/background-demo">← landing demo</Link>
    <div className="background-demo__balcony-heading"><p>background image demo / dynamic paper layer</p><h1>Projects balcony</h1></div>
    <div className="background-demo__clothesline">{papers.map((paper, index) => <button className={`background-demo__paper ${selected === index ? 'is-selected' : ''}`} key={paper} onClick={() => setSelected(index)}><span className="background-demo__clip" /><small>dynamic HTML card</small><strong>{paper}</strong><i>{selected === index ? 'selected / color preview' : 'grayscale sketch'}</i></button>)}</div>
    <div className="background-demo__hint">The skyline, railing and floor come from one generated image. Papers and selection state remain interactive HTML.</div>
  </main>
}

function DemoHud() { return <header className="background-demo__hud"><span>BSS / background study</span><span>☰　◧　♜</span></header> }
