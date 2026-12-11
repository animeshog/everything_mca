import { dbms } from './dbms'
import { dsa } from './dsa'
import { python } from './python'
import { os } from './os'
import { cn } from './cn'
import { web } from './web'

/**
 * All academic content. Mirrors a future `GET /api/subjects` payload:
 * each subject owns units, each unit owns topics, each topic owns three tabs.
 */
export const subjects = [dbms, dsa, python, os, cn, web]

export const subjectById = (id) => subjects.find((s) => s.id === id)

export const semesterOptions = [...new Set(subjects.map((s) => s.semester))].sort()

/** Flattened topic index — powers global search and the resources library. */
export const allTopics = subjects.flatMap((subject) =>
  subject.units.flatMap((unit) =>
    unit.topics.map((topic) => ({
      ...topic,
      subjectId: subject.id,
      subjectName: subject.name,
      subjectCode: subject.code,
      semester: subject.semester,
      unitNumber: unit.number,
      unitTitle: unit.title
    }))
  )
)

export default subjects
