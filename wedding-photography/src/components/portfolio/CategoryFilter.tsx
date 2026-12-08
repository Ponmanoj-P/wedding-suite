import { motion } from 'framer-motion'
import type { CategoryMeta, PortfolioCategory } from '../../types'

export type FilterValue = PortfolioCategory | 'all'

interface CategoryFilterProps {
  categories: CategoryMeta[]
  value: FilterValue
  counts: Record<FilterValue, number>
  onChange: (value: FilterValue) => void
}

export function CategoryFilter({ categories, value, counts, onChange }: CategoryFilterProps) {
  const options: { id: FilterValue; label: string }[] = [{ id: 'all', label: 'All Work' }, ...categories]

  return (
    <div className="relative -mx-5 md:mx-0">
      <div
        role="tablist"
        aria-label="Filter portfolio by category"
        className="no-scrollbar flex gap-1 overflow-x-auto px-5 md:flex-wrap md:justify-center md:gap-2 md:px-0"
      >
        {options.map((o) => {
          const active = value === o.id
          return (
            <button
              key={o.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(o.id)}
              className={`label relative shrink-0 px-4 py-3 transition-colors duration-500 ${
                active ? 'text-ivory' : 'text-stone hover:text-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-0 bg-ink"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative">
                {o.label}
                <sup className="ml-1 text-[0.55rem] opacity-60">{counts[o.id]}</sup>
              </span>
            </button>
          )
        })}
      </div>
      {/* Edge fades hint at horizontal scroll on mobile */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-ivory to-transparent md:hidden" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ivory to-transparent md:hidden" />
    </div>
  )
}
