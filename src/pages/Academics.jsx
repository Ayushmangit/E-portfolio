import { useState } from 'react'

const units = [
  {
    id: 1,
    unit: "Unit 1",
    title: "Self Introduction — II: A Recap",
    hours: 4,
    category: "Self Development",
    description: "A recap and practical session on self-introduction techniques, presentation skills, and receiving structured feedback.",
    topics: [
      { label: "a", text: "Preparation checklist" },
      { label: "b", text: "Presentation of self introduction by students in the class." },
      { label: "c", text: "Recorded Presentation to be submitted by students and feedback to be provided." },
    ],
    notes: "",
    status: "Completed",
    tags: ["presentation", "self-intro", "feedback"],
  },
  {
    id: 2,
    unit: "Unit 2",
    title: "Public Speaking — III",
    hours: 4,
    category: "Communication",
    description: "To instill the confidence in students, activities around public speaking to be conducted in the class.",
    topics: [
      { label: "a", text: "Extempore" },
      { label: "b", text: "JAM sessions" },
      { label: "c", text: "Continuous Story" },
      { label: "d", text: "Pitch-a-Product Presentation" },
    ],
    notes: "JAM sessions were intense — the key is to not pause and let your brain catch up to your mouth. Extempore taught me to structure thoughts in seconds: Point → Reason → Example.",
    status: "Completed",
    tags: ["public speaking", "confidence", "extempore", "JAM"],
  },
  {
    id: 3,
    unit: "Unit 3",
    title: "Effective Writing Skills — III",
    hours: 5,
    category: "Writing",
    description: "Focused practice on essay writing techniques, structure, and computer-based writing exercises.",
    topics: [
      { label: "a", text: "Importance of Essay writing" },
      { label: "b", text: "Essay writing techniques" },
      { label: "c", text: "Sample essays to be discussed and analyzed in the class." },
      { label: "d", text: "Ample writing practice to be given on computer systems." },
    ],
    notes: "The best essays have one clear argument. Everything else is evidence or elaboration. Don't write to fill space — write to convince.",
    status: "Completed",
    tags: ["essay", "writing", "structure"],
  },
  {
    id: 4,
    unit: "Unit 4",
    title: "Dynamics of a Group Discussion — III",
    hours: 7,
    category: "Group Dynamics",
    description: "Deep dive into non-verbal communication, GD evaluation frameworks, and online GD norms.",
    topics: [
      { label: "a", text: "Importance of Non Verbal Communication in a GD." },
      { label: "b", text: "Sample GDs to be shown and discussed." },
      { label: "c", text: "Peer Evaluation as well as Faculty Evaluation of the GDs conducted." },
      { label: "d", text: "Norms of Online Group Discussion." },
    ],
    notes: "Non-verbal signals in a GD matter as much as what you say. Eye contact, nodding, and open posture signal engagement. The person who summarises often wins the room.",
    status: "Completed",
    tags: ["GD", "non-verbal", "teamwork", "evaluation"],
  },
  {
    id: 5,
    unit: "Unit 5",
    title: "Interview Skills",
    hours: 10,
    category: "Career",
    description: "Comprehensive preparation for interviews — from dos and don'ts to FAQs and trait assessment.",
    topics: [
      { label: "a", text: "An Introduction" },
      { label: "b", text: "Interview Checklist: Dos and Don'ts" },
      { label: "c", text: "Traits generally assessed during an interview." },
      { label: "d", text: "FAQs to be discussed and practised." },
    ],
    notes: "",
    status: "Completed",
    tags: ["interview", "career", "HR", "preparation"],
  },
]

const categories = ["All", "Self Development", "Communication", "Writing", "Group Dynamics", "Career"]

const statusStyles = {
  Completed: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  "In Progress": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-400" },
  Upcoming: { bg: "bg-ink-50", text: "text-ink-400", border: "border-ink-200", dot: "bg-ink-300" },
}

const categoryColor = {
  "Self Development": "text-purple-600 bg-purple-50 border-purple-200",
  Communication: "text-blue-600 bg-blue-50 border-blue-200",
  Writing: "text-teal-600 bg-teal-50 border-teal-200",
  "Group Dynamics": "text-orange-600 bg-orange-50 border-orange-200",
  Career: "text-gold bg-amber-50 border-amber-200",
}

function UnitModal({ unit, onClose }) {
  if (!unit) return null
  const st = statusStyles[unit.status]
  return (
    <div
      className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-sm flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="bg-cream max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-ink-100 animate-fade-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="px-10 pt-10 pb-6 border-b border-ink-100">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <span className={`font-mono text-[10px] px-2 py-1 border rounded-sm flex items-center gap-1.5 ${st.bg} ${st.text} ${st.border}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                {unit.status}
              </span>
              <span className={`font-mono text-[10px] px-2 py-1 border rounded-sm ${categoryColor[unit.category]}`}>
                {unit.category}
              </span>
            </div>
            <button
              onClick={onClose}
              className="font-mono text-ink-300 hover:text-ink-900 text-xl leading-none transition-colors mt-0.5"
            >✕</button>
          </div>
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-2">{unit.unit}</p>
          <h2 className="font-serif text-3xl text-ink-900 leading-tight mb-1">{unit.title}</h2>
          <p className="font-mono text-xs text-ink-300">{unit.hours} Hours</p>
        </div>

        <div className="px-10 py-8 space-y-8">
          {/* Description */}
          <div>
            <p className="font-mono text-xs text-ink-300 tracking-widest uppercase mb-3">Overview</p>
            <p className="text-ink-500 leading-relaxed">{unit.description}</p>
          </div>

          {/* Topics */}
          <div>
            <p className="font-mono text-xs text-ink-300 tracking-widest uppercase mb-4">Topics Covered</p>
            <div className="space-y-3">
              {unit.topics.map(t => (
                <div key={t.label} className="flex gap-4 items-start group">
                  <span className="font-mono text-xs text-gold mt-0.5 w-4 shrink-0">{t.label}.</span>
                  <p className="text-sm text-ink-600 leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Personal notes */}
          {unit.notes && (
            <div className="border-l-2 border-gold/40 pl-6">
              <p className="font-mono text-xs text-ink-300 tracking-widest uppercase mb-3">My Notes</p>
              <p className="text-ink-500 leading-relaxed italic">{unit.notes}</p>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-ink-100">
            {unit.tags.map(t => (
              <span key={t} className="font-mono text-[10px] text-ink-300 border border-ink-100 px-2 py-1">#{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Academics() {
  const [filter, setFilter] = useState("All")
  const [selected, setSelected] = useState(null)

  const filtered = filter === "All" ? units : units.filter(u => u.category === filter)
  const totalHours = units.reduce((s, u) => s + u.hours, 0)
  const completed = units.filter(u => u.status === "Completed").length

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">

      {/* Header */}
      <div className="mb-14 animate-fade-up">
        <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">PDP · Graphic Era Hill University</p>
        <h1 className="font-serif text-5xl md:text-7xl text-ink-900 mb-6">Academics</h1>
        <p className="text-ink-400 max-w-xl leading-relaxed">
          Personality Development Programme — a structured course in communication, public speaking, writing, group dynamics, and interview readiness.
        </p>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-4 gap-px bg-ink-100 mb-14 animate-fade-up">
        {[
          { value: units.length, label: "Units" },
          { value: `${totalHours}h`, label: "Total Hours" },
          { value: completed, label: "Completed" },
          { value: units.length - completed, label: "Remaining" },
        ].map(({ value, label }) => (
          <div key={label} className="bg-cream px-6 py-7">
            <p className="font-serif text-4xl text-ink-900 mb-1">{value}</p>
            <p className="font-mono text-xs text-ink-300 tracking-wider uppercase">{label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-10 border-b border-ink-100 pb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`font-mono text-xs px-4 py-2 border transition-all ${filter === cat
              ? "bg-ink-900 text-cream border-ink-900"
              : "border-ink-200 text-ink-400 hover:border-ink-400 hover:text-ink-700"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Unit cards — syllabus style */}
      <div className="space-y-px bg-ink-100">
        {filtered.map((unit, i) => {
          const st = statusStyles[unit.status]
          return (
            <div
              key={unit.id}
              onClick={() => setSelected(unit)}
              className="bg-cream hover:bg-ink-900 transition-all duration-300 cursor-pointer group animate-fade-up"
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
            >
              <div className="px-8 py-7 flex items-start gap-6">
                {/* Unit number */}
                <div className="shrink-0 w-12 h-12 border border-ink-100 group-hover:border-ink-700 flex items-center justify-center transition-colors">
                  <span className="font-mono text-xs text-ink-400 group-hover:text-ink-500">{String(unit.id).padStart(2, "0")}</span>
                </div>

                {/* Main content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <p className="font-mono text-[10px] text-gold tracking-widest uppercase mb-1">{unit.unit}</p>
                      <h2 className="font-serif text-xl md:text-2xl text-ink-900 group-hover:text-gold transition-colors leading-snug">
                        {unit.title}
                      </h2>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-sm font-medium text-ink-900 group-hover:text-cream transition-colors">{unit.hours} Hours</p>
                      <p className="font-mono text-[10px] text-ink-300 group-hover:text-ink-500 mt-0.5">allocated</p>
                    </div>
                  </div>

                  {/* Topics preview */}
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 mb-4">
                    {unit.topics.slice(0, 4).map(t => (
                      <div key={t.label} className="flex gap-2 items-baseline">
                        <span className="font-mono text-[10px] text-gold shrink-0">{t.label}.</span>
                        <span className="text-xs text-ink-400 group-hover:text-ink-300 transition-colors truncate">{t.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Footer row */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`font-mono text-[10px] px-2 py-1 border rounded-sm flex items-center gap-1.5 ${st.bg} ${st.text} ${st.border} group-hover:bg-transparent group-hover:border-ink-600 group-hover:text-ink-400`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                      {unit.status}
                    </span>
                    <span className={`font-mono text-[10px] px-2 py-1 border rounded-sm ${categoryColor[unit.category]} group-hover:bg-transparent group-hover:border-ink-600 group-hover:text-ink-400`}>
                      {unit.category}
                    </span>
                    {unit.notes && (
                      <span className="font-mono text-[10px] text-ink-300 group-hover:text-ink-500 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-gold inline-block" /> Personal notes added
                      </span>
                    )}
                    <span className="ml-auto font-mono text-[10px] text-ink-300 group-hover:text-gold transition-colors">View details →</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Course footer */}
      <div className="mt-10 pt-8 border-t border-ink-100 flex items-center justify-between">
        <p className="font-mono text-xs text-ink-300">Dept. of PDP, Graphic Era Hill University · Revised April 2023</p>
        <div className="flex items-center gap-2">
          <div className="h-px w-20 bg-ink-100" />
          <span className="font-mono text-xs text-ink-300">{completed}/{units.length} units done</span>
        </div>
      </div>

      {/* Detail modal */}
      <UnitModal unit={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
