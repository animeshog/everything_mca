/**
 * FICTIONAL DEMO DATA — all company placement information here is illustrative
 * sample content created for this prototype. It does not represent real hiring
 * criteria, compensation, eligibility or outcomes of any company or college.
 */

const stage = (name, type, detail, duration) => ({ id: `${type}_${name}`.replace(/\s+/g, '_'), name, type, detail, duration })

export const companies = [
  {
    id: 'tcs',
    name: 'TCS',
    legalName: 'Tata Consultancy Services (demo entry)',
    industry: 'IT Services & Consulting',
    color: 'bg-blue-600',
    size: '200,000+ employees',
    website: 'https://example.com/tcs-demo',
    careersUrl: 'https://example.com/tcs-demo/careers',
    lastVisited: 2025,
    locations: ['Mumbai', 'Pune', 'Bengaluru', 'Chennai', 'Hyderabad'],
    ctc: 7.0,
    ctcRange: '₹4.0 – 11.5 LPA',
    openRoles: 3,
    roles: [
      { id: 'tcs-r1', title: 'System Engineer', ctc: 7.0, location: 'Pune', jobType: 'Full-time', openings: 40, description: 'Application development and maintenance across banking and retail accounts. Training academy onboarding of 8–10 weeks before project allocation.' },
      { id: 'tcs-r2', title: 'Digital Developer', ctc: 9.5, location: 'Bengaluru', jobType: 'Full-time', openings: 12, description: 'Full-stack delivery on customer-facing platforms using Java, Spring Boot and React.' },
      { id: 'tcs-r3', title: 'QA Automation Engineer', ctc: 6.4, location: 'Chennai', jobType: 'Full-time', openings: 8, description: 'Build Selenium and API automation suites within a large delivery programme.' }
    ],
    bio:
      'A large global IT services organisation with delivery centres across India. MCA graduates typically enter through campus hiring into technology analyst or system engineer tracks, followed by a structured training programme. (Demo description.)',
    eligibility: {
      degree: 'MCA (regular, full-time)',
      academicCutoff: '60% aggregate in graduation and 60% in 10th/12th',
      backlogs: 'No active backlogs; maximum 1 historical backlog cleared at time of application',
      gap: 'Maximum 1 year education gap, documented',
      conditions: ['Willingness to relocate to any delivery location', 'Service agreement of 12–18 months applies', 'Candidate must be an Indian citizen or hold valid work authorisation']
    },
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'DSA', level: 'Core' },
      { name: 'Spring Boot', level: 'Plus' },
      { name: 'React', level: 'Plus' },
      { name: 'Cloud Basics', level: 'Plus' }
    ],
    stages: [
      stage('Online Assessment', 'oa', 'Aptitude + verbal + logical + 2 coding questions (easy/medium). 90 minutes, no negative marking.', '90 min'),
      stage('Technical Interview', 'tech', 'Core Java, SQL joins, one live coding question and a project deep-dive.', '45 min'),
      stage('Managerial Round', 'managerial', 'Scenario-based questions about delivery pressure, client communication and relocation.', '30 min'),
      stage('HR Round', 'hr', 'Documents, service agreement explanation, joining timeline and location flexibility.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Quantitative: percentages, time-speed-distance, profit-loss', 'Logical: series, blood relations, seating arrangement', 'Verbal: reading comprehension and sentence correction'],
      coding: ['Arrays: two-sum, kadane, rotate', 'Strings: palindrome, anagram grouping', 'Basic SQL: joins, group by, second highest salary', 'Practice verbalising brute-force → optimised'],
      technical: ['OOP pillars with real examples', 'Collections: HashMap internals and ArrayList vs LinkedList', 'DBMS: normalisation up to 3NF, ACID, indexes', 'One project: architecture, your contribution, a hard bug']
    },
    alumniCount: 3,
    hiringDifficulty: 'Moderate',
    tags: ['Mass recruiter', 'Training academy', 'Service agreement']
  },
  {
    id: 'infosys',
    name: 'Infosys',
    legalName: 'Infosys Limited (demo entry)',
    industry: 'IT Services & Consulting',
    color: 'bg-emerald-600',
    size: '300,000+ employees',
    website: 'https://example.com/infosys-demo',
    careersUrl: 'https://example.com/infosys-demo/careers',
    lastVisited: 2025,
    locations: ['Bengaluru', 'Pune', 'Hyderabad', 'Mysuru'],
    ctc: 6.5,
    ctcRange: '₹3.6 – 9.5 LPA',
    openRoles: 2,
    roles: [
      { id: 'inf-r1', title: 'Systems Engineer', ctc: 6.5, location: 'Mysuru', jobType: 'Full-time', openings: 55, description: 'Entry-level engineering role with a residential training programme at the Mysuru campus.' },
      { id: 'inf-r2', title: 'Specialist Programmer', ctc: 9.5, location: 'Bengaluru', jobType: 'Full-time', openings: 10, description: 'Product engineering on internal platforms; strong DSA and system design expectations.' }
    ],
    bio:
      'A global consulting and technology services firm with large-scale campus hiring. The Specialist Programmer track pays above the standard band and screens harder on problem solving. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech (full-time)',
      academicCutoff: '65% aggregate, no standing arrears',
      backlogs: 'Zero active backlogs required',
      gap: 'Maximum 1 year, with documentary evidence',
      conditions: ['Open to relocation across development centres', '18-month training bond for the standard track', 'Must clear the internal certification within probation']
    },
    skills: [
      { name: 'DSA', level: 'Core' },
      { name: 'Java', level: 'Core' },
      { name: 'Python', level: 'Core' },
      { name: 'DBMS', level: 'Core' },
      { name: 'System Design', level: 'Plus' }
    ],
    stages: [
      stage('Online Test', 'oa', '3 coding questions of increasing difficulty plus 20 aptitude questions.', '120 min'),
      stage('Technical Interview', 'tech', 'DSA on a shared editor, DBMS, OS fundamentals and project discussion.', '50 min'),
      stage('HR Interview', 'hr', 'Relocation, bond, career goals and communication assessment.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Data interpretation sets', 'Puzzles and pattern completion', 'Verbal: para jumbles'],
      coding: ['Trees: traversal, height, LCA', 'HashMap counting patterns', 'Greedy: interval scheduling'],
      technical: ['OOP and SOLID basics', 'Normalisation and indexing', 'Process vs thread, deadlock conditions']
    },
    alumniCount: 3,
    hiringDifficulty: 'Moderate',
    tags: ['Campus favourite', 'Residential training', 'Bond']
  },
  {
    id: 'accenture',
    name: 'Accenture',
    legalName: 'Accenture Solutions (demo entry)',
    industry: 'Consulting & Technology',
    color: 'bg-violet-600',
    size: '700,000+ employees',
    website: 'https://example.com/accenture-demo',
    careersUrl: 'https://example.com/accenture-demo/careers',
    lastVisited: 2025,
    locations: ['Bengaluru', 'Mumbai', 'Hyderabad', 'Pune'],
    ctc: 8.0,
    ctcRange: '₹4.6 – 13.0 LPA',
    openRoles: 3,
    roles: [
      { id: 'acc-r1', title: 'Associate Software Engineer', ctc: 8.0, location: 'Bengaluru', jobType: 'Full-time', openings: 30, description: 'Application development with a strong emphasis on client communication and agile delivery.' },
      { id: 'acc-r2', title: 'Cloud Engineer', ctc: 11.0, location: 'Hyderabad', jobType: 'Full-time', openings: 8, description: 'Infrastructure automation, CI/CD pipelines and cloud migration projects.' },
      { id: 'acc-r3', title: 'Data Analyst', ctc: 9.0, location: 'Pune', jobType: 'Full-time', openings: 6, description: 'SQL-heavy analytics and dashboarding for a retail client.' }
    ],
    bio:
      'A consulting-led technology firm where engineers work closely with client stakeholders. Communication and structured problem solving are weighted as heavily as coding. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech / any engineering discipline',
      academicCutoff: '60% aggregate with no active backlog',
      backlogs: 'All backlogs must be cleared before the interview round',
      gap: 'Maximum 1 year',
      conditions: ['Flexible shift timings may apply', 'Client project allocation may involve travel', 'Background verification of documents is mandatory']
    },
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'Cloud Basics', level: 'Core' },
      { name: 'React', level: 'Plus' },
      { name: 'Communication', level: 'Core' }
    ],
    stages: [
      stage('Cognitive & Technical Assessment', 'oa', 'Aptitude, logical reasoning, verbal and 2 coding questions.', '90 min'),
      stage('Coding Round', 'coding', 'Two problems with visible test cases; partial credit available.', '60 min'),
      stage('Technical Interview', 'tech', 'Resume projects, one DSA problem and language fundamentals.', '45 min'),
      stage('HR & Communication', 'hr', 'Behavioural questions, client-readiness and career fit.', '25 min')
    ],
    prepGuide: {
      aptitude: ['Speed maths strategies', 'Logical deduction grids', 'Business communication scenarios'],
      coding: ['Array and string manipulation', 'Sorting with custom comparators', 'Basic recursion'],
      technical: ['Cloud fundamentals: IaaS/PaaS/SaaS', 'SQL aggregation patterns', 'STAR method for behavioural answers']
    },
    alumniCount: 2,
    hiringDifficulty: 'Moderate',
    tags: ['Consulting', 'Client-facing', 'Communication-heavy']
  },
  {
    id: 'wipro',
    name: 'Wipro',
    legalName: 'Wipro Limited (demo entry)',
    industry: 'IT Services',
    color: 'bg-rose-600',
    size: '230,000+ employees',
    website: 'https://example.com/wipro-demo',
    careersUrl: 'https://example.com/wipro-demo/careers',
    lastVisited: 2024,
    locations: ['Bengaluru', 'Kochi', 'Pune', 'Noida'],
    ctc: 6.0,
    ctcRange: '₹3.5 – 9.0 LPA',
    openRoles: 2,
    roles: [
      { id: 'wip-r1', title: 'Project Engineer', ctc: 6.0, location: 'Kochi', jobType: 'Full-time', openings: 45, description: 'Core development and support role with an internal certification requirement.' },
      { id: 'wip-r2', title: 'DevOps Associate', ctc: 8.5, location: 'Bengaluru', jobType: 'Full-time', openings: 7, description: 'Build pipelines, containerise services and support release automation.' }
    ],
    bio:
      'An IT services company with a broad campus hiring programme and an internal Elite National Talent Hunt style assessment. (Demo description.)',
    eligibility: {
      degree: 'MCA (full-time)',
      academicCutoff: '60% in graduation; 10th and 12th above 55%',
      backlogs: 'No active backlog at the time of the test',
      gap: 'Maximum 1 year',
      conditions: ['Service agreement of 15 months', 'Willingness to work in any shift', 'Internal certification within 6 months']
    },
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'Python', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'Linux', level: 'Plus' },
      { name: 'Docker', level: 'Plus' }
    ],
    stages: [
      stage('Online Assessment', 'oa', 'Aptitude, verbal, one coding question and an essay-writing section.', '110 min'),
      stage('Technical Interview', 'tech', 'Programming fundamentals, DBMS, networking basics and projects.', '40 min'),
      stage('HR Round', 'hr', 'Bond terms, relocation and long-term goals.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Number series and coding-decoding', 'Reading comprehension speed drills', 'Essay structure for the writing section'],
      coding: ['String processing', 'Basic sorting and searching', 'Number theory: primes, GCD'],
      technical: ['Networking: OSI layers, TCP vs UDP', 'DBMS joins and constraints', 'Linux command basics']
    },
    alumniCount: 2,
    hiringDifficulty: 'Moderate',
    tags: ['Essay round', 'Certification', 'Service agreement']
  },
  {
    id: 'capgemini',
    name: 'Capgemini',
    legalName: 'Capgemini Technology Services (demo entry)',
    industry: 'Technology Consulting',
    color: 'bg-cyan-600',
    size: '350,000+ employees',
    website: 'https://example.com/capgemini-demo',
    careersUrl: 'https://example.com/capgemini-demo/careers',
    lastVisited: 2025,
    locations: ['Mumbai', 'Pune', 'Bengaluru', 'Gurugram'],
    ctc: 7.5,
    ctcRange: '₹4.0 – 11.0 LPA',
    openRoles: 2,
    roles: [
      { id: 'cap-r1', title: 'Software Analyst', ctc: 7.5, location: 'Pune', jobType: 'Full-time', openings: 25, description: 'Full-stack development within an agile squad serving a European client.' },
      { id: 'cap-r2', title: 'Data Engineer', ctc: 10.5, location: 'Bengaluru', jobType: 'Full-time', openings: 5, description: 'Build ETL pipelines and warehouse models with SQL and Python.' }
    ],
    bio:
      'A technology and consulting group with strong European client exposure. The campus process includes a pseudo-code and game-based aptitude section. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech',
      academicCutoff: '60% aggregate, no active arrears',
      backlogs: 'No active backlog; history of cleared backlogs is acceptable',
      gap: 'Maximum 1 year',
      conditions: ['Open to relocation', 'Client-mandated shift flexibility', 'Document verification before onboarding']
    },
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'Python', level: 'Plus' },
      { name: 'React', level: 'Plus' },
      { name: 'DSA', level: 'Core' }
    ],
    stages: [
      stage('Aptitude + Pseudo-code', 'oa', 'Game-based aptitude, pseudo-code tracing and 2 coding tasks.', '100 min'),
      stage('Technical Interview', 'tech', 'Code walkthrough, SQL query writing and OOP questions.', '45 min'),
      stage('HR Interview', 'hr', 'Behavioural and relocation discussion.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Pseudo-code tracing practice', 'Logical puzzles with constraints', 'Verbal: grammar and vocabulary'],
      coding: ['Loops and pattern problems', 'Arrays and searching', 'SQL: window function basics'],
      technical: ['OOP: inheritance vs composition', 'Agile ceremonies', 'REST API basics']
    },
    alumniCount: 2,
    hiringDifficulty: 'Moderate',
    tags: ['Pseudo-code round', 'European clients', 'Agile']
  },
  {
    id: 'deloitte',
    name: 'Deloitte',
    legalName: 'Deloitte India (demo entry)',
    industry: 'Consulting & Advisory',
    color: 'bg-emerald-700',
    size: '450,000+ employees',
    website: 'https://example.com/deloitte-demo',
    careersUrl: 'https://example.com/deloitte-demo/careers',
    lastVisited: 2025,
    locations: ['Hyderabad', 'Bengaluru', 'Mumbai', 'Gurugram'],
    ctc: 9.5,
    ctcRange: '₹6.0 – 16.0 LPA',
    openRoles: 2,
    roles: [
      { id: 'del-r1', title: 'Analyst — Technology', ctc: 9.5, location: 'Hyderabad', jobType: 'Full-time', openings: 15, description: 'Technology consulting across financial services clients; strong communication expectations.' },
      { id: 'del-r2', title: 'Cloud & DevOps Analyst', ctc: 12.0, location: 'Bengaluru', jobType: 'Full-time', openings: 6, description: 'Automation and platform engineering for internal product teams.' }
    ],
    bio:
      'A professional services network with technology consulting practices. Interviews lean on case-style reasoning and business context alongside technical depth. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech / B.Sc. CS',
      academicCutoff: '60% aggregate consistently; no active backlog',
      backlogs: 'Zero active backlogs',
      gap: 'Maximum 1 year with documentation',
      conditions: ['Client-site deployment possible', 'Professional certification sponsorship with a retention clause', 'Background and reference checks']
    },
    skills: [
      { name: 'SQL', level: 'Core' },
      { name: 'Python', level: 'Core' },
      { name: 'Cloud Basics', level: 'Core' },
      { name: 'Communication', level: 'Core' },
      { name: 'System Design', level: 'Plus' }
    ],
    stages: [
      stage('Online Assessment', 'oa', 'Quantitative, logical, verbal and 2 coding questions in a business context.', '90 min'),
      stage('Case + Technical', 'tech', 'A short business case discussion followed by SQL and Python questions.', '60 min'),
      stage('Partner Interview', 'managerial', 'Stakeholder management, ambiguity handling and motivation for consulting.', '30 min'),
      stage('HR Round', 'hr', 'Compensation, location and joining formalities.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Business maths and data interpretation', 'Logical reasoning under time pressure', 'Consulting vocabulary'],
      coding: ['SQL: joins, CTEs, window functions', 'Python data structures', 'Pandas basics for analytics rounds'],
      technical: ['Case frameworks: MECE, issue trees', 'Cloud cost and scalability trade-offs', 'Client communication scenarios']
    },
    alumniCount: 2,
    hiringDifficulty: 'Challenging',
    tags: ['Consulting', 'Case interview', 'Higher CTC band']
  },
  {
    id: 'cognizant',
    name: 'Cognizant',
    legalName: 'Cognizant Technology Solutions (demo entry)',
    industry: 'IT Services',
    color: 'bg-blue-700',
    size: '340,000+ employees',
    website: 'https://example.com/cognizant-demo',
    careersUrl: 'https://example.com/cognizant-demo/careers',
    lastVisited: 2024,
    locations: ['Chennai', 'Coimbatore', 'Hyderabad', 'Pune'],
    ctc: 6.8,
    ctcRange: '₹4.0 – 10.0 LPA',
    openRoles: 2,
    roles: [
      { id: 'cog-r1', title: 'Programmer Analyst', ctc: 6.8, location: 'Chennai', jobType: 'Full-time', openings: 35, description: 'Application support and enhancement for healthcare and insurance clients.' },
      { id: 'cog-r2', title: 'GenC Next Engineer', ctc: 9.0, location: 'Hyderabad', jobType: 'Full-time', openings: 10, description: 'Advanced track with deeper technical screening and faster project placement.' }
    ],
    bio:
      'An IT services provider with a large campus intake. The advanced GenC track has a tougher coding round and a higher compensation band. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech',
      academicCutoff: '60% aggregate; no standing arrears',
      backlogs: 'No active backlogs',
      gap: 'Maximum 1 year',
      conditions: ['Relocation to any location', 'Service agreement applies', 'Training completion required before allocation']
    },
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'DSA', level: 'Core' },
      { name: 'Python', level: 'Plus' },
      { name: 'MongoDB', level: 'Plus' }
    ],
    stages: [
      stage('Online Assessment', 'oa', 'Aptitude, verbal, logical and 2 coding problems.', '100 min'),
      stage('Technical Interview', 'tech', 'Core language, DBMS, one coding question and project questions.', '45 min'),
      stage('HR Round', 'hr', 'Bond, relocation and shift flexibility.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Percentages and ratios', 'Seating arrangement puzzles', 'Cloze tests'],
      coding: ['Array rotation and frequency counts', 'String reversal variants', 'Stack-based bracket matching'],
      technical: ['Collections framework', 'SQL joins and subqueries', 'SDLC models']
    },
    alumniCount: 2,
    hiringDifficulty: 'Moderate',
    tags: ['GenC track', 'Healthcare clients', 'Service agreement']
  },
  {
    id: 'ibm',
    name: 'IBM',
    legalName: 'IBM India (demo entry)',
    industry: 'Technology & Cloud',
    color: 'bg-indigo-600',
    size: '280,000+ employees',
    website: 'https://example.com/ibm-demo',
    careersUrl: 'https://example.com/ibm-demo/careers',
    lastVisited: 2025,
    locations: ['Bengaluru', 'Pune', 'Hyderabad', 'Kochi'],
    ctc: 9.0,
    ctcRange: '₹5.0 – 14.0 LPA',
    openRoles: 3,
    roles: [
      { id: 'ibm-r1', title: 'Application Developer', ctc: 9.0, location: 'Bengaluru', jobType: 'Full-time', openings: 18, description: 'Product-aligned development with modern JavaScript and cloud services.' },
      { id: 'ibm-r2', title: 'Systems Reliability Engineer', ctc: 12.5, location: 'Pune', jobType: 'Full-time', openings: 5, description: 'Observability, incident response and automation for a managed platform.' },
      { id: 'ibm-r3', title: 'AI/ML Associate', ctc: 13.0, location: 'Hyderabad', jobType: 'Full-time', openings: 4, description: 'Model integration, evaluation harnesses and data pipeline work.' }
    ],
    bio:
      'A technology and cloud company with product as well as services teams. Interviews emphasise fundamentals plus one area of genuine depth. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech',
      academicCutoff: '65% aggregate; no active backlog',
      backlogs: 'Zero active backlogs',
      gap: 'Maximum 1 year',
      conditions: ['Portfolio or GitHub strongly preferred', 'Open to hybrid work policy', 'Document verification mandatory']
    },
    skills: [
      { name: 'Python', level: 'Core' },
      { name: 'DSA', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'React', level: 'Plus' },
      { name: 'Cloud Basics', level: 'Core' },
      { name: 'MongoDB', level: 'Plus' }
    ],
    stages: [
      stage('Cognitive + Coding', 'oa', 'Numerical reasoning, 2 coding tasks and a short written response.', '95 min'),
      stage('Technical Interview', 'tech', 'Deep dive into your strongest stack, DSA and system basics.', '55 min'),
      stage('Technical Interview 2', 'tech', 'Architecture trade-offs, debugging scenarios and testing practices.', '45 min'),
      stage('HR Round', 'hr', 'Career direction and team fit.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Numerical reasoning', 'Pattern recognition', 'Written communication clarity'],
      coding: ['HashMap and two-pointer problems', 'Trees and recursion', 'Complexity explanation'],
      technical: ['REST vs GraphQL', 'Caching and indexing', 'Testing pyramid', 'One deep project story']
    },
    alumniCount: 2,
    hiringDifficulty: 'Challenging',
    tags: ['Product teams', 'Two tech rounds', 'Portfolio matters']
  },
  {
    id: 'ltimindtree',
    name: 'LTIMindtree',
    legalName: 'LTIMindtree Limited (demo entry)',
    industry: 'IT Services',
    color: 'bg-amber-600',
    size: '80,000+ employees',
    website: 'https://example.com/ltimindtree-demo',
    careersUrl: 'https://example.com/ltimindtree-demo/careers',
    lastVisited: 2024,
    locations: ['Pune', 'Bengaluru', 'Mumbai', 'Chennai'],
    ctc: 7.2,
    ctcRange: '₹4.5 – 10.5 LPA',
    openRoles: 2,
    roles: [
      { id: 'lti-r1', title: 'Graduate Engineer Trainee', ctc: 7.2, location: 'Pune', jobType: 'Full-time', openings: 28, description: 'Rotational training across development and support before allocation.' },
      { id: 'lti-r2', title: 'Full-stack Developer', ctc: 10.0, location: 'Bengaluru', jobType: 'Full-time', openings: 6, description: 'Angular/React front end with Node or Java services.' }
    ],
    bio:
      'An IT services firm formed from a merger, with delivery across banking, insurance and manufacturing. (Demo description.)',
    eligibility: {
      degree: 'MCA (full-time)',
      academicCutoff: '60% aggregate',
      backlogs: 'No active backlog',
      gap: 'Maximum 1 year',
      conditions: ['Service agreement of 12 months', 'Relocation flexibility', 'Training assessment must be cleared']
    },
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'React', level: 'Plus' },
      { name: 'DSA', level: 'Core' }
    ],
    stages: [
      stage('Online Test', 'oa', 'Aptitude, logical, verbal and 1–2 coding questions.', '90 min'),
      stage('Technical Interview', 'tech', 'Language fundamentals, SQL and project walkthrough.', '40 min'),
      stage('HR Round', 'hr', 'Bond and relocation discussion.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Time and work', 'Logical sequences', 'Grammar drills'],
      coding: ['Basic array problems', 'Palindrome checks', 'Simple SQL queries'],
      technical: ['OOP concepts', 'Normalisation', 'SDLC and testing basics']
    },
    alumniCount: 2,
    hiringDifficulty: 'Moderate',
    tags: ['Rotational training', 'Merged entity', 'Bond']
  },
  {
    id: 'techmahindra',
    name: 'Tech Mahindra',
    legalName: 'Tech Mahindra Limited (demo entry)',
    industry: 'IT Services & Telecom',
    color: 'bg-rose-700',
    size: '150,000+ employees',
    website: 'https://example.com/techmahindra-demo',
    careersUrl: 'https://example.com/techmahindra-demo/careers',
    lastVisited: 2024,
    locations: ['Pune', 'Noida', 'Hyderabad', 'Chennai'],
    ctc: 5.5,
    ctcRange: '₹3.6 – 8.5 LPA',
    openRoles: 2,
    roles: [
      { id: 'tm-r1', title: 'Software Engineer', ctc: 5.5, location: 'Pune', jobType: 'Full-time', openings: 32, description: 'Telecom-domain application development and maintenance.' },
      { id: 'tm-r2', title: 'Automation Test Engineer', ctc: 7.0, location: 'Noida', jobType: 'Full-time', openings: 9, description: 'API and UI automation with a quality-engineering focus.' }
    ],
    bio:
      'An IT services company with a strong telecom practice. The campus process is aptitude-heavy with a moderate coding section. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech',
      academicCutoff: '60% aggregate; no active backlog',
      backlogs: 'No active arrears',
      gap: 'Maximum 1 year',
      conditions: ['Shift flexibility', 'Service agreement applies', 'Open to any delivery centre']
    },
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'Python', level: 'Plus' },
      { name: 'DSA', level: 'Core' }
    ],
    stages: [
      stage('Aptitude Test', 'oa', 'Quantitative, logical and verbal sections followed by a short coding task.', '85 min'),
      stage('Technical Interview', 'tech', 'Core language, DBMS and networking basics.', '40 min'),
      stage('HR Round', 'hr', 'Relocation and agreement details.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Quantitative shortcuts', 'Series and coding-decoding', 'Reading comprehension'],
      coding: ['Number problems: factorial, Armstrong', 'String manipulation', 'Two-pointer sums'],
      technical: ['Networking layers', 'SQL basics', 'Java OOP pillars']
    },
    alumniCount: 2,
    hiringDifficulty: 'Moderate',
    tags: ['Telecom domain', 'Aptitude-heavy', 'Service agreement']
  },
  {
    id: 'hcltech',
    name: 'HCLTech',
    legalName: 'HCL Technologies (demo entry)',
    industry: 'IT Services',
    color: 'bg-slate-600',
    size: '220,000+ employees',
    website: 'https://example.com/hcltech-demo',
    careersUrl: 'https://example.com/hcltech-demo/careers',
    lastVisited: 2025,
    locations: ['Noida', 'Bengaluru', 'Chennai', 'Pune'],
    ctc: 6.2,
    ctcRange: '₹3.8 – 9.5 LPA',
    openRoles: 2,
    roles: [
      { id: 'hcl-r1', title: 'Graduate Trainee', ctc: 6.2, location: 'Noida', jobType: 'Full-time', openings: 38, description: 'Application engineering with a structured first-year training plan.' },
      { id: 'hcl-r2', title: 'Cloud Support Engineer', ctc: 8.5, location: 'Chennai', jobType: 'Full-time', openings: 7, description: 'L1/L2 cloud operations with certification support.' }
    ],
    bio:
      'An IT services company with a broad campus programme spanning application engineering and infrastructure services. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech',
      academicCutoff: '60% aggregate; no active arrears',
      backlogs: 'No active backlogs',
      gap: 'Maximum 1 year',
      conditions: ['Open to any shift', 'Service agreement applies', 'Relocation required for some accounts']
    },
    skills: [
      { name: 'Java', level: 'Core' },
      { name: 'Python', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'Cloud Basics', level: 'Plus' }
    ],
    stages: [
      stage('Online Assessment', 'oa', 'Aptitude, logical reasoning and 2 coding questions.', '90 min'),
      stage('Technical Interview', 'tech', 'Programming fundamentals, DBMS and projects.', '45 min'),
      stage('HR Round', 'hr', 'Career goals, shifts and location.', '20 min')
    ],
    prepGuide: {
      aptitude: ['Percentages and averages', 'Odd-one-out puzzles', 'Verbal grammar'],
      coding: ['Arrays and strings', 'Basic recursion', 'Sorting algorithms'],
      technical: ['OOP principles', 'ACID properties', 'Cloud service models']
    },
    alumniCount: 2,
    hiringDifficulty: 'Moderate',
    tags: ['Infrastructure track', 'Certifications', 'Service agreement']
  },
  {
    id: 'amazon',
    name: 'Amazon',
    legalName: 'Amazon India (demo entry)',
    industry: 'Product & E-commerce',
    color: 'bg-orange-600',
    size: '1,500,000+ employees',
    website: 'https://example.com/amazon-demo',
    careersUrl: 'https://example.com/amazon-demo/careers',
    lastVisited: 2025,
    locations: ['Bengaluru', 'Hyderabad', 'Pune'],
    ctc: 19.5,
    ctcRange: '₹16.0 – 28.0 LPA',
    openRoles: 2,
    roles: [
      { id: 'amz-r1', title: 'Software Development Engineer I', ctc: 19.5, location: 'Bengaluru', jobType: 'Full-time', openings: 6, description: 'Design and ship services at scale; strong DSA and leadership-principle alignment required.' },
      { id: 'amz-r2', title: 'SDE Intern → FTE', ctc: 24.0, location: 'Hyderabad', jobType: 'Internship', openings: 4, description: 'Six-month internship with conversion based on performance and bar-raiser feedback.' }
    ],
    bio:
      'A product and e-commerce company with a rigorous, bar-raiser-led interview process. Every round evaluates both problem solving and Leadership Principles. (Demo description.)',
    eligibility: {
      degree: 'MCA / B.E. / B.Tech (strong CS fundamentals)',
      academicCutoff: 'No formal cutoff; strong DSA and projects weigh heavily',
      backlogs: 'Should be cleared before joining',
      gap: 'Case-by-case',
      conditions: ['Strong DSA required', 'Leadership Principles alignment assessed in every round', 'Relocation to a hiring location']
    },
    skills: [
      { name: 'DSA', level: 'Core' },
      { name: 'System Design', level: 'Core' },
      { name: 'Java', level: 'Core' },
      { name: 'Python', level: 'Core' },
      { name: 'SQL', level: 'Plus' },
      { name: 'OS', level: 'Core' },
      { name: 'CN', level: 'Core' }
    ],
    stages: [
      stage('Online Assessment', 'oa', 'Two DSA problems plus work-style and logical-reasoning sections.', '120 min'),
      stage('Technical Round 1', 'coding', 'Live coding on arrays/graphs with complexity analysis and edge cases.', '60 min'),
      stage('Technical Round 2', 'tech', 'Data structures, low-level design and one behavioural question.', '60 min'),
      stage('Bar Raiser', 'managerial', 'Deep behavioural interview probing Leadership Principles with STAR stories.', '60 min')
    ],
    prepGuide: {
      aptitude: ['Work-style simulation practice', 'Logical reasoning speed', 'Prioritisation scenarios'],
      coding: ['Graphs: BFS/DFS, topological sort', 'Heaps and sliding window', 'Dynamic programming: knapsack, LIS', 'Mock interviews with think-aloud narration'],
      technical: ['Design a URL shortener / rate limiter', 'CAP theorem basics', 'Leadership Principles: 2 stories each with metrics', 'Debugging and testing mindset']
    },
    alumniCount: 3,
    hiringDifficulty: 'Very challenging',
    tags: ['Product company', 'Bar raiser', 'Top CTC band', 'Leadership Principles']
  }
]

export const companyById = (id) => companies.find((c) => c.id === id)

export const allCompanySkills = [...new Set(companies.flatMap((c) => c.skills.map((s) => s.name)))].sort()

export const allLocations = [...new Set(companies.flatMap((c) => c.locations))].sort()

export const allIndustries = [...new Set(companies.map((c) => c.industry))].sort()
