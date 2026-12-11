import { subject, unit, topic } from './builder'

export const dbms = subject(
  'dbms',
  {
    name: 'DBMS',
    fullName: 'Database Management Systems',
    code: 'MCA-101',
    semester: 3,
    credits: 4,
    faculty: 'Prof. S. Kulkarni',
    accent: 'violet',
    icon: 'Database',
    description:
      'Relational modelling, SQL, normalisation and transaction management — the backbone of every backend interview.',
    tags: ['SQL', 'Normalisation', 'Transactions', 'Indexing'],
    popular: true
  },
  [
    unit('dbms-u1', 1, 'Introduction & the ER Model', [
      topic('dbms-u1-t1', 'Database systems vs. file systems', 'Why databases exist, the three-schema architecture and data independence.', {
        important: true,
        paragraphs: [
          'A database management system (DBMS) is software that stores, retrieves and controls access to structured data. Compared with a flat file system, a DBMS adds concurrent access, crash recovery, integrity constraints and a query language — the four reasons almost every production backend sits on one.',
          'The three-schema architecture separates the internal level (how bytes are stored), the conceptual level (the logical schema of entities and relationships) and the external level (per-application views). Physical data independence lets you add an index without rewriting application queries; logical data independence lets you split a table without rewriting views.'
        ],
        points: [
          'Schema = structure; instance = data at a point in time.',
          'DDL defines schema, DML manipulates rows, DCL controls privileges.',
          'Data independence is the single most examinable benefit of the architecture.'
        ],
        faqs: [
          { q: 'Is a DBMS always better than file storage?', a: 'For concurrent, multi-user, integrity-sensitive workloads yes. For a single-writer embedded log file, a DBMS adds overhead with few benefits.', important: true },
          { q: 'What are the three levels of abstraction?', a: 'Physical (internal), logical (conceptual) and view (external). Each level hides detail from the one above it.' }
        ]
      }),
      topic('dbms-u1-t2', 'Entities, attributes & cardinality', 'Designing an ER diagram: entities, weak entities, relationships and participation.', {
        paragraphs: [
          'An entity is a distinguishable object; an attribute describes it. Attributes can be simple or composite, single-valued or multivalued, stored or derived. A primary key is the minimal attribute set that uniquely identifies each entity instance.',
          'Relationships carry cardinality (1:1, 1:N, M:N) and participation (total or partial). A weak entity has no key of its own and depends on a strong owner entity through an identifying relationship — its key is the owner key plus a partial discriminator.'
        ],
        points: [
          'M:N relationships become a separate table with both foreign keys in the relational model.',
          'Total participation is drawn with a double line and means every instance must participate.',
          'A multivalued attribute becomes its own table keyed by (entity key, value).'
        ],
        faqs: [
          { q: 'How do you resolve an M:N relationship?', a: 'Create a junction table holding foreign keys to both entities. The composite key is usually (A_id, B_id); add attributes like `since` to the junction itself.', important: true },
          { q: 'When is an entity "weak"?', a: 'When it cannot be uniquely identified without its owner — for example a dependent of an employee, identified by employee id + dependent name.' }
        ]
      })
    ]),
    unit('dbms-u2', 2, 'Relational Model & SQL', [
      topic('dbms-u2-t1', 'Relational algebra fundamentals', 'Selection, projection, joins and set operations mapped to SQL.', {
        important: true,
        paragraphs: [
          'Relational algebra is the formal foundation of SQL: relations are sets of tuples, and every query is a composition of operators. σ (select) filters rows, π (project) picks columns, and ⨝ (join) combines relations on a predicate.',
          'Outer joins preserve unmatched tuples with NULLs. The difference between an inner join and a left join is the single most common SQL interview question — always ask whether orphan rows must survive.'
        ],
        points: [
          'Selection reduces rows; projection reduces columns (and removes duplicates in pure algebra).',
          'Natural join equates all commonly named attributes — use explicit ON clauses in production.',
          'Renaming (ρ) makes self-joins possible, e.g. employee → manager.'
        ],
        code: `-- Employees who earn more than their manager
SELECT e.name
FROM employee e
JOIN employee m ON e.manager_id = m.id
WHERE e.salary > m.salary;`,
        faqs: [
          { q: 'Inner join vs left join in one line?', a: 'Inner join keeps only matches in both tables; left join keeps every left row and fills NULLs when there is no match.', important: true },
          { q: 'Why is SELECT * discouraged?', a: 'It breaks index-only scans, transfers unneeded columns and makes schema changes silently affect callers.' }
        ]
      }),
      topic('dbms-u2-t2', 'Aggregation, subqueries & window functions', 'GROUP BY, HAVING, correlated subqueries and analytic functions.', {
        paragraphs: [
          'GROUP BY collapses rows into groups; HAVING filters those groups after aggregation, while WHERE filters rows before it. Getting that order right fixes most aggregation mistakes.',
          'Window functions compute across a partition without collapsing rows — perfect for "top N per group" problems that used to require correlated subqueries.'
        ],
        points: [
          'Logical evaluation order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.',
          'RANK() leaves gaps after ties; DENSE_RANK() does not; ROW_NUMBER() always breaks ties.',
          'EXISTS is usually faster than IN for large correlated sets.'
        ],
        code: `-- Second highest salary per department
SELECT department, salary
FROM (
  SELECT department, salary,
         DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
  FROM employee
) ranked
WHERE rnk = 2;`,
        faqs: [
          { q: 'WHERE vs HAVING?', a: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups afterwards.', important: true },
          { q: 'When is a correlated subquery unavoidable?', a: 'When the inner query references the outer row — e.g. comparing each row to an aggregate of its own group. Window functions often replace these.' }
        ]
      })
    ]),
    unit('dbms-u3', 3, 'Normalisation', [
      topic('dbms-u3-t1', 'Functional dependencies & 1NF–3NF', 'Decomposing schemas to remove redundancy and update anomalies.', {
        important: true,
        paragraphs: [
          'A functional dependency X → Y means X uniquely determines Y. Normalisation uses FDs to split relations so that each fact is stored exactly once, eliminating insertion, update and deletion anomalies.',
          '1NF requires atomic values; 2NF removes partial dependencies on part of a composite key; 3NF removes transitive dependencies (non-key → non-key). BCNF strengthens 3NF to every determinant being a superkey.'
        ],
        points: [
          'Candidate keys come from the closure of attribute sets under the FD set.',
          'Lossless decomposition: the common attributes of the split must form a key of at least one part.',
          'Dependency preservation is what BCNF can sacrifice and 3NF keeps.'
        ],
        faqs: [
          { q: 'Why is 3NF usually "good enough"?', a: 'It removes the anomalies that matter in practice while guaranteeing dependency-preserving, lossless decomposition.', important: true },
          { q: 'When would you deliberately denormalise?', a: 'Read-heavy analytics or caching layers, where join cost dominates and controlled redundancy is acceptable.' }
        ]
      })
    ]),
    unit('dbms-u4', 4, 'Transactions & Concurrency', [
      topic('dbms-u4-t1', 'ACID properties & schedules', 'Atomicity, consistency, isolation, durability and serialisability.', {
        important: true,
        paragraphs: [
          'A transaction is a unit of work that either fully commits or fully rolls back. ACID captures the guarantees: atomicity (all-or-nothing), consistency (constraints preserved), isolation (concurrent transactions do not see each other\'s partial work) and durability (committed data survives a crash).',
          'A schedule is serialisable if it is equivalent to some serial execution. Conflict serialisability is checked with a precedence graph — a cycle means no serial order exists.'
        ],
        points: [
          'Precedence graph: node per transaction, edge for conflicting operations; cycle → not conflict-serialisable.',
          'Strict 2PL holds locks until commit, preventing cascading rollbacks.',
          'Isolation levels trade consistency for throughput: READ COMMITTED is the common default.'
        ],
        faqs: [
          { q: 'What is a dirty read?', a: 'Reading uncommitted data from another transaction. If that transaction rolls back, the read was never valid.', important: true },
          { q: 'How does 2PL prevent lost updates?', a: 'A transaction cannot write a row another transaction holds a shared lock on, forcing an ordering of conflicting accesses.' }
        ]
      }),
      topic('dbms-u4-t2', 'Deadlocks & recovery', 'Detection, prevention and write-ahead logging.', {
        paragraphs: [
          'A deadlock is a cycle of transactions each waiting for a resource held by the next. Databases either prevent it (wait-die, wound-wait, timestamp ordering) or detect it with a wait-for graph and abort a victim.',
          'Recovery relies on write-ahead logging: log records hit stable storage before the corresponding data page. On restart, redo replays committed work and undo reverses uncommitted work.'
        ],
        points: [
          'Wait-die: older waits, younger dies — no starvation of old transactions.',
          'Checkpoints bound recovery time by flushing dirty pages and logging a checkpoint record.',
          'ARIES recovery = analysis → redo → undo.'
        ],
        faqs: [
          { q: 'Prevention or detection in practice?', a: 'Most engines detect with a wait-for graph and abort the youngest transaction; prevention is used in real-time systems needing predictable latency.' }
        ]
      })
    ]),
    unit('dbms-u5', 5, 'Indexing & Storage', [
      topic('dbms-u5-t1', 'B+ trees, hashing & query plans', 'How indexes change the shape of a query plan.', {
        paragraphs: [
          'A B+ tree keeps all keys in leaf pages linked for range scans, with internal pages acting as a routing index. Hashing gives O(1) equality lookups but cannot serve ranges.',
          'The optimiser chooses between a sequential scan, an index scan and an index-only scan using statistics. Selectivity is the key idea: an index pays off when it filters out most rows.'
        ],
        points: [
          'Clustered index defines physical row order — one per table.',
          'Composite index column order matters: leftmost prefix rule.',
          'Covering index includes all queried columns, enabling index-only scans.'
        ],
        code: `-- Covering index for a frequent listing query
CREATE INDEX idx_orders_user_created
  ON orders (user_id, created_at DESC)
  INCLUDE (status, total);`,
        faqs: [
          { q: 'Why not index every column?', a: 'Each index slows writes and consumes storage; the optimiser may also pick a poor index. Index for your actual query shapes.', important: true },
          { q: 'B+ tree vs B tree?', a: 'B+ trees store data only in leaves and link leaves for sequential scans, making them better for range queries and disk I/O.' }
        ]
      })
    ])
  ]
)
