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
        body: "| | Simple | Continuous | Perfect |\n|---|---|---|---|\n| Present | I walk | I am walking | I have walked |\n| Past | I walked | I was walking | I had walked |\n| Future | I will walk | I will be walking | I will have walked |\n\n- **Simple**: habits and facts. *The sun rises in the east.*\n- **Continuous**: actions in progress. *She was reading when the phone rang.*\n- **Perfect**: actions completed before another time. *By noon, we had finished.*"
      },
      {
        title: "Irregular verbs and consistency",
        body: "Many common verbs are **irregular** in the past: go → went → gone; see → saw → seen; write → wrote → written; take → took → taken; begin → began → begun.\n\nKeep your **tense consistent**. If a story starts in the past, stay in the past unless there is a reason to change.\n\n✗ *He opened the door and sees a dog.*\n✓ *He opened the door and saw a dog.*"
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
      ]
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
      ]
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
      ]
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
        body: "A **paragraph** is a group of sentences about **one main idea**.\n\nA strong paragraph has three parts:\n1. **Topic sentence**: tells the reader what the paragraph is about.\n2. **Supporting sentences**: details, examples, facts or explanations.\n3. **Closing or linking sentence**: rounds off the idea or leads to the next paragraph.\n\n**Example:**\n> *Mauritius has many different festivals through the year.* (topic) *In January or February, families gather for the Spring Festival, and later Diwali fills streets with oil lamps.* (support) *Christmas, Eid and Cavadee are also celebrated, often with neighbours joining in.* (support) *These celebrations show how many cultures share one small island.* (closing)\n\n**Length:** usually 4 to 8 sentences. One-sentence paragraphs are rare and used for effect."
      },
      {
        title: "When to start a new paragraph: TiPToP",
        body: "Start a new paragraph when there is a change of **Ti**me, **P**lace, **To**pic or **P**erson speaking: **TiPToP**.\n\n- **Time:** *The next morning, …*\n- **Place:** *Down at the harbour, …*\n- **Topic:** a new point in an argument\n- **Person:** each new speaker in dialogue\n\n**Connectives** link paragraphs smoothly:\n\n| Purpose | Connectives |\n|---|---|\n| Adding | furthermore, also, in addition |\n| Contrasting | however, on the other hand |\n| Sequencing | first, then, later, finally |\n| Concluding | in conclusion, overall |\n\nOn a tablet or computer, leave a **blank line** between paragraphs; in handwriting, **indent** the first line by about 2 cm. Be consistent."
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    ]
  }
];
