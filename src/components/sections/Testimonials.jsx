const QUOTES = [
  {
    text: 'The FT-1 saved my tour. Fractured my index the night before Berlin and still played every show.',
    author: 'M. Karlsson · Session Guitarist, Stockholm',
  },
  {
    text: 'Custom Galaxy build arrived in Tokyo tuned, intonated, and gorgeous. Thirty years of craft in every fret.',
    author: 'R. Nakamura · Studio Owner, Tokyo',
  },
  {
    text: 'As a below-elbow amputee, the adaptive FT-1 changed what I thought was possible on a fretboard.',
    author: 'J. Alvarez · Adaptive Musician, Austin',
  },
]

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <p className="section-label">04 — In Musicians&apos; Words</p>
        <h2 className="section-title">Trusted on every continent.</h2>
        <div className="card-grid three">
          {QUOTES.map((q) => (
            <blockquote key={q.author} className="quote-card">
              <span className="quote-mark">&ldquo;</span>
              <p>{q.text}</p>
              <footer>{q.author}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
