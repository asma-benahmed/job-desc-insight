export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 backdrop-blur-sm bg-white/80">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-xl font-black tracking-tight">
          Job{" "}
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
            Insight
          </span>
        </span>
      </div>
    </nav>
  );
}
