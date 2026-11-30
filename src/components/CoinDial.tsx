import coinUrl from '../assets/coin.webp'
import { PauseIcon, PlayIcon } from './Icons'

type Props = {
  progress: number // 0..1
  time: string
  sub: string | null
  playing: boolean
  disabled: boolean
  onToggle: () => void
}

// Geometry of coin.webp in its own 640px space, measured from the artwork.
const RIM_R = 295
const RIM_W = 30
const CIRC = 2 * Math.PI * RIM_R

export function CoinDial({ progress, time, sub, playing, disabled, onToggle }: Props) {
  return (
    <div className={`coin-stage ${playing ? 'playing' : ''} ${disabled ? 'disabled' : ''}`}>
      <svg className="waves" viewBox="0 0 400 140" aria-hidden="true">
        <defs>
          <radialGradient id="pool" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5ad8ff" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#2aa8f0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#2aa8f0" stopOpacity="0" />
          </radialGradient>
          <filter id="wave-glow" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="3.2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <ellipse cx="200" cy="70" rx="196" ry="62" fill="url(#pool)" />
        <g filter="url(#wave-glow)" fill="none">
          <ellipse className="ring still" cx="200" cy="70" rx="186" ry="58" stroke="#7fe3ff" strokeWidth="2.2" />
          <ellipse className="ring still" cx="200" cy="70" rx="140" ry="44" stroke="#5fd6ff" strokeWidth="2.6" />
          <ellipse className="ring still" cx="200" cy="70" rx="96" ry="30" stroke="#49c8ff" strokeWidth="3" />
          <ellipse className="ring ripple r1" cx="200" cy="70" rx="196" ry="62" stroke="#a6eeff" strokeWidth="2" />
          <ellipse className="ring ripple r2" cx="200" cy="70" rx="196" ry="62" stroke="#a6eeff" strokeWidth="2" />
          <ellipse className="ring ripple r3" cx="200" cy="70" rx="196" ry="62" stroke="#a6eeff" strokeWidth="2" />
        </g>
        <ellipse cx="200" cy="66" rx="92" ry="16" fill="#03040c" opacity="0.55" filter="url(#wave-glow)" />
      </svg>

      <button className="coin" onClick={onToggle} disabled={disabled} aria-label={playing ? 'Pause' : 'Play'}>
        <img src={coinUrl} alt="" draggable={false} />
        <svg className="coin-progress" viewBox="0 0 640 640" aria-hidden="true">
          <defs>
            <linearGradient id="rim-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff1b8" />
              <stop offset="50%" stopColor="#f3c65a" />
              <stop offset="100%" stopColor="#ffe08a" />
            </linearGradient>
            <filter id="rim-glow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <circle cx="320" cy="320" r={RIM_R} fill="none" stroke="url(#rim-gold)" strokeWidth={RIM_W} strokeLinecap="round"
            strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - progress)} transform="rotate(-90 320 320)"
            filter="url(#rim-glow)" className="coin-arc" style={{ opacity: progress > 0 ? 0.92 : 0 }} />
        </svg>
        <span className="coin-hole">{playing ? <PauseIcon size={26} /> : <PlayIcon size={28} />}</span>
        <span className="coin-time">
          <b>{time}</b>
          {sub && <small>{sub}</small>}
        </span>
      </button>
    </div>
  )
}
