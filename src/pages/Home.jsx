import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('animate-fade-up'); obs.disconnect() }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

const highlights = [
  { label: 'React.js', tag: 'Frontend' },
  { label: 'AdonisJS', tag: 'Backend' },
  { label: 'Go', tag: 'Systems' },
  { label: 'PostgreSQL', tag: 'Database' },
  { label: 'CI/CD', tag: 'DevOps' },
]

export default function Home() {
  const heroRef = useRef(null)
  const aboutRef = useReveal()
  const highlightsRef = useReveal()

  useEffect(() => {
    if (heroRef.current) {
      heroRef.current.classList.add('animate-fade-up')
    }
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-6">
      {/* Hero */}
      <section
        ref={heroRef}
        className="opacity-0 min-h-[80vh] flex flex-col justify-center py-20"
      >
        <p className="font-mono text-sm text-gold tracking-[0.2em] uppercase mb-6">
          Full-Stack Developer
        </p>
        <h1 className="font-serif text-6xl md:text-8xl text-ink-900 leading-[1.05] mb-8">
          Building things<br />
          <em className="not-italic text-gold">that matter.</em>
        </h1>
        <p className="font-sans text-lg text-ink-400 max-w-xl leading-relaxed mb-10">
          I design and ship performant web systems — from polished React interfaces to robust Go services and zero-downtime pipelines.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-ink-900 text-cream font-mono text-sm px-6 py-3 hover:bg-ink-700 transition-colors"
          >
            View Projects
            <span className="text-gold">→</span>
          </Link>
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 border border-ink-200 text-ink-600 font-mono text-sm px-6 py-3 hover:border-ink-400 hover:text-ink-900 transition-colors"
          >
            My Stack
          </Link>
        </div>

        {/* scroll hint */}
        <div className="mt-16 flex items-center gap-3">
          <div className="w-12 h-px bg-ink-200" />
          <span className="font-mono text-xs text-ink-300 tracking-widest">SCROLL</span>
        </div>
      </section>

      {/* About strip */}
      {/* About */}
      <section style={{ borderTop: "1px solid var(--ink-100)", paddingTop: 80, paddingBottom: 80, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
        <div>
          <p className="mono" style={{ fontSize: 11, color: "var(--ink-300)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>About</p>
          <h2 className="serif" style={{ fontSize: 40, color: "var(--ink-900)", lineHeight: 1.2 }}>Code is craft.<br />I take it seriously.</h2>
        </div>
        <div style={{ color: "var(--ink-400)", lineHeight: 1.85, display: "flex", flexDirection: "column", gap: 20 }}>
          <p>Hi, I'm <span style={{ color: "var(--ink-900)", fontWeight: 500 }}>Ayushman Chauhan</span> — a full-stack developer with a strong grip on both frontend polish and backend architecture. I thrive in end-to-end ownership — from designing the schema to shipping the feature.</p>
          <p>Outside of code, I invest in personality development and continuous learning — I document those discoveries in my <button onClick={() => setPage("Academics")} style={{ color: "var(--gold)", borderBottom: "1px solid rgba(201,168,76,0.4)", background: "none", border: "none", borderBottom: "1px solid rgba(201,168,76,0.4)", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", color: "var(--gold)" }}>Academics</button> journal.</p>
          <p>Currently open to interesting opportunities and collaboration.</p>
        </div>
      </section>
      {/* Tech highlights */}
      <section
        ref={highlightsRef}
        className="opacity-0 border-t border-ink-100 py-20"
      >
        <p className="font-mono text-xs text-ink-300 tracking-[0.2em] uppercase mb-10">Core Stack</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-ink-100">
          {highlights.map(({ label, tag }) => (
            <div key={label} className="bg-cream p-8 group hover:bg-ink-900 transition-colors duration-300">
              <p className="font-mono text-xs text-ink-300 group-hover:text-ink-400 mb-3">{tag}</p>
              <p className="font-serif text-2xl text-ink-900 group-hover:text-gold transition-colors">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-ink-100 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-mono text-xs text-ink-300 tracking-[0.2em] uppercase mb-2">Let's Connect</p>
          <h3 className="font-serif text-3xl text-ink-900">Got a project in mind?</h3>
        </div>
        <a
          href="mailto:you@email.com"
          className="inline-flex items-center gap-3 border border-gold text-gold font-mono text-sm px-8 py-4 hover:bg-gold hover:text-ink-900 transition-all duration-300"
        >
          Say Hello <span>→</span>
        </a>
      </section>
    </div>
  )
}
