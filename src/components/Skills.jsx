import { useState } from 'react'
import useReveal from '../hooks/useReveal'

const skills = [
  {
    name: 'React', category: 'Frontend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#61DAFB"><path d="M12 13.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm0-12C6.477 1.5 2 6.477 2 12s4.477 10.5 10 10.5S22 17.523 22 12 17.523 1.5 12 1.5zm0 1.5c1.09 0 2.443 1.038 3.538 3.173A20.1 20.1 0 0 0 12 5.85a20.1 20.1 0 0 0-3.538.323C9.557 4.038 10.91 3 12 3zm-5.4 2.7c.27-.045.543-.083.818-.114A21.6 21.6 0 0 0 6 12a21.6 21.6 0 0 0 1.418 6.414 17.1 17.1 0 0 1-2.7-1.35C3.63 15.9 3 14.01 3 12s.63-3.9 1.718-5.064A15.6 15.6 0 0 1 6.6 5.7zm10.8 0c.45.18.9.39 1.332.636C19.77 7.5 21 9.63 21 12s-1.23 4.5-2.268 5.664A15.6 15.6 0 0 1 17.4 18.3a21.6 21.6 0 0 0 1.418-6.3A21.6 21.6 0 0 0 17.4 5.7zM12 7.35c1.08 0 2.13.09 3.12.255C15.705 9.03 16 10.47 16 12s-.295 2.97-.88 4.395A20.85 20.85 0 0 1 12 16.65a20.85 20.85 0 0 1-3.12-.255C8.295 14.97 8 13.53 8 12s.295-2.97.88-4.395A20.85 20.85 0 0 1 12 7.35zm0 11.1c1.215 0 2.4-.12 3.538-.323C14.443 20.462 13.09 21.5 12 21.5c-1.09 0-2.443-1.038-3.538-3.173A20.1 20.1 0 0 0 12 18.45z"/></svg>
  },
  {
    name: 'Tailwind CSS', category: 'Frontend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#38BDF8"><path d="M12 6C9.33 6 7.67 7.33 7 10c1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.09 2.15 4.6 2.15C19.67 12 21.33 10.67 22 8c-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.51 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.85 9.49 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.51 12 7 12z"/></svg>
  },
  {
    name: 'HTML5', category: 'Frontend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#E34F26"><path d="M4.136 3h15.728l-1.432 16.054L12 21.5l-6.432-2.446L4.136 3zm2.195 2l1.07 11.99L12 18.5l4.6-1.51 1.07-11.99H6.33zm8.35 4H9.32l.12 1.5h5.1l-.36 4.02-2.18.6-2.18-.6-.14-1.62H8.2l.27 3 3.53.98 3.53-.98.48-5.4H14.68z"/></svg>
  },
  {
    name: 'CSS3', category: 'Frontend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#1572B6"><path d="M4.136 3h15.728l-1.432 16.054L12 21.5l-6.432-2.446L4.136 3zm2.195 2l1.07 11.99L12 18.5l4.6-1.51 1.07-11.99H6.33zm7.85 3.5H9.5l.15 1.5h4.35l-.15 1.5H9.8l.15 1.5h3.9l-.3 2.5-1.55.5-1.55-.5-.1-1.2H8.9l.2 2.5 2.9.8 2.9-.8.5-5.5H14.18z"/></svg>
  },
  {
    name: 'JavaScript', category: 'Frontend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#F7DF1E"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg>
  },
  {
    name: 'Node.js', category: 'Backend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#339933"><path d="M12 1.85c-.27 0-.55.07-.78.2L3.78 6.35c-.48.28-.78.79-.78 1.33v8.64c0 .54.3 1.05.78 1.33l7.44 4.3c.23.13.5.2.78.2s.55-.07.78-.2l7.44-4.3c.48-.28.78-.79.78-1.33V7.68c0-.54-.3-1.05-.78-1.33L12.78 2.05c-.23-.13-.5-.2-.78-.2zm0 2.1l6.5 3.75v7.5L12 18.95l-6.5-3.75V7.7L12 3.95z"/></svg>
  },
  {
    name: 'Express.js', category: 'Backend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#ffffff"><path d="M24 18.588a1.529 1.529 0 0 1-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 0 1-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 0 1 1.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 0 1 1.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 0 0 0 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 0 0 2.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 0 1-2.589 3.957 6.272 6.272 0 0 1-7.306-.933 6.575 6.575 0 0 1-1.64-3.858c-.013-.323-.04-.645-.04-.826zm1.12-.228h9.084c-.06-3.076-2.001-5.258-4.58-5.278-2.882-.04-4.256 1.983-4.504 5.278z"/></svg>
  },
  {
    name: 'MongoDB', category: 'Database',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#47A248"><path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0 1 11.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"/></svg>
  },
  {
    name: 'Git', category: 'Tools',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#F05032"><path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/></svg>
  },
  {
    name: 'Socket.IO', category: 'Backend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#ffffff"><path d="M11.9 1.036c-5.9.024-10.64 4.854-10.64 10.76 0 5.93 4.81 10.74 10.74 10.74 5.93 0 10.74-4.81 10.74-10.74 0-5.95-4.84-10.78-10.84-10.76zm.1 2.5c4.56 0 8.24 3.68 8.24 8.24s-3.68 8.24-8.24 8.24-8.24-3.68-8.24-8.24 3.68-8.24 8.24-8.24zm2.1 3.5l-6.5 5.5 4.5-.5-2.1 5.5 6.5-5.5-4.5.5 2.1-5.5z"/></svg>
  },
  {
    name: 'REST APIs', category: 'Backend',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="#6366f1" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"/></svg>
  },
  {
    name: 'Vite', category: 'Tools',
    icon: <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#646CFF"><path d="M21.128 5.314L12.48.296a.96.96 0 00-.96 0L2.87 5.314a.96.96 0 00-.48.832v10.035a.96.96 0 00.48.832l8.648 5.018a.96.96 0 00.96 0l8.648-5.018a.96.96 0 00.48-.832V6.146a.96.96 0 00-.478-.832zM12 16.8l-4.8-8.4h2.4L12 13.2l2.4-4.8h2.4L12 16.8z"/></svg>
  },
]

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools']

export default function Skills() {
  const [active, setActive] = useState('All')
  const [headRef, headVisible] = useReveal()
  const [gridRef, gridVisible] = useReveal()

  const filtered = active === 'All' ? skills : skills.filter(s => s.category === active)

  return (
    <section id="skills" className="py-20 px-5 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className={`text-center mb-12 reveal ${headVisible ? 'visible' : ''}`}>
          <p className="text-indigo-400 text-xs font-medium tracking-widest uppercase mb-3">What I Work With</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Skills & Technologies</h2>
        </div>

        <div className={`flex flex-wrap justify-center gap-2 mb-8 reveal ${headVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 ${
                active === c
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-indigo-500'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {filtered.map((skill, i) => (
            <div
              key={skill.name}
              className="skill-badge bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 flex flex-col items-center gap-2 sm:gap-3 cursor-default"
              style={{
                opacity: gridVisible ? 1 : 0,
                transform: gridVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.92)',
                transition: `opacity 0.45s ease ${i * 0.05}s, transform 0.45s cubic-bezier(.22,1,.36,1) ${i * 0.05}s`,
              }}
            >
              {skill.icon}
              <span className="text-slate-300 font-medium text-xs sm:text-sm text-center">{skill.name}</span>
              <span className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-full hidden sm:block">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
