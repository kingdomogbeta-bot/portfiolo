export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 text-center">
      <p className="text-slate-500 text-sm">
        © {new Date().getFullYear()} <span className="gradient-text font-medium">Kingdom Ogbeta</span>. Built with React, Vite & Tailwind CSS.
      </p>
    </footer>
  )
}
