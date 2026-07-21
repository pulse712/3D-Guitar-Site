const HERO_IMG = 'https://galaxy-luxe-starfield.lovable.app/assets/hero-guitar-CGKPs3-i.png'

export default function Hero() {
  return (
    <section className="hero section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="kicker">Est. 1996 · United States of America</p>
          <h1>
            Celebrating
            <span className="hero-years">30 Years</span>
            Of Excellence
          </h1>
          <p className="hero-tagline">Serving Musicians Worldwide.</p>
          <p className="hero-desc">
            Custom-designed guitars, professional FT-1 finger protection, and specialized
            services for players on every continent.
          </p>
          <div className="hero-cta">
            <a className="btn primary" href="#">Shop Guitars</a>
            <a className="btn ghost" href="#">Finger Protectors</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-glow" />
          <img
            src={HERO_IMG}
            alt="Galaxy Custom Designed Electric Guitar with flame-maple sunburst body"
            className="hero-guitar"
          />
        </div>
      </div>
    </section>
  )
}
