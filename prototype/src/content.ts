// The proposed copy. All three designs read from here, so choosing a design never changes the words.

export const person = {
  name: 'Kalvin Johnston',
  role: 'Full-stack software engineer',
  place: 'Sydney',
  headline: 'I build payment systems, healthcare platforms and the odd TV app.',
  intro:
    'I’m a full-stack software engineer in Sydney, working mostly in .NET, SQL and TypeScript. By day I build for a global broker. In my own time I maintain an open-source app for PlayStation 5.',
  origin:
    'I started in 2014, making maps for Grand Theft Auto: San Andreas, and fell into programming from there. When I’m not at a computer I’m usually swimming, in the gym or out with friends.',
  email: 'kalvin4467@hotmail.co.uk',
}

export const links = [
  { label: 'GitHub', href: 'https://github.com/ThatGuyKalvin' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kalvin-johnston/' },
]

export type Work = {
  id: string
  title: string
  kind: string
  year: string
  summary: string
  detail?: string
  facts?: { value: string; label: string }[]
  tech: string[]
  link?: { label: string; href: string }
}

export const work: Work[] = [
  {
    id: 'prosperotv',
    title: 'ProsperoTV',
    kind: 'Open source',
    year: '2026',
    summary:
      'A native TV player for PlayStation 5 homebrew. I maintain it with a small group of contributors.',
    detail:
      'A provider can list 250,000 channels. The app reads that list as it downloads and keeps about 300 bytes for each channel, so it never holds the whole file in memory.',
    facts: [
      { value: '37,000+', label: 'release downloads' },
      { value: '20', label: 'releases' },
      { value: '4K HDR', label: 'hardware playback' },
    ],
    tech: ['C++20', 'SQLite', 'OpenGL'],
    link: { label: 'ProsperoTV on GitHub', href: 'https://github.com/ThatGuyKalvin/ProsperoTV' },
  },
  {
    id: 'goldibox',
    title: 'Goldibox',
    kind: 'Personal project',
    year: '2026',
    summary:
      'An advert-free player for your own TV playlists on iPhone, iPad and Mac, with a programme guide, picture in picture and AirPlay.',
    tech: ['iOS', 'macOS'],
    link: { label: 'Goldibox website', href: 'https://goldibox.kalvin.dev/' },
  },
  {
    id: 'payments',
    title: 'Deposits and withdrawals',
    kind: 'IC Markets',
    year: '2023',
    summary:
      'Payment systems that move clients’ money in and out of a trading platform, in ordinary currencies and in crypto.',
    tech: ['.NET', 'T-SQL', 'JavaScript', 'AWS'],
  },
  {
    id: 'swiftid',
    title: 'SwiftID',
    kind: 'IC Markets',
    year: '2023',
    summary:
      'An API that connects the platform to an identity-checking service, so new clients can pass “know your customer” rules.',
    tech: ['.NET 6', 'T-SQL'],
  },
  {
    id: 'document-exchange',
    title: 'Document Exchange',
    kind: 'NantHealth',
    year: '2019',
    summary:
      'A web app where US clinical and insurance staff view, create, edit and send each other documents.',
    tech: ['.NET', 'Vue', 'T-SQL'],
  },
]

export type Role = {
  id: string
  title: string
  org: string
  city: 'Sydney' | 'Belfast'
  dates: string
  from: number
  to: number // 2028 = still running, past the "now" line
  row: 'Work' | 'Study' | 'Projects'
  summary: string
  points: string[]
  tech: string[]
}

export const roles: Role[] = [
  {
    id: 'icmarkets',
    title: 'Software Engineer',
    org: 'IC Markets',
    city: 'Sydney',
    dates: 'Feb 2023 to now',
    from: 2023.08,
    to: 2028,
    row: 'Work',
    summary: 'New features for the web apps that clients and staff of a global broker use every day.',
    points: [
      'Built deposit and withdrawal systems for ordinary currencies and crypto.',
      'Integrated the Australian Securities Exchange (ASX) and an identity-checking service.',
      'Moved microservices from .NET Framework 4.5 to .NET 6.',
    ],
    tech: ['.NET', 'T-SQL', 'JavaScript', 'AWS', 'Octopus', 'Bamboo'],
  },
  {
    id: 'nanthealth',
    title: 'Graduate, then Software Engineer',
    org: 'NantHealth',
    city: 'Belfast',
    dates: 'Jul 2021 to Jan 2023',
    from: 2021.5,
    to: 2023.05,
    row: 'Work',
    summary: 'A new set of cloud-native web apps for US healthcare. Promoted in September 2022.',
    points: [
      'Built an API and front end that healthcare partners use to retrieve patient data.',
      'Wrote reusable Terraform modules and full delivery pipelines as the team moved to Azure.',
      'Built event logging to the FHIR healthcare standard, and guided the team’s intern.',
    ],
    tech: ['.NET 6', 'Vue 3', 'TypeScript', 'Azure', 'Terraform'],
  },
  {
    id: 'nanthealth-placement',
    title: 'Associate Software Engineer',
    org: 'NantHealth',
    city: 'Belfast',
    dates: 'Jun 2019 to Jun 2020',
    from: 2019.42,
    to: 2020.5,
    row: 'Work',
    summary: 'My year in industry, working on an established healthcare platform.',
    points: [
      'Added features to Document Exchange, used by clinical and insurance staff.',
      'Built scheduled email alerts for documents waiting on someone.',
      'Helped move services to Kubernetes with Helm.',
    ],
    tech: ['.NET Core', 'Vue', 'Kubernetes', 'Helm'],
  },
  {
    id: 'sarp',
    title: 'Volunteer developer',
    org: 'San Andreas Roleplay',
    city: 'Belfast',
    dates: 'Jun 2014 to Jun 2017',
    from: 2014.42,
    to: 2017.5,
    row: 'Projects',
    summary: 'Where I started: a multiplayer game mode with up to 500 people playing at once.',
    points: [
      'Moved player data from text files to MySQL.',
      'Built houses, cars, police factions and anticheat with ideas from the players.',
    ],
    tech: ['PAWN', 'MySQL'],
  },
]

export const education = [
  {
    id: 'queens',
    title: 'BEng Software Engineering, 2:1',
    org: 'Queen’s University Belfast',
    dates: '2017 to 2021',
    from: 2017.7,
    to: 2021.5,
  },
  {
    id: 'met',
    title: 'Extended Diploma in IT, D*D*D',
    org: 'Belfast Metropolitan College',
    dates: '2015 to 2017',
    from: 2015.7,
    to: 2017.5,
  },
]

export const skills = [
  { group: 'Back end', items: ['.NET and C#', 'T-SQL', 'Entity Framework', 'ActiveMQ and SQS'] },
  { group: 'Front end', items: ['TypeScript', 'Vue', 'JavaScript', 'HTML and CSS'] },
  { group: 'Cloud and delivery', items: ['Azure', 'AWS', 'Terraform', 'Kubernetes and Helm'] },
  { group: 'Testing', items: ['NUnit', 'Selenium', 'Robot Framework'] },
]
