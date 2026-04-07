import useReveal from '../hooks/useReveal'

export default function About() {
  const [headRef, headVisible] = useReveal()
  const [leftRef, leftVisible] = useReveal()
  const [rightRef, rightVisible] = useReveal()

  const stats = [
    { label: 'Projects Built', value: '1+' },
    { label: 'Tech Stack', value: '8+' },
    { label: 'Location', value: 'Lagos' },
  ]

  return (
    <section id="about" className="py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className={`text-center mb-12 reveal ${headVisible ? 'visible' : ''}`}>
          <p className="text-indigo-400 text-xs font-medium tracking-widest uppercase mb-3">Who I Am</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">About Me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div ref={leftRef} className={`reveal ${leftVisible ? 'visible' : ''}`}>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-5">
              I'm <span className="text-white font-medium">Kingdom Ogbeta</span>, a Fullstack Developer based in Lagos, Nigeria. I specialize in building complete web applications — from pixel-perfect frontends to powerful, scalable backends.
            </p>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-5">
              My flagship project, <span className="text-indigo-400 font-medium">Naija Repair</span>, is a production-ready on-demand home services marketplace built entirely solo — covering UI design, backend architecture, third-party API integrations, real-time features, and full deployment.
            </p>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-7">
              I'm passionate about solving real-world problems with clean code and great user experiences. I'm currently open to new opportunities and collaborations.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:kingdomogbeta@gmail.com" className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all hover:scale-105">
                Get In Touch
              </a>
              <a href="https://naija-repair-rd5j.onrender.com" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-lg border border-white/10 hover:border-indigo-500 text-slate-300 hover:text-white text-sm font-medium transition-all hover:scale-105">
                View Live Project
              </a>
            </div>
          </div>

          <div ref={rightRef} className={`grid grid-cols-3 md:grid-cols-1 gap-3 stagger reveal ${rightVisible ? 'visible' : ''}`}>
            {stats.map(s => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center md:justify-between gap-1 card-glow text-center md:text-left reveal" style={{ opacity: rightVisible ? 1 : 0, transform: rightVisible ? 'none' : 'translateY(20px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}>
                <span className="text-slate-400 text-xs md:text-base">{s.label}</span>
                <span className="text-xl md:text-2xl font-bold gradient-text">{s.value}</span>
              </div>
            ))}
            <div className="col-span-3 md:col-span-1 bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 card-glow" style={{ opacity: rightVisible ? 1 : 0, transform: rightVisible ? 'none' : 'translateY(20px)', transition: 'opacity 0.5s ease 0.3s, transform 0.5s ease 0.3s' }}>
              <p className="text-slate-400 text-sm mb-2">Contact</p>
              <p className="text-white text-sm break-all">kingdomogbeta@gmail.com</p>
              <p className="text-white text-sm mt-1">+234 703 796 4814</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
