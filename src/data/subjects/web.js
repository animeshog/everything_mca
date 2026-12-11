import { subject, unit, topic } from './builder'

export const web = subject(
  'web',
  {
    name: 'Web Technologies',
    fullName: 'Web Technologies & Modern Frontend',
    code: 'MCA-106',
    semester: 3,
    credits: 3,
    faculty: 'Mr. K. Joshi',
    accent: 'blue',
    icon: 'Globe',
    description:
      'HTML/CSS/JS fundamentals through REST, React and auth — exactly what product companies screen for.',
    tags: ['JavaScript', 'React', 'REST', 'Auth'],
    popular: true
  },
  [
    unit('web-u1', 1, 'Web Fundamentals', [
      topic('web-u1-t1', 'HTML semantics & the DOM', 'Document structure, accessibility and rendering.', {
        important: true,
        paragraphs: [
          'Semantic HTML describes meaning: header, nav, main, article, section, footer. It improves accessibility, SEO and maintainability, and screen readers use it to build a navigation model.',
          'The browser parses HTML into the DOM and CSS into the CSSOM, combines them into a render tree, then lays out and paints. Reflows (layout) are far more expensive than repaints (paint only).'
        ],
        points: [
          'One h1 per page; keep heading order sequential.',
          'Always associate labels with inputs — clickable labels also improve mobile usability.',
          'Use `loading="lazy"` on below-the-fold images.'
        ],
        faqs: [
          { q: 'div vs section vs article?', a: 'A section is a thematic grouping; an article is independently distributable content (a post, a card); a div has no semantic meaning and is a last resort.', important: true }
        ]
      }),
      topic('web-u1-t2', 'CSS layout: flexbox & grid', 'One-dimensional vs two-dimensional layout.', {
        paragraphs: [
          'Flexbox distributes space along one axis and excels at toolbars, nav bars and card internals. Grid defines rows and columns simultaneously and excels at page-level layout.',
          'Modern CSS uses `clamp()` for fluid type, custom properties for theming and container queries for component-level responsiveness instead of viewport breakpoints.'
        ],
        points: [
          '`gap` replaces margin hacks in both flex and grid.',
          '`minmax()` + `auto-fit` creates responsive card grids with no media queries.',
          'Prefer `rem` for type and `em` for component spacing to respect user settings.'
        ],
        code: `.card-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}`,
        faqs: [
          { q: 'When is grid overkill?', a: 'For a single row of items or centering one element — flexbox or place-items is simpler and just as capable.' }
        ]
      })
    ]),
    unit('web-u2', 2, 'JavaScript Essentials', [
      topic('web-u2-t1', 'Scope, closures & the event loop', 'Execution context, hoisting and async ordering.', {
        important: true,
        paragraphs: [
          'JavaScript uses function scope for var and block scope for let/const, with hoisting moving declarations up. A closure captures its lexical environment, enabling private state and function factories.',
          'The event loop processes the call stack, then microtasks (promises), then macrotasks (timers, I/O). That ordering explains why `Promise.resolve().then` runs before `setTimeout(..., 0)`.'
        ],
        points: [
          'let/const are hoisted but stay in the temporal dead zone until initialised.',
          'Each function call creates a new execution context with its own variable environment.',
          'Never block the main thread — long tasks freeze rendering and input.'
        ],
        code: `console.log('a')
setTimeout(() => console.log('timeout'), 0)
Promise.resolve().then(() => console.log('promise'))
console.log('b')
// a, b, promise, timeout`,
        faqs: [
          { q: 'Microtask vs macrotask?', a: 'Microtasks (promise callbacks) drain completely before the next macrotask (timer, I/O). A microtask that queues another microtask can starve the loop.', important: true },
          { q: 'What is a closure used for in practice?', a: 'Private counters, memoisation caches, partial application and event handlers that remember configuration.' }
        ]
      }),
      topic('web-u2-t2', 'Fetch, promises & error handling', 'Async/await patterns and aborting requests.', {
        paragraphs: [
          'fetch only rejects on network failure — a 404 resolves normally. Always check `response.ok` before parsing. AbortController cancels in-flight requests when a component unmounts or a newer search starts.',
          'async/await is syntactic sugar over promises; `try/catch` handles rejection but only when awaited. Unawaited promises produce unhandled rejections.'
        ],
        points: [
          'Serialize errors into a discriminated result type for UI rendering.',
          'Use `Promise.all` for independent work, `allSettled` when partial success is acceptable.',
          'Debounce user-triggered searches and abort the previous request.'
        ],
        code: `async function getUser(id, signal) {
  const res = await fetch(\`/api/users/\${id}\`, { signal })
  if (!res.ok) throw new Error(\`Request failed: \${res.status}\`)
  return res.json()
}`,
        faqs: [
          { q: 'Why does fetch not reject on 500?', a: 'HTTP error statuses are still valid responses. Only transport-level failures reject; check response.ok yourself.', important: true }
        ]
      })
    ]),
    unit('web-u3', 3, 'Frontend Frameworks', [
      topic('web-u3-t1', 'React components, state & effects', 'Props, state, reconciliation and effect dependencies.', {
        important: true,
        paragraphs: [
          'React renders a tree of components from props and state, then reconciles the new tree against the previous one using keys. State updates are batched and asynchronous — never read state right after setting it.',
          'useEffect runs after paint and synchronises with external systems. Its dependency array is a contract, not a performance knob; missing dependencies cause stale closures.'
        ],
        points: [
          'Lift state to the closest common ancestor rather than duplicating it.',
          'Derive values during render instead of mirroring them in state.',
          'Keys must be stable and unique — array index keys break on reorder.'
        ],
        code: `useEffect(() => {
  const controller = new AbortController()
  load(id, controller.signal).catch(console.error)
  return () => controller.abort()
}, [id])`,
        faqs: [
          { q: 'Why does my effect run twice in development?', a: 'React StrictMode intentionally double-invokes effects to surface missing cleanup. Fix the cleanup, not the symptom.', important: true }
        ]
      })
    ]),
    unit('web-u4', 4, 'APIs & Authentication', [
      topic('web-u4-t1', 'REST design & status codes', 'Resources, verbs, idempotency and pagination.', {
        important: true,
        paragraphs: [
          'REST models resources as nouns and uses HTTP verbs for actions. GET is safe and idempotent, PUT is idempotent, POST is neither, DELETE is idempotent. Status codes carry meaning: 201 for creation, 401 unauthenticated, 403 unauthorised, 409 conflict, 422 validation failure.',
          'Use cursor pagination for large, changing datasets and offset pagination for small stable ones. Version APIs via path (/v1) and return consistent error envelopes.'
        ],
        points: [
          'Never put secrets in URLs — they land in logs and referrers.',
          'Return 404 rather than 403 when hiding resource existence is a security requirement.',
          'Idempotency keys make POST retries safe for payments.'
        ],
        faqs: [
          { q: 'PUT vs PATCH?', a: 'PUT replaces the entire resource representation; PATCH applies a partial modification. PUT retried twice yields the same state, PATCH may not.', important: true }
        ]
      }),
      topic('web-u4-t2', 'Sessions, JWT & CORS', 'Auth trade-offs and browser security boundaries.', {
        paragraphs: [
          'Cookie sessions are server-revocable and safer against XSS token theft when marked HttpOnly + Secure + SameSite. JWTs are stateless and scale across services but cannot be revoked before expiry without a denylist.',
          'CORS is a browser-enforced policy: the server must opt in via Access-Control-Allow-Origin for cross-origin reads. It is not an authorisation mechanism — any non-browser client ignores it.'
        ],
        points: [
          'Store tokens in HttpOnly cookies, not localStorage, when XSS is a real risk.',
          'Preflight (OPTIONS) fires for non-simple requests.',
          'CSRF defences: SameSite cookies, CSRF tokens, or origin checks.'
        ],
        faqs: [
          { q: 'Session vs JWT — which should I pick?', a: 'Sessions for a single server and immediate revocation; JWT for many services and short-lived access tokens paired with refresh tokens.' }
        ]
      })
    ])
  ]
)
