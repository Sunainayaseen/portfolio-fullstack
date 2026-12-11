import { useId } from 'react'

// "SY" monogram on a node-graph motif; matches public/favicon.svg.
export default function Logo({ size = 36 }) {
  const id = useId().replace(/:/g, '')
  return (
    <span className="logo" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 48 48" width="100%" height="100%">
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="45" height="45" rx="12" fill="#120F2A" stroke={`url(#${id}-g)`} strokeWidth="1.5" />
        <text x="24" y="30.5" textAnchor="middle" fontFamily="'Space Grotesk', system-ui, sans-serif" fontWeight="700" fontSize="18" letterSpacing="-0.5" fill={`url(#${id}-g)`}>SY</text>
      </svg>
    </span>
  )
}
