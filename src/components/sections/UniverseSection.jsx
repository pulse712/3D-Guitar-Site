const CARDS = [
  {
    num: 'FT-1 Professional',
    title: 'Finger Protectors & Extensions',
    desc: 'Medical-grade protection engineered for injured musicians, adaptive players, and field-grade grip.',
    cta: 'Shop Now',
    accent: true,
  },
  {
    num: 'Signature Series',
    title: 'Custom Guitars',
    desc: 'Handbuilt bodies, hand-selected tonewoods, personalized inlays. Configured to your exact spec.',
    cta: 'Shop Now',
  },
  {
    num: 'Atelier Collection',
    title: 'More Guitars',
    desc: 'Twenty-four in-stock builds spanning flame maple, quilt, carbon fiber, and meteorite inlay.',
    cta: 'Shop Now',
  },
]

export default function UniverseSection() {
  return (
    <section className="section universe">
      <div className="container">
        <p className="section-label">01 — The Universe</p>
        <h2 className="section-title">Plug it in. Rock your universe.</h2>
        <div className="card-grid three">
          {CARDS.map((card) => (
            <article key={card.title} className={`glass-card ${card.accent ? 'accent' : ''}`}>
              <p className="card-num">{card.num}</p>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <a href="#" className="card-cta">{card.cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
