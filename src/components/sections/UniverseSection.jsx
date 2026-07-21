// Product image URLs — real Galaxy Guitar product photos
const CARDS = [
  {
    img: '/ft1-protectors.jpg',
    label: 'Finger Protectors & Extensions',
    alt: 'Galaxy FT-1 Finger Protectors',
  },
  {
    img: '/guitar-trb3-invader.jpg',
    label: 'Custom Guitars',
    alt: 'Galaxy TRB-3 Invader Custom Guitar',
  },
  {
    img: '/guitar-caribbean-blue.jpg',
    label: 'More Guitars',
    alt: 'Galaxy TRB-3 Invader Caribbean Blue Flamed Maple',
  },
]

// Extra gallery images shown in scrolling strip below
const GALLERY = [
  { img: '/guitar-sunburst2.jpg',    alt: 'Galaxy TRB-3 Sunburst Flamed Maple' },
  { img: '/guitar-midnight-black.jpg', alt: 'Galaxy TRB-3 Midnight Gloss Black' },
  { img: '/guitar-purple-burst.jpg', alt: 'Galaxy TRB-3 Purple Burst' },
  { img: '/guitar-caribbean-blue.jpg', alt: 'Galaxy TRB-3 Caribbean Blue' },
  { img: '/ft1-xl-extension.jpg',    alt: 'Galaxy FT-1 XL Finger Extension' },
  { img: '/ft1-ultra.jpg',           alt: 'Galaxy FT-1 Ultra Extender' },
  // duplicate for seamless marquee
  { img: '/guitar-sunburst2.jpg',    alt: 'Galaxy TRB-3 Sunburst Flamed Maple' },
  { img: '/guitar-midnight-black.jpg', alt: 'Galaxy TRB-3 Midnight Gloss Black' },
  { img: '/guitar-purple-burst.jpg', alt: 'Galaxy TRB-3 Purple Burst' },
  { img: '/guitar-caribbean-blue.jpg', alt: 'Galaxy TRB-3 Caribbean Blue' },
  { img: '/ft1-xl-extension.jpg',    alt: 'Galaxy FT-1 XL Finger Extension' },
  { img: '/ft1-ultra.jpg',           alt: 'Galaxy FT-1 Ultra Extender' },
]

export default function UniverseSection() {
  return (
    <section className="section universe">
      <div className="container">
        <div className="product-card-grid">
          {CARDS.map((card) => (
            <div key={card.label} className="product-card">
              <div className="product-card-img-wrap">
                <img src={card.img} alt={card.alt} className="product-card-img" />
              </div>
              <a href="#" className="btn shop-now-btn">SHOP NOW</a>
              <p className="product-card-label">{card.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Auto-scrolling gallery strip */}
      <div className="gallery-strip" aria-label="Guitar gallery">
        <div className="gallery-track">
          {GALLERY.map((item, i) => (
            <img key={i} src={item.img} alt={item.alt} className="gallery-thumb" />
          ))}
        </div>
      </div>
    </section>
  )
}
