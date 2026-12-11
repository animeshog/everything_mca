/**
 * Centralised resource library. Each entry points at an existing topic,
 * company or prep category so bookmarks can be created consistently.
 */

export const resources = [
  { id: 'res_1', type: 'Note', title: 'DBMS — Normalisation 1NF to 3NF', subjectId: 'dbms', topicId: 'dbms-u3-t1', description: 'Functional dependencies, decomposition rules and worked anomaly examples.', tags: ['DBMS', 'Semester 3'], size: '1.2 MB', added: '2026-11-02' },
  { id: 'res_2', type: 'PDF', title: 'DSA — Sliding Window Cheatsheet', subjectId: 'dsa', topicId: 'dsa-u1-t2', description: 'Eight problem patterns with complexity notes and template code.', tags: ['DSA', 'Coding rounds'], size: '820 KB', added: '2026-11-04' },
  { id: 'res_3', type: 'Video', title: 'OS — Page Replacement Walkthrough', subjectId: 'os', topicId: 'os-u3-t2', description: 'FIFO, LRU and Optimal compared on the same reference string.', tags: ['OS', 'Semester 3'], size: '48 min', added: '2026-10-28' },
  { id: 'res_4', type: 'Video', title: 'Python — Generators Explained', subjectId: 'python', topicId: 'py-u1-t2', description: 'Lazy evaluation, yield from and memory profiling.', tags: ['Python'], size: '22 min', added: '2026-10-30' },
  { id: 'res_5', type: 'Note', title: 'CN — The "type a URL" answer', subjectId: 'cn', topicId: 'cn-u5-t1', description: 'A complete, interview-ready walkthrough from DNS to paint.', tags: ['CN', 'Interviews'], size: '640 KB', added: '2026-11-06' },
  { id: 'res_6', type: 'PDF', title: 'DBMS — SQL Practice Set (40 queries)', subjectId: 'dbms', topicId: 'dbms-u2-t2', description: 'Progressive SQL exercises with expected outputs.', tags: ['DBMS', 'SQL'], size: '1.6 MB', added: '2026-10-22' },
  { id: 'res_7', type: 'Company prep', title: 'TCS — Aptitude & Technical Kit', companyId: 'tcs', description: 'Section-wise prep plan, question patterns and a two-week schedule.', tags: ['TCS', 'Aptitude'], size: '—', added: '2026-11-01' },
  { id: 'res_8', type: 'Company prep', title: 'Amazon — DSA + Leadership Principles Kit', companyId: 'amazon', description: 'Problem list by pattern, complexity checklist and STAR story template.', tags: ['Amazon', 'DSA'], size: '—', added: '2026-11-08' },
  { id: 'res_9', type: 'Experience', title: 'TCS interview experience — System Engineer', experienceId: 'exp_1', description: 'Aptitude-heavy process with core Java and SQL depth.', tags: ['TCS', '2025'], size: '—', added: '2026-11-03' },
  { id: 'res_10', type: 'Experience', title: 'Amazon interview experience — SDE I', experienceId: 'exp_2', description: 'Bar-raiser feedback and why behavioural stories matter.', tags: ['Amazon', '2025'], size: '—', added: '2026-11-05' },
  { id: 'res_11', type: 'Note', title: 'Web — Event Loop & Async Ordering', subjectId: 'web', topicId: 'web-u2-t1', description: 'Microtask vs macrotask with six worked examples.', tags: ['JavaScript', 'Web'], size: '510 KB', added: '2026-11-07' },
  { id: 'res_12', type: 'Video', title: 'DSA — Graph Traversals from Scratch', subjectId: 'dsa', topicId: 'dsa-u4-t1', description: 'BFS, DFS, topological sort and Dijkstra side by side.', tags: ['DSA', 'Graphs'], size: '54 min', added: '2026-10-25' },
  { id: 'res_13', type: 'PDF', title: 'OS — Scheduling Numericals Workbook', subjectId: 'os', topicId: 'os-u2-t1', description: 'Twelve solved numericals on FCFS, SJF, RR and priority.', tags: ['OS', 'Numericals'], size: '2.1 MB', added: '2026-10-19' },
  { id: 'res_14', type: 'Company prep', title: 'Infosys — Coding Round Strategy', companyId: 'infosys', description: 'Partial-credit tactics and pattern list for the three-question test.', tags: ['Infosys', 'Coding'], size: '—', added: '2026-10-31' },
  { id: 'res_15', type: 'Note', title: 'Python — OOP Interview Answers', subjectId: 'python', topicId: 'py-u2-t1', description: 'Dunder methods, properties and the MRO explained plainly.', tags: ['Python', 'OOP'], size: '700 KB', added: '2026-11-02' },
  { id: 'res_16', type: 'Video', title: 'Web — REST API Design in Practice', subjectId: 'web', topicId: 'web-u4-t1', description: 'Resource naming, status codes and pagination decisions.', tags: ['Web', 'REST'], size: '37 min', added: '2026-10-27' }
]

export const resourceTypes = ['Note', 'PDF', 'Video', 'Company prep', 'Experience']

export const prepCategories = [
  {
    id: 'aptitude',
    title: 'Aptitude',
    description: 'Speed maths, percentages, ratios and data interpretation.',
    icon: 'Calculator',
    accent: 'violet',
    items: ['Percentages & profit-loss', 'Time, speed & distance', 'Time & work', 'Ratios and averages', 'Data interpretation sets', 'Number series']
  },
  {
    id: 'reasoning',
    title: 'Logical Reasoning',
    description: 'Patterns, arrangements and deductive puzzles.',
    icon: 'Puzzle',
    accent: 'blue',
    items: ['Seating arrangement', 'Blood relations', 'Coding-decoding', 'Syllogisms', 'Series completion', 'Direction sense']
  },
  {
    id: 'verbal',
    title: 'Verbal Ability',
    description: 'Reading comprehension, grammar and business writing.',
    icon: 'BookOpen',
    accent: 'amber',
    items: ['Reading comprehension', 'Sentence correction', 'Para jumbles', 'Cloze tests', 'Synonyms & antonyms', 'Essay structure']
  },
  {
    id: 'dsa',
    title: 'DSA',
    description: 'Patterns that repeat across every coding round.',
    icon: 'Binary',
    accent: 'emerald',
    items: ['Arrays & two pointers', 'Strings & hashing', 'Stacks & queues', 'Trees & recursion', 'Graphs & BFS/DFS', 'Dynamic programming']
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Language fundamentals interviewers probe repeatedly.',
    icon: 'Code2',
    accent: 'cyan',
    items: ['OOP pillars', 'Collections internals', 'Generators & iterators', 'Exception handling', 'Memory model basics', 'Testing practices']
  },
  {
    id: 'dbms',
    title: 'DBMS',
    description: 'Normalisation, SQL fluency and transaction theory.',
    icon: 'Database',
    accent: 'violet',
    items: ['Normalisation 1NF–BCNF', 'Joins & subqueries', 'Window functions', 'Indexing & query plans', 'ACID & isolation', 'Deadlocks']
  },
  {
    id: 'os',
    title: 'Operating Systems',
    description: 'Scheduling, memory and concurrency questions.',
    icon: 'Cpu',
    accent: 'rose',
    items: ['Process vs thread', 'Scheduling numericals', 'Paging & TLB', 'Deadlock conditions', 'Synchronisation', 'File systems']
  },
  {
    id: 'cn',
    title: 'Computer Networks',
    description: 'Layering, TCP behaviour and security basics.',
    icon: 'Network',
    accent: 'blue',
    items: ['OSI vs TCP/IP', 'TCP handshake', 'Subnetting', 'DNS resolution', 'HTTP versions', 'TLS basics']
  },
  {
    id: 'interviews',
    title: 'Technical & HR Interviews',
    description: 'Structured answers, project stories and behavioural prep.',
    icon: 'MessagesSquare',
    accent: 'amber',
    items: ['Project deep-dive template', 'STAR behavioural stories', 'Salary discussion basics', 'System design fundamentals', 'Questions to ask them', 'Body language & clarity']
  }
]

export const resourceById = (id) => resources.find((r) => r.id === id)
