import { useState } from 'react'
import { PlayCircle, ExternalLink, Link2, Clock, Info } from 'lucide-react'

export default function VideoNotesTab({ topic }) {
  const video = topic.video
  const [playing, setPlaying] = useState(false)

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
      <div className="min-w-0">
        <div className="relative overflow-hidden rounded-xl border border-ink-200 bg-ink-950">
          {!playing ? (
            <button
              onClick={() => setPlaying(true)}
              className="group relative flex aspect-video w-full items-center justify-center"
              aria-label={`Play ${video.title}`}
            >
              <span className="absolute inset-0 grid-fade opacity-[0.12]" aria-hidden="true" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" aria-hidden="true" />
              <span className="relative z-10 flex flex-col items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-ink-900 shadow-lg transition-transform group-hover:scale-105">
                  <PlayCircle size={26} strokeWidth={1.8} />
                </span>
                <span className="px-6 text-center text-[13px] font-semibold text-white">{video.title}</span>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-ink-300">
                  <Clock size={11} /> {video.duration} · {video.instructor}
                </span>
              </span>
            </button>
          ) : (
            <video
              src={video.url}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full bg-black"
            >
              Your browser does not support embedded video.
            </video>
          )}
        </div>

        <div className="mt-4">
          <h4 className="font-display text-[15px] font-semibold text-ink-900">{video.title}</h4>
          <p className="mt-1.5 text-[13px] leading-6 text-ink-600">{video.description}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11.5px] text-ink-400">
            <span className="flex items-center gap-1"><Clock size={11} /> {video.duration}</span>
            <span>{video.instructor}</span>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-ink-200 bg-ink-50/60 px-3.5 py-2.5">
          <Info size={13} className="mt-0.5 shrink-0 text-ink-400" />
          <p className="text-[11px] leading-4 text-ink-500">
            Placeholder demo media. In production this player streams the recorded lecture for this topic.
          </p>
        </div>
      </div>

      <aside>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-400">Related links</p>
        <ul className="space-y-2">
          {(video.related || []).map((r) => (
            <li key={r}>
              <button className="group flex w-full items-start gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-left transition hover:border-ink-300 hover:shadow-soft">
                <Link2 size={13} className="mt-0.5 shrink-0 text-ink-400 group-hover:text-violet-600" />
                <span className="min-w-0 flex-1 text-[12px] font-medium leading-5 text-ink-700">{r}</span>
                <ExternalLink size={11} className="mt-1 shrink-0 text-ink-300" />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl border border-ink-200 bg-ink-50/60 p-3.5">
          <p className="text-[11.5px] font-semibold text-ink-800">Watch with intent</p>
          <ul className="mt-2 space-y-1.5 text-[11px] leading-4 text-ink-500">
            <li>• Pause before each worked example and try it yourself.</li>
            <li>• Note the complexity or formula in one line.</li>
            <li>• Re-do one problem from memory afterwards.</li>
          </ul>
        </div>
      </aside>
    </div>
  )
}
