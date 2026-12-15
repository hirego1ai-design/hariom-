export function PieChart3D() {
  return (
    <div className="relative flex items-center justify-center select-none" style={{ perspective: "700px" }}>
      {/* 3D Ambient Base Glow Ring */}
      <div className="absolute h-36 w-36 rounded-full bg-blue-500/20 blur-xl pointer-events-none" />

      {/* 3D Tilted SVG Donut/Pie Chart */}
      <div
        className="relative"
        style={{
          transform: "rotateX(20deg) rotateZ(-10deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Layer 1: Bottom Shadow Ring (gives physical 3D elevation) */}
        <svg viewBox="0 0 120 120" className="h-32 w-32 drop-shadow-[0_15px_20px_rgba(0,0,0,0.8)]">
          <circle cx="60" cy="65" r="46" fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth="14" />
        </svg>

        {/* Layer 2: Main 3D Segmented Donut Arcs */}
        <svg viewBox="0 0 120 120" className="h-32 w-32 absolute inset-0 -rotate-90">
          <defs>
            <linearGradient id="pie-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0066FC" />
            </linearGradient>
            <linearGradient id="pie-green" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#03BE45" />
            </linearGradient>
            <linearGradient id="pie-yellow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#FCBE00" />
            </linearGradient>
            <linearGradient id="pie-rose" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#FC392D" />
            </linearGradient>
          </defs>

          {/* Segment 1: Technical Depth 38% (Blue) */}
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="url(#pie-blue)"
            strokeWidth="12"
            strokeDasharray="110 180"
            strokeDashoffset="0"
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_rgba(0,102,252,0.6)]"
          />

          {/* Segment 2: Verbal Communication 30% (Green) */}
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="url(#pie-green)"
            strokeWidth="12"
            strokeDasharray="85 205"
            strokeDashoffset="-118"
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_rgba(3,190,69,0.6)]"
          />

          {/* Segment 3: Code Benchmark 22% (Amber) */}
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="url(#pie-yellow)"
            strokeWidth="12"
            strokeDasharray="62 228"
            strokeDashoffset="-210"
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_rgba(252,190,0,0.6)]"
          />

          {/* Segment 4: System Problem Solving 10% (Coral Red) */}
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="url(#pie-rose)"
            strokeWidth="12"
            strokeDasharray="26 264"
            strokeDashoffset="-278"
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_rgba(252,57,45,0.6)]"
          />
        </svg>

        {/* Center 3D Score Pedestal */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-2xl font-black text-white tracking-tight drop-shadow-md">
            96.4
          </span>
          <span className="text-[8px] font-mono font-bold tracking-widest text-cyan-300 uppercase">
            AI SCORE
          </span>
          <span className="text-[7px] font-bold text-emerald-400">
            TOP 0.5%
          </span>
        </div>
      </div>
    </div>
  );
}
