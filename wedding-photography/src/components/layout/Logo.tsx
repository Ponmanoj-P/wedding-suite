import { Link } from 'react-router-dom'
import { studio } from '../../data/studio'

export function Logo({ tone = 'light', onClick }: { tone?: 'light' | 'dark'; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${studio.fullName} — home`}
      className={`group inline-flex flex-col leading-none transition-colors duration-500 ${
        tone === 'light' ? 'text-ivory' : 'text-ink'
      }`}
    >
      <span className="font-serif text-[1.7rem] italic tracking-[0.02em] md:text-[1.9rem]">{studio.name}</span>
      <span className="label mt-1 text-[0.55rem] tracking-[0.42em] opacity-70">Studio</span>
    </Link>
  )
}
