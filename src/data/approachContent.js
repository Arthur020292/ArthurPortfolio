export const approachContent = {
  title: 'How I build products with AI',
  summary:
    'On my recent products, AI agents write most of the code. My job is everything around it: deciding what to build, designing the process the agents work inside, and signing off what ships. This is how that works on Switchboard and CATS.',
  metaDescription:
    'How Arthur Baduyen designs products and leads AI-assisted teams: an AI project manager and parallel AI developers, written decisions, layered verification, process rules enforced in tooling, and design sign-off on every change.',
  sections: [
    {
      title: 'The team',
      items: [
        'One AI project manager coordinates the work and writes no feature code.',
        'Several AI developers work in parallel, each in its own workspace with its own database and ports, so their work never collides.',
        'A shared work ledger shows who is on what. Every ticket is claimed before work starts, and the queue runs oldest first so new priorities wait behind started work.',
        'I make the product calls, brief the team and decide what ships, the way I would lead a small development team.',
      ],
    },
    {
      title: 'Decisions get written down',
      body: 'Every product and technical decision is recorded as an architecture decision record, with the options and the reason, so it still holds when the next agent picks up the work. CATS has 142 of them and Switchboard 31.',
    },
    {
      title: 'Every change is checked before it reaches me',
      items: [
        'A plan is approved before any code is written, because agents will otherwise build the wrong thing confidently.',
        'Tests come first, written from the ticket’s acceptance criteria, because tests written after the code only prove what the code does.',
        'An independent AI reviewer checks every merge request and reports only what it is confident about.',
        'CI runs the full test suites and security checks, and a failing pipeline is never merged.',
        'Testers verify against the acceptance criteria, never the author’s description of the work.',
        'If a person can see the change, I click through it myself on a local preview with demo data before it ships.',
      ],
    },
    {
      title: 'A rule in someone’s head is not a rule',
      body: 'Reminders do not survive a team of agents working in parallel, so every process rule becomes tooling that refuses the wrong move.',
      items: [
        'Guards and hooks block an incomplete handoff, a skipped tester or a push from a workspace without its checks.',
        'A hook on the tool guards every call, while a wrapper only guards the path that goes through it.',
        'When a rule says “every X must do Y”, a test works out every X from the code instead of keeping a list by hand.',
        'A new guard is not done until it has been shown to fire, because a guard that never fires looks exactly like one that finds nothing.',
      ],
    },
    {
      title: 'Individual judgement does not compose',
      body: 'Six AI sessions once each correctly saw an idle machine and started heavy checks in the same minute. Every decision was right on its own and wrong together. The same thing happens when two merge requests that are each green break the main branch once combined.',
      items: [
        'Locks cap how many heavy checks run at once.',
        'A merge request merges only when its green pipeline ran on the current main branch.',
        'Tickets that touch the same files run one after another, not in parallel.',
      ],
    },
    {
      title: 'Where I spend my attention',
      body: 'Agents are weakest at taste and intent, so that is where my time goes.',
      items: [
        'I match review effort to the change: no check, a screenshot glance, or a mockup approved before work starts.',
        'Design rules are written so each one can be answered yes or no for any screen. Does the user have to think? Does colour mark only what needs doing? Is this the fewest steps?',
        'Feedback goes one screen at a time, and I fix exactly what I point at instead of moving things around.',
      ],
    },
    {
      title: 'What it delivers',
      items: [
        'Switchboard went from first commit to production in about ten weeks.',
        'CATS shipped 43 releases between July and December 2026, with QA in front of production.',
        'ZIP, a healthcare platform built with AI before I split agents into roles, replaced most of a legacy platform in about three months under privacy and accessibility checks that block a merge.',
      ],
    },
  ],
};
