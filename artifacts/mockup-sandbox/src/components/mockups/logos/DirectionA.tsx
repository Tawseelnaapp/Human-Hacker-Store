export function DirectionA() {
  return (
    <div className="min-h-screen bg-[#F8F6F1] p-10 flex flex-col gap-12 font-sans">
      <div className="text-center">
        <div className="inline-block bg-[#1A3D2B] text-[#C9B97A] text-[10px] tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-3">
          Direction A
        </div>
        <h2 className="text-xl font-bold text-[#1A3D2B]">Premium Clinical</h2>
        <p className="text-sm text-[#6B7280] mt-1">Precise · Authoritative · Minimal</p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="bg-white rounded-3xl p-10 shadow-sm border border-[#E8E4DC] flex flex-col items-center gap-8">
          <p className="text-xs text-[#9CA3AF] uppercase tracking-widest">Light Background</p>

          <div className="flex items-center gap-4">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M26 2L48.5167 14.5V39.5L26 52L3.48337 39.5V14.5L26 2Z" fill="#1A3D2B"/>
              <path d="M20 17H24V26H32V17H36V37H32V29H24V37H20V17Z" fill="#C9B97A"/>
            </svg>
            <div className="flex flex-col">
              <span style={{ fontFamily: "Georgia, serif", letterSpacing: "0.04em" }} className="text-[28px] font-bold text-[#1A3D2B] leading-none">Human<span className="text-[#2E6B47]">Hacking</span></span>
              <span className="text-[9px] tracking-[0.35em] text-[#9CA3AF] uppercase mt-1.5">Optimize Every System</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <svg width="36" height="36" viewBox="0 0 52 52" fill="none">
                <path d="M26 2L48.5167 14.5V39.5L26 52L3.48337 39.5V14.5L26 2Z" fill="#1A3D2B"/>
                <path d="M20 17H24V26H32V17H36V37H32V29H24V37H20V17Z" fill="#C9B97A"/>
              </svg>
              <span className="text-[9px] text-[#9CA3AF]">32px</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 52 52" fill="none">
                <path d="M26 2L48.5167 14.5V39.5L26 52L3.48337 39.5V14.5L26 2Z" fill="#1A3D2B"/>
                <path d="M20 17H24V26H32V17H36V37H32V29H24V37H20V17Z" fill="#C9B97A"/>
              </svg>
              <span className="text-[9px] text-[#9CA3AF]">24px</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 52 52" fill="none">
                <path d="M26 2L48.5167 14.5V39.5L26 52L3.48337 39.5V14.5L26 2Z" fill="#1A3D2B"/>
                <path d="M20 17H24V26H32V17H36V37H32V29H24V37H20V17Z" fill="#C9B97A"/>
              </svg>
              <span className="text-[9px] text-[#9CA3AF]">16px</span>
            </div>
          </div>
        </div>

        <div className="bg-[#1A3D2B] rounded-3xl p-10 shadow-sm flex flex-col items-center gap-8">
          <p className="text-xs text-[#6B8F78] uppercase tracking-widest">Dark Background</p>

          <div className="flex items-center gap-4">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <path d="M26 2L48.5167 14.5V39.5L26 52L3.48337 39.5V14.5L26 2Z" fill="#C9B97A"/>
              <path d="M20 17H24V26H32V17H36V37H32V29H24V37H20V17Z" fill="#1A3D2B"/>
            </svg>
            <div className="flex flex-col">
              <span style={{ fontFamily: "Georgia, serif", letterSpacing: "0.04em" }} className="text-[28px] font-bold text-white leading-none">Human<span className="text-[#C9B97A]">Hacking</span></span>
              <span className="text-[9px] tracking-[0.35em] text-[#6B8F78] uppercase mt-1.5">Optimize Every System</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { color: "#1A3D2B", name: "Forest", hex: "#1A3D2B" },
            { color: "#C9B97A", name: "Gold", hex: "#C9B97A" },
            { color: "#F8F6F1", name: "Cream", hex: "#F8F6F1", border: true },
          ].map((c) => (
            <div key={c.hex} className="flex flex-col items-center gap-2">
              <div
                className="w-14 h-14 rounded-xl shadow-sm"
                style={{ background: c.color, border: c.border ? "1px solid #E8E4DC" : undefined }}
              />
              <div className="text-[11px] font-medium text-[#374151]">{c.name}</div>
              <div className="text-[10px] text-[#9CA3AF]">{c.hex}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#E8E4DC] text-center">
          <p className="text-[10px] text-[#9CA3AF] uppercase tracking-widest mb-2">Tagline</p>
          <p style={{ fontFamily: "Georgia, serif" }} className="text-[#1A3D2B] text-base italic">"Clinically Formulated. Third-Party Tested."</p>
        </div>
      </div>
    </div>
  );
}
