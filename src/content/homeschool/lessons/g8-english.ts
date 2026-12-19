import type { HsLesson } from "../types";

// Grade 8 english: the full year, one lesson per unit of the year plan, in order.

export const g8English: HsLesson[] = [
  {
    id: "active-passive",
    grade: 8,
    title: "Active and passive voice; reported speech",
    summary: "Turning active sentences into the passive, and direct speech into reported speech.",
    sections: [
      {
        title: "Active and passive",
        body: "**Active**: the subject does the action. *The cat chased the mouse.*\n**Passive**: the subject receives the action. *The mouse* ***was chased*** *by the cat.*\n\nForm the passive with **be + past participle**:\n- *They built the bridge in 2010.* → *The bridge* ***was built*** *in 2010.*\n- *Someone has stolen my bike.* → *My bike* ***has been stolen***.\n\nThe passive is useful when the doer is unknown or less important, and in scientific writing."
      },
      {
        title: "Reported speech",
        body: "**Direct**: *\"I am tired,\" said Ravi.*\n**Reported**: *Ravi said (that) he* ***was*** *tired.*\n\nWhen the reporting verb is in the past, move tenses **one step back**: am → was, will → would, have done → had done.\n\nChange pronouns and time words: *today → that day, tomorrow → the next day, here → there*.\n\nQuestions: *\"Where do you live?\" she asked.* → *She asked where I lived.*"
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
      ]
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
      ]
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
      ]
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
      ]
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
        body: "1. **Introduction**: state the issue and your opinion clearly.\n2. **Body paragraphs**: one main point each. Use **PEE**: **P**oint, **E**vidence or example, **E**xplanation.\n3. **Counter-argument**: show you know the other side, then answer it.\n4. **Conclusion**: sum up and end with a strong final thought or call to action.\n\nLink ideas with connectives: *firstly, furthermore, however, on the other hand, therefore, in conclusion*."
      },
      {
        title: "Persuasive techniques",
        body: "Remember **AFOREST**:\n- **A**lliteration: *safe, simple, sensible*\n- **F**acts: *Plastic takes hundreds of years to break down.*\n- **O**pinions presented as strong statements\n- **R**hetorical questions: *Do we want our beaches buried in rubbish?*\n- **E**motive language: *heartbreaking, shocking*\n- **S**tatistics (only real ones)\n- **T**riples (rule of three): *cleaner, healthier, happier*\n\nKeep a polite, confident tone. Never invent facts or statistics."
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    ]
  }
];
