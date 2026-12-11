/**
 * Generates a printable PDF for a topic's written notes entirely client-side.
 * In production this would download a stored asset from R2 instead.
 */
export async function downloadTopicPdf(subject, unit, topic) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const margin = 56
  const width = doc.internal.pageSize.getWidth() - margin * 2
  let y = margin

  const ensureSpace = (needed = 20) => {
    if (y + needed > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage()
      y = margin
    }
  }

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.setTextColor(124, 92, 245)
  doc.text('EVERYTHING MCA  ·  DEMO STUDY MATERIAL', margin, y)
  y += 26

  doc.setFontSize(20)
  doc.setTextColor(18, 22, 31)
  const titleLines = doc.splitTextToSize(topic.title, width)
  doc.text(titleLines, margin, y)
  y += titleLines.length * 24 + 4

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(100, 109, 128)
  doc.text(`${subject.name} (${subject.code})  ·  Unit ${unit.number}: ${unit.title}`, margin, y)
  y += 14
  doc.text(`Semester ${subject.semester}  ·  Generated ${new Date().toLocaleDateString('en-IN')}`, margin, y)
  y += 22

  doc.setDrawColor(221, 225, 232)
  doc.line(margin, y, margin + width, y)
  y += 24

  doc.setFont('helvetica', 'italic')
  doc.setFontSize(11)
  doc.setTextColor(74, 82, 101)
  const summaryLines = doc.splitTextToSize(topic.summary, width)
  doc.text(summaryLines, margin, y)
  y += summaryLines.length * 15 + 20

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.setTextColor(31, 36, 51)

  ;(topic.notes?.paragraphs || []).forEach((p) => {
    const lines = doc.splitTextToSize(p, width)
    lines.forEach((line) => {
      ensureSpace(16)
      doc.text(line, margin, y)
      y += 15
    })
    y += 10
  })

  if (topic.notes?.points?.length) {
    ensureSpace(30)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text('Key points', margin, y)
    y += 18
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    topic.notes.points.forEach((pt) => {
      const lines = doc.splitTextToSize(`•  ${pt}`, width - 8)
      lines.forEach((line) => {
        ensureSpace(16)
        doc.text(line, margin + 4, y)
        y += 15
      })
      y += 3
    })
    y += 8
  }

  if (topic.notes?.code) {
    ensureSpace(40)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text('Reference snippet', margin, y)
    y += 10
    const codeLines = doc.splitTextToSize(topic.notes.code, width - 24)
    const boxH = codeLines.length * 13 + 20
    ensureSpace(boxH + 10)
    doc.setFillColor(246, 247, 249)
    doc.roundedRect(margin, y, width, boxH, 6, 6, 'F')
    doc.setFont('courier', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(52, 59, 76)
    let codeY = y + 16
    codeLines.forEach((line) => {
      doc.text(line, margin + 12, codeY)
      codeY += 13
    })
    y += boxH + 16
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(31, 36, 51)
  }

  if (topic.faqs?.length) {
    doc.addPage()
    y = margin
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('Frequently asked questions', margin, y)
    y += 24
    topic.faqs.forEach((faq, i) => {
      ensureSpace(60)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(11)
      const qLines = doc.splitTextToSize(`Q${i + 1}. ${faq.q}`, width)
      qLines.forEach((line) => {
        ensureSpace(16)
        doc.text(line, margin, y)
        y += 15
      })
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(74, 82, 101)
      const aLines = doc.splitTextToSize(faq.a, width)
      aLines.forEach((line) => {
        ensureSpace(16)
        doc.text(line, margin, y)
        y += 14
      })
      doc.setTextColor(31, 36, 51)
      y += 12
    })
  }

  const total = doc.internal.getNumberOfPages()
  for (let p = 1; p <= total; p += 1) {
    doc.setPage(p)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(141, 149, 166)
    doc.text('Everything MCA — demo prototype. Content is sample material for illustration.', margin, doc.internal.pageSize.getHeight() - 30)
    doc.text(`${p} / ${total}`, doc.internal.pageSize.getWidth() - margin - 30, doc.internal.pageSize.getHeight() - 30)
  }

  doc.save(`${subject.id}-${topic.id}-notes.pdf`)
}

export function openPdfPreview(topic, subject, unit) {
  return downloadTopicPdf(subject, unit, topic)
}
