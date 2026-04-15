export function DirectionB() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] p-10 flex flex-col gap-12 font-sans">
      <div className="text-center">
        <div className="inline-block bg-[#3ECF6E]/20 text-[#3ECF6E] text-[10px] tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-3 border border-[#3ECF6E]/30">
          Direction B
        </div>
        <h2 className="text-xl font-bold text-white">Bold Biohack</h2>
        <p className="text-sm text-[#6B7280] mt-1">Cutting-Edge · High-Performance · Direct</p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="bg-[#181818] rounded-3xl p-10 border border-[#2A2A2A] flex flex-col items-center gap-8">
          <p className="text-xs text-[#4B5563] uppercase tracking-widest">Dark Background</p>

          <div className="flex items-center gap-4">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="52" height="52" rx="12" fill="#3ECF6E"/>
              <text x="26" y="36" textAnchor="middle" fill="#0F0F0F" fontSize="22" fontWeight="900" fontFamily="Arial, sans-serif">HH</text>
            </svg>
            <div className="flex flex-col">
              <span className="text-[28px] font-black text-white leading-none tracking-tight">HUMAN<span className="text-[#3ECF6E]">HACKING</span></span>
              <span className="text-[9px] tracking-[0.3em] text-[#4B5563] uppercase mt-1.5 font-medium">Performance · Recovery · Longevity</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {[48, 32, 24, 16].map((size) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
                  <rect width="52" height="52" rx="12" fill="#3ECF6E"/>
                  <text x="26" y="36" textAnchor="middle" fill="#0F0F0F" fontSize="22" fontWeight="900" fontFamily="Arial, sans-serif">HH</text>
                </svg>
                <span className="text-[9px] text-[#4B5563]">{size}px</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-10 flex flex-col items-center gap-8">
          <p className="text-xs text-[#9CA3AF] uppercase tracking-widest">Light Background</p>

          <div className="flex items-center gap-4">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <rect width="52" height="52" rx="12" fill="#0F0F0F"/>
              <text x="26" y="36" textAnchor="middle" fill="#3ECF6E" fontSize="22" fontWeight="900" fontFamily="Arial, sans-serif">HH</text>
            </svg>
            <div className="flex flex-col">
              <span className="text-[28px] font-black text-[#0F0F0F] leading-none tracking-tight">HUMAN<span className="text-[#16A34A]">HACKING</span></span>
              <span className="text-[9px] tracking-[0.3em] text-[#9CA3AF] uppercase mt-1.5 font-medium">Performance · Recovery · Longevity</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { color: "#3ECF6E", name: "Electric Green", hex: "#3ECF6E" },
            { color: "#0F0F0F", name: "Void Black", hex: "#0F0F0F", border: true },
            { color: "#FFFFFF", name: "Pure White", hex: "#FFFFFF", border: true },
          ].map((c) => (
            <div key={c.hex} className="flex flex-col items-center gap-2">
              <div
                className="w-14 h-14 rounded-xl"
                style={{ background: c.color, border: c.border ? "1px solid #2A2A2A" : undefined }}
              />
              <div className="text-[11px] font-medium text-[#D1D5DB]">{c.name}</div>
              <div className="text-[10px] text-[#6B7280]">{c.hex}</div>
            </div>
          ))}
        </div>

        <div className="bg-[#181818] rounded-2xl p-5 border border-[#2A2A2A] text-center">
          <p className="text-[10px] text-[#4B5563] uppercase tracking-widest mb-2">Tagline</p>
          <p className="text-white text-base font-bold tracking-wide">"UPGRADE YOUR BIOLOGY."</p>
        </div>
      </div>
    </div>
  );
}
