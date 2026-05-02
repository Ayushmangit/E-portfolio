import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'Distributed Task Queue',
    description: 'A high-throughput job queue built in Go with PostgreSQL as the persistence layer. Supports retries, dead-letter queues, and priority scheduling.',
    stack: ['Go', 'PostgreSQL', 'Docker'],
    category: 'Backend',
    status: 'Production',
    year: '2024',
    github: '#',
    live: null,
  },
  {
    id: 2,
    title: 'Dev Dashboard',
    description: 'Internal developer dashboard built with React and AdonisJS. Aggregates CI/CD pipeline statuses, deployment logs, and team metrics in one place.',
    stack: ['React.js', 'AdonisJS', 'PostgreSQL'],
    category: 'Full-Stack',
    status: 'Production',
    year: '2024',
    github: '#',
    live: '#',
  },
  {
    id: 3,
    title: 'CI/CD Pipeline Templates',
    description: 'Reusable GitHub Actions workflows for Node.js and Go projects. Covers linting, testing, Docker build & push, and Kubernetes rolling deploys.',
    stack: ['GitHub Actions', 'Docker', 'K8s'],
    category: 'DevOps',
    status: 'Open Source',
    year: '2023',
    github: '#',
    live: null,
  },
  {
    id: 4,
    title: 'Auth Service',
    description: 'Standalone OAuth2 + JWT authentication microservice using AdonisJS. Includes RBAC, refresh token rotation, and session management.',
    stack: ['AdonisJS', 'PostgreSQL', 'Redis'],
    category: 'Backend',
    status: 'Production',
    year: '2024',
    github: '#',
    live: null,
  },
  {
    id: 5,
    title: 'Real-time Analytics UI',
    description: 'A React dashboard consuming WebSocket streams for live data visualisation. Built with custom charting components and optimised rendering.',
    stack: ['React.js', 'WebSockets', 'Go'],
    category: 'Full-Stack',
    status: 'WIP',
    year: '2025',
    github: '#',
    live: null,
  },
  {
    id: 6,
    title: 'PostgreSQL Schema Migrator',
    description: 'CLI tool written in Go that manages schema migrations with version locking, dry-run mode, and automated rollback capabilities.',
    stack: ['Go', 'PostgreSQL'],
    category: 'DevOps',
    status: 'Open Source',
    year: '2023',
    github: '#',
    live: null,
  },
]

const categories = ['All', 'Full-Stack', 'Backend', 'DevOps']

const statusColor = {
  Production: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Open Source': 'bg-blue-50 text-blue-700 border-blue-200',
  WIP: 'bg-amber-50 text-amber-700 border-amber-200',
}

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-14 animate-fade-up">
        <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">Work</p>
        <h1 className="font-serif text-5xl md:text-7xl text-ink-900 mb-6">Projects</h1>
        <p className="text-ink-400 max-w-xl leading-relaxed">
          A selection of things I've built — production systems, open-source tools, and experiments that pushed me to grow.
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-10 border-b border-ink-100 pb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`font-mono text-xs px-4 py-2 border transition-all ${
              filter === cat
                ? 'bg-ink-900 text-cream border-ink-900'
                : 'border-ink-200 text-ink-400 hover:border-ink-400 hover:text-ink-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-100">
        {filtered.map((project, i) => (
          <article
            key={project.id}
            className="bg-cream p-8 flex flex-col gap-5 group hover:bg-ink-900 transition-all duration-300 animate-fade-up"
            style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className={`font-mono text-[10px] px-2 py-0.5 border rounded-sm ${statusColor[project.status]} group-hover:bg-transparent group-hover:border-ink-600 group-hover:text-ink-400`}>
                  {project.status}
                </span>
              </div>
              <span className="font-mono text-xs text-ink-300 group-hover:text-ink-500">{project.year}</span>
            </div>

            <div className="flex-1">
              <h2 className="font-serif text-2xl text-ink-900 group-hover:text-gold transition-colors mb-3 leading-tight">
                {project.title}
              </h2>
              <p className="text-sm text-ink-400 group-hover:text-ink-300 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map(s => (
                <span key={s} className="font-mono text-[10px] text-ink-400 group-hover:text-ink-500 border border-ink-100 group-hover:border-ink-700 px-2 py-0.5">
                  {s}
                </span>
              ))}
            </div>

            <div className="flex gap-4 pt-2 border-t border-ink-100 group-hover:border-ink-700">
              {project.github && (
                <a href={project.github} className="font-mono text-xs text-ink-400 group-hover:text-gold hover:underline transition-colors">
                  GitHub →
                </a>
              )}
              {project.live && (
                <a href={project.live} className="font-mono text-xs text-ink-400 group-hover:text-gold hover:underline transition-colors">
                  Live →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-ink-300 font-mono text-sm">
          No projects in this category yet.
        </div>
      )}
    </div>
  )
}
