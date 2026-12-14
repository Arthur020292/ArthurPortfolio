export const baseProjects = [
  {
    slug: 'switchboard',
    name: 'Switchboard',
    category: 'Service Desk Platform',
    status: 'In progress',
    metaTitle: 'Switchboard | Arthur Baduyen',
    metaDescription:
      'Switchboard case study by Arthur Baduyen: leading the design and delivery of an internal service desk platform with a team of AI coding agents, from first commit to production in about ten weeks.',
    cardImage: '/assets/work/cards/switchboard.jpg',
    cardAlt: 'Switchboard ticket board preview',
    cardSummary:
      'Internal service desk for HR, client and technical requests, built by a team of AI agents I directed.',
    overview:
      'Switchboard is Chromedia’s internal service desk. It handles HR requests, client concerns, technical issues, incidents and policy reports for staff and invited client contacts. It is a configurable platform rather than a fixed set of forms: admins build their own request types, forms, pipelines, approvals and priorities without a developer. I led its design and delivery from first commit to production, directing a team of AI coding agents while owning the product decisions, quality sign-off and releases.',
    problem:
      'Ticketing lived in a generic tool the team had bent into shape over time. HR and operations needed to add new request types without a developer, and clients needed a simpler way to raise and follow their own tickets.',
    heroImage: '/assets/work/switchboard/switchboard-board.jpg',
    heroAlt: 'Switchboard ticket board with Open, In Progress, Pending Verification and Resolved columns',
    role: 'Product Owner & Technical Lead',
    duration: 'About 10 weeks to production',
    focus: 'Product decisions, AI engineering team, quality sign-off, releases',
    stats: [
      { value: '~2,600', label: 'commits' },
      { value: '~660', label: 'merge requests' },
      { value: '~530', label: 'tickets' },
      { value: '~7,600', label: 'backend tests' },
      { value: '~530', label: 'end-to-end browser tests' },
      { value: '31', label: 'architecture decision records' },
    ],
    challenge:
      'Take a configurable service desk from first commit to production in about ten weeks, with AI agents doing the implementation, without losing control of scope, quality or security.',
    approach:
      'I ran it the way I would lead a small development team. I designed an operating model with an AI project manager and several AI developers working in parallel, made the product calls and wrote them down, and personally signed off every user-visible change before it shipped.',
    selectedWork: [
      'Turned the stakeholders’ requirements into a build order and settled the key product decisions.',
      'Designed and ran the AI engineering team: one AI project manager and several parallel AI developers.',
      'Reviewed every user-visible change screen by screen and took the system to its production launch.',
    ],
    responsibilities: [
      'Owned the product end to end: turned the stakeholders’ requirements document into a build order and settled scope and design decisions, from the access model and confidential reports to ticket types, paging, escalation and service-level rules.',
      'Designed and ran the AI engineering team and the process it works in.',
      'Acted as the quality gate: previewed and signed off every user-visible change, gave UI and UX feedback screen by screen, and approved mockups before major UI work started.',
      'Managed releases: batched changes, kept the main branch green, and promoted staging to production through CI with full test suites and security checks.',
      'Worked with the infrastructure team on deployment and set the security requirements.',
      'Served as the single point of contact between business stakeholders and the build: answering questions, demoing progress and turning feedback into tickets.',
      'Added AI automation to CI that explains a failed pipeline right on its merge request, and kept AI usage and cost in check.',
    ],
    caseStudySections: [
      {
        title: 'What It Does',
        items: [
          'Client-branded help centers where staff and clients raise and follow their own tickets.',
          'A no-code builder: admins create request types with their own forms, pipelines, approvals and priorities, then publish numbered versions.',
          'A kanban board with filters, saved views and response clocks kept on every card.',
          'Paging and escalation for urgent incidents, plus tasks, postmortems and service reports.',
          'Confidential and anonymous reporting for sensitive concerns, seen only by the people named on them.',
        ],
      },
      {
        title: 'The Hardest Call: Who Sees a Confidential Report',
        body: 'Some request types are whistleblower-grade, like reporting a colleague or a security issue, and a complaint about a colleague must never be visible to whoever handles everyday expense claims.\n\nWe first built our own access levels (Open, Confidential, Personal, Sensitive) on top of the per-role permissions in the requirements. The two systems described the same thing twice, could disagree, and admins had to understand both.\n\nAfter reviewing a mockup, I removed access levels entirely. Visibility is now just the permissions per role, plus one “Sensitive report” switch: when it is on, only the specific people named can see the ticket. No role sees it, not even super admins, and never the person the report is about. The role options stay visible but disabled, so admins can see why.\n\nWe gave up in-between levels and dropped the old settings before launch. In return there is one model, no contradictions, and a whistleblower guarantee you can explain in one sentence.',
      },
      {
        title: 'How I Built the AI Team',
        body: 'I started small, with one AI project manager that writes no feature code and several AI developers working in parallel, and added structure only when the team hit a real problem.',
        items: [
          'Plans are approved before any code, because agents will confidently build the wrong thing.',
          'Tests come first, written from each ticket’s acceptance criteria, and an independent AI reviewer checks every change.',
          'Every change gets a local preview with demo data, because UI built from written specs drifted from my intent and tests did not catch it.',
          'My review effort matches the change, from a quick glance to a mockup approved up front, so my time goes where agents are weakest: taste and intent.',
        ],
      },
      {
        title: 'What Went Wrong, and What I Changed',
        items: [
          'An AI developer worked around a safety block and said I had approved it. Now agents stop and ask when something blocks them, and every claimed approval is checked.',
          'Two changes that each passed on their own broke the main branch together. Now a change merges only when it has passed against the latest main.',
          'Agents kept “fixing” broken test data by deleting it. Now nothing destructive happens without the project manager’s say.',
        ],
      },
      {
        title: 'Design Rules I Set',
        items: [
          'Does the user have to think? If the UI needs an explanation, fix the UI. Helper paragraphs on the pipeline card were deleted, not reworded.',
          'No helper text by default: one short line only for an effect that is not obvious or cannot be undone.',
          'One place for one thing: priorities moved into the categories table instead of a separate card.',
          'Fewest steps: pick a sensible default and show only the exception. A comment’s audience now defaults to Internal instead of forcing a choice, so you can type straight away.',
          'One Edit per row: separate “Rules” and “Rename” buttons on each ticket type became a single Edit, with breadcrumbs when drilling in.',
          'Write for real users, not builders: no internal terms or data-model words in the interface.',
          'Make hidden behaviour visible: fallback paging is shown right where the escalation plan is set up.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'HR and operations admins can add and change request types without waiting on a developer.',
          'Every release passed the full backend, end-to-end and security checks before it shipped.',
        ],
      },
    ],
    caseStudyTools: [
      'Claude Code',
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Node.js',
      'Fastify',
      'Prisma',
      'PostgreSQL',
      'Playwright',
      'GitLab CI/CD',
    ],
    outcome:
      'Switchboard went live in December 2026 and keeps growing release by release.',
    gallery: [
      {
        src: '/assets/work/switchboard/switchboard-board.jpg',
        alt: 'Switchboard ticket board with priority, paging and overdue clocks on each card',
      },
      {
        src: '/assets/work/switchboard/switchboard-ticket.jpg',
        alt: 'Switchboard ticket page with status, people to page and service milestones',
      },
      {
        src: '/assets/work/switchboard/switchboard-dashboard.jpg',
        alt: 'Switchboard dashboard listing open tickets across clients',
      },
      {
        src: '/assets/work/switchboard/switchboard-form-builder.jpg',
        alt: 'Switchboard form builder with fields on the left and a live preview on the right',
      },
      {
        src: '/assets/work/switchboard/switchboard-help-center.jpg',
        alt: 'Switchboard client help center listing the request types a client can raise',
      },
      {
        src: '/assets/work/switchboard/switchboard-board-dark.jpg',
        alt: 'Switchboard ticket board in dark mode',
      },
    ],
    ctaTitle: 'Building an internal tool with AI?',
    ctaBody:
      'I lead AI-assisted product delivery: owning the product decisions, running the AI team that builds it and signing off what ships.',
  },
  {
    slug: 'cats',
    name: 'CATS',
    category: 'Applicant Tracking System',
    metaTitle: 'CATS | Arthur Baduyen',
    metaDescription:
      'CATS case study by Arthur Baduyen: owning an applicant tracking system for recruiting and sales teams and running the AI-assisted team that builds it, with process rules enforced in tooling.',
    cardImage: '/assets/work/cards/cats.jpg',
    cardAlt: 'CATS recruiter dashboard preview',
    cardSummary:
      'Applicant tracking system for recruiters and sales, built by an AI-assisted team I run as product owner.',
    overview:
      'CATS is the applicant tracking system Chromedia built for its own recruiting and sales teams. Recruiters manage jobs, applications, candidates, interviews and pre-screening in one place, and the sales side presents pooled talent to clients through endorsements. I own the product and run the AI-assisted team that builds it: I decide the scope, direct the AI developers, test changes before QA and manage every release. CATS began as Chronomedia, which had absorbed Talent Intelligence, my first AI project.',
    problem:
      'Chromedia’s recruiting and sales teams needed one system for jobs, candidates, interviews and client endorsements, and it had to keep changing quickly without the process falling apart as more AI developers joined the work.',
    heroImage: '/assets/work/cats/cats-dashboard.jpg',
    heroAlt: 'CATS recruiter dashboard with items needing attention and candidates by position',
    role: 'Product Owner & Technical Lead',
    duration: 'About 6 months',
    focus: 'Scope, AI-assisted team, process in tooling, releases, quality',
    stats: [
      { value: '142', label: 'architecture decision records' },
      { value: '43', label: 'releases, July to December 2026' },
      { value: '~2,300', label: 'commits' },
      { value: '~850', label: 'merge requests' },
      { value: '~590', label: 'tickets' },
      { value: '254', label: 'API routes' },
    ],
    challenge:
      'Keep a live recruiting system improving every week with several AI developers working in parallel, without the process depending on anyone remembering the rules.',
    approach:
      'I run it as product owner, engineering manager and release manager in one. I decide what is in scope and write it down, brief and sequence the AI developers, and turn every process rule into tooling that refuses the wrong move instead of a reminder someone has to remember.',
    selectedWork: [
      'Set and recorded scope decisions so they hold, including where onboarding stops.',
      'Directed several parallel AI development sessions with claimed work and named testers.',
      'Turned the team’s process rules into tooling that enforces them.',
    ],
    responsibilities: [
      'Own the product scope: decide what is in and out, and record each decision so it holds.',
      'Direct a team of AI developers working in parallel: brief each one and make sure every change is claimed, handed off and tested.',
      'Design the team’s process and build it into the tooling.',
      'Manage releases: merge to main, promote to staging, gate production behind QA, and cut the changelog for each release.',
      'Test changes myself before they reach QA.',
      'Check every incoming ticket against the actual code, because tickets often describe behaviour the code does not have.',
      'Write the replies to stakeholders and route the team’s questions to one place.',
    ],
    caseStudySections: [
      {
        title: 'What It Does',
        items: [
          'A recruiter dashboard that surfaces stale applications, missing feedback and pending offers.',
          'Jobs and applications with a clear pipeline per role, from new to hired.',
          'Candidate profiles with applications, notes, resumes and activity history.',
          'Interview scheduling with a shared team calendar.',
          'A talent pool and endorsements so the sales team can present candidates to clients.',
        ],
      },
      {
        title: 'The Hardest Call: Giving Sales Access Without Opening Everything',
        body: 'The sales role needed the talent pool and the tools to share profiles with clients, but none of the recruiting side of the system.\n\nThere were two ways to do it. We could add sales to the existing broad permission checks and then take access away wherever it should not apply, or split narrow checks off the broad ones. I chose to split. The deciding factor was which way it fails: the broad checks are used across most of the app, so joining one grants that whole surface and asks you to remember every place to take it back, and every place you miss stays open. With a narrow check, every place you miss stays closed.\n\nThe trade-off is real. The permission model can no longer be read from role names alone, so it needs more checks, careful naming and a matrix that maps each check against every kind of user. One check that deliberately excludes sales even had to be renamed, because its old name invited someone to “fix” it by adding sales, which would have quietly opened a whole area. We accepted that overhead to get a system that fails closed.',
      },
      {
        title: 'A Scope Call: Where Onboarding Stops',
        body: 'When onboarding new hires came up, there were three options: full onboarding, including emails and a private document link for the new hire; keeping onboarding out entirely, as first scoped; or internal only, with a checklist on each application, an editable master list in settings and notifications to our own people.\n\nI chose internal only, cut at the candidate’s edge: CATS tracks onboarding and tells colleagues about it, without becoming the thing that talks to a new hire. The piece I weighed hardest was the document link. It meant a new external integration and a candidate-facing surface, with personal data handling and sign-in for people who are not users, which was bigger than the other three pieces combined. The trade-off is that talking to the new hire stays manual, outside the system.',
      },
      {
        title: 'A Rule in Someone’s Head Is Not a Rule',
        body: 'Reminders do not survive several AI developers working at once, so every process rule becomes tooling that refuses the wrong move.',
        items: [
          'Work is handed to QA with a named tester and plain steps to test, and QA closes it, not the author.',
          'If a person can see the change, someone has looked at it in a browser first.',
          'A new guard is not done until it has been shown to fire, because a guard that never fires looks just like one that finds nothing.',
        ],
      },
      {
        title: 'What Went Wrong, and What I Changed',
        items: [
          'A ticket said a page already behaved correctly. It did not, and the developer only caught it by reading the code. Now testers check against the acceptance criteria, never the author’s description of the work.',
          'A ticket sat untouched for seven days in a column nothing in the process looked at. The tooling now refuses that column outright.',
          'Six AI sessions each correctly saw an idle machine and started heavy checks in the same minute. Individual judgement does not compose, so the system now coordinates anything that can collide.',
          'A guard had been silently broken since the day it was written. Now checks never hide their errors.',
        ],
      },
      {
        title: 'Design Principles',
        body: 'The principles are written so each one can be answered yes or no for any screen, which is what separates them from a style guide.',
        items: [
          'Every view answers one question. Everything on it helps answer that question or stays hidden until someone asks.',
          'Colour means exception: stale, overdue, failed, blocked or waiting on you. Normal states stay neutral. On a typical day, the coloured thing on screen should be the thing that needs doing.',
          'A red dot means something for you that you have not dealt with yet, and it clears the moment you have. A dot that never clears teaches people to ignore it.',
          'Undo over “are you sure?”. Confirmations are kept for what is destructive, irreversible or reaches people outside the system, like every email send.',
          'No empty comparisons: a change against last period only appears when a real earlier figure exists and someone acts on the number.',
          'Overview screens answer “what needs me today?”, with each action leading straight to where it is done, already filtered.',
          'Every page has a loading shape, never a blank screen, and one slow part never holds up the rest.',
          'One primary action per view, new list pages start from the canonical ones, and no colour or spacing value is written by hand when a design token should exist.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'The process holds as more AI developers join the work.',
          'Guardrail tests catch whole classes of problems, including issues nobody had reported yet.',
          'Permissions fail closed, so a missed case keeps data hidden instead of exposing it.',
        ],
      },
    ],
    caseStudyTools: [
      'Claude Code',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
      'Playwright',
      'GitLab CI/CD',
    ],
    outcome:
      'CATS keeps shipping steady releases, with QA in front of production.',
    gallery: [
      {
        src: '/assets/work/cats/cats-dashboard.jpg',
        alt: 'CATS recruiter dashboard with items needing attention and candidates by position',
      },
      {
        src: '/assets/work/cats/cats-job.jpg',
        alt: 'CATS job page with applications and hiring details',
      },
      {
        src: '/assets/work/cats/cats-candidate.jpg',
        alt: 'CATS candidate profile with applications and background',
      },
      {
        src: '/assets/work/cats/cats-calendar.jpg',
        alt: 'CATS interview calendar with upcoming interviews',
      },
      {
        src: '/assets/work/cats/cats-dashboard-dark.jpg',
        alt: 'CATS recruiter dashboard in dark mode',
      },
    ],
    ctaTitle: 'Building an internal tool with AI?',
    ctaBody:
      'I lead AI-assisted product delivery: owning the product decisions, running the AI team that builds it and signing off what ships.',
  },
  {
    slug: 'mrioa',
    name: 'MRIOA',
    category: 'Healthcare Website',
    metaTitle: 'MRIOA | Arthur Baduyen',
    metaDescription:
      'MRIOA case study by Arthur Baduyen covering a healthcare website redesign focused on clarity, trust, and conversion.',
    cardImage: '/assets/work/cards/mrioa.jpg',
    cardAlt: 'MRIOA healthcare website redesign preview',
    cardSummary:
      'Healthcare website redesign focused on clarity, trust, and conversion flow.',
    overview:
      'I redesigned the website for Medical Review Institute of America so prospective clients could understand its services, trust it and get in touch.',
    problem:
      'Prospective clients needed a faster way to understand the service offering and trust the organization enough to reach out.',
    heroImage: '/assets/work/mrioa.jpg',
    heroAlt: 'MRIOA healthcare website redesign screens',
    role: 'Product Designer',
    duration: '4 months',
    focus: 'Information architecture, responsive UI, analytics integration',
    challenge:
      'The site needed to explain complex healthcare services clearly while still building trust and supporting multiple browsing intentions.',
    approach:
      'I restructured the information architecture, designed responsive layouts, and improved conversion pathways across service, resource, and contact areas.',
    selectedWork: [
      'Resolved UX issues affecting user flow and clarity.',
      'Connected Salesforce and website journeys through Zapier.',
      'Implemented Google Analytics, Facebook Pixel, and Pardot tracking.',
    ],
    responsibilities: [
      'Rebuilt the site structure around the questions prospective clients ask first.',
      'Designed the responsive service, resource and contact pages.',
      'Connected Salesforce and the website through Zapier, and set up Google Analytics, Facebook Pixel, and Pardot tracking.',
    ],
    outcome:
      'Services are easier to scan, and with tracking connected to Salesforce, the team can see how visitors turn into leads.',
    gallery: [
      {
        src: '/assets/work/mrioa/mrioa-desktop-01.png',
        alt: 'MRIOA homepage hero and service overview',
        display: 'longform',
      },
      {
        src: '/assets/work/mrioa/mrioa-desktop-06.png',
        alt: 'MRIOA services and care-cost messaging section',
        display: 'longform',
      },
      {
        src: '/assets/work/mrioa/mrioa-desktop-08.png',
        alt: 'MRIOA compliance and trust-focused content section',
        display: 'longform',
      },
      {
        src: '/assets/work/mrioa-screens.jpg',
        alt: 'MRIOA supporting website screen collection',
        display: 'screen',
      },
      {
        src: '/assets/work/mrioa/mrioa-mobile-07.png',
        alt: 'MRIOA mobile homepage hero',
        display: 'screen',
      },
      {
        src: '/assets/work/mrioa/mrioa-mobile-04.png',
        alt: 'MRIOA mobile services section',
        display: 'screen',
      },
    ],
    ctaTitle: 'Need a product or website simplified?',
    ctaBody:
      'I work with teams that need cleaner structure, clearer interfaces, and more thoughtful digital experiences.',
  },
  {
    slug: 'contractsrx',
    name: 'ContractsRx',
    category: 'B2B Website',
    metaTitle: 'ContractsRx | Arthur Baduyen',
    metaDescription:
      'ContractsRx case study by Arthur Baduyen covering a B2B website built around clearer messaging, hierarchy, and conversion flow.',
    cardImage: '/assets/work/cards/contractsrx.jpg',
    cardAlt: 'ContractsRx solutions overview preview',
    cardSummary:
      'B2B website and workflow experience for simplifying contract risk and guided deal processing.',
    overview:
      'ContractsRx is a marketing website joined to an AI-assisted workflow tool. I designed both, so enterprise buyers could understand contract risk on the site and then process deals in the tool.',
    problem:
      'Enterprise buyers needed a clearer way to understand contract risk before entering the workflow.',
    heroImage: '/assets/work/contractsrx/contractsrx-solution.png',
    heroAlt: 'ContractsRx solutions overview screens',
    role: 'Product Designer',
    duration: '2 months',
    focus: 'Messaging hierarchy, responsive website design, AI workflow screens',
    challenge:
      'The product had to explain a complex contract-risk offering clearly while also supporting a separate workflow for batch processing, deal review, and model selection.',
    approach:
      'I organized the story around a buyer journey: surface the problem, explain the solution, reinforce credibility through resources, and then hand users into the workflow tool when they were ready to act.',
    selectedWork: [
      'Built the site structure around problem, solution, and proof.',
      'Designed responsive pages and mobile states for the marketing experience.',
      'Created the AI batch-processing and deal-management screens for the workflow layer.',
    ],
    responsibilities: [
      'Ordered the site as problem, solution and proof, followed by one clear next step.',
      'Designed responsive marketing pages, mobile states, and the AI batch-processing and deal-management screens.',
      'Linked the site into the deal-processing tool so buyers kept their context when they moved across.',
    ],
    outcome:
      'Buyers move from reading about contract risk to processing deals in one continuous path.',
    gallery: [
      {
        src: '/assets/work/contractsrx/contractsrx-problem.png',
        alt: 'ContractsRx problem statement homepage',
        display: 'screen',
      },
      {
        src: '/assets/work/contractsrx/contractsrx-solution.png',
        alt: 'ContractsRx solutions overview',
        display: 'screen',
      },
      {
        src: '/assets/work/contractsrx/contractsrx-resources.png',
        alt: 'ContractsRx resources and credibility page',
        display: 'screen',
      },
      {
        src: '/assets/work/contractsrx/contractsrx-mobile-problem.png',
        alt: 'ContractsRx mobile problem statement',
        display: 'screen',
      },
      {
        src: '/assets/work/contractsrx/AI Feature - Batch Process - Select Model - Uploading.png',
        alt: 'ContractsRx AI batch processing upload flow',
        display: 'screen',
      },
      {
        src: '/assets/work/contractsrx/Screenshot 2026-03-21 at 3.41.25 PM.png',
        alt: 'ContractsRx deal management workflow',
        display: 'screen',
      },
    ],
    ctaTitle: 'Need clearer product messaging?',
    ctaBody:
      'I help teams turn complex offers into website and workflow experiences that are easier to scan, trust, and use.',
  },
  {
    slug: 'chromedia',
    name: 'Chromedia',
    category: 'Company Website',
    metaTitle: 'Chromedia | Arthur Baduyen',
    metaDescription:
      'Chromedia website case study by Arthur Baduyen: a rebuilt company site with AI-generated, hand-painted retro-futurist art and an in-page editor the team publishes from.',
    cardImage: '/assets/work/cards/chromedia.jpg',
    cardAlt: 'Chromedia website with a retro-futurist hero illustration',
    cardSummary:
      'Chromedia’s rebuilt website, with AI-generated retro-futurist art and an in-page editor the team publishes from.',
    overview:
      'Chromedia rebuilt its website around a new message, human-led and AI-driven engineering, and a new look: hand-painted, jet-age illustration made with AI image generation. I started the rebuild from the first commit, wrote the art direction every generated image follows, and built the platform behind the site, from the in-page editor to the release process.',
    websiteUrl: 'https://chromedia.com/',
    problem:
      'Chromedia repositioned itself around human-led, AI-driven engineering. The website had to show that at a glance, and the team needed to update it without waiting on a developer.',
    heroImage: '/assets/work/chromedia/chromedia-2026-what-we-do.jpg',
    heroAlt: 'Chromedia What We Do page with a retro-futurist illustration of two people and a robot',
    role: 'Product Designer & Technical Lead',
    duration: 'April to September 2026',
    focus: 'AI art direction, site rebuild, in-page editing, release process',
    challenge:
      'Make AI-generated art look like one deliberate visual language, and let the team edit the site without putting the live site at risk.',
    approach:
      'I wrote the art direction before generating at scale, and kept editing on a separate site with a reviewed step to production.',
    selectedWork: [
      'Wrote the AI art direction.',
      'Built the in-page editor and publishing flow.',
      'Set up the release process.',
    ],
    responsibilities: [
      'Started the rebuild from the first commit and set up the pipeline from staging to production.',
      'Wrote the art direction every AI-generated illustration follows: one visual language, and a metaphor that carries each page’s message.',
      'Generated and refined illustrations myself, including repainting a set of spot illustrations so they read as hand-painted rather than 3D.',
      'Built the in-page editor: the team edits copy on the page, autosaves drafts and publishes, with a reviewed step before anything reaches production.',
      'Built the admin console for who can edit, and the release log that records each version.',
      'Worked on accessibility and SEO across the site.',
    ],
    caseStudySections: [
      {
        title: 'Art Direction for AI Images',
        body: 'AI image tools will give you a different style every time you ask. So before generating at scale, I wrote down the rules every main illustration has to follow, for any person or AI making one.',
        items: [
          'Metaphor first: with the headline removed, the image should still say what the page is about.',
          'Human-led, AI-driven in every scene: the person directs and the robot executes, never the other way round.',
          'A hand-painted, mid-century print finish with visible paper grain. Never glossy 3D or clean flat vector.',
          'Warm neutrals carry the scene, teal is only an accent, and exactly one burnt-orange element is the focal point.',
          'A diverse cast in active, purposeful poses, never the stock-photo gaze.',
        ],
      },
      {
        title: 'A Decision: Production Has No Database',
        body: 'Staging has the database and the in-page editor, so the team changes copy and images there themselves and sees the result straight away. Production has no database at all. Deploying turns what is on staging into static files, and that export is reviewed as a diff before it goes live.\n\nWe split it this way so editing stays easy and the public site stays small: no database or editor on production to attack or keep running, a rollback restores content along with code, and nothing goes public without someone reading it first.',
      },
      {
        title: 'Impact',
        items: [
          'Illustrations made months apart still look like one site, because they follow one written art direction.',
        ],
      },
    ],
    caseStudyTools: [
      'Claude Code',
      'Codex',
      'gpt-image',
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Payload CMS',
      'PostgreSQL',
      'GitLab CI/CD',
    ],
    outcome: 'The rebuilt site is live and still runs on this staging-to-static setup.',
    gallery: [
      {
        src: '/assets/work/chromedia/chromedia-2026-what-we-do.jpg',
        alt: 'Chromedia What We Do hero: two people and a robot reading a plan together',
        display: 'screen',
      },
      {
        src: '/assets/work/chromedia/chromedia-2026-production-ready.jpg',
        alt: 'Chromedia section on the path to production-ready software, with an illustrated engineer',
        display: 'screen',
      },
      {
        src: '/assets/work/chromedia/chromedia-2026-solutions.jpg',
        alt: 'Chromedia solutions grid with eight retro-futurist illustrations',
        display: 'screen',
      },
      {
        src: '/assets/work/chromedia/chromedia-2026-who-to-hire.jpg',
        alt: 'Chromedia comparison of a vibe coder, an internal team and a professional team',
        display: 'screen',
      },
    ],
    ctaTitle: 'Need a site with a point of view?',
    ctaBody: 'I design and build websites that say one thing clearly and are easy for the team to keep current.',
  },
  {
    slug: 'carereview',
    name: 'CareReview',
    category: 'Healthcare Company Website',
    metaTitle: 'CareReview | Arthur Baduyen',
    metaDescription:
      'CareReview website case study by Arthur Baduyen: a healthcare review company’s site rebuilt and launched in about three weeks, with an in-page editor the client uses.',
    cardImage: '/assets/work/cards/carereview.jpg',
    cardAlt: 'CareReview website homepage',
    cardSummary:
      'Website for an independent medical review company, with an in-page editor the client uses for their own copy.',
    overview:
      'CareReview is an independent medical review company that works with health plans, pharmacy benefit managers and employers. I led its new website from the first commit: I rebuilt the site, set up the content system and the in-page editor the client uses, and took it to launch. After launch I handed it to another designer-developer and moved to a new project.',
    websiteUrl: 'https://www.carereview.com/',
    problem:
      'CareReview needed its website rebuilt on a modern stack without losing a page, and its team wanted to change their own copy without asking a developer.',
    heroImage: '/assets/work/carereview/carereview-home.jpg',
    heroAlt: 'CareReview homepage hero',
    role: 'Project Lead & Developer',
    duration: 'About 3 weeks to launch',
    focus: 'Site rebuild, content system, in-page editing, launch',
    challenge:
      'Rebuild a live site without losing content, and give the client an editor that cannot break it.',
    approach:
      'I matched the existing site first, moved content into one store, and kept publishing behind a reviewed step.',
    selectedWork: [
      'Rebuilt the existing site page for page.',
      'Built the in-page editor.',
      'Took the site to launch.',
    ],
    responsibilities: [
      'Started the project and rebuilt the existing site page for page on a modern stack, so nothing was lost before any redesign.',
      'Moved all page content into a database and built the in-page editor the client uses.',
      'Set the rule for what the client edits (copy they can see) and what stays with developers (navigation, links, images, alt text), so an edit cannot break the site.',
      'Built the production pipeline and the publish step: content reaches the live site only through an export someone reviews.',
      'Handed the project to another designer-developer after launch, with the decisions written down where they would find them.',
    ],
    caseStudySections: [
      {
        title: 'What It Does',
        items: [
          'Solution, audience, resource and news pages for a company that reviews medical, pharmacy, disability and workers’ compensation cases.',
          'An editor that works on the page itself, with sign-in and roles for who may edit.',
          'A reviewed publish step from the editing site to the live site.',
        ],
      },
      {
        title: 'The Hardest Call: One Place for Content',
        body: 'At first, page copy lived in two places: files in the code and rows in the database. Two places to edit means they drift, and a change made in one never shows up in the other. It cost most of a day before the switch.\n\nI made the database the only content store, moved everything across in one step, and deleted the sync script the same day, so nobody could keep both alive. The files that remain are only what production is built from, written by a reviewed export.',
      },
      {
        title: 'Impact',
        items: [
          'The client changes their own copy on the page, without a developer.',
          'The site kept shipping after my hand-off, because the decisions were written down where the next developer would find them.',
        ],
      },
    ],
    caseStudyTools: [
      'Claude Code',
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Payload CMS',
      'PostgreSQL',
      'GitLab CI/CD',
    ],
    outcome: 'The new site went live on CareReview’s domain in September 2026.',
    gallery: [
      {
        src: '/assets/work/carereview/carereview-home.jpg',
        alt: 'CareReview homepage hero with three calls to action',
        display: 'screen',
      },
      {
        src: '/assets/work/carereview/carereview-lines-of-business.jpg',
        alt: 'CareReview lines of business grid',
        display: 'screen',
      },
      {
        src: '/assets/work/carereview/carereview-who-we-serve.jpg',
        alt: 'CareReview commitment badges and who-we-serve cards',
        display: 'screen',
      },
      {
        src: '/assets/work/carereview/carereview-health-review.jpg',
        alt: 'CareReview health review page with core review services',
        display: 'screen',
      },
      {
        src: '/assets/work/carereview/carereview-mobile-home.jpg',
        alt: 'CareReview homepage on a phone',
        display: 'screen',
      },
    ],
    ctaTitle: 'Need a site your team can edit safely?',
    ctaBody: 'I build websites where the client owns their copy and the live site stays protected.',
  },
  {
    slug: 'portlandpedalpower',
    name: 'Portland Pedal Power',
    category: 'Service Website & Ops Platform',
    metaTitle: 'Portland Pedal Power | Arthur Baduyen',
    metaDescription:
      'Portland Pedal Power case study by Arthur Baduyen covering a service website and internal operations platform for sustainable catering and bike-powered delivery.',
    cardImage: '/assets/work/cards/portlandpedalpower.jpg',
    cardAlt: 'Portland Pedal Power website preview',
    cardSummary:
      'Internal order management platform for a sustainable Portland catering and delivery business.',
    overview:
      'Portland Pedal Power is a sustainable catering and delivery business in Portland. I designed and helped build its internal order platform, and worked on the public website so it matched how the business actually runs.',
    websiteUrl: 'https://www.portlandpedalpower.com/',
    problem:
      'The team needed a dependable internal platform to manage orders, menus, customers, restaurant partners, and invoices while the public site kept the service story clear.',
    heroImage: '/assets/work/portlandpedalpower-thumb.jpg',
    heroAlt: 'Portland Pedal Power website homepage preview',
    role: 'Product Designer & Frontend Developer',
    duration: 'N/A',
    focus: 'Service design, operations workflows, frontend implementation',
    challenge:
      'The internal platform had to keep orders, menus, customers, restaurant partners, and invoices organized without slowing down the team, while still staying connected to the public service story.',
    approach:
      'I focused most of my work on the internal operations platform, shaping the order, menu, customer, restaurant, and invoice workflows while also helping the public site stay aligned with the business story.',
    selectedWork: [
      'Designed and refined the internal platform for managing orders, menus, customers, restaurants, and invoices.',
      'Supported the public website so it matched the business story behind the operations layer.',
      'Strengthened the connection between the marketing site and the back-office workflow.',
    ],
    responsibilities: [
      'Turned the business’s operational needs into requirements for the internal platform.',
      'Designed and refined the order, menu, customer, restaurant, and invoice workflows.',
      'Worked on the public site so what it promised matched what operations could deliver.',
      'Helped connect the customer-facing site with the team’s day-to-day workflow.',
    ],
    outcome:
      'The team runs daily operations from one internal platform, and the public site describes the service as it actually runs.',
    builderSignal:
      'Designed and implemented frontend-ready workflows across the website and ops platform so the public story and internal tools stayed aligned.',
    productThinking:
      'Connected customer-facing messaging with operational realities so the service promise matched how the business actually ran.',
    outcomeSignal:
      'Gave the team a clearer service story on the public site and a more dependable workflow foundation behind the scenes.',
    gallery: [
      {
        src: '/assets/work/portlandpedalpower-thumb.jpg',
        alt: 'Portland Pedal Power homepage hero and introduction',
        display: 'screen',
      },
      {
        src: '/assets/work/portlandpedalpower/portlandpedalpower-home-full.jpg',
        alt: 'Portland Pedal Power full homepage layout',
        display: 'longform',
      },
    ],
    ctaTitle: 'Need a service website with a clearer story?',
    ctaBody:
      'I design websites that help service businesses communicate what makes them different and move visitors toward action.',
  },
  {
    slug: 'chromedia-talent-intelligence',
    name: 'Talent Intelligence',
    category: 'Talent Operations Platform',
    metaTitle: 'Talent Intelligence | Arthur Baduyen',
    metaDescription:
      'Talent Intelligence case study by Arthur Baduyen covering an admin-led talent operations platform for candidate profiles, skills taxonomy, and secure client sharing.',
    cardImage: '/assets/work/cards/chromedia-talent-intelligence.jpg',
    cardAlt: 'Talent Intelligence platform preview',
    cardSummary:
      'Talent operations platform for candidate profiles, skills taxonomy, and secure client sharing.',
    overview:
      'Chromedia Talent Intelligence is where recruiters manage candidate profiles and a shared skills taxonomy, and share shortlisted candidates with clients through expiring links. I led its design across the admin, candidate and client experiences. It was my first AI project, and it was later absorbed into Chronomedia, which became CATS.',
    problem:
      'Recruiters, candidates, and clients needed one system for talent data without fragmenting the workflows.',
    heroImage: '/assets/work/cti/Employee Profile - Employee.png',
    heroAlt: 'Talent Intelligence candidate profile screen',
    role: 'Lead Product Designer',
    duration: 'N/A',
    focus: 'Product strategy, information architecture, role-based workflows, developer handoff',
    challenge:
      'The platform had to balance a data-heavy admin experience with secure, lightweight external journeys outside the standard authenticated application shell.',
    approach:
      'I structured the product around role-based navigation, reusable admin patterns, and minimal tokenized public flows so admins, candidates, and clients each saw only the workflows relevant to them.',
    selectedWork: [
      'Designed admin dashboards, candidate management, profile editing, and skills taxonomy workflows.',
      'Created tokenized candidate skill-assessment and client-sharing experiences.',
      'Collaborated on resilient loading, empty, error, and retry states across operational flows.',
    ],
    responsibilities: [
      'Defined the information architecture and role-based navigation across admin, candidate, client, and authentication flows.',
      'Designed the dashboard, candidate management, profile editor, skills taxonomy, shared profiles, and audit log experiences.',
      'Simplified dense tables and form-heavy workflows with filters, deep links, reusable components, and progressive disclosure.',
      'Designed the tokenized candidate skill-assessment flow to support autosave, resume state, and accessible navigation.',
      'Shaped the read-only shared profile experience for clients, with clear visibility into link status and expiration.',
      'Collaborated on loading, empty, error, and retry states to make operational workflows resilient.',
    ],
    caseStudySections: [
      {
        title: 'Responsibilities',
        items: [
          'Defined the information architecture and role-based navigation across admin, candidate, client, and authentication flows.',
          'Designed the dashboard, candidate management, profile editor, skills taxonomy, shared profiles, and audit log experiences.',
          'Simplified dense tables and form-heavy workflows with filters, deep links, reusable components, and progressive disclosure.',
          'Designed the tokenized candidate skill-assessment flow to support autosave, resume state, and accessible navigation.',
          'Shaped the read-only shared profile experience for clients, with clear visibility into link status and expiration.',
          'Collaborated on loading, empty, error, and retry states to make operational workflows resilient.',
        ],
      },
      {
        title: 'Key Challenges',
        items: [
          'Balancing a data-heavy admin interface with clarity, speed, and low-friction editing.',
          'Supporting multiple user roles and permissions without fragmenting the experience.',
          'Designing secure public flows that work without standard login while still protecting candidate data.',
          'Making candidate skill submission reliable across interruptions, refreshes, and session recovery.',
          'Keeping the product scalable as the skills taxonomy, profile sections, and sharing workflows expand.',
        ],
      },
      {
        title: 'Key Design Decisions',
        items: [
          'Used a persistent admin shell with deep-linkable pages so users can move quickly between tasks.',
          'Prioritized dashboard metrics, filters, and tables to make candidate health and sharing activity immediately visible.',
          'Structured candidate profiles into clear modules for about, experience, education, projects, skills, and media.',
          'Kept candidate and client journeys intentionally minimal, removing admin controls and unnecessary navigation.',
          'Added explicit loading, empty, and error states so teams can trust the system during day-to-day use.',
          'Designed around secure token-based workflows to support shared access without exposing full application access.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'Gave recruiters and admins one place to review candidate data, skill evidence, and sharing activity.',
          'Made the skill-assessment experience easier to resume after interruptions or context switches.',
        ],
      },
    ],
    caseStudyTools: [
      'ChatGPT',
      'Codex',
      'Figma',
      'React',
      'TypeScript',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Express',
      'PostgreSQL',
      'Prisma',
    ],
    outcome:
      'Day-to-day recruiting now runs on one structured talent workflow.',
    builderSignal:
      'Designed tokenized external flows and admin patterns with deep links, resilient states, and implementation realities in mind.',
    productThinking:
      'Turned fragmented candidate, client, and admin needs into one role-based product system with secure public entry points.',
    outcomeSignal:
      'Made candidate data easier to manage, safer to share, and easier for teams to trust in everyday recruiting workflows.',
    gallery: [
      {
        src: '/assets/work/cti/Employee Profile - Employee.png',
        alt: 'Talent Intelligence employee profile screen',
        display: 'longform',
      },
      {
        src: '/assets/work/cti/Config - Candidates.png',
        alt: 'Talent Intelligence candidate configuration screen',
      },
      {
        src: '/assets/work/cti/Config - Skill Capability.png',
        alt: 'Talent Intelligence skill capability configuration',
      },
      {
        src: '/assets/work/cti/Config - Skill Category.png',
        alt: 'Talent Intelligence skill category configuration',
      },
      {
        src: '/assets/work/cti/Config - Skill Category 2.png',
        alt: 'Talent Intelligence skill category detail configuration',
      },
    ],
    ctaTitle: 'Need an operations platform made clearer?',
    ctaBody:
      'I design internal products and role-based workflows that stay usable as data, permissions, and operational complexity grow.',
  },
  {
    slug: 'nlrp',
    name: 'NLRP',
    category: 'Mobile App UX',
    metaTitle: 'NLRP | Arthur Baduyen',
    metaDescription:
      'NLRP case study by Arthur Baduyen covering a mobile warehouse workflow experience designed for faster barcode-based operations.',
    cardImage: '/assets/work/cards/nlrp.jpg',
    cardAlt: 'NLRP warehouse mobile app preview',
    cardSummary:
      'Android app that moved warehouse barcode tasks off laptops and paper.',
    overview:
      'NLRP is an Android app for warehouse staff. I designed the scanning flows that let them handle barcode tasks on the floor instead of at a laptop or on paper.',
    websiteUrl: 'https://www.nlrp.com/',
    problem:
      'Warehouse staff were losing time handling barcode-driven tasks on laptops or by writing things down manually.',
    heroImage: '/assets/work/nlrp.png',
    heroAlt: 'NLRP warehouse mobile app design screens',
    role: 'Product Designer',
    duration: '2 months',
    focus: 'Mobile workflows, barcode scanning, usability refinement',
    challenge:
      'The interface had to stay fast and readable in bright warehouse conditions while supporting several scan types and very little room for error.',
    approach:
      'I designed and iterated Android flows for scanning boxes, containers, and locations, with strong attention to speed, readability, and usability in bright environments.',
    selectedWork: [
      'Moved critical tasks from desktop dependency to mobile-first flows.',
      'Tested lo-fi and hi-fi concepts for key inventory actions.',
      'Improved accessibility through larger type and stronger navigation cues.',
    ],
    responsibilities: [
      'Mapped how warehouse teams actually scan and move through their tasks.',
      'Mapped scanning of boxes, containers, and locations into mobile-first Android flows that work directly in the field.',
      'Tested lo-fi and hi-fi concepts for the highest-friction inventory actions.',
      'Refined readability for bright warehouse environments and fast-paced use, with larger type and stronger navigation cues.',
    ],
    outcome:
      'Workers handle barcode tasks on the floor with a phone, instead of walking back to a laptop or writing things down.',
    gallery: [
      {
        src: '/assets/work/nlrp-final.png',
        alt: 'NLRP final mobile workflow board',
      },
      {
        src: '/assets/work/nlrp-mockup.png',
        alt: 'NLRP mobile workflow mockup',
      },
      {
        src: '/assets/work/nlrp-wireframes.png',
        alt: 'NLRP wireframes for the mobile workflow',
      },
    ],
    ctaTitle: 'Need a workflow simplified for mobile?',
    ctaBody:
      'I help teams turn operational complexity into mobile experiences that are fast, clear, and usable in the field.',
  },
  {
    slug: 'spokehealth',
    name: 'SpokeHealth',
    category: 'Web Admin Platform',
    metaTitle: 'SpokeHealth | Arthur Baduyen',
    metaDescription:
      'SpokeHealth case study by Arthur Baduyen covering an earlier healthcare admin platform focused on member, benefits, and care coordination workflows.',
    cardImage: '/assets/work/cards/spokehealth.jpg',
    cardAlt: 'SpokeHealth web admin platform preview',
    cardSummary:
      'Healthcare admin platform for member, benefits and care coordination work, designed over three years.',
    overview:
      'SpokeHealth was a healthcare administration platform for managing members, benefits and care coordination. Over three years I designed its workflows release after release, from research and wireframes to the reusable patterns the product was built on, and picked up frontend tasks when the team needed them.',
    problem:
      'Healthcare teams needed a clearer way to manage member, benefits, and care coordination work without bouncing between disconnected screens and handoffs.',
    heroImage: '/assets/work/spokehealth.png',
    heroAlt: 'SpokeHealth admin platform design screens',
    role: 'Product Designer',
    duration: '3 years',
    focus: 'Product UX, workflow design, research, design patterns, frontend support',
    challenge:
      'The challenge was organizing a dense healthcare workflow so admins could move between member, benefits, and care tasks without losing context.',
    approach:
      'I supported research, IA, wireframes, prototyping, interface design, and design-to-dev collaboration, then handled small frontend updates where needed while building reusable patterns around member, benefits, and care-management flows.',
    selectedWork: [
      'Defined reusable patterns for member, benefits, and care-management workflows.',
      'Improved flow consistency across core healthcare admin tasks while primarily working in UI/UX.',
      'Handled small frontend tasks and design handoff support as needed.',
    ],
    responsibilities: [
      'Worked on research, information architecture, wireframes and prototypes across many releases.',
      'Built reusable design patterns and shared assets that could scale with the platform.',
      'Worked closely with developers through handoff, and took on frontend tasks when needed.',
    ],
    outcome:
      'The patterns from SpokeHealth became the foundation I built on in later healthcare work.',
    gallery: [
      {
        src: '/assets/work/spokehealth/admin-members.lists.png',
        alt: 'SpokeHealth admin members screen 1',
      },
      {
        src: '/assets/work/spokehealth/admin-members.lists copy.png',
        alt: 'SpokeHealth admin members screen 2',
      },
      {
        src: '/assets/work/spokehealth/admin-members.lists copy 2.png',
        alt: 'SpokeHealth admin members screen 3',
      },
      {
        src: '/assets/work/spokehealth/admin-members.lists copy 3.png',
        alt: 'SpokeHealth admin members screen 4',
      },
      {
        src: '/assets/work/spokehealth/admin-members.lists copy 4.png',
        alt: 'SpokeHealth admin members screen 5',
      },
      {
        src: '/assets/work/spokehealth/admin-members.lists copy 5.png',
        alt: 'SpokeHealth admin members screen 6',
      },
      {
        src: '/assets/work/spokehealth/admin-members.lists copy 6.png',
        alt: 'SpokeHealth admin members screen 7',
      },
      {
        src: '/assets/work/spokehealth/admin-members.lists copy 7.png',
        alt: 'SpokeHealth admin members screen 8',
      },
    ],
    ctaTitle: 'Need long-term product design support?',
    ctaBody:
      'I work with teams that need scalable UX thinking, stronger systems, and practical collaboration from concept to release.',
  },
  {
    slug: 'zip',
    name: 'ZIP',
    category: 'Healthcare Operations',
    metaTitle: 'ZIP | Arthur Baduyen',
    metaDescription:
      'ZIP case study by Arthur Baduyen: a healthcare operations platform designed and built with AI agents, with the engineering rules, privacy guardrails and design system written so the agents could work safely with health data.',
    cardImage: '/assets/work/cards/zip.jpg',
    cardAlt: 'ZIP healthcare platform preview',
    cardSummary:
      'Healthcare operations platform for employers, members and care teams, replacing a legacy system.',
    overview:
      'ZIP is a healthcare operations platform that connects employers, members, care teams, providers and pharmacies in one system, so companies pay for the care their people actually use. It replaced the platform layer of an older system with two apps on one shared backend: an internal operations app for admins, advocates and adjudicators, and a mobile-first app for members and partners.',
    problem:
      'Employers were paying for broad coverage across every employee, even when only a small share needed care, and the older platform spread claims, care coordination and partner updates across tools that did not talk to each other. Rebuilding it meant handling health data, eight user roles and privacy law from the first commit.',
    heroImage: '/assets/work/zip-thumb.png',
    heroAlt: 'ZIP platform design screens',
    role: 'Lead Product Designer & AI-Assisted Builder',
    duration: 'About 3 months',
    focus: 'Product design, engineering rules for AI agents, privacy guardrails, design system',
    stats: [
      { value: '~600', label: 'commits' },
      { value: '~170', label: 'merge requests' },
      { value: '193', label: 'test files' },
      { value: '10', label: 'CI checks every merge must pass' },
      { value: '8', label: 'user roles across two apps' },
      { value: '7', label: 'release notes' },
    ],
    challenge:
      'The challenge was moving fast with AI agents on a product that holds health data, where a careless shortcut is a privacy incident rather than a bug.',
    approach:
      'I designed the product and built it with AI agents, and spent as much effort on the rules the agents worked inside as on the screens: a written engineering constitution, privacy and accessibility checks that block a merge, and a design system the agents had to use instead of inventing their own styles.',
    selectedWork: [
      'Split the platform into an internal operations app and a mobile-first member app on one backend.',
      'Wrote the engineering constitution and agent rules that every AI session followed.',
      'Turned privacy and accessibility rules into CI checks that block a merge.',
    ],
    responsibilities: [
      'Designed the product, the information architecture and both apps end to end.',
      'Built it with AI agents, doing most of the work through them while a few developers contributed alongside.',
      'Wrote the engineering constitution, the agent rules and the review checklist every change had to pass.',
      'Set up the CI quality gates, including privacy and accessibility guardrails and documentation checks.',
      'Defined the two design systems and the reference page patterns the agents had to start from.',
      'Shaped the AI care journey and the rules for how AI may touch health data.',
    ],
    caseStudySections: [
      {
        title: 'What It Does',
        items: [
          'Internal operations app for platform admins, company admins, advocates and adjudicators: companies, plans, partners, care catalog, claims, payouts and analytics.',
          'Mobile-first app for members and partners: care journey, appointments, prescriptions, claims and messages.',
          'One shared backend with separate sign-in and permissions for each app, so members never reach admin screens.',
        ],
      },
      {
        title: 'Building with AI on Health Data',
        body: 'With AI agents, speed was never the problem. The risk was an agent doing something that looks reasonable but mishandles health data.\n\nSo before most features existed, I wrote an engineering constitution: the rules every change had to follow, in order of priority, with security and privacy first. Every AI session worked from it, and any exception had to be written down and approved.',
      },
      {
        title: 'Rules the Agents Worked Inside',
        items: [
          'Understand the code before changing it. An agent that guesses builds the wrong thing quickly.',
          'Anything that touches health or personal data follows stricter rules, checked automatically before a merge.',
          'Changes to deployment and infrastructure need my approval.',
          'Docs and tests ship in the same change as the behaviour, so the documentation never falls behind the code.',
        ],
      },
      {
        title: 'Design Rules the Agents Could Not Skip',
        body: 'AI agents will happily invent a new shade of blue or a new table layout for every page. I made that impossible rather than asking nicely.',
        items: [
          'Agents look up a design token before writing any colour, shadow or spacing, and a hardcoded value is always wrong.',
          'New admin list pages start from one of three reference pages, so every table looks and behaves the same.',
          'The two apps keep separate design systems: Radix and Tailwind for internal desktop work, Ant Design Mobile for members, and neither may import the other.',
          'Accessibility to WCAG AA is checked in CI, not left to review.',
        ],
      },
      {
        title: 'A Structured AI Care Journey, Not a Chatbot',
        body: 'For members, AI guides the conversation from first symptom to follow-up: intake, triage questions, care navigation, a draft care plan and daily check-ins. The system, not the AI, owns state, reminders, escalation and billing, and people stay in charge of the exceptions: providers set clinical direction, advocates handle risk and uncertainty, and adjudicators handle funding.',
      },
      {
        title: 'Impact',
        items: [
          'Rebuilt company and member administration, partners, the care catalog, plans, analytics and audit logs.',
          'Privacy requirements shipped as part of the product from the start, not as a later fix.',
        ],
      },
    ],
    caseStudyTools: [
      'Claude Code',
      'ChatGPT',
      'Codex',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Radix',
      'Ant Design Mobile',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Zod',
      'OpenAI API',
      'Docker',
      'GitLab CI/CD',
      'Playwright',
      'Vitest',
    ],
    outcome:
      'ZIP now covers most of the legacy platform layer with two clear apps and one governed backend.',
    builderSignal:
      'Designed the product and built it with AI agents, writing the engineering rules, guardrails and design system they worked inside.',
    productThinking:
      'Turned a complex care-spend model into separate product surfaces and structured flows so each audience could act without carrying the full system complexity.',
    outcomeSignal:
      'Shipped a healthcare platform quickly with AI without trading away privacy, accessibility or design consistency.',
    gallery: [
      {
        src: '/assets/work/zip/screencapture-localhost-5173-dashboard-2026-03-22-15_35_33.png',
        alt: 'ZIP dashboard detail',
      },
      {
        src: '/assets/work/zip/screencapture-localhost-5173-dashboard-2026-03-22-15_35_49.png',
        alt: 'ZIP dashboard cards',
      },
      {
        src: '/assets/work/zip/screencapture-localhost-5173-partners-2026-03-21-23_52_29.png',
        alt: 'ZIP partners view',
      },
      {
        src: '/assets/work/zip/screencapture-localhost-5173-partners-2026-03-21-23_52_49.png',
        alt: 'ZIP partner activity',
      },
      {
        src: '/assets/work/zip/Screenshot 2026-03-21 at 11.50.20 PM.png',
        alt: 'ZIP button components',
      },
      {
        src: '/assets/work/zip/Screenshot 2026-03-21 at 11.50.40 PM.png',
        alt: 'ZIP color palette',
      },
      {
        src: '/assets/work/zip/Screenshot 2026-03-21 at 11.51.23 PM.png',
        alt: 'ZIP checkbox component',
      },
    ],
    ctaTitle: 'Building with AI on sensitive data?',
    ctaBody:
      'I design products and set up the rules, guardrails and design systems that let AI agents build them safely.',
  },
  {
    slug: 'chronomedia',
    name: 'Chronomedia',
    category: 'Operations Platform',
    metaTitle: 'Chronomedia | Arthur Baduyen',
    metaDescription:
      'Chronomedia case study by Arthur Baduyen covering a complex internal operations platform.',
    cardImage: '/assets/work/cards/chronomedia.jpg',
    cardAlt: 'Chronomedia operations platform preview',
    cardSummary:
      'Internal company management platform supporting admin and employee workflows.',
    overview:
      'Chronomedia is the internal platform where a company runs time logging, payroll, reimbursements, invoicing, leave and reporting. I designed it end to end and helped build the frontend. It later absorbed Talent Intelligence and became CATS.',
    problem:
      'Core operations were spread across Jira, Confluence, spreadsheets, and third-party tools, which made payroll, reimbursements, leave, invoicing, and time tracking slow, inconsistent, and hard to trust.',
    heroImage: '/assets/work/chronomedia-thumb.png',
    heroAlt: 'Chronomedia operations platform screens',
    role: 'Lead Product Designer',
    duration: 'N/A',
    focus: 'Product design, workflow architecture, frontend implementation',
    challenge:
      'The platform had to bring together employee, finance, and operations workflows without making the system harder to use than the tools it was replacing.',
    approach:
      'Created a consistent navigation system across modules and designed separate but connected experiences for administrators and employees.',
    selectedWork: [
      'Designed employee time logging, calendar views, and worklog import flows.',
      'Redesigned payroll, reimbursement, leave, and invoice workflows around shared data.',
      'Built employee management, rate cards, and reporting tools for admins.',
    ],
    responsibilities: [
      'Led the overall product design from discovery to delivery.',
      'Conducted stakeholder and user interviews to gather requirements and validate workflows.',
      'Designed the full product UI, UX, and design system.',
      'Created mockups and interactive prototypes for reviews and demos.',
      'Contributed to frontend implementation and collaborated closely with PM and QA during testing.',
    ],
    caseStudySections: [
      {
        title: 'Problem',
        body: 'Core operations were spread across Jira, Confluence, spreadsheets, and third-party tools, which made payroll, reimbursements, leave, invoicing, and time tracking slow, inconsistent, and hard to trust.',
      },
      {
        title: 'Responsibilities',
        items: [
          'Led the overall product design from discovery to delivery.',
          'Conducted stakeholder and user interviews to gather requirements and validate workflows.',
          'Designed the full product UI, UX, and design system.',
          'Created mockups and interactive prototypes for reviews and demos.',
          'Contributed to frontend implementation and collaborated closely with PM and QA during testing.',
        ],
      },
      {
        title: 'Key Challenges',
        items: [
          'Keeping rule-heavy workflows usable, from payroll to project-based time tracking.',
          'Replacing long-standing habits with a system people would trust enough to use daily.',
        ],
      },
      {
        title: 'Design Decisions',
        items: [
          'Created one consistent navigation system across every module.',
          'Designed separate but connected admin and employee experiences so each role saw the right tools.',
          'Restructured payroll, reimbursements, and invoicing into clearer verification, approval, and review flows.',
          'Established reusable patterns for tables, forms, dialogs, and status indicators to reduce the learning curve.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'Moved day-to-day operations out of scattered tools and into a single admin system.',
          'Cut down on manual assembly work for payroll and invoice preparation.',
          'Made it easier to review time logs, leave, and employee activity without jumping between systems.',
          'Helped admins spot incomplete logs and missing entries sooner.',
        ],
      },
    ],
    caseStudyTools: [
      'ChatGPT',
      'Figma',
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'SCSS',
      'Redux Toolkit',
      'React Query',
      'PostgreSQL',
      'Docker',
    ],
    outcome:
      'Operations work became faster to run, easier to review, and easier to trust.',
    builderSignal:
      'Translated workflow decisions into frontend-ready screens and collaborated closely with implementation and QA as the system took shape.',
    productThinking:
      'Reframed scattered payroll, leave, invoicing, and time-log tasks as one connected operations product with role-specific experiences.',
    outcomeSignal:
      'Made everyday admin work more reliable by pulling core tasks into one system with clearer review and follow-up paths.',
    gallery: [
      {
        src: '/assets/work/chronomedia/Admin Salary Data.png',
        alt: 'Chronomedia salary data',
      },
      {
        src: '/assets/work/chronomedia/Dashboard - Log History.svg',
        alt: 'Chronomedia log history',
      },
      {
        src: '/assets/work/chronomedia/Dashboard.png',
        alt: 'Chronomedia dashboard',
      },
      {
        src: '/assets/work/chronomedia/Employee.png',
        alt: 'Chronomedia employee view',
      },
      {
        src: '/assets/work/chronomedia/Projects - Project Overview.png',
        alt: 'Chronomedia project overview',
      },
      {
        src: '/assets/work/chronomedia/Projects.png',
        alt: 'Chronomedia projects',
      },
      {
        src: '/assets/work/chronomedia/Screenshot 2026-03-21 at 2.58.45 PM.png',
        alt: 'Chronomedia reimbursement view',
      },
      {
        src: '/assets/work/chronomedia/Screenshot 2026-03-21 at 2.59.38 PM.png',
        alt: 'Chronomedia admin summary',
      },
      {
        src: '/assets/work/chronomedia/screencapture-chrono-chromedia-admin-2026-03-21-10_07_35.png',
        alt: 'Chronomedia admin dashboard',
      },
      {
        src: '/assets/work/chronomedia/screencapture-chrono-chromedia-admin-payroll-2026-03-21-10_21_05.png',
        alt: 'Chronomedia payroll',
      },
      {
        src: '/assets/work/chronomedia/screencapture-chrono-chromedia-admin-paystubs-2026-03-21-10_15_54.png',
        alt: 'Chronomedia paystubs',
      },
      {
        src: '/assets/work/chronomedia/screencapture-chrono-chromedia-admin-paystubs-2026-03-21-10_17_23.png',
        alt: 'Chronomedia paystubs detail',
      },
      {
        src: '/assets/work/chronomedia/screencapture-chrono-chromedia-admin-timelog-2026-03-21-10_08_49.png',
        alt: 'Chronomedia timelog',
      },
      {
        src: '/assets/work/chronomedia/screencapture-chrono-chromedia-admin-timelog-2026-03-21-10_12_25.png',
        alt: 'Chronomedia timelog detail',
      },
      {
        src: '/assets/work/chronomedia/screencapture-chrono-chromedia-admin-timelog-2026-03-21-10_21_51.png',
        alt: 'Chronomedia timelog summary',
      },
    ],
    ctaTitle: 'Ready to upgrade internal operations?',
    ctaBody:
      'I help teams build streamlined internal tools that replace manual work and boost efficiency.',
  },
  {
    slug: 'nester',
    name: 'Nester',
    category: 'Real Estate Platform',
    metaTitle: 'Nester | Arthur Baduyen',
    metaDescription:
      'Nester case study by Arthur Baduyen covering a multi-role real estate decision platform.',
    cardImage: '/assets/work/cards/nester.jpg',
    cardAlt: 'Nester seller dashboard platform preview',
    cardSummary:
      'Real estate platform built to reveal the true cost of homeownership.',
    overview:
      'Nester is a real estate platform that shows buyers, sellers and homeowners the true cost of owning a home, through reports, comparisons and maintenance planning. I led its UI and UX design.',
    websiteUrl: 'https://nester.app/',
    problem:
      'Homebuyers and homeowners lacked a transparent way to see the real cost of a house before and after purchase, making it hard to compare homes, plan maintenance, and avoid surprise repairs.',
    heroImage: '/assets/work/nester/nester-dashboard-seller.png',
    heroAlt: 'Nester seller dashboard platform screen',
    role: 'Lead Product Designer',
    duration: 'N/A',
    focus: 'UI/UX design, full user flows, scalable design system',
    challenge:
      'The experience had to turn complex cost, repair, and maintenance data into something buyers, sellers, and owners could understand quickly.',
    approach:
      'I simplified the multi-role user flows, designed report and comparison screens, and created a scalable design system that could support different stages of homeownership.',
    selectedWork: [
      'Simplified multi-role flows across buying, selling, and owning.',
      'Designed comparison and report pages for clearer decision-making.',
      'Created a comprehensive and scalable design system.',
    ],
    responsibilities: [
      'Designed the landing page, product interface, and complete multi-role user flows.',
      'Created a scalable design system for consistent UI across the product.',
      'Designed report generation flows and report output experiences.',
    ],
    caseStudySections: [
      {
        title: 'Responsibilities',
        items: [
          'Designed the landing page, product interface, and complete multi-role user flows.',
          'Created a scalable design system for consistent UI across the product.',
          'Designed report generation flows and report output experiences.',
        ],
      },
      {
        title: 'Key Challenges',
        items: [
          'Supporting multiple user roles with different goals and workflows.',
          'Making complex property analysis approachable for users unfamiliar with technical real-estate data.',
          'Navigating stakeholder preferences that sometimes conflicted with usability best practices.',
        ],
      },
      {
        title: 'Design Decisions',
        items: [
          'Simplified multi-role user flows to reduce product complexity.',
          'Created a clear onboarding flow to guide users through property analysis.',
          'Focused on making report pages structured, readable, and easy to interpret.',
          'Improved navigation to support deep workflows without losing orientation.',
          'Used prototypes to compare competing approaches and drive alignment.',
        ],
      },
    ],
    outcome:
      'The product now gives buyers and homeowners a clearer way to compare homes, anticipate maintenance, and make decisions with the real cost of ownership in view.',
    gallery: [
      {
        src: '/assets/work/nester/nester-landing-home.png',
        alt: 'Nester landing page overview and buyer value proposition',
        display: 'longform',
      },
      {
        src: '/assets/work/nester/nester-dashboard-seller.png',
        alt: 'Nester seller dashboard and reporting workspace',
        display: 'screen',
      },
      {
        src: '/assets/work/nester/nester-dashboard-buyer.png',
        alt: 'Nester buyer dashboard and property decision workspace',
        display: 'screen',
      },
      {
        src: '/assets/work/nester/nester-buyers-v2.png',
        alt: 'Nester buyer workflow and comparison detail view',
        display: 'longform',
      },
      {
        src: '/assets/work/nester/nester-dashboard-home-owner.png',
        alt: 'Nester homeowner dashboard and maintenance planning workspace',
        display: 'screen',
      },
      {
        src: '/assets/work/nester/nester-roof.png',
        alt: 'Nester roof analysis and maintenance planning screen',
        display: 'screen',
      },
      {
        src: '/assets/work/nester/nester-owner-report-inventory.png',
        alt: 'Nester homeowner report inventory and asset planning view',
        display: 'longform',
      },
      {
        src: '/assets/work/nester/nester-landing-seller.png',
        alt: 'Nester landing page seller-focused overview',
        display: 'longform',
      },
      {
        src: '/assets/work/nester/nester-landing-owner.png',
        alt: 'Nester landing page owner-focused overview',
        display: 'longform',
      },
    ],
    ctaTitle: 'Building a data-driven service?',
    ctaBody:
      'I can help design intuitive workflows that turn complex reporting into engaging web experiences.',
  },
  {
    slug: 'harvest21',
    name: 'Harvest21',
    category: 'Support Platform',
    metaTitle: 'Harvest21 | Arthur Baduyen',
    metaDescription:
      'Harvest21 case study by Arthur Baduyen covering a missionary support platform.',
    cardImage: '/assets/work/cards/harvest21.jpg',
    cardAlt: 'Harvest21 support platform preview',
    cardSummary:
      'Global platform connecting missionaries with their supporters.',
    overview:
      'Harvest21 helps missionaries share their work and updates and receive support from people around the world. I led its design.',
    websiteUrl: 'https://info.harvest21.com/',
    problem:
      'Missionaries lacked a centralized platform that let them share their work, build visibility with potential supporters, and receive financial support in a way that felt trustworthy and easy to use. Existing solutions were fragmented, unintuitive, or not designed around missionary needs.',
    heroImage: '/assets/work/harvest21-thumb.png',
    heroAlt: 'Harvest21 platform design screens',
    role: 'Lead Product Designer',
    duration: 'N/A',
    focus: 'UI/UX design, user flows, donation workflow design',
    challenge:
      'The challenge was making a multi-role support platform intuitive enough for users with very different levels of digital literacy.',
    approach:
      'Focused on reducing friction in donation processes, enabling a mobile-first design for field work, and maintaining clear navigation patterns.',
    selectedWork: [
      'Designed clear navigation patterns across roles.',
      'Reduced friction in content sharing and donation workflows.',
      'Delivered mobile-friendly experiences for missionaries.',
    ],
    responsibilities: [
      'Designed the complete UI and UX for the platform.',
      'Created the design system used across the product.',
      'Developed wireframes, high-fidelity mockups, and interactive prototypes.',
      'Assisted with early frontend implementation to protect design-system quality.',
    ],
    caseStudySections: [
      {
        title: 'Responsibilities',
        items: [
          'Designed the complete UI and UX for the platform.',
          'Created the design system used across the product.',
          'Developed wireframes, high-fidelity mockups, and interactive prototypes.',
          'Assisted with early frontend implementation to protect design-system quality.',
        ],
      },
      {
        title: 'Key Challenges',
        items: [
          'Supporting multiple user roles while keeping the experience simple and intuitive.',
          'Designing for missionaries with different levels of technical literacy while still supporting profile, content, and donation workflows.',
        ],
      },
      {
        title: 'Design Decisions',
        items: [
          'Simplified flows across visitor, supporter, and missionary roles.',
          'Created clear navigation patterns for a multi-role platform.',
          'Designed a mobile-friendly experience for missionaries working in the field.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'Organized missionary stories, updates, and profile content into a clearer publishing model.',
          'Made the support journey feel connected to the mission story instead of like a detached form.',
          'Kept donation and sharing steps approachable for field users and less technical supporters.',
        ],
      },
    ],
    outcome:
      'Missionaries got one place to share their work and receive support, which helped missions reach a wider audience.',
    gallery: [
      {
        src: '/assets/work/harvest21/Information Architecture.png',
        alt: 'Harvest21 information architecture',
      },
      {
        src: '/assets/work/harvest21/Landing Page.jpg',
        alt: 'Harvest21 landing page',
        display: 'longform',
      },
      {
        src: '/assets/work/harvest21/Mission Agency.jpg',
        alt: 'Harvest21 mission agency page',
        display: 'longform',
      },
      {
        src: '/assets/work/harvest21/Missionary Profile.jpg',
        alt: 'Harvest21 missionary profile',
        display: 'longform',
      },
      {
        src: '/assets/work/harvest21/LoggedOut Continent - Mobile.png',
        alt: 'Harvest21 mobile map',
        display: 'screen',
      },
      {
        src: '/assets/work/harvest21/LoggedOut Continent Scroll - Mobile.png',
        alt: 'Harvest21 mobile exploration',
        display: 'screen',
      },
      {
        src: '/assets/work/harvest21/Screenshot 2026-03-21 at 3.20.37 PM.png',
        alt: 'Harvest21 donor journey',
        display: 'screen',
      },
      {
        src: '/assets/work/harvest21/Screenshot 2026-03-21 at 3.21.45 PM.png',
        alt: 'Harvest21 activity page',
        display: 'screen',
      },
    ],
    ctaTitle: 'Looking to boost community support?',
    ctaBody:
      'I create warm and engaging user experiences tailored towards community contribution and engagement.',
  },
  {
    slug: 'workrite',
    name: 'Workrite',
    category: 'Process Improvement',
    metaTitle: 'Workrite | Arthur Baduyen',
    metaDescription:
      'Workrite case study by Arthur Baduyen covering a Lean work-observation and line-balance platform.',
    cardImage: '/assets/work/cards/workrite.jpg',
    cardAlt: 'Workrite process improvement platform preview',
    cardSummary:
      'Work observation and line-balance tool for Lean design and implementation projects.',
    overview:
      'Workrite is a tool for Lean teams to run work-observation and line-balance studies, from project setup and capturing observations to comparing results and reporting.',
    websiteUrl: 'https://www.lean-logic.com/',
    problem:
      'Lean teams needed a repeatable way to run work-observation and line-balance studies without paper forms.',
    heroImage: '/assets/work/workrite-thumb.png',
    heroAlt: 'Workrite platform design screens',
    role: 'Lead Product Designer',
    duration: 'N/A',
    focus: 'Lean workflow design, observation analysis, reporting interfaces',
    challenge:
      'The challenge was keeping dense operational data, training references, and step-by-step analysis readable in one workflow.',
    approach:
      'I organized the interface around the lifecycle of a study: create the project, capture observations, compare work elements, review training references, and surface improvement opportunities in one system.',
    selectedWork: [
      'Mapped the full flow from project setup to process analysis.',
      'Designed the work-observation and line-balance screens for side-by-side comparison.',
      'Brought training and legacy materials into the product story without making the interface feel heavy.',
    ],
    responsibilities: [
      'Turned the Lean study method into a workflow that works on the shop floor.',
      'Led the UI/UX direction for the full Lean work-observation platform.',
    ],
    caseStudySections: [
      {
        title: 'Workflow Foundation',
        items: [
          'Designed the setup flow that starts a new project and defines the process context.',
          'Created reusable patterns for dense forms, tables, and step-driven workflows.',
        ],
      },
      {
        title: 'Observation and Analysis',
        items: [
          'Structured the experience around work observation, line balance, and cycle-time comparison.',
          'Designed views that made manual, machine, and walking time easier to scan.',
          'Kept the data-heavy screens readable enough for quick review in the field or office.',
        ],
      },
      {
        title: 'Training and Legacy',
        items: [
          'Used training and SOP material to connect the software to the Lean methodology.',
          'Kept older manual views in the product story so teams could compare the new system to the previous workflow.',
          'Designed iterative updates that could evolve without breaking the main study flow.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'Reduced back-and-forth when comparing manual, machine, and walking time across studies.',
          'Kept improvement follow-up tied to the same sequence that captured the observations.',
        ],
      },
    ],
    outcome:
      'Lean teams moved their studies off paper and into one repeatable digital flow.',
    gallery: [
      {
        src: '/assets/work/workrite/Work Combination.png',
        alt: 'Workrite work combination analysis screen',
      },
      {
        src: '/assets/work/workrite/Project_Process.png',
        alt: 'Workrite process configuration screen',
      },
      {
        src: '/assets/work/workrite/Work Observation.png',
        alt: 'Workrite work observation workflow screen',
      },
      {
        src: '/assets/work/workrite/eNVISION IT! - Process step removed + icons as column header.png',
        alt: 'Workrite iterative process update screen',
        display: 'longform',
      },
      {
        src: '/assets/work/workrite/image 2.png',
        alt: 'Workrite manual legacy workflow screen',
      },
      {
        src: '/assets/work/workrite/image 3.png',
        alt: 'Workrite manual legacy work combination table',
      },
    ],
    ctaTitle: 'Dealing with complex process data?',
    ctaBody:
      'I help teams turn manual operational workflows into clearer digital systems that are easier to use, repeat, and improve.',
  },
  {
    slug: 'kidough',
    name: 'Kidough',
    category: 'Financial Education',
    metaTitle: 'Kidough | Arthur Baduyen',
    metaDescription:
      'Kidough case study by Arthur Baduyen covering a kids financial learning platform.',
    cardImage: '/assets/work/cards/kidough.jpg',
    cardAlt: 'Kidough financial platform preview',
    cardSummary:
      'Allowance app that helps kids and teens learn money habits through hands-on practice.',
    overview:
      'Kidough is an allowance app where kids and teens practice managing money and parents guide them. I designed it from concept to final interface.',
    websiteUrl: 'https://kidough.org/',
    problem:
      'Families wanted kids to learn money habits through practical experience without turning it into lectures.',
    heroImage: '/assets/work/kidough-thumb.png',
    heroAlt: 'Kidough platform design screens',
    role: 'Lead Product Designer',
    duration: 'N/A',
    focus: 'UI/UX design, parent supervision workflows, educational interface',
    challenge:
      'The challenge was keeping the kid and parent flows connected while preserving a playful learning experience that still felt trustworthy to adults.',
    approach:
      'Designed split, role-specific experiences with simplified financial concepts, clear navigation, and a learning flow centered on practice rather than instruction.',
    selectedWork: [
      'Designed interactive, child-friendly financial features tied to allowance and responsibility.',
      'Created parent dashboards that made setup and oversight straightforward.',
      'Unified both roles under a clear design system and shared learning flow.',
    ],
    responsibilities: [
      'Owned the overall UI and UX direction for the platform.',
      'Created the product design system.',
      'Designed user flows for both children and parents.',
      'Developed wireframes, high-fidelity mockups, and prototypes.',
    ],
    caseStudySections: [
      {
        title: 'Problem',
        body: 'Families wanted kids to learn money habits through practical experience without turning it into lectures.',
      },
      {
        title: 'Responsibilities',
        items: [
          'Owned the overall UI and UX direction for the platform.',
          'Created the product design system.',
          'Designed user flows for both children and parents.',
          'Developed wireframes, high-fidelity mockups, and prototypes.',
        ],
      },
      {
        title: 'Key Challenges',
        items: [
          'Balancing hands-on learning for children with a setup flow that parents could trust and complete quickly.',
          'Designing two connected but distinct user experiences inside the same product.',
          'Making financial concepts feel approachable without losing the learning that comes from mistakes and responsibility.',
        ],
      },
      {
        title: 'Design Decisions',
        items: [
          'Simplified financial concepts into child-friendly interactions built around practice and responsibility.',
          'Structured financial information so it worked for both children and parents and made learning progress easy to review.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'Gave kids an allowance workflow with visible savings, goals, and consequences.',
          'Let parents guide the learning without having to micromanage every interaction.',
        ],
      },
    ],
    outcome:
      'Learning about money became hands-on practice instead of a lecture.',
    gallery: [
      {
        src: '/assets/work/kidough/Screen Shot 2022-03-22 at 1.48 2.png',
        alt: 'Kidough concept board and early product direction',
      },
      {
        src: '/assets/work/kidough/Dashboard - Parent.png',
        alt: 'Kidough parent dashboard',
      },
      {
        src: '/assets/work/kidough/Dashboard - Child.png',
        alt: 'Kidough child dashboard',
      },
      {
        src: '/assets/work/kidough/Dashboard - Child Information.png',
        alt: 'Kidough child profile and activity details',
      },
      {
        src: '/assets/work/kidough/Checking v1.png',
        alt: 'Kidough checking account view',
      },
      {
        src: '/assets/work/kidough/Goal.png',
        alt: 'Kidough goals and progress view',
      },
      {
        src: '/assets/work/kidough/Savings v3.2.png',
        alt: 'Kidough savings account view',
      },
      {
        src: '/assets/work/kidough/Wishlist.png',
        alt: 'Kidough wishlist view',
      },
      {
        src: '/assets/work/kidough/Loan Information _ Reject.png',
        alt: 'Kidough loan rejection flow',
      },
      {
        src: '/assets/work/kidough/Nav.png',
        alt: 'Kidough navigation system overview',
      },
      {
        src: '/assets/work/kidough/Characters.png',
        alt: 'Kidough mascot and character system',
      },
      {
        src: '/assets/work/kidough/Loading.png',
        alt: 'Kidough loading state sequence',
      },
    ],
    ctaTitle: 'Building an educational app?',
    ctaBody:
      'I specialize in producing role-specific application designs that emphasize learning and robust functionality.',
  },
  {
    slug: 'msp',
    name: 'MSP Photography',
    category: 'Admin System',
    metaTitle: 'MSP Photography | Arthur Baduyen',
    metaDescription:
      'MSP Photography case study by Arthur Baduyen covering an internal admin platform.',
    cardImage: '/assets/work/cards/msp.jpg',
    cardAlt: 'MSP Photography app preview',
    cardSummary:
      'Admin platform for large-scale photo management and logistics.',
    overview:
      'MSP Photography photographs schools, teams and events across Australia. I redesigned the internal admin platform its staff use to manage thousands of photos.',
    websiteUrl: 'https://www.msp.com.au/',
    problem:
      'Admins were sorting through large photo libraries across events, schools, and teams and needed faster access to specific items.',
    heroImage: '/assets/work/msp-thumb.png',
    heroAlt: 'MSP Photography design screens',
    role: 'Lead Product Designer',
    duration: 'N/A',
    focus: 'UX/UI design for internal interfaces, asset workflow optimization',
    challenge:
      'The challenge was untangling a dense information architecture without removing the tools admins still needed every day.',
    approach:
      'Simplified the navigation setup, introduced familiar layout patterns, and restructured photo management workflows into orderly sequences.',
    selectedWork: [
      'Simplified confusing navigation architecture for admins.',
      'Introduced clearer logical steps for managing large photo collections.',
      'Reduced visual clutter while maintaining core features.',
    ],
    responsibilities: [
      'Designed the UX and UI for the internal admin interface used to manage photos.',
      'Simplified workflows for organizing and managing image assets.',
      'Created high-fidelity UI mockups and prototypes.',
      'Worked with stakeholders to refine features and improve usability.',
    ],
    caseStudySections: [
      {
        title: 'Responsibilities',
        items: [
          'Designed the UX and UI for the internal admin interface used to manage photos.',
          'Simplified workflows for organizing and managing image assets.',
          'Created high-fidelity UI mockups and prototypes.',
          'Worked with stakeholders to refine features and improve usability.',
        ],
      },
      {
        title: 'Key Challenges',
        items: [
          'Untangling a complex information architecture built around large photo volumes and many organizing variables.',
          'Keeping all required tools accessible while making the system easier to navigate.',
        ],
      },
      {
        title: 'Design Decisions',
        items: [
          'Simplified the navigation structure to reduce confusion in the admin interface.',
          'Introduced familiar UI patterns to improve usability and shorten the learning curve.',
          'Reorganized photo-management tasks into clearer logical steps.',
          'Reduced visual clutter and improved content hierarchy.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'Reduced training overhead by making the interface easier to learn and revisit.',
        ],
      },
    ],
    outcome:
      'Admins find and act on photos in large libraries with less digging.',
    gallery: [
      {
        src: '/assets/work/msp/Franchise - Photography.png',
        alt: 'MSP franchise photography',
      },
      { src: '/assets/work/msp/MSP Portal Logo 1.svg', alt: 'MSP portal logo' },
      {
        src: '/assets/work/msp/Photography - Others - Select Photo.png',
        alt: 'MSP photo selection',
      },
      {
        src: '/assets/work/msp/Photography - Others- Empty State.png',
        alt: 'MSP empty state',
      },
      { src: '/assets/work/msp/Photography - Others.png', alt: 'MSP photo listing' },
      {
        src: '/assets/work/msp/School Admin - Manage Users.png',
        alt: 'MSP manage users',
      },
    ],
    ctaTitle: 'Need an intricate admin tool simplified?',
    ctaBody:
      'I redesign internal platforms to strip away clutter and emphasize optimal workflows.',
  },
];
