export const pipelineSteps = [
  {
    owner: 'AI project manager',
    title: 'Ticket',
    body: 'Work starts as a ticket with acceptance criteria. The AI project manager assigns it to a free developer.',
  },
  {
    owner: 'AI developer, approved by me',
    title: 'Plan',
    body: 'The developer reads the code and writes a plan. Nothing gets built until the plan is approved, because an agent will build the wrong thing with total confidence.',
  },
  {
    owner: 'AI developer',
    title: 'Tests first',
    body: 'Tests are written from the acceptance criteria before the code, so they check what the ticket asked for rather than what the code happens to do.',
  },
  {
    owner: 'AI developer',
    title: 'Build',
    body: 'The developer builds in an isolated workspace, so several agents can work in parallel without stepping on each other.',
  },
  {
    owner: 'AI reviewer',
    title: 'Review',
    body: 'An independent AI reviewer reads the merge request and reports only what it is confident about. Findings go back to the developer, not into a backlog.',
  },
  {
    owner: 'CI pipeline',
    title: 'Checks',
    body: 'The full test suites and security checks run. A failing pipeline never merges, and the tooling blocks anything that skipped a step.',
  },
  {
    owner: 'Me',
    title: 'Sign-off',
    body: 'If a person can see the change, I click through it on a local preview with demo data and check it against the design rules before it ships.',
  },
  {
    owner: 'AI project manager, approved by me',
    title: 'Release',
    body: 'Changes go to QA first, then production, with release notes written as they ship. The decision behind the change is already on record.',
  },
];

export const approachContent = {
  title: 'How I build products with AI',
  summary:
    'On my recent products I lead the product and the AI team that builds it: deciding what to build, designing how the team works, and signing off what ships. These are the principles behind Switchboard and CATS.',
  metaDescription:
    'How Arthur Baduyen designs products and leads AI-assisted teams: written decisions, checks on every change, process rules enforced in tooling, and design sign-off on what ships.',
  sections: [
    {
      title: 'The team',
      items: [
        'An AI project manager coordinates the work and writes no feature code.',
        'Several AI developers work in parallel, each isolated so their work never collides.',
        'I make the product calls, brief the team and decide what ships, the way I would lead a small development team.',
      ],
    },
    {
      title: 'Decisions get written down',
      body: 'Every product and technical decision is recorded with the options and the reason, so it still holds when the next agent picks up the work. CATS has 142 of these records and Switchboard 31.',
    },
    {
      title: 'Every change is checked before it reaches me',
      items: [
        'A plan is approved before any code is written.',
        'Tests come first, written from the ticket’s acceptance criteria.',
        'An independent AI reviewer and the CI pipeline check every change.',
        'If a person can see the change, I click through it myself before it ships.',
      ],
    },
    {
      title: 'A rule in someone’s head is not a rule',
      body: 'Reminders do not survive a team of agents working in parallel, so every process rule becomes tooling that refuses the wrong move. And a new check is not done until it has been shown to catch something, because a check that never fires looks exactly like one that finds nothing.',
    },
    {
      title: 'Individual judgement does not compose',
      body: 'Six AI sessions once each correctly saw an idle machine and started heavy checks in the same minute. Every decision was right on its own and wrong together. So anything that can collide is coordinated by the system, not left to each agent.',
    },
    {
      title: 'Where I spend my attention',
      body: 'Agents are weakest at taste and intent, so that is where my time goes.',
      items: [
        'I match review effort to the change: no check, a screenshot glance, or a mockup approved before work starts.',
        'Design rules are written so each one can be answered yes or no for any screen. Does the user have to think? Does colour mark only what needs doing? Is this the fewest steps?',
        'Feedback goes one screen at a time, and each fix changes exactly what I pointed at, nothing else.',
      ],
    },
    {
      title: 'What it delivers',
      items: [
        'Switchboard went from first commit to production in about ten weeks.',
        'CATS shipped 19 releases between August and October 2026, with QA in front of production.',
        'ZIP, a healthcare platform built with AI before I split agents into roles, replaced most of a legacy platform in about three months under privacy and accessibility checks that block a merge.',
      ],
    },
  ],
};
