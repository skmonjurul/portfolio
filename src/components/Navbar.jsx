export default function Navbar({ onToggleTheme }) {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-gray-900 text-white/90 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <a href="#hero" className="font-bold tracking-wide">My Portfolio</a>
        <div className="hidden sm:flex gap-6 items-center">
          <a href="#about" className="hover:text-blue-300">About</a>
          <a href="#projects" className="hover:text-blue-300">Projects</a>
          <a href="#contact" className="hover:text-blue-300">Contact</a>
          <button onClick={onToggleTheme} className="rounded-lg px-3 py-1 bg-white text-gray-900 hover:opacity-90">
            Theme
          </button>
        </div>
      </div>
    </nav>
  )
}
