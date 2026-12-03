import type { Lesson, ResourceTemplate } from '@/types/course'

export const lessons: Lesson[] = [
  {
    id: 'reality-before-aspirations', number: 1, week: 'Week 01', phase: 'Discover',
    title: 'Reality before aspirations', subtitle: 'Turn “I want a better job” into a viable search brief.',
    duration: '45 min + fieldwork', outcome: 'A clear search brief with constraints, preferences, and a realistic weekly rhythm.',
    concept: 'Autonomous motivation',
    conceptDescription: 'A goal is easier to sustain when you choose it for your own reasons. Separate what you want from what status, fear, or other people say you should want.',
    sections: [
      { heading: 'A dream job still has to work in real life', paragraphs: [
        'A fulfilling role that fails your essential financial, health, location, or caregiving needs is not yet a viable role. Start with reality so that exploration remains ambitious without becoming disconnected from your life.',
        'Your aim is not a flawless forever job. It is a strong next chapter: work that fits this stage of life, uses meaningful strengths, meets essential constraints, and creates future options.'
      ], callout: 'The goal is not to lower your ambition. It is to give your ambition a structure that can survive contact with reality.' },
      { heading: 'Use three different kinds of criteria', paragraphs: ['Most search confusion comes from mixing facts, preferences, and untested assumptions. Keep them separate.'], bullets: [
        'Nonnegotiables: pass/fail conditions such as work authorization, essential benefits, or a genuine compensation floor.',
        'Preferences: desirable conditions you can trade, such as a particular industry or fully remote work.',
        'Hypotheses: beliefs to test, such as “a smaller company would give me more ownership.”'
      ] },
      { heading: 'Choose a pace you can repeat', paragraphs: [
        'A focused five-hour week sustained for two months is more useful than a burst of twenty hours followed by avoidance. If income is urgent, use a dual track: secure bridge income while protecting a small weekly block for the longer transition.'
      ] }
    ],
    actions: ['Write your essential financial and life constraints', 'Separate nonnegotiables from preferences', 'Draft your provisional career brief', 'Schedule recurring search blocks on your calendar'],
    fields: [
      { id: 'constraints', label: 'My reality checklist', prompt: 'Income floor, benefits, location, schedule, caregiving, accessibility, authorization, financial runway, and urgency.', placeholder: 'For example: I need at least… I can relocate only if… I have…' },
      { id: 'nonnegotiables', label: 'My five or fewer nonnegotiables', prompt: 'A failed item should genuinely disqualify the role.', placeholder: '1. …\n2. …' },
      { id: 'career-brief', label: 'My provisional career brief', prompt: 'I want to solve [problems], using [capabilities], in [conditions], while meeting [constraints].', placeholder: 'I want to solve…' }
    ],
    exitCriteria: ['My nonnegotiables are actual constraints, not a wish list.', 'I have a weekly time budget I can realistically repeat.', 'My brief describes problems and conditions, not just a job title.'],
    templateIds: ['career-brief', 'weekly-plan']
  },
  {
    id: 'evidence-audit', number: 2, week: 'Week 02', phase: 'Discover',
    title: 'Your evidence, not your job title', subtitle: 'Find recurring strengths in the work you have actually done.',
    duration: '60 min + feedback', outcome: 'Five strength themes and six evidence-based accomplishment stories.',
    concept: 'Self-efficacy through mastery',
    conceptDescription: 'Confidence becomes more credible when it is tied to specific past performance. You are collecting memories of capability, not giving yourself a generic pep talk.',
    sections: [
      { heading: 'Do not confuse the job with the whole career', paragraphs: [
        'Before changing occupations, diagnose what is actually wrong. A poor manager, unclear expectations, chronic overload, or an unhealthy team can make otherwise suitable work feel meaningless.',
        'Review high-energy accomplishments and draining experiences. For each, identify the task, conditions, people involved, skill used, and observable result. Patterns matter more than any single good or bad day.'
      ] },
      { heading: 'Build a skill-proof matrix', paragraphs: ['A strength claim becomes useful to an employer when it is attached to evidence.'], bullets: [
        'Strong proof: a shipped result, a documented decision, a measured change, or a concrete artifact.',
        'Moderate proof: repeated responsibility with clear scope but incomplete outcome data.',
        'Weak proof: adjectives, informal praise, or a personality assessment without supporting behavior.'
      ], callout: 'Never invent metrics. Scope, timing, quality, adoption, complexity, and stakeholder feedback can also provide truthful evidence.' },
      { heading: 'Borrow other people’s observations', paragraphs: [
        'Ask three former colleagues when they saw you at your best and what problem they would trust you to solve. Compare their answers with your own; repeated observations can reveal strengths you take for granted.'
      ] }
    ],
    actions: ['Write three peak experiences and three draining experiences', 'Diagnose whether the issue is role, manager, team, organization, or life circumstances', 'Complete a skill-proof matrix', 'Request specific feedback from three people', 'Draft six accomplishment stories'],
    fields: [
      { id: 'energy-patterns', label: 'My energy and performance patterns', prompt: 'Which tasks, environments, and types of problems repeatedly help or hinder your best work?', placeholder: 'I do my best work when… I repeatedly struggle when…' },
      { id: 'skill-proof', label: 'My skill-proof matrix', prompt: 'List each capability, its evidence, evidence strength, and any missing proof.', placeholder: 'Capability — evidence — strong/moderate/weak — missing proof' },
      { id: 'strength-themes', label: 'My five strength themes', prompt: 'Use behavioral language rather than adjectives.', placeholder: 'For example: turning ambiguous requests into a sequenced project plan…' }
    ],
    exitCriteria: ['Each strength theme has at least one concrete example.', 'I can explain what is wrong with my current situation without assuming the entire occupation is wrong.', 'My accomplishment stories describe actions and results, not just responsibilities.'],
    templateIds: ['accomplishment-story', 'feedback-request']
  },
  {
    id: 'three-possible-futures', number: 3, week: 'Week 03', phase: 'Discover',
    title: 'Three possible futures', subtitle: 'Create career options before falling in love with one.',
    duration: '60–90 min', outcome: 'Three researched career hypotheses and a comparison of real market signals.',
    concept: 'Curiosity and possible selves',
    conceptDescription: 'Exploring multiple possible futures reduces premature commitment. You do not need to know your destiny; you need several plausible paths worth investigating.',
    sections: [
      { heading: 'Generate breadth before depth', paragraphs: ['Create three intentionally different hypotheses.'], bullets: [
        'Adjacent move: similar work with a better manager, scope, industry, or organization.',
        'Pivot: different work that uses substantial transferable capabilities.',
        'Wildcard: an attractive possibility with more uncertainty or a larger capability gap.'
      ] },
      { heading: 'Read the market as a researcher', paragraphs: [
        'Collect real postings across all three options. Look for recurring tasks, outcomes, seniority, requirements, compensation clues, and alternative titles. A posting is a data point, not a complete description of the work.',
        'Use occupational resources such as O*NET, My Next Move, and the US Occupational Outlook Handbook where relevant. Local professional associations and job boards can add market-specific context.'
      ], callout: 'Do not self-reject because you lack every preferred item. Distinguish legal or essential requirements from a long employer wish list.' },
      { heading: 'Record uncertainty explicitly', paragraphs: [
        'For each option, note what websites cannot tell you: daily frustrations, manager expectations, informal entry routes, and the gap between an impressive title and the actual work. These become questions for practitioner conversations.'
      ] }
    ],
    actions: ['Create adjacent, pivot, and wildcard hypotheses', 'Collect at least twelve real postings across the options', 'Identify recurring tasks, outcomes, and requirements', 'List ten representative organizations', 'Write one role card for each hypothesis'],
    fields: [
      { id: 'adjacent-option', label: 'Adjacent move', prompt: 'What would you keep, and what would you deliberately change?', placeholder: 'Role, problem, industry, environment, rationale…' },
      { id: 'pivot-option', label: 'Pivot', prompt: 'Which strengths transfer, and what evidence would employers still need?', placeholder: 'Target role, transferable proof, likely gaps…' },
      { id: 'wildcard-option', label: 'Wildcard', prompt: 'What makes this attractive, and what must be tested first?', placeholder: 'Hypothesis, appeal, uncertainty, cheapest next test…' },
      { id: 'market-signals', label: 'Market signals across all three options', prompt: 'Record recurring tasks, requirements, titles, and open questions.', placeholder: 'Option — repeated signals — contradictions — questions for practitioners' }
    ],
    exitCriteria: ['I have three meaningfully different options, not three titles for the same job.', 'Each option is grounded in actual postings or occupational information.', 'I know which uncertainties require human field research.'],
    templateIds: ['role-card']
  },
  {
    id: 'field-research', number: 4, week: 'Week 04', phase: 'Discover',
    title: 'Learn from people doing the work', subtitle: 'Use respectful conversations to replace fantasy with evidence.',
    duration: '4 conversations over 1–2 weeks', outcome: 'An evidence log with practitioner insights, disagreements, and next tests.',
    concept: 'Relatedness and informational control',
    conceptDescription: 'A supportive network provides both belonging and practical information. You retain control by asking for insight rather than handing your decision to an authority figure.',
    sections: [
      { heading: 'Network to learn, not to extract', paragraphs: [
        'A good research conversation is specific, brief, and easy to decline. You are asking about someone’s experience, not requesting a job, referral, or ongoing mentorship from a stranger.',
        'Start with practitioners, people who made a similar transition, managers, and former employees. Different vantage points reveal different truths.'
      ] },
      { heading: 'Ask about ordinary reality', paragraphs: ['Move beyond “Do you like your job?” Questions about behavior and tradeoffs produce more useful evidence.'], bullets: [
        'What does a typical week look like? Which outcomes matter most?',
        'What distinguishes adequate from excellent performance?',
        'What do outsiders underestimate? Who tends to dislike or struggle in this work?',
        'Which entry paths are credible? Which credentials are overrated?',
        'What small experiment would help me test my fit?'
      ] },
      { heading: 'Close the loop', paragraphs: [
        'Two or three weeks later, report what advice you applied and what happened. This is courteous, specific, and memorable. Do not convert every thank-you into another request.'
      ], callout: 'One enthusiastic practitioner does not validate an entire career. Record disagreement and the recency of each person’s experience.' }
    ],
    actions: ['Build a list of twelve relevant people', 'Send six personalized, low-pressure invitations', 'Complete four research conversations', 'Record claims, sources, recency, and contradictions', 'Close the loop after acting on useful advice'],
    fields: [
      { id: 'people-map', label: 'My twelve-person research map', prompt: 'Include practitioners, transitioners, managers, and former employees where possible.', placeholder: 'Name — perspective — why relevant — outreach status' },
      { id: 'conversation-evidence', label: 'Conversation evidence log', prompt: 'What did you hear about tasks, success, struggle, entry paths, and next tests?', placeholder: 'Person/date — key claims — contradictions — evidence strength — next action' },
      { id: 'updated-beliefs', label: 'Beliefs I have updated', prompt: 'What became more attractive, less attractive, or simply more specific?', placeholder: 'I used to assume… Now I think… Because…' }
    ],
    exitCriteria: ['My requests are specific and do not presume a referral.', 'I have evidence from more than one perspective.', 'Every conversation produces either a next test, a revised belief, or a reason to stop.'],
    templateIds: ['networking-outreach', 'close-the-loop', 'interview-questions']
  },
  {
    id: 'test-drive', number: 5, week: 'Week 05', phase: 'Discover',
    title: 'Test-drive before you commit', subtitle: 'Run small experiments before paying for a big career change.',
    duration: '2 bounded experiments', outcome: 'Continue, modify, or stop decisions for your two strongest options.',
    concept: 'Reversible decisions',
    conceptDescription: 'When a decision is reversible and inexpensive, action can generate better information than more analysis. Save slow deliberation for commitments that are difficult to undo.',
    sections: [
      { heading: 'Test the work, not the identity', paragraphs: [
        '“Am I a product person?” is too abstract. “Do I enjoy prioritizing competing requests and writing a clear decision memo?” is testable. Design experiments around recurring tasks and conditions.',
        'Useful experiments include shadowing, a realistic task using public information, a bounded volunteer or paid microproject, a professional working session, or a bridge assignment in your current organization.'
      ] },
      { heading: 'Measure more than excitement', paragraphs: ['Novelty can make almost anything feel attractive. Score the experience across several dimensions.'], bullets: [
        'Interest in the actual tasks and willingness to perform the unglamorous parts.',
        'Energy before and after; current competence and learning speed.',
        'Market accessibility and compatibility with your constraints.',
        'Feedback from someone familiar with real performance standards.'
      ] },
      { heading: 'Know when to stop', paragraphs: [
        'Continue when task fit and entry feasibility look promising. Modify when the mission appeals but the daily work does not. Stop when repeated evidence contradicts the hypothesis.',
        'Do not enroll in an expensive degree simply to escape uncertainty. First establish that it addresses a repeated, demonstrated market barrier.'
      ], callout: 'Avoid extensive unpaid assignments, confidential material, and speculative work that creates substantial commercial value without clear boundaries.' }
    ],
    actions: ['Choose one recurring task to test for each finalist', 'Complete two bounded experiments', 'Request informed feedback on the output or process', 'Score interest, energy, learning, feasibility, and constraints', 'Make a continue, modify, or stop decision'],
    fields: [
      { id: 'experiment-one', label: 'Experiment 1', prompt: 'Hypothesis, task, time box, feedback source, and result.', placeholder: 'If I enjoy… then I should… I will test this by…' },
      { id: 'experiment-two', label: 'Experiment 2', prompt: 'Hypothesis, task, time box, feedback source, and result.', placeholder: 'If I enjoy… then I should… I will test this by…' },
      { id: 'experiment-decision', label: 'Decision after the experiments', prompt: 'Continue, modify, or stop each option. What evidence justifies the decision?', placeholder: 'Option — decision — evidence — next reversible step' }
    ],
    exitCriteria: ['Both experiments simulate real recurring work.', 'I evaluated the less glamorous parts, not only the exciting outcome.', 'My next commitment is proportional to the evidence I have.'],
    templateIds: ['experiment-card']
  },
  {
    id: 'decision-criteria', number: 6, week: 'Week 06', phase: 'Demonstrate',
    title: 'Decide with criteria, not vibes', subtitle: 'Choose a primary target without pretending the future is certain.',
    duration: '45 min + scorecard', outcome: 'A primary target, a backup, review rules, and a focused gap plan.',
    concept: 'Structured choice and satisficing',
    conceptDescription: 'A structured scorecard makes tradeoffs visible. The aim is not mathematical certainty; it is a choice you can explain, revisit, and improve.',
    sections: [
      { heading: 'Apply gates before weights', paragraphs: [
        'An option that fails a genuine nonnegotiable should not win because it scores beautifully elsewhere. Check work authorization, essential compensation, safety, and other pass/fail conditions first.',
        'Then compare the surviving options on meaning, daily work, strengths, manager and culture, compensation and security, growth, and life fit. Use the Decision Studio in the Toolbox.'
      ] },
      { heading: 'Treat scores as a conversation with yourself', paragraphs: [
        'Change important weights slightly. If the winning option flips, gather more evidence rather than pretending the decimal places are meaningful. Notice also whether you are manipulating scores to justify an emotional favorite; that reaction is information worth examining.'
      ], callout: 'Commit to a target for a defined learning cycle, not for the rest of your life.' },
      { heading: 'Close only the gaps that block you', paragraphs: [
        'Write a value proposition: “I help [employer] achieve [outcome] using [capabilities], supported by [proof].” Then identify recurring capability gaps in suitable opportunities. Choose the smallest proof-building activity that addresses a real barrier.'
      ] }
    ],
    actions: ['Apply pass/fail gates to every finalist', 'Complete and sensitivity-check the weighted scorecard', 'Select one primary target and one backup', 'Set a four-week review date and stop rules', 'Write a value proposition and focused gap plan'],
    fields: [
      { id: 'target-choice', label: 'My primary target and backup', prompt: 'Name each option and explain why it survived the evidence.', placeholder: 'Primary… because… Backup… because…' },
      { id: 'value-proposition', label: 'My value proposition', prompt: 'Employer, valuable outcome, capabilities, and proof.', placeholder: 'I help… achieve… by applying… supported by…' },
      { id: 'review-rules', label: 'Review and stop rules', prompt: 'When will you review? What evidence would make you change targets?', placeholder: 'On [date], I will review… I will change direction if…' },
      { id: 'gap-plan', label: 'My focused gap plan', prompt: 'What single gap matters most, and what proof-building activity will address it?', placeholder: 'Gap — market evidence — activity — proof produced — deadline' }
    ],
    exitCriteria: ['My target is based on tasks, evidence, and constraints—not title prestige alone.', 'A small weight change does not create false certainty.', 'My development plan addresses a demonstrated barrier rather than collecting credentials.'],
    templateIds: ['decision-journal', 'value-proposition']
  },
  {
    id: 'proof-pack', number: 7, week: 'Week 07', phase: 'Demonstrate',
    title: 'Turn experience into proof', subtitle: 'Make your value easy to understand, verify, and remember.',
    duration: '90 min + revisions', outcome: 'A targeted résumé, six to eight interview stories, and a relevant value memo.',
    concept: 'Competence made visible',
    conceptDescription: 'Mastery supports confidence, but employers can only evaluate what you communicate. Proof connects your internal capability to an external decision-maker’s needs.',
    sections: [
      { heading: 'Build one evidence bank, then tailor', paragraphs: [
        'Your master inventory holds every credible accomplishment. A targeted résumé selects the most relevant evidence for a particular employer rather than recounting your entire career.',
        'Use the formula action + scope + method + result + evidence. Lead with the outcome when it is strong, but keep the action specific enough to show your contribution.'
      ], callout: 'Do not invent numbers. Truthful scope, timing, quality, adoption, complexity, and stakeholder feedback are better than impressive fiction.' },
      { heading: 'Prepare stories with reasoning', paragraphs: [
        'Six to eight flexible stories can cover leadership, conflict, failure, ambiguity, learning, influence, and results. For each, explain the situation, your task, key actions, why you chose them, the result, and what you learned.'
      ] },
      { heading: 'Use a value memo when it helps', paragraphs: [
        'For an advanced interview, a concise memo can show how you think. Summarize the role’s priorities, relevant observations, two or three possible initiatives, a tentative 30/60/90-day approach, and questions that must be answered first.',
        'The tone is curious, not presumptuous. You are offering a hypothesis, not telling insiders that you understand their business better than they do.'
      ] }
    ],
    actions: ['Complete a master accomplishment inventory', 'Create one targeted résumé version', 'Draft six to eight interview stories', 'Prepare one relevant work sample or artifact', 'Draft and obtain feedback on a value memo'],
    fields: [
      { id: 'best-bullets', label: 'My three strongest résumé bullets', prompt: 'Use action + scope + method + result + evidence.', placeholder: 'Delivered… by… resulting in… verified by…' },
      { id: 'story-bank', label: 'My story bank', prompt: 'List stories for results, conflict, failure, ambiguity, learning, influence, and leadership.', placeholder: 'Story name — situation — action — result — lesson — interview use' },
      { id: 'value-memo', label: 'Value memo draft', prompt: 'Role priorities, observations, initiatives, tentative 30/60/90 approach, and open questions.', placeholder: 'My current understanding is… I would first validate…' }
    ],
    exitCriteria: ['Every important claim has truthful evidence.', 'My materials emphasize the employer’s relevant problems.', 'My value memo contains questions and hypotheses, not unsupported certainty.'],
    templateIds: ['accomplishment-story', 'value-memo', 'value-proposition']
  },
  {
    id: 'search-campaign', number: 8, week: 'Weeks 08–10', phase: 'Demonstrate',
    title: 'Run a focused search campaign', subtitle: 'Build a learning pipeline instead of collecting rejection.',
    duration: '5–7 hours per week', outcome: 'A living opportunity pipeline with weekly actions and funnel diagnosis.',
    concept: 'Implementation intentions and feedback loops',
    conceptDescription: 'Discipline improves when actions are attached to cues and next steps. A weekly review converts outcomes into experiments rather than judgments about your worth.',
    sections: [
      { heading: 'Track the next action, not just the application', paragraphs: [
        'Use stages from Research through Offer or Closed. Every active opportunity should have a next action and, where appropriate, a follow-up date. The Pipeline Board in the Toolbox stores this locally on your device.',
        'A reasonable starting rhythm is five thoughtful contacts, three carefully selected applications, one research conversation, one practice block, and a weekly review. These are commitments to learn from—not universal effectiveness benchmarks.'
      ] },
      { heading: 'Diagnose the bottleneck', paragraphs: ['Change the part of the system that the evidence points to.'], bullets: [
        'Low outreach response: narrow the audience, improve relevance, shorten the request, or seek warmer introductions.',
        'Few screens: recheck fit, résumé evidence, requirements, and channel.',
        'Screens without advancement: improve your narrative, motivation, and role knowledge.',
        'Repeated final-round rejection: seek expert mocks, better examples, case feedback, and differentiation.',
        'Offers that miss requirements: revisit targeting, compensation research, and pipeline quality.'
      ], callout: 'Do not rewrite your entire résumé after every rejection. Change one meaningful variable and learn from a comparable batch.' },
      { heading: 'Protect sustainability', paragraphs: [
        'Use implementation intentions: “If it is Tuesday at 6 p.m., then I will begin my prepared outreach block.” Plan recovery and rest. More exhausted activity is not automatically more effective activity.'
      ] }
    ],
    actions: ['Add at least five well-researched opportunities to the Pipeline Board', 'Assign a next action to every active opportunity', 'Send five thoughtful contacts and three tailored applications', 'Complete one mock or live practice block', 'Run a Friday funnel review and choose next week’s experiment'],
    fields: [
      { id: 'weekly-cadence', label: 'My realistic weekly cadence', prompt: 'Choose specific days, times, and starting commitments.', placeholder: 'Tuesday 6–7 p.m…. Thursday… Saturday…' },
      { id: 'if-then-plan', label: 'My implementation intention', prompt: 'Name a predictable obstacle and the response you have rehearsed.', placeholder: 'If [time/cue] and [obstacle], then I will [specific response].' },
      { id: 'funnel-review', label: 'My first funnel review', prompt: 'What happened, where is the bottleneck, and what single variable will you test next?', placeholder: 'Signal — possible cause — next experiment — review date' }
    ],
    exitCriteria: ['Every active opportunity has a next action.', 'My calendar contains the search blocks I promised myself.', 'My review leads to a specific experiment rather than global self-criticism.'],
    templateIds: ['weekly-plan', 'follow-up', 'rejection-reset']
  },
  {
    id: 'two-way-interview', number: 9, week: 'Interview stage', phase: 'Demonstrate',
    title: 'Interview as a two-way investigation', subtitle: 'Demonstrate fit while investigating whether the job fits you.',
    duration: '60 min preparation per process', outcome: 'A rehearsal plan, role-specific stories, and an employer diligence brief.',
    concept: 'Confidence with epistemic humility',
    conceptDescription: 'Preparation lets you speak with clarity about what you know. Curiosity lets you acknowledge what you still need to learn. Strong candidates do both.',
    sections: [
      { heading: 'Prepare for evidence-based evaluation', paragraphs: [
        'Research the role, product, customers, business model, and likely success measures. Map your story bank to the capabilities repeatedly requested. Practice aloud, then obtain feedback on clarity, relevance, and specificity.',
        'For case exercises, clarify the objective, constraints, and evaluation criteria before solving. Think in a structured way, but do not force a memorized framework where it does not fit.'
      ] },
      { heading: 'Investigate the actual job', paragraphs: ['Use several people and compare their answers.'], bullets: [
        'What would success after six months look like? Why is the position open?',
        'How are priorities changed, resources allocated, and disagreements resolved?',
        'How does the manager give feedback? What workload is normal during demanding periods?',
        'What authority accompanies the responsibilities? What happened to previous people in this role?'
      ], callout: 'Look for consistency across answers, not just polished recruiter language.' },
      { heading: 'Recover without self-deception', paragraphs: [
        'After rejection, separate facts from interpretation. Ask for feedback without demanding it. A rejection can reflect competition, incomplete information, positioning, bias, or fit; it rarely identifies a single controllable cause by itself.'
      ] }
    ],
    actions: ['Research the employer and define likely success measures', 'Map six stories to the role requirements', 'Complete one recorded or observed mock interview', 'Prepare role-specific questions for each interviewer', 'Write a post-interview evidence and red-flag review'],
    fields: [
      { id: 'interview-map', label: 'My interview evidence map', prompt: 'Requirement — best story or sample — result — question still to answer.', placeholder: 'Requirement… Story… Proof… Follow-up question…' },
      { id: 'employer-diligence', label: 'Employer diligence brief', prompt: 'Success, reason for opening, manager, resources, workload, authority, and concerns.', placeholder: 'What I know — source — contradiction — what I still need to verify' },
      { id: 'post-interview-review', label: 'Post-interview review', prompt: 'What went well, what was unclear, and what did you learn about the actual job?', placeholder: 'Facts — interpretation — evidence — next action' }
    ],
    exitCriteria: ['I can explain my motivation and value without a generic script.', 'I have investigated manager, resources, workload, and success expectations.', 'My review separates observed facts from anxious interpretation.'],
    templateIds: ['interview-questions', 'rejection-reset', 'value-memo']
  },
  {
    id: 'negotiate-and-land', number: 10, week: 'Offer + first 90 days', phase: 'Land',
    title: 'Negotiate, decide, and land well', subtitle: 'Evaluate the whole opportunity, then create fit deliberately.',
    duration: 'Offer stage + 90-day plan', outcome: 'A complete offer decision, negotiation plan, and sustainable first-90-day approach.',
    concept: 'BATNA, pre-mortem, and job crafting',
    conceptDescription: 'Your best alternative strengthens negotiation. A pre-mortem reveals preventable risks. Early job crafting can improve fit, but it cannot fix unsafe or fundamentally dysfunctional conditions.',
    sections: [
      { heading: 'Define your decision before pressure arrives', paragraphs: [
        'Clarify target compensation, your genuine minimum package, important benefits and conditions, your best alternative, and unanswered questions. Do not confuse your minimum with the number you volunteer as your opening target.',
        'Evaluate base pay, variable pay, benefits, leave, flexibility, security, learning, manager quality, workload, and future options. Compare against the criteria you set before the excitement of an offer.'
      ] },
      { heading: 'Negotiate from scope and evidence', paragraphs: [
        'Express enthusiasm, make a specific request, connect it to role scope and relevant evidence, and ask a clear question. If base pay is constrained, consider signing support, review timing, leave, flexibility, or development—without assuming these are equivalent substitutes for essential pay.',
        'Obtain material terms in writing. Avoid resigning or making irreversible commitments until the written offer and relevant contingencies are settled.'
      ], callout: 'Run a pre-mortem: “Six months from now, this turned out badly. What most likely happened?” Distinguish fixable concerns from structural red flags.' },
      { heading: 'Create fit during the first ninety days', paragraphs: [
        'Days 1–30: clarify outcomes, stakeholders, decision rights, and early wins. Days 31–60: deliver a bounded result and request specific feedback. Days 61–90: review fit and negotiate adjustments to responsibilities, support, or priorities where feasible.',
        'Job crafting can involve seeking autonomy, feedback, support, learning, or appropriately challenging work. It does not make harassment, unsafe conditions, chronic overload, or fundamental dysfunction your responsibility to fix.'
      ] }
    ],
    actions: ['Define target, minimum package, and best alternative', 'Complete the offer scorecard and pre-mortem', 'Prepare and rehearse a specific negotiation request', 'Verify material terms in writing before irreversible commitments', 'Draft 30/60/90-day outcomes and a fit review'],
    fields: [
      { id: 'offer-criteria', label: 'My offer decision brief', prompt: 'Target, minimum, best alternative, total rewards, and remaining questions.', placeholder: 'Target… Minimum… Alternative… Must verify…' },
      { id: 'negotiation-plan', label: 'My negotiation plan', prompt: 'Specific ask, evidence, scope, fallback options, and rehearsed wording.', placeholder: 'I am excited… Based on… I am targeting… Is there flexibility…' },
      { id: 'pre-mortem', label: 'My pre-mortem', prompt: 'Imagine the role went badly. What happened, which signals exist now, and what can you verify?', placeholder: 'Failure scenario — early signal — preventable? — verification step' },
      { id: 'ninety-day-plan', label: 'My 30/60/90-day landing plan', prompt: 'Outcomes, relationships, feedback, early win, boundaries, and fit review.', placeholder: 'Days 1–30… Days 31–60… Days 61–90…' }
    ],
    exitCriteria: ['I evaluated the actual offer against criteria set before pressure arrived.', 'My negotiation request is specific, truthful, and rehearsed.', 'My landing plan includes expectations, relationships, feedback, and boundaries.'],
    templateIds: ['negotiation-script', 'decision-journal', 'ninety-day-plan']
  }
]

export const resourceTemplates: ResourceTemplate[] = [
  { id: 'career-brief', title: 'Provisional career brief', category: 'Direction', description: 'Define problems, capabilities, conditions, and constraints.', content: 'I want to solve [types of problems], using [capabilities], in an environment with [conditions], while meeting [financial and life constraints].\n\nMy nonnegotiables:\n1.\n2.\n3.\n\nMy strongest current hypotheses:\n1.\n2.\n3.' },
  { id: 'weekly-plan', title: 'Weekly execution plan', category: 'Consistency', description: 'Turn intentions into calendar commitments and recovery-aware action.', content: 'Three outcomes for this week:\n1.\n2.\n3.\n\nCalendar blocks:\n[Day/time] — [outcome]\n[Day/time] — [outcome]\n\nMost likely internal obstacle:\n\nIf [cue/obstacle], then I will [specific response].\n\nFriday review:\nWhat happened?\nWhat did I learn?\nWhere is the bottleneck?\nWhat will I test next week?\nWhat requires rest or recovery?' },
  { id: 'accomplishment-story', title: 'Evidence-based accomplishment story', category: 'Proof', description: 'Build résumé bullets and interview answers from the same evidence.', content: 'Story title:\nSituation and stakes:\nMy specific responsibility:\nActions I took:\nWhy I chose those actions:\nScope and complexity:\nResult:\nEvidence or verification:\nWhat I learned:\n\nRésumé bullet: [Action] + [scope] + [method] + [result] + [evidence].' },
  { id: 'feedback-request', title: 'Former colleague feedback request', category: 'Discovery', description: 'Ask for behavioral observations instead of generic praise.', content: 'Hi [Name]—I’m reviewing the work where I’ve been most effective and would value your perspective. When have you seen me do my best work? What did I actually do, and what kind of problem would you trust me to solve? A few specific sentences would be genuinely useful. No need for a polished response.' },
  { id: 'role-card', title: 'Career hypothesis role card', category: 'Direction', description: 'Compare actual tasks, evidence, and uncertainties across options.', content: 'Option and hypothesis:\nWhy it appeals:\nTypical weekly tasks:\nProblems the role solves:\nSuccess measures:\nRepeated requirements:\nRepresentative organizations:\nAlternative titles:\nTransferable proof:\nPotential gaps:\nWhat might be unpleasant:\nWhat I still cannot learn from websites:\nCheapest next test:' },
  { id: 'networking-outreach', title: 'Low-pressure research outreach', category: 'Relationships', description: 'Request a short learning conversation without presuming a referral.', content: 'Hi [Name]—I’m exploring [specific role or problem], and your experience with [specific detail] stood out. I’ve already read/researched [relevant item]. Would you be open to a 15-minute conversation about what the work is actually like and what distinguishes strong performers? I’m not asking you for a job or referral. If now isn’t convenient, no problem.' },
  { id: 'close-the-loop', title: 'Close-the-loop follow-up', category: 'Relationships', description: 'Report what you applied and what happened without adding another request.', content: 'Hi [Name]—thank you again for suggesting [specific advice]. I applied it by [action], and the result was [specific result or learning]. It helped me update my thinking about [topic]. I appreciate your generosity and wanted to close the loop.' },
  { id: 'experiment-card', title: 'Bounded career experiment', category: 'Direction', description: 'Test a recurring task before making a high-cost commitment.', content: 'Hypothesis:\nReal recurring task to simulate:\nBounded experiment:\nTime box:\nPublic or safe materials used:\nFeedback source:\nInterest before/after:\nEnergy before/after:\nCurrent competence and learning speed:\nWillingness to perform unglamorous parts:\nMarket accessibility:\nConstraint fit:\nDecision: Continue / Modify / Stop\nEvidence and next reversible step:' },
  { id: 'decision-journal', title: 'Career decision journal', category: 'Decisions', description: 'Record criteria, uncertainty, sensitivity, and review conditions.', content: 'Decision:\nDate and review date:\nOptions considered:\nPass/fail gates:\nMost important criteria and weights:\nEvidence supporting each option:\nEvidence against my preferred option:\nWhat happens if I change the most important weight?\nBest alternative:\nPre-mortem:\nWhat would change my decision?\nNext reversible step:' },
  { id: 'value-proposition', title: 'Employer-facing value proposition', category: 'Proof', description: 'Connect employer outcomes to your capabilities and proof.', content: 'I help [type of employer or team] achieve [valuable outcome] by applying [specific capabilities], supported by [specific evidence].\n\nThree relevant accomplishments:\n1.\n2.\n3.\n\nOne capability gap and my proof-building plan:' },
  { id: 'value-memo', title: 'Interview value memo', category: 'Proof', description: 'Show structured thinking while remaining curious about internal reality.', content: 'My current understanding of the role’s priorities:\n\nRelevant observations and their sources:\n\nTwo or three possible initiatives:\n1.\n2.\n3.\n\nTentative 30/60/90-day approach:\n\nAssumptions that must be validated:\n\nQuestions for the hiring team:\n\nRelevant evidence from my past work:' },
  { id: 'follow-up', title: 'Opportunity follow-up', category: 'Relationships', description: 'Add context and make the next step clear without pressure.', content: 'Hi [Name]—I’m following up on [specific topic or application]. Our conversation about [detail] reinforced my interest in [role/problem]. Since we spoke, I [relevant action or result]. The next step I understood was [step]. Is that still correct, or would you recommend a different approach? Thank you for your time either way.' },
  { id: 'interview-questions', title: 'Two-way interview diligence', category: 'Interviews', description: 'Investigate expectations, authority, manager behavior, and workload.', content: 'What would success after six months look like?\nWhy is the position open?\nWhat are the most important problems to solve first?\nHow are priorities changed and disagreements resolved?\nWhat resources and decision authority accompany the responsibilities?\nHow does the manager give feedback?\nWhat workload is normal during a demanding period?\nWhat distinguishes adequate from excellent performance here?\nWhat happened to previous people in this role?\nWhat do you expect will be difficult for the person who joins?' },
  { id: 'rejection-reset', title: 'Rejection recovery and learning reset', category: 'Resilience', description: 'Recover emotionally without inventing a false explanation.', content: 'Facts: What actually happened, without interpretation?\n\nCommon humanity: What would I say to a friend experiencing this?\n\nLearning: Is there actionable feedback, or insufficient information?\n\nSystem check: Which funnel stage or pattern deserves attention?\n\nRecovery: What would help me restore energy before acting?\n\nNext move: What is the smallest appropriate action after recovery?' },
  { id: 'negotiation-script', title: 'Specific, evidence-based negotiation', category: 'Offers', description: 'Express enthusiasm, request clearly, and explore relevant alternatives.', content: 'Thank you—I’m excited about the opportunity and the work we discussed. Based on the scope of the role, the results I’ve delivered in [relevant area], and the compensation research I’ve done, I’m targeting [specific figure or range]. Is there flexibility to move closer to that level?\n\nIf base salary is constrained, I’d also like to discuss [signing support, review timing, leave, flexibility, development, or another relevant component].\n\nBefore deciding, I would like to confirm [material terms] in writing and clarify [remaining questions].' },
  { id: 'ninety-day-plan', title: 'First-90-day landing plan', category: 'Landing', description: 'Clarify expectations, deliver an early result, and review fit.', content: 'Days 1–30 — Understand:\nSuccess outcomes:\nStakeholders:\nDecision rights:\nEarly win:\nQuestions and support:\n\nDays 31–60 — Deliver:\nBounded result:\nFeedback requested:\nRelationship building:\nRisks to surface:\n\nDays 61–90 — Shape:\nFit review with manager:\nResponsibilities or support to adjust:\nBoundaries to protect:\nNext learning goal:' }
]

export const researchSources = [
  { title: 'Job-search interventions and employment outcomes', authors: 'Liu, Huang & Wang, 2014', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4550790/', note: 'A meta-analysis of 47 evaluated interventions, covering skill development and motivation.' },
  { title: 'Self-Determination Theory in work organizations', authors: 'Deci, Olafsen & Ryan, 2017', url: 'https://selfdeterminationtheory.org/SDT/documents/2017_DeciOlafsenRyan_CHSP.pdf', note: 'The foundation for autonomy, competence, relatedness, and autonomous work motivation.' },
  { title: 'Mental contrasting with implementation intentions', authors: 'Wang et al., 2021', url: 'https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2021.565202/full', note: 'A meta-analysis of goal-attainment effects, including caution about publication bias.' },
  { title: 'Self-compassion and negative job-search experiences', authors: 'Kwang & Swann, 2010', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3099007/', note: 'Evidence for immediate emotional benefits; not evidence that self-compassion alone improves placement.' }
]
