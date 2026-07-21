const HERO_IMG = 'https://galaxy-luxe-starfield.lovable.app/assets/hero-guitar-CGKPs3-i.png'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">

        {/* Top-right celebration text */}
        <div className="hero-copy">
          <p className="hero-celebrating">
            <em>Celebrating</em>
          </p>
          <p className="hero-years-line">30 Years Of Excellence!</p>
          <p className="hero-tagline">Serving Musicians Worldwide.</p>
          <div className="hero-flag" aria-label="United States flag">🇺🇸</div>
        </div>

        {/* Centered guitar with glow */}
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
