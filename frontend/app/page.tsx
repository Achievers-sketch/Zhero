const capabilities = [
  { number: "01", title: "Equipment intelligence", description: "Build a structured record of equipment, models, locations, and service history." },
  { number: "02", title: "Evidence-based assistance", description: "Retrieve relevant technical information and present answers with traceable sources." },
  { number: "03", title: "Maintenance workflows", description: "Capture faults, coordinate engineering reviews, and keep maintenance actions traceable." },
  { number: "04", title: "Equipment status", description: "Explore equipment events and clearly labelled simulated telemetry as the platform grows." },
];

export default function Home() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="/"><span className="brand-mark">Z</span><span>zhero</span></a>
        <span className="topbar-note">Intelligent maintenance platform</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">MEDICAL EQUIPMENT INTELLIGENCE</p>
        <h1>Better insight.<br />More reliable maintenance.</h1>
        <p className="hero-copy">One workspace for equipment information, technical knowledge, and maintenance operations—designed for biomedical and clinical engineering teams.</p>
        <div className="hero-actions">
          <a className="primary-link" href="#capabilities">Explore the platform <span aria-hidden="true">→</span></a>
          <span className="status-note"><span className="status-dot" /> Foundation build · v0.1</span>
        </div>
      </section>
      <section className="capabilities" id="capabilities">
        <div className="section-heading"><p className="eyebrow">THE PLATFORM</p><h2>Built around the maintenance lifecycle.</h2></div>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <span className="card-number">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <footer className="footer"><span>© {new Date().getFullYear()} Zhero</span><span>Decision support for engineering teams. Human review remains essential.</span></footer>
    </main>
  );
}
