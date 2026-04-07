import { useState, useEffect } from 'react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0f]/95 shadow-lg shadow-black/30' : 'bg-[#0a0a0f]/80'} backdrop-blur-md border-b border-white/5`}>
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6366f1"/>
                <stop offset="100%" stopColor="#a855f7"/>
              </linearGradient>
            </defs>
            <rect width="36" height="36" rx="10" fill="url(#logoGrad)"/>
            <text x="5" y="24" fontFamily="monospace" fontWeight="700" fontSize="14" fill="white" letterSpacing="1">KO</text>
            <path d="M6 28 Q18 32 30 28" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5"/>
          </svg>
          <div className="flex flex-col leading-none">
            <span className="text-white font-bold text-sm tracking-wide">Kingdom</span>
            <span className="gradient-text text-xs font-medium tracking-widest uppercase">Ogbeta</span>
          </div>
        </a>

        <ul className="hidden md:flex gap-8">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="nav-link text-slate-400 hover:text-white text-sm transition-colors">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hidden md:block px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all hover:scale-105">
          Hire Me
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-all"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6 transition-transform duration-300" style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="mobile-menu md:hidden bg-[#0d0d14]/98 border-t border-white/5 px-5 py-4 flex flex-col gap-1">
          {links.map((l, i) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-white hover:bg-white/5 text-base py-3 px-3 rounded-lg border-b border-white/5 last:border-0 transition-all"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 px-4 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium text-center transition-all hover:scale-105"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  )
}
