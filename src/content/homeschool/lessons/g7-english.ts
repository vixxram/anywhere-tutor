import type { HsLesson } from "../types";

// Grade 7 english: the full year, one lesson per unit of the year plan, in order.

export const g7English: HsLesson[] = [
  {
    id: "tenses",
    grade: 7,
    title: "Verb tenses: past, present and future",
    summary: "Simple, continuous and perfect tenses, and keeping tenses consistent in writing.",
    sections: [
      {
        title: "The main tenses",
        body: "| | Simple | Continuous | Perfect |\n|---|---|---|---|\n| Present | I walk | I am walking | I have walked |\n| Past | I walked | I was walking | I had walked |\n| Future | I will walk | I will be walking | I will have walked |\n\n- **Simple**: habits and facts. *The sun rises in the east.*\n- **Continuous**: actions in progress. *She was reading when the phone rang.*\n- **Perfect**: actions completed before another time. *By noon, we had finished.*\n\n**How each tense is built**\n- Present simple: base verb, add **-s** with he/she/it: *She walks.*\n- Present continuous: **am/is/are + -ing**: *They are walking.*\n- Present perfect: **have/has + past participle**: *We have walked.*\n- Past simple: **-ed** or the irregular past form: *I walked; I ran.*\n- Past continuous: **was/were + -ing**: *You were walking.*\n- Past perfect: **had + past participle**: *He had walked.*\n- Future: **will + base verb**, or **am/is/are going to + base verb** for plans: *I am going to visit Grand Baie.*"
      },
      {
        title: "Irregular verbs and consistency",
        body: "Many common verbs are **irregular** in the past: go → went → gone; see → saw → seen; write → wrote → written; take → took → taken; begin → began → begun.\n\nKeep your **tense consistent**. If a story starts in the past, stay in the past unless there is a reason to change.\n\n✗ *He opened the door and sees a dog.*\n✓ *He opened the door and saw a dog.*"
      },
      {
        title: "Choosing the right tense",
        body: "Ask yourself **when** the action happens and **how** it happens.\n\n| Question | Tense to use | Example |\n|---|---|---|\n| Is it a habit or a general truth? | Present simple | *Sugar cane grows well in Mauritius.* |\n| Is it happening right now? | Present continuous | *Look! It is raining in Curepipe.* |\n| Did it start in the past and still matter now? | Present perfect | *I have lost my pen, so I cannot write.* |\n| Is it a finished action at a known time? | Past simple | *We visited Chamarel last Sunday.* |\n| Was it in progress when something else happened? | Past continuous + past simple | *I was sleeping when the cyclone warning came.* |\n| Did it happen before another past action? | Past perfect | *When we arrived, the film had started.* |\n\n**Signal words** help you: *yesterday, last week, ago* → past simple; *since, for, already, yet, just* → present perfect; *now, at the moment* → present continuous; *tomorrow, next year* → future."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Fill the gap.** *Ravi ___ (live) in Rose-Hill since 2020.*\n- Signal word: **since** → the action started in the past and continues now.\n- Tense: present perfect → **has lived**.\n- Answer: *Ravi **has lived** in Rose-Hill since 2020.*\n\n**Example 2: Two actions in the past.** *While Anjali ___ (cook), the lights ___ (go) out.*\n- The cooking was in progress (long action) → past continuous: **was cooking**.\n- The lights going out was short and sudden → past simple: **went**.\n- Answer: *While Anjali **was cooking**, the lights **went** out.*\n\n**Example 3: Correct the tense errors.** *Yesterday I go to the market and I buy some lychees. They taste sweet.*\n- *Yesterday* tells us the time is finished → past simple.\n- go → **went**; buy → **bought**; taste → **tasted**.\n- Answer: *Yesterday I **went** to the market and I **bought** some lychees. They **tasted** sweet.*\n\n**Example 4: Past perfect.** *By the time the teacher arrived, we ___ (finish) the test.*\n- Finishing happened **before** the teacher arrived → past perfect: **had finished**."
      },
      {
        title: "Common mistakes",
        body: "1. **Mixing tenses in a story.** Choose past or present for your narrative and keep to it. Re-read each verb when you check your work.\n2. **Using the past form after \"have\".** ✗ *I have went* → ✓ *I have gone*. After have/has/had, use the **past participle**.\n3. **Adding -ed to irregular verbs.** ✗ *catched, thinked, buyed* → ✓ *caught, thought, bought*. Learn the irregular list.\n4. **Using present perfect with a finished time.** ✗ *I have seen him yesterday* → ✓ *I saw him yesterday*.\n5. **Forgetting the -s.** ✗ *My brother play football* → ✓ *My brother **plays** football*.\n6. **Missing the helping verb in the continuous.** ✗ *They playing* → ✓ *They **are** playing*."
      }
    ],
    facts: [
      {
        name: "Present perfect",
        note: "have/has + past participle: I have eaten."
      },
      {
        name: "Past continuous",
        note: "was/were + -ing: They were playing."
      },
      {
        name: "Tense consistency",
        note: "Do not switch tense without a reason."
      },
      {
        name: "Past perfect",
        note: "had + past participle: the earlier of two past actions. The bus had left when we arrived."
      },
      {
        name: "Signal words",
        note: "yesterday/ago → past simple; since/for/already/yet → present perfect; now → present continuous."
      },
      {
        name: "Irregular verbs",
        note: "Verbs that do not add -ed: go/went/gone, see/saw/seen, take/took/taken, write/wrote/written."
      }
    ],
    quiz: [
      {
        q: "Which is the past continuous?",
        options: [
          "I ate",
          "I was eating",
          "I have eaten",
          "I eat"
        ],
        answer: 1,
        why: "was + -ing."
      },
      {
        q: "Past tense of “begin”:",
        options: [
          "begun",
          "beginned",
          "began",
          "begin"
        ],
        answer: 2,
        why: "begin → began → begun."
      },
      {
        q: "Choose the correct sentence:",
        options: [
          "She has went home.",
          "She has gone home.",
          "She have gone home.",
          "She gone home."
        ],
        answer: 1,
        why: "has + past participle gone."
      },
      {
        q: "“By 2030, I will have finished school” is:",
        options: [
          "future perfect",
          "past simple",
          "present continuous",
          "future simple"
        ],
        answer: 0,
        why: "will have + past participle."
      },
      {
        q: "Which word signals the present perfect?",
        options: [
          "since",
          "yesterday",
          "ago",
          "tomorrow"
        ],
        answer: 0,
        why: "Since links a past start to the present, so it goes with have/has + participle."
      },
      {
        q: "Complete: “When we reached the beach, the sun ___.”",
        options: [
          "has set",
          "had set",
          "sets",
          "is setting"
        ],
        answer: 1,
        why: "Setting happened before reaching, so the past perfect is needed."
      },
      {
        q: "Which sentence is correct?",
        options: [
          "I have seen that film last week.",
          "I seen that film last week.",
          "I saw that film last week.",
          "I have saw that film last week."
        ],
        answer: 2,
        why: "A finished time (last week) takes the past simple."
      },
      {
        q: "What is the past participle of “write”?",
        options: [
          "wrote",
          "writed",
          "writing",
          "written"
        ],
        answer: 3,
        why: "write → wrote → written."
      },
      {
        q: "“Look! The children ___ in the rain.” Choose the best form.",
        options: [
          "are dancing",
          "dance",
          "danced",
          "have danced"
        ],
        answer: 0,
        why: "Look! shows the action is happening now, so the present continuous fits."
      },
      {
        q: "Which sentence keeps its tenses consistent?",
        options: [
          "She opened the box and finds a letter.",
          "She opened the box and found a letter.",
          "She opens the box and found a letter.",
          "She has opened the box and found a letter yesterday."
        ],
        answer: 1,
        why: "Both verbs are in the past simple."
      }
    ],
    written: {
      prompt: "Write a paragraph (about 100 words) about what you did last weekend, what you are doing now, and what you will do next holiday. Use at least five different tenses correctly.",
      outline: "Paragraph uses past simple, past continuous or perfect, present continuous, future forms correctly; irregular verbs correct; tenses consistent within each part."
    },
    cards: [
      [
        "Present perfect of “see” with she",
        "She has seen."
      ],
      [
        "go → ? → ?",
        "go, went, gone."
      ],
      [
        "When do we use the continuous?",
        "For actions in progress."
      ],
      [
        "Past perfect form?",
        "had + past participle: had eaten."
      ],
      [
        "since or for: ___ three years",
        "For (a length of time); since goes with a starting point."
      ],
      [
        "Past participle of take, begin, write?",
        "taken, begun, written."
      ],
      [
        "Long action interrupted by a short one?",
        "Past continuous + past simple: I was reading when he called."
      ]
    ],
    practice: [
      {
        prompt: "Put each verb in brackets into the correct tense: (a) Every morning my mother ___ (drink) tea. (b) Listen! Someone ___ (knock) at the door. (c) We ___ (not see) Grandpa since Christmas. (d) Last year Leena ___ (win) the race. (e) Tomorrow it ___ (rain) in the south.",
        outline: "1 mark each: (a) drinks (b) is knocking (c) have not seen / haven't seen (d) won (e) will rain / is going to rain. Accept contractions. 5 marks."
      },
      {
        prompt: "Rewrite this paragraph so that it is all in the past, using at least one past continuous and one past perfect verb: “It is Saturday. I walk to Port Louis market with my uncle. He buys fish while I look at the fruit. Suddenly a boy runs past and knocks over a basket of mangoes. Before we go home, we help the seller pick them up.”",
        outline: "Model: It was Saturday. I walked to Port Louis market with my uncle. He was buying fish while I was looking at the fruit. Suddenly a boy ran past and knocked over a basket of mangoes. Before we went home, we helped the seller pick them up (or: After we had helped the seller pick them up, we went home). Marks: every verb changed to a past form (4), at least one correct past continuous (1), at least one correct past perfect (1), irregular forms correct: ran, went (2). 8 marks."
      }
    ]
  },
  {
    id: "clauses-g7",
    grade: 7,
    title: "Clauses, conjunctions and longer sentences",
    summary: "Joining ideas with co-ordinating and subordinating conjunctions and relative clauses, and avoiding run-on sentences.",
    sections: [
      {
        title: "Main clauses and conjunctions",
        body: "A **clause** is a group of words with a subject and a verb. A **main clause** makes sense on its own; a **subordinate clause** does not.\n\n**Co-ordinating conjunctions** join two main clauses of equal weight. Remember **FANBOYS**: *for, and, nor, but, or, yet, so*.\n- *The bus was late, **so** Priya walked to school.*\n\n**Subordinating conjunctions** start a subordinate clause that adds information about time, reason, condition or contrast:\n\n| Meaning | Conjunctions |\n|---|---|\n| Time | when, while, after, before, until, as soon as |\n| Reason | because, since, as |\n| Condition | if, unless |\n| Contrast | although, even though, whereas |\n\n- *Unless it rains, we will go to Le Morne.*\n- *We will go to Le Morne unless it rains.*\n\nWhen the subordinate clause comes **first**, follow it with a **comma**."
      },
      {
        title: "Relative clauses and run-ons",
        body: "A **relative clause** gives more information about a noun. It starts with **who** (people), **which** (things), **that** (people or things), **whose** (belonging) or **where** (places).\n\n- *My cousin, **who lives in Mahébourg**, is a fisherman.*\n- *The phone **that I bought last year** has stopped working.*\n\nIf the extra information could be removed and the sentence still makes full sense, put **commas** round it.\n\n**Run-on sentences and comma splices** are common mistakes:\n\n✗ *It was hot we went to the beach.* (run-on: no joining word)\n✗ *It was hot, we went to the beach.* (comma splice: a comma cannot join two main clauses)\n\nFix them in one of three ways:\n1. Full stop: *It was hot. We went to the beach.*\n2. Conjunction: *It was hot, **so** we went to the beach.*\n3. Subordinate clause: ***Because** it was hot, we went to the beach.*"
      },
      {
        title: "Building varied sentences",
        body: "Good writers mix three kinds of sentence:\n\n| Type | What it has | Example |\n|---|---|---|\n| **Simple** | one main clause | *The rain stopped.* |\n| **Compound** | two main clauses joined by a co-ordinating conjunction | *The rain stopped, and the children ran outside.* |\n| **Complex** | a main clause + at least one subordinate clause | *When the rain stopped, the children ran outside.* |\n\nA **short simple sentence** creates drama: *Then the door opened.* A **complex sentence** explains how ideas link (cause, time, contrast). Too many short sentences sound choppy; too many long ones are hard to follow. **Vary** them.\n\nYou can also start a sentence with a **subordinate clause**, an **-ing phrase** or an **adverb** for variety:\n- *Although she was tired, Mila finished her homework.*\n- *Holding the rail tightly, Jean climbed the stairs.*\n- *Slowly, the boat drifted towards the reef.*"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Identify the clauses.** *The dog barked because a stranger was at the gate.*\n- Main clause: *The dog barked* (makes sense alone).\n- Subordinate clause: *because a stranger was at the gate* (cannot stand alone).\n- Type: **complex sentence**.\n\n**Example 2: Join with a relative clause.** *Port Louis is the capital of Mauritius. It has a busy harbour.*\n- The second sentence gives more information about Port Louis → use **which**.\n- Answer: *Port Louis, **which** has a busy harbour, is the capital of Mauritius.*\n- Commas are needed because the extra information can be removed.\n\n**Example 3: Fix a comma splice.** *The film was long, we enjoyed it.*\n- Two main clauses joined by a comma only → comma splice.\n- The ideas contrast → use **but** or **although**.\n- Answers: *The film was long, **but** we enjoyed it.* or ***Although** the film was long, we enjoyed it.*\n\n**Example 4: Move the subordinate clause.** *We stayed inside until the storm passed.*\n- Moved to the front: ***Until the storm passed**, we stayed inside.* → add a comma after the clause."
      },
      {
        title: "Common mistakes",
        body: "1. **Writing a subordinate clause as if it were a sentence.** ✗ *Because I was late.* This is a **fragment**. Add a main clause: *Because I was late, I missed the bus.*\n2. **Comma splices.** A comma alone cannot join two main clauses. Use a full stop, a conjunction or a subordinate clause.\n3. **Using \"which\" for people.** ✗ *the teacher which helped me* → ✓ *the teacher **who** helped me*.\n4. **Confusing who's and whose.** *Who's* = who is; *whose* = belonging to whom.\n5. **Forgetting the comma after an opening subordinate clause.** ✓ *If you hurry, you will catch the bus.*\n6. **Joining too many ideas with \"and\".** *We went and we swam and we ate and we played* is dull. Use other conjunctions or split the sentence."
      }
    ],
    facts: [
      {
        name: "Clause",
        note: "A group of words with a subject and a verb; a main clause makes sense alone, a subordinate clause does not."
      },
      {
        name: "FANBOYS",
        note: "Co-ordinating conjunctions: for, and, nor, but, or, yet, so."
      },
      {
        name: "Relative clause",
        note: "Adds information about a noun, starting with who, which, that, whose or where."
      },
      {
        name: "Comma splice",
        note: "Two main clauses wrongly joined by only a comma; fix with a full stop or a conjunction."
      },
      {
        name: "Simple, compound, complex",
        note: "Simple = one main clause; compound = two main clauses joined; complex = main clause + subordinate clause."
      },
      {
        name: "Sentence fragment",
        note: "A group of words punctuated as a sentence but missing a main clause."
      }
    ],
    quiz: [
      {
        q: "Which is a co-ordinating conjunction?",
        options: [
          "yet",
          "although",
          "because",
          "unless"
        ],
        answer: 0,
        why: "Yet is one of the FANBOYS; the others start subordinate clauses."
      },
      {
        q: "Which sentence contains a comma splice?",
        options: [
          "I was tired, so I slept.",
          "I was tired, I went to bed.",
          "Because I was tired, I slept.",
          "I was tired. I slept."
        ],
        answer: 1,
        why: "Two main clauses are joined by only a comma."
      },
      {
        q: "Choose the right word: “The girl ___ bag was lost went to the office.”",
        options: [
          "who",
          "which",
          "where",
          "whose"
        ],
        answer: 3,
        why: "Whose shows belonging: the bag belongs to the girl."
      },
      {
        q: "What does “unless” show in a sentence?",
        options: [
          "Time",
          "Contrast",
          "Condition",
          "Place"
        ],
        answer: 2,
        why: "Unless means ‘if not’, so it sets a condition."
      },
      {
        q: "Which is a complex sentence?",
        options: [
          "The bell rang.",
          "The bell rang, and we left.",
          "When the bell rang, we left the room.",
          "The bell rang. We left."
        ],
        answer: 2,
        why: "It has a subordinate clause (When the bell rang) plus a main clause."
      },
      {
        q: "Which of these is a sentence fragment?",
        options: [
          "The sea was rough.",
          "The sea was rough, so we stayed.",
          "Although the sea was rough, we swam.",
          "Although the sea was rough."
        ],
        answer: 3,
        why: "It is only a subordinate clause, with no main clause."
      },
      {
        q: "Choose the correct relative pronoun: “The doctor ___ treated me was kind.”",
        options: [
          "who",
          "which",
          "whose",
          "where"
        ],
        answer: 0,
        why: "Who is used for people."
      },
      {
        q: "Which sentence is punctuated correctly?",
        options: [
          "If it is sunny we will go, to Flic en Flac.",
          "If it is sunny, we will go to Flic en Flac.",
          "If, it is sunny we will go to Flic en Flac.",
          "If it is sunny. We will go to Flic en Flac."
        ],
        answer: 1,
        why: "A comma follows an opening subordinate clause."
      },
      {
        q: "In “The house where I was born is in Souillac”, the relative clause is…",
        options: [
          "The house",
          "is in Souillac",
          "where I was born",
          "I was born is"
        ],
        answer: 2,
        why: "It begins with where and gives information about the house."
      },
      {
        q: "Which conjunction best shows contrast? “___ he trained hard, he lost the race.”",
        options: [
          "Because",
          "Since",
          "When",
          "Although"
        ],
        answer: 3,
        why: "Although introduces an idea that contrasts with the main clause."
      }
    ],
    written: {
      prompt: "Join each pair of sentences into one longer sentence, using a different method each time: (a) The market was busy. We found fresh pineapples. (b) My grandmother grows chillies. She lives in Flacq. (c) The road was flooded. The bus could not pass. Then write one sentence of your own that begins with a subordinate clause.",
      outline: "(a) Co-ordinating conjunction, e.g. The market was busy, but we found fresh pineapples. (b) Relative clause with commas, e.g. My grandmother, who lives in Flacq, grows chillies. (c) Subordinating conjunction, e.g. Because the road was flooded, the bus could not pass. Own sentence starts with a subordinate clause followed by a comma. Award marks for correct punctuation and a different method each time."
    },
    cards: [
      [
        "What does FANBOYS stand for?",
        "For, and, nor, but, or, yet, so."
      ],
      [
        "Which relative pronoun for things?",
        "Which (or that)."
      ],
      [
        "Comma after a subordinate clause at the start?",
        "Yes: Although it rained, we played."
      ],
      [
        "Three ways to fix a comma splice?",
        "Full stop, conjunction, or make one clause subordinate."
      ],
      [
        "Simple, compound or complex: “I smiled because I won.”",
        "Complex: main clause + subordinate clause."
      ],
      [
        "What is a sentence fragment?",
        "A group of words missing a main clause, e.g. “While we waited.”"
      ],
      [
        "Who or which for an animal?",
        "Usually which (or that); who for a pet treated as a person is also accepted."
      ]
    ],
    practice: [
      {
        prompt: "Say whether each sentence is simple, compound or complex: (a) Mila laughed. (b) Mila laughed, but Kavi was cross. (c) Mila laughed when she saw the photo. (d) The bus that goes to Curepipe was full.",
        outline: "(a) simple (b) compound (c) complex (d) complex (relative clause). 1 mark each, 4 marks."
      },
      {
        prompt: "Rewrite this paragraph to improve it. Remove the comma splices, vary the sentence types and use at least one relative clause and one sentence that begins with a subordinate clause: “We went to the market, it was very busy. There was a man. He sold coconuts. We bought two. They were cold. We drank the water and we ate the flesh and we went home.”",
        outline: "Model: When we reached the market, it was very busy. A man who sold coconuts was standing near the gate, so we bought two. They were cold and refreshing. After we had drunk the water and eaten the flesh, we went home. Marks: both comma splices/run-ons removed (2); relative clause correctly punctuated (2); sentence beginning with subordinate clause + comma (2); variety of simple/compound/complex and fewer 'and's (2). 8 marks."
      }
    ]
  },
  {
    id: "reading-skills-g7",
    grade: 7,
    title: "Skimming, scanning and close reading",
    summary: "Choosing the right reading speed for the task, finding facts fast, and reading closely to explain meaning and use evidence.",
    sections: [
      {
        title: "Skimming and scanning",
        body: "Good readers change how they read depending on the question.\n\n**Skimming** = reading quickly to get the **main idea** (the gist).\n- Read the title, the first and last paragraphs, and the first sentence of each paragraph.\n- Ask: *What is this text mostly about? Who is it for?*\n\n**Scanning** = searching quickly for **one detail**, like a name, date or number.\n- Decide what the answer will look like (a number? a capital letter?).\n- Move your eyes down the page until you spot it, then read that sentence carefully.\n\n| Task | Use |\n|---|---|\n| “What is the article about?” | Skim |\n| “In which year did the event start?” | Scan |\n| “Why does the writer feel…?” | Close reading |\n\n**Tip:** in a comprehension test, skim the whole passage first, read the questions, then scan for each answer."
      },
      {
        title: "Close reading and using evidence",
        body: "**Close reading** means reading slowly and thinking about **how** and **why** the writer says something.\n\n**Explicit** information is stated directly. **Implicit** information must be **inferred** from clues.\n\n*Ravi stared at the floor and mumbled his answer.* The writer does not say he is embarrassed, but we can infer it from *stared at the floor* and *mumbled*.\n\n**Answering “how do you know?” questions: PEE**\n- **P**oint: Ravi feels embarrassed.\n- **E**vidence: he *“stared at the floor and mumbled”*.\n- **E**xplain: avoiding eye contact and speaking quietly show he is uncomfortable.\n\n**Words in context:** if you do not know a word, read the sentences around it and try a simpler word in its place.\n\n**Answer in your own words** when the question says so: copying whole sentences loses marks."
      },
      {
        title: "Explicit and implicit meaning",
        body: "**Explicit** information is stated directly in the text. You can point to it. *\"The market opened at six.\"*\n\n**Implicit** information is suggested. You must **infer** it using clues and your own knowledge. *\"Asha's hands shook as she opened the envelope.\"* → Asha is nervous.\n\n**Clues to look for**\n- **Actions**: what characters do (slamming a door → anger).\n- **Speech**: what they say and **how** they say it (*muttered, snapped, whispered*).\n- **Word choice**: *crept* suggests fear or secrecy; *marched* suggests confidence.\n- **Setting details**: dark clouds, an empty street, a silent room often build tension.\n\n**Words in context.** If you do not know a word, read the sentence before and after it. Ask: is it positive or negative? What word could replace it? *\"The path was treacherous, full of loose stones and sudden drops.\"* → treacherous = dangerous.\n\n**Kinds of questions**\n| Question asks… | What to do |\n|---|---|\n| \"Find / give / list\" | Scan and copy the fact. Short answer. |\n| \"What does this suggest / why\" | Infer, then quote evidence. |\n| \"Explain in your own words\" | Do **not** copy; change the words. |\n| \"How does the writer…\" | Name the technique, quote, explain the effect. |"
      },
      {
        title: "Worked examples",
        body: "Read this extract:\n*\"The old bus groaned up the hill towards Curepipe. Rain streamed down the windows. At the back, Neha pressed her forehead against the glass and counted the stops. Six more. Her new school would be full of strangers.\"*\n\n**Q1 (retrieval, 1 mark): Where is the bus going?**\nAnswer: *To Curepipe.* (Scanning for a place name.)\n\n**Q2 (words in context, 1 mark): What does \"groaned\" suggest about the bus?**\nAnswer: *It suggests the bus is old and struggling, as if it is in pain climbing the hill.*\n\n**Q3 (inference with PEE, 3 marks): How does Neha feel about her new school?**\nModel answer: *Neha feels nervous and lonely (**Point**). The writer says her new school \"would be full of strangers\" and she \"counted the stops\" (**Evidence**). Counting the stops shows she is thinking anxiously about every minute before she arrives, and \"strangers\" shows she knows nobody there, so she feels alone (**Explain**).*\n\nWhy this earns full marks: a clear point, short exact quotations, and an explanation that links the words to the feeling."
      },
      {
        title: "Common mistakes",
        body: "1. **Copying long chunks.** Quote only the few words you need, inside quotation marks.\n2. **Retelling the story instead of answering.** Keep returning to the question's key word (e.g. *feel*, *suggest*).\n3. **Missing the Explain step.** A quotation by itself does not show you understood it. Say what the words **show**.\n4. **Using outside guesses.** Inferences must be supported by the text, not by what you imagine.\n5. **Ignoring the marks.** 1 mark = one short fact; 3–4 marks = point, evidence and explanation.\n6. **Copying when asked for \"your own words\".** Change the vocabulary and sentence structure."
      }
    ],
    facts: [
      {
        name: "Skimming",
        note: "Reading quickly for the main idea, using titles, first sentences and endings."
      },
      {
        name: "Scanning",
        note: "Searching quickly for a specific detail such as a name, date or number."
      },
      {
        name: "Inference",
        note: "Working out what the writer suggests but does not state, using clues in the text."
      },
      {
        name: "PEE",
        note: "Point, Evidence (a short quotation), Explain: a structure for answering reading questions."
      },
      {
        name: "Explicit",
        note: "Information stated directly in the text."
      },
      {
        name: "Words in context",
        note: "Work out an unknown word from the sentences around it."
      },
      {
        name: "Own words",
        note: "When asked, rephrase the idea without copying the text."
      }
    ],
    quiz: [
      {
        q: "You need to find the date a festival started. Which skill do you use?",
        options: [
          "Skimming",
          "Close reading",
          "Scanning",
          "Summarising"
        ],
        answer: 2,
        why: "Scanning finds one specific detail quickly."
      },
      {
        q: "What is an inference?",
        options: [
          "A fact stated directly",
          "A meaning worked out from clues",
          "The title of a text",
          "A spelling rule"
        ],
        answer: 1,
        why: "We infer what is suggested but not said."
      },
      {
        q: "In PEE, what does the second E stand for?",
        options: [
          "Example",
          "Evidence",
          "Ending",
          "Explain"
        ],
        answer: 3,
        why: "Point, Evidence, Explain: the last step explains the evidence."
      },
      {
        q: "What should you read when skimming?",
        options: [
          "The title and first sentences of paragraphs",
          "Every word slowly",
          "Only the last word",
          "Only the numbers"
        ],
        answer: 0,
        why: "Titles and opening sentences give the main idea fast."
      },
      {
        q: "“Sanjay slammed his book shut and stormed out.” What can you infer?",
        options: [
          "Sanjay is angry.",
          "Sanjay is tired.",
          "Sanjay is pleased.",
          "Sanjay is sleepy."
        ],
        answer: 0,
        why: "Slamming and storming are clues to anger."
      },
      {
        q: "Which question needs only scanning?",
        options: [
          "How does the writer create tension?",
          "In which year did the festival begin?",
          "Why does the girl feel afraid?",
          "What does the title suggest?"
        ],
        answer: 1,
        why: "A date can be found by scanning; the others need inference."
      },
      {
        q: "“The path was treacherous, full of loose stones.” Treacherous probably means…",
        options: [
          "beautiful",
          "wide",
          "dangerous",
          "busy"
        ],
        answer: 2,
        why: "The context (loose stones) suggests danger."
      },
      {
        q: "Explicit information is…",
        options: [
          "hidden and must be guessed",
          "the writer's opinion only",
          "found in the title only",
          "stated directly in the text"
        ],
        answer: 3,
        why: "Explicit means clearly stated."
      },
      {
        q: "A question is worth 3 marks and asks “How does the character feel?” What should you write?",
        options: [
          "A point, a short quotation and an explanation",
          "One word only",
          "The whole paragraph copied",
          "A summary of the story"
        ],
        answer: 0,
        why: "3 marks need point, evidence and explanation."
      },
      {
        q: "Which is the best way to quote?",
        options: [
          "Copy three full sentences",
          "Use a few exact words inside quotation marks",
          "Change the words and add quotation marks",
          "Write the line number only"
        ],
        answer: 1,
        why: "Short, exact quotations are clearest."
      }
    ],
    written: {
      prompt: "Read this: “Kavi checked the sky again. Grey clouds were piling up over the mountains, and the fishermen were already pulling their boats onto the sand. He wound in his line quickly.” (a) What is the weather about to do? (b) How does Kavi feel? Answer using Point, Evidence, Explain.",
      outline: "(a) A storm or heavy rain is coming: grey clouds piling up; fishermen pulling boats in. (b) Point: Kavi is worried or in a hurry. Evidence: “checked the sky again”, “wound in his line quickly”. Explain: checking again shows concern and winding quickly shows he wants to leave before the weather turns. Short quotations used, not whole sentences copied."
    },
    cards: [
      [
        "Skimming is for…?",
        "The main idea (gist)."
      ],
      [
        "Scanning is for…?",
        "One specific detail."
      ],
      [
        "Explicit or implicit: stated directly?",
        "Explicit."
      ],
      [
        "Implicit means…?",
        "Suggested, not stated; you infer it."
      ],
      [
        "Three clues for inference?",
        "Actions, speech, word choice (also setting)."
      ],
      [
        "PEE?",
        "Point, Evidence, Explain."
      ]
    ],
    practice: [
      {
        prompt: "Read: “The classroom fell silent. Mrs Ramdin placed the test papers face down on each desk, one by one. Priya wiped her palms on her skirt.” (a) Find one word that shows there was no noise. (b) What does Priya's action suggest about how she feels?",
        outline: "(a) silent (1). (b) She is nervous/anxious (1); her palms are sweaty, which happens when people are worried, shown by “wiped her palms on her skirt” (1). 3 marks."
      },
      {
        prompt: "Read: “For three days the village waited for rain. The sugar cane leaves curled and turned brown, and the river was only a thin line of mud. On the fourth morning, old Mr Lallmohamed looked up, smiled, and fetched his umbrella.” (a) Explain in your own words what had happened to the river. (b) What does Mr Lallmohamed expect to happen, and how do you know? (c) How does the writer show that the dry weather is serious? Use PEE.",
        outline: "(a) It had almost dried up / very little water was left (1, must not copy 'thin line of mud' as the whole answer). (b) He expects rain (1); he smiles and fetches his umbrella (1). (c) Point: the drought is harming crops and the river (1); Evidence: 'leaves curled and turned brown' / 'thin line of mud' (1); Explain: the cane is dying and water is disappearing, showing the village's livelihood is at risk (1-2). 7 marks."
      }
    ]
  },
  {
    id: "paragraphs",
    grade: 7,
    title: "Building good paragraphs",
    summary: "Writing paragraphs with a clear topic sentence, supporting detail and a link, and knowing when to start a new one.",
    sections: [
      {
        title: "What a paragraph needs",
        body: "A **paragraph** is a group of sentences about **one main idea**.\n\nA strong paragraph has three parts:\n1. **Topic sentence**: tells the reader what the paragraph is about.\n2. **Supporting sentences**: details, examples, facts or explanations.\n3. **Closing or linking sentence**: rounds off the idea or leads to the next paragraph.\n\n**Example:**\n> *Mauritius has many different festivals through the year.* (topic) *In January or February, families gather for the Spring Festival, and later Diwali fills streets with oil lamps.* (support) *Christmas, Eid and Cavadee are also celebrated, often with neighbours joining in.* (support) *These celebrations show how many cultures share one small island.* (closing)\n\n**Length:** usually 4 to 8 sentences. One-sentence paragraphs are rare and used for effect.\n\n**The three parts**\n1. **Topic sentence**: tells the reader what the paragraph is about.\n2. **Supporting sentences**: details, examples, reasons or description that develop the topic.\n3. **Closing or linking sentence**: rounds off the idea or leads to the next paragraph.\n\nA paragraph should be about **one main idea**. If you start a new idea, start a new paragraph."
      },
      {
        title: "When to start a new paragraph: TiPToP",
        body: "Start a new paragraph when there is a change of **Ti**me, **P**lace, **To**pic or **P**erson speaking: **TiPToP**.\n\n- **Time:** *The next morning, …*\n- **Place:** *Down at the harbour, …*\n- **Topic:** a new point in an argument\n- **Person:** each new speaker in dialogue\n\n**Connectives** link paragraphs smoothly:\n\n| Purpose | Connectives |\n|---|---|\n| Adding | furthermore, also, in addition |\n| Contrasting | however, on the other hand |\n| Sequencing | first, then, later, finally |\n| Concluding | in conclusion, overall |\n\nOn a tablet or computer, leave a **blank line** between paragraphs; in handwriting, **indent** the first line by about 2 cm. Be consistent."
      },
      {
        title: "Linking paragraphs with connectives",
        body: "**Connectives** (also called linking words or discourse markers) guide the reader.\n\n| Purpose | Connectives |\n|---|---|\n| Adding | also, furthermore, in addition, moreover |\n| Contrast | however, on the other hand, whereas, nevertheless |\n| Cause and result | therefore, as a result, consequently, so |\n| Order / time | first, next, then, after that, finally, meanwhile |\n| Example | for example, for instance, such as |\n| Concluding | in conclusion, overall, to sum up |\n\nPlace a connective at the **start** of a paragraph to show how it links to the one before: *However, not everyone enjoys the beach.*\n\nUse a **comma** after a connective at the start of a sentence: *Furthermore, the water is clean.*"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Build a paragraph.** Topic: *Why I enjoy weekends at Mont Choisy.*\n- Topic sentence: *Weekends at Mont Choisy are the highlight of my week.*\n- Support 1 (reason + detail): *The lagoon is calm and shallow, so even my little brother can swim safely.*\n- Support 2 (example): *For example, last Sunday we spotted a shoal of tiny silver fish near the shore.*\n- Closing: *That is why I count the days until Saturday.*\n\n**Example 2: Spot the problem.**\n*\"My school is big. It has a library. My favourite food is faratha. The library has many books.\"*\n- The sentence about faratha is **off-topic**. Remove it.\n- Improved: *My school is big and well equipped. Its library, which is my favourite room, holds hundreds of books, and I borrow two every week.*\n\n**Example 3: Choosing where to break.** A story says: *We packed the car at dawn and drove to Grand Bassin. … Three hours later, a storm began.*\n- New paragraph at **\"Three hours later\"** because the **time** changes (TiPToP: Ti)."
      },
      {
        title: "Common mistakes",
        body: "1. **One giant paragraph.** Readers lose track. Break when the topic, time, place or speaker changes.\n2. **One-sentence paragraphs everywhere.** Develop each idea with two or three supporting sentences.\n3. **No topic sentence.** The reader should know the point from the first line.\n4. **Off-topic sentences.** Each sentence must support the main idea.\n5. **Repeating the same connective.** Vary: *also, in addition, furthermore*.\n6. **Forgetting to indent or leave a line.** Show clearly where each paragraph starts."
      },
      {
        title: "Key vocabulary",
        body: "- **Paragraph**: a group of sentences about one main idea.\n- **Topic sentence**: the sentence that states the main idea, usually first.\n- **Supporting detail**: a fact, example, reason or description that develops the topic.\n- **Connective** (discourse marker): a word or phrase that links ideas, e.g. *however, therefore*.\n- **Cohesion**: how well the sentences and paragraphs fit together and flow.\n- **Indent**: starting the first line of a paragraph a little further in from the margin."
      }
    ],
    facts: [
      {
        name: "Paragraph",
        note: "A group of sentences about one main idea."
      },
      {
        name: "Topic sentence",
        note: "Usually the first sentence; it states the main idea of the paragraph."
      },
      {
        name: "TiPToP",
        note: "New paragraph for a change of Time, Place, Topic or Person speaking."
      },
      {
        name: "Connectives",
        note: "Words such as however, furthermore and finally that link ideas and paragraphs."
      },
      {
        name: "Supporting sentences",
        note: "Give details, examples or reasons that develop the topic sentence."
      },
      {
        name: "One idea per paragraph",
        note: "Start a new paragraph when the main idea changes."
      }
    ],
    quiz: [
      {
        q: "What does a topic sentence do?",
        options: [
          "Ends the story",
          "States the main idea of the paragraph",
          "Gives a quotation",
          "Lists the speakers"
        ],
        answer: 1,
        why: "It tells the reader what the paragraph will be about."
      },
      {
        q: "In TiPToP, what does “To” stand for?",
        options: [
          "Tone",
          "Today",
          "Topic",
          "Title"
        ],
        answer: 2,
        why: "Time, Place, Topic, Person."
      },
      {
        q: "Which connective shows contrast?",
        options: [
          "Furthermore",
          "Finally",
          "In addition",
          "However"
        ],
        answer: 3,
        why: "However introduces a different or opposite idea."
      },
      {
        q: "When should you start a new paragraph in a story?",
        options: [
          "When a new character starts speaking",
          "After every sentence",
          "Only at the end",
          "Never in stories"
        ],
        answer: 0,
        why: "A change of person speaking needs a new paragraph."
      },
      {
        q: "Which connective shows a result?",
        options: [
          "however",
          "for example",
          "therefore",
          "meanwhile"
        ],
        answer: 2,
        why: "Therefore shows that something follows from what came before."
      },
      {
        q: "Which sentence would NOT belong in a paragraph about recycling?",
        options: [
          "Plastic bottles can be made into new products.",
          "Many towns now have recycling bins.",
          "Recycling reduces waste in landfills.",
          "My cousin plays the guitar."
        ],
        answer: 3,
        why: "It does not support the main idea of recycling."
      },
      {
        q: "Where does a topic sentence usually go?",
        options: [
          "At the start of the paragraph",
          "In the middle",
          "Only in the last paragraph",
          "In the title"
        ],
        answer: 0,
        why: "It introduces the main idea first."
      },
      {
        q: "Which connective adds a further point?",
        options: [
          "however",
          "furthermore",
          "although",
          "finally"
        ],
        answer: 1,
        why: "Furthermore adds information."
      },
      {
        q: "What punctuation usually follows a connective at the start of a sentence?",
        options: [
          "a full stop",
          "a colon",
          "a comma",
          "a question mark"
        ],
        answer: 2,
        why: "For example: However, it rained."
      },
      {
        q: "In TiPToP, a new paragraph starts when the ___ changes. Which is NOT one of them?",
        options: [
          "time",
          "place",
          "topic",
          "spelling"
        ],
        answer: 3,
        why: "TiPToP = time, place, topic, person."
      }
    ],
    written: {
      prompt: "Write two paragraphs (about 120 words in total) about your favourite place in Mauritius. The first should describe the place; the second should explain why it matters to you. Begin each with a clear topic sentence and link them with a connective.",
      outline: "Two clearly separated paragraphs. Each starts with a topic sentence; supporting sentences stay on that idea. Paragraph 2 begins with or contains a linking connective. Details are specific (names, senses, reasons). Accurate spelling and punctuation."
    },
    cards: [
      [
        "Three parts of a paragraph?",
        "Topic sentence, supporting sentences, closing or linking sentence."
      ],
      [
        "TiPToP?",
        "Time, Place, Topic, Person."
      ],
      [
        "A connective for adding?",
        "Furthermore, also, in addition."
      ],
      [
        "Connective for contrast?",
        "However, on the other hand, whereas."
      ],
      [
        "Connective for an example?",
        "For example, for instance, such as."
      ],
      [
        "What does a closing sentence do?",
        "Rounds off the idea or links to the next paragraph."
      ]
    ],
    practice: [
      {
        prompt: "Put these sentences in the best order to make a paragraph and say which is the topic sentence: (A) Finally, they pack the bags into the car. (B) Getting ready for a trip to the beach takes my family all morning. (C) First, my mother prepares the food. (D) Then my father checks the tyres.",
        outline: "Order: B, C, D, A (2 marks for correct order, 1 if one pair swapped). Topic sentence: B (1). 3 marks."
      },
      {
        prompt: "Write three linked paragraphs (about 180 words) on the topic “Should students have a school garden?” Paragraph 1: reasons for. Paragraph 2: possible problems (begin with a contrast connective). Paragraph 3: your conclusion.",
        outline: "Marks: each paragraph has a clear topic sentence (3); supporting sentences with reasons/examples, e.g. fresh vegetables, learning science, teamwork / water, time, cost, dry season (3); paragraph 2 begins with a contrast connective such as However (1); paragraph 3 begins with a concluding connective and gives a clear opinion (1); paragraphs stay on one idea, accurate punctuation (2). 10 marks."
      }
    ]
  },
  {
    id: "descriptive-g7",
    grade: 7,
    title: "Descriptive writing with the five senses",
    summary: "Painting a picture in words using the senses, precise vocabulary and simple figures of speech.",
    sections: [
      {
        title: "Using the senses and precise words",
        body: "Descriptive writing helps the reader **see, hear, smell, taste and feel** a place or moment.\n\n**Sense planner – a market in Port Louis:**\n\n| Sense | Detail |\n|---|---|\n| Sight | pyramids of red chillies, faded canvas awnings |\n| Sound | traders calling prices, the scrape of crates |\n| Smell | ripe mangoes, frying dholl puri |\n| Touch | sticky heat, a rough sack of onions |\n| Taste | a sharp bite of green mango with salt and chilli |\n\n**Choose precise words.** Replace dull words with exact ones:\n- *walked* → strolled, trudged, darted\n- *big* → towering, enormous, sprawling\n- *said* → whispered, snapped, muttered\n\nUse **adjectives** and **adverbs** carefully: one well-chosen word beats three weak ones. *The old dog slept* is fine; *the grey-muzzled dog snored* is better."
      },
      {
        title: "Figures of speech and structure",
        body: "**Figurative language** makes descriptions vivid:\n- **Simile:** compares using *like* or *as*. *The lagoon was as smooth as glass.*\n- **Metaphor:** says one thing *is* another. *The road was a grey ribbon across the hills.*\n- **Personification:** gives human actions to things. *The wind tugged at our shirts.*\n- **Onomatopoeia:** words that sound like the noise. *Rain drummed and splashed.*\n\n**Structure your description** so the reader is guided:\n1. Start wide (the whole scene), then zoom in on small details, like a camera.\n2. Or move through time: dawn → midday → evening.\n3. End with a strong image or feeling.\n\n**Show, don't tell:** instead of *It was hot*, write *Sweat trickled down my back and the tar on the road went soft.*\n\nVary sentence length: a long, flowing sentence, then a short one. *Silence.*"
      },
      {
        title: "Planning a description",
        body: "A description is like a **camera** moving through a scene. Plan where the camera goes.\n\n**Ways to organise a description**\n- **Zoom in or out**: from the whole scene to one small detail (the whole market → one stall → a single red chilli).\n- **Move through space**: left to right, near to far, top to bottom.\n- **Move through time**: the beach at dawn, then midday, then sunset.\n\n**A simple plan (4–5 paragraphs)**\n1. Opening: the big picture and the **mood** (calm, busy, eerie).\n2. Sight: colours, shapes, movement.\n3. Sound and smell: what you hear near and far; what drifts in the air.\n4. Touch and taste: textures, temperature, flavours.\n5. Ending: zoom in on one detail, or show the scene changing.\n\n**Choosing words**\n- Use **precise nouns**: not *tree* but *flamboyant*, *banyan*, *filao*.\n- Use **strong verbs**: *the waves **crashed**, **hissed**, **slid** back*.\n- Use **adjectives carefully**: one well-chosen adjective beats three vague ones.\n- Add **onomatopoeia** for sound: *sizzle, crunch, splash*."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Improve a flat sentence.**\nFlat: *The market was busy and nice.*\n- What do we **see**? → crowds, colourful stalls.\n- What do we **hear**? → sellers calling.\n- What do we **smell**? → spices, ripe fruit.\nImproved: *Port Louis market **swarmed** with shoppers. Sellers **bellowed** their prices over towers of scarlet tomatoes, and the warm air was heavy with cumin and overripe mangoes.*\n\n**Example 2: Annotated model paragraph (rain in Curepipe).**\n*\"The rain arrived without warning (**short sentence for impact**). It drummed on the tin roofs like a thousand impatient fingers (**simile, sound**). Grey mist swallowed the volcano (**personification, sight**), and the gutters gurgled (**onomatopoeia**) as they filled. A cold, damp smell of wet earth (**smell**) crept through the open window (**personification**).\"*\n\n**Example 3: Show, don't tell.**\nTell: *I was cold.*\nShow: *My fingers turned stiff and white, and my teeth would not stop chattering.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Telling a story instead of describing.** Keep the action small; focus on the scene.\n2. **Lists of adjectives.** ✗ *the big, blue, nice, beautiful sea* → choose one or two exact ones.\n3. **Using only sight.** Include sound, smell, touch and taste too.\n4. **Clichés.** *As white as snow* is tired (and rare in Mauritius!). Invent fresh comparisons: *as white as coconut flesh*.\n5. **No structure.** Plan your camera route so the reader is not confused.\n6. **Changing tense.** Choose present or past and stay with it."
      }
    ],
    facts: [
      {
        name: "Simile",
        note: "A comparison using like or as: as smooth as glass."
      },
      {
        name: "Metaphor",
        note: "Describes something as if it were something else: the road was a grey ribbon."
      },
      {
        name: "Personification",
        note: "Giving human qualities to non-human things: the wind tugged at our shirts."
      },
      {
        name: "Show, don't tell",
        note: "Use details and actions so the reader feels the mood instead of being told it."
      },
      {
        name: "Onomatopoeia",
        note: "A word that imitates a sound: splash, buzz, sizzle."
      },
      {
        name: "Mood",
        note: "The feeling a description creates, such as calm, tense or joyful."
      },
      {
        name: "Precise nouns",
        note: "Name exactly: flamboyant instead of tree, pirogue instead of boat."
      }
    ],
    quiz: [
      {
        q: "“The waves whispered on the sand” is an example of…",
        options: [
          "simile",
          "onomatopoeia",
          "personification",
          "metaphor"
        ],
        answer: 2,
        why: "Waves cannot really whisper; a human action is given to a thing."
      },
      {
        q: "Which is a simile?",
        options: [
          "The sun was a furnace.",
          "The trees danced.",
          "Bang!",
          "The sea was as blue as sapphire."
        ],
        answer: 3,
        why: "It compares using “as … as”."
      },
      {
        q: "Which sentence shows rather than tells?",
        options: [
          "My hands shook and my mouth went dry.",
          "I was nervous.",
          "It was a nervous day.",
          "Being nervous is hard."
        ],
        answer: 0,
        why: "Actions and details let the reader work out the feeling."
      },
      {
        q: "Which is the most precise verb for walking slowly and tiredly?",
        options: [
          "went",
          "trudged",
          "moved",
          "ran"
        ],
        answer: 1,
        why: "Trudged means walking slowly with heavy, tired steps."
      },
      {
        q: "Which sense does “the sizzle of frying gato pima” appeal to?",
        options: [
          "Hearing",
          "Sight",
          "Touch",
          "Taste"
        ],
        answer: 0,
        why: "Sizzle is a sound."
      },
      {
        q: "Which is a metaphor?",
        options: [
          "The lagoon was as calm as glass.",
          "The lagoon was a sheet of glass.",
          "The lagoon was very calm.",
          "The lagoon looked like glass."
        ],
        answer: 1,
        why: "It says the lagoon IS glass, without like or as."
      },
      {
        q: "Which word is onomatopoeia?",
        options: [
          "bright",
          "slowly",
          "crunch",
          "enormous"
        ],
        answer: 2,
        why: "Crunch imitates a sound."
      },
      {
        q: "What is the best way to organise a description?",
        options: [
          "Write every detail in any order",
          "Tell a long story with many events",
          "Use only one long paragraph",
          "Move the reader's eye in a clear order, like a camera"
        ],
        answer: 3,
        why: "A clear route helps the reader picture the scene."
      },
      {
        q: "Which is the most precise noun?",
        options: [
          "banyan",
          "tree",
          "plant",
          "thing"
        ],
        answer: 0,
        why: "Banyan names exactly which tree."
      },
      {
        q: "“The old house groaned in the wind” mainly creates a mood that is…",
        options: [
          "cheerful",
          "eerie",
          "calm",
          "funny"
        ],
        answer: 1,
        why: "A groaning house sounds spooky and uneasy."
      }
    ],
    written: {
      prompt: "Write a descriptive piece (150–200 words) called “The beach at sunrise”. Use at least four of the five senses, one simile, one metaphor and one example of personification. Do not tell a story: describe.",
      outline: "Stays descriptive with little plot. At least four senses clearly used. One correct simile, metaphor and personification. Precise vocabulary and varied sentence lengths. A clear structure (e.g. wide view to close detail, or changing light) and a strong ending image. Accurate spelling and paragraphing."
    },
    cards: [
      [
        "Simile or metaphor: “as quiet as a mouse”?",
        "Simile (uses as)."
      ],
      [
        "What is onomatopoeia?",
        "A word that sounds like the noise it names, e.g. buzz, splash."
      ],
      [
        "Better word for “big”?",
        "Towering, enormous, vast…"
      ],
      [
        "Five senses?",
        "Sight, hearing, smell, touch, taste."
      ],
      [
        "Show, don't tell: “She was happy.”",
        "e.g. She grinned and skipped down the path."
      ],
      [
        "Ways to move the “camera”?",
        "Zoom in/out, through space, through time."
      ]
    ],
    practice: [
      {
        prompt: "Rewrite each “telling” sentence so that it shows: (a) The boy was scared. (b) The food was delicious. (c) It was very hot.",
        outline: "1–2 marks each for a sentence that uses actions or senses instead of the feeling word, e.g. (a) The boy's knees trembled and he pressed himself against the wall. (b) Rich, spicy steam rose from the plate, and I scraped up every last grain of rice. (c) The tar on the road shimmered and the dog lay panting in the shade. 6 marks."
      },
      {
        prompt: "Write a description (200–250 words) titled “The market on a Saturday morning”. Organise it like a camera, use all five senses, one simile, one metaphor, one example of onomatopoeia and at least one short sentence for effect.",
        outline: "Content (6): all five senses used; clear camera route (e.g. entrance → stalls → one detail); mood established. Techniques (4): simile, metaphor, onomatopoeia, short sentence each correctly used. Vocabulary (3): precise nouns and strong verbs, few clichés. Accuracy (3): consistent tense, spelling, punctuation, paragraphs. Description not a story. 16 marks."
      }
    ]
  },
  {
    id: "narrative-g7",
    grade: 7,
    title: "Story writing: plot, character and dialogue",
    summary: "Planning a story with a clear plot shape, building believable characters and using dialogue to move the story on.",
    sections: [
      {
        title: "Plot: the story mountain",
        body: "Most stories follow a **story mountain**:\n\n1. **Opening:** introduce the main character, place and time. Hook the reader.\n2. **Build-up:** something starts to happen.\n3. **Problem (climax):** the most exciting or difficult moment.\n4. **Resolution:** the problem is solved or changes.\n5. **Ending:** how things are now; how the character has changed.\n\n**Hook openings:**\n- Start with action: *The boat lurched and Mila grabbed the rail.*\n- Start with speech: *“Don't look down,” whispered Jean.*\n- Start with a question or a strange detail: *Nobody had opened the blue door for forty years.*\n\n**Keep it focused.** In an exam you have about 300–400 words, so use **one main event**, **two or three characters** and a short time span (an afternoon, not ten years). Plan for five minutes before you write."
      },
      {
        title: "Character and dialogue",
        body: "Readers care about characters they can picture and understand. Build a character through:\n- **Appearance:** one or two telling details (*a cap pulled low, ink on her fingers*).\n- **Actions:** what they do under pressure.\n- **Speech:** how they talk.\n- **Thoughts and feelings:** shown, not just named.\n\n**Dialogue** should do a job: show character, build tension or move the plot. Avoid long chats about nothing.\n\n✗ *“Hello.” “Hello.” “How are you?” “Fine.”*\n✓ *“You took the key?” Leena's voice was low. “Tell me you didn't.”*\n\n**Tips:**\n- Use varied **speech verbs** sometimes (*hissed, admitted*), but *said* is often best.\n- Add an action between lines: *Zoé folded her arms.*\n- New speaker → new line.\n\n**Endings:** avoid *“and then I woke up, it was all a dream”*. Show what has changed."
      },
      {
        title: "Setting and openings",
        body: "**Setting** = where and when the story happens. A good setting also creates **atmosphere**. Show it through details, not a list: *\"The sugar cane stood taller than a man, rustling in the dark.\"*\n\n**Five ways to open a story**\n| Opening | Example |\n|---|---|\n| Dialogue | *\"Don't look down,\" whispered Ravi.* |\n| Action | *Leena sprinted across the field, the dog close behind.* |\n| Question | *Have you ever heard a mountain breathe?* |\n| Description | *Mist curled around Le Pouce like smoke.* |\n| Short, surprising statement | *The letter was ten years late.* |\n\n**Endings** should tie up the problem. Try:\n- a **twist** (a surprise that still makes sense),\n- a **circular ending** (return to the opening image),\n- a **reflection** (what the character learned).\nAvoid *\"…and then I woke up. It was all a dream.\"*"
      },
      {
        title: "Worked examples",
        body: "**Example 1: A story-mountain plan for \"The lost key\".**\n1. **Opening**: Mila arrives home from school; her parents are out.\n2. **Build-up**: she searches her bag for the key; it is not there.\n3. **Climax**: dark clouds gather, a cyclone warning sounds on a neighbour's radio, and she is locked out.\n4. **Resolution**: the elderly neighbour, Mr Joseph, invites her in; they phone the bus driver, who finds the key under her seat.\n5. **Ending**: Mila ties the key to a bright ribbon and thanks Mr Joseph with a cake.\n\n**Example 2: Annotated opening.**\n*\"The ribbon was the first thing Mila checked every morning now (**hook: makes us ask why**). Red, bright and tied twice (**short, specific detail**). She never wanted to stand outside a locked door again (**hints at the past event; shows feeling**).\"*\n\n**Example 3: Dialogue that moves the story.**\nWeak: *\"Hello.\" \"Hello.\" \"How are you?\" \"Fine.\"*\nStrong: *\"You've got mud on your shoes,\" said Mum. \"Where have you really been?\" Jean looked at the floor.* → reveals a secret and builds tension."
      },
      {
        title: "Common mistakes",
        body: "1. **Too many events.** A short story needs **one** problem and a few scenes.\n2. **Rushed climax.** Slow down at the most exciting moment; add senses and feelings.\n3. **\"It was all a dream\" endings.** They cancel the whole story.\n4. **Dialogue that goes nowhere.** Every line should show character or move the plot.\n5. **Too many characters.** Two or three are enough.\n6. **Telling feelings.** Show them through actions and speech."
      },
      {
        title: "Key vocabulary",
        body: "- **Plot**: the sequence of events in a story.\n- **Protagonist**: the main character; the **antagonist** works against them.\n- **Atmosphere**: the feeling a setting creates (tense, peaceful, gloomy).\n- **Pace**: how fast the story moves. Short sentences speed it up; description slows it down.\n- **Flashback**: a jump back in time to show an earlier event.\n- **Narrator**: the voice telling the story, in the first person (*I*) or third person (*he, she*).\n\n**Timing in an exam (40 minutes)**: plan for 5 minutes, write for 30, check for 5. Keep to one problem, two or three characters and a clear ending."
      }
    ],
    facts: [
      {
        name: "Story mountain",
        note: "Opening, build-up, problem (climax), resolution, ending."
      },
      {
        name: "Hook",
        note: "An opening line that grabs attention: action, speech, a question or a strange detail."
      },
      {
        name: "Characterisation",
        note: "Showing a character through appearance, actions, speech and thoughts."
      },
      {
        name: "Purpose of dialogue",
        note: "To reveal character, build tension or move the plot forward."
      },
      {
        name: "Setting",
        note: "Where and when a story happens; it also creates atmosphere."
      },
      {
        name: "Twist ending",
        note: "A surprise ending that still fits the clues in the story."
      },
      {
        name: "Circular ending",
        note: "The story ends by returning to an image or idea from the opening."
      }
    ],
    quiz: [
      {
        q: "What is the climax of a story?",
        options: [
          "The first line",
          "The list of characters",
          "The ending",
          "The most exciting or difficult moment"
        ],
        answer: 3,
        why: "The climax is the high point of the problem."
      },
      {
        q: "Which is the strongest opening hook?",
        options: [
          "Once upon a time there was a boy.",
          "The rope snapped.",
          "This is a story about my holiday.",
          "I will tell you about a day."
        ],
        answer: 1,
        why: "Starting with sudden action grabs the reader at once."
      },
      {
        q: "How many main characters suit a short exam story?",
        options: [
          "Two or three",
          "Ten or more",
          "Exactly seven",
          "None"
        ],
        answer: 0,
        why: "A few characters keep a short story focused."
      },
      {
        q: "Which line of dialogue does the most work?",
        options: [
          "“Hello.”",
          "“How are you?”",
          "“If we're not back by dark, they'll close the gate.”",
          "“Fine, thanks.”"
        ],
        answer: 2,
        why: "It builds tension and moves the plot on."
      },
      {
        q: "Which part of the story mountain solves the problem?",
        options: [
          "Opening",
          "Build-up",
          "Resolution",
          "Climax"
        ],
        answer: 2,
        why: "The resolution sorts out the problem after the climax."
      },
      {
        q: "Which opening uses action?",
        options: [
          "“Where are you?” called Mum.",
          "Have you ever seen a ghost?",
          "Mist hung over the forest.",
          "Kavi leapt over the wall and ran."
        ],
        answer: 3,
        why: "It starts with a character doing something dramatic."
      },
      {
        q: "Why should you avoid “it was all a dream” endings?",
        options: [
          "They cancel the story and feel like a trick",
          "They are too long",
          "They use dialogue",
          "They need a twist"
        ],
        answer: 0,
        why: "The reader feels the events did not matter."
      },
      {
        q: "What is setting?",
        options: [
          "The most exciting moment",
          "Where and when the story happens",
          "The main character's name",
          "The moral of the story"
        ],
        answer: 1,
        why: "Setting is time and place."
      },
      {
        q: "Which best shows a character is shy?",
        options: [
          "Asha was shy.",
          "Asha was very, very shy.",
          "Asha stared at her shoes and mumbled her name.",
          "Everyone knew Asha was shy."
        ],
        answer: 2,
        why: "It shows shyness through action and speech."
      },
      {
        q: "In a 350-word story, how many main events should you plan for?",
        options: [
          "Ten separate adventures",
          "No problem at all",
          "Only dialogue",
          "One problem with a few scenes"
        ],
        answer: 3,
        why: "A short story needs a focused plot."
      }
    ],
    written: {
      prompt: "Write a story (300–350 words) that begins: “Nobody noticed when the lights in the school went out.” Plan it first using the story mountain. Include at least four lines of dialogue.",
      outline: "Uses the given opening. Clear story mountain: build-up, problem, resolution, ending. One or two well-shown characters. At least four lines of purposeful dialogue, correctly punctuated with a new line for each speaker. Varied sentences and vocabulary. Ending shows a change; no “it was a dream” ending. Paragraphs used."
    },
    cards: [
      [
        "Five stages of the story mountain?",
        "Opening, build-up, problem, resolution, ending."
      ],
      [
        "New speaker in dialogue?",
        "Start a new line."
      ],
      [
        "Four ways to show a character?",
        "Appearance, actions, speech, thoughts."
      ],
      [
        "Five ways to open a story?",
        "Dialogue, action, question, description, surprising statement."
      ],
      [
        "Three good ending types?",
        "Twist, circular, reflection."
      ],
      [
        "How to slow down the climax?",
        "Add senses, feelings and short sentences."
      ]
    ],
    practice: [
      {
        prompt: "Write three different openings (one or two sentences each) for a story called “The Storm”: one using dialogue, one using action and one using description.",
        outline: "2 marks each: correct type (1) and engaging, well-punctuated (1). Dialogue opening must use speech marks correctly. 6 marks."
      },
      {
        prompt: "Write a story (350–400 words) called “The Secret in the Sugar Cane Field”. Plan it with the story mountain, include a clear setting, at least one character shown through action and dialogue, and end with a twist or a circular ending.",
        outline: "Plot (6): clear opening, build-up, climax, resolution, ending; one main problem; satisfying non-dream ending. Character and setting (4): setting creates atmosphere; character shown not told. Dialogue (3): at least three lines, correctly punctuated, moves the plot. Style and accuracy (5): varied sentences, consistent tense, paragraphs, spelling. 18 marks."
      }
    ]
  },
  {
    id: "speech-punctuation",
    grade: 7,
    title: "Punctuating speech",
    summary: "Using inverted commas, commas, capital letters and new lines correctly when writing what people say.",
    sections: [
      {
        title: "The basic rules",
        body: "**Direct speech** is the exact words someone says. Put them inside **inverted commas** (speech marks): “ ”.\n\n**Rule 1:** the spoken words start with a **capital letter**.\n**Rule 2:** punctuation at the end of the spoken words goes **inside** the closing speech mark.\n**Rule 3:** when the speech comes first and the sentence continues, use a **comma** (not a full stop) before the closing mark.\n**Rule 4:** start a **new line** for each new speaker.\n\n**Speech first:**\n*“We need more water,” said Ravi.*\n\n**Speaker first:**\n*Ravi said, “We need more water.”*\n\n**Questions and exclamations** keep their own mark, and the next word is lower case:\n*“Where are you going?” asked Mila.*\n*“Watch out!” shouted Jean.*"
      },
      {
        title: "Split speech and common mistakes",
        body: "**Split speech** – one sentence broken by the speaker:\n*“If we hurry,” said Priya, “we can catch the next bus.”*\nThe second part starts with a **small letter**, because it continues the same sentence.\n\n**Two sentences** – a new sentence after the speaker:\n*“I'm tired,” said Priya. “Let's sit down.”*\nThe second part starts with a **capital letter**.\n\n**Common mistakes:**\n\n| ✗ Wrong | ✓ Right |\n|---|---|\n| “Come here”. said Mum. | “Come here,” said Mum. |\n| “Hi,” Said Zoé. | “Hi,” said Zoé. |\n| Kavi said “I'm ready.” | Kavi said, “I'm ready.” |\n\n**Reported (indirect) speech** has no speech marks: *Ravi said that they needed more water.*\n\nSingle marks (‘ ’) are also correct; just be consistent."
      },
      {
        title: "Reported (indirect) speech",
        body: "**Direct speech** gives the exact words inside speech marks: *\"I am tired,\" said Leena.*\n\n**Reported (indirect) speech** tells what someone said **without** speech marks, usually with *that*:\n*Leena said that she was tired.*\n\n**Changes when you report speech**\n| Direct | Reported |\n|---|---|\n| present: *\"I **am** hungry.\"* | past: *He said he **was** hungry.* |\n| present perfect: *\"I **have finished**.\"* | past perfect: *She said she **had finished**.* |\n| will: *\"I **will** help.\"* | would: *He said he **would** help.* |\n| can: *\"I **can** swim.\"* | could: *She said she **could** swim.* |\n| *I / my* | *he, she / his, her* |\n| *here, now, today* | *there, then, that day* |\n\n**Questions**: *\"Where do you live?\" asked Ravi.* → *Ravi asked where I lived.* (no question mark, normal word order)"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Punctuate.** *are you coming to the beach asked priya*\n1. Find the spoken words: *are you coming to the beach*.\n2. Capital letter to start the speech; it is a question → question mark **inside** the marks.\n3. *asked* starts with a small letter because the sentence continues.\n→ *\"Are you coming to the beach?\" asked Priya.*\n\n**Example 2: Split speech.** *if we hurry said mum we can catch the bus*\n→ *\"If we hurry,\" said Mum, \"we can catch the bus.\"*\n- Comma inside the first closing mark; comma after *Mum*; small *w* because it is the same sentence.\n\n**Example 3: Speaker first.** *jean shouted watch out*\n→ *Jean shouted, \"Watch out!\"*\n- Comma before the opening mark; capital letter for the first spoken word.\n\n**Example 4: Direct to reported.** *\"I will visit Rodrigues next year,\" said Kavi.*\n→ *Kavi said that he would visit Rodrigues the following year.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Punctuation outside the speech marks.** ✗ *\"Hello\", she said.* → ✓ *\"Hello,\" she said.*\n2. **A full stop before the speech tag.** ✗ *\"I'm late.\" said Raj.* → ✓ *\"I'm late,\" said Raj.*\n3. **Capital letter after the tag in split speech.** ✗ *\"Look,\" said Mila, \"There it is.\"* → ✓ *\"…there it is.\"*\n4. **Two speakers on one line.** Start a new line for each new speaker.\n5. **Overusing \"said\".** Try *whispered, muttered, called, replied* — but only when they add meaning.\n6. **Speech marks around reported speech.** Reported speech has none."
      },
      {
        title: "Key vocabulary",
        body: "- **Direct speech**: the exact words spoken, inside speech marks (also called **inverted commas** or quotation marks).\n- **Speech tag** (reporting clause): the words that tell us who spoke, e.g. *said Mum*, *Ravi whispered*.\n- **Split speech**: one spoken sentence broken by a speech tag in the middle.\n- **Indirect (reported) speech**: what was said, without the exact words or speech marks.\n- **Line break**: start a **new line** (and indent) each time the speaker changes, even if the line is only one word.\n\n**Checklist before you hand in dialogue**\n1. Are all spoken words inside the marks?\n2. Does each piece of speech start with a capital letter?\n3. Is there a comma, question mark or exclamation mark before the closing mark?\n4. Is every new speaker on a new line?"
      }
    ],
    facts: [
      {
        name: "Inverted commas",
        note: "Speech marks go round the exact words spoken."
      },
      {
        name: "Punctuation inside",
        note: "The comma, full stop, question mark or exclamation mark goes inside the closing speech mark."
      },
      {
        name: "New speaker, new line",
        note: "Each time the speaker changes, start a new line."
      },
      {
        name: "Split speech",
        note: "If one sentence is split, the second part begins with a small letter."
      },
      {
        name: "Reported speech",
        note: "Tells what someone said without speech marks, often with 'that' and a tense shift back."
      },
      {
        name: "Speaker first",
        note: "Put a comma before the opening speech mark: Mum said, \"Sit down.\""
      }
    ],
    quiz: [
      {
        q: "Which is punctuated correctly?",
        options: [
          "“Let's go”. said Leena.",
          "“Let's go,” said Leena.",
          "“Let's go,” Said Leena.",
          "“Let's go” said Leena."
        ],
        answer: 1,
        why: "Comma inside the speech mark, and “said” in lower case."
      },
      {
        q: "Which is correct split speech?",
        options: [
          "“When it stops raining,” said Dad, “We'll leave.”",
          "“When it stops raining” said Dad “we'll leave.”",
          "“When it stops raining,” said Dad, “we'll leave.”",
          "“When it stops raining.” said Dad, “we'll leave.”"
        ],
        answer: 2,
        why: "Commas inside and around the speaker; the second part continues the sentence in lower case."
      },
      {
        q: "What must you do when a new person speaks?",
        options: [
          "Use a semicolon",
          "Use capital letters only",
          "Leave out speech marks",
          "Start a new line"
        ],
        answer: 3,
        why: "Each new speaker begins on a new line."
      },
      {
        q: "Which sentence is reported speech?",
        options: [
          "Mila said that she was hungry.",
          "“I'm hungry,” said Mila.",
          "Mila said, “I'm hungry.”",
          "“Hungry!” said Mila."
        ],
        answer: 0,
        why: "Reported speech gives the meaning without the exact words or speech marks."
      },
      {
        q: "Change to reported speech: “I am hungry,” said Raj.",
        options: [
          "Raj said that he was hungry.",
          "Raj said that I am hungry.",
          "Raj said, “he was hungry.”",
          "Raj said that he is hungry?"
        ],
        answer: 0,
        why: "I becomes he and am becomes was."
      },
      {
        q: "Which sentence with the speaker first is punctuated correctly?",
        options: [
          "Mum called “Dinner is ready!”",
          "Mum called, “Dinner is ready!”",
          "Mum called, “dinner is ready!”",
          "Mum called, Dinner is ready!"
        ],
        answer: 1,
        why: "Comma before the speech, capital letter, and the ! inside the marks."
      },
      {
        q: "In reported speech, “will” usually becomes…",
        options: [
          "shall",
          "will have",
          "would",
          "was"
        ],
        answer: 2,
        why: "Will shifts back to would."
      },
      {
        q: "Which word best replaces “said” to show someone speaking very quietly?",
        options: [
          "yelled",
          "announced",
          "demanded",
          "whispered"
        ],
        answer: 3,
        why: "Whispered means speaking very softly."
      },
      {
        q: "Where does the question mark go? “Can you help me ___ asked Neha.",
        options: [
          "Inside the closing speech mark",
          "After Neha",
          "Before the opening speech mark",
          "It is not needed"
        ],
        answer: 0,
        why: "The question belongs to the spoken words."
      },
      {
        q: "“Where do you live?” asked Ravi. In reported speech this is:",
        options: [
          "Ravi asked where do I live?",
          "Ravi asked where I lived.",
          "Ravi asked, where I lived?",
          "Ravi asked “where I lived.”"
        ],
        answer: 1,
        why: "Reported questions use normal word order and no question mark."
      }
    ],
    written: {
      prompt: "Rewrite this conversation with correct punctuation and layout: where are my keys asked dad they were on the table said kavi but the cat knocked them off i think dad sighed then we had better start looking he said",
      outline: "“Where are my keys?” asked Dad. / “They were on the table,” said Kavi, “but the cat knocked them off, I think.” (or two sentences) / Dad sighed. “Then we had better start looking,” he said. Marks for: speech marks round spoken words only, capitals at the start of speech, punctuation inside the marks, question mark kept, lower-case speech verbs, new line for each speaker."
    },
    cards: [
      [
        "Where does the comma go: inside or outside the speech mark?",
        "Inside."
      ],
      [
        "Split speech second part: capital or small letter?",
        "Small letter (same sentence)."
      ],
      [
        "Speaker first: what comes before the speech mark?",
        "A comma: Ravi said, “Hello.”"
      ],
      [
        "“I can swim,” said Asha → reported?",
        "Asha said that she could swim."
      ],
      [
        "Reported speech: do we use speech marks?",
        "No."
      ],
      [
        "Three alternatives to “said”?",
        "e.g. whispered, shouted, replied (also muttered, asked)."
      ]
    ],
    practice: [
      {
        prompt: "Add speech marks and the missing punctuation: (a) I love mangoes said Ravi (b) Leena asked where is the library (c) stop shouted the guard",
        outline: "(a) \"I love mangoes,\" said Ravi. (b) Leena asked, \"Where is the library?\" (c) \"Stop!\" shouted the guard. 2 marks each: speech marks (1), correct inner punctuation and capitals (1). 6 marks."
      },
      {
        prompt: "(a) Change into reported speech: “I have lost my bag,” said Mila. “We will look for it tomorrow,” said her mother. (b) Write a short conversation (six lines) between two friends planning a picnic at Pamplemousses, using correct layout, one example of split speech and three different speech verbs.",
        outline: "(a) Mila said that she had lost her bag. (2) Her mother said that they would look for it the next day / the following day. (3: would, they, next day). (b) New line for each speaker (2); speech marks and inner punctuation correct (3); one correct split-speech line (2); three different speech verbs (1). 13 marks."
      }
    ]
  },
  {
    id: "informal-letters",
    grade: 7,
    title: "Informal letters and emails",
    summary: "Writing friendly letters and emails with the right layout, a warm tone and a clear purpose.",
    sections: [
      {
        title: "Layout and parts",
        body: "An **informal letter** is written to someone you know well: a friend, cousin or grandparent.\n\n**Letter layout:**\n1. **Your address** and the **date** (top right).\n2. **Greeting:** *Dear Leena,* or *Hi Leena,*\n3. **Opening paragraph:** ask after the reader, refer to their last letter, say why you are writing.\n4. **Body paragraphs:** your news or main points, one topic each.\n5. **Closing paragraph:** look ahead (*Write soon! See you in December.*)\n6. **Sign-off:** *Love,* / *Best wishes,* / *Take care,* then your first name.\n\n**Email differences:**\n- No addresses; add a short, clear **subject line** (*Trip to Chamarel on Saturday*).\n- Greeting and sign-off are the same as a letter.\n- Keep paragraphs short; check the recipient's address before sending.\n\nAn exam letter is usually 150–250 words."
      },
      {
        title: "Tone and purpose",
        body: "**Tone** is the attitude your words create. Informal letters are **friendly and chatty**, but still clearly written.\n\n**Features of informal style:**\n- Contractions: *I'm, we've, can't*\n- Questions to the reader: *How did your exam go?*\n- Everyday expressions: *guess what, by the way*\n- Exclamations, used sparingly!\n\n**Avoid** text-speak (*u, gr8, lol*) and slang the reader may not know.\n\n**Answer every bullet point** in the task. If the question says *tell your friend about your new school, describe a teacher and invite them to visit*, write one paragraph for each.\n\n| Formal | Informal |\n|---|---|\n| I am writing to inform you… | Guess what happened! |\n| I would be grateful if… | Could you…? |\n| Yours sincerely | Love / Best wishes |\n\nRead your letter aloud: does it sound like you talking to that person?"
      },
      {
        title: "Planning the body of the letter",
        body: "The **task** usually gives you **bullet points**. Each bullet becomes **one paragraph**, so the examiner can see you covered them all.\n\n**A five-paragraph plan**\n1. **Opening**: greet, ask about them, say why you are writing. *\"I hope you and Auntie are well. I've got so much news!\"*\n2. **Bullet 1**: develop with details and feelings.\n3. **Bullet 2**: develop with reasons or suggestions.\n4. **Bullet 3**: ask questions, invite a reply.\n5. **Closing**: a warm final line, then a sign-off and your first name.\n\n**Making it sound personal**\n- Use **contractions**: *I'm, can't, we'll*.\n- Speak **directly** to the reader: *You'd love it!*\n- Show **feelings**: *I was so nervous I nearly dropped the trophy.*\n- Ask **questions**: *Do you still play the ravanne?*\n- Stay **polite**: informal does not mean careless. No text-speak (*u, gr8*)."
      },
      {
        title: "Worked examples",
        body: "**Task:** Write to your friend Jean, who moved to Réunion, telling him about your new puppy, how your family chose its name, and asking about his new school.\n\n**Model (annotated)**\n*Dear Jean, (**greeting + comma**)*\n\n*How are you settling in? I keep imagining you hiking up the volcano every weekend! I'm writing because I have huge news. (**opening: question + reason**)*\n\n*We've got a puppy! He's tiny, golden and he chews absolutely everything, including my left school shoe. (**bullet 1: detail, humour, contractions**)*\n\n*Choosing his name caused a family argument. Dad wanted \"Dodo\", my sister wanted \"Mango\", and in the end we called him \"Cyclone\" because he races round the house like one. (**bullet 2: story and reason**)*\n\n*What's your new school like? Have you made friends yet? Write soon and tell me everything. (**bullet 3: questions**)*\n\n*Miss you lots, (**sign-off**)*\n*Ashwin*\n\n**Email version**: add a clear **subject line** such as *\"Meet Cyclone!\"* and you may leave out the address and date."
      },
      {
        title: "Common mistakes",
        body: "1. **Missing a bullet point.** Tick each one off in your plan.\n2. **Too formal.** *\"I am writing to inform you…\"* sounds like a business letter.\n3. **Too careless.** No slang spellings or rude words; full sentences still matter.\n4. **No paragraphs.** One paragraph per idea.\n5. **Wrong sign-off.** *Yours faithfully* is for formal letters. Use *Love*, *Best wishes*, *See you soon*.\n6. **Forgetting the reader.** Ask questions and refer to their life."
      },
      {
        title: "Key vocabulary",
        body: "- **Purpose**: why you are writing (to tell news, to thank, to invite, to apologise).\n- **Audience**: who will read it (a cousin, a friend, a grandparent). The audience decides how relaxed your language can be.\n- **Register**: how formal or informal the language is. Informal letters use a **friendly, chatty register**.\n- **Greeting** (salutation): *Dear Zoé,* / *Hi Jean!*\n- **Sign-off**: *Love,* / *Best wishes,* / *See you soon,*\n- **Subject line**: the short title of an email.\n\n**Quick self-check**: Have I covered every bullet? Have I used paragraphs? Would my reader enjoy reading this and want to reply?"
      }
    ],
    facts: [
      {
        name: "Informal letter layout",
        note: "Address and date, greeting, opening, body paragraphs, closing, friendly sign-off and first name."
      },
      {
        name: "Email subject line",
        note: "A short phrase that tells the reader what the email is about."
      },
      {
        name: "Informal tone",
        note: "Friendly and chatty: contractions, questions to the reader, everyday words; no text-speak."
      },
      {
        name: "Bullet points",
        note: "Cover every point in the task, usually one paragraph each."
      },
      {
        name: "Bullet-point rule",
        note: "Cover every bullet in the task, usually one paragraph each."
      },
      {
        name: "Contractions",
        note: "Shortened forms like I'm and we'll make an informal letter sound friendly."
      }
    ],
    quiz: [
      {
        q: "Which sign-off suits a letter to a cousin?",
        options: [
          "Yours faithfully,",
          "Yours sincerely,",
          "To whom it may concern,",
          "Love,"
        ],
        answer: 3,
        why: "Love is warm and informal; the others are formal."
      },
      {
        q: "What does an email have that a letter does not?",
        options: [
          "A greeting",
          "A subject line",
          "Paragraphs",
          "A sign-off"
        ],
        answer: 1,
        why: "Emails need a subject line; letters do not."
      },
      {
        q: "Which sentence fits an informal letter best?",
        options: [
          "Guess what? We won the football final!",
          "I am writing to inform you of a sporting result.",
          "It is hereby announced that the match was won.",
          "gr8 news we won lol"
        ],
        answer: 0,
        why: "It is friendly and chatty but correctly written."
      },
      {
        q: "What goes in the opening paragraph?",
        options: [
          "Your full address",
          "Your signature",
          "A friendly question and the reason for writing",
          "A list of facts only"
        ],
        answer: 2,
        why: "The opening greets the reader and sets out why you are writing."
      },
      {
        q: "Which opening line suits an informal email best?",
        options: [
          "Dear Sir or Madam,",
          "I am writing to complain.",
          "Hi Zoé! How was your exam?",
          "To whom it may concern,"
        ],
        answer: 2,
        why: "It is friendly and personal."
      },
      {
        q: "Which phrase is too formal for a letter to a friend?",
        options: [
          "Guess what happened!",
          "I can't wait to see you.",
          "Write back soon!",
          "I am writing to inform you of my arrival."
        ],
        answer: 3,
        why: "It sounds like a business letter."
      },
      {
        q: "How many paragraphs should three bullet points usually give in the body?",
        options: [
          "Three, one per bullet",
          "One",
          "Ten",
          "None"
        ],
        answer: 0,
        why: "One paragraph per bullet shows clear coverage."
      },
      {
        q: "Which is a good email subject line?",
        options: [
          "Hello",
          "Plans for your visit!",
          "(blank)",
          "Email"
        ],
        answer: 1,
        why: "It tells the reader exactly what the email is about."
      },
      {
        q: "Which sign-off is wrong for a letter to your grandmother?",
        options: [
          "Lots of love,",
          "Hugs,",
          "Yours faithfully,",
          "See you soon,"
        ],
        answer: 2,
        why: "Yours faithfully is only for formal letters to unknown people."
      },
      {
        q: "Which sentence best shows feelings in an informal letter?",
        options: [
          "The event occurred on Friday.",
          "There were people there.",
          "Results will be published.",
          "I was so excited my hands were shaking!"
        ],
        answer: 3,
        why: "It expresses emotion personally."
      }
    ],
    written: {
      prompt: "Your cousin Zoé lives in Rodrigues and is coming to Mauritius next month. Write her an email (150–200 words) in which you (a) tell her about something exciting that happened at school, (b) suggest two places to visit together, and (c) ask what she would like to eat while she is here.",
      outline: "Subject line present. Friendly greeting and sign-off. Opening asks after Zoé or mentions her visit. One paragraph for each bullet: school news; two named places with reasons; a question about food. Informal but correct tone: contractions, questions, no text-speak. Clear closing looking ahead to the visit."
    },
    cards: [
      [
        "Informal greeting?",
        "Dear …, or Hi …,"
      ],
      [
        "Two informal sign-offs?",
        "Love, / Best wishes, / Take care,"
      ],
      [
        "Why use paragraphs in a letter?",
        "One topic each, so the reader can follow your news."
      ],
      [
        "Five-paragraph plan for an informal letter?",
        "Opening, bullet 1, bullet 2, bullet 3, closing."
      ],
      [
        "Is text-speak (gr8, u) OK?",
        "No: friendly but still correct English."
      ],
      [
        "Email extra?",
        "A clear subject line."
      ]
    ],
    practice: [
      {
        prompt: "Write the opening paragraph and the closing paragraph (with sign-off) of a letter to your friend Neha, who has broken her arm.",
        outline: "Opening (3): friendly greeting with comma; asks how she is/shows sympathy; says why writing. Closing (3): warm final line (e.g. get well wishes), suitable sign-off, first name. Tone informal but correct. 6 marks."
      },
      {
        prompt: "Your uncle in Australia has sent you a birthday present. Write him a letter (180–220 words) in which you thank him, describe how you celebrated your birthday, and tell him your plans for the school holidays.",
        outline: "Content (6): all three bullets covered with detail (2 each). Organisation (3): greeting, opening, paragraph per bullet, closing, sign-off. Tone (3): warm, personal, contractions, questions to uncle. Accuracy (4): tenses (past for birthday, future for plans), spelling, punctuation. 16 marks."
      }
    ]
  },
  {
    id: "short-stories",
    grade: 7,
    title: "Reading short stories",
    summary: "Understanding how short stories work: setting, character, conflict, theme and the narrator's point of view.",
    sections: [
      {
        title: "The elements of a short story",
        body: "A **short story** is complete in a few pages, so every detail counts.\n\n| Element | Question to ask |\n|---|---|\n| **Setting** | Where and when? How does it create mood? |\n| **Character** | Who is the main character (protagonist)? What do they want? |\n| **Conflict** | What problem stands in the way? (with another person, nature, society or themselves) |\n| **Plot** | What happens, and where is the turning point? |\n| **Theme** | What bigger idea is the story about? (courage, friendship, honesty) |\n\n**Point of view:**\n- **First person** (*I, we*): we see through one character's eyes, so we only know what they know.\n- **Third person** (*he, she, they*): a narrator outside the story tells it, sometimes knowing everyone's thoughts.\n\nThe **theme** is not the plot. Plot: *a girl finds a lost wallet and returns it.* Theme: *honesty matters even when no one is watching.*"
      },
      {
        title: "Reading an extract closely",
        body: "Read this short original extract:\n\n> *Every morning Leena's grandfather walked to the edge of the cane field and stood there, saying nothing. Today the harvesters had come. Leena watched him watch the machines, his hand resting on the old wooden fence he had built the year she was born. When the last row fell, he turned, smiled at her a little too brightly, and said, “Well. Tea?”*\n\n**What can we say?**\n- **Setting:** a cane field at harvest time; the change in the land matters.\n- **Character:** the grandfather is quiet and attached to the field (*every morning*, *the fence he had built*).\n- **Inference:** *smiled … a little too brightly* suggests he is hiding sadness.\n- **Theme:** change, loss and how families care for one another.\n- **Point of view:** third person, close to Leena; we see the grandfather through her eyes.\n\n**Writing about a story:** make a point, quote a few words, then explain the effect, exactly as in PEE."
      },
      {
        title: "Character and how writers reveal it",
        body: "Writers rarely say *\"She was kind.\"* Instead they **reveal** character in five ways. Remember **STEAL**:\n\n| Letter | Method | Ask yourself |\n|---|---|---|\n| **S** | Speech | What do they say, and how? |\n| **T** | Thoughts | What do they think or worry about? |\n| **E** | Effect on others | How do other characters react to them? |\n| **A** | Actions | What do they do? |\n| **L** | Looks | How are they described? |\n\n**Characters can change.** A **dynamic** character learns or changes by the end (a selfish boy becomes generous). A **static** character stays the same. Ask: *What is different about the protagonist at the end?* The answer often points to the **theme**.\n\n**Structure words**: the **exposition** sets the scene, the **rising action** builds tension, the **climax** is the turning point, the **falling action** and **resolution** tie up the story. Short stories often have an **open ending**, leaving the reader to wonder."
      },
      {
        title: "Worked examples",
        body: "**Question 1: How does the writer show that the grandfather loves the field? (4 marks)**\n\nModel answer:\n*The writer shows the grandfather's love for the field through his daily habit. He walked to the field \"every morning\", which suggests the visit is a ritual that matters deeply to him. His hand rests on \"the old wooden fence he had built the year she was born\", linking the field to his family and to an important moment in his life. Because he built the fence himself, the field is part of his own history, so watching it harvested feels personal.*\n\nWhy it works: two points, short quotations, and each quotation is explained.\n\n**Question 2: Why does the grandfather say only \"Well. Tea?\" (2 marks)**\n\nModel answer:\n*He is trying to change the subject and hide his feelings. The short, ordinary question shows he does not want Leena to worry, so he pretends that everything is normal.*\n\n**Question 3: What type of conflict is in the extract?**\n*Mainly conflict with **self**: the grandfather struggles quietly with his sadness about change, rather than arguing with anyone.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Confusing plot and theme.** The plot is *what happens*; the theme is the *big idea* (change, loss, love).\n2. **Retelling the story.** In an answer, analyse: say *how* and *why*, not just *what*.\n3. **Saying \"the writer uses good words\".** Name the exact words and explain their effect.\n4. **Mixing up writer, narrator and character.** The writer creates; the narrator tells; characters act.\n5. **Treating characters as real people.** Say *\"The writer presents him as…\"* to show you know they are created.\n6. **Ignoring the ending.** Endings often reveal the theme; always think about what changed."
      }
    ],
    facts: [
      {
        name: "Protagonist",
        note: "The main character, whose wants and problems drive the story."
      },
      {
        name: "Conflict",
        note: "The problem the character faces: with another person, nature, society or themselves."
      },
      {
        name: "Theme",
        note: "The big idea or message behind the story, not the events themselves."
      },
      {
        name: "Point of view",
        note: "First person (I) shows one character's view; third person (he, she) is told by an outside narrator."
      },
      {
        name: "STEAL",
        note: "Ways writers reveal character: Speech, Thoughts, Effect on others, Actions, Looks."
      },
      {
        name: "Dynamic character",
        note: "A character who changes or learns something by the end of the story."
      },
      {
        name: "Open ending",
        note: "An ending that leaves some questions unanswered for the reader to think about."
      }
    ],
    quiz: [
      {
        q: "What is the theme of a story?",
        options: [
          "The list of events",
          "The place it happens",
          "The big idea or message",
          "The name of the writer"
        ],
        answer: 2,
        why: "Theme is the deeper idea, such as honesty or courage."
      },
      {
        q: "A story uses “I” and “we” for the narrator. This is…",
        options: [
          "first person",
          "third person",
          "second person",
          "no narrator"
        ],
        answer: 0,
        why: "I and we show first-person narration."
      },
      {
        q: "In the extract, “smiled … a little too brightly” suggests the grandfather is…",
        options: [
          "very excited",
          "angry with Leena",
          "tired of tea",
          "hiding his sadness"
        ],
        answer: 3,
        why: "The smile seems forced, hinting he is covering a feeling."
      },
      {
        q: "A character struggling with their own fear is an example of conflict with…",
        options: [
          "nature",
          "themselves",
          "society",
          "another person"
        ],
        answer: 1,
        why: "Inner conflict is a struggle inside the character."
      },
      {
        q: "In STEAL, what does the A stand for?",
        options: [
          "Actions",
          "Age",
          "Atmosphere",
          "Adjectives"
        ],
        answer: 0,
        why: "Actions are what a character does."
      },
      {
        q: "A selfish character becomes generous by the end. This is a…",
        options: [
          "static character",
          "dynamic character",
          "minor character",
          "narrator"
        ],
        answer: 1,
        why: "A dynamic character changes."
      },
      {
        q: "Which is a theme rather than a plot event?",
        options: [
          "The harvesters cut the cane",
          "Leena watches her grandfather",
          "Families support each other through change",
          "He offers her tea"
        ],
        answer: 2,
        why: "A theme is a big idea, not an event."
      },
      {
        q: "In the extract, why is it important that the grandfather built the fence himself?",
        options: [
          "It shows he is a builder by job",
          "It shows the fence is new",
          "It shows he dislikes the field",
          "It shows the field is part of his own life and history"
        ],
        answer: 3,
        why: "Building it the year Leena was born ties the place to his family."
      },
      {
        q: "Who tells the story?",
        options: [
          "The narrator",
          "The protagonist always",
          "The reader",
          "The publisher"
        ],
        answer: 0,
        why: "The narrator is the voice that tells the story."
      },
      {
        q: "Which sentence analyses rather than retells?",
        options: [
          "He smiled and asked for tea.",
          "The word “brightly” suggests his smile is forced.",
          "The machines cut the cane.",
          "Leena watched him."
        ],
        answer: 1,
        why: "It explains the effect of a word choice."
      }
    ],
    written: {
      prompt: "Using the extract about Leena's grandfather, explain how the writer shows that the harvest is an important moment for him. Write one paragraph using at least two short quotations.",
      outline: "Point: the harvest is emotional for him. Evidence and explanation, e.g. “every morning … stood there” shows a daily habit and attachment; “his hand resting on the old wooden fence he had built” links the land to family memories; “smiled … a little too brightly” suggests hidden sadness; the short line “Well. Tea?” shows him changing the subject. Two or more short quotations, each explained."
    },
    cards: [
      [
        "Plot or theme: “friendship is stronger than pride”?",
        "Theme."
      ],
      [
        "Four types of conflict?",
        "With another person, nature, society, or oneself."
      ],
      [
        "Third-person pronouns?",
        "He, she, they."
      ],
      [
        "STEAL?",
        "Speech, Thoughts, Effect on others, Actions, Looks."
      ],
      [
        "Static vs dynamic character?",
        "Static stays the same; dynamic changes."
      ],
      [
        "Writer, narrator, character?",
        "Writer creates; narrator tells; characters act in the story."
      ]
    ],
    practice: [
      {
        prompt: "Read: “Arjun pushed the last sweet into his pocket before his little sister could see it. ‘All gone,’ he said, holding out empty hands.” (a) Give two things we learn about Arjun. (b) Which STEAL methods does the writer use?",
        outline: "(a) Any two, each with evidence: he is selfish/greedy (hides the sweet) (1); he is dishonest (says 'All gone' while hiding one) (1). (b) Actions (pushing the sweet into his pocket, holding out his hands) and Speech ('All gone') (2). 4 marks."
      },
      {
        prompt: "Using the extract about Leena's grandfather, write two PEE paragraphs explaining what the reader learns about the relationship between Leena and her grandfather.",
        outline: "Paragraph 1 (3): point e.g. Leena watches him closely and cares about him; evidence 'Leena watched him watch the machines'; explanation that she notices his feelings. Paragraph 2 (3): point e.g. he protects her from his sadness; evidence 'smiled at her a little too brightly' / 'Well. Tea?'; explanation that he hides his feelings for her sake. Quality (2): short quotations, analysis not retelling. 8 marks."
      }
    ]
  },
  {
    id: "poetry-g7",
    grade: 7,
    title: "Poetry: rhythm, rhyme and pictures in words",
    summary: "Hearing rhythm and rhyme in poems, spotting imagery, and writing about the effect of a poet's choices.",
    sections: [
      {
        title: "Sound: rhythm, rhyme and repetition",
        body: "Poems are written to be **heard**. Read them aloud.\n\n- **Rhythm:** the beat made by stressed and unstressed syllables. A regular beat can feel calm or like marching; an uneven one can feel restless.\n- **Rhyme:** words with the same end sound (*sea / free*). A **rhyme scheme** is shown with letters: lines ending *sand, light, hand, night* make **ABAB**.\n- **Repetition:** repeated words or lines create emphasis.\n- **Alliteration:** the same first sound close together: *silver sails slipping by*.\n\n**An original short poem:**\n\n> *The rain comes walking up the hill (A)*\n> *on soft grey feet across the cane, (B)*\n> *and every leaf is hushed and still (A)*\n> *to hear the footsteps of the rain. (B)*\n\nRhyme scheme **ABAB**; *hill/still* and *cane/rain* rhyme. The repeated word *rain* opens and closes the verse."
      },
      {
        title: "Imagery and writing about a poem",
        body: "**Imagery** is language that creates pictures in the mind. In the poem above:\n- *The rain comes walking* and *soft grey feet* are **personification**: the rain moves like a person, gently.\n- *every leaf is hushed and still* makes the field seem to wait and listen.\n- The **mood** is calm and quiet, not stormy.\n\n**Useful words:** a **stanza** is a group of lines (a verse); the **speaker** is the voice in the poem; **tone** is the feeling in the voice.\n\n**How to write about a poem (PEE):**\n- *Point:* The poet makes the rain seem gentle.\n- *Evidence:* *“on soft grey feet”*.\n- *Explain:* feet that are soft suggest quiet, careful steps, so the rain arrives peacefully rather than violently.\n\nAlways write about the **effect** on the reader, not just the name of the device. *“This is personification”* earns little; *why* it was used earns the marks."
      },
      {
        title: "More poetic devices",
        body: "| Device | Meaning | Example |\n|---|---|---|\n| **Simile** | comparison with *like* or *as* | *the moon like a silver coin* |\n| **Metaphor** | says one thing **is** another | *the lagoon is a mirror* |\n| **Onomatopoeia** | a word that sounds like its meaning | *the waves hiss and slap* |\n| **Assonance** | repeated vowel sounds | *the low, slow boat* |\n| **Enjambment** | a sentence runs on to the next line with no punctuation | *on soft grey feet across the cane, / and every leaf…* |\n| **Refrain** | a line repeated through the poem | like a chorus in a song |\n\n**Forms of poem**\n- **Haiku**: three lines of 5, 7 and 5 syllables, often about nature.\n- **Free verse**: no regular rhyme or rhythm.\n- **Couplet**: two rhyming lines together.\n- **Limerick**: five funny lines rhyming AABBA.\n\n**A haiku example (5-7-5):**\n*Grey clouds over cane (5)*\n*the first drops tap the tin roof (7)*\n*children run outside (5)*"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Work out the rhyme scheme.**\n*The fisherman sets out at dawn (A)*\n*across the water, calm and wide (B)*\n*his pirogue painted blue and worn (A — near rhyme with dawn)*\n*he trusts the wind, he trusts the tide (B)*\n→ **ABAB** (dawn/worn is a **half-rhyme**).\n\n**Example 2: Write about a device using PEE.**\nLine: *\"he trusts the wind, he trusts the tide\"*\n*The poet repeats \"he trusts\" to show the fisherman's confidence in nature (**Point**). The repetition, \"he trusts the wind, he trusts the tide\" (**Evidence**), creates a steady rhythm like the rocking of the boat and suggests he has done this many times, so the sea feels like an old friend rather than a danger (**Explain**).*\n\n**Example 3: Identify the mood.**\nWords: *drift, gentle, golden, hush* → soft sounds and warm colours → **calm, peaceful** mood.\nWords: *crash, black, howl, tear* → harsh sounds → **violent, frightening** mood."
      },
      {
        title: "Common mistakes",
        body: "1. **Only naming devices.** *\"This is a simile\"* earns little; explain its **effect**.\n2. **Forcing rhyme.** In your own poems, do not use nonsense words just to rhyme. Meaning comes first.\n3. **Confusing the poet and the speaker.** The speaker may be a character, not the poet.\n4. **Counting syllables wrongly in a haiku.** Clap them: *ba-na-na* = 3.\n5. **Ignoring the title.** It often hints at the theme.\n6. **Treating each line as a sentence.** Follow the punctuation, not the line ends, when you read aloud."
      }
    ],
    facts: [
      {
        name: "Rhyme scheme",
        note: "Letters show which line endings rhyme, e.g. ABAB or AABB."
      },
      {
        name: "Alliteration",
        note: "Repeating the same first sound in words close together."
      },
      {
        name: "Imagery",
        note: "Language that creates pictures, often using similes, metaphors and personification."
      },
      {
        name: "Stanza",
        note: "A group of lines in a poem, like a paragraph in prose."
      },
      {
        name: "Haiku",
        note: "Three-line poem of 5, 7 and 5 syllables, often about nature."
      },
      {
        name: "Enjambment",
        note: "When a sentence runs over the end of a line without punctuation."
      },
      {
        name: "Mood",
        note: "The feeling a poem creates in the reader, such as calm, sad or tense."
      }
    ],
    quiz: [
      {
        q: "Lines end in “day, light, play, night”. What is the rhyme scheme?",
        options: [
          "AABB",
          "ABBA",
          "ABCD",
          "ABAB"
        ],
        answer: 3,
        why: "Day and play rhyme (A); light and night rhyme (B), alternating."
      },
      {
        q: "“Silver sails slipping by” is an example of…",
        options: [
          "alliteration",
          "rhyme",
          "simile",
          "onomatopoeia"
        ],
        answer: 0,
        why: "The repeated s sound at the start of words is alliteration."
      },
      {
        q: "What is a stanza?",
        options: [
          "One word",
          "A group of lines in a poem",
          "The title",
          "The poet's name"
        ],
        answer: 1,
        why: "A stanza is a verse: a group of lines."
      },
      {
        q: "What earns most marks when writing about a poem?",
        options: [
          "Naming every device",
          "Copying the whole poem",
          "Explaining the effect of the poet's choices",
          "Counting the lines"
        ],
        answer: 2,
        why: "Examiners reward explaining why a choice was made and its effect."
      },
      {
        q: "How many syllables does a haiku have in total?",
        options: [
          "14",
          "15",
          "17",
          "12"
        ],
        answer: 2,
        why: "5 + 7 + 5 = 17."
      },
      {
        q: "“The waves hiss on the shore” uses…",
        options: [
          "a simile",
          "a refrain",
          "a couplet",
          "onomatopoeia"
        ],
        answer: 3,
        why: "Hiss imitates a sound."
      },
      {
        q: "What is a couplet?",
        options: [
          "Two rhyming lines together",
          "A poem with four stanzas",
          "A line repeated like a chorus",
          "A comparison using like"
        ],
        answer: 0,
        why: "A couplet is a pair of lines, usually rhyming."
      },
      {
        q: "Words like “crash, howl, black” mostly create a mood that is…",
        options: [
          "peaceful",
          "frightening",
          "joyful",
          "sleepy"
        ],
        answer: 1,
        why: "Harsh sounds and dark colours suggest danger."
      },
      {
        q: "“The lagoon is a mirror” is a…",
        options: [
          "simile",
          "haiku",
          "metaphor",
          "rhyme"
        ],
        answer: 2,
        why: "It says the lagoon IS a mirror without like or as."
      },
      {
        q: "What is the speaker of a poem?",
        options: [
          "The person reading it aloud in class",
          "The first word of the poem",
          "The title of the poem",
          "The voice that speaks in the poem"
        ],
        answer: 3,
        why: "The speaker is the voice in the poem, which may not be the poet."
      }
    ],
    written: {
      prompt: "Write a poem of two four-line stanzas about the sea or a lagoon. Use an ABAB or AABB rhyme scheme, one example of alliteration and one example of personification. Then write two sentences explaining the mood you wanted to create.",
      outline: "Two stanzas of four lines with a consistent rhyme scheme (ABAB or AABB). One clear alliteration and one clear personification. Vivid imagery suited to the sea. The explanation names the mood (e.g. peaceful, wild) and links it to specific word choices."
    },
    cards: [
      [
        "What is rhythm in poetry?",
        "The beat made by stressed and unstressed syllables."
      ],
      [
        "Rhyme scheme AABB means…?",
        "Lines 1 and 2 rhyme, lines 3 and 4 rhyme."
      ],
      [
        "What is the speaker of a poem?",
        "The voice that is talking in the poem."
      ],
      [
        "Haiku pattern?",
        "5, 7, 5 syllables."
      ],
      [
        "Assonance?",
        "Repeated vowel sounds: the low, slow boat."
      ],
      [
        "Refrain?",
        "A line repeated through a poem, like a chorus."
      ]
    ],
    practice: [
      {
        prompt: "Write a haiku about the sea or a cyclone. Then label the number of syllables in each line.",
        outline: "Three lines with exactly 5, 7, 5 syllables (3 marks, 1 per line); clear nature image on the topic (1); labels correct (1). 5 marks."
      },
      {
        prompt: "Read the poem “The rain comes walking up the hill” in the lesson notes. Write two PEE paragraphs explaining how the poet makes the rain seem gentle and how the sounds of the poem add to the mood.",
        outline: "Paragraph 1 (4): personification 'comes walking' / 'soft grey feet'; explains gentle, quiet arrival. Paragraph 2 (4): regular ABAB rhyme and steady rhythm, soft sounds like 'hushed', 'still'; explains calm, peaceful mood, rain returning at the end. Quality (2): short quotations, effects explained rather than devices listed. 10 marks."
      }
    ]
  },
  {
    id: "speaking-listening",
    grade: 7,
    title: "Speaking and listening: giving a short talk",
    summary: "Planning and giving a clear two- to three-minute talk, and listening actively to others.",
    sections: [
      {
        title: "Planning and delivering a talk",
        body: "**Plan your talk in three parts:**\n1. **Introduction:** hook the audience (a question, a surprising fact, a short story) and say what you will talk about.\n2. **Main points:** two or three, each with an example.\n3. **Conclusion:** sum up and end with a memorable line.\n\n**Use cue cards**, not a full script: write only key words in large letters. On a tablet, use a large font and one card per screen.\n\n**Delivery – the 4 Ps:**\n\n| P | Tip |\n|---|---|\n| **Pace** | Speak more slowly than in conversation; pause after key points. |\n| **Pitch** | Vary your voice so it does not sound flat. |\n| **Projection** | Speak loudly enough for the back of the room. |\n| **Posture** | Stand straight, feet still, look at your audience. |\n\n**Practise aloud** at least three times and time yourself: two to three minutes is about 250–350 words."
      },
      {
        title: "Listening and responding",
        body: "Good **listening** is active, not passive.\n\n**Active listening:**\n- Look at the speaker and do not interrupt.\n- Note key words (not every word).\n- Think of a question while you listen.\n\n**Asking good questions:** open questions get fuller answers.\n- Closed: *Did you like the trip?* (yes / no)\n- Open: *What surprised you most on the trip?*\n\n**Giving feedback:** be kind and specific. Use **two stars and a wish**: two things that went well and one thing to improve.\n*“Your opening question grabbed me, and your example about the Metro Express was clear. Next time, slow down a little at the end.”*\n\n**In a discussion:** take turns, build on others' ideas (*“I agree with Kavi, and I would add…”*) and disagree politely (*“I see your point, but…”*).\n\nThese skills matter beyond school: in interviews, meetings and family decisions."
      },
      {
        title: "Persuading and using rhetorical devices",
        body: "Many talks aim to **persuade** the audience. Use **AFOREST** to add power:\n\n| Letter | Device | Example |\n|---|---|---|\n| **A** | Alliteration | *clean, clear, calm lagoons* |\n| **F** | Facts | *Mauritius has many protected marine areas.* (use only facts you are sure of) |\n| **O** | Opinion | *I believe every child should learn to swim.* |\n| **R** | Rhetorical question | *Who would not want cleaner beaches?* |\n| **E** | Emotive language | *heartbreaking, precious, shocking* |\n| **S** | Statistics | *Three out of four students in our class walk to school.* (from your own survey) |\n| **T** | Triple (rule of three) | *safer, healthier and happier* |\n\n**Signposting** helps listeners follow: *First of all… My second point is… Finally… To sum up…*\n\n**Body language**: stand still, feet apart; look at different parts of the audience; use open hand gestures; smile at the start and end."
      },
      {
        title: "Worked examples",
        body: "**Talk title:** *\"Why our school should have a reading club.\"*\n\n**Opening hook (rhetorical question + fact):**\n*\"When did you last read a book just for fun? In our class survey, only eight of thirty students said 'this week'.\"*\n\n**Three main points with examples:**\n1. *Reading builds vocabulary — students who read more write better stories.*\n2. *A club makes reading social — we could share books and act out scenes.*\n3. *It is cheap — we could swap our own books and borrow from the library.*\n\n**Closing (rule of three + call to action):**\n*\"A reading club would make us smarter, kinder and more creative. Sign up at the library on Monday!\"*\n\n**Cue card 1:** *Hook — \"last read for fun?\" — 8/30 survey*\n**Cue card 2:** *Vocab → better writing / Social → share, act / Cheap → swap, library*\n**Cue card 3:** *smarter, kinder, creative — sign up Monday*\n\n**Timing check:** about 130 words per minute → a 2-minute talk is roughly 250–300 words."
      },
      {
        title: "Common mistakes",
        body: "1. **Reading from a full script.** Use key words on cue cards and look up.\n2. **Speaking too fast.** Nerves speed you up; pause after each main point.\n3. **No clear structure.** Signpost: *first, next, finally*.\n4. **Weak ending.** Do not just stop with *\"That's it.\"* End with a strong line.\n5. **Fidgeting.** Hold your cue cards still; keep your hands away from your face.\n6. **Not listening to others.** In a discussion, respond to what the last speaker said before adding your idea."
      }
    ],
    facts: [
      {
        name: "Structure of a talk",
        note: "Introduction with a hook, two or three main points with examples, conclusion with a memorable ending."
      },
      {
        name: "Cue cards",
        note: "Small cards with key words only, used as reminders instead of reading a script."
      },
      {
        name: "The 4 Ps",
        note: "Pace, pitch, projection and posture."
      },
      {
        name: "Open question",
        note: "A question that cannot be answered with yes or no, so it invites a fuller answer."
      },
      {
        name: "AFOREST",
        note: "Persuasive devices: Alliteration, Facts, Opinion, Rhetorical question, Emotive language, Statistics, Triple."
      },
      {
        name: "Signposting",
        note: "Words that show the structure of a talk: first, next, finally, to sum up."
      },
      {
        name: "Rhetorical question",
        note: "A question asked for effect, not to get an answer."
      }
    ],
    quiz: [
      {
        q: "What should a cue card contain?",
        options: [
          "Key words only",
          "The whole talk word for word",
          "Nothing",
          "Only the title"
        ],
        answer: 0,
        why: "Key words remind you without tempting you to read aloud."
      },
      {
        q: "Which is an open question?",
        options: [
          "Did you enjoy it?",
          "Was it hot?",
          "What did you learn from the visit?",
          "Is it far?"
        ],
        answer: 2,
        why: "It cannot be answered with yes or no."
      },
      {
        q: "In the 4 Ps, what does projection mean?",
        options: [
          "Speed of speech",
          "Showing slides",
          "Standing straight",
          "Speaking loudly enough to be heard"
        ],
        answer: 3,
        why: "Projection is making your voice carry to the audience."
      },
      {
        q: "Roughly how many words make a two- to three-minute talk?",
        options: [
          "50",
          "250–350",
          "1 000",
          "2 000"
        ],
        answer: 1,
        why: "Most people speak about 120–150 words a minute."
      },
      {
        q: "“Who would not want a cleaner beach?” is a…",
        options: [
          "rhetorical question",
          "open question",
          "fact",
          "statistic"
        ],
        answer: 0,
        why: "It is asked for effect, not to get a real answer."
      },
      {
        q: "Which is an example of the rule of three?",
        options: [
          "very, very good",
          "safer, healthier and happier",
          "I think so",
          "one big idea"
        ],
        answer: 1,
        why: "Three linked words or phrases make a memorable pattern."
      },
      {
        q: "What is signposting in a talk?",
        options: [
          "Pointing at the audience",
          "Writing on the board",
          "Words that show the structure, like “firstly” and “finally”",
          "Using road signs"
        ],
        answer: 2,
        why: "Signposts help listeners follow the talk."
      },
      {
        q: "Which is emotive language?",
        options: [
          "Tuesday",
          "rectangle",
          "kilometre",
          "heartbreaking"
        ],
        answer: 3,
        why: "It is chosen to stir feelings."
      },
      {
        q: "What is the best way to end a persuasive talk?",
        options: [
          "A strong summary and a call to action",
          "“That's all, I think.”",
          "A brand-new point",
          "Silence"
        ],
        answer: 0,
        why: "It leaves the audience with a clear message."
      },
      {
        q: "When joining a group discussion, you should first…",
        options: [
          "change the subject",
          "respond to what the last speaker said",
          "speak louder than everyone",
          "repeat your own point"
        ],
        answer: 1,
        why: "Good listeners build on others' ideas."
      }
    ],
    written: {
      prompt: "Plan a two-minute talk titled “A place in Mauritius everyone should visit”. Write (a) your opening hook, (b) three main points with one example each, (c) your closing sentence, and (d) the key words you would put on three cue cards.",
      outline: "(a) An engaging hook: question, fact or short anecdote. (b) Three distinct points about one named place, each with a concrete example. (c) A closing sentence that sums up and is memorable. (d) Cue cards with key words only, not full sentences. Logical order; suitable for listeners."
    },
    cards: [
      [
        "The 4 Ps of delivery?",
        "Pace, pitch, projection, posture."
      ],
      [
        "Two stars and a wish?",
        "Two strengths and one thing to improve."
      ],
      [
        "A polite way to disagree?",
        "“I see your point, but…”"
      ],
      [
        "AFOREST?",
        "Alliteration, Facts, Opinion, Rhetorical question, Emotive language, Statistics, Triple."
      ],
      [
        "Words per minute when speaking?",
        "About 120–150."
      ],
      [
        "Three signposting phrases?",
        "First of all, my next point, to sum up."
      ]
    ],
    practice: [
      {
        prompt: "Write a 50-word opening for a talk called “Why everyone should learn to swim”. Use a rhetorical question and the rule of three.",
        outline: "Rhetorical question (2); rule of three correctly used (2); clear statement of the talk's purpose (1); about 50 words (1). 6 marks."
      },
      {
        prompt: "Write the full script (250–300 words) of a two-minute persuasive talk called “Our island must stop throwing plastic on the beach”. Use at least four AFOREST devices (label them), clear signposting and a call to action at the end. Use only facts you are sure of, or results of your own class survey.",
        outline: "Structure (4): hook, three points, conclusion, signposting. Persuasion (4): at least four labelled AFOREST devices used effectively. Ending (2): call to action. Audience awareness and length (2): suitable tone, 250–300 words. Accuracy (2). 14 marks."
      }
    ]
  },
  {
    id: "revision-g7-english",
    grade: 7,
    title: "Year revision: grammar and writing",
    summary: "A review of the Grade 7 grammar, punctuation, reading and writing skills, with a checklist for exam answers.",
    sections: [
      {
        title: "Grammar and punctuation checklist",
        body: "**Tenses:** keep them consistent. *She walked in and **saw** (not sees) the cake.* Irregular verbs: go → went → gone; write → wrote → written.\n\n**Sentences:** join clauses with FANBOYS or subordinating conjunctions; avoid comma splices.\n- ✗ *We were late, we ran.* ✓ *We were late, so we ran.*\n\n**Relative clauses:** *My aunt, **who is a nurse**, works at night.* (commas round extra information)\n\n**Apostrophes:**\n- Missing letters: *it's = it is*, *don't = do not*\n- Ownership: *Ravi's bag* (one owner), *the girls' room* (more than one)\n- *its* (belonging) has **no** apostrophe: *The dog wagged its tail.*\n\n**Speech:** *“Can you help?” asked Mila.* / *“Yes,” said Jean, “after lunch.”*\n\n**Commonly confused words:**\n| their / there / they're | your / you're | to / too / two |\n|---|---|---|\n| their bags; over there; they're late | your book; you're kind | go to; too hot; two cats |"
      },
      {
        title: "Writing and reading checklist",
        body: "**Before writing (5 minutes):** underline the task's key words: **purpose** (describe, narrate, persuade, inform), **audience** (friend, readers of a magazine) and **form** (story, letter, email, talk).\n\n| Form | Remember |\n|---|---|\n| Description | five senses, imagery, show don't tell, no plot |\n| Story | story mountain, hook, purposeful dialogue, real ending |\n| Informal letter / email | layout, friendly tone, answer every bullet |\n| Talk | hook, 2–3 points, memorable close |\n\n**While writing:** paragraphs with topic sentences (TiPToP), varied sentence lengths, precise words.\n\n**After writing (5 minutes):** check spelling, full stops and capital letters, speech marks, tense consistency.\n\n**Reading questions:**\n- Skim the passage, then scan for each answer.\n- For *how* and *why* questions, use **PEE** with short quotations.\n- Count the marks: 2 marks usually means 2 points.\n- Use your own words when asked."
      },
      {
        title: "Commonly confused words",
        body: "| Words | Meaning | Example |\n|---|---|---|\n| **there / their / they're** | place / belonging / they are | *They're leaving their bags over there.* |\n| **to / too / two** | direction / also or excess / 2 | *Two boys went to the shop too.* |\n| **your / you're** | belonging / you are | *You're forgetting your hat.* |\n| **its / it's** | belonging / it is | *It's wagging its tail.* |\n| **where / were / we're** | place / past of are / we are | *We're going where we were last year.* |\n| **affect / effect** | verb / noun | *Rain affects crops; the effect was serious.* |\n| **lose / loose** | misplace / not tight | *Don't lose that loose button.* |\n| **accept / except** | receive / not including | *I accept all except the last one.* |\n\n**Year 7 skills map**\n- **Grammar**: tenses, clauses and conjunctions, sentence types.\n- **Punctuation**: full stops, commas, apostrophes, speech marks.\n- **Reading**: skimming, scanning, inference, PEE, poetry and stories.\n- **Writing**: paragraphs, description, narrative, informal letters, talks."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Correcting the paragraph in the written task, step by step.**\n1. *last saturday* → **Last Saturday** (capital at the start; days have capitals).\n2. *me and priya goes* → **Priya and I went** (subject pronoun *I*; name capital; past tense; plural verb).\n3. *market, it was* → **market. It was** (comma splice fixed).\n4. *Priyas mum* → **Priya's mum** (apostrophe for possession).\n5. *rupees, we bought* → **rupees, so we bought** or a full stop (comma splice).\n6. *to many* → **too many** (too = excess).\n7. *\"Whats that smell\"* → **\"What's that smell?\"** (apostrophe + question mark).\n8. *Its the bread shop I said.* → **\"It's the bread shop,\" I said.** (apostrophe, speech marks, comma).\n\n**Example 2: Choose the right form.** *The storm had a terrible ___ (affect/effect) on the harvest.*\n- After *a terrible* we need a **noun** → **effect**.\n\n**Example 3: Planning a timed answer.** 40 minutes for a 300-word story:\n5 min plan → 30 min write → 5 min check (tense, punctuation, spelling)."
      },
      {
        title: "Common mistakes",
        body: "1. **\"Me and my friend went…\"** → use **\"My friend and I went…\"** when it is the subject.\n2. **Apostrophes in plurals.** ✗ *mango's for sale* → ✓ *mangoes for sale*.\n3. **Comma splices.** Two sentences need a full stop or a conjunction.\n4. **Not checking work.** Save five minutes to read slowly for errors.\n5. **Missing capitals** for names, places, days and months: *Priya, Curepipe, Monday, June*.\n6. **Ignoring the question's purpose and audience.** Re-read the task before you start writing."
      }
    ],
    facts: [
      {
        name: "Its and it's",
        note: "It's = it is or it has; its = belonging to it (no apostrophe)."
      },
      {
        name: "Purpose, audience, form",
        note: "Check what the task wants you to do, who it is for and what kind of text to write."
      },
      {
        name: "Apostrophe for ownership",
        note: "One owner: Ravi's bag. Plural owners ending in s: the girls' room."
      },
      {
        name: "PEE",
        note: "Point, Evidence, Explain for reading answers."
      },
      {
        name: "There, their, they're",
        note: "Place; belonging to them; they are."
      },
      {
        name: "Affect and effect",
        note: "Affect is usually a verb; effect is usually a noun."
      },
      {
        name: "Capital letters",
        note: "Sentence starts, I, names, places, days, months, titles."
      }
    ],
    quiz: [
      {
        q: "Which is correct?",
        options: [
          "The cat licked it's paw.",
          "The cat licked its paw.",
          "The cat licked its' paw.",
          "The cat licked it is paw."
        ],
        answer: 1,
        why: "Its shows belonging and has no apostrophe."
      },
      {
        q: "Which sentence avoids a comma splice?",
        options: [
          "It rained, we stayed in.",
          "It rained we stayed in.",
          "It rained, so we stayed in.",
          "It rained, and, we stayed in."
        ],
        answer: 2,
        why: "The conjunction so correctly joins the two main clauses."
      },
      {
        q: "“They're bringing ___ books over ___.”",
        options: [
          "their / there",
          "there / their",
          "they're / their",
          "there / they're"
        ],
        answer: 0,
        why: "Their = belonging to them; there = a place."
      },
      {
        q: "A question is worth 3 marks. How many points should your answer usually make?",
        options: [
          "One",
          "Two",
          "Five",
          "Three"
        ],
        answer: 3,
        why: "Marks usually match the number of separate points needed."
      },
      {
        q: "Choose the correct word: “___ going to the beach tomorrow.”",
        options: [
          "Were",
          "Where",
          "We're",
          "Wear"
        ],
        answer: 2,
        why: "We're is short for we are."
      },
      {
        q: "Which sentence is correct?",
        options: [
          "Me and Priya went to Curepipe.",
          "Priya and me went to curepipe.",
          "Priya and I goes to Curepipe.",
          "Priya and I went to Curepipe."
        ],
        answer: 3,
        why: "I is the subject pronoun; the place needs a capital; went is the past."
      },
      {
        q: "“The noise ___ my sleep.” Choose the right word.",
        options: [
          "affected",
          "effected",
          "effect",
          "affecting"
        ],
        answer: 0,
        why: "Affect is the verb meaning to have an influence on."
      },
      {
        q: "Which plural is written correctly?",
        options: [
          "mango's",
          "mangoes",
          "mangos'",
          "mangoe's"
        ],
        answer: 1,
        why: "Plurals do not take an apostrophe."
      },
      {
        q: "Which word needs a capital letter?",
        options: [
          "market",
          "bread",
          "tuesday",
          "yesterday"
        ],
        answer: 2,
        why: "Days of the week take capitals: Tuesday."
      },
      {
        q: "“Don't ___ your ticket.” Choose the right word.",
        options: [
          "loose",
          "loss",
          "lost",
          "lose"
        ],
        answer: 3,
        why: "Lose means to misplace."
      }
    ],
    written: {
      prompt: "Correct the ten errors in this paragraph and rewrite it: “last saturday me and priya goes to the market, it was very crowded. Priyas mum gave us two hundred rupees, we bought to many mangoes. “Whats that smell” asked Priya. Its the bread shop I said.”",
      outline: "Corrected version: “Last Saturday, Priya and I went to the market. It was very crowded. Priya's mum gave us two hundred rupees, and we bought too many mangoes. “What's that smell?” asked Priya. “It's the bread shop,” I said.” The ten errors: (1) Last, (2) Saturday, (3) Priya and I, (4) went, (5) first comma splice fixed, (6) Priya's, (7) second comma splice fixed, (8) too, (9) What's … ? with question mark, (10) It's … in speech marks with a comma. One mark per error corrected."
    },
    cards: [
      [
        "your or you're: “___ late!”",
        "You're (you are)."
      ],
      [
        "Purpose, audience, …?",
        "Form."
      ],
      [
        "Apostrophe for two dogs' bowls?",
        "The dogs' bowls (after the s)."
      ],
      [
        "to, too or two: “It is ___ hot.”",
        "Too."
      ],
      [
        "affect or effect: “The ___ was huge.”",
        "Effect (noun)."
      ],
      [
        "lose or loose: “a ___ tooth”",
        "Loose (not tight)."
      ]
    ],
    practice: [
      {
        prompt: "Choose the right word in each: (a) (Their/There/They're) car is red. (b) I ate (to/too/two) many cakes. (c) (Its/It's) raining again. (d) We (where/were/we're) late yesterday. (e) Everyone came (accept/except) Ravi.",
        outline: "(a) Their (b) too (c) It's (d) were (e) except. 1 mark each, 5 marks."
      },
      {
        prompt: "Write a short informal email (120–150 words) to a friend about your favourite lesson this year. Include: one complex sentence beginning with a subordinate clause, one sentence of direct speech correctly punctuated, one apostrophe for possession, and at least three different tenses. Underline each feature.",
        outline: "Email format and informal tone (2); complex sentence with comma after opening subordinate clause (2); direct speech correctly punctuated (2); possessive apostrophe correct (1); three tenses correct (3); overall accuracy and paragraphs (2). 12 marks."
      }
    ]
  }
];
