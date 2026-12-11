import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px]">
      <Link to="/dashboard" className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-ink-500 transition hover:bg-ink-100 hover:text-ink-800">
        <Home size={13} />
        <span className="sr-only">Home</span>
      </Link>
      {items.map((item, i) => {
        const last = i === items.length - 1
        return (
          <span key={`${item.label}-${i}`} className="flex items-center gap-1.5">
            <ChevronRight size={13} className="text-ink-300" />
            {last || !item.to ? (
              <span className={last ? 'font-medium text-ink-800' : 'text-ink-500'}>{item.label}</span>
            ) : (
              <Link to={item.to} className="rounded-md px-1.5 py-1 text-ink-500 transition hover:bg-ink-100 hover:text-ink-800">
                {item.label}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
