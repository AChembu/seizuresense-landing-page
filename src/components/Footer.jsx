export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 32 32" className="w-6 h-6">
            <path
              d="M4 16 L10 16 L12 10 L15 22 L18 8 L21 20 L23 16 L28 16"
              fill="none"
              stroke="rgb(16, 185, 129)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-sm font-semibold tracking-tight text-gray-400">
            Seizure<span className="text-brand-400">Sense</span>
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-xs text-gray-500">
          <a href="#features" className="hover:text-brand-400 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-brand-400 transition-colors">Pipeline</a>
          <a href="#stats" className="hover:text-brand-400 transition-colors">Performance</a>
          <a href="#tech" className="hover:text-brand-400 transition-colors">Technology</a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-600">
          Built with ML, Signal Processing & care.
        </p>
      </div>
    </footer>
  )
}
