import useReveal from '../hooks/useReveal'

const contacts = [
  {
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>,
    label: 'Email', value: 'kingdomogbeta@gmail.com', href: 'mailto:kingdomogbeta@gmail.com',
  },
  {
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>,
    label: 'Phone', value: '+234 703 796 4814', href: 'tel:+2347037964814',
  },
  {
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>,
    label: 'Website', value: 'naija-repair-rd5j.onrender.com', href: 'https://naija-repair-rd5j.onrender.com',
  },
  {
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>,
    label: 'Location', value: 'Lagos, Nigeria', href: null,
  },
]

export default function Contact() {
  const [headRef, headVisible] = useReveal()
  const [gridRef, gridVisible] = useReveal()
  const [btnRef, btnVisible] = useReveal()

  return (
    <section id="contact" className="py-20 px-5 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className={`text-center mb-12 reveal ${headVisible ? 'visible' : ''}`}>
          <p className="text-indigo-400 text-xs font-medium tracking-widest uppercase mb-3">Let's Talk</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Get In Touch</h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm sm:text-base px-2">
            I'm currently open to new opportunities. Whether you have a project in mind or just want to say hi — my inbox is always open.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {contacts.map((c, i) => (
            <div
              key={c.label}
              className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 card-glow"
              style={{
                opacity: gridVisible ? 1 : 0,
                transform: gridVisible ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s cubic-bezier(.22,1,.36,1) ${i * 0.1}s`,
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                  {c.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                      className="text-white font-medium hover:text-indigo-400 transition-colors text-xs sm:text-sm break-all">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-white font-medium text-xs sm:text-sm">{c.value}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div ref={btnRef} className={`text-center mt-10 reveal ${btnVisible ? 'visible' : ''}`}>
          <a href="mailto:kingdomogbeta@gmail.com"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all hover:scale-105 text-base sm:text-lg shadow-lg shadow-indigo-500/20">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            Send Me an Email
          </a>
        </div>
      </div>
    </section>
  )
}
