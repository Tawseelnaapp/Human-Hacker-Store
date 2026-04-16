interface LogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function Logo({ variant = "light", size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? 28 : 36;
  const textClass = size === "sm" ? "text-[22px]" : "text-[26px]";

  return (
    <div className="flex items-center gap-3">
      <svg width={iconSize} height={iconSize} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 2L60.2487 17.5V48.5L32 64L3.75132 48.5V17.5L32 2Z" fill={variant === "dark" ? "#C9B97A" : "#1A3D2B"} />
        <path d="M22 20H27.5V30.5H36.5V20H42V46H36.5V34H27.5V46H22V20Z" fill={variant === "dark" ? "#1A3D2B" : "#C9B97A"} />
      </svg>
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline leading-none">
          <span
            className={`${textClass} font-bold leading-none`}
            style={{
              fontFamily: "'Palatino Linotype', Georgia, serif",
              letterSpacing: "0.01em",
              color: variant === "dark" ? "white" : "#1A3D2B",
            }}
          >
            Human
          </span>
          <span
            className={`${textClass} font-black leading-none`}
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              letterSpacing: "-0.02em",
              color: variant === "dark" ? "#C9B97A" : "#1A3D2B",
            }}
          >
            Hacking
          </span>
        </div>
        <span
          className="text-[8px] tracking-[0.3em] uppercase mt-1"
          style={{ color: variant === "dark" ? "#4D7A5E" : "#9CA3AF" }}
        >
          Optimize Every System
        </span>
      </div>
    </div>
  );
}
