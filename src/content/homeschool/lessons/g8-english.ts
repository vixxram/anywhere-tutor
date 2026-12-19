import type { HsLesson } from "../types";

// Grade 8 English: the full year, one lesson per unit of the year plan, in order.

export const g8English: HsLesson[] = [
  {
    id: "active-passive",
    grade: 8,
    title: "Active and passive voice; reported speech",
    summary: "Turning active sentences into the passive, and direct speech into reported speech.",
    sections: [
      {
        title: "Active and passive",
        body: "**Active**: the subject does the action. *The cat chased the mouse.*\n**Passive**: the subject receives the action. *The mouse* ***was chased*** *by the cat.*\n\nForm the passive with **be + past participle**:\n- *They built the bridge in 2010.* → *The bridge* ***was built*** *in 2010.*\n- *Someone has stolen my bike.* → *My bike* ***has been stolen***.\n\nThe passive is useful when the doer is unknown or less important, and in scientific writing.\n\n**The passive in different tenses**\n\nThe verb **be** changes to match the tense; the past participle stays the same.\n\n| Tense | Active | Passive |\n|---|---|---|\n| Present simple | They **clean** the beach every week. | The beach **is cleaned** every week. |\n| Past simple | Workers **cut** the sugar cane. | The sugar cane **was cut**. |\n| Present perfect | Someone **has painted** the hall. | The hall **has been painted**. |\n| Future | The council **will open** the market. | The market **will be opened**. |\n| With a modal | You **must sign** the form. | The form **must be signed**. |\n| Continuous | They **are repairing** the road. | The road **is being repaired**. |\n\n**How to change active to passive**\n\n1. Find the **object** of the active sentence (*the meal* in *The chef cooked the meal*).\n2. Make it the **subject**: *The meal ...*\n3. Add the right form of **be** + **past participle**: *... was cooked ...*\n4. Add **by + the doer** only if it matters: *... by the chef.*\n\nOnly verbs with an object can be made passive. *She laughed* has no object, so it has no passive."
      },
      {
        title: "Reported speech",
        body: "**Direct**: *\"I am tired,\" said Ravi.*\n**Reported**: *Ravi said (that) he* ***was*** *tired.*\n\nWhen the reporting verb is in the past, move tenses **one step back**: am → was, will → would, have done → had done.\n\nChange pronouns and time words: *today → that day, tomorrow → the next day, here → there*.\n\nQuestions: *\"Where do you live?\" she asked.* → *She asked where I lived.*\n\n**Tense changes in reported speech (backshift)**\n\n| Direct speech | Reported speech |\n|---|---|\n| present simple: *\"I **like** football.\"* | past simple: he said he **liked** football |\n| present continuous: *\"I **am working**.\"* | past continuous: she said she **was working** |\n| past simple: *\"I **lost** my key.\"* | past perfect: he said he **had lost** his key |\n| will: *\"I **will** call.\"* | would: she said she **would** call |\n| can: *\"I **can** swim.\"* | could: he said he **could** swim |\n| must: *\"You **must** stop.\"* | had to: she said I **had to** stop |\n\n**More time and place words:** *now → then; yesterday → the day before; last week → the week before; this → that; here → there.*\n\n**Questions:** use **asked** and put the words in **statement order**, with no question mark. Yes/no questions use **if** or **whether**: *\"Are you coming?\" he asked.* → *He asked **if** I was coming.*\n\n**Commands and requests:** use **told / asked + object + to + verb**: *\"Close the window,\" said the teacher.* → *The teacher **told** us **to close** the window.* *\"Please don't shout.\"* → *She asked us **not to shout**.*\n\n**Better reporting verbs:** *explained, replied, suggested, promised, warned, admitted, insisted, complained.* *\"I'll finish it tomorrow,\" said Jean.* → *Jean **promised** to finish it the next day.*"
      },
      {
        title: "Choosing the right voice in your writing",
        body: "**When to use the active**\n\nMost stories, letters and speeches are clearer and livelier in the **active**, because we see who does what: *Volunteers planted 200 mangrove seedlings.*\n\n**When to use the passive**\n\n- The doer is **unknown**: *My wallet was stolen on the bus.*\n- The doer is **obvious** or unimportant: *The suspect was arrested* (clearly by the police).\n- You want to **focus on the thing** that receives the action, as in reports and science: *The water **was heated** to 80 °C.*\n- In **news reports** and formal notices: *Visitors **are asked** not to feed the monkeys.*\n\n**When to use reported speech**\n\nReports, newspaper articles and summaries often **report** what people said instead of quoting every word. This keeps the writing short and formal. Use direct speech for one or two powerful quotations, and reported speech for the rest.\n\n**Punctuation reminder for direct speech:** the spoken words go inside **inverted commas**, with a comma before the closing mark when the sentence continues: *\"We are ready,\" said the captain.* A new speaker starts a **new line**."
      },
      {
        title: "Worked examples",
        body: "**Model 1: Active to passive, step by step**\n\n*Active:* The headteacher **will present** the prizes on Friday.\n\n- Object: *the prizes* → new subject\n- Tense: future → **will be** + past participle **presented**\n- **Passive:** *The prizes **will be presented** (by the headteacher) on Friday.*\n\n**Model 2: A short news report rewritten in the passive**\n\n*Original (active):* Someone broke the school gate last night. Workers are repairing it today. The school will send a letter to parents.\n\n*Rewritten:* **The school gate was broken** last night. **It is being repaired** today. **A letter will be sent** to parents.\n\n*Why it works:* the doer of the first sentence is unknown, and the gate (not the workers) is the focus of the report.\n\n**Model 3: Reporting a conversation**\n\n*Direct:*\n\"I can't find my homework,\" said Leena.\n\"Have you checked your bag?\" asked her mother.\n\"Don't be late again,\" said her father.\n\n*Reported:*\nLeena said that she **couldn't** find her homework. Her mother asked **if she had checked** her bag. Her father told her **not to be** late again.\n\n*Notes:* can't → couldn't; the question becomes statement order with *if*; the command becomes *told her not to + verb*."
      },
      {
        title: "Common mistakes",
        body: "- **Wrong form of be.** *The houses was built* ✗ → *The houses **were** built* ✓ (agree with the new subject).\n- **Wrong participle.** *The window was broke* ✗ → *was **broken*** ✓. Learn irregular participles: written, taken, given, stolen, chosen.\n- **Overusing the passive.** Too many passives make writing dull and vague. Use it only for a reason.\n- **Keeping question order in reported questions.** *She asked where did I live* ✗ → *She asked where **I lived*** ✓.\n- **Forgetting to change pronouns and time words.** *\"I'll come tomorrow,\" said Ravi* → *Ravi said **he** would come **the next day**.*\n- **Using said to with no object.** *He said me* ✗ → *He **told** me* or *He said **to** me* ✓."
      }
    ],
    facts: [
      {
        name: "Passive voice",
        note: "be + past participle: The letter was written."
      },
      {
        name: "Backshift",
        note: "In reported speech after a past verb: present → past, will → would."
      },
      {
        name: "Time words",
        note: "today → that day; tomorrow → the next day."
      },
      {
        name: "Changing active to passive",
        note: "Object becomes subject; add be (in the right tense) + past participle; add by + doer only if useful."
      },
      {
        name: "Reported questions",
        note: "Use asked + if/whether or a question word, then statement word order and no question mark."
      },
      {
        name: "Reported commands",
        note: "told/asked + person + (not) to + verb: She told us to sit down."
      }
    ],
    quiz: [
      {
        q: "Passive of “The chef cooked the meal”:",
        options: [
          "The meal cooked the chef.",
          "The meal was cooked by the chef.",
          "The meal is cooking.",
          "The chef was cooked."
        ],
        answer: 1,
        why: "be (was) + past participle (cooked)."
      },
      {
        q: "Reported: “I will help you,” said Mia.",
        options: [
          "Mia said she will help me.",
          "Mia said she would help me.",
          "Mia said I would help you.",
          "Mia says she helped."
        ],
        answer: 1,
        why: "will → would; I → she; you → me."
      },
      {
        q: "Which sentence is passive?",
        options: [
          "The storm damaged the roof.",
          "The roof was damaged by the storm.",
          "The roof is old.",
          "The storm is coming."
        ],
        answer: 1,
        why: "was damaged = be + past participle."
      },
      {
        q: "In reported speech, “tomorrow” usually becomes:",
        options: [
          "yesterday",
          "the next day",
          "today",
          "tonight"
        ],
        answer: 1,
        why: "Time words move with the shift."
      },
      {
        q: "Passive of 'They are building a new school':",
        options: [
          "A new school is being built.",
          "A new school is built.",
          "A new school was being built.",
          "A new school has built."
        ],
        answer: 0,
        why: "Present continuous active becomes is/are being + past participle."
      },
      {
        q: "Report: 'Are you hungry?' asked Mum.",
        options: [
          "Mum asked was I hungry?",
          "Mum asked if I was hungry.",
          "Mum asked if I am hungry?",
          "Mum said are you hungry."
        ],
        answer: 1,
        why: "A yes/no question uses if, statement order, a backshifted tense and no question mark."
      },
      {
        q: "Report: 'Sit down,' the teacher said to us.",
        options: [
          "The teacher told us sit down.",
          "The teacher said us to sit down.",
          "The teacher told us to sit down.",
          "The teacher told that we sit down."
        ],
        answer: 2,
        why: "Commands use told + person + to + verb."
      },
      {
        q: "Which passive sentence is correct?",
        options: [
          "The letters was written yesterday.",
          "The letters were wrote yesterday.",
          "The letters written were yesterday.",
          "The letters were written yesterday."
        ],
        answer: 3,
        why: "Plural subject takes were, and the participle of write is written."
      },
      {
        q: "Why is the passive used in 'My bike has been stolen'?",
        options: [
          "The thief is unknown.",
          "The bike did the action.",
          "It is a command.",
          "It is more informal."
        ],
        answer: 0,
        why: "We do not know who stole it, so the passive focuses on the bike."
      },
      {
        q: "In reported speech, 'I can swim,' said Ana becomes…",
        options: [
          "Ana said she can swam.",
          "Ana said she could swim.",
          "Ana said I could swim.",
          "Ana told she could swim."
        ],
        answer: 1,
        why: "Can backshifts to could and I becomes she."
      }
    ],
    written: {
      prompt: "Rewrite this short news report in the passive where suitable: “Fishermen found a turtle on the beach at Flic en Flac. Volunteers took it to a rescue centre. Vets will release it next week.” Then report this sentence: “We are proud of the volunteers,” said the mayor.",
      outline: "A turtle was found on the beach at Flic en Flac (by fishermen). It was taken to a rescue centre (by volunteers). It will be released next week (by vets). The mayor said (that) they were proud of the volunteers."
    },
    cards: [
      [
        "Form of the passive",
        "be + past participle."
      ],
      [
        "“I am happy,” she said → ?",
        "She said she was happy."
      ],
      [
        "When is the passive useful?",
        "When the doer is unknown or less important."
      ],
      [
        "Passive of a modal: 'must sign' → ?",
        "must be signed."
      ],
      [
        "Reported command pattern?",
        "told + person + to + verb."
      ],
      [
        "'yesterday' in reported speech?",
        "the day before."
      ],
      [
        "Present continuous passive?",
        "is/are being + past participle."
      ]
    ],
    practice: [
      {
        prompt: "Change to the passive: (a) The fishermen caught a large tuna. (b) Someone cleans the classroom every day. (c) The mayor will open the new library.",
        outline: "(a) A large tuna was caught (by the fishermen) (1). (b) The classroom is cleaned every day (1). (c) The new library will be opened (by the mayor) (1). Total 3."
      },
      {
        prompt: "Rewrite this conversation in reported speech as a short paragraph, using at least two different reporting verbs: \"We have raised Rs 12 000 for the animal shelter,\" said the class captain. \"Will you organise another event next term?\" asked the teacher. \"Yes, and we will invite parents,\" the captain replied. \"Don't forget to thank the volunteers,\" said the teacher. Then write two sentences explaining when a reporter might choose the passive.",
        outline: "Reported paragraph (6): captain said/announced the class had raised Rs 12 000 (backshift has raised → had raised, we → they); teacher asked whether/if they would organise another event the next/following term (statement order); captain replied that they would invite parents; teacher reminded/told them to thank the volunteers. 1 mark for each correct sentence (4), 1 for at least two varied reporting verbs, 1 for correct punctuation with no inverted commas. Explanation (2): when the doer is unknown or unimportant, or to focus on the event/result in a formal report. Total 8."
      }
    ]
  },
  {
    id: "modals",
    grade: 8,
    title: "Modal verbs and conditionals",
    summary: "Use modal verbs to show ability, possibility, permission and obligation, and build the zero, first and second conditionals correctly.",
    sections: [
      {
        title: "Modal verbs",
        body: "**Modal verbs** are helping verbs that change the meaning of the main verb. They never change form (no *-s*, *-ing* or *-ed*) and are followed by the **base form** of the verb.\n\n| Meaning | Modals | Example |\n|---|---|---|\n| Ability | can, could | *Priya **can** swim across the lagoon.* |\n| Possibility | may, might, could | *It **might** rain this afternoon.* |\n| Permission | can, may | ***May** I leave early?* |\n| Obligation | must, have to | *You **must** wear a seat belt.* |\n| Advice | should, ought to | *You **should** drink more water.* |\n| Certainty | will, must | *That **must** be Ravi at the door.* |\n\n**Common mistakes**\n\n- ✗ *He can **swims**.* ✓ *He can **swim**.*\n- ✗ *You must **to** go.* ✓ *You must go.*\n- **Mustn't** means *it is forbidden*; **don't have to** means *it is not necessary*. *You mustn't swim at Gris Gris* (forbidden) is different from *You don't have to bring lunch* (not needed)."
      },
      {
        title: "Conditionals",
        body: "A **conditional** sentence has an *if*-clause (the condition) and a main clause (the result).\n\n| Type | Use | Pattern | Example |\n|---|---|---|---|\n| Zero | general truths | if + present, present | *If you heat ice, it melts.* |\n| First | real future possibility | if + present, will + verb | *If it rains, we **will** stay inside.* |\n| Second | unlikely or imaginary | if + past, would + verb | *If I **won** a million rupees, I **would** buy a boat.* |\n\n**Rules to remember**\n\n- Never put *will* in the *if*-clause: ✗ *If it will rain…* ✓ *If it rains…*\n- In the second conditional, formal English uses **were** for every person: *If I **were** you, I would apologise.*\n- When the *if*-clause comes first, put a **comma** after it. When it comes second, no comma: *We will stay inside if it rains.*\n- **Unless** means *if not*: *Unless you hurry, you will miss the bus* = *If you don't hurry…*"
      },
      {
        title: "Modals of deduction, past modals and polite requests",
        body: "**Deduction: how sure are you?**\n\n| How sure | Modal | Example |\n|---|---|---|\n| Certain it is true | **must** | *The lights are on. They **must** be at home.* |\n| Possible | **might / may / could** | *She **might** be at the beach.* |\n| Certain it is not true | **can't** | *He **can't** be hungry; he has just eaten.* |\n\n**Talking about the past**\n\n- **could** = past ability: *When I was five, I **could** already read.*\n- **had to** = past obligation (there is no past form of *must*): *We **had to** leave early yesterday.*\n- **should have + past participle** = regret or criticism: *I **should have** revised more.*\n- **must have / might have / can't have + past participle** = deduction about the past: *The road is wet. It **must have** rained.*\n\n**Polite requests and offers**\n\n*Could you help me, please?* is more polite than *Can you help me?* **Would** and **could** soften a request: *Would you mind closing the window?* Use **Shall I ...?** to offer: ***Shall** I carry that for you?*\n\n**Mixing conditionals with modals**\n\nA modal can replace *will* or *would*: *If it rains, we **might** stay inside.* *If I had more time, I **could** learn the guitar.*\n\n**Third conditional (for reference):** *If + had + past participle, would have + past participle* talks about an imaginary past: *If we had left earlier, we would have caught the bus.*"
      },
      {
        title: "Worked examples",
        body: "**Model 1: Advice to a visitor (modals underlined in bold)**\n\n*If you visit Le Morne, you **should** bring a hat and plenty of water, because it **can** get very hot. You **mustn't** leave rubbish on the beach. You **don't have to** pay to swim in the lagoon, but you **might** want to hire a snorkel. If I were you, I **would** go early in the morning, when the water is calm.*\n\n*Notes:* **should** gives advice; **can** shows possibility; **mustn't** forbids; **don't have to** says it is not necessary; *If I were you, I would* is a second conditional used for advice.\n\n**Model 2: Choosing the conditional**\n\n- General truth: *If you mix blue and yellow, you **get** green.* (zero)\n- Real plan: *If the cyclone warning **is** lifted, school **will** reopen tomorrow.* (first)\n- Imaginary: *If I **could** speak five languages, I **would** work as a tour guide.* (second)\n\n**Model 3: Deduction from clues**\n\n*Ravi's shoes are covered in sand and his hair is wet.*\n\n- *He **must** have been to the beach.* (strong clues, nearly certain)\n- *He **might** have gone swimming with his cousins.* (possible)\n- *He **can't** have been at home all day.* (the clues show it is impossible)"
      },
      {
        title: "Common mistakes",
        body: "- **Using will in the if-clause.** ✗ *If you will study, you will pass.* ✓ *If you study, you will pass.*\n- **Mixing first and second conditional patterns.** ✗ *If I had wings, I will fly.* ✓ *If I had wings, I **would** fly.*\n- **Must in the past.** ✗ *Yesterday I must go to the dentist.* ✓ *Yesterday I **had to** go.*\n- **Mustn't vs can't for deduction.** ✗ *She mustn't be at school; it's Sunday.* ✓ *She **can't** be at school.*\n- **Of instead of have.** ✗ *I should of known.* ✓ *I should **have** known* (it sounds like \"should've\").\n- **Too many modals at once.** ✗ *You must can come.* ✓ *You must **be able to** come.*"
      }
    ],
    facts: [
      {
        name: "Modal verb",
        note: "can, could, may, might, must, shall, should, will, would: followed by the base form of the verb, never by -s or 'to' (except 'ought to', 'have to')."
      },
      {
        name: "Mustn't vs don't have to",
        note: "Mustn't = forbidden; don't have to = not necessary."
      },
      {
        name: "First conditional",
        note: "If + present simple, will + base verb: real future possibility."
      },
      {
        name: "Second conditional",
        note: "If + past simple, would + base verb: imaginary or unlikely situation; 'If I were…'."
      },
      {
        name: "Zero conditional",
        note: "If + present, present: things that are always true."
      },
      {
        name: "Modals of deduction",
        note: "must = nearly certain true; might/may/could = possible; can't = certain not true."
      },
      {
        name: "Past of must",
        note: "Use had to for past obligation: We had to leave."
      },
      {
        name: "Should have",
        note: "should have + past participle shows regret: I should have listened."
      }
    ],
    quiz: [
      {
        q: "Which sentence is correct?",
        options: [
          "She can sings well.",
          "She can to sing well.",
          "She can sing well.",
          "She cans sing well."
        ],
        answer: 2,
        why: "A modal is followed by the base form of the verb with no -s and no 'to'."
      },
      {
        q: "'You ___ pay; the museum is free on Sundays.' Choose the best answer.",
        options: [
          "don't have to",
          "mustn't",
          "must",
          "should"
        ],
        answer: 0,
        why: "Paying is not necessary, so 'don't have to' is correct; 'mustn't' would mean it is forbidden."
      },
      {
        q: "Which is a correct first conditional?",
        options: [
          "If it will rain, we stay home.",
          "If it rains, we will stay home.",
          "If it rained, we will stay home.",
          "If it rains, we would stay home."
        ],
        answer: 1,
        why: "First conditional: if + present simple, will + base verb."
      },
      {
        q: "'If I ___ a bird, I would fly to Rodrigues.'",
        options: [
          "am",
          "will be",
          "be",
          "were"
        ],
        answer: 3,
        why: "The second conditional uses the past form, and 'were' for every person."
      },
      {
        q: "'Her car is outside, so she ___ be at home.' Choose the best modal.",
        options: [
          "can't",
          "mustn't",
          "must",
          "shouldn't"
        ],
        answer: 2,
        why: "The clue makes us nearly certain, so must is used for deduction."
      },
      {
        q: "Which sentence about the past is correct?",
        options: [
          "Yesterday we must wait an hour.",
          "Yesterday we must waited an hour.",
          "Yesterday we have to wait an hour.",
          "Yesterday we had to wait an hour."
        ],
        answer: 3,
        why: "Had to is the past form of must for obligation."
      },
      {
        q: "'I failed the test. I ___ revised more.'",
        options: [
          "should have",
          "should of",
          "must",
          "would"
        ],
        answer: 0,
        why: "Should have + past participle expresses regret about the past."
      },
      {
        q: "Which is the most polite request?",
        options: [
          "Open the door.",
          "Could you possibly open the door, please?",
          "You must open the door.",
          "Can't you open the door?"
        ],
        answer: 1,
        why: "Could and possibly soften the request, and please adds politeness."
      },
      {
        q: "Which is a zero conditional?",
        options: [
          "If you heat the water, I will make tea.",
          "If I had a kettle, I would boil water.",
          "If you heat water to 100 °C, it boils.",
          "If you had heated it, it would have boiled."
        ],
        answer: 2,
        why: "Zero conditional uses if + present, present for general truths."
      },
      {
        q: "'He ___ be the thief; he was in Rodrigues all week.'",
        options: [
          "must",
          "might",
          "should",
          "can't"
        ],
        answer: 3,
        why: "Can't shows we are sure something is impossible."
      }
    ],
    written: {
      prompt: "Write a short paragraph (80–100 words) giving advice to a new student at your school. Use at least four different modal verbs and one first conditional and one second conditional sentence. Underline the modals.",
      outline: "Paragraph on topic, 80–100 words; at least four different modals used correctly with base verb (e.g. should, must, can, might); one correct first conditional (if + present, will); one correct second conditional (if + past/were, would); comma after a fronted if-clause; modals underlined."
    },
    cards: [
      [
        "What follows a modal verb?",
        "The base form of the verb: can swim, must go."
      ],
      [
        "Mustn't vs don't have to?",
        "Mustn't = forbidden. Don't have to = not necessary."
      ],
      [
        "Pattern of the second conditional?",
        "If + past simple, would + base verb (If I were…, I would…)."
      ],
      [
        "What does 'unless' mean?",
        "If not."
      ],
      [
        "Modal for 'nearly certain'?",
        "must."
      ],
      [
        "Modal for 'certainly not true'?",
        "can't."
      ],
      [
        "Past form of must (obligation)?",
        "had to."
      ],
      [
        "Most polite way to ask?",
        "Could you / Would you mind …?"
      ]
    ],
    practice: [
      {
        prompt: "Complete each sentence with a suitable modal: (a) You ___ wear a helmet on a motorbike; it is the law. (b) It ___ rain later, so take an umbrella. (c) You ___ bring food; lunch is provided.",
        outline: "(a) must / have to (1). (b) might / may / could (1). (c) don't have to / needn't (1). Total 3."
      },
      {
        prompt: "(a) Write three sentences of deduction about this situation, using must, might and can't: 'The classroom is empty, the lights are off and the bags are gone.' (b) Write one zero, one first and one second conditional sentence about the weather in Mauritius. (c) Correct the mistakes: 'If it will rain, we must to stay inside. Yesterday we must cancel the match. I should of checked the forecast.'",
        outline: "(a) 3 marks: one correct, sensible sentence each, e.g. They must have gone home; They might be in the hall; It can't be break time yet. (b) 3 marks: zero (if + present, present), first (if + present, will), second (if + past, would). (c) 3 marks: If it rains, we must stay inside; Yesterday we had to cancel the match; I should have checked the forecast. Total 9."
      }
    ]
  },
  {
    id: "inference",
    grade: 8,
    title: "Reading between the lines: inference",
    summary: "Work out what a writer suggests but does not say directly, and support every inference with evidence from the text.",
    sections: [
      {
        title: "What is inference?",
        body: "A text gives you two kinds of information:\n\n- **Explicit** (stated): the writer says it directly. *Kavi was late.*\n- **Implicit** (implied): you work it out from clues. *Kavi burst through the door, out of breath, his shirt half tucked in.* → He was probably in a hurry, maybe late.\n\nAn **inference** is a sensible conclusion based on **clues in the text** plus **what you already know**.\n\n**Clue + knowledge = inference**\n\n| Clue in the text | What I know | Inference |\n|---|---|---|\n| *Leena kept checking the clock and tapping her foot.* | People do this when impatient or nervous. | Leena is impatient or anxious. |\n| *The fields were brown and cracked.* | Plants need water. | There has been a drought. |\n\nWriters suggest **feelings** through actions, speech and setting rather than naming them. A good reader asks: *Why did the writer include this detail?*"
      },
      {
        title: "Answering inference questions",
        body: "Exam questions often say *What does this suggest…?*, *How can you tell…?* or *Explain in your own words*. Use the **PEE** method:\n\n1. **Point**: state your inference. *Mila is nervous about the exam.*\n2. **Evidence**: quote a short phrase. *She \"read the same line three times\".*\n3. **Explain**: link the evidence to the point. *Reading a line again and again shows she cannot concentrate because she is worried.*\n\n**Tips**\n\n- Keep quotations **short**: three to eight words is usually enough.\n- Do not just repeat the quotation; explain what it shows.\n- An inference must be **reasonable**. *Mila is worried* is supported; *Mila will fail* is not.\n- For a 2-mark question, give one point with clear evidence; for 4 marks, give two developed points.\n\n**Example**: *The old man smiled, but his eyes stayed on the empty chair.* What does this suggest? → He is hiding sadness: the smile is for others, but looking at the empty chair suggests he misses someone."
      },
      {
        title: "Writer's purpose, viewpoint and tone",
        body: "Inference is not only about characters. You can also infer what the **writer** thinks and wants.\n\n**Purpose:** why was the text written? To **inform**, **persuade**, **entertain**, **advise**, **describe** or **argue**. A leaflet full of imperatives (*Book now!*) aims to persuade.\n\n**Viewpoint:** what does the writer feel about the subject? Look at word choice. *The **magnificent** old banyan tree* shows admiration; *the **ugly** concrete block* shows dislike.\n\n**Tone:** the attitude or mood in the writing: angry, humorous, worried, nostalgic, hopeful. Tone comes from:\n\n- **word choice** (*crept* suggests fear or secrecy; *strolled* suggests calm)\n- **sentence length** (short sentences can build tension)\n- **punctuation** (exclamation marks can show excitement or anger)\n\n**Connotations:** words carry feelings beyond their dictionary meaning. *Slim*, *skinny* and *thin* mean nearly the same, but *slim* is positive and *skinny* is often negative. Noticing connotations helps you infer.\n\n**Useful verbs for answers:** *suggests, implies, shows, conveys, hints, reveals, emphasises.* Avoid *proves*: an inference is a reasoned guess, not a proof.\n\n**Words for feelings and attitudes:** anxious, resentful, relieved, determined, ashamed, sympathetic, sceptical, proud, nostalgic, bitter."
      },
      {
        title: "Worked examples",
        body: "**Extract:** *The new hotel rose from the sand like a glass wall. Where the fishing boats had once rested, there were now rows of sunbeds that no villager could afford. Old Mr Lebrun stood at the fence every evening, his hands in his pockets, watching the tourists.*\n\n**Question 1: What does the writer suggest about the hotel? (2 marks)**\n\n*Model answer:* The writer suggests the hotel is cold and unwelcoming to local people. Comparing it to **\"a glass wall\"** implies it blocks the villagers out, like a barrier.\n\n*Why it scores 2:* one clear inference (1) supported by a short quotation that is explained (1).\n\n**Question 2: How might Mr Lebrun feel? Give two points with evidence. (4 marks)**\n\n*Model answer:* Firstly, Mr Lebrun seems **sad and nostalgic**. The detail that the boats **\"had once rested\"** there suggests he remembers how the beach used to be and misses it. Secondly, he may feel **powerless or excluded**. He stands **\"at the fence\"**, which shows he is kept outside, and having **\"his hands in his pockets\"** suggests he can do nothing to change things.\n\n*Why it scores 4:* two different feelings (2), each with a short quotation and an explanation of what it implies (2).\n\n**Weak answer for comparison:** *He feels sad because he is at the fence.* (Only one point, the evidence is not quoted exactly, and it is not explained, so 1 mark at most.)"
      },
      {
        title: "Common mistakes",
        body: "- **Retelling the story** instead of making an inference. Say what the detail **suggests**, not just what happens.\n- **Long quotations.** Copying whole sentences wastes time; pick the key words.\n- **No explanation.** A quotation on its own earns little. Add *This suggests ... because ...*\n- **Wild guesses.** Every inference must be supported by the text. *He will move to Australia* cannot be proved from a fence and a sunset.\n- **Only one point** for a 4-mark question. Match the number of points to the marks.\n- **Copying the question's words** as your answer. Use your own words for the point, then quote as evidence."
      }
    ],
    facts: [
      {
        name: "Explicit information",
        note: "Information stated directly in the text."
      },
      {
        name: "Implicit information",
        note: "Information suggested by clues, which the reader must work out."
      },
      {
        name: "Inference",
        note: "A reasonable conclusion drawn from clues in the text plus the reader's own knowledge."
      },
      {
        name: "PEE",
        note: "Point, Evidence (short quotation), Explain: the structure of a good inference answer."
      },
      {
        name: "Tone",
        note: "The writer's attitude or mood, shown through word choice, sentence length and punctuation."
      },
      {
        name: "Connotation",
        note: "The feelings a word suggests beyond its dictionary meaning, e.g. slim (positive) vs skinny (negative)."
      },
      {
        name: "Writer's purpose",
        note: "Inform, persuade, entertain, advise, describe or argue."
      }
    ],
    quiz: [
      {
        q: "'Zoé slammed her bag down and refused to look at anyone.' What can you infer?",
        options: [
          "Zoé is excited.",
          "Zoé is tired of school.",
          "Zoé is upset or angry.",
          "Zoé has lost her bag."
        ],
        answer: 2,
        why: "Slamming things and avoiding eye contact suggest anger or upset."
      },
      {
        q: "Which of these is an explicit statement?",
        options: [
          "The sky darkened and the birds fell silent.",
          "It was raining heavily.",
          "Everyone reached for their umbrellas.",
          "The streets emptied quickly."
        ],
        answer: 1,
        why: "It states directly that it was raining; the others only suggest it."
      },
      {
        q: "In the PEE method, what does the second E stand for?",
        options: [
          "Explain",
          "Example",
          "Evidence",
          "Ending"
        ],
        answer: 0,
        why: "Point, Evidence, Explain: the final step explains how the evidence supports the point."
      },
      {
        q: "Which inference is best supported by 'The shop's shelves were dusty and half empty'?",
        options: [
          "The owner is rich.",
          "The shop is very popular.",
          "The shop sells only dust.",
          "The shop is not doing well."
        ],
        answer: 3,
        why: "Dust and empty shelves suggest few customers and little new stock."
      },
      {
        q: "'He crept down the stairs, wincing at every creak.' What can you infer?",
        options: [
          "He does not want to be heard.",
          "He is in a great hurry.",
          "The stairs are new.",
          "He is very tired."
        ],
        answer: 0,
        why: "Creeping and wincing at noise suggest he is trying to be quiet."
      },
      {
        q: "Which word has the most negative connotation?",
        options: [
          "slim",
          "skinny",
          "slender",
          "lean"
        ],
        answer: 1,
        why: "Skinny usually suggests someone is unhealthily thin."
      },
      {
        q: "A leaflet says 'Join today! Don't miss out!' Its main purpose is to…",
        options: [
          "inform",
          "describe",
          "persuade",
          "entertain"
        ],
        answer: 2,
        why: "Imperatives and urgency try to persuade the reader."
      },
      {
        q: "Which verb is best to begin an inference?",
        options: [
          "proves",
          "says",
          "copies",
          "suggests"
        ],
        answer: 3,
        why: "An inference is a reasoned reading, so suggests is more accurate than proves."
      },
      {
        q: "'The garden was a jungle of weeds; the gate hung from one hinge.' The tone is mainly…",
        options: [
          "neglected and gloomy",
          "cheerful and lively",
          "angry and loud",
          "funny and light"
        ],
        answer: 0,
        why: "Weeds and a broken gate suggest no one has cared for the place."
      },
      {
        q: "For a 4-mark inference question you should usually give…",
        options: [
          "one long quotation",
          "two points, each with evidence and explanation",
          "a summary of the whole passage",
          "four quotations with no comment"
        ],
        answer: 1,
        why: "Each developed point with evidence earns about 2 marks."
      }
    ],
    written: {
      prompt: "Read: 'Ravi stood at the edge of the stage, gripping his notes so tightly that the paper crumpled. When his name was called, he took a long breath and stepped into the light.' What does this passage suggest about Ravi's feelings? Give two points, using evidence from the text. (4 marks)",
      outline: "1 mark per point, 1 mark per supported explanation. Point 1: he is nervous/anxious; evidence 'gripping his notes so tightly that the paper crumpled'; explains tension/fear. Point 2: he is determined/brave; evidence 'took a long breath and stepped into the light'; explains he calms himself and faces the audience. Short quotations, own explanation."
    },
    cards: [
      [
        "Inference = ?",
        "Clues in the text + what you already know."
      ],
      [
        "Explicit vs implicit?",
        "Explicit is stated; implicit is suggested."
      ],
      [
        "How long should a quotation be?",
        "Short: usually 3 to 8 words."
      ],
      [
        "Tone = ?",
        "The writer's attitude or mood in the text."
      ],
      [
        "Connotation = ?",
        "The feeling a word suggests beyond its meaning."
      ],
      [
        "Sentence starter for an inference?",
        "This suggests … because …"
      ]
    ],
    practice: [
      {
        prompt: "Read: 'Anjali smiled and thanked her aunt for the woolly jumper, then quietly pushed it to the back of the cupboard.' What does this suggest about Anjali's feelings? Give one point and a quotation. (2 marks)",
        outline: "Point (1): she does not really like the gift but is being polite. Evidence and explanation (1): \"quietly pushed it to the back of the cupboard\" shows she does not intend to wear it, while \"smiled and thanked\" shows politeness. Total 2."
      },
      {
        prompt: "Read: 'The bus to Mahébourg was late again. Passengers sighed, checked their phones and shook their heads. One woman announced, to no one in particular, that she would be walking next time. When the bus finally wheezed round the corner, nobody cheered.' (a) What can you infer about how often the bus is late? (2) (b) How do the passengers feel? Give two points with evidence. (4) (c) What is the writer's tone, and which word choice helps to create it? (2)",
        outline: "(a) It is often late (1): \"late again\" / \"next time\" shows it has happened before (1). (b) Two of: frustrated/impatient (\"sighed\", \"shook their heads\"); fed up or determined to change (\"would be walking next time\"); unimpressed even when it arrives (\"nobody cheered\"). 1 for each feeling, 1 for each quotation with explanation (4). (c) Tone: mocking/humorous or weary (1); e.g. \"wheezed\" personifies the bus as old and tired (1). Total 8."
      }
    ]
  },
  {
    id: "formal-letters-g8",
    grade: 8,
    title: "Formal letters",
    summary: "Plan and write a formal letter of request or complaint with the correct layout, polite tone and clear paragraphs.",
    sections: [
      {
        title: "Layout of a formal letter",
        body: "A **formal letter** is written to someone you do not know personally or to an organisation.\n\n**Layout (block style)**\n\n1. **Your address** (top right or top left) and the **date**: *12 March 2026*\n2. **Recipient's name, title and address** (left): *The Manager, Central Water Authority, …*\n3. **Salutation**: *Dear Sir or Madam,* (name unknown) or *Dear Mrs Ramdin,* (name known)\n4. **Subject line** (optional but useful): ***Re: Broken street light on Royal Road***\n5. **Body**: three or four paragraphs\n6. **Closing**: *Yours faithfully,* (after *Dear Sir or Madam*) or *Yours sincerely,* (after a name)\n7. **Signature** and **full name**\n\n| Salutation | Closing |\n|---|---|\n| Dear Sir or Madam | Yours faithfully |\n| Dear Mr Lebon | Yours sincerely |"
      },
      {
        title: "Paragraphs and tone",
        body: "**Paragraph plan**\n\n- **Paragraph 1: purpose.** *I am writing to complain about…* / *I am writing to request…*\n- **Paragraphs 2–3: details.** Facts, dates, places, effects. *Since 3 February, the light outside number 14 has not worked, and two pedestrians have tripped on the uneven pavement.*\n- **Final paragraph: action.** What you want, and by when. *I would be grateful if the light could be repaired by the end of the month. I look forward to your reply.*\n\n**Formal tone**\n\n- No contractions: *I am*, not *I'm*; *do not*, not *don't*.\n- No slang or text language.\n- Polite, firm phrases: *I would appreciate…*, *Could you please…*, *I trust that…*\n- Stay calm even in a complaint; give facts, not insults.\n\n**Informal → formal**: *Fix it ASAP!* → *I would be grateful if this could be repaired as soon as possible.*"
      },
      {
        title: "Kinds of formal letter and useful phrases",
        body: "Formal letters have different purposes. The layout is the same; the content and key phrases change.\n\n| Type | Purpose | Useful opening |\n|---|---|---|\n| **Complaint** | explain a problem and ask for action | *I am writing to complain about ...* |\n| **Request / enquiry** | ask for information or permission | *I am writing to enquire whether ...* |\n| **Application** | apply for a job, course or place | *I wish to apply for the position of ...* |\n| **Suggestion** | propose an idea to someone in charge | *I would like to suggest ...* |\n| **Thanks** | thank an organisation formally | *I am writing to express my sincere thanks for ...* |\n\n**Polite but firm phrases**\n\n- *I would be grateful if you could ...*\n- *I would appreciate it if ...*\n- *I trust that this matter will receive your prompt attention.*\n- *Please find enclosed ...* (when you send something with the letter)\n- *I look forward to hearing from you.*\n\n**Linking words for formal paragraphs:** *firstly, in addition, furthermore, as a result, consequently, however, finally.*\n\n**Check before you finish**\n\n- Is the purpose clear in the **first sentence**?\n- Are there **dates, places and facts**, not vague feelings?\n- Is there a clear **action** at the end?\n- Does the **closing** match the salutation (*faithfully* / *sincerely*)?\n- Are there **no contractions, slang or exclamation marks**?"
      },
      {
        title: "Worked examples",
        body: "**Model letter: a request (body only, about 150 words)**\n\n*Dear Sir or Madam,*\n\n***Re: Request for a guided visit to the sugar museum***\n\n*I am writing on behalf of the Grade 8 students of Riverside College to enquire whether our class could visit your museum on a weekday in May.* ← **purpose in the first sentence**\n\n*We are studying the history of sugar in Mauritius, and a guided visit would help us to understand how cane was processed in the past. There would be 32 students and three teachers. We would prefer the morning, as our bus must return by 1 p.m.* ← **facts: who, why, how many, when**\n\n*I would be grateful if you could tell us which dates are available, the cost per student and whether a guide speaks English and French.* ← **clear, polite requests**\n\n*Thank you for your help. I look forward to hearing from you.*\n\n*Yours faithfully,* ← **matches Dear Sir or Madam**\n*Kavya Ramsamy*\n*Class Captain, Grade 8*\n\n**Improving a sentence**\n\n- Informal: *The toilets are disgusting and nobody does anything!!*\n- Formal: *The toilets have not been cleaned regularly since the start of term, and I would appreciate it if this could be addressed.*"
      },
      {
        title: "Common mistakes",
        body: "- **Mismatched closing.** *Dear Mr Lebon ... Yours faithfully* ✗. Use *Yours sincerely* when you name the person.\n- **Burying the purpose.** Do not start with your life story; say why you are writing in the first sentence.\n- **Contractions and slang.** *I'm*, *can't*, *gonna*, *ASAP* do not belong in a formal letter.\n- **Rudeness in complaints.** Insults weaken your case. Stay calm and factual.\n- **No action requested.** End by saying exactly what you want and, if possible, by when.\n- **Capital letter errors** in the salutation and closing: *Yours faithfully* (capital Y only)."
      }
    ],
    facts: [
      {
        name: "Yours faithfully",
        note: "Closing used after 'Dear Sir or Madam' (name not known)."
      },
      {
        name: "Yours sincerely",
        note: "Closing used after 'Dear Mr/Mrs/Ms + surname' (name known)."
      },
      {
        name: "Opening paragraph",
        note: "States the purpose: 'I am writing to…'."
      },
      {
        name: "Formal register",
        note: "No contractions, slang or abbreviations; polite and precise."
      },
      {
        name: "Letter purposes",
        note: "Complaint, request/enquiry, application, suggestion, thanks: same layout, different key phrases."
      },
      {
        name: "Final paragraph",
        note: "State the action you want, then end politely: I look forward to hearing from you."
      }
    ],
    quiz: [
      {
        q: "You begin 'Dear Sir or Madam'. How do you close?",
        options: [
          "Yours sincerely",
          "Yours faithfully",
          "Best wishes",
          "Love from"
        ],
        answer: 1,
        why: "When the name is unknown, close with 'Yours faithfully'."
      },
      {
        q: "Which sentence suits a formal letter?",
        options: [
          "I'm really fed up with this!",
          "Fix it now pls.",
          "Your service is rubbish.",
          "I would be grateful for a prompt reply."
        ],
        answer: 3,
        why: "It is polite, complete and has no contractions or slang."
      },
      {
        q: "What should the first paragraph of a formal letter do?",
        options: [
          "State why you are writing",
          "Describe your family",
          "Give your signature",
          "Thank them for the reply"
        ],
        answer: 0,
        why: "The opening paragraph states the purpose of the letter."
      },
      {
        q: "Where does the recipient's address go?",
        options: [
          "After the signature",
          "In the subject line",
          "On the left, before the salutation",
          "At the very end"
        ],
        answer: 2,
        why: "The recipient's name and address go on the left above 'Dear…'."
      },
      {
        q: "Which is the best opening for a letter of enquiry?",
        options: [
          "Hi there, hope you're good!",
          "You need to answer my question.",
          "I am writing to enquire whether ...",
          "I'm just wondering, like, if ..."
        ],
        answer: 2,
        why: "It is formal and states the purpose at once."
      },
      {
        q: "Which phrase suits the last paragraph?",
        options: [
          "See you soon!",
          "Bye for now.",
          "That's all, folks.",
          "I look forward to hearing from you."
        ],
        answer: 3,
        why: "It is a polite, formal way to close the body of the letter."
      },
      {
        q: "Which sentence has a contraction that should be removed?",
        options: [
          "We don't have enough buses.",
          "We do not have enough buses.",
          "There are not enough buses.",
          "The buses are not enough."
        ],
        answer: 0,
        why: "Don't is a contraction; write do not."
      },
      {
        q: "You write 'Dear Ms Appadoo'. How do you close?",
        options: [
          "Yours faithfully,",
          "Yours sincerely,",
          "Love,",
          "Cheers,"
        ],
        answer: 1,
        why: "Use Yours sincerely when you know the person's name."
      },
      {
        q: "'Please find enclosed ...' is used when…",
        options: [
          "you want to end the letter",
          "you are complaining",
          "you send a document with the letter",
          "you greet the reader"
        ],
        answer: 2,
        why: "Enclosed means included in the envelope or attached."
      },
      {
        q: "Which detail makes a complaint stronger?",
        options: [
          "The bus is always really bad.",
          "Everyone hates the bus.",
          "The driver is horrible!",
          "Since 3 March the bus has been late on nine mornings."
        ],
        answer: 3,
        why: "Specific dates and numbers are facts that support the complaint."
      }
    ],
    written: {
      prompt: "Write a formal letter (150–200 words) to the manager of your local bus company complaining that the morning bus to your school is often late. Include dates and effects, and say what action you would like.",
      outline: "Correct layout: sender address and date, recipient address, salutation, subject line, matching closing (faithfully/sincerely), name. Para 1 states purpose; middle paragraphs give specific facts (dates, times, effects such as missing lessons); final paragraph requests clear action. Formal tone, no contractions or slang; 150–200 words; accurate spelling and punctuation."
    },
    cards: [
      [
        "Closing after 'Dear Sir or Madam'?",
        "Yours faithfully."
      ],
      [
        "Closing after 'Dear Mrs Ramdin'?",
        "Yours sincerely."
      ],
      [
        "Three features of formal tone?",
        "No contractions, no slang, polite and precise phrasing."
      ],
      [
        "Opening for a request?",
        "I am writing to enquire whether / to request …"
      ],
      [
        "'Please find enclosed' means…",
        "A document is included with the letter."
      ],
      [
        "What goes in the final paragraph?",
        "The action you want, then a polite close."
      ]
    ],
    practice: [
      {
        prompt: "Rewrite these informal sentences in a formal register: (a) Fix the street light now! (b) I'm really fed up with the noise. (c) Can you send me the info ASAP?",
        outline: "(a) I would be grateful if the street light could be repaired as soon as possible (1). (b) I am very concerned about / I wish to complain about the noise (1). (c) I would appreciate it if you could send me the information at your earliest convenience (1). Total 3."
      },
      {
        prompt: "Write a formal letter (180–220 words) to the Director of a regional sports complex, suggesting that it opens its swimming pool to school students on Saturday mornings. Give at least three reasons, deal with one possible objection (such as cost or safety), and end with a clear request.",
        outline: "Layout (2): addresses/date, salutation, subject line, matching closing and name. Content (4): purpose in first sentence; three reasons (e.g. health, water safety on an island, keeping teenagers active); objection answered (e.g. lifeguards, small fee); clear request with time frame. Tone (2): formal, no contractions, polite phrases. Language (2): accurate grammar and spelling, linking words. Total 10."
      }
    ]
  },
  {
    id: "persuasive-writing",
    grade: 8,
    title: "Persuasive and argumentative writing",
    summary: "Structuring an argument, using persuasive techniques, and writing a balanced conclusion.",
    sections: [
      {
        title: "Structure",
        body: "1. **Introduction**: state the issue and your opinion clearly.\n2. **Body paragraphs**: one main point each. Use **PEE**: **P**oint, **E**vidence or example, **E**xplanation.\n3. **Counter-argument**: show you know the other side, then answer it.\n4. **Conclusion**: sum up and end with a strong final thought or call to action.\n\nLink ideas with connectives: *firstly, furthermore, however, on the other hand, therefore, in conclusion*.\n\n**Persuasive or argumentative?**\n\n| Persuasive | Argumentative (discursive) |\n|---|---|\n| Takes **one side** strongly | Looks at **both sides** fairly, then gives a judgement |\n| Uses emotion as well as reason | Relies mainly on **reasons and evidence** |\n| Speeches, adverts, campaign articles | Essays, \"discuss\" questions |\n\nRead the task carefully. *Write an article persuading ...* means take a side. *Discuss the advantages and disadvantages of ...* means argue both sides before deciding.\n\n**A PEE paragraph in action**\n\n***Point:*** *Firstly, banning plastic bags would protect our lagoons.* ***Evidence:*** *Plastic bags blown from beaches often end up in the sea, where turtles can mistake them for jellyfish.* ***Explanation:*** *If we stop using them, fewer animals will be harmed and our coral reefs, which attract visitors, will stay healthy.*\n\n**Counter-argument paragraph:** *Some people argue that paper bags are less convenient. However, reusable cloth bags are strong, cheap and can be used hundreds of times.* Admit the other view, then answer it with **however**."
      },
      {
        title: "Persuasive techniques",
        body: "Remember **AFOREST**:\n- **A**lliteration: *safe, simple, sensible*\n- **F**acts: *Plastic takes hundreds of years to break down.*\n- **O**pinions presented as strong statements\n- **R**hetorical questions: *Do we want our beaches buried in rubbish?*\n- **E**motive language: *heartbreaking, shocking*\n- **S**tatistics (only real ones)\n- **T**riples (rule of three): *cleaner, healthier, happier*\n\nKeep a polite, confident tone. Never invent facts or statistics.\n\n**More techniques**\n\n- **Direct address:** speak to the reader as *you*: *You can make a difference today.*\n- **Inclusive language:** *we, us, our island* makes the reader feel part of a team.\n- **Expert opinion:** *Marine scientists warn that ...* (only real, general claims).\n- **Anecdote:** a short personal story: *Last Sunday, I counted forty bottles on the beach at Flic en Flac.*\n- **Imperatives / call to action:** *Say no. Bring a bag. Spread the word.*\n\n**Tone:** confident and positive, not aggressive. Insulting people who disagree loses readers.\n\n**Openings that hook:** a startling fact, a question, a short anecdote or a vivid picture. **Endings that stay:** return to the opening image, give a call to action, or finish with a memorable triple."
      },
      {
        title: "Planning and paragraphing",
        body: "Spend about **five minutes planning** before writing a 250-word piece.\n\n**A simple plan**\n\n1. **Decide your side** and write your opinion in one sentence.\n2. **List three reasons**, strongest last (readers remember the end).\n3. **Find evidence or an example** for each.\n4. **Note one counter-argument** and your reply.\n5. **Choose an opening hook and a call to action.**\n\n**Paragraph map for a 250-word article**\n\n| Paragraph | Content | About |\n|---|---|---|\n| 1 | Hook + clear opinion | 40 words |\n| 2 | Reason 1 (PEE) | 50 words |\n| 3 | Reason 2 (PEE) | 50 words |\n| 4 | Counter-argument and reply | 50 words |\n| 5 | Strongest reason or conclusion + call to action | 60 words |\n\n**Connectives by job**\n\n- **Adding:** furthermore, moreover, in addition, also\n- **Contrasting:** however, on the other hand, although, nevertheless\n- **Cause and effect:** therefore, as a result, consequently, because\n- **Concluding:** in conclusion, overall, to sum up\n\n**Vary your sentences:** mix short punchy sentences (*It has to stop.*) with longer explaining ones. Start sentences in different ways, not always with *I think*."
      },
      {
        title: "Worked examples",
        body: "**Model opening and first body paragraph (for: \"Every school should have a vegetable garden\")**\n\n*Imagine biting into a tomato you grew yourself, warm from the Mauritian sun.* ← **hook: imagery and direct address** *Every school on our island should have its own vegetable garden, because it teaches skills, improves health and brings students together.* ← **clear opinion with three reasons previewed**\n\n*Firstly, a garden teaches practical skills that no textbook can.* ← **Point** *Students learn how seeds grow, how to compost and how to save water during the dry season.* ← **Evidence/examples** *These are skills they can use at home for the rest of their lives, and they may even inspire future farmers.* ← **Explanation**\n\n**Model counter-argument paragraph**\n\n*Some people say that schools have no space or time for gardening. However, a garden does not need to be large: a few raised beds or even pots along a wall can grow herbs and chillies, and pupils can care for them during clubs.* ← **concede, then rebut with \"however\"**\n\n**Model conclusion**\n\n*Healthier students, useful skills and a greener school: what is there to lose?* ← **triple + rhetorical question** *Ask your headteacher today, and let's get growing.* ← **call to action, inclusive \"let's\"**"
      },
      {
        title: "Common mistakes",
        body: "- **No clear opinion.** The reader must know your view from the first paragraph.\n- **Listing techniques without reasons.** Rhetorical questions and triples decorate an argument; they cannot replace reasons and evidence.\n- **Inventing statistics.** Made-up numbers damage your credibility. Use general facts you know are true, or an anecdote.\n- **Ignoring the other side.** A short counter-argument with a reply makes you more convincing.\n- **Being rude or exaggerating wildly.** *Anyone who disagrees is stupid* turns readers against you.\n- **Weak ending.** Do not just stop; finish with a call to action or a strong final thought."
      }
    ],
    facts: [
      {
        name: "PEE paragraph",
        note: "Point, Evidence, Explanation."
      },
      {
        name: "Counter-argument",
        note: "Present the other side, then explain why your view is stronger."
      },
      {
        name: "Rhetorical question",
        note: "A question asked for effect, not for an answer."
      },
      {
        name: "Persuasive vs argumentative",
        note: "Persuasive takes one side; argumentative weighs both sides before a judgement."
      },
      {
        name: "Call to action",
        note: "An ending that tells the reader what to do, often with imperatives."
      },
      {
        name: "Inclusive language",
        note: "We, us, our: makes the reader feel part of the cause."
      }
    ],
    quiz: [
      {
        q: "What does PEE stand for?",
        options: [
          "Plan, Edit, End",
          "Point, Evidence, Explanation",
          "Persuade, Explain, Entertain",
          "Paragraph, Essay, Ending"
        ],
        answer: 1,
        why: "Point, Evidence, Explanation."
      },
      {
        q: "Which is a rhetorical question?",
        options: [
          "What time is it?",
          "Can we really ignore our dying reefs?",
          "Where is the bus?",
          "How old are you?"
        ],
        answer: 1,
        why: "Asked for effect, not for an answer."
      },
      {
        q: "Which connective introduces a contrast?",
        options: [
          "Furthermore",
          "However",
          "Firstly",
          "Therefore"
        ],
        answer: 1,
        why: "However introduces the other side."
      },
      {
        q: "“Cleaner, greener, safer” is an example of:",
        options: [
          "a rhetorical question",
          "the rule of three",
          "a statistic",
          "passive voice"
        ],
        answer: 1,
        why: "Three items for effect."
      },
      {
        q: "Which is an example of inclusive language?",
        options: [
          "Together, we can protect our island.",
          "You are wrong about this.",
          "They never listen.",
          "I alone know the answer."
        ],
        answer: 0,
        why: "We and our include the reader in the cause."
      },
      {
        q: "A 'discuss' question asks you to…",
        options: [
          "only give your own opinion",
          "consider both sides before giving a judgement",
          "write a story",
          "list facts with no conclusion"
        ],
        answer: 1,
        why: "Discuss means argumentative writing: look at both sides fairly."
      },
      {
        q: "Which connective shows cause and effect?",
        options: [
          "however",
          "moreover",
          "therefore",
          "although"
        ],
        answer: 2,
        why: "Therefore introduces a result or consequence."
      },
      {
        q: "Which is the best way to answer a counter-argument?",
        options: [
          "Ignore it completely.",
          "Insult people who hold it.",
          "Agree and change your opinion.",
          "Admit the other view, then reply with a reason."
        ],
        answer: 3,
        why: "Conceding and rebutting shows you are fair but still convinced."
      },
      {
        q: "Where should your strongest reason usually go?",
        options: [
          "Last, before the conclusion",
          "In the title",
          "Nowhere; keep it secret",
          "Only in the counter-argument"
        ],
        answer: 0,
        why: "Readers remember the end, so finish strongly."
      },
      {
        q: "'Last week I picked up thirty bottles on one small beach.' This technique is…",
        options: [
          "statistic from research",
          "anecdote",
          "rhetorical question",
          "alliteration"
        ],
        answer: 1,
        why: "A short personal story used as evidence is an anecdote."
      }
    ],
    written: {
      prompt: "Write a persuasive article (250 words) for a school magazine: “Single-use plastic bags should be completely banned in Mauritius.” You may agree or disagree.",
      outline: "Clear opinion in introduction; at least two PEE paragraphs; a counter-argument answered; at least three persuasive techniques; connectives; conclusion with call to action; no invented statistics; mostly accurate grammar."
    },
    cards: [
      [
        "AFOREST",
        "Alliteration, Facts, Opinions, Rhetorical questions, Emotive language, Statistics, Triples."
      ],
      [
        "Purpose of a conclusion",
        "Sum up and end with a strong final thought or call to action."
      ],
      [
        "Three connectives for adding ideas",
        "Furthermore, moreover, in addition."
      ],
      [
        "Persuasive vs argumentative?",
        "One side vs both sides then a judgement."
      ],
      [
        "Name two contrast connectives.",
        "However, on the other hand (also although, nevertheless)."
      ],
      [
        "What is a call to action?",
        "An ending telling the reader what to do."
      ]
    ],
    practice: [
      {
        prompt: "Write one PEE paragraph (60–80 words) arguing that students should walk or cycle to school more often.",
        outline: "Point clearly stated (1); relevant evidence or example (1); explanation linking back to the point (1); at least one persuasive technique, e.g. triple or rhetorical question (1). Total 4."
      },
      {
        prompt: "Write a speech (250–300 words) for a school assembly: 'Mobile phones should be allowed in secondary school classrooms.' You may agree or disagree. Include a hook, three reasons in PEE paragraphs, a counter-argument with a reply, at least four different persuasive techniques and a call to action.",
        outline: "Content and argument (4): clear opinion; three relevant, developed reasons; counter-argument fairly stated and answered. Structure (2): hook, logical paragraphs, connectives, strong ending. Techniques (2): four different techniques used naturally (e.g. direct address, triple, rhetorical question, anecdote). Language and audience (2): speech features (Good morning everyone…), polite confident tone, accurate spelling and grammar. Total 10."
      }
    ]
  },
  {
    id: "reports-g8",
    grade: 8,
    title: "Writing reports and articles",
    summary: "Know the difference between a report and an article, and write each with the right structure, headings and tone for its audience.",
    sections: [
      {
        title: "Writing a report",
        body: "A **report** gives **factual information** to a specific reader, often to help them make a decision. It is clear, organised and objective.\n\n**Features**\n\n- **Title** and **To / From / Date / Subject** lines (for a formal report)\n- **Introduction**: purpose of the report. *This report examines how students travel to school.*\n- **Sub-headings** for each section: *Findings*, *Problems*, *Recommendations*\n- **Facts and figures**: *Of 120 students surveyed, 54 (45%) travel by bus.*\n- **Third person, formal tone**, mostly present tense\n- **Conclusion / recommendations**: *It is recommended that the school install bicycle racks.*\n\n**Worked figures**: if 30 of 120 students walk, that is 30 ÷ 120 = 0.25 = **25%**.\n\nAvoid personal feelings: write *Many students found the canteen queue too long*, not *I hate the queue*."
      },
      {
        title: "Writing an article",
        body: "An **article** is written for a magazine, newspaper or school newsletter. It informs **and** interests the reader.\n\n**Features**\n\n- **Headline**: short and catchy, perhaps with alliteration or a pun: *Lagoon Lovers Lend a Hand*\n- **Strapline** (optional): one sentence under the headline that sums up the story\n- **Opening paragraph**: hooks the reader and answers **who, what, where, when**\n- **Body paragraphs**: details, quotations from people, examples\n- **Ending**: a memorable final thought or call to action\n\n**Tone**: lively but suitable for the audience. You may address readers directly: *Have you ever wondered…?*\n\n| | Report | Article |\n|---|---|---|\n| Purpose | inform, recommend | inform and entertain |\n| Headings | sub-headings | headline, maybe sub-headings |\n| Tone | formal, impersonal | engaging, may be personal |\n| Ending | recommendations | memorable thought |"
      },
      {
        title: "Report or article? Language and layout",
        body: "**Comparing the two**\n\n| | Report | Article |\n|---|---|---|\n| **Reader** | a specific person or group (Principal, council) | the general public or magazine readers |\n| **Purpose** | inform and recommend | inform and interest or entertain |\n| **Layout** | title, To/From/Date/Subject, sub-headings | headline, strapline, paragraphs (sub-headings optional) |\n| **Tone** | formal, objective, impersonal | lively, can be personal |\n| **Language** | third person, passive often (*It was found that ...*) | direct address, quotations, descriptive language |\n| **Ending** | recommendations | memorable final thought or call to action |\n\n**Useful report phrases**\n\n- *The purpose of this report is to ...*\n- *A survey of 80 students was carried out.*\n- *The majority of / a minority of / just over half of ...*\n- *It was found that ...*\n- *It is recommended that ...* / *The school should consider ...*\n\n**Turning numbers into words:** 45 % → *just under half*; 75 % → *three quarters*; 8 % → *a small minority*. Mixing figures and words keeps a report readable.\n\n**Using quotations in an article:** *\"I never knew how many crabs live in the mangroves,\" said Grade 8 student Ravi Doorgakant.* Quotations bring real voices and make an article lively."
      },
      {
        title: "Worked examples",
        body: "**Model report (about 160 words)**\n\n**To:** The Principal **From:** Grade 8 Student Council **Date:** 14 June **Subject:** Litter in the school yard\n\n**Introduction**\nThe purpose of this report is to describe the litter problem in the school yard and to suggest solutions. A survey of 80 students was carried out in May.\n\n**Findings**\nIt was found that 60 students (75 %) think the yard is untidy after lunch. The main types of litter are food wrappers and plastic bottles. Only two bins are available for the whole yard.\n\n**Recommendations**\nIt is recommended that four more bins, including two for recycling, be placed near the canteen. In addition, a weekly class rota for a five-minute litter pick could be introduced.\n\n**Conclusion**\nThese simple, low-cost measures would make the yard cleaner and teach responsibility.\n\n*Notes:* headings guide the reader; figures are given as numbers **and** percentages (60 ÷ 80 = 75 %); the tone is impersonal (*It was found*), and recommendations are specific.\n\n**Model article opening**\n\n***Mangrove Magic in the Lagoon*** ← **headline: alliteration**\n*Grade 8 students roll up their sleeves for the coast* ← **strapline**\n\n*Last Saturday, muddy boots and big smiles filled the shoreline as 40 Grade 8 students planted mangrove seedlings with a local conservation group.* ← **who, what, when; lively detail**"
      },
      {
        title: "Common mistakes",
        body: "- **Writing a report like a story.** Avoid *Once upon a time* and personal feelings; use headings and facts.\n- **Wrong percentages.** Divide the part by the total, then × 100: 18 out of 60 = 30 %. Check the parts add up to 100 %.\n- **Vague recommendations.** *Make it better* ✗; *Install two water fountains near the hall* ✓.\n- **Missing headings** in a report, or too many in a short article.\n- **A dull headline.** *Article about the beach* ✗; use alliteration, a pun or strong verbs.\n- **Forgetting the audience.** A report to the Principal is formal; a newsletter article for students can be friendlier."
      }
    ],
    facts: [
      {
        name: "Report",
        note: "Formal, factual text with sub-headings, findings and recommendations, written for a specific reader."
      },
      {
        name: "Article",
        note: "Text for a newspaper or magazine with a headline, engaging opening and lively tone."
      },
      {
        name: "Recommendation",
        note: "A suggested action at the end of a report: 'It is recommended that…'."
      },
      {
        name: "Headline",
        note: "Short, eye-catching title of an article."
      },
      {
        name: "Impersonal phrases",
        note: "It was found that …; A survey was carried out …; It is recommended that …"
      },
      {
        name: "Report vs article ending",
        note: "A report ends with recommendations; an article with a memorable thought or call to action."
      }
    ],
    quiz: [
      {
        q: "Which feature belongs to a report rather than an article?",
        options: [
          "A catchy headline",
          "Recommendations",
          "Rhetorical questions",
          "A joke in the opening"
        ],
        answer: 1,
        why: "Reports end with recommendations for action."
      },
      {
        q: "24 out of 80 students cycle to school. What percentage is that?",
        options: [
          "24%",
          "32%",
          "30%",
          "20%"
        ],
        answer: 2,
        why: "24 ÷ 80 = 0.3 = 30%."
      },
      {
        q: "Which is the best opening for a school newsletter article?",
        options: [
          "This report examines the beach clean-up.",
          "Findings: 40 bags of rubbish.",
          "To: The Principal.",
          "Forty bags of rubbish vanished from Flic en Flac beach on Saturday, thanks to Grade 8."
        ],
        answer: 3,
        why: "It hooks the reader and answers who, what, where and when."
      },
      {
        q: "The tone of a report should be…",
        options: [
          "formal and objective",
          "chatty and funny",
          "angry and emotional",
          "poetic"
        ],
        answer: 0,
        why: "A report gives facts impartially in a formal tone."
      },
      {
        q: "Which sentence is written in an impersonal report style?",
        options: [
          "I reckon loads of kids walk.",
          "Wow, so many people walk!",
          "It was found that most students walk to school.",
          "You won't believe how many walk."
        ],
        answer: 2,
        why: "It was found that … is formal and impersonal."
      },
      {
        q: "18 out of 60 students buy lunch at the canteen. What percentage is that?",
        options: [
          "18 %",
          "33 %",
          "42 %",
          "30 %"
        ],
        answer: 3,
        why: "18 ÷ 60 × 100 = 30 %."
      },
      {
        q: "What is the main purpose of the recommendations section?",
        options: [
          "To suggest specific actions",
          "To entertain the reader",
          "To give the history of the school",
          "To quote students"
        ],
        answer: 0,
        why: "Recommendations tell the reader what should be done."
      },
      {
        q: "Which headline is most effective for a school article?",
        options: [
          "An article about some students",
          "Lagoon Heroes Clear the Coast",
          "Things that happened on Saturday",
          "Report number 3"
        ],
        answer: 1,
        why: "It is short, uses alliteration and suggests the story."
      },
      {
        q: "Which feature belongs to an article rather than a report?",
        options: [
          "To / From / Date / Subject lines",
          "a Recommendations heading",
          "quotations from people involved",
          "impersonal passive phrases throughout"
        ],
        answer: 2,
        why: "Articles use real voices to make the story lively."
      },
      {
        q: "75 % could be written in words as…",
        options: [
          "a small minority",
          "just under half",
          "nearly all of them, almost 100 %",
          "three quarters"
        ],
        answer: 3,
        why: "75 % is three quarters."
      }
    ],
    written: {
      prompt: "Your class surveyed 60 students about lunch: 27 bring food from home, 18 buy from the canteen and 15 skip lunch. Write a short report (150–180 words) to the Principal with headings, the figures as percentages and two recommendations.",
      outline: "To/From/Date/Subject or title; introduction stating purpose; findings with correct percentages (home 45%, canteen 30%, skip 25%); comment on concern about skipping lunch; two clear recommendations (e.g. cheaper healthy options, longer break); sub-headings; formal impersonal tone; 150–180 words."
    },
    cards: [
      [
        "Purpose of a report?",
        "To inform a specific reader and recommend action."
      ],
      [
        "What is a strapline?",
        "A one-sentence summary under an article's headline."
      ],
      [
        "Phrase to begin a recommendation?",
        "'It is recommended that…'."
      ],
      [
        "Report phrase to introduce results?",
        "It was found that …"
      ],
      [
        "How to work out a percentage?",
        "Part ÷ total × 100."
      ],
      [
        "Purpose of a headline?",
        "To grab attention and hint at the story."
      ]
    ],
    practice: [
      {
        prompt: "40 students were asked how they travel to school: 22 by bus, 10 walk, 6 by car and 2 cycle. (a) Write each figure as a percentage. (b) Write one sentence for a report describing the result, using a phrase such as 'just over half'.",
        outline: "(a) Bus 55 %, walk 25 %, car 15 %, cycle 5 % (2; 1 for two correct). (b) e.g. Just over half of the students (55 %) travel by bus, while a quarter walk (1). Total 3."
      },
      {
        prompt: "Your school held a Science and Environment Fair. Write an article (200–250 words) for the school newsletter. Include a headline, a strapline, an opening that answers who, what, where and when, at least one quotation from a visitor or student, and an ending with a call to action. Then write two sentences explaining how your article differs from a report on the same event.",
        outline: "Article features (3): headline, strapline, quotation(s). Content (3): clear who/what/where/when opening; developed details of the fair; engaging ending with call to action. Style (2): lively tone suited to students, varied sentences, accurate language. Explanation (2): e.g. a report would be formal with headings and recommendations, written for a specific reader such as the Principal; an article aims to interest a wider audience. Total 10."
      }
    ]
  },
  {
    id: "figurative-language",
    grade: 8,
    title: "Figurative language: simile, metaphor, personification",
    summary: "Identify similes, metaphors, personification and other devices, and explain the effect they create on the reader.",
    sections: [
      {
        title: "The main devices",
        body: "**Figurative language** describes something by comparing it to something else, so the reader sees it in a new way.\n\n| Device | What it does | Example |\n|---|---|---|\n| **Simile** | compares using *like* or *as* | *The lagoon was as smooth **as** glass.* |\n| **Metaphor** | says something **is** something else | *The classroom **was** a zoo.* |\n| **Personification** | gives human qualities to a non-human thing | *The wind **whispered** through the cane fields.* |\n| **Hyperbole** | deliberate exaggeration | *I've told you a million times!* |\n| **Onomatopoeia** | word that sounds like its meaning | *buzz, crash, splash* |\n| **Alliteration** | same first sound in nearby words | *silver sand and sparkling sea* |\n\n**Simile or metaphor?** Look for *like* or *as*. *Her voice was like honey* = simile. *Her voice was honey* = metaphor."
      },
      {
        title: "Explaining the effect",
        body: "Naming a device earns few marks. You must explain **its effect**: what picture or feeling it creates and why the writer chose it.\n\n**Method: Name it, Quote it, Explain it**\n\n*The cyclone roared across the island like a hungry beast.*\n\n- **Device**: simile (*like a hungry beast*) and personification (*roared*).\n- **Effect**: comparing the cyclone to a hungry beast makes it seem alive, violent and impossible to stop. *Roared* adds loud, frightening sound, so the reader feels the danger.\n\n**Useful words for effects**: *suggests, emphasises, creates an image of, makes the reader feel, highlights*.\n\n**Another example**: *Time crawled during the maths test.* Personification: *crawled* suggests time moved painfully slowly, showing the student's boredom or anxiety.\n\nAvoid vague comments like *it makes it more interesting*. Say **how** and **why**."
      },
      {
        title: "Sound devices and imagery",
        body: "Writers also use the **sound** of words and **imagery** that appeals to the senses.\n\n| Device | What it is | Example |\n|---|---|---|\n| **Alliteration** | the same first sound in words close together | *the **s**ilver **s**ea **s**parkled* |\n| **Assonance** | repeated vowel sounds | *the **oa**ks **o**n the l**o**nely r**oa**d* |\n| **Onomatopoeia** | words that sound like their meaning | *splash, hiss, crackle, buzz* |\n| **Sibilance** | repeated *s* or *sh* sounds | *the **s**ea **s**ighed and **sh**ifted* (can sound soft or sinister) |\n| **Oxymoron** | two opposite ideas together | *a deafening silence* |\n| **Pathetic fallacy** | weather or setting that reflects a mood | *Dark clouds gathered as the bad news arrived.* |\n\n**Imagery** means creating a picture in the reader's mind. It often appeals to the **five senses**: sight, sound, smell, taste and touch. *The salty, warm air smelled of frying gâteaux piments* appeals to smell and touch.\n\n**Extended metaphor:** a metaphor continued over several lines. *Life is a sea: some days the water is calm, some days the waves crash over you, but you learn to swim.*\n\n**Literal vs figurative**\n\n- **Literal:** words mean exactly what they say. *The classroom was very noisy.*\n- **Figurative:** words are used imaginatively to create an effect. *The classroom was a zoo.*\n\n**Using devices in your own writing:** choose **fresh** comparisons. *As white as snow* is a cliché (and not very Mauritian!); *as white as the sand at Belle Mare* is fresher and creates a local picture."
      },
      {
        title: "Worked examples",
        body: "**Annotated extract**\n\n*The cyclone **prowled** around the island all night, **howling** at every window.* ← **personification**: the cyclone is like a hunting animal; *prowled* suggests danger and patience. *Rain **hammered** the roof **like a thousand angry fists**.* ← **metaphor** (*hammered*) and **simile** (*like ... fists*): the rain sounds violent and deliberate. *By morning the garden was **a battlefield** of broken branches.* ← **metaphor**: shows the scale of the damage.\n\n**Model answer: How does the writer show that the cyclone is frightening? (4 marks)**\n\n*The writer personifies the cyclone as an animal that **\"prowled\"** around the island, suggesting it is a predator waiting to attack, which makes it seem threatening. The simile **\"like a thousand angry fists\"** makes the rain sound violent, as if it is deliberately trying to break in. The number \"thousand\" exaggerates the noise and shows how overwhelming the storm is.*\n\n*Why it works:* names the device, quotes briefly, and explains the **effect on the reader** (threat, violence, fear) rather than just labelling.\n\n**Improving a weak explanation**\n\n- Weak: *\"The waves crashed\" is onomatopoeia. It is a good description.*\n- Strong: *The onomatopoeia **\"crashed\"** lets the reader hear the violent sound of the waves, making the sea feel powerful and dangerous.*"
      },
      {
        title: "Common mistakes",
        body: "- **Mixing up simile and metaphor.** If it uses *like* or *as*, it is a simile; if it says one thing **is** another, it is a metaphor.\n- **Just naming the device** (\"This is a simile.\") without explaining its effect.\n- **Saying \"it makes it more interesting\"** or \"it helps the reader imagine\". Be precise: what feeling or picture does it create?\n- **Quoting too much.** Pick the key word or phrase.\n- **Using clichés** in your own writing (*as cold as ice*, *as brave as a lion*). Invent fresh comparisons.\n- **Overloading.** Five similes in one sentence confuse the reader; one well-chosen device is stronger."
      }
    ],
    facts: [
      {
        name: "Simile",
        note: "Comparison using 'like' or 'as': as quick as a mongoose."
      },
      {
        name: "Metaphor",
        note: "Says one thing is another, without 'like' or 'as': the sun was a golden coin."
      },
      {
        name: "Personification",
        note: "Gives human actions or feelings to an object, animal or idea: the sea sighed."
      },
      {
        name: "Hyperbole",
        note: "Deliberate exaggeration for effect."
      },
      {
        name: "Explaining effect",
        note: "Name the device, quote it, then explain the image or feeling it creates."
      },
      {
        name: "Alliteration",
        note: "Repetition of the same first sound in nearby words: silver sea sparkled."
      },
      {
        name: "Pathetic fallacy",
        note: "Weather or setting that reflects characters' feelings or the mood."
      },
      {
        name: "Imagery",
        note: "Language that creates a picture by appealing to the senses."
      }
    ],
    quiz: [
      {
        q: "'The stars were diamonds scattered on velvet.' This is…",
        options: [
          "a simile",
          "onomatopoeia",
          "alliteration",
          "a metaphor"
        ],
        answer: 3,
        why: "It says the stars were diamonds without using 'like' or 'as'."
      },
      {
        q: "Which sentence contains personification?",
        options: [
          "The old bus groaned up the hill.",
          "The bus was as slow as a snail.",
          "The bus was red and white.",
          "The bus went beep beep."
        ],
        answer: 0,
        why: "Groaning is a human action given to the bus."
      },
      {
        q: "'I'm so hungry I could eat a horse' is an example of…",
        options: [
          "simile",
          "hyperbole",
          "metaphor",
          "onomatopoeia"
        ],
        answer: 1,
        why: "It is a deliberate exaggeration."
      },
      {
        q: "Which is the best explanation of effect for 'the waves crashed'?",
        options: [
          "It is a verb.",
          "It makes it interesting.",
          "Onomatopoeia: 'crashed' lets the reader hear the loud, violent waves.",
          "It is about the sea."
        ],
        answer: 2,
        why: "It names the device and explains the sound and feeling it creates."
      },
      {
        q: "'The leaves whispered secrets to the wind' contains…",
        options: [
          "personification",
          "simile",
          "onomatopoeia",
          "alliteration"
        ],
        answer: 0,
        why: "Leaves cannot whisper; they are given a human action."
      },
      {
        q: "Which is an example of alliteration?",
        options: [
          "The bus was as slow as a snail.",
          "Big brown buses bumped along.",
          "The bus is a tortoise.",
          "Beep! went the bus."
        ],
        answer: 1,
        why: "Repeated b sounds at the start of nearby words is alliteration."
      },
      {
        q: "'A deafening silence' is an example of…",
        options: [
          "simile",
          "hyperbole",
          "oxymoron",
          "onomatopoeia"
        ],
        answer: 2,
        why: "Deafening and silence are opposites placed together."
      },
      {
        q: "Storm clouds gather as a character receives bad news. This is…",
        options: [
          "onomatopoeia",
          "a simile",
          "alliteration",
          "pathetic fallacy"
        ],
        answer: 3,
        why: "The weather reflects the mood of the scene."
      },
      {
        q: "Which phrase is a cliché?",
        options: [
          "as cold as ice",
          "as white as the sand at Belle Mare",
          "as loud as the market on a Saturday",
          "as slow as the queue at the bank"
        ],
        answer: 0,
        why: "As cold as ice is overused and no longer fresh."
      },
      {
        q: "Which sentence is literal?",
        options: [
          "The classroom was a zoo.",
          "The classroom was very noisy.",
          "The classroom exploded with noise.",
          "The classroom screamed."
        ],
        answer: 1,
        why: "It means exactly what it says, with no figurative device."
      }
    ],
    written: {
      prompt: "Write a descriptive paragraph (100–120 words) about a storm arriving over a Mauritian beach. Include one simile, one metaphor and one example of personification. Then, in two or three sentences, explain the effect of your metaphor.",
      outline: "Vivid paragraph on topic, 100–120 words; one correct simile (like/as), one metaphor, one personification, each identifiable; explanation names the metaphor, quotes it and explains the image/feeling created (e.g. menace, power), not just 'interesting'."
    },
    cards: [
      [
        "Simile vs metaphor?",
        "Simile uses 'like' or 'as'; metaphor says it IS something else."
      ],
      [
        "Personification = ?",
        "Giving human qualities to a non-human thing."
      ],
      [
        "Three steps to analyse a device?",
        "Name it, quote it, explain its effect."
      ],
      [
        "Example of onomatopoeia?",
        "Splash, buzz, sizzle, crash."
      ],
      [
        "Oxymoron = ?",
        "Two opposite ideas together: a deafening silence."
      ],
      [
        "Pathetic fallacy = ?",
        "Weather or setting reflecting the mood."
      ],
      [
        "Literal vs figurative?",
        "Exact meaning vs imaginative meaning for effect."
      ]
    ],
    practice: [
      {
        prompt: "Identify the device in each: (a) The sun smiled down on the beach. (b) The waves were as tall as houses. (c) Sizzle went the sausages.",
        outline: "(a) personification (1). (b) simile, also hyperbole accepted (1). (c) onomatopoeia (1). Total 3."
      },
      {
        prompt: "Read: 'The market was a beehive of noise. Vendors shouted like competing radios, and the smell of ripe pineapple wrapped itself around every shopper. Above it all, the old clock tower watched patiently.' (a) Identify four devices, quoting each. (4) (b) Choose two of them and explain their effect on the reader in detail. (4) (c) Write two sentences of your own describing a bus station, using one fresh simile and one example of pathetic fallacy. (2)",
        outline: "(a) Metaphor 'a beehive of noise'; simile 'like competing radios'; personification 'wrapped itself around' or 'watched patiently'; imagery of smell 'ripe pineapple' (1 each, max 4). (b) Per device: 1 for a clear effect (busy, buzzing, crowded; loud and chaotic; the smell is strong and inviting; the clock seems calm and wise amid the rush) and 1 for developing the explanation with word-level comment (max 4). (c) 1 for a fresh, correct simile; 1 for weather or setting reflecting mood. Total 10."
      }
    ]
  },
  {
    id: "summary-g8",
    grade: 8,
    title: "Note making and summary",
    summary: "Pick out the main points of a text as notes, then turn them into a short, fluent summary in your own words within a word limit.",
    sections: [
      {
        title: "Making notes",
        body: "**Note making** means picking out only the **main points** that answer a given question.\n\n**Steps**\n\n1. Read the **question** carefully: what exactly must you find? (e.g. *the benefits of mangroves*)\n2. Read the text once for general meaning.\n3. Read again and **underline** the relevant points only.\n4. Write each point as a **short note**, one per line, using your own words where possible.\n\n**What to leave out**: examples, repetitions, quotations, statistics that are not needed, and the writer's opinions if the question asks for facts.\n\n**Example text**: *Mangroves, such as those at Ferney and Pointe d'Esny, protect the coast. Their thick roots trap mud and slow down waves during storms. They are also nurseries where young fish shelter before moving to the reef.*\n\n**Notes (benefits)**:\n- protect coast from erosion\n- roots slow waves in storms\n- shelter for young fish"
      },
      {
        title: "Writing the summary",
        body: "A **summary** turns notes into **continuous prose**: full sentences in a paragraph.\n\n**Rules**\n\n- Use **your own words** as far as possible. Do not copy whole sentences.\n- Keep within the **word limit** (for example, no more than 80 words). Count your words.\n- **No introduction or conclusion** of your own and **no opinions**.\n- Use **linking words** to join points: *also, in addition, furthermore, as well as, which*.\n- **Combine** points into one sentence when you can.\n\n**From notes to summary**\n\n*Mangroves protect the coast from erosion, as their roots slow down waves during storms. In addition, they provide shelter for young fish.* (25 words)\n\n**Shortening techniques**\n\n| Long | Short |\n|---|---|\n| *apples, mangoes, lychees and bananas* | *fruit* |\n| *in spite of the fact that* | *although* |\n| *at this moment in time* | *now* |"
      },
      {
        title: "Paraphrasing and checking your summary",
        body: "**Paraphrasing** means expressing the same idea in **your own words**. Examiners reward this because it shows you understand.\n\n**Ways to paraphrase**\n\n- **Use synonyms:** *reduces* → *cuts*; *numerous* → *many*; *commence* → *start*.\n- **Change the word class:** *The decision to protect the forest* → *Deciding to protect the forest*.\n- **Change the sentence structure:** *Because the roads are crowded, journeys take longer* → *Crowded roads make journeys longer.*\n- **Generalise lists:** *buses, trains, taxis and vans* → *public and private transport*.\n\nSome words have no simple synonym (technical words like *mangrove* or *Metro Express*). It is fine to keep those.\n\n**Types of summary task**\n\n- **Selective summary:** only the points that answer the question (e.g. *the disadvantages* only).\n- **Whole-text summary:** the main ideas of the whole passage, briefly.\n\n**Checklist before you hand in**\n\n1. Does every point answer **the question**?\n2. Is it in **continuous prose**, not notes or bullets?\n3. Is it **within the word limit**? Write the number of words at the end if asked.\n4. Have I used **my own words** where possible?\n5. Have I removed **examples, repetition, quotations and my opinions**?\n6. Is it in the **third person** and the right tense?\n\n**Counting words:** count every word, including small ones like *a*, *the* and *of*. Hyphenated words such as *air-conditioned* usually count as one."
      },
      {
        title: "Worked examples",
        body: "**Text:** *Coral reefs around Mauritius are home to hundreds of species of fish, which attract divers and snorkellers from all over the world. Tourism linked to the reefs brings money and jobs to coastal villages. The reefs also act as a natural barrier: they break the force of waves before they reach the shore, which reduces erosion of beaches. However, reefs are under threat from rising sea temperatures, which cause bleaching, and from pollution washed down from the land.*\n\n**Question:** Summarise the benefits of coral reefs. (No more than 40 words.)\n\n**Step 1: Notes (benefits only)**\n\n- home to many fish species\n- attract tourists → money, jobs for coastal villages\n- break waves → less beach erosion\n\n*Left out:* the threats (not asked), \"from all over the world\" (detail).\n\n**Step 2: Summary**\n\n*Coral reefs support many kinds of fish and attract visitors, bringing income and employment to coastal communities. They also protect beaches by weakening waves before they reach the shore, reducing erosion.* **(31 words)**\n\n*Notes:* own words (*income and employment* for *money and jobs*); linking word *also*; no opinion; within the limit.\n\n**A weak version for comparison:** *I think coral reefs are amazing. They are home to hundreds of species of fish, which attract divers and snorkellers from all over the world, and they are under threat.* (Opinion, copied wording, includes a threat that was not asked for.)"
      },
      {
        title: "Common mistakes",
        body: "- **Copying whole sentences** from the text. Change the words and the structure.\n- **Including points that do not answer the question,** such as disadvantages when only advantages were asked for.\n- **Going over the word limit.** Combine points and cut unnecessary words.\n- **Adding your own opinion** or an introduction like *This passage is about ...*\n- **Writing in note form** when the question asks for a summary in continuous prose.\n- **Keeping examples and lists** instead of generalising them."
      }
    ],
    facts: [
      {
        name: "Note making",
        note: "Picking out only the relevant main points, written briefly, one per line."
      },
      {
        name: "Summary",
        note: "A paragraph of continuous prose giving the main points in your own words within a word limit."
      },
      {
        name: "What to omit",
        note: "Examples, repetition, quotations, unnecessary figures and personal opinions."
      },
      {
        name: "Generalising",
        note: "Replace lists with one umbrella word: 'cars, buses and vans' → 'vehicles'."
      },
      {
        name: "Paraphrase",
        note: "Say the same idea in your own words: synonyms, new structure, general terms."
      },
      {
        name: "Selective summary",
        note: "Include only the points that answer the specific question."
      }
    ],
    quiz: [
      {
        q: "Which should NOT go in a summary?",
        options: [
          "Main points",
          "Linking words",
          "Your own words",
          "Your personal opinion"
        ],
        answer: 3,
        why: "A summary reports the text's main points, not your views."
      },
      {
        q: "'Cats, dogs, rabbits and hamsters' can be shortened to…",
        options: [
          "pets",
          "cats and others",
          "animals and things",
          "mammals and so on"
        ],
        answer: 0,
        why: "'Pets' is a single umbrella word covering the list."
      },
      {
        q: "A summary should be written as…",
        options: [
          "a bulleted list",
          "one or more paragraphs of full sentences",
          "a table",
          "single words"
        ],
        answer: 1,
        why: "Notes are lists; a summary is continuous prose."
      },
      {
        q: "What is the first step in note making?",
        options: [
          "Count the words",
          "Copy the first paragraph",
          "Read the question to know what to look for",
          "Write the conclusion"
        ],
        answer: 2,
        why: "You need to know exactly which points the question asks for."
      },
      {
        q: "Which is the best paraphrase of 'The town has numerous restaurants'?",
        options: [
          "The town has numerous restaurants.",
          "Restaurants are numerous in town.",
          "The town has many places to eat.",
          "The town has some restaurants, I think."
        ],
        answer: 2,
        why: "It keeps the meaning but uses new words."
      },
      {
        q: "A question asks for the disadvantages of tourism. What should you leave out?",
        options: [
          "Damage to coral reefs",
          "Traffic in coastal villages",
          "Rising prices for local people",
          "The advantages of tourism"
        ],
        answer: 3,
        why: "A selective summary includes only the points asked for."
      },
      {
        q: "Which is a good generalisation for 'cyclones, floods and droughts'?",
        options: [
          "extreme weather",
          "rain",
          "the sea",
          "climate facts"
        ],
        answer: 0,
        why: "All three are kinds of extreme weather."
      },
      {
        q: "What is the main difference between notes and a summary?",
        options: [
          "Notes must be longer.",
          "A summary is in full sentences; notes are brief points.",
          "A summary includes your opinion.",
          "Notes use linking words."
        ],
        answer: 1,
        why: "A summary is continuous prose; notes are short lines."
      },
      {
        q: "Which linking word adds a point?",
        options: [
          "however",
          "although",
          "in addition",
          "despite"
        ],
        answer: 2,
        why: "In addition introduces another point."
      },
      {
        q: "How many words are in: 'Mangroves protect the coast from erosion'?",
        options: [
          "5",
          "7",
          "8",
          "6"
        ],
        answer: 3,
        why: "Mangroves / protect / the / coast / from / erosion = 6 words."
      }
    ],
    written: {
      prompt: "Read: 'The Metro Express links Port Louis to Curepipe. Many commuters say it has cut their travel time, sometimes by half. It also reduces the number of cars on the motorway, which means less traffic and less pollution. Trains are air-conditioned and run frequently, making journeys more comfortable.' Make notes on the advantages of the Metro Express, then write a summary in no more than 40 words.",
      outline: "Notes: faster/shorter travel time; fewer cars so less traffic; less pollution; comfortable (air-conditioned); frequent service. Summary: continuous prose, own words, all or most points, linking words, no opinion or introduction, 40 words or fewer."
    },
    cards: [
      [
        "Notes vs summary?",
        "Notes are brief points in a list; a summary is a paragraph of full sentences."
      ],
      [
        "Shorter way to say 'in spite of the fact that'?",
        "Although."
      ],
      [
        "Three things to leave out of a summary?",
        "Examples, repetition, your own opinion."
      ],
      [
        "Paraphrase = ?",
        "Same meaning, your own words."
      ],
      [
        "Selective summary?",
        "Only the points that answer the question."
      ],
      [
        "Should a summary have an introduction?",
        "No: go straight into the points."
      ]
    ],
    practice: [
      {
        prompt: "Rewrite in your own words: (a) 'The meeting commenced at nine.' (b) 'There are numerous difficulties.' (c) Shorten 'pens, pencils, rulers and erasers' into one phrase.",
        outline: "(a) The meeting started/began at nine (1). (b) There are many problems (1). (c) stationery / writing equipment (1). Total 3."
      },
      {
        prompt: "Read: 'Many families in Mauritius now grow vegetables at home. Doing so saves money, because there is less need to buy produce at the market. Home-grown food is often fresher and is free from chemicals if grown carefully. Gardening is also good exercise and a way for children and grandparents to spend time together. However, it takes time, and pests such as snails can destroy a crop overnight.' (a) Make notes on the advantages of growing vegetables at home. (b) Write a summary of the advantages in no more than 45 words, in your own words.",
        outline: "(a) Notes (4): saves money / less buying; fresher food; fewer chemicals; exercise; family time across generations (1 each, max 4). (b) Summary (6): at least four relevant points (up to 3); continuous prose with linking words (1); own words (1); within 45 words and no disadvantages or opinions (1). Model: Growing vegetables at home cuts food costs and gives families fresher produce with fewer chemicals. It also provides exercise and lets children and grandparents spend time together. (27 words). Total 10."
      }
    ]
  },
  {
    id: "drama-g8",
    grade: 8,
    title: "Reading a play",
    summary: "Understand how a play script works, from stage directions to dialogue, and how playwrights reveal character and build tension.",
    sections: [
      {
        title: "How a script works",
        body: "A **play** is written to be performed. Its script looks different from a story.\n\n| Feature | What it is | Example |\n|---|---|---|\n| **Cast list** | the characters, at the start | *JEAN, a fisherman; MILA, his daughter* |\n| **Act / scene** | large / small divisions of the play | *Act 1, Scene 2* |\n| **Dialogue** | the words spoken; the name comes first, no speech marks | *MILA: Papa, the boat is leaking!* |\n| **Stage directions** | instructions in *italics* or brackets for actors and set | *(She runs to the door.)* |\n| **Monologue** | a long speech by one character | |\n| **Aside** | a remark to the audience that other characters do not hear | |\n\n**Stage directions** tell us the **setting** (*A small kitchen in Mahébourg, evening*), **actions**, **tone of voice** (*angrily*, *whispering*) and **sound or lighting** (*Thunder. Lights dim.*). They are a big clue to character and mood."
      },
      {
        title: "Character and tension",
        body: "In a play, we learn about characters through:\n\n- **What they say**: word choice, questions, interruptions\n- **How they say it**: stage directions such as *(coldly)*, *(hesitating)*\n- **What they do**: actions, movements\n- **What others say about them**\n\n**Example**\n\n*KAVI: (not looking up) I'm fine.*\n*LEENA: You haven't eaten all day.*\n*KAVI: (sharply) I said I'm fine.*\n\nThe direction *not looking up* and the short repeated line suggest Kavi is hiding a problem; *sharply* shows irritation.\n\n**Building tension**: short lines, interruptions (shown by a dash —), pauses (*Silence.*), secrets the audience knows but a character does not (**dramatic irony**), and a scene ending on a question or surprise.\n\nWhen you write about a play, always think about the **audience**: *How would an audience react at this moment?*"
      },
      {
        title: "Performing and writing about drama",
        body: "**Staging a scene**\n\nA play comes alive when it is performed. Think about:\n\n- **Voice:** volume, pace, pauses and tone. A pause before a reply can show shock or guilt.\n- **Movement and position:** who stands close, who turns away. A character who stands while others sit can seem powerful.\n- **Facial expression and gesture:** a glance, folded arms, a shaking hand.\n- **Set, props, lighting and sound:** a single spotlight can isolate a character; the sound of rain can create a gloomy mood.\n\n**Key words**\n\n| Term | Meaning |\n|---|---|\n| **Playwright** | the person who writes a play |\n| **Protagonist** | the main character |\n| **Conflict** | a struggle between characters or ideas that drives the plot |\n| **Climax** | the point of highest tension |\n| **Resolution** | how the conflict ends |\n| **Props** | objects used on stage (a phone, a letter) |\n\n**Writing about a play**\n\nQuestions often ask *How does the playwright create tension?* or *What do we learn about this character?* Remember the four ways we learn about a character: **what they say**, **what they do** (stage directions), **what others say about them**, and **how others react to them**.\n\nAlways refer to the **audience**, not the reader: *The audience feels anxious because ...* Plays are written to be watched."
      },
      {
        title: "Worked examples",
        body: "**Annotated script extract**\n\n*A kitchen. Evening. A single lamp is on.* ← **stage direction: dim light creates a tense mood**\n\n*MUM: (without looking up) You're late.*\n← **short line; not looking up suggests anger she is holding back**\n*KAVI: The bus broke down. (He puts his bag down very slowly.)*\n← **slow action hints he is hiding something**\n*MUM: Strange. Mrs Bholah saw you at the beach at four o'clock.*\n← **dramatic irony ends: Mum already knows; the audience waits to see if Kavi admits it**\n*(Silence. KAVI looks at the door.)*\n← **pause and glance at the exit build tension: will he run, lie or confess?**\n\n**Model answer: How does the playwright create tension in this extract? (4 marks)**\n\n*The playwright creates tension through Mum's short, cold lines such as \"You're late\", and the stage direction \"without looking up\", which suggests she is angry but controlling it. Tension rises when Mum reveals that Mrs Bholah saw Kavi at the beach, because the audience realises she knows he is lying. Finally, the \"Silence\" and Kavi looking \"at the door\" create a pause in which the audience waits anxiously to see what he will do.*\n\n*Why it works:* three clear methods (dialogue, stage directions, revelation and pause), short quotations, and comments on the **audience's** feelings."
      },
      {
        title: "Common mistakes",
        body: "- **Using speech marks in a script.** Put the character's name, a colon, then the words: *MILA: Hello.*\n- **Writing stage directions as dialogue.** Directions go in brackets or italics and are not spoken.\n- **Forgetting the audience.** Write *the audience* rather than *the reader* when analysing a play.\n- **Retelling the plot** instead of analysing how the playwright creates an effect.\n- **Too many stage directions** in your own script, or none at all. Use them to show key actions and feelings.\n- **Long speeches with no conflict.** Drama needs tension: give characters different wants."
      }
    ],
    facts: [
      {
        name: "Stage directions",
        note: "Instructions in italics or brackets about setting, actions, tone, sound and lighting."
      },
      {
        name: "Dialogue in a script",
        note: "Character's name, then the words; no speech marks."
      },
      {
        name: "Monologue",
        note: "A long speech by one character."
      },
      {
        name: "Aside",
        note: "A short remark to the audience that other characters on stage do not hear."
      },
      {
        name: "Dramatic irony",
        note: "When the audience knows something a character does not."
      },
      {
        name: "Climax",
        note: "The point of highest tension in a play or scene."
      },
      {
        name: "Conflict",
        note: "A struggle between characters or ideas that drives the drama."
      },
      {
        name: "Playwright",
        note: "The writer of a play."
      }
    ],
    quiz: [
      {
        q: "In a script, '(She slams the door.)' is…",
        options: [
          "dialogue",
          "an aside",
          "a stage direction",
          "a monologue"
        ],
        answer: 2,
        why: "Instructions about actions in brackets are stage directions."
      },
      {
        q: "The audience knows the gift is broken, but Zoé does not. This is…",
        options: [
          "hyperbole",
          "a monologue",
          "a cast list",
          "dramatic irony"
        ],
        answer: 3,
        why: "Dramatic irony: the audience knows more than the character."
      },
      {
        q: "Which is set out correctly as play dialogue?",
        options: [
          "RAVI: Where is everyone?",
          "\"Where is everyone?\" said Ravi.",
          "Ravi asked where everyone was.",
          "'Where is everyone' — Ravi"
        ],
        answer: 0,
        why: "Name, colon, then the words with no speech marks."
      },
      {
        q: "Which technique most builds tension in a scene?",
        options: [
          "Long descriptions of the weather",
          "Short lines and sudden silences",
          "A full cast list",
          "Many characters agreeing"
        ],
        answer: 1,
        why: "Short lines, interruptions and pauses create suspense."
      },
      {
        q: "What is the climax of a play?",
        options: [
          "The point of highest tension",
          "The list of characters",
          "The first scene",
          "The stage directions"
        ],
        answer: 0,
        why: "The climax is the turning point where tension peaks."
      },
      {
        q: "Who writes a play?",
        options: [
          "a protagonist",
          "a playwright",
          "a narrator",
          "an audience"
        ],
        answer: 1,
        why: "A playwright writes scripts for the stage."
      },
      {
        q: "Which stage direction best shows a character is guilty?",
        options: [
          "(He enters.)",
          "(The lights come up.)",
          "(He avoids her eyes and fiddles with his sleeve.)",
          "(He sits.)"
        ],
        answer: 2,
        why: "Avoiding eye contact and fidgeting suggest guilt."
      },
      {
        q: "When analysing a play you should usually refer to…",
        options: [
          "the reader",
          "the narrator",
          "the author's diary",
          "the audience"
        ],
        answer: 3,
        why: "Plays are written to be watched by an audience."
      },
      {
        q: "What are props?",
        options: [
          "Objects used on stage",
          "The actors' lines",
          "The scene changes",
          "The play's main theme"
        ],
        answer: 0,
        why: "Props are items such as a phone, a letter or a basket."
      },
      {
        q: "A long silence after a shocking line mainly…",
        options: [
          "makes the scene funny",
          "builds tension",
          "introduces a new character",
          "ends the play"
        ],
        answer: 1,
        why: "The pause makes the audience wait anxiously for a reaction."
      }
    ],
    written: {
      prompt: "Write a short scene (15–20 lines) in which Priya tells her brother Jean that she has broken his phone. Use correct script layout, at least four stage directions, and build tension before the truth comes out.",
      outline: "Correct layout: setting at start, names with colons, no speech marks, directions in brackets/italics; at least four useful directions (action, tone); characters revealed through words and actions; tension built (hesitation, pauses, short lines, delay of the truth); clear ending; 15–20 lines."
    },
    cards: [
      [
        "Two jobs of stage directions?",
        "Any two: setting, actions, tone of voice, sound and lighting."
      ],
      [
        "Aside = ?",
        "A remark to the audience that other characters do not hear."
      ],
      [
        "Four ways we learn about a character in a play?",
        "What they say, how they say it, what they do, what others say."
      ],
      [
        "Climax = ?",
        "The point of highest tension."
      ],
      [
        "Props = ?",
        "Objects used on stage."
      ],
      [
        "Analysing a play: reader or audience?",
        "Audience."
      ]
    ],
    practice: [
      {
        prompt: "Rewrite this as a correctly set out script with one stage direction: Ravi said angrily, \"Where is my cricket bat?\" His sister replied, \"I lent it to Jean.\"",
        outline: "Names in capitals or bold followed by a colon, no speech marks (1); one suitable stage direction in brackets, e.g. (angrily) (1); both lines correct (1). Total 3."
      },
      {
        prompt: "Read the kitchen extract in the worked examples. (a) What do we learn about Mum's character? Give two points with evidence. (4) (b) Write the next 8–10 lines of the scene, in which the truth comes out. Use correct script layout, at least three stage directions and a moment of climax. (6)",
        outline: "(a) Two of: she is observant/well informed (knows from Mrs Bholah); strict or controlled (\"without looking up\", short lines); clever, tests Kavi with \"Strange.\" 1 for each point, 1 for each quotation with explanation (4). (b) Layout correct (2); at least three useful stage directions (2); tension builds to a clear climax/confession and characters stay consistent (2). Total 10."
      }
    ]
  },
  {
    id: "media-texts",
    grade: 8,
    title: "Advertisements and media texts",
    summary: "Analyse how advertisements and other media texts use words, images and layout to persuade a target audience.",
    sections: [
      {
        title: "Purpose, audience and techniques",
        body: "Every **media text** (advert, poster, leaflet, website, news page) has a **purpose** (to sell, inform, persuade) and a **target audience** (age, interests, income).\n\n**Language techniques in adverts**\n\n- **Slogan**: short, memorable phrase. *Fresh from our island to your table.*\n- **Imperatives**: commands. *Try it today! Book now!*\n- **Emotive and positive adjectives**: *delicious, luxurious, unbeatable*\n- **Direct address**: *you* and *your*\n- **Rhetorical questions**: *Tired of long queues?*\n- **Facts and statistics**: *9 out of 10 dentists recommend…*\n- **Alliteration and rhyme**: *Pure, Pressed, Perfect*\n- **Special offers and urgency**: *Only Rs 199! Offer ends Sunday!*\n\nAsk: *Who is this for, and how can I tell?* An advert for a theme park with bright colours, cartoon figures and *fun* is aimed at children and families."
      },
      {
        title: "Images, layout and being a critical reader",
        body: "**Visual features** persuade as much as words.\n\n| Feature | Effect |\n|---|---|\n| **Images** | show the product in an ideal setting: a smiling family, a perfect beach |\n| **Colour** | green suggests nature and health; red suggests energy or urgency; gold suggests luxury |\n| **Font** | large bold text draws the eye; handwriting font feels friendly |\n| **Logo** | builds brand recognition |\n| **Layout** | the most important message is at the top or centre |\n\n**Being critical**\n\nAdverts show only the positives. Look for:\n\n- **Vague claims**: *up to 50% off* may mean only one item is 50% off.\n- **Small print**: conditions hidden at the bottom.\n- **Celebrity endorsement**: a famous person does not prove quality.\n\n**Worked example**: a phone costs Rs 18,000 and is advertised *20% off*. Discount = 0.20 × 18,000 = Rs 3,600, so the sale price is **Rs 14,400**. Always check the real numbers."
      },
      {
        title: "Kinds of media text and fact versus opinion",
        body: "**Media texts** are made to reach many people at once. Each kind has its own features.\n\n| Text | Features |\n|---|---|\n| **Print advert / poster** | image, slogan, headline, short copy, logo, contact details or call to action |\n| **Leaflet / brochure** | title, sub-headings, bullet points, pictures, practical information |\n| **News report** | headline, opening that answers who, what, where, when, quotations, facts |\n| **Web page** | menu, links, short paragraphs, images, buttons such as *Book now* |\n| **Social media post** | very short text, hashtags, images or video, often informal |\n| **Radio or video advert** | voices, music, sound effects, a jingle or catchy line |\n\n**Fact or opinion?**\n\n- A **fact** can be checked: *This juice contains 100 % fruit.*\n- An **opinion** is a belief or judgement: *This is the tastiest juice ever.*\n- Adverts often dress opinions up as facts. Words like *best, perfect, amazing* signal opinion.\n\n**Bias:** a media text is **biased** when it shows only one side. A company advert will not mention its product's weaknesses. Compare sources before you believe a claim.\n\n**Questions a critical reader asks**\n\n1. **Who** made this and **why**?\n2. **Who** is it aimed at?\n3. What **techniques** does it use?\n4. What is **left out**?\n5. Can the claims be **checked**?"
      },
      {
        title: "Worked examples",
        body: "**Annotated advert**\n\n***Splash into Summer!*** ← **headline: alliteration (s) and an imperative; excitement**\n*[Image: three laughing teenagers on a boat in a turquoise lagoon, holding bottles]* ← **image: fun, friendship and holidays: aimed at teenagers**\n*New **ZestaLime**: ice-cold, fizzy and bursting with real lime.* ← **triple + sensory adjectives**\n*Why settle for ordinary when you can have **extraordinary**?* ← **rhetorical question; flattery**\n***Grab yours today*** *– now in every school canteen!* ← **imperative and urgency; tells you where to buy**\n*Small print: contains added sugar.* ← **important information made hard to see**\n\n**Model answer: How does the advert persuade teenagers to buy the drink? (6 marks)**\n\n*Firstly, the image shows laughing teenagers on a boat, which suggests that the drink is linked to fun and friendship, things the target audience values. Secondly, the triple \"ice-cold, fizzy and bursting with real lime\" uses sensory words so readers can almost taste the drink, making it seem refreshing. Finally, the imperative \"Grab yours today\" creates urgency and tells the reader exactly what to do. However, a critical reader would notice that the sugar warning is hidden in the small print.*\n\n*Why it works:* three techniques, each with a short quotation or description, and an explanation of the effect on the **target audience**, plus a critical comment."
      },
      {
        title: "Common mistakes",
        body: "- **Listing techniques without explaining their effect** on the audience.\n- **Forgetting the image.** Pictures, colours and layout persuade as much as words; comment on them.\n- **Treating opinions as facts.** *The best phone in the world* is an opinion, not a fact.\n- **Ignoring the target audience.** Say who the text is for and how the techniques suit them.\n- **Accepting claims too easily.** Words like *up to*, *from only* and *may* often hide conditions.\n- **Writing your own advert with no call to action** or with too much text; adverts are short and punchy."
      }
    ],
    facts: [
      {
        name: "Target audience",
        note: "The group of people a media text is aimed at."
      },
      {
        name: "Slogan",
        note: "A short, memorable phrase linked to a brand or product."
      },
      {
        name: "Imperative",
        note: "A command verb that tells the reader to act: Buy, Try, Call."
      },
      {
        name: "Emotive language",
        note: "Words chosen to stir feelings and make the reader want the product."
      },
      {
        name: "Fact vs opinion",
        note: "A fact can be checked; an opinion is a belief or judgement."
      },
      {
        name: "Bias",
        note: "Presenting only one side of a subject."
      },
      {
        name: "Critical reading",
        note: "Ask who made it, why, for whom, what techniques it uses and what is left out."
      }
    ],
    quiz: [
      {
        q: "'Grab yours today!' uses…",
        options: [
          "a statistic",
          "an imperative",
          "a rhetorical question",
          "a logo"
        ],
        answer: 1,
        why: "'Grab' is a command verb: an imperative."
      },
      {
        q: "An advert has pastel colours, a baby and the words 'gentle on delicate skin'. Its target audience is most likely…",
        options: [
          "teenage gamers",
          "young parents",
          "retired fishermen",
          "football fans"
        ],
        answer: 1,
        why: "The baby and gentle care point to parents of young children."
      },
      {
        q: "A Rs 2,500 pair of shoes is 30% off. What is the sale price?",
        options: [
          "Rs 750",
          "Rs 2,470",
          "Rs 1,750",
          "Rs 2,200"
        ],
        answer: 2,
        why: "30% of 2,500 = 750; 2,500 − 750 = Rs 1,750."
      },
      {
        q: "Why is 'up to 70% off' a claim to check?",
        options: [
          "It may apply to only a few items.",
          "It is always illegal.",
          "It is a slogan.",
          "It means everything is free."
        ],
        answer: 0,
        why: "'Up to' means some items may have much smaller discounts."
      },
      {
        q: "Which is a fact?",
        options: [
          "It is the most refreshing drink ever.",
          "Everyone loves this juice.",
          "The bottle holds 500 ml.",
          "You'll feel amazing."
        ],
        answer: 2,
        why: "The volume can be measured and checked."
      },
      {
        q: "An advert shows only the good points of a product. It is…",
        options: [
          "balanced",
          "neutral",
          "a news report",
          "biased"
        ],
        answer: 3,
        why: "Showing only one side is bias."
      },
      {
        q: "Which feature is typical of a leaflet?",
        options: [
          "sub-headings and bullet points",
          "a cast list",
          "stage directions",
          "a rhyming chorus only"
        ],
        answer: 0,
        why: "Leaflets organise information with headings and bullet points."
      },
      {
        q: "Why do adverts often show happy young people?",
        options: [
          "To give factual information",
          "To link the product with fun and friendship",
          "To make the advert longer",
          "To show the price"
        ],
        answer: 1,
        why: "The image suggests the product brings the good feelings shown."
      },
      {
        q: "What is a hashtag mostly used for?",
        options: [
          "Signing a formal letter",
          "Giving stage directions",
          "Grouping social media posts on a topic",
          "Writing a headline in a newspaper"
        ],
        answer: 2,
        why: "Hashtags group posts so people can find them."
      },
      {
        q: "'From only Rs 99*' – what should a critical reader do?",
        options: [
          "Believe every item costs Rs 99",
          "Ignore the price",
          "Assume it is free",
          "Check the small print for conditions"
        ],
        answer: 3,
        why: "The asterisk and 'from only' suggest conditions apply."
      }
    ],
    written: {
      prompt: "Design the words for a poster advertising a new healthy fruit juice made from Mauritian pineapples, aimed at teenagers. Include a slogan, a headline and about 60 words of copy. Then explain how three of the techniques you used would persuade the audience.",
      outline: "Poster: clear slogan; headline; ~60 words of persuasive copy suited to teenagers (direct address, imperatives, emotive adjectives, maybe offer/price). Explanation: names three techniques, quotes each and explains how it would appeal to teenagers (e.g. energy, taste, being cool, health)."
    },
    cards: [
      [
        "Name four language techniques in adverts.",
        "Any four: slogan, imperative, emotive adjectives, direct address, rhetorical question, statistics, alliteration."
      ],
      [
        "What does green often suggest in an advert?",
        "Nature, freshness or health."
      ],
      [
        "Why read the small print?",
        "It contains conditions the main advert does not show."
      ],
      [
        "Fact vs opinion?",
        "A fact can be checked; an opinion cannot."
      ],
      [
        "Bias = ?",
        "Showing only one side."
      ],
      [
        "Five questions a critical reader asks?",
        "Who made it, why, for whom, what techniques, what is left out."
      ]
    ],
    practice: [
      {
        prompt: "Label each as fact (F) or opinion (O): (a) The park opens at 8 a.m. (b) It is the most beautiful park in Mauritius. (c) Entry is free for children under 12.",
        outline: "(a) F (1). (b) O (1). (c) F (1). Total 3."
      },
      {
        prompt: "Design a one-page leaflet (text only, about 120 words) encouraging families to visit a beach clean-up day in their village. Include a title, sub-headings, bullet points, a slogan and practical details (date, time, place, what to bring). Then write a short paragraph (60–80 words) explaining how three of your techniques would persuade families.",
        outline: "Leaflet (6): title and slogan (1); sub-headings and bullet points used well (2); clear practical details (1); persuasive language, e.g. inclusive we, imperatives, triple (2). Explanation (4): three techniques named (1) with effect on families explained (3). Total 10."
      }
    ]
  },
  {
    id: "debate",
    grade: 8,
    title: "Taking part in a debate",
    summary: "Learn how a formal debate runs and how to build, deliver and rebut arguments clearly and respectfully.",
    sections: [
      {
        title: "How a debate works",
        body: "A **debate** is a formal discussion of a **motion**, a statement that one side supports and the other opposes.\n\n*Motion: This house believes that mobile phones should be banned in schools.*\n\n- **Proposition** (for): argues the motion is right.\n- **Opposition** (against): argues it is wrong.\n- **Chairperson**: introduces speakers, keeps time, keeps order.\n\n**A typical running order**\n\n1. First proposition speaker: defines the motion and gives main arguments\n2. First opposition speaker: responds and gives their arguments\n3. Second speakers on each side: more arguments and **rebuttal**\n4. Questions or points from the floor (audience)\n5. Summary speeches, then a **vote**\n\n**Rules of conduct**: speak only when called, keep to the time limit, address the chair (*Madam Chair…*), attack **arguments, not people**."
      },
      {
        title: "Building and delivering arguments",
        body: "**A strong argument** follows **PEEL**:\n\n- **Point**: *Phones distract students.*\n- **Evidence**: *In our class survey, 18 of 30 students (60%) said notifications break their concentration.*\n- **Explain**: *Lost concentration means less learning.*\n- **Link**: *So banning phones would improve results.*\n\n**Rebuttal** means answering the other side's point:\n\n*My opponent claims phones are needed for emergencies. However, parents can call the school office, so this does not require every student to carry a phone.*\n\nUseful phrases: *My opponent argues… but…*, *This overlooks the fact that…*, *On the contrary…*\n\n**Delivery**\n\n- Use **cue cards** with key words, not a full script.\n- Make **eye contact**, stand straight, speak clearly and not too fast.\n- Vary your **tone**; pause after important points.\n- Use **rhetorical questions** and the **rule of three**: *It is safer, fairer and cheaper.*"
      },
      {
        title: "Speaking skills, roles and listening",
        body: "**Roles in a formal debate**\n\n| Role | Job |\n|---|---|\n| **Chairperson** | introduces the motion and speakers, keeps time and order |\n| **First speaker (each side)** | defines the motion, outlines the team's case, gives the first arguments |\n| **Second speaker** | adds new arguments and rebuts the other side |\n| **Summary speaker** | sums up the team's case and rebuts the main points of the opponents; no new arguments |\n| **Timekeeper** | signals when time is nearly up |\n| **Audience / floor** | may ask questions or vote at the end |\n\n**Speaking skills**\n\n- **Eye contact:** look at the audience, not just your notes.\n- **Volume and pace:** speak clearly and not too fast; pause after an important point.\n- **Cue cards:** write key words, not whole sentences, so you do not read aloud word for word.\n- **Signposting:** tell the audience where you are going: *My first point is ... My second point is ... Finally ...*\n- **Body language:** stand still and upright; use hand gestures to emphasise, not to fidget.\n\n**Listening is part of debating**\n\nNote your opponents' main points while they speak so you can **rebut** them. Listen for weak evidence, exaggeration or points that do not answer the motion.\n\n**Polite phrases**\n\n- *Madam Chair, ladies and gentlemen ...*\n- *My opponent claimed that ...; however, ...*\n- *I would like to challenge the idea that ...*\n- *Thank you for listening.*"
      },
      {
        title: "Worked examples",
        body: "**Model speech opening and one PEEL argument (Proposition: \"This house believes that school uniforms should be abolished\")**\n\n*Madam Chair, ladies and gentlemen, good morning. Today my team will show that uniforms limit students, cost families money and do not improve learning.* ← **greeting; outline of three points (signposting)**\n\n***Point:*** *My first point is that uniforms are a heavy cost for many families.* ***Evidence:*** *Each year parents must buy new shirts, skirts or trousers, shoes and sometimes blazers, often for several children at once.* ***Explanation:*** *That money could be spent on books or healthy food instead.* ***Link:*** *So abolishing uniforms would ease the pressure on family budgets.*\n\n**Model rebuttal (Opposition)**\n\n*The proposition claims that uniforms are expensive. However, without uniforms, students would feel pressure to wear different fashionable clothes every day, which would cost families even more. A uniform actually **saves** money in the long run.* ← **restate their point fairly, then challenge it with a reason**\n\n**Model summary speaker ending**\n\n*To sum up, we have shown that uniforms create equality, save money and build pride in our school. Our opponents have not shown that abolishing them would improve learning. For these reasons, I urge you to oppose the motion. Thank you.* ← **summary of team's case + final rebuttal + clear request**"
      },
      {
        title: "Common mistakes",
        body: "- **Reading your speech word for word.** Use cue cards with key words and look up at the audience.\n- **Introducing new arguments in the summary speech.** The summary speaker only sums up and rebuts.\n- **Attacking the person, not the argument.** *My opponent is silly* ✗; *My opponent's evidence is out of date* ✓.\n- **Ignoring what the other side said.** Rebuttal must answer **their** points.\n- **Running over time.** Practise with a timer; the chair may stop you.\n- **No evidence.** An opinion without an example or reason is easy to rebut."
      }
    ],
    facts: [
      {
        name: "Motion",
        note: "The statement being debated: 'This house believes that…'."
      },
      {
        name: "Proposition / Opposition",
        note: "The side for the motion / the side against it."
      },
      {
        name: "Rebuttal",
        note: "Answering and weakening an argument made by the other side."
      },
      {
        name: "PEEL",
        note: "Point, Evidence, Explain, Link: a structure for each argument."
      },
      {
        name: "Summary speaker",
        note: "Sums up the team's case and rebuts the opponents; brings no new arguments."
      },
      {
        name: "Signposting",
        note: "Telling the audience the structure: My first point is … Finally …"
      },
      {
        name: "Chairperson",
        note: "Introduces speakers, keeps time and order."
      }
    ],
    quiz: [
      {
        q: "The side that argues AGAINST the motion is the…",
        options: [
          "proposition",
          "chair",
          "floor",
          "opposition"
        ],
        answer: 3,
        why: "The opposition opposes the motion."
      },
      {
        q: "What is a rebuttal?",
        options: [
          "Answering the other side's argument",
          "The final vote",
          "Reading your speech word for word",
          "Introducing the speakers"
        ],
        answer: 0,
        why: "Rebuttal responds to and challenges an opponent's point."
      },
      {
        q: "In a survey, 12 of 40 students agree. What percentage is that?",
        options: [
          "12%",
          "25%",
          "30%",
          "40%"
        ],
        answer: 2,
        why: "12 ÷ 40 = 0.3 = 30%."
      },
      {
        q: "Which is respectful debating behaviour?",
        options: [
          "Interrupting the speaker",
          "Criticising the argument, not the person",
          "Mocking your opponent's accent",
          "Speaking past the time limit"
        ],
        answer: 1,
        why: "Debaters attack arguments, never people."
      },
      {
        q: "What should the summary speaker NOT do?",
        options: [
          "Introduce new arguments",
          "Sum up the team's case",
          "Rebut the other side",
          "Thank the audience"
        ],
        answer: 0,
        why: "The summary speaker only reviews and rebuts."
      },
      {
        q: "Which is an example of signposting?",
        options: [
          "Um, so, yeah …",
          "My second point is …",
          "Thank you for listening.",
          "Madam Chair …"
        ],
        answer: 1,
        why: "It tells the audience where the speech is going."
      },
      {
        q: "What are cue cards for?",
        options: [
          "Writing the whole speech to read aloud",
          "Voting at the end",
          "Reminding you of key points with short notes",
          "Timing the speakers"
        ],
        answer: 2,
        why: "Key words on cards let you speak naturally while keeping on track."
      },
      {
        q: "Which rebuttal is respectful and effective?",
        options: [
          "My opponent is wrong because he is silly.",
          "That is the worst idea I have ever heard!",
          "I just disagree, that's all.",
          "My opponent said uniforms are costly; however, fashion clothes cost more."
        ],
        answer: 3,
        why: "It restates the point fairly and answers it with a reason."
      },
      {
        q: "Why should you note down your opponents' points?",
        options: [
          "So you can rebut them later",
          "To copy their arguments",
          "To show the chair",
          "To fill in time"
        ],
        answer: 0,
        why: "Listening carefully lets you answer their actual arguments."
      },
      {
        q: "In a formal debate, who usually speaks first?",
        options: [
          "The summary speaker of the opposition",
          "The first speaker of the proposition",
          "The audience",
          "The timekeeper"
        ],
        answer: 1,
        why: "The proposition opens by defining the motion and outlining its case."
      }
    ],
    written: {
      prompt: "Motion: 'This house believes that every family in Mauritius should grow some of its own vegetables.' Write a 2-minute speech (about 200 words) for either side. Include two PEEL arguments and one rebuttal.",
      outline: "Addresses the chair and states side clearly; two developed PEEL arguments (e.g. saves money, healthier/fresher, less imported food; or lack of space/time, cost of water, cheaper at market); one rebuttal answering a likely opposing point with 'however'/'my opponent claims'; persuasive devices (rhetorical question, rule of three); strong conclusion; ~200 words."
    },
    cards: [
      [
        "What does PEEL stand for?",
        "Point, Evidence, Explain, Link."
      ],
      [
        "Who keeps order in a debate?",
        "The chairperson."
      ],
      [
        "Phrase to start a rebuttal?",
        "'My opponent argues… however…'."
      ],
      [
        "Job of the summary speaker?",
        "Sum up and rebut; no new points."
      ],
      [
        "What is signposting?",
        "Words that show the structure of a speech."
      ],
      [
        "Cue cards should contain…",
        "Key words, not full sentences."
      ]
    ],
    practice: [
      {
        prompt: "Turn this opinion into a PEEL paragraph of about 60 words: 'Homework should be limited to one hour a night.'",
        outline: "Point stated (1); evidence or example (1); explanation (1); link back to the motion (1). Total 4."
      },
      {
        prompt: "Motion: 'This house believes that tourists should pay a fee to visit Mauritian beaches.' (a) Write two arguments for the proposition and two for the opposition, each in one sentence. (4) (b) Write a summary speech (about 180 words) for the side of your choice, which sums up two of your team's points and rebuts two of the other side's points, ending with a clear appeal to the audience. (6)",
        outline: "(a) Four relevant, distinct arguments, e.g. For: money for beach cleaning and lifeguards; protects fragile areas from overcrowding. Against: beaches belong to everyone including local families; may discourage tourism and harm local businesses (1 each). (b) Sums up two team points (2); rebuts two opposing points fairly with reasons (2); formal speech features, signposting and clear final appeal, no new arguments (2). Total 10."
      }
    ]
  },
  {
    id: "revision-g8-english",
    grade: 8,
    title: "Year revision: reading and writing",
    summary: "Bring together the Grade 8 reading and writing skills: grammar, inference, language analysis, summary and writing for different purposes.",
    sections: [
      {
        title: "Reading skills checklist",
        body: "**Grammar**\n\n- **Active/passive**: *The lagoon was cleaned by volunteers* (passive).\n- **Reported speech**: *\"I am tired,\" said Mila* → *Mila said that she was tired.*\n- **Modals and conditionals**: *If it rains, we will stay in. If I were rich, I would travel.*\n\n**Reading**\n\n| Question asks… | You should… |\n|---|---|\n| *What does this suggest…?* | infer, with a short quotation and explanation (PEE) |\n| *How does the writer…?* | name a technique, quote it, explain its effect |\n| *Summarise…* | make notes, then write prose in your own words within the limit |\n| *Explain in your own words* | do not copy; rephrase |\n\n**Language devices**: simile, metaphor, personification, hyperbole, alliteration, onomatopoeia, rhetorical question, emotive language, imperatives.\n\n**Exam tip**: look at the **marks**. A 3-mark question needs three clear points."
      },
      {
        title: "Writing skills checklist",
        body: "**Know your text type**\n\n| Text | Key features |\n|---|---|\n| Formal letter | addresses, date, *Dear Sir or Madam / Yours faithfully*, purpose first |\n| Report | headings, facts and figures, recommendations, impersonal |\n| Article | headline, hook, lively tone, memorable ending |\n| Persuasive speech | direct address, rule of three, rhetorical questions, PEEL arguments |\n| Narrative / description | setting, senses, figurative language, varied sentences |\n| Play scene | names and colons, stage directions, tension |\n\n**Planning (5 minutes)**: purpose, audience, form, then a paragraph plan.\n\n**Accuracy**\n\n- Full stops, not commas, between sentences.\n- Apostrophes: *it's* = *it is*; *its* = belonging to it.\n- *Their / there / they're*, *your / you're*.\n- Vary sentence openings and lengths.\n\n**Check (3 minutes)**: re-read for spelling, punctuation and missing words."
      },
      {
        title: "Exam technique: reading and writing papers",
        body: "**Before you start**\n\n- Read the **whole paper** quickly and note the marks for each question.\n- Plan your time: roughly **one minute per mark**, with five minutes to check at the end.\n\n**Reading questions**\n\n| Question word | What to do |\n|---|---|\n| *Find / Give / Identify* | pick out the information; a short answer is fine |\n| *In your own words* | explain without copying the text |\n| *What does ... suggest?* | make an inference with evidence |\n| *How does the writer ...?* | name a technique, quote it, explain its effect |\n| *Summarise* | main points only, continuous prose, word limit |\n\n**Writing tasks**\n\n1. **PAF:** decide the Purpose, Audience and Form.\n2. **Plan** for five minutes: main points in order, opening and ending ideas.\n3. **Write** in paragraphs, using the right layout (letter, report, article, speech).\n4. **Check:** spelling, punctuation, tenses, capital letters, and the closing of letters.\n\n**Grammar to check in your own writing**\n\n- **Agreement:** *The students **were** ...* (plural), *Everyone **is** ...* (singular).\n- **Its / it's, their / there / they're, your / you're.**\n- **Sentence boundaries:** do not join two sentences with only a comma.\n- **Tense consistency:** stay in the past or present unless there is a reason to change.\n\n**Year topics to revise:** passive and reported speech; modals and conditionals; inference; formal letters; persuasive writing; reports and articles; figurative language; note making and summary; drama; media texts; debating."
      },
      {
        title: "Worked examples",
        body: "**Reading: model answer to \"How does the writer make the market seem lively? (4 marks)\"**\n\n*Extract:* *The Port Louis market buzzed like a beehive. Vendors called out prices, children darted between the stalls and the air was thick with the smell of spices.*\n\n*The writer uses a simile, \"buzzed like a beehive\", to show that the market is noisy and full of busy people moving in every direction. The verb \"darted\" suggests quick, excited movement, adding to the energy. Finally, the sensory detail \"thick with the smell of spices\" helps the reader imagine the strong scents, making the scene feel crowded and alive.*\n\n*Why it scores 4:* several techniques, each quoted briefly and explained in terms of the **effect**.\n\n**Writing: improving a paragraph**\n\n*Before:* *plastic is bad its everywhere on the beach we should stop using it, it hurts turtles.*\n\n*After:* *Plastic is a serious threat to our island. It is everywhere on our beaches, and it harms sea creatures such as turtles, which mistake bags for food. Surely we can all do something to stop this?*\n\n*What changed:* capital letters; *its* → *it is*; comma splice split into sentences; a specific example added; a rhetorical question to persuade.\n\n**Grammar: quick conversions**\n\n- Active → passive: *The council will repair the road.* → *The road will be repaired.*\n- Direct → reported: *\"I am late,\" said Zoé.* → *Zoé said she was late.*\n- Conditional: *If I had more time, I **would** read more.*"
      },
      {
        title: "Common mistakes",
        body: "- **Not matching answers to marks.** A 1-mark question needs a short answer; a 6-mark question needs developed points.\n- **Copying when asked for your own words.**\n- **Forgetting PAF.** A letter to a manager and an article for students need different tones.\n- **No plan.** Unplanned writing often repeats itself or loses direction.\n- **Comma splices.** *It was late, we went home* ✗ → *It was late, so we went home* ✓.\n- **Not leaving time to check.** Simple errors in spelling and punctuation lose easy marks."
      }
    ],
    facts: [
      {
        name: "PAF",
        note: "Before writing, identify Purpose, Audience and Form."
      },
      {
        name: "Marks guide length",
        note: "Give one clear point per mark in reading answers."
      },
      {
        name: "It's / its",
        note: "It's = it is or it has; its = belonging to it."
      },
      {
        name: "Reported speech",
        note: "Pronouns change and tenses move back: 'I am' → she said she was."
      },
      {
        name: "Time per mark",
        note: "Roughly one minute per mark, leaving time to check."
      },
      {
        name: "Comma splice",
        note: "Two sentences joined only by a comma: use a full stop, a semicolon or a conjunction."
      }
    ],
    quiz: [
      {
        q: "Which sentence is in the passive voice?",
        options: [
          "Ravi scored the goal.",
          "The goal was scored by Ravi.",
          "Ravi will score.",
          "Ravi is scoring."
        ],
        answer: 1,
        why: "The object (the goal) becomes the subject, with 'was' + past participle."
      },
      {
        q: "'The town slept under a blanket of fog' contains…",
        options: [
          "a simile and alliteration",
          "only onomatopoeia",
          "personification and a metaphor",
          "hyperbole only"
        ],
        answer: 2,
        why: "A town cannot sleep (personification) and the fog is called a blanket (metaphor)."
      },
      {
        q: "Choose the correct sentence.",
        options: [
          "The dog wagged it's tail.",
          "Their going to the beach.",
          "Your late again.",
          "The company changed its logo."
        ],
        answer: 3,
        why: "'Its' (no apostrophe) shows belonging."
      },
      {
        q: "A question is worth 3 marks. How many clear points should you give?",
        options: [
          "Three",
          "One",
          "Two",
          "Six"
        ],
        answer: 0,
        why: "As a rule, one clear point per mark."
      },
      {
        q: "Which sentence has a comma splice?",
        options: [
          "It was raining, so we stayed inside.",
          "It was raining; we stayed inside.",
          "It was raining, we stayed inside.",
          "Because it was raining, we stayed inside."
        ],
        answer: 2,
        why: "Two complete sentences are joined only by a comma."
      },
      {
        q: "'In your own words' means you should…",
        options: [
          "quote as much as possible",
          "give your opinion",
          "write a summary of the whole text",
          "explain without copying the text"
        ],
        answer: 3,
        why: "The examiner wants to see that you understand."
      },
      {
        q: "Which is correct?",
        options: [
          "They're bringing their books over there.",
          "Their bringing they're books over there.",
          "There bringing their books over they're.",
          "They're bringing there books over their."
        ],
        answer: 0,
        why: "They're = they are; their = belonging to them; there = a place."
      },
      {
        q: "Choose the correct reported speech: 'I will phone you,' said Ravi.",
        options: [
          "Ravi said he will phone you.",
          "Ravi said he would phone me.",
          "Ravi said I would phone him.",
          "Ravi told he would phone me."
        ],
        answer: 1,
        why: "Will → would; I → he; you → me."
      },
      {
        q: "Which sentence uses the second conditional correctly?",
        options: [
          "If I was taller, I will play basketball.",
          "If I am taller, I would play basketball.",
          "If I were taller, I would play basketball.",
          "If I were taller, I play basketball."
        ],
        answer: 2,
        why: "Second conditional: if + past (were), would + verb."
      },
      {
        q: "What is the best first step for a writing task?",
        options: [
          "Start writing immediately",
          "Count the words in the question",
          "Write the conclusion first",
          "Decide the purpose, audience and form, then plan"
        ],
        answer: 3,
        why: "PAF and a short plan give the writing direction."
      }
    ],
    written: {
      prompt: "Your school is holding an Environment Week. Write an article (200–250 words) for the school magazine encouraging students to reduce plastic waste. Use a headline, at least two persuasive techniques, one figurative device and a clear final call to action.",
      outline: "Headline and engaging opening; paragraphs on why plastic waste matters in Mauritius (beaches, lagoons, marine life) and what students can do (reusable bottles, bags, refusing straws); at least two persuasive techniques (rhetorical question, statistics, rule of three, direct address); one figurative device used well; call to action ending; accurate grammar, spelling, punctuation; 200–250 words."
    },
    cards: [
      [
        "PAF?",
        "Purpose, Audience, Form."
      ],
      [
        "Closing for 'Dear Sir or Madam'?",
        "Yours faithfully."
      ],
      [
        "How to answer 'How does the writer…?'",
        "Name the technique, quote it, explain its effect."
      ],
      [
        "Report vs article ending?",
        "Report: recommendations. Article: a memorable thought or call to action."
      ],
      [
        "Comma splice = ?",
        "Two sentences joined only by a comma."
      ],
      [
        "They're / their / there?",
        "They are / belonging to them / a place."
      ],
      [
        "Time per mark?",
        "About one minute."
      ]
    ],
    practice: [
      {
        prompt: "Correct the errors: 'me and my freind goes to the beach every sunday, its our favourite place.'",
        outline: "My friend and I (1) go (1) to the beach every Sunday (capital S) (1); it's or It is our favourite place, with the comma splice fixed by a full stop or semicolon (1). Total 4."
      },
      {
        prompt: "Read: 'At dawn the fishing village was silent. Then the first boat engine coughed into life, and soon the jetty was a tangle of nets, voices and gulls.' (a) Find a word that shows the village was quiet at first. (1) (b) How does the writer show the change from calm to busy? Refer to two techniques. (4) (c) Write a short report (120–150 words) for the village council on how to keep the jetty clean, with headings and two recommendations. (5)",
        outline: "(a) silent (1). (b) Two of: personification 'coughed into life' suggests a sudden, noisy start; metaphor 'a tangle of nets, voices and gulls' shows crowded busy activity; time words 'At dawn… Then… soon' show the change happening; list of three. 1 for each technique, 1 for each effect explained (4). (c) Report layout and headings (2); clear findings (1); two specific recommendations (1); formal impersonal tone (1). Total 10."
      }
    ]
  }
];
