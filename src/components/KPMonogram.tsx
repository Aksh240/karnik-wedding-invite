interface KPMonogramProps {
  size?: number
  className?: string
  showTapHint?: boolean
}

export function KPMonogram({
  size = 88,
  className = '',
  showTapHint = false,
}: KPMonogramProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-full overflow-hidden border border-gold/55 bg-emerald-deep shadow-[0_0_24px_rgba(143,184,168,0.3)] ${className}`}
    >
      <img
        src="./images/kp-monogram.jpg"
        alt="Karnik & Pratibha Monogram"
        className="w-full h-full object-cover scale-[1.28] saturate-[0.22] brightness-[1.12] contrast-[1.08]"
      />
      {showTapHint && (
        <span className="pointer-events-none absolute bottom-1.5 inset-x-0 text-center text-[8px] font-semibold uppercase tracking-[0.22em] text-gold-light/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
          Tap
        </span>
      )}
    </div>
  )
}
