import useReveal from '../hooks/useReveal'

const features = [
  'Browse 16 service categories with real Naira pricing',
  'Book verified taskers with date, time & location',
  'Secure payments via Paystack with wallet support',
  'Real-time booking tracking via Socket.IO',
  'In-app messaging between users and taskers',
  'Wallet system — refunds, balance payments, withdrawals',
  'Google OAuth + OTP email verification',
  'Admin panel with full dashboard & revenue tracking',
  'Tasker NIN verification & earnings dashboard',
  'Microservice architecture for email/OTP service',
  'Auto-refund logic when tasker declines a booking',
  'Maintenance mode toggle from admin dashboard',
]

const stack = ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Socket.IO', 'Paystack', 'JWT', 'Google OAuth', 'Render']

export default function Projects() {
  const [headRef, headVisible] = useReveal()
  const [cardRef, cardVisible] = useReveal(0.08)

  return (
    <section id="projects" className="py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className={`text-center mb-12 reveal ${headVisible ? 'visible' : ''}`}>
          <p className="text-indigo-400 text-xs font-medium tracking-widest uppercase mb-3">What I've Built</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Projects</h2>
        </div>

        <div
          ref={cardRef}
          className={`bg-white/5 border border-white/10 rounded-2xl overflow-hidden pulse-glow reveal ${cardVisible ? 'visible' : ''}`}
        >
          <div className="bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 border-b border-white/10 p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">Naija Repair</h3>
                  <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium border border-green-500/30">Live</span>
                </div>
                <p className="text-slate-300 text-sm sm:text-lg leading-relaxed">
                  A full-stack on-demand home services marketplace built for Nigeria. Connects households with verified local service professionals for plumbing, electrical work, cleaning, catering and more.
                </p>
                <p className="text-slate-500 text-xs sm:text-sm mt-2 italic">Think of it as the Nigerian equivalent of TaskRabbit or Uber for home services.</p>
              </div>
              <a href="https://naija-repair-rd5j.onrender.com" target="_blank" rel="noreferrer"
                className="self-start px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all hover:scale-105 flex items-center gap-2 whitespace-nowrap">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Live Demo
              </a>
            </div>
          </div>

          <div className="p-5 sm:p-8 grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-semibold mb-4 flex items-center gap-2 text-sm sm:text-base">
                <span className="w-1.5 h-5 bg-indigo-500 rounded-full inline-block shrink-0"></span>
                Key Features
              </h4>
              <ul className="space-y-2.5">
                {features.map((f, i) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-slate-400 text-xs sm:text-sm"
                    style={{
                      opacity: cardVisible ? 1 : 0,
                      transform: cardVisible ? 'translateX(0)' : 'translateX(-12px)',
                      transition: `opacity 0.4s ease ${0.1 + i * 0.04}s, transform 0.4s ease ${0.1 + i * 0.04}s`,
                    }}
                  >
                    <svg className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-white font-semibold mb-4 flex items-center gap-2 text-sm sm:text-base">
                  <span className="w-1.5 h-5 bg-purple-500 rounded-full inline-block shrink-0"></span>
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {stack.map((t, i) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-medium hover:border-indigo-500 hover:text-white transition-all cursor-default"
                      style={{
                        opacity: cardVisible ? 1 : 0,
                        transform: cardVisible ? 'scale(1)' : 'scale(0.85)',
                        transition: `opacity 0.35s ease ${0.2 + i * 0.04}s, transform 0.35s ease ${0.2 + i * 0.04}s`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2 text-sm sm:text-base">
                  <span className="w-1.5 h-5 bg-pink-500 rounded-full inline-block shrink-0"></span>
                  Built Solo
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  Designed the UI, architected the backend, integrated third-party APIs (Paystack, Google OAuth, Brevo), and deployed the entire system to production on Render — every feature built and debugged solo.
                </p>
              </div>

              <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <svg className="w-4 h-4 text-indigo-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  <p className="text-indigo-300 text-sm font-medium">Production Ready</p>
                </div>
                <p className="text-slate-400 text-xs">Fully deployed with microservice architecture, real-time features, and a complete payment flow.</p>
              </div>
            </div>
          </div>
        </div>

        <p className={`text-center text-slate-500 text-sm mt-8 reveal ${headVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
          More projects coming soon...
        </p>
      </div>
    </section>
  )
}
