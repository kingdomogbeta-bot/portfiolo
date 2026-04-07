import { useState } from 'react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5">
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

        <a href="#contact" className="hidden md:block px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors">
          Hire Me
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden text-slate-400 hover:text-white p-1" aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0d0d14] border-t border-white/5 px-5 py-3 flex flex-col">
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-white text-base py-3 border-b border-white/5 last:border-0 transition-colors"
            >
              {l}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="mt-3 mb-1 px-4 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium text-center transition-colors">
            Hire Me
          </a>
        </div>
      )}
    </nav>
  )
}
