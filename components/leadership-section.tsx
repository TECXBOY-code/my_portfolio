const recognition = [
  "Student Lead, Limkokwing Innovation Hub",
  "Global Sustainability Challenge 2026–27: Phase 2 BUILD (SwiftRelief)",
  "Accepted into Aspire Leaders",
]

export function LeadershipSection() {
  return (
    <section className="section section-tinted" id="leadership" aria-labelledby="leadership-title">
      <div className="container narrow-container">
        <div className="section-heading">
          <p className="eyebrow">Leadership &amp; Recognition</p>
          <h2 className="section-title" id="leadership-title">Leadership &amp; Recognition</h2>
        </div>
        <ul className="recognition-list">
          {recognition.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </section>
  )
}
