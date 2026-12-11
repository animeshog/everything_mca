import { subject, unit, topic } from './builder'

export const os = subject(
  'os',
  {
    name: 'Operating Systems',
    fullName: 'Operating Systems & System Programming',
    code: 'MCA-104',
    semester: 3,
    credits: 4,
    faculty: 'Dr. V. Iyer',
    accent: 'emerald',
    icon: 'Cpu',
    description:
      'Processes, scheduling, memory and deadlocks — the systems half of every technical interview.',
    tags: ['Scheduling', 'Paging', 'Deadlock', 'Deadlock'],
    popular: false
  },
  [
    unit('os-u1', 1, 'Processes & Threads', [
      topic('os-u1-t1', 'Process states & context switching', 'The five-state model and what a context switch costs.', {
        important: true,
        paragraphs: [
          'A process is a program in execution with its own address space. The classic five-state model is new → ready → running → waiting → terminated, with transitions driven by the scheduler and I/O completion.',
          'A context switch saves registers and program counter into the PCB and reloads the next process\'s state. It is pure overhead — no useful work happens — which is why quantum size is a trade-off between responsiveness and switching cost.'
        ],
        points: [
          'PCB stores pid, state, registers, accounting info and memory pointers.',
          'Threads share the address space but have private stacks and registers.',
          'A thread switch is cheaper than a process switch because the address space does not change.'
        ],
        faqs: [
          { q: 'Process vs thread in an interview answer?', a: 'Processes are isolated units of resource ownership; threads are units of scheduling inside a process. Isolation costs, but protects.', important: true },
          { q: 'What makes a context switch expensive?', a: 'Saving/restoring registers plus cache and TLB invalidation — the new process starts with a cold working set.' }
        ]
      }),
      topic('os-u1-t2', 'IPC & synchronisation primitives', 'Shared memory, pipes, mutexes and semaphores.', {
        paragraphs: [
          'Inter-process communication options range from shared memory (fastest, needs explicit synchronisation) to pipes, message queues and sockets (safer, copy overhead).',
          'A mutex enforces mutual exclusion for one holder; a counting semaphore allows N concurrent holders and models resource pools. Condition variables let a thread wait for a predicate without busy-spinning.'
        ],
        points: [
          'Always acquire locks for the shortest possible critical section.',
          'Consistent lock ordering prevents deadlock.',
          'A binary semaphore is not a mutex — any thread may signal it.'
        ],
        faqs: [
          { q: 'Mutex vs semaphore?', a: 'A mutex has ownership and is unlocked by its holder. A semaphore is a counter signalled by anyone and can initialise above 1.', important: true }
        ]
      })
    ]),
    unit('os-u2', 2, 'CPU Scheduling', [
      topic('os-u2-t1', 'FCFS, SJF, Round Robin & priority', 'Computing average waiting and turnaround times.', {
        important: true,
        paragraphs: [
          'Scheduling picks the next ready process. FCFS is simple but suffers the convoy effect when a long job arrives first. SJF minimises average waiting time but needs burst-time prediction and can starve long jobs.',
          'Round Robin slices time into quanta and guarantees fairness; small quanta improve response time at the cost of more context switches. Priority scheduling adds starvation unless ageing gradually promotes waiting processes.'
        ],
        points: [
          'Turnaround = completion − arrival; waiting = turnaround − burst.',
          'SJF is provably optimal for average waiting time (non-preemptive).',
          'Multilevel feedback queues adapt quantum and priority based on observed behaviour.'
        ],
        faqs: [
          { q: 'Why is SJF not used in general-purpose OSes?', a: 'Burst lengths are unknown in advance and long jobs starve. Schedulers approximate it via multi-level feedback.', important: true },
          { q: 'How do you compute average waiting time for Round Robin?', a: 'Simulate the ready queue, slicing each process by the quantum, and accumulate the time each process spends waiting minus its arrival.' }
        ]
      })
    ]),
    unit('os-u3', 3, 'Memory Management', [
      topic('os-u3-t1', 'Paging, segmentation & TLB', 'Logical to physical address translation.', {
        important: true,
        paragraphs: [
          'Paging splits memory into fixed-size frames and addresses into page number + offset. Translation uses the page table, cached in the TLB. A miss costs an extra memory reference (or two, with multi-level tables).',
          'Segmentation uses variable-length logical segments (code, data, stack) which map better to programmer intent but cause external fragmentation. Modern systems use paged segmentation.'
        ],
        points: [
          'Effective access time = hit rate × TLB time + miss rate × (TLB + 2 × memory time).',
          'Multi-level page tables reduce memory for sparse address spaces.',
          'Internal fragmentation belongs to paging; external to segmentation.'
        ],
        faqs: [
          { q: 'Why does paging have no external fragmentation?', a: 'Every frame is the same size, so any free frame fits any page — only the last page may be partially wasted internally.', important: true }
        ]
      }),
      topic('os-u3-t2', 'Page replacement & thrashing', 'FIFO, LRU, Optimal and the working-set model.', {
        paragraphs: [
          'When memory is full, a replacement policy decides which page to evict. FIFO can suffer Belady\'s anomaly (more frames, more faults). LRU approximates Optimal using recency via stack or reference bits.',
          'Thrashing occurs when the resident set is smaller than the working set, so the system spends its time paging instead of executing. Fixes: increase frames, reduce multiprogramming or use working-set/page-fault-frequency policies.'
        ],
        points: [
          'Optimal (Belady) is a theoretical benchmark, unimplementable online.',
          'Clock/second-chance approximates LRU cheaply with a reference bit.',
          'Page-fault frequency keeps fault rate between two thresholds.'
        ],
        faqs: [
          { q: 'What is Belady\'s anomaly?', a: 'With FIFO, increasing the number of frames can increase the page-fault count for certain reference strings.', important: true }
        ]
      })
    ]),
    unit('os-u4', 4, 'Deadlocks', [
      topic('os-u4-t1', 'Coffman conditions & avoidance', 'Banker\'s algorithm and resource-allocation graphs.', {
        important: true,
        paragraphs: [
          'Deadlock needs all four Coffman conditions: mutual exclusion, hold-and-wait, no preemption and circular wait. Breaking any one prevents deadlock structurally.',
          'Deadlock avoidance keeps the system in a safe state: Banker\'s algorithm simulates granting each request and only proceeds if a completion order still exists for all processes.'
        ],
        points: [
          'Prevention: attack a condition (e.g. request all resources up front).',
          'Avoidance: Banker\'s safe-state check per request.',
          'Detection: cycle in the resource-allocation graph, then recover.'
        ],
        faqs: [
          { q: 'Safe state vs deadlocked state?', a: 'A safe state guarantees some completion order exists; a deadlocked state is one where no process can finish. Unsafe does not necessarily mean deadlocked.', important: true }
        ]
      })
    ]),
    unit('os-u5', 5, 'File Systems & I/O', [
      topic('os-u5-t1', 'Inodes, allocation & disk scheduling', 'How files map to blocks, and FCFS/SCAN/C-SCAN.', {
        paragraphs: [
          'An inode stores file metadata and block pointers: direct, single-indirect, double-indirect and triple-indirect. This scheme supports small files efficiently while still allowing very large ones.',
          'Disk scheduling orders pending requests to reduce seek time. SCAN sweeps like an elevator; C-SCAN wraps back to the start for more uniform waiting times than plain SCAN.'
        ],
        points: [
          'Max file size = direct blocks + indirect capacity, computed from block size and pointer size.',
          'Journaling writes intent records before data to speed crash recovery.',
          'SSTF is greedy and can starve distant requests.'
        ],
        faqs: [
          { q: 'Which disk algorithm minimises total seek distance?', a: 'Shortest Seek Time First locally, but it starves. SCAN/C-SCAN give better fairness with near-optimal averages.' }
        ]
      })
    ])
  ]
)
