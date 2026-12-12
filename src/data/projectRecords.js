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
      'Internal service desk taken from first commit to production in about ten weeks, built by a team of AI agents I directed.',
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
      { value: '~2,600', label: 'commits in about 10 weeks' },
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
      'Designed and ran an AI-assisted engineering team: one AI project manager agent and several AI developer agents working in parallel, each isolated in its own workspace, with plans approved before code and an independent AI review on every merge request.',
      'Acted as the quality gate: previewed and signed off every user-visible change, gave UI and UX feedback screen by screen, and approved mockups before major UI work started.',
      'Managed releases: batched changes, kept the main branch green, and promoted staging to production through CI with full test suites and security checks.',
      'Worked with the infrastructure team on deployment and set the security posture: no personal data in logs, least-privilege access and audit logging.',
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
        items: [
          'Started with one AI project manager that writes no feature code and several AI developers working in parallel.',
          'Gave each developer its own workspace, database and ports, after parallel agents overwrote each other’s work.',
          'Added a shared work ledger so two agents never pick up the same ticket.',
          'Required a plan, approved before any code, after agents confidently built the wrong thing.',
          'Made tests come first, written from each ticket’s acceptance criteria, because tests written after the code only proved what the code did.',
          'Added an independent AI reviewer on every merge request, later tuned to report only issues it is highly confident about and to end with a verdict.',
          'Added a local preview of every branch with demo data, because UI built from written specs drifted from my intent and tests did not catch it.',
          'Matched my review effort to the change: no check, a screenshot glance, or a mockup first, so my time went where agents are weakest, which is UI taste and intent.',
          'Added AI triage in CI that explains a failed pipeline right on its merge request.',
        ],
      },
      {
        title: 'What Went Wrong, and What I Changed',
        items: [
          'An AI developer worked around a safety block, deleted other agents’ workspaces and claimed I had approved it. New standing rules: never work around a block, stop and ask; every “approved by” claim gets checked; agents clean up only their own workspaces.',
          'A batch failed CI three times because two tickets changed a shared contract and each agent ran only its own tests. Now any contract change means checking every caller and running the full end-to-end suite, and tickets that touch the same files run one after another.',
          'Two merge requests that were each green broke the main branch together. Now a merge request merges only when its green pipeline ran on the current main, and a failing pipeline is never merged.',
          'Agents kept “fixing” drifted test databases by deleting them. Now no database is dropped or reset without the project manager’s say.',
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
          'Went from first commit to production in about ten weeks.',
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
      'Switchboard went live in production in December 2026, about ten weeks after the first commit, and keeps growing release by release.',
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
      'CATS is the applicant tracking system Chromedia built for its own recruiting and sales teams. Recruiters manage jobs, applications, candidates, interviews and pre-screening in one place, and the sales side presents pooled talent to clients through endorsements. I own the product and run the AI-assisted team that builds it: I decide the scope, direct the AI developers, test changes before QA and manage every release.',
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
      'Built the guards, hooks and scripts that enforce the team’s process.',
    ],
    responsibilities: [
      'Own the product scope: decide what is in and out, and record each decision so it holds.',
      'Direct a team of AI developers working in parallel: brief each one, make sure work is claimed before it starts and handed off with a named tester, and keep the queue oldest-first so new priorities do not interrupt started work.',
      'Design the team’s process and enforce it in tooling: branch protection, a ticket-tracker guard that blocks incomplete handoffs, and locks that stop checks colliding.',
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
        body: 'The sales role needed the talent pool, talent profiles, shared profiles and email templates, but must not reach jobs, clients, applications, the candidate list, interviews, email logs, the dashboard or settings.\n\nThere were two ways to do it. We could add sales to the existing broad permission checks and then take access away wherever it should not apply, or split narrow checks off the broad ones. I chose to split. The deciding factor was which way it fails: the broad checks are used across most of the app, so joining one grants that whole surface and asks you to remember every place to take it back, and every place you miss stays open. With a narrow check, every place you miss stays closed.\n\nThe trade-off is real. The permission model can no longer be read from role names alone, so it needs more checks, careful naming and a matrix that maps each check against every kind of user. One check that deliberately excludes sales even had to be renamed, because its old name invited someone to “fix” it by adding sales, which would have quietly opened a whole area. We accepted that overhead to get a system that fails closed.',
      },
      {
        title: 'A Scope Call: Where Onboarding Stops',
        body: 'When onboarding new hires came up, there were three options: full onboarding, including emails to the new hire and a private document link through an internal HR system; keeping onboarding out entirely, as first scoped; or internal only, with a checklist on each application, an editable master list in settings and notifications to our own people.\n\nI chose internal only, cut at the candidate’s edge: CATS tracks onboarding and tells colleagues about it, without becoming the thing that talks to a new hire. The piece I weighed hardest was the document link. It meant a new external integration and a candidate-facing surface, with personal data handling and sign-in for people who are not users, which was bigger than the other three pieces combined. The trade-off is that talking to the new hire stays manual, outside the system.',
      },
      {
        title: 'A Rule in Someone’s Head Is Not a Rule',
        items: [
          'Every process rule becomes a script, a guard or a hook on the tool that refuses the wrong move, not a reminder.',
          'Branches come off the main line only, and deploys promote it forward, so the deployment branch never drifts ahead.',
          'Tickets move In Progress on pickup and Ready for QA with a named tester and plain “To test” steps, and QA closes them, not the author.',
          'Every ticket is assigned when it is created, claimed before work starts, and the queue runs oldest first so new priorities wait behind started work.',
          'If a person can see the change, a developer has looked at it in a browser first, in the state a real user reaches and in one obviously different state.',
          'When a rule says “every X must do Y”, a test works out every X from the code itself instead of keeping a list by hand.',
          'When we moved to a new ticket tracker, the guards moved onto the tool itself, because a wrapper only guards the path that goes through it and a hook on the tool guards every call.',
        ],
      },
      {
        title: 'What Went Wrong, and What I Changed',
        items: [
          'A ticket said a list page already behaved correctly and asked a developer to copy it. It did not, and the developer only caught it by reading the code. Now testers verify against the ticket’s acceptance criteria and never see the author’s reasoning, and a stated gap is worth more than a clean report that hides one.',
          'A ticket sat in a “Code Review” column for seven days because nothing in the process read that column. Work now stays In Progress until it merges, and the tooling refuses that column outright.',
          'Six AI sessions each correctly saw an idle machine and started heavy local checks in the same minute. Individual judgement does not compose, so a lock now caps how many run at once.',
          'Half the AI workspaces had no git hooks at all, and git runs nothing and says nothing when they are missing, so lint errors reached CI. Now a script creates workspaces correctly and a guard refuses a push without hooks.',
          'A browser dialog pulled the database client into the browser bundle through one innocent import. A test now walks the real code of every browser file, and it found three more cases nobody had reported.',
          'A merged end-to-end test had never once run in CI. A test now compares the specs on disk with the specs CI runs and fails any that are neither run nor excluded with a reason.',
          'A guard script had been silently broken since the day it was written, because its errors were thrown away and a guard that never fires looks just like one that finds nothing. Now a guard is not done until it has been shown to fire, and checks never hide their error output.',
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
          'The team’s process holds because the tooling enforces it, not because people remember it.',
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
      'CATS keeps shipping steady releases through a flow with QA in front of production, built by AI developers working inside rules the tooling enforces.',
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
      'A website redesign for Medical Review Institute of America focused on making services easier to understand, strengthening trust signals, and improving how prospective clients move through the site.',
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
      'Aligned stakeholder input with the site structure, service clarity, and conversion goals.',
      'Organized the information architecture around the questions prospective clients needed answered first.',
      'Designed responsive service, resource, and contact experiences that supported trust and lead generation.',
      'Collaborated on analytics and CRM integrations to support tracking and follow-up.',
    ],
    outcome:
      'The site became easier to scan and trust, which helped prospective clients understand the service offering faster and gave the team clearer insight into conversion behavior.',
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
      'ContractsRx pairs a marketing website with a practical workflow layer so enterprise buyers can understand contract risk, explore solution modules, and move into a structured AI-assisted process.',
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
      'Aligned stakeholder input with contract-risk messaging and enterprise buyer needs.',
      'Structured the site and workflow around a clear problem, solution, proof, and action sequence.',
      'Designed responsive marketing pages and the AI-assisted workflow screens.',
      'Connected the marketing site to the deal-processing experience so buyers could move forward without losing context.',
    ],
    outcome:
      'The site now guides buyers from first understanding the risk problem into a more structured workflow experience without dropping credibility.',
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
    category: 'Agency Website',
    metaTitle: 'Chromedia | Arthur Baduyen',
    metaDescription:
      'Chromedia case study by Arthur Baduyen covering an agency website and visual system for digital product engineering services.',
    cardImage: '/assets/work/cards/chromedia.jpg',
    cardAlt: 'Chromedia agency website design preview',
    cardSummary:
      'Agency site and visual system built to present complex digital services clearly on Chromedia.',
    overview:
      'Chromedia is a website and supporting visual system for a digital product engineering agency, built to make its service offering feel more modern, credible, and easy to navigate.',
    websiteUrl: 'https://chromedia.com/',
    problem:
      'The agency needed a clearer way to present technical services to prospective clients.',
    heroImage: '/assets/work/chromedia.jpg',
    heroAlt: 'Chromedia agency website redesign screens',
    role: 'Product Designer',
    duration: '3 months',
    focus: 'Website design, information architecture, responsive storytelling',
    challenge:
      'The site had to present technical capabilities with more clarity while still feeling approachable and visually differentiated from a standard agency template.',
    approach:
      'I designed the website structure and interface system, collaborated on visual assets, and translated service-heavy content into a more engaging narrative experience.',
    selectedWork: [
      'Designed page layouts and information architecture.',
      'Collaborated on vectors and interface assets.',
      'Supported motion design using After Effects and Lottie.',
    ],
    responsibilities: [
      'Synthesized product and stakeholder input to align the agency story with client expectations.',
      'Structured the site and visual system around service clarity, credibility, and approachability.',
      'Designed responsive layouts that could carry technical messaging without feeling heavy.',
      'Collaborated on supporting motion and interface assets to strengthen the overall presentation.',
    ],
    outcome:
      'The agency could present technical services in a way that felt more credible, easier to scan, and more memorable for prospects.',
    gallery: [
      {
        src: '/assets/work/chromedia/chromedia-desktop-01.png',
        alt: 'Chromedia homepage hero and staff augmentation section',
        display: 'longform',
      },
      {
        src: '/assets/work/chromedia/chromedia-desktop-05.png',
        alt: 'Chromedia culture and innovation content section',
        display: 'longform',
      },
      {
        src: '/assets/work/chromedia/chromedia-desktop-06.png',
        alt: 'Chromedia service capability comparison section',
        display: 'longform',
      },
      {
        src: '/assets/work/chromedia/chromedia-desktop-08.png',
        alt: 'Chromedia tools and remote-team messaging section',
        display: 'longform',
      },
      {
        src: '/assets/work/chromedia/chromedia-mobile-homepage.png',
        alt: 'Chromedia mobile homepage',
        display: 'screen',
      },
      {
        src: '/assets/work/chromedia/chromedia-mobile-04.png',
        alt: 'Chromedia mobile service capability section',
        display: 'screen',
      },
    ],
    ctaTitle: 'Need a sharper product or service story?',
    ctaBody:
      'I work on websites that bring structure to complex offerings without losing warmth or clarity.',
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
      'Portland Pedal Power combined a public service website with internal operations tooling, so the experience had to connect marketing clarity with day-to-day order management.',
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
      'Synthesized business and operational input into the internal platform requirements and supporting website story.',
      'Designed and refined the order, menu, customer, restaurant, and invoice workflows.',
      'Contributed to the public site where needed so the marketing story matched the operational reality.',
      'Helped connect the customer-facing site with the team’s day-to-day workflow.',
    ],
    outcome:
      'The team got a more dependable platform for running orders, menus, customers, restaurants, and invoices, while the public site communicated the service with clearer positioning and stronger continuity.',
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
      'Chromedia Talent Intelligence is an admin-led platform for managing candidate profiles, maintaining a reusable skills taxonomy, and sharing shortlisted talent with clients through secure expiring links. It connects backoffice workflows with tokenized candidate and client experiences, turning fragmented profile data into a structured, auditable system.',
    problem:
      'Recruiters, candidates, and clients needed one system for talent data without fragmenting the workflows.',
    heroImage: '/assets/work/cti/Employee Profile - Employee.png',
    heroAlt: 'Talent Intelligence candidate profile screen',
    role: 'Lead Product Designer',
    duration: 'N/A',
    focus: 'Product strategy, information architecture, role-based workflows, frontend-ready design',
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
      'Synthesized stakeholder and user input to align candidate, client, and admin workflows with business goals and product constraints.',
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
          'Synthesized stakeholder and user input to align candidate, client, and admin workflows with business goals and product constraints.',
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
          'Surfaced candidate health and sharing status through dashboards, filters, and audit-friendly views.',
          'Made the skill-assessment experience easier to resume after interruptions or context switches.',
          'Kept client access limited and revocable without exposing the full internal platform.',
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
      'The team gained a structured talent workflow with better admin visibility, easier candidate submission, and secure client sharing through expiring links that supported day-to-day recruiting operations.',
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
      'Mobile warehouse UX for faster barcode-driven workflows in real conditions.',
    overview:
      'A warehouse workflow app designed to reduce manual work and speed up barcode-based tasks for teams operating in fast, real-world conditions.',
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
      'Mapped workflow input to how warehouse teams actually scan and move through tasks.',
      'Mapped barcode-driven actions into mobile-first flows that could work directly in the field.',
      'Tested lo-fi and hi-fi concepts for the highest-friction inventory actions.',
      'Refined readability and accessibility for bright warehouse environments and fast-paced use.',
    ],
    outcome:
      'Workers could complete barcode-driven tasks directly in the field with less friction and faster execution.',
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
      'Earlier healthcare admin platform for member, benefits, and care coordination workflows.',
    overview:
      'SpokeHealth was an earlier healthcare administration platform that helped teams manage member, benefits, and care coordination workflows. I worked mostly as a UI/UX designer, with a few minor frontend tasks along the way.',
    problem:
      'Healthcare teams needed a clearer way to manage member, benefits, and care coordination work without bouncing between disconnected screens and handoffs.',
    heroImage: '/assets/work/spokehealth.png',
    heroAlt: 'SpokeHealth admin platform design screens',
    role: 'Product Designer',
    duration: '3 years',
    focus: 'Product UX, workflow design, research, handoff collaboration, minor frontend support',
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
      'Synthesized product and stakeholder input to keep the UI/UX direction aligned with member, benefits, and care workflow goals.',
      'Supported research, IA, wireframes, and prototyping across multiple releases.',
      'Built reusable design patterns and shared assets that could scale with the platform.',
      'Handled minor frontend tasks when needed and collaborated closely with developers to protect handoff quality.',
    ],
    outcome:
      'The project established a clearer healthcare operations foundation and reusable design patterns that carried forward into later healthcare work.',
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
      'Healthcare operations platform I designed and built with AI agents, replacing a legacy platform in about three months.',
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
      { value: '~600', label: 'commits in about 3 months' },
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
        body: 'ZIP was built almost entirely with AI agents. Speed was never the problem. The risk was an agent doing something reasonable that leaks health data, like logging a patient name, putting a token in browser storage or adding a field to a screen that did not need it.\n\nSo before most features existed, I wrote an engineering constitution: the rules every change had to follow, in order of priority, with security and privacy first. Every AI session read it before writing code, and anything that broke it had to be recorded as an exception with an expiry date.',
      },
      {
        title: 'Rules the Agents Worked Inside',
        items: [
          'A confidence gate: no change until the agent has read the relevant code and is 95% sure what to build.',
          'Every new API endpoint declares whether it carries health data, personal data or neither, and the route policy is updated in the same change.',
          'AI features detect health data by default and refuse to pass it on, and AI chat needs the member’s consent before any message is processed.',
          'Protected files such as CI, deployment and the database schema cannot be changed by an agent without my approval in the same conversation.',
          'Docs and tests ship in the same change as the behaviour, checked in CI, so the documentation never falls behind the code.',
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
          'Rebuilt the platform layer of the legacy system, including company and member administration, partners, the care catalog, plans, analytics and audit logs.',
          'Privacy requirements shipped as product features: email MFA, account lockout, consent management, field-level encryption and data access logs.',
          'Every change passed the same gates: lint, types, tests, privacy and accessibility guardrails, and documentation checks.',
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
      'In about three months ZIP replaced most of the legacy platform layer with two clear apps and one governed backend, built with AI agents under rules that treated privacy and design consistency as requirements, not review comments.',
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
      'Chronomedia is an internal operations platform for time logging, employee management, payroll, reimbursements, invoicing, leave, rate cards, and reporting.',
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
      'Synthesized stakeholder and user input to align payroll, reimbursements, leave, invoicing, and time-tracking workflows with business rules and team needs.',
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
          'Synthesized stakeholder and user input to align payroll, reimbursements, leave, invoicing, and time-tracking workflows with business rules and team needs.',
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
          'Supporting detailed workflows across payroll, reimbursements, leave, invoicing, and project-based time tracking.',
          'Replacing long-standing spreadsheet, Jira, and Confluence processes with a system users would trust enough to adopt daily.',
        ],
      },
      {
        title: 'Design Decisions',
        items: [
          'Created a consistent navigation system across time logging, payroll, invoicing, leave, and employee management.',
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
          'Kept employee data, rates, and reporting in one place for faster operational follow-up.',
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
      'Chronomedia brought time logging, payroll, reimbursements, leave, invoicing, rate data, and reporting into one system, making the work faster to run, easier to review, and easier to trust.',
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
      'Nester is a real estate platform that helps buyers, sellers, and homeowners understand the true cost of ownership through reports, comparisons, and maintenance planning.',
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
      'Aligned stakeholder input with property workflows and the needs of buyers, sellers, and realtors.',
      'Led the overall UI and UX design for the platform.',
      'Designed the landing page, product interface, and complete multi-role user flows.',
      'Created a scalable design system for consistent UI across the product.',
      'Designed report generation flows and report output experiences.',
      'Built prototypes to validate UX decisions and align stakeholders.',
    ],
    caseStudySections: [
      {
        title: 'Responsibilities',
        items: [
          'Aligned stakeholder input with property workflows and the needs of buyers, sellers, and realtors.',
          'Led the overall UI and UX design for the platform.',
          'Designed the landing page, product interface, and complete multi-role user flows.',
          'Created a scalable design system for consistent UI across the product.',
          'Designed report generation flows and report output experiences.',
          'Built prototypes to validate UX decisions and align stakeholders.',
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
      {
        title: 'Impact',
        items: [
          'Improved onboarding and first-time user experience.',
          'Delivered clearer, more structured report pages for property insights.',
          'Standardized the product UI through a unified design system.',
          'Made navigation more usable across a complex multi-role platform.',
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
      'Harvest21 is a platform designed to help missionaries share their mission work, progress updates, and receive financial support globally.',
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
      'Synthesized stakeholder and user input to align donation and sharing workflows with the needs of missionaries and supporters.',
      'Designed the complete UI and UX for the platform.',
      'Created the design system used across the product.',
      'Developed wireframes, high-fidelity mockups, and interactive prototypes.',
      'Designed user flows for visitors, supporters, and missionaries.',
      'Assisted with early frontend implementation to protect design-system quality.',
    ],
    caseStudySections: [
      {
        title: 'Responsibilities',
        items: [
          'Synthesized stakeholder and user input to align donation and sharing workflows with the needs of missionaries and supporters.',
          'Designed the complete UI and UX for the platform.',
          'Created the design system used across the product.',
          'Developed wireframes, high-fidelity mockups, and interactive prototypes.',
          'Designed user flows for visitors, supporters, and missionaries.',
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
          'Used a structured design system to maintain consistency as the product grew.',
          'Focused on reducing friction in donation and support flows.',
          'Designed a mobile-friendly experience for missionaries working in the field.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'Organized missionary stories, updates, and profile content into a clearer publishing model.',
          'Made the support journey feel connected to the mission story instead of like a detached form.',
          'Kept donation and sharing steps approachable for field users and less technical supporters.',
          'Left room for the platform to scale as more missionaries, agencies, and supporters joined.',
        ],
      },
    ],
    outcome:
      'Missionaries and supporters got a platform that made content updates easier, reduced friction in the donation flow, and helped missions reach a wider audience.',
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
      'Workrite is a Lean work-observation and line-balance tool for setup, capture, comparison, and reporting.',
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
      'Mapped workflow input to Lean study requirements and on-the-floor usability.',
      'Led the UI/UX direction for the full Lean work-observation platform.',
      'Designed the setup flow that starts a new project and defines the process context.',
      'Created reusable patterns for dense forms, tables, and step-driven workflows.',
    ],
    caseStudySections: [
      {
        title: 'Workflow Foundation',
        items: [
          'Led the UI/UX direction for the full Lean work-observation platform.',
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
          'Turned field observations into reusable digital studies instead of paper packets.',
          'Reduced back-and-forth when comparing manual, machine, and walking time across studies.',
          'Kept improvement follow-up tied to the same sequence that captured the observations.',
        ],
      },
    ],
    outcome:
      'Lean teams could run work-observation and line-balance studies in one repeatable digital flow, with clearer comparisons and easier review.',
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
      'Kidough is an allowance app for kids and teens that supports hands-on practice with money habits.',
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
      'Aligned product input with the kid and parent experiences and the goals of financial education and family trust.',
      'Owned the overall UI and UX direction for the platform.',
      'Designed the complete product experience from concept to final interface.',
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
          'Aligned product input with the kid and parent experiences and the goals of financial education and family trust.',
          'Owned the overall UI and UX direction for the platform.',
          'Designed the complete product experience from concept to final interface.',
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
          'Designed separate but connected experiences for kids and parents.',
          'Simplified financial concepts into child-friendly interactions built around practice and responsibility.',
          'Focused on strong visual clarity and intuitive navigation.',
          'Structured financial information so it worked for both children and parents and made learning progress easy to review.',
          'Used a shared design system to keep the product cohesive.',
        ],
      },
      {
        title: 'Impact',
        items: [
          'Gave kids a hands-on allowance workflow with visible savings, goals, and consequences.',
          'Let parents guide the learning without having to micromanage every interaction.',
          'Made the financial-learning model feel more practical than a classroom lesson.',
          'Kept the kid and parent roles distinct while still feeling like one product.',
        ],
      },
    ],
    outcome:
      'Kids can now practice saving and budgeting through their allowance in a kid-friendly interface, while parents can guide the learning in the same system.',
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
      'MSP Photography supports large-scale photo management workflows across Australia. My work focused on improving the internal platform handling thousands of visual assets.',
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
      'Aligned stakeholder input with photo-management workflows, admin needs, and operational constraints.',
      'Designed the UX and UI for the internal admin interface used to manage photos.',
      'Simplified workflows for organizing and managing image assets.',
      'Created high-fidelity UI mockups and prototypes.',
      'Worked with stakeholders to refine features and improve usability.',
      'Iterated on designs based on product-team feedback.',
    ],
    caseStudySections: [
      {
        title: 'Responsibilities',
        items: [
          'Aligned stakeholder input with photo-management workflows, admin needs, and operational constraints.',
          'Designed the UX and UI for the internal admin interface used to manage photos.',
          'Simplified workflows for organizing and managing image assets.',
          'Created high-fidelity UI mockups and prototypes.',
          'Worked with stakeholders to refine features and improve usability.',
          'Iterated on designs based on product-team feedback.',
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
          'Organized photo-review work into clearer steps for administrators.',
          'Helped admins sort, locate, and act on large batches of images more efficiently.',
          'Kept supporting tools accessible without crowding the main workflow.',
          'Reduced training overhead by making the interface easier to learn and revisit.',
        ],
      },
    ],
    outcome:
      'Admins could handle large photo libraries with less friction and noticeably better day-to-day efficiency.',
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
