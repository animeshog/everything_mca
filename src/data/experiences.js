/**
 * FICTIONAL DEMO DATA — alumni interview experiences are invented sample
 * profiles written for this prototype. They do not describe real students,
 * real interview questions or real hiring outcomes.
 */

export const experiences = [
  {
    id: 'exp_1',
    companyId: 'tcs',
    companyName: 'TCS',
    role: 'System Engineer',
    year: 2025,
    roundType: 'Technical',
    verdict: 'Selected',
    author: 'Demo profile A',
    authorNote: 'MCA 2025 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 7.0,
    summary:
      'Aptitude was the real filter — the technical round was mostly core Java and one SQL join question.',
    rounds: [
      { name: 'Online Assessment', detail: 'Aptitude sections were long but straightforward; the two coding questions were an array frequency count and a string reversal variant.' },
      { name: 'Technical Interview', detail: 'Asked me to explain HashMap internals, then wrote a join query on the board. Ten minutes on my final-year project.' },
      { name: 'HR Round', detail: 'Mostly about relocation and the service agreement. Very conversational.' }
    ],
    questions: [
      'Difference between HashMap and Hashtable?',
      'Write a query to find employees without a manager.',
      'What happens when you insert a duplicate key in a HashMap?',
      'Are you willing to relocate to any delivery centre?'
    ],
    strategy: 'I spent two weeks only on aptitude speed and revised core Java the weekend before. The SQL join question came straight from a standard list.',
    advice: 'Do not over-prepare advanced DSA for this process. Core language fundamentals and clean communication carry the day.',
    tags: ['Aptitude heavy', 'Core Java', 'SQL']
  },
  {
    id: 'exp_2',
    companyId: 'amazon',
    companyName: 'Amazon',
    role: 'SDE I',
    year: 2025,
    roundType: 'Technical',
    verdict: 'Rejected (final round)',
    author: 'Demo profile B',
    authorNote: 'MCA 2025 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 19.5,
    summary:
      'Cleared two coding rounds, then the bar-raiser exposed that my behavioural stories had no metrics.',
    rounds: [
      { name: 'Online Assessment', detail: 'Two problems: a sliding-window maximum and a graph reachability question. Both required careful edge-case handling.' },
      { name: 'Technical 1', detail: 'Designed a rate limiter after the coding question. Interviewer pushed hard on concurrency.' },
      { name: 'Technical 2', detail: 'Low-level design of a parking lot plus one medium tree problem.' },
      { name: 'Bar Raiser', detail: 'Four behavioural questions in a row, each probing for conflict and ownership. My answers were too vague.' }
    ],
    questions: [
      'Sliding window maximum in O(n)?',
      'How would you design a rate limiter for an API gateway?',
      'Tell me about a time you disagreed with a teammate.',
      'Describe a decision you made with incomplete information.'
    ],
    strategy: 'I solved around 180 DSA problems but wrote only three STAR stories. That ratio was wrong for Amazon.',
    advice: 'Prepare six to eight behavioural stories with concrete numbers. The bar raiser weighs them as much as coding.',
    tags: ['Leadership Principles', 'System design', 'STAR stories']
  },
  {
    id: 'exp_3',
    companyId: 'infosys',
    companyName: 'Infosys',
    role: 'Specialist Programmer',
    year: 2025,
    roundType: 'Coding',
    verdict: 'Selected',
    author: 'Demo profile C',
    authorNote: 'MCA 2025 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 9.5,
    summary:
      'Three coding questions in 120 minutes; partial test-case passing was enough to clear the cutoff.',
    rounds: [
      { name: 'Online Test', detail: 'Three problems: array rotation, a stack-based bracket validator and a greedy interval problem. I fully solved two.' },
      { name: 'Technical Interview', detail: 'Asked me to re-explain my greedy proof, then moved to DBMS normalisation and OS deadlock conditions.' },
      { name: 'HR Interview', detail: 'Standard — bond duration, relocation, why Infosys.' }
    ],
    questions: [
      'Prove that your interval scheduling approach is optimal.',
      'Explain 2NF vs 3NF with an example table.',
      'What are the four necessary conditions for deadlock?',
      'Difference between process and thread?'
    ],
    strategy: 'I practised explaining my reasoning out loud while coding. The interviewer specifically said the narration helped.',
    advice: 'In the online test, write a brute force first and pass the visible cases before optimising. Partial credit is real.',
    tags: ['Greedy', 'DBMS', 'OS']
  },
  {
    id: 'exp_4',
    companyId: 'accenture',
    companyName: 'Accenture',
    role: 'Associate Software Engineer',
    year: 2024,
    roundType: 'HR',
    verdict: 'Selected',
    author: 'Demo profile D',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 8.0,
    summary:
      'The communication round mattered more than expected — a client scenario question decided the outcome.',
    rounds: [
      { name: 'Cognitive Assessment', detail: 'Aptitude and verbal, no negative marking. Finished with ten minutes to spare.' },
      { name: 'Coding Round', detail: 'Two problems with visible tests: matrix diagonal sum and a string compression task.' },
      { name: 'Technical Interview', detail: 'Questions on my React project, props vs state, and one SQL aggregation query.' },
      { name: 'HR & Communication', detail: 'A role-play: the client wants a deadline moved. I had to respond professionally.' }
    ],
    questions: [
      'Props vs state in React?',
      'Write a query for the second highest salary.',
      'A client is unhappy with a delay — what do you say?',
      'Why consulting rather than a product company?'
    ],
    strategy: 'I rehearsed the client-scenario answer using a structured situation-action-result format.',
    advice: 'Treat the communication round as a real interview round. Practise speaking for two minutes without filler words.',
    tags: ['Communication', 'React', 'Client scenarios']
  },
  {
    id: 'exp_5',
    companyId: 'ibm',
    companyName: 'IBM',
    role: 'Application Developer',
    year: 2025,
    roundType: 'Technical',
    verdict: 'Selected',
    author: 'Demo profile E',
    authorNote: 'MCA 2025 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 9.0,
    summary:
      'Two technical rounds, both anchored on one project. Depth beat breadth decisively.',
    rounds: [
      { name: 'Cognitive + Coding', detail: 'Numerical reasoning plus two coding tasks; one involved merging sorted arrays with duplicates.' },
      { name: 'Technical 1', detail: 'Fifteen minutes on my project architecture, then HTTP status codes and REST resource naming.' },
      { name: 'Technical 2', detail: 'Debugging a broken snippet, then trade-offs between SQL and NoSQL for a booking system.' },
      { name: 'HR Round', detail: 'Career direction and preferred stack.' }
    ],
    questions: [
      'Walk me through your project architecture.',
      'Why 401 vs 403?',
      'When would you choose MongoDB over PostgreSQL?',
      'How do you test your code?'
    ],
    strategy: 'I redrew my project diagram from memory every day for a week so I could explain it in five minutes.',
    advice: 'Pick one project and know it end-to-end: schema, API, deployment, and one hard bug you fixed.',
    tags: ['Project depth', 'REST', 'SQL vs NoSQL']
  },
  {
    id: 'exp_6',
    companyId: 'capgemini',
    companyName: 'Capgemini',
    role: 'Software Analyst',
    year: 2024,
    roundType: 'OA',
    verdict: 'Selected',
    author: 'Demo profile F',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 7.5,
    summary:
      'The pseudo-code section surprised people who had only prepared standard aptitude.',
    rounds: [
      { name: 'Aptitude + Pseudo-code', detail: 'Game-based aptitude, then ten pseudo-code traces involving loops, arrays and recursion.' },
      { name: 'Technical Interview', detail: 'Array question, SQL group-by query, and OOP concepts with real examples.' },
      { name: 'HR Interview', detail: 'Relocation and shift flexibility.' }
    ],
    questions: [
      'Trace this recursive function and give the output.',
      'Explain inheritance vs composition.',
      'Write a query for department-wise average salary.',
      'Are you comfortable with rotational shifts?'
    ],
    strategy: 'I practised pseudo-code tracing from a single website for three evenings. That was the highest-return hour of prep.',
    advice: 'Do not skip the pseudo-code section — it is scored and most candidates ignore it.',
    tags: ['Pseudo-code', 'Aptitude', 'SQL']
  },
  {
    id: 'exp_7',
    companyId: 'deloitte',
    companyName: 'Deloitte',
    role: 'Analyst — Technology',
    year: 2025,
    roundType: 'Technical',
    verdict: 'Selected',
    author: 'Demo profile G',
    authorNote: 'MCA 2025 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 9.5,
    summary:
      'A short case discussion opened the interview; technical questions were SQL-heavy afterwards.',
    rounds: [
      { name: 'Online Assessment', detail: 'Aptitude and two coding questions framed around a retail dataset.' },
      { name: 'Case + Technical', detail: 'Ten-minute case: a client\'s checkout conversion dropped 15%. Then CTEs and window functions in SQL.' },
      { name: 'Partner Interview', detail: 'Motivation for consulting, and how I handle ambiguity.' },
      { name: 'HR Round', detail: 'Compensation and location preference.' }
    ],
    questions: [
      'Structure your approach to diagnosing a conversion drop.',
      'Write a query using a window function to rank orders per customer.',
      'Tell me about a time you handled ambiguity.',
      'Why consulting?'
    ],
    strategy: 'I learned one case framework (MECE) and practised applying it to three unrelated problems.',
    advice: 'For consulting-style interviews, the structure of your answer matters more than the final number.',
    tags: ['Case interview', 'SQL window functions', 'Consulting']
  },
  {
    id: 'exp_8',
    companyId: 'cognizant',
    companyName: 'Cognizant',
    role: 'Programmer Analyst',
    year: 2024,
    roundType: 'Technical',
    verdict: 'Selected',
    author: 'Demo profile H',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 6.8,
    summary:
      'Straightforward process: aptitude, two easy coding questions, and a friendly technical round.',
    rounds: [
      { name: 'Online Assessment', detail: 'Aptitude, verbal, logical, and two coding problems (array rotation and palindrome check).' },
      { name: 'Technical Interview', detail: 'Java collections, one SQL join, and my project explanation.' },
      { name: 'HR Round', detail: 'Bond and relocation.' }
    ],
    questions: [
      'ArrayList vs LinkedList?',
      'Write an inner join query.',
      'What is method overloading vs overriding?',
      'Explain your final-year project in two minutes.'
    ],
    strategy: 'I revised from my own semester notes rather than random online lists and it was enough.',
    advice: 'For mass recruiters, consistency in fundamentals beats advanced topics. Finish the easy questions correctly.',
    tags: ['Core Java', 'Fundamentals', 'Friendly interview']
  },
  {
    id: 'exp_9',
    companyId: 'amazon',
    companyName: 'Amazon',
    role: 'SDE I',
    year: 2024,
    roundType: 'Coding',
    verdict: 'Selected',
    author: 'Demo profile I',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 19.5,
    summary:
      'Graphs and heaps dominated. Explaining complexity before coding was explicitly appreciated.',
    rounds: [
      { name: 'Online Assessment', detail: 'Two problems: a BFS shortest path variant and a heap-based scheduling question.' },
      { name: 'Technical 1', detail: 'Recursive to iterative conversion, then a heap problem with follow-ups on complexity.' },
      { name: 'Technical 2', detail: 'Low-level design of a parking lot with concurrency considerations.' },
      { name: 'Bar Raiser', detail: 'Three behavioural questions with heavy follow-up probing.' }
    ],
    questions: [
      'Shortest path in an unweighted grid?',
      'Convert this recursion into an iterative solution.',
      'Design the data model for a parking lot.',
      'Tell me about a time you delivered under a tight deadline.'
    ],
    strategy: 'I wrote down complexity for every problem I solved for a month, which made the follow-ups easy.',
    advice: 'Say the complexity before you code. It signals maturity and buys you time.',
    tags: ['Graphs', 'Heaps', 'LLD']
  },
  {
    id: 'exp_10',
    companyId: 'wipro',
    companyName: 'Wipro',
    role: 'Project Engineer',
    year: 2024,
    roundType: 'HR',
    verdict: 'Selected',
    author: 'Demo profile J',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 6.0,
    summary:
      'The essay section was the surprise; the rest was standard aptitude and fundamentals.',
    rounds: [
      { name: 'Online Assessment', detail: 'Aptitude, verbal, one coding question and a 200-word essay on a general topic.' },
      { name: 'Technical Interview', detail: 'OSI layers, TCP vs UDP, basic SQL and one coding question.' },
      { name: 'HR Round', detail: 'Bond, shift flexibility and long-term goals.' }
    ],
    questions: [
      'Explain the OSI model in one minute.',
      'TCP vs UDP — when would you use each?',
      'Write a query to list duplicate emails.',
      'Where do you see yourself in three years?'
    ],
    strategy: 'I practised timed essay writing twice and structured the answer with a clear intro and conclusion.',
    advice: 'Do not improvise the essay. A simple three-part structure reads far better than a rambling one.',
    tags: ['Essay round', 'Networking', 'HR']
  },
  {
    id: 'exp_11',
    companyId: 'techmahindra',
    companyName: 'Tech Mahindra',
    role: 'Software Engineer',
    year: 2024,
    roundType: 'OA',
    verdict: 'Rejected',
    author: 'Demo profile K',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 5.5,
    summary:
      'Underestimated the aptitude cutoff and ran out of time on the quantitative section.',
    rounds: [
      { name: 'Aptitude Test', detail: 'Quantitative section was longer than expected; I left six questions blank and missed the cutoff.' }
    ],
    questions: ['Time and work problems', 'Number series', 'Reading comprehension'],
    strategy: 'I went in without timed practice and paced badly.',
    advice: 'Do at least three full timed aptitude mocks. Pacing is a skill separate from knowing the concepts.',
    tags: ['Aptitude', 'Timing', 'Lesson learned']
  },
  {
    id: 'exp_12',
    companyId: 'hcltech',
    companyName: 'HCLTech',
    role: 'Graduate Trainee',
    year: 2025,
    roundType: 'Technical',
    verdict: 'Selected',
    author: 'Demo profile L',
    authorNote: 'MCA 2025 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 6.2,
    summary: 'Friendly interview focused on willingness to learn rather than trick questions.',
    rounds: [
      { name: 'Online Assessment', detail: 'Aptitude, logical reasoning and two coding questions (string and array).' },
      { name: 'Technical Interview', detail: 'OOP concepts, one SQL query, and a discussion about my internship.' },
      { name: 'HR Round', detail: 'Shift flexibility and joining date.' }
    ],
    questions: [
      'Explain the four pillars of OOP with examples.',
      'What is the difference between WHERE and HAVING?',
      'What did you learn in your internship?',
      'Are you open to night shifts?'
    ],
    strategy: 'I kept answers short and gave one concrete example per concept.',
    advice: 'A calm, clear explanation of basics beats a shaky explanation of advanced topics.',
    tags: ['OOP', 'Internship', 'Friendly interview']
  },
  {
    id: 'exp_13',
    companyId: 'ltimindtree',
    companyName: 'LTIMindtree',
    role: 'Graduate Engineer Trainee',
    year: 2024,
    roundType: 'Technical',
    verdict: 'Selected',
    author: 'Demo profile M',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 7.2,
    summary: 'One coding question, then a project discussion that took most of the interview.',
    rounds: [
      { name: 'Online Test', detail: 'Aptitude, logical, verbal and one coding question on string manipulation.' },
      { name: 'Technical Interview', detail: 'Project deep dive, DBMS normalisation and a simple Java question.' },
      { name: 'HR Round', detail: 'Bond details and relocation.' }
    ],
    questions: [
      'What problem does your project solve?',
      'Why did you choose this database?',
      'Explain 1NF to 3NF with your project schema.',
      'Are you comfortable signing the service agreement?'
    ],
    strategy: 'I prepared a five-minute project pitch and it carried the entire technical round.',
    advice: 'Know why you made each technical decision in your project, not just what you built.',
    tags: ['Project pitch', 'Normalisation', 'Bond']
  },
  {
    id: 'exp_14',
    companyId: 'deloitte',
    companyName: 'Deloitte',
    role: 'Cloud & DevOps Analyst',
    year: 2024,
    roundType: 'Technical',
    verdict: 'Rejected',
    author: 'Demo profile N',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 12.0,
    summary: 'Cleared coding but the case round exposed weak business reasoning.',
    rounds: [
      { name: 'Online Assessment', detail: 'Cleared comfortably with two fully solved coding questions.' },
      { name: 'Case + Technical', detail: 'Struggled to structure a cost-optimisation case; technical answers afterwards were fine.' },
      { name: 'Partner Interview', detail: 'Did not reach this round.' }
    ],
    questions: [
      'How would you reduce cloud spend by 20%?',
      'What is the difference between horizontal and vertical scaling?',
      'Explain a CI/CD pipeline you have built.'
    ],
    strategy: 'I prepared only technically and had no framework for business questions.',
    advice: 'If a role mentions consulting, prepare one framework for structuring ambiguous problems.',
    tags: ['Case interview', 'Cloud', 'Lesson learned']
  },
  {
    id: 'exp_15',
    companyId: 'infosys',
    companyName: 'Infosys',
    role: 'Systems Engineer',
    year: 2024,
    roundType: 'HR',
    verdict: 'Selected',
    author: 'Demo profile O',
    authorNote: 'MCA 2024 batch • anonymised sample',
    consent: 'Sample profile published for demo purposes with fictional consent.',
    ctc: 6.5,
    summary: 'Smooth process; the residential training discussion was the main topic in HR.',
    rounds: [
      { name: 'Online Test', detail: 'Three coding questions plus aptitude; solved two completely.' },
      { name: 'Technical Interview', detail: 'DSA on a shared editor, then DBMS and OS basics.' },
      { name: 'HR Interview', detail: 'Residential training, relocation and career goals.' }
    ],
    questions: [
      'Reverse a linked list iteratively.',
      'What is a foreign key constraint?',
      'Explain virtual memory in simple terms.',
      'How do you feel about six months of residential training?'
    ],
    strategy: 'I practised coding on a plain text editor to get used to the shared-editor format.',
    advice: 'Practise in an environment without autocomplete. The test environment will feel bare.',
    tags: ['Linked list', 'Residential training', 'HR']
  }
]

export const experienceYears = [...new Set(experiences.map((e) => e.year))].sort((a, b) => b - a)
export const roundTypes = ['OA', 'Coding', 'Technical', 'Managerial', 'HR']
export const verdicts = ['Selected', 'Rejected', 'Pending']
