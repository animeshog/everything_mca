/**
 * Topic / unit builders keep individual subject files declarative and small.
 * A "topic" owns three tabs of content: written notes, video notes and FAQs.
 */

const DEMO_VIDEO = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'

export const topic = (
  id,
  title,
  summary,
  { important = false, paragraphs = [], points = [], code = null, video = {}, faqs = [] } = {}
) => ({
  id,
  title,
  summary,
  important,
  notes: {
    paragraphs,
    points,
    code,
    pdf: {
      title: `${title} — written notes`,
      pages: 6 + (title.length % 5),
      size: `${(0.7 + (title.length % 9) / 10).toFixed(1)} MB`,
      updated: '2026-11-02'
    }
  },
  video: {
    title: video.title || `${title} — concept walkthrough`,
    description:
      video.description ||
      `A focused walkthrough of ${title.toLowerCase()} with worked examples, board-style derivations and the exam-relevant takeaways.`,
    duration: video.duration || '12:40',
    url: video.url || DEMO_VIDEO,
    instructor: video.instructor || 'Recorded lecture • demo media',
    related: video.related || ['Revision notes (PDF)', 'Practice question set', 'Previous year pattern']
  },
  faqs: faqs.map((f, i) => ({ id: `${id}_faq${i + 1}`, ...f }))
})

export const unit = (id, number, title, topics, description = '') => ({
  id,
  number,
  title,
  description,
  topics
})

export const subject = (id, meta, units) => ({
  id,
  ...meta,
  units,
  unitCount: units.length,
  topicCount: units.reduce((sum, u) => sum + u.topics.length, 0)
})
