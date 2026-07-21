const ITEMS = [
  'Professional Finger Protection for Injured Musicians',
  'Find Your Galaxy Guitar — Plug It In, Rock Your Universe!',
  'Galaxy Custom Designed Guitars',
  'The Global Leader for Professional Finger Protection',
  '30 Years Serving Musicians Worldwide',
  'Ships to 84 Countries via FedEx',
]

export default function TopScroller() {
  const track = [...ITEMS, ...ITEMS]

  return (
    <div className="top-scroller" aria-label="Announcements">
      <div className="top-scroller-track">
        {track.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  )
}
