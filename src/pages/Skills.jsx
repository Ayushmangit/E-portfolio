const skillGroups = [
  {
    category: 'Frontend',
    icon: '◈',
    skills: [
      { name: 'React.js', level: 90, note: 'Hooks, Context, custom renderers' },
      { name: 'JavaScript / ES2024', level: 88, note: 'Async patterns, performance tuning' },
      { name: 'HTML & CSS', level: 85, note: 'Semantic, accessible, responsive' },
      { name: 'Tailwind CSS', level: 82, note: 'Utility-first, design systems' },
    ],
  },
  {
    category: 'Backend',
    icon: '◇',
    skills: [
      { name: 'AdonisJS', level: 88, note: 'MVC, Lucid ORM, middleware chains' },
      { name: 'Go (Golang)', level: 80, note: 'Concurrency, HTTP servers, CLIs' },
      { name: 'Node.js', level: 85, note: 'REST APIs, streaming, event loops' },
      { name: 'REST & JSON:API', level: 87, note: 'API design & versioning' },
    ],
  },
  {
    category: 'Database',
    icon: '◉',
    skills: [
      { name: 'PostgreSQL', level: 85, note: 'Indexing, query optimisation, migrations' },
      { name: 'Redis', level: 72, note: 'Caching, pub/sub, session store' },
      { name: 'SQL', level: 88, note: 'CTEs, window functions, EXPLAIN plans' },
    ],
  },
  {
    category: 'DevOps & Infra',
    icon: '◎',
    skills: [
      { name: 'CI/CD Pipelines', level: 84, note: 'GitHub Actions, GitLab CI' },
      { name: 'Docker', level: 80, note: 'Multi-stage builds, Compose' },
      { name: 'Linux / Bash', level: 78, note: 'Shell scripting, server admin' },
      { name: 'Git', level: 90, note: 'Branching strategies, rebase flows' },
    ],
  },
]

function SkillBar({ name, level, note, delay }) {
  return (
    <div
      className="group py-4 border-b border-ink-100 last:border-0 animate-fade-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className="flex items-center justify-between mb-2">
        <div>
          <span className="font-sans text-sm font-medium text-ink-800">{name}</span>
          <span className="font-mono text-xs text-ink-300 ml-3">{note}</span>
        </div>
        <span className="font-mono text-xs text-gold">{level}%</span>
      </div>
      <div className="h-px bg-ink-100 relative">
        <div
          className="absolute top-0 left-0 h-px bg-gold transition-all duration-1000"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-16 animate-fade-up">
        <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">Expertise</p>
        <h1 className="font-serif text-5xl md:text-7xl text-ink-900 mb-6">Skills</h1>
        <p className="text-ink-400 max-w-xl leading-relaxed">
          Technologies I work with daily and the depth I've reached. No fluff — just an honest snapshot.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-x-16 gap-y-14">
        {skillGroups.map((group, gi) => (
          <section key={group.category}>
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-gold text-lg">{group.icon}</span>
              <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-ink-400">
                {group.category}
              </h2>
            </div>
            <div>
              {group.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  {...skill}
                  delay={gi * 100 + si * 60}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Philosophy */}
      <section className="mt-20 border-t border-ink-100 pt-16 grid md:grid-cols-3 gap-12">
        {[
          { title: 'I ship.', body: 'Production experience over side projects. I\'ve seen things break at scale and learned what it takes to keep systems healthy.' },
          { title: 'I learn fast.', body: 'Go was a weekend project that became a production service. Picking up new tools is never the bottleneck — depth is built by doing.' },
          { title: 'I care about craft.', body: 'Clean APIs, readable code, honest documentation. These aren\'t optional — they\'re the product.' },
        ].map(({ title, body }) => (
          <div key={title}>
            <h3 className="font-serif text-2xl text-ink-900 mb-3">{title}</h3>
            <p className="text-sm text-ink-400 leading-relaxed">{body}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
