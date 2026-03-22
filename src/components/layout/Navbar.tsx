'use client';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 px-6 py-4 border-b border-white/[0.06] bg-ash-900/90 backdrop-blur-xl flex items-center justify-between">
      <a href="/" className="flex items-center gap-3 no-underline">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold"
          style={{ background: 'linear-gradient(135deg, #FF4500, #FFB800)' }}
        >
          🔥
        </div>
        <span className="text-xl font-display font-black tracking-tight text-ash-50">
          Roast<span className="text-fire">My</span>CV
        </span>
      </a>
      <div className="badge-fire">BETA · FREE ROAST</div>
    </nav>
  );
}
