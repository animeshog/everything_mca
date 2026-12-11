import { useState } from 'react'
import { FileText, Download, Eye, Printer, Clock, AlertCircle } from 'lucide-react'
import { downloadTopicPdf } from '../../lib/pdf'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../lib/utils'

export default function WrittenNotesTab({ topic, subject, unit }) {
  const { success, error } = useToast()
  const [busy, setBusy] = useState(false)
  const pdf = topic.notes?.pdf

  const handleDownload = async () => {
    setBusy(true)
    try {
      await downloadTopicPdf(subject, unit, topic)
      success('PDF generated and downloaded.', { title: 'Notes ready' })
    } catch {
      error('Could not generate the PDF. Try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
      <article className="prose-note min-w-0">
        {(topic.notes?.paragraphs || []).map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        {topic.notes?.points?.length > 0 && (
          <>
            <h4>Key points</h4>
            <ul>
              {topic.notes.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </>
        )}

        {topic.notes?.code && (
          <>
            <h4>Reference snippet</h4>
            <pre>
              <code>{topic.notes.code}</code>
            </pre>
          </>
        )}

        {!topic.notes?.paragraphs?.length && !topic.notes?.code && (
          <p className="text-ink-500">Notes for this topic are being written. Check back soon.</p>
        )}
      </article>

      <aside className="space-y-3">
        <div className="rounded-xl border border-ink-200 bg-ink-50/60 p-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
              <FileText size={15} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-ink-800">Written notes</p>
              <p className="text-[11px] text-ink-500">{pdf?.pages || 6} pages · PDF</p>
            </div>
          </div>

          <dl className="mt-3 space-y-1.5 border-t border-ink-200/70 pt-2.5 text-[11px]">
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">File size</dt>
              <dd className="font-medium text-ink-700">{pdf?.size || '—'}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Updated</dt>
              <dd className="font-medium text-ink-700">{formatDate(pdf?.updated, { day: 'numeric', month: 'short' })}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Scope</dt>
              <dd className="font-medium text-ink-700">Unit {unit.number}</dd>
            </div>
          </dl>
        </div>

        <button onClick={handleDownload} disabled={busy} className="btn-primary w-full text-[12.5px]">
          <Download size={14} /> {busy ? 'Generating…' : 'Download PDF'}
        </button>
        <button onClick={handleDownload} disabled={busy} className="btn-outline w-full text-[12.5px]">
          <Printer size={14} /> Preview & print
        </button>

        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2.5">
          <AlertCircle size={13} className="mt-0.5 shrink-0 text-amber-600" />
          <p className="text-[11px] leading-4 text-amber-800">
            Study material is sample demo content generated for this prototype.
          </p>
        </div>
      </aside>
    </div>
  )
}
