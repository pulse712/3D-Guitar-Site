// Product image URLs — these match the reference screenshots (guitar/finger images)
const CARDS = [
  {
    img: 'https://galaxy-luxe-starfield.lovable.app/assets/guitar-red-CjXWUUge.png',
    label: 'Finger Protectors & Extensions',
    alt: 'Galaxy FT-1 finger protector on guitar strings',
  },
  {
    img: 'https://galaxy-luxe-starfield.lovable.app/assets/hero-guitar-CGKPs3-i.png',
    label: 'Custom Guitars',
    alt: 'Galaxy custom sunburst electric guitar',
  },
  {
    img: 'https://galaxy-luxe-starfield.lovable.app/assets/guitar-red-CjXWUUge.png',
    label: 'More Guitars',
    alt: 'Galaxy more guitars collection',
  },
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
    </section>
  )
}
