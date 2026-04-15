export function Mixed() {
  return (
    <div className="min-h-screen bg-[#F8F6F1] font-sans">
      <div className="max-w-5xl mx-auto px-10 py-10 flex flex-col gap-10">

        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-[#1A3D2B]/10 text-[#1A3D2B] text-[10px] tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A3D2B]" />
            Mixed Direction — Final Logo
          </div>
          <p className="text-xs text-[#9CA3AF] mt-1">A's geometry + B's lettermark + C's warmth</p>
        </div>

        <div className="bg-white rounded-3xl p-12 shadow-sm border border-[#E8E4DC] flex flex-col items-center gap-10">
          <p className="text-xs text-[#9CA3AF] uppercase tracking-widest">Primary — Light</p>

          <div className="flex items-center gap-5">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M32 2L60.2487 17.5V48.5L32 64L3.75132 48.5V17.5L32 2Z" fill="#1A3D2B"/>
              <path d="M22 20H27.5V30.5H36.5V20H42V46H36.5V34H27.5V46H22V20Z" fill="#C9B97A"/>
            </svg>
            <div>
              <div className="leading-none flex items-baseline gap-0">
                <span style={{ fontFamily: "'Palatino Linotype', Georgia, serif", letterSpacing: "0.02em" }} className="text-[36px] font-bold text-[#1A3D2B]">Human</span>
                <span style={{ fontFamily: "system-ui, sans-serif", letterSpacing: "-0.02em" }} className="text-[36px] font-black text-[#1A3D2B]">Hacking</span>
              </div>
              <p className="text-[10px] tracking-[0.35em] text-[#9CA3AF] uppercase mt-2">Optimize Every System</p>
            </div>
          </div>

          <div className="h-px w-full bg-[#F0EDE8]" />

          <div className="flex items-center gap-5">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <path d="M32 2L60.2487 17.5V48.5L32 64L3.75132 48.5V17.5L32 2Z" fill="#1A3D2B"/>
              <path d="M22 20H27.5V30.5H36.5V20H42V46H36.5V34H27.5V46H22V20Z" fill="#C9B97A"/>
            </svg>
            <div>
              <div className="leading-none">
                <span style={{ fontFamily: "'Palatino Linotype', Georgia, serif" }} className="text-[36px] font-bold text-[#1A3D2B]">Human</span>
                <span style={{ fontFamily: "system-ui, sans-serif", fontWeight: 900 }} className="text-[36px] text-[#2E6B47]">Hacking</span>
              </div>
              <p className="text-[10px] tracking-[0.35em] text-[#9CA3AF] uppercase mt-2">Optimize Every System</p>
            </div>
          </div>
        </div>

        <div className="bg-[#1A3D2B] rounded-3xl p-12 flex flex-col items-center gap-10">
          <p className="text-xs text-[#4D7A5E] uppercase tracking-widest">Primary — Dark</p>

          <div className="flex items-center gap-5">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <path d="M32 2L60.2487 17.5V48.5L32 64L3.75132 48.5V17.5L32 2Z" fill="#C9B97A"/>
              <path d="M22 20H27.5V30.5H36.5V20H42V46H36.5V34H27.5V46H22V20Z" fill="#1A3D2B"/>
            </svg>
            <div>
              <div className="leading-none">
                <span style={{ fontFamily: "'Palatino Linotype', Georgia, serif" }} className="text-[36px] font-bold text-white">Human</span>
                <span style={{ fontFamily: "system-ui, sans-serif", fontWeight: 900 }} className="text-[36px] text-[#C9B97A]">Hacking</span>
              </div>
              <p className="text-[10px] tracking-[0.35em] text-[#4D7A5E] uppercase mt-2">Optimize Every System</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-[#E8E4DC] flex flex-col items-center gap-6">
            <p className="text-xs text-[#9CA3AF] uppercase tracking-widest">Icon Only — Sizes</p>
            <div className="flex items-end gap-6">
              {[64, 48, 32, 24, 16].map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
                    <path d="M32 2L60.2487 17.5V48.5L32 64L3.75132 48.5V17.5L32 2Z" fill="#1A3D2B"/>
                    <path d="M22 20H27.5V30.5H36.5V20H42V46H36.5V34H27.5V46H22V20Z" fill="#C9B97A"/>
                  </svg>
                  <span className="text-[9px] text-[#9CA3AF]">{size}px</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-[#E8E4DC] flex flex-col items-center gap-6">
            <p className="text-xs text-[#9CA3AF] uppercase tracking-widest">Monochrome</p>
            <div className="flex items-center gap-8">
              <div className="flex flex-col items-center gap-2">
                <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
                  <path d="M32 2L60.2487 17.5V48.5L32 64L3.75132 48.5V17.5L32 2Z" fill="#1A3D2B"/>
                  <path d="M22 20H27.5V30.5H36.5V20H42V46H36.5V34H27.5V46H22V20Z" fill="white"/>
                </svg>
                <span className="text-[9px] text-[#9CA3AF]">Black</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
                  <path d="M32 2L60.2487 17.5V48.5L32 64L3.75132 48.5V17.5L32 2Z" fill="#E8E4DC"/>
                  <path d="M22 20H27.5V30.5H36.5V20H42V46H36.5V34H27.5V46H22V20Z" fill="#1A3D2B"/>
                </svg>
                <span className="text-[9px] text-[#9CA3AF]">Reversed</span>
              </div>
              <div className="flex flex-col items-center gap-2 bg-[#1A3D2B] p-3 rounded-xl">
                <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
                  <path d="M32 2L60.2487 17.5V48.5L32 64L3.75132 48.5V17.5L32 2Z" fill="white"/>
                  <path d="M22 20H27.5V30.5H36.5V20H42V46H36.5V34H27.5V46H22V20Z" fill="#1A3D2B"/>
                </svg>
                <span className="text-[9px] text-white/60">On Dark</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-[#E8E4DC]">
          <p className="text-xs text-[#9CA3AF] uppercase tracking-widest text-center mb-6">Color Palette</p>
          <div className="grid grid-cols-4 gap-4">
            {[
              { color: "#1A3D2B", name: "Forest Green", hex: "#1A3D2B", text: "white" },
              { color: "#2E6B47", name: "Mid Green", hex: "#2E6B47", text: "white" },
              { color: "#C9B97A", name: "Warm Gold", hex: "#C9B97A", text: "#1A3D2B" },
              { color: "#F8F6F1", name: "Cream", hex: "#F8F6F1", text: "#1A3D2B", border: true },
            ].map((c) => (
              <div key={c.hex} className="flex flex-col gap-3">
                <div
                  className="w-full h-16 rounded-xl shadow-sm flex items-end p-2"
                  style={{ background: c.color, border: c.border ? "1px solid #E8E4DC" : undefined }}
                >
                  <span className="text-[10px] font-mono" style={{ color: c.text }}>{c.hex}</span>
                </div>
                <span className="text-[11px] font-medium text-[#374151] text-center">{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1A3D2B] rounded-2xl p-8 text-center">
          <p className="text-[10px] text-[#4D7A5E] uppercase tracking-widest mb-3">Brand Tagline</p>
          <p style={{ fontFamily: "'Palatino Linotype', Georgia, serif" }} className="text-white text-2xl italic mb-1">"Clinically formulated.</p>
          <p style={{ fontFamily: "system-ui, sans-serif", fontWeight: 900 }} className="text-[#C9B97A] text-2xl uppercase tracking-wide">Third-party tested."</p>
        </div>
      </div>
    </div>
  );
}
