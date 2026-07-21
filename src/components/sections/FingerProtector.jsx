const GUITAR_IMG = 'https://galaxy-luxe-starfield.lovable.app/assets/guitar-red-CjXWUUge.png'

const FEATURES = [
  { icon: '♪', title: 'Musicians', desc: 'Faster fret transitions, callus-free practice, cleaner tone.' },
  { icon: '✦', title: 'Military', desc: 'Field-grade grip protection for radio, rope, and rifle.' },
  { icon: '◈', title: 'Prosthetic', desc: 'Tuned for adaptive users — bespoke sizing per finger.' },
  { icon: '◉', title: 'Worldwide', desc: 'Shipped in 84 countries. Six sizes. One universal fit system.' },
]

export default function FingerProtector() {
  return (
    <section className="section finger-protector">
      <div className="container fp-grid">
        <div className="fp-visual">
          <img src={GUITAR_IMG} alt="Galaxy custom electric guitar" className="fp-guitar" />
          <div className="fp-badge">
            <span>Galaxy FT-1</span>
            <strong>Model</strong>
            <em>FT-1 Aurora · 6 sizes</em>
          </div>
        </div>
        <div className="fp-copy">
          <p className="section-label">02 — Finger Protector FT-1</p>
          <h2 className="section-title">
            A shield for your smallest instrument — your hand.
          </h2>
          <p className="fp-lead">
            Engineered from medical-grade silicone and aerospace mesh, the Galaxy FT-1 adapts to any
            grip — from a Stratocaster solo to a rappel line to a prosthetic fingertip.
          </p>
          <div className="feature-grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="feature-item">
                <span className="feature-icon">{f.icon}</span>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="fp-actions">
            <a className="btn primary" href="#">Pre-Order · $89</a>
            <a className="btn link" href="#">Datasheet →</a>
          </div>
        </div>
      </div>
    </section>
  )
}
