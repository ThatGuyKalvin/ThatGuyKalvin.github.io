// Every word on the site, in one place.
// Keep every claim traceable to the résumé or a merged pull request.

export const person = {
  name: 'Kalvin Johnston',
  role: 'Engineering Manager, Blueberry Markets',
  place: 'Sydney',
  headline: 'Engineering manager for onboarding, identity and CMS at Blueberry Markets.',
  intro:
    'I lead three engineers at a Sydney CFD broker. We are responsible for client acquisition and the top of the funnel. I became engineering manager in July 2026 and still write code. Before that I integrated payment providers at IC Markets, and built .NET services and Azure infrastructure for healthcare at NantHealth.',
  about:
    'I started programming in 2014, on a GTA: San Andreas multiplayer server. Outside work I swim and go to the gym.',
  email: 'kalvin4467@hotmail.co.uk',
}

export const links = [
  { label: 'GitHub', href: 'https://github.com/ThatGuyKalvin' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kalvin-johnston/' },
]

export type Role = {
  id: string
  org: string
  about: string
  city: 'Sydney' | 'Belfast'
  titles: { title: string; dates: string }[]
  from: number
  to: number | null // null = current
  row: 'Work' | 'Projects'
  points: string[]
  tech: string[]
}

export const roles: Role[] = [
  {
    id: 'blueberry',
    org: 'Blueberry Markets',
    about: 'CFD broker',
    city: 'Sydney',
    titles: [
      { title: 'Engineering Manager', dates: 'Jul 2026 to now' },
      { title: 'Software Engineer', dates: 'May 2025 to Jul 2026' },
    ],
    from: 2025.33,
    to: null,
    row: 'Work',
    points: [
      'Lead three engineers as a player-coach, writing code in our own services and elsewhere on the platform.',
      'Responsible for client acquisition and the top of the funnel, and own the onboarding, identity and CMS services.',
      'Lead the Amplitude integration with the product owner and designer, tracking the funnel down to first deposit.',
      'Worked on an agentic AI tool that automates white-label setup, including DNS. It connects to cloud providers, domain registrars and identity verification services.',
      'Own the company design system, based on Untitled UI.',
    ],
    tech: ['C#', '.NET', 'React', 'TypeScript', 'PostgreSQL', 'Amplitude', 'Untitled UI'],
  },
  {
    id: 'icmarkets',
    org: 'IC Markets',
    about: 'CFD broker',
    city: 'Sydney',
    titles: [{ title: 'Full-stack Software Engineer', dates: 'Feb 2023 to 2025' }],
    from: 2023.08,
    to: 2025.33,
    row: 'Work',
    points: [
      'Integrated three payment providers over REST for crypto and credit card deposits and withdrawals.',
      'Built payment processing forms and questionnaires.',
      'Debugged and maintained a legacy codebase, with unit tests in NUnit.',
      'Worked with the cloud team to take the infrastructure apart and rebuild it from the ground up for a new entity.',
    ],
    tech: ['C#', '.NET', 'SQL Server', 'JavaScript', 'AWS', 'NUnit'],
  },
  {
    id: 'nanthealth',
    org: 'NantHealth',
    about: 'US healthcare software',
    city: 'Belfast',
    titles: [
      { title: 'Software Engineer', dates: 'Sep 2022 to Jan 2023' },
      { title: 'Graduate Software Engineer', dates: 'Jul 2021 to Sep 2022' },
    ],
    from: 2021.5,
    to: 2023.05,
    row: 'Work',
    points: [
      'Wrote a server-side FHIR logging library with Event Hub integration, shipped in the internal .NET SDK.',
      'Built a .NET application that moves Okta identity logs into persistent storage.',
      'Built the header, footer and menu of a microfrontend portal with Vite and Webpack 5.',
      'Wrote reusable Terraform modules for App Service, Function App, Event Hub, Key Vault and more.',
      'Built the Azure DevOps templates for infrastructure, build, test and deploy during the move to Azure.',
      'Wrote functional tests with Cucumber in TypeScript, and WireMock.',
    ],
    tech: ['C#', '.NET', 'TypeScript', 'Vite', 'Azure', 'Terraform'],
  },
  {
    id: 'nanthealth-placement',
    org: 'NantHealth',
    about: 'US healthcare software',
    city: 'Belfast',
    titles: [{ title: 'Associate Software Engineer', dates: 'Jun 2019 to Jun 2020' }],
    from: 2019.42,
    to: 2020.5,
    row: 'Work',
    points: [
      'Built a .NET app that sends scheduled emails, deployed to Kubernetes as a cronjob.',
      'Built the Vue 2 widget where users control their alert preferences.',
      'Brought sealed-secrets to the applications on Kubernetes.',
      'Wrote unit tests with NUnit and functional tests with Robot Framework in Python.',
    ],
    tech: ['C#', '.NET', 'Vue 2', 'Kubernetes', 'NUnit', 'Robot Framework'],
  },
  {
    id: 'sarp',
    org: 'San Andreas Roleplay',
    about: 'Multiplayer game server',
    city: 'Belfast',
    titles: [{ title: 'Developer', dates: 'Jun 2014 to Jun 2017' }],
    from: 2014.42,
    to: 2017.5,
    row: 'Projects',
    points: [
      'Developed a roleplay game mode with 500 concurrent players.',
      'Moved player data from text files to a normalised MySQL database.',
      'Built mini-game events such as capture the flag, and took feature requests from players and admins.',
    ],
    tech: ['PAWN', 'MySQL'],
  },
]

export type Change = { title: string; text: string; before?: string; after?: string; pr: number }

export const prosperotv = {
  title: 'ProsperoTV',
  year: '2026',
  summary:
    'An open-source IPTV player for PS5 homebrew, written in C++20 with SQLite, OpenGL and FFmpeg. It ships with no channels; users add their own.',
  ownership:
    'I own the repository and cut the releases, and other people contribute code too. The changes below are my own pull requests, with timings taken on a PS5.',
  facts: [
    { value: '37,000+', label: 'release downloads' },
    { value: '20', label: 'releases' },
    { value: '93', label: 'GitHub stars' },
  ],
  link: { label: 'ProsperoTV on GitHub', href: 'https://github.com/ThatGuyKalvin/ProsperoTV' },
  changes: [
    {
      title: 'Saving a large library',
      before: 'Up to 105.6 s',
      after: '6.5 s',
      text: 'Saving about 200,000 films blocked the interface until it finished. The save is now one transaction, written beside the old file, and the interface no longer waits for it.',
      pr: 126,
    },
    {
      title: 'Seeking',
      before: 'About 8.6 s',
      after: '1.45 to 3.0 s',
      text: 'Every seek tore down the decoder, presenter and network, then opened the file again. Seeks now move within the open video. Measured over nine seeks.',
      pr: 66,
    },
    {
      title: 'Time to first picture',
      before: '780 ms',
      after: 'About 400 ms',
      text: 'The first frame was decoded in about 60 ms, then waited for the loading screen to finish. I added timing logs to find the wait, then cut it.',
      pr: 62,
    },
    {
      title: 'HDR colour',
      text: 'HDR10 and HLG video played with red and blue swapped. The shader packed red into the low bits of the scanout word, where the display expects blue.',
      pr: 77,
    },
    {
      title: 'Server failover',
      text: 'An account can hold up to 16 server addresses and switches when one stops answering. The database migration keeps favourites, history and locks.',
      pr: 114,
    },
  ] as Change[],
}

export const prUrl = (n: number) => `https://github.com/ThatGuyKalvin/ProsperoTV/pull/${n}`

export const goldibox = {
  title: 'Goldibox',
  year: '2026',
  summary:
    'An IPTV player for iPhone, iPad and Mac. It plays M3U playlists and Xtream accounts, with a programme guide, picture in picture and AirPlay.',
  link: { label: 'Goldibox website', href: 'https://goldibox.kalvin.dev/' },
}

export const education = [
  { id: 'queens', title: 'BEng Software Engineering', org: 'Queen’s University Belfast', short: 'Queen’s University Belfast', dates: 'Sep 2017 to Jul 2021', from: 2017.7, to: 2021.5 },
  { id: 'met', title: 'Extended Diploma in IT', org: 'Belfast Metropolitan College', short: 'Belfast Met', dates: 'Sep 2015 to Sep 2017', from: 2015.7, to: 2017.65 },
]

export const skills = [
  { group: 'Back end', items: ['C# and .NET', 'Entity Framework', 'SQL Server and PostgreSQL', 'Node.js'] },
  { group: 'Front end', items: ['TypeScript', 'JavaScript', 'React', 'Vue', 'Vite and Webpack'] },
  { group: 'Cloud and delivery', items: ['Azure', 'AWS', 'Cloudflare', 'Terraform', 'Kubernetes', 'Octopus and Bamboo'] },
  { group: 'Testing', items: ['NUnit', 'Cucumber', 'WireMock', 'Selenium', 'Robot Framework'] },
  { group: 'Native', items: ['C++20', 'SQLite', 'FFmpeg', 'OpenGL'] },
]
