import profileImg from '../assets/profile.jpg'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-16 px-5">
      <div className="max-w-6xl mx-auto w-full flex flex-col-reverse md:grid md:grid-cols-2 gap-10 md:gap-12 items-center">

        <div className="text-center md:text-left">
          <p className="hero-badge inline-block text-indigo-400 text-xs font-medium tracking-widest uppercase mb-3">
            Welcome to my portfolio
          </p>
          <h1 className="hero-h1 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-3">
            Hi, I'm <br className="hidden sm:block" />
            <span className="shimmer-text">Kingdom Ogbeta</span>
          </h1>
          <h2 className="hero-h2 text-xl sm:text-2xl text-slate-400 font-medium mb-5">Fullstack Developer</h2>
          <p className="hero-p text-slate-400 text-base sm:text-lg leading-relaxed mb-7 max-w-lg mx-auto md:mx-0">
            I build complete web applications from the ground up — crafting clean, responsive frontends and robust, scalable backends. Passionate about turning ideas into real, production-ready products.
          </p>

          <div className="hero-btns flex flex-wrap justify-center md:justify-start gap-3 mb-7">
            <a href="#projects" className="px-5 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all hover:scale-105 text-sm sm:text-base">
              View My Work
            </a>
            <a href="#contact" className="px-5 py-3 rounded-lg border border-white/10 hover:border-indigo-500 text-slate-300 hover:text-white font-medium transition-all hover:scale-105 text-sm sm:text-base">
              Contact Me
            </a>
          </div>

          <div className="hero-social flex justify-center md:justify-start gap-5">
            <a href="mailto:kingdomogbeta@gmail.com" className="text-slate-500 hover:text-indigo-400 transition-colors hover:scale-110 inline-block" title="Email">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            </a>
            <a href="https://naija-repair-rd5j.onrender.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-indigo-400 transition-colors hover:scale-110 inline-block" title="Website">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
            </a>
          </div>
        </div>

        <div className="hero-img flex justify-center">
          <div className="relative float">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 blur-2xl opacity-30 scale-110"></div>
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/10">
              <img src={profileImg} alt="Kingdom Ogbeta" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#0d0d14] border border-white/10 rounded-xl px-3 py-1.5 text-xs sm:text-sm text-slate-300 whitespace-nowrap shadow-lg">
              <span className="text-green-400 mr-2">●</span>Available for work
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
