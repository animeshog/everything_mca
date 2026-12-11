import { subject, unit, topic } from './builder'

export const python = subject(
  'python',
  {
    name: 'Python Programming',
    fullName: 'Python Programming & Data Handling',
    code: 'MCA-103',
    semester: 3,
    credits: 3,
    faculty: 'Ms. R. Deshpande',
    accent: 'amber',
    icon: 'Code2',
    description:
      'Pythonic idioms, OOP, generators and data handling with pandas — the language most placement tests accept.',
    tags: ['OOP', 'Generators', 'pandas', 'Automation'],
    popular: true
  },
  [
    unit('py-u1', 1, 'Python Fundamentals', [
      topic('py-u1-t1', 'Data model & mutability', 'Names, objects, reference semantics and the mutable-default trap.', {
        important: true,
        paragraphs: [
          'Python variables are names bound to objects, not typed boxes. Assignment never copies; it rebinds a name. This explains aliasing bugs with lists and dicts.',
          'Mutability decides identity behaviour: lists, dicts and sets mutate in place, tuples, strings and frozensets do not. Never use a mutable object as a default argument — it is created once at function definition time.'
        ],
        points: [
          '`is` compares identity, `==` compares value.',
          'Small ints and interned strings may be identical by caching — do not rely on it.',
          '`copy.copy` is shallow; `copy.deepcopy` recurses into nested containers.'
        ],
        code: `def add_item(item, bucket=None):
    bucket = [] if bucket is None else bucket  # never bucket=[]
    bucket.append(item)
    return bucket`,
        faqs: [
          { q: 'Why is my default list argument shared between calls?', a: 'Default expressions are evaluated once when the function is defined. Use None as the sentinel and create the container inside.', important: true },
          { q: 'Are tuples really immutable?', a: 'The tuple structure is, but it can hold mutable objects whose contents still change.' }
        ]
      }),
      topic('py-u1-t2', 'Comprehensions & iteration protocol', 'List/dict/set comprehensions, generators and itertools.', {
        paragraphs: [
          'Comprehensions build collections declaratively and are usually faster than an append loop because the loop runs in C. The iteration protocol is __iter__ + __next__; anything implementing it works in a for loop.',
          'Generators produce values lazily with yield, keeping memory flat for large streams. Generator expressions use parentheses and can be passed directly to sum(), any() or max().'
        ],
        points: [
          'Prefer generator expressions when you only need one pass.',
          '`yield from` delegates to a sub-generator.',
          'StopIteration signals exhaustion — for loops swallow it automatically.'
        ],
        code: `squares = (n * n for n in range(1_000_000))   # lazy
first_ten = [next(squares) for _ in range(10)]

def read_lines(path):
    with open(path) as fh:
        yield from (line.rstrip() for line in fh)`,
        faqs: [
          { q: 'When should I avoid a comprehension?', a: 'When it nests more than two levels or includes side effects — a normal loop is clearer.' }
        ]
      })
    ]),
    unit('py-u2', 2, 'Object-Oriented Python', [
      topic('py-u2-t1', 'Classes, dunder methods & properties', 'The Pythonic object model.', {
        important: true,
        paragraphs: [
          'Dunder methods hook into language syntax: __repr__ for debugging, __eq__ for value comparison, __len__ for len(). Implementing __eq__ without __hash__ makes instances unhashable — pair them or set __hash__ = None deliberately.',
          '@property turns a method into an attribute with validation, keeping the public API stable if you later add checks. The @classmethod/@staticmethod distinction matters more in interviews than in production code.'
        ],
        points: [
          'Always define __repr__; it is what debuggers and logs show.',
          'super() follows the MRO — critical for multiple inheritance.',
          'Dataclasses generate __init__, __repr__ and __eq__ for you.'
        ],
        code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Money:
    amount: int
    currency: str = "INR"

    def __str__(self):
        return f"{self.currency} {self.amount:,}"`,
        faqs: [
          { q: 'Instance vs class vs static method?', a: 'Instance gets self, classmethod gets cls (great for alternate constructors), staticmethod gets neither.', important: true }
        ]
      })
    ]),
    unit('py-u3', 3, 'Files, Exceptions & Modules', [
      topic('py-u3-t1', 'Context managers & exceptions', 'with-blocks, custom exceptions and EAFP.', {
        paragraphs: [
          'Context managers guarantee cleanup. Implement __enter__/__exit__ or use contextlib.contextmanager on a generator. Files, locks and DB sessions should always be opened with `with`.',
          'Python culture is EAFP ("easier to ask forgiveness"): try the operation and handle the exception, rather than pre-checking conditions that may change.'
        ],
        points: [
          'Catch the narrowest exception you can handle; bare `except:` hides bugs.',
          '`raise ... from err` preserves the cause chain.',
          'Custom exceptions should inherit from a project-specific base class.'
        ],
        code: `from contextlib import contextmanager
import time

@contextmanager
def timed(label):
    start = time.perf_counter()
    try:
        yield
    finally:
        print(f"{label}: {time.perf_counter() - start:.3f}s")`,
        faqs: [
          { q: 'Why is return inside finally dangerous?', a: 'It swallows in-flight exceptions and overrides earlier returns, silently hiding failures.', important: true }
        ]
      })
    ]),
    unit('py-u4', 4, 'Data Handling with pandas', [
      topic('py-u4-t1', 'Series, DataFrames & joins', 'Loading, filtering, grouping and merging tabular data.', {
        important: true,
        paragraphs: [
          'A DataFrame is a column-labelled table backed by NumPy arrays; a Series is one column. Vectorised operations avoid Python-level loops and are typically 10–100× faster.',
          'GroupBy splits rows, applies an aggregation and combines results. merge mirrors SQL joins; always check row counts before and after to detect accidental fan-out.'
        ],
        points: [
          'Use `.loc` for label-based and `.iloc` for position-based indexing.',
          '`df.info()` and `df.describe()` are the fastest first look at a dataset.',
          'Chain `.assign()` for readable transformations.'
        ],
        code: `import pandas as pd

orders = pd.read_csv("orders.csv", parse_dates=["created_at"])
summary = (
    orders.query("status == 'paid'")
          .assign(month=lambda d: d.created_at.dt.to_period("M"))
          .groupby("month")
          .agg(revenue=("total", "sum"), orders=("id", "count"))
          .reset_index()
)`,
        faqs: [
          { q: 'SettingWithCopyWarning — what causes it?', a: 'Chaining filters then assigning mutates a copy you think is a view. Use `.loc[rows, cols] = value` on the original frame.', important: true }
        ]
      })
    ]),
    unit('py-u5', 5, 'Testing & Automation', [
      topic('py-u5-t1', 'pytest & scripting', 'Fixtures, parametrisation and CLI automation.', {
        paragraphs: [
          'pytest discovers test_*.py files and functions. Fixtures inject setup/teardown with explicit dependencies; parametrize runs one test across many inputs and reports each case separately.',
          'For automation, argparse gives you typed CLI flags, pathlib replaces brittle string paths, and subprocess runs external commands safely as lists rather than shell strings.'
        ],
        points: [
          'Assert plain expressions — pytest rewrites them for readable failures.',
          'Scope fixtures (session/module/function) to control expensive setup.',
          'Never build shell commands from untrusted input; pass argv lists.'
        ],
        code: `import pytest

@pytest.mark.parametrize("xs,expected", [([], 0), ([1, 2, 3], 6), ([-1, 1], 0)])
def test_total(xs, expected):
    assert sum(xs) == expected`,
        faqs: [
          { q: 'Fixture vs setup method?', a: 'Fixtures are composable, explicitly requested by parameter name and can be scoped — the pytest-idiomatic replacement for xUnit setUp.' }
        ]
      })
    ])
  ]
)
