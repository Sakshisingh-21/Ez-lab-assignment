export function MandalaDecoration({ position }: { position: "top-right" | "bottom-left" }) {
  const positionClasses = {
    "top-right": "top-0 right-0 opacity-30",
    "bottom-left": "bottom-0 left-0 opacity-30 rotate-180",
  }

  return (
    <svg
      className={`absolute ${positionClasses[position]} w-96 h-96 md:w-[500px] md:h-[500px] pointer-events-none`}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="100" cy="100" r="95" fill="none" stroke="#ff5722" strokeWidth="1" opacity="0.3" />
      <circle cx="100" cy="100" r="85" fill="none" stroke="#ff5722" strokeWidth="1" opacity="0.4" />
      <circle cx="100" cy="100" r="75" fill="none" stroke="#ff5722" strokeWidth="1.5" opacity="0.5" />

      {/* Radial lines */}
      {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165].map((angle) => (
        <g key={angle}>
          <line
            x1="100"
            y1="100"
            x2={100 + 95 * Math.cos((angle * Math.PI) / 180)}
            y2={100 + 95 * Math.sin((angle * Math.PI) / 180)}
            stroke="#ff5722"
            strokeWidth="0.8"
            opacity="0.4"
          />
        </g>
      ))}

      {/* Decorative petals */}
      {[0, 60, 120].map((angle) => (
        <ellipse
          key={`petal-${angle}`}
          cx={100 + 50 * Math.cos((angle * Math.PI) / 180)}
          cy={100 + 50 * Math.sin((angle * Math.PI) / 180)}
          rx="15"
          ry="25"
          fill="none"
          stroke="#ff5722"
          strokeWidth="1"
          opacity="0.4"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}

      {/* Inner circle */}
      <circle cx="100" cy="100" r="25" fill="none" stroke="#ff5722" strokeWidth="1.5" opacity="0.5" />
      <circle cx="100" cy="100" r="10" fill="#ff5722" opacity="0.3" />
    </svg>
  )
}
