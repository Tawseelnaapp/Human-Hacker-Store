export function DirectionC() {
  return (
    <div className="min-h-screen bg-[#F5F0EB] p-10 flex flex-col gap-12 font-sans">
      <div className="text-center">
        <div className="inline-block bg-[#52796F]/15 text-[#52796F] text-[10px] tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-3">
          Direction C
        </div>
        <h2 className="text-xl font-bold text-[#2D3A35]">Natural Wellness</h2>
        <p className="text-sm text-[#6B7280] mt-1">Approachable · Organic · Trustworthy</p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="bg-white rounded-3xl p-10 shadow-sm border border-[#E2DDD8] flex flex-col items-center gap-8">
          <p className="text-xs text-[#9CA3AF] uppercase tracking-widest">Light Background</p>

          <div className="flex items-center gap-4">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="26" cy="26" r="26" fill="#52796F"/>
              <path d="M26 12C26 12 14 20 14 30C14 37 19 42 26 42C33 42 38 37 38 30C38 20 26 12 26 12Z" fill="white" opacity="0.9"/>
              <path d="M26 18C26 18 20 24 20 30C20 33.3 22.7 36 26 36C29.3 36 32 33.3 32 30C32 24 26 18 26 18Z" fill="#52796F"/>
              <path d="M26 24V42" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
            </svg>
            <div className="flex flex-col">
              <div className="leading-none">
                <span style={{ fontFamily: "'Palatino Linotype', Georgia, serif", letterSpacing: "0.01em" }} className="text-[28px] font-bold text-[#2D3A35]">Human</span>
                <span style={{ fontFamily: "'Palatino Linotype', Georgia, serif", letterSpacing: "0.01em" }} className="text-[28px] font-normal text-[#52796F]">Hacking</span>
              </div>
              <span className="text-[9px] tracking-[0.25em] text-[#A3AFA9] uppercase mt-1.5">Wellness · Restored Naturally</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {[48, 32, 24, 16].map((size) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
                  <circle cx="26" cy="26" r="26" fill="#52796F"/>
                  <path d="M26 12C26 12 14 20 14 30C14 37 19 42 26 42C33 42 38 37 38 30C38 20 26 12 26 12Z" fill="white" opacity="0.9"/>
                  <path d="M26 18C26 18 20 24 20 30C20 33.3 22.7 36 26 36C29.3 36 32 33.3 32 30C32 24 26 18 26 18Z" fill="#52796F"/>
                  <path d="M26 24V42" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
                </svg>
                <span className="text-[9px] text-[#9CA3AF]">{size}px</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#2D3A35] rounded-3xl p-10 flex flex-col items-center gap-8">
          <p className="text-xs text-[#52796F] uppercase tracking-widest">Dark Background</p>

          <div className="flex items-center gap-4">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <circle cx="26" cy="26" r="26" fill="#84B5A8"/>
              <path d="M26 12C26 12 14 20 14 30C14 37 19 42 26 42C33 42 38 37 38 30C38 20 26 12 26 12Z" fill="white" opacity="0.9"/>
              <path d="M26 18C26 18 20 24 20 30C20 33.3 22.7 36 26 36C29.3 36 32 33.3 32 30C32 24 26 18 26 18Z" fill="#84B5A8"/>
              <path d="M26 24V42" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
            </svg>
            <div className="flex flex-col">
              <div className="leading-none">
                <span style={{ fontFamily: "'Palatino Linotype', Georgia, serif" }} className="text-[28px] font-bold text-white">Human</span>
                <span style={{ fontFamily: "'Palatino Linotype', Georgia, serif" }} className="text-[28px] font-normal text-[#84B5A8]">Hacking</span>
              </div>
              <span className="text-[9px] tracking-[0.25em] text-[#52796F] uppercase mt-1.5">Wellness · Restored Naturally</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { color: "#52796F", name: "Sage Green", hex: "#52796F" },
            { color: "#2D3A35", name: "Deep Forest", hex: "#2D3A35" },
            { color: "#F5F0EB", name: "Warm Linen", hex: "#F5F0EB", border: true },
          ].map((c) => (
            <div key={c.hex} className="flex flex-col items-center gap-2">
              <div
                className="w-14 h-14 rounded-xl shadow-sm"
                style={{ background: c.color, border: c.border ? "1px solid #E2DDD8" : undefined }}
              />
              <div className="text-[11px] font-medium text-[#374151]">{c.name}</div>
              <div className="text-[10px] text-[#9CA3AF]">{c.hex}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E2DDD8] text-center">
          <p className="text-[10px] text-[#9CA3AF] uppercase tracking-widest mb-2">Tagline</p>
          <p style={{ fontFamily: "'Palatino Linotype', Georgia, serif" }} className="text-[#2D3A35] text-base italic">"Nourish the body. Unlock the mind."</p>
        </div>
      </div>
    </div>
  );
}
