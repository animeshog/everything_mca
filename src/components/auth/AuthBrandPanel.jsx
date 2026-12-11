import { Link } from 'react-router-dom'
import { Sparkles, GraduationCap, Briefcase, Library, ArrowRight } from 'lucide-react'

const highlights = [
  { icon: GraduationCap, title: 'Structured academics', body: 'Unit-wise notes, recorded walkthroughs and FAQ sets for every paper.' },
  { icon: Briefcase, title: 'Placement intelligence', body: 'Company profiles, hiring stages and demo interview experiences.' },
  { icon: Library, title: 'One resource library', body: 'Bookmark any topic, company or resource and find it in one place.' }
]

export default function AuthBrandPanel() {
  return (
    <aside className="relative hidden overflow-hidden bg-ink-950 lg:flex lg:w-[46%] lg:flex-col lg:justify-between xl:w-[44%]">
      <div className="absolute inset-0 grid-fade opacity-[0.18]" aria-hidden="true" />
      <div
        className="absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 right-0 h-[360px] w-[360px] rounded-full bg-electric-500/15 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col justify-between p-10 xl:p-14">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-ink-900 shadow-lg">
            <Sparkles size={19} strokeWidth={2.2} />
          </span>
          <div>
            <p className="font-display text-[15px] font-bold text-white">Everything MCA</p>
            <p className="text-[11px] text-ink-400">One platform. Your entire MCA journey.</p>
          </div>
        </div>

        <div className="my-12 max-w-md">
          <h2 className="font-display text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-white xl:text-[40px]">
            Everything you need for your MCA journey.
          </h2>
          <p className="mt-5 text-[14.5px] leading-7 text-ink-300">
            Notes that match your syllabus, placement prep that matches real hiring rounds, and
            interview experiences from students who have been through it.
          </p>

          <ul className="mt-9 space-y-5">
            {highlights.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-300">
                  <Icon size={16} strokeWidth={2} />
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-white">{title}</p>
                  <p className="mt-0.5 text-[12.5px] leading-5 text-ink-400">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="max-w-md rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
          <p className="text-[12px] leading-5 text-ink-300">
            <span className="font-semibold text-white">Prototype notice.</span> This is a frontend
            demo. All student, company and placement data is fictional sample content.
          </p>
        </div>
      </div>
    </aside>
  )
}

export function AuthMobileHeader() {
  return (
    <div className="mb-8 flex items-center justify-between lg:hidden">
      <Link to="/" className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-white">
          <Sparkles size={17} strokeWidth={2.2} />
        </span>
        <span>
          <span className="block font-display text-[14px] font-bold leading-tight text-ink-900">Everything MCA</span>
          <span className="block text-[10.5px] text-ink-400">One platform. Entire journey.</span>
        </span>
      </Link>
      <Link to="/" className="flex items-center gap-1 text-[12px] font-medium text-ink-500 hover:text-ink-800">
        Home <ArrowRight size={12} />
      </Link>
    </div>
  )
}
