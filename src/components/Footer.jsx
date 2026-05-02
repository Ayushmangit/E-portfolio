export default function Footer() {
  return (
    <footer className="border-t border-ink-100 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-ink-300 tracking-wider">
          © {new Date().getFullYear()} — Built with React & Tailwind
        </p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/Ayushmangit" target="_blank" rel="noreferrer" className="font-mono text-xs text-ink-400 hover:text-gold transition-colors">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="font-mono text-xs text-ink-400 hover:text-gold transition-colors">LinkedIn</a>
          <a href="mailto:chauhanayushman505@email.com" className="font-mono text-xs text-ink-400 hover:text-gold transition-colors">Email</a>
        </div>
      </div>
    </footer>
  )
}
