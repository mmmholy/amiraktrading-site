export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <g fill="#d6a12a">
          {Array.from({ length: 14 }).map((_, i) => (
            <ellipse key={i} cx="20" cy="6.5" rx="3" ry="6" transform={`rotate(${(360 / 14) * i} 20 20)`} />
          ))}
        </g>
        <circle cx="20" cy="20" r="7.5" fill="#3a2a14" />
        <circle cx="20" cy="20" r="7.5" fill="none" stroke="#d6a12a" strokeWidth="0.8" strokeDasharray="1 1.6" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[22px] tracking-[0.06em]">AMIRAK</span>
        <span className="mt-[3px] text-[9.5px] font-semibold tracking-[0.42em] opacity-80">TRADING</span>
      </span>
    </span>
  );
}
