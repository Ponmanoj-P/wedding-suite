import type { ReactNode } from 'react'
import { RevealGroup, RevealItem } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  className = '',
  as: Tag = 'h2',
}: SectionHeadingProps) {
  const centered = align === 'center'
  const muted = tone === 'dark' ? 'text-stone' : 'text-ivory/70'
  const accent = tone === 'dark' ? 'text-clay' : 'text-champagne'
  return (
    <RevealGroup className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <RevealItem>
        <p className={`label ${accent} flex items-center gap-4 ${centered ? 'justify-center' : ''}`}>
          <span aria-hidden className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
        </p>
      </RevealItem>
      <RevealItem>
        <Tag
          className={`mt-5 text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] ${
            tone === 'dark' ? 'text-ink' : 'text-ivory'
          }`}
        >
          {title}
        </Tag>
      </RevealItem>
      {intro && (
        <RevealItem>
          <p className={`mt-6 text-[0.98rem] leading-relaxed sm:text-lg ${muted}`}>{intro}</p>
        </RevealItem>
      )}
    </RevealGroup>
  )
}
