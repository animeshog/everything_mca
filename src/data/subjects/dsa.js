import { subject, unit, topic } from './builder'

export const dsa = subject(
  'dsa',
  {
    name: 'DSA',
    fullName: 'Data Structures & Algorithms',
    code: 'MCA-102',
    semester: 3,
    credits: 4,
    faculty: 'Dr. A. Ramesh',
    accent: 'blue',
    icon: 'Binary',
    description:
      'Arrays to graphs with complexity analysis — the highest-leverage subject for coding rounds.',
    tags: ['Complexity', 'Trees', 'Graphs', 'DP'],
    popular: true
  },
  [
    unit('dsa-u1', 1, 'Complexity & Arrays', [
      topic('dsa-u1-t1', 'Asymptotic analysis', 'Big-O, Big-Theta, Big-Omega and amortised cost.', {
        important: true,
        paragraphs: [
          'Asymptotic notation describes growth, not exact runtime. Big-O is an upper bound, Big-Omega a lower bound, Big-Theta a tight bound. Interviewers care that you can name the bound for a loop nest quickly.',
          'Amortised analysis averages cost across a sequence of operations. A dynamic array push is O(n) occasionally but O(1) amortised because capacity doubles.'
        ],
        points: [
          'Nested independent loops multiply; sequential loops add.',
          'log n usually means the input halves each step.',
          'Space complexity counts auxiliary memory, not the input itself.'
        ],
        faqs: [
          { q: 'Is O(2n) different from O(n)?', a: 'No — constants are dropped. O(2n) = O(n).', important: true },
          { q: 'Why is hash lookup O(1) average but O(n) worst case?', a: 'Collisions chain multiple keys into one bucket; a pathological hash puts everything in one bucket.' }
        ]
      }),
      topic('dsa-u1-t2', 'Two pointers & sliding window', 'Linear-time patterns that replace nested loops.', {
        paragraphs: [
          'Two pointers walk a sorted array from both ends or maintain a window that expands and contracts. Both convert O(n²) brute force into O(n).',
          'Recognise the pattern when the problem asks for a contiguous subarray/substring with a constraint (longest, shortest, at most K distinct).'
        ],
        points: [
          'Sorted input + pair sum → converge from both ends.',
          'At-most-K constraint on a window → shrink from the left while invalid.',
          'Sliding window needs a monotonic validity condition to be correct.'
        ],
        code: `// Longest substring without repeating characters — O(n)
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    if (seen.has(s[right]) && seen.get(s[right]) >= left) {
      left = seen.get(s[right]) + 1;
    }
    seen.set(s[right], right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
        faqs: [
          { q: 'When does sliding window fail?', a: 'When the validity condition is not monotonic — adding an element can make a window valid again after shrinking, breaking the invariant.', important: true }
        ]
      })
    ]),
    unit('dsa-u2', 2, 'Linked Lists, Stacks & Queues', [
      topic('dsa-u2-t1', 'Linked list manipulation', 'Reversal, cycle detection and merge patterns.', {
        important: true,
        paragraphs: [
          'Linked lists test pointer discipline. The three canonical problems are in-place reversal, cycle detection (Floyd\'s tortoise and hare) and merging two sorted lists.',
          'Most bugs come from losing the `next` pointer before rewiring. Always store the next node first.'
        ],
        points: [
          'Reversal needs three pointers: prev, curr, next.',
          'Floyd\'s algorithm finds the cycle entry by resetting one pointer to head after they meet.',
          'A dummy head removes special-casing for the first node.'
        ],
        code: `function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
        faqs: [
          { q: 'How do you find the middle node in one pass?', a: 'Slow/fast pointers: fast moves two steps, slow one. When fast reaches the end, slow is at the middle.', important: true }
        ]
      }),
      topic('dsa-u2-t2', 'Monotonic stacks', 'Next greater element and histogram problems.', {
        paragraphs: [
          'A monotonic stack keeps elements in sorted order and answers "nearest greater/smaller" queries in O(n). Pop while the incoming element breaks the order.',
          'The largest-rectangle-in-histogram problem is the canonical application: each bar\'s extent is bounded by the nearest smaller bar on each side.'
        ],
        points: [
          'Store indices, not values, so you can compute widths.',
          'Sentinel zeros at both ends remove boundary special cases.',
          'Each element is pushed and popped at most once → O(n).'
        ],
        faqs: [
          { q: 'How is this different from a priority queue?', a: 'A heap gives you the extreme element globally; a monotonic stack preserves insertion order while tracking nearest neighbours.' }
        ]
      })
    ]),
    unit('dsa-u3', 3, 'Trees & Heaps', [
      topic('dsa-u3-t1', 'Binary trees & traversals', 'Recursive and iterative traversal, BST invariants.', {
        important: true,
        paragraphs: [
          'Pre-order, in-order and post-order traversals differ only in where the visit happens relative to recursive calls. In-order traversal of a BST yields sorted output — the basis of many interview solutions.',
          'Level-order traversal uses a queue and naturally produces per-level batches.'
        ],
        points: [
          'Iterative in-order uses an explicit stack and descends left first.',
          'BST search/insert/delete are O(h) — degrade to O(n) when unbalanced.',
          'Track depth on the way down; return values on the way up for height/diameter.'
        ],
        faqs: [
          { q: 'Validate a BST in one pass?', a: 'Carry (min, max) bounds down the recursion; each node must lie strictly between them.', important: true }
        ]
      }),
      topic('dsa-u3-t2', 'Heaps & top-K problems', 'Binary heap operations and streaming top-K.', {
        paragraphs: [
          'A binary heap is a complete tree stored in an array: parent at i has children 2i+1 and 2i+2. Push and pop are O(log n); peek is O(1).',
          'For the K largest elements in a stream, keep a min-heap of size K: push each element, pop when size exceeds K. Total O(n log K).'
        ],
        points: [
          'Build-heap is O(n), not O(n log n).',
          'Min-heap for K largest, max-heap for K smallest.',
          'Heaps back priority queues and Dijkstra\'s algorithm.'
        ],
        faqs: [
          { q: 'Quickselect vs heap for top-K?', a: 'Quickselect is O(n) average but O(n²) worst case and mutates input; a heap is O(n log K) with predictable behaviour and works on streams.' }
        ]
      })
    ]),
    unit('dsa-u4', 4, 'Graphs', [
      topic('dsa-u4-t1', 'BFS, DFS & shortest paths', 'Traversal, topological order and Dijkstra.', {
        important: true,
        paragraphs: [
          'BFS explores level by level with a queue and finds shortest paths in unweighted graphs. DFS explores depth-first with recursion or a stack and powers cycle detection and topological sorting.',
          'Dijkstra extends BFS to weighted graphs using a min-heap; it fails with negative edges, which require Bellman-Ford.'
        ],
        points: [
          'Adjacency list is O(V+E) space and preferred for sparse graphs.',
          'Topological sort requires a DAG; Kahn\'s algorithm uses in-degrees.',
          'Dijkstra complexity: O((V+E) log V) with a binary heap.'
        ],
        code: `function bfs(start, adj) {
  const dist = new Map([[start, 0]]);
  const q = [start];
  for (let i = 0; i < q.length; i++) {
    const node = q[i];
    for (const next of adj[node] || []) {
      if (!dist.has(next)) {
        dist.set(next, dist.get(node) + 1);
        q.push(next);
      }
    }
  }
  return dist;
}`,
        faqs: [
          { q: 'Why does Dijkstra need non-negative weights?', a: 'It finalises a node when popped; a negative edge could later offer a shorter path to an already-finalised node.', important: true }
        ]
      }),
      topic('dsa-u4-t2', 'Union-Find & minimum spanning trees', 'Kruskal, Prim and disjoint-set operations.', {
        paragraphs: [
          'Union-Find (disjoint set) supports near-constant union and find with path compression plus union by rank. It detects cycles and powers Kruskal\'s MST.',
          'Kruskal sorts edges and adds each if it connects different components; Prim grows a tree from an arbitrary root using a heap.'
        ],
        points: [
          'Both MST algorithms give the same total weight, not necessarily the same tree.',
          'Union-Find with both optimisations is O(α(n)) ≈ O(1) amortised.',
          'Kruskal suits sparse graphs; Prim suits dense graphs with adjacency matrices.'
        ],
        faqs: [
          { q: 'Where else is Union-Find used?', a: 'Connected components, percolation, image segmentation and detecting redundant edges in a network.' }
        ]
      })
    ]),
    unit('dsa-u5', 5, 'Dynamic Programming', [
      topic('dsa-u5-t1', 'DP fundamentals & memoisation', 'State, transition and base cases.', {
        important: true,
        paragraphs: [
          'DP applies when a problem has overlapping subproblems and optimal substructure. Define the state precisely, write the transition, then establish base cases.',
          'Top-down memoisation mirrors recursion with a cache; bottom-up tabulation fills a table iteratively and often saves stack space.'
        ],
        points: [
          'If the recurrence only reads the previous one or two rows, compress space.',
          'Count states × transition cost to get complexity.',
          'Prove correctness by induction on the state ordering.'
        ],
        code: `// Distinct ways to climb n stairs (1 or 2 steps)
function climbStairs(n) {
  let a = 1, b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}`,
        faqs: [
          { q: 'How do I decide DP vs greedy?', a: 'Greedy commits to a local optimum and never revisits; DP explores overlapping subproblems. If a local choice can be shown optimal by exchange argument, greedy wins.', important: true },
          { q: 'Memoisation vs tabulation?', a: 'Memoisation is easier to write from the recurrence and only computes needed states; tabulation avoids recursion limits and can be space-optimised.' }
        ]
      }),
      topic('dsa-u5-t2', 'Knapsack & sequence DP', '0/1 knapsack, LCS and longest increasing subsequence.', {
        paragraphs: [
          '0/1 knapsack has state (item index, remaining capacity). Reverse-iterate capacity when compressing to one dimension to avoid reusing an item twice.',
          'LCS builds a table over prefixes of two strings. LIS is O(n log n) with patience sorting or O(n²) with a DP over previous indices.'
        ],
        points: [
          'Unbounded knapsack iterates capacity forward; 0/1 iterates backward.',
          'LCS edit distance variants differ only in base cases and matching cost.',
          'Reconstruct answers by backtracking through the DP table.'
        ],
        faqs: [
          { q: 'Why reverse iteration for 0/1 knapsack?', a: 'Forward iteration lets an item be picked multiple times within the same outer iteration, which is the unbounded variant.', important: true }
        ]
      })
    ])
  ]
)
