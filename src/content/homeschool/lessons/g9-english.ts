import type { HsLesson } from "../types";

// Grade 9 english: the full year, one lesson per unit of the year plan, in order.

export const g9English: HsLesson[] = [
  {
    id: "poetry",
    grade: 9,
    title: "Reading poetry: imagery and sound",
    summary: "Simile, metaphor, personification, rhyme, rhythm and how to write about a poem.",
    sections: [
      {
        title: "Imagery",
        body: "- **Simile**: compares using *like* or *as*. *The sea was as smooth as glass.*\n- **Metaphor**: says one thing *is* another. *The classroom was a zoo.*\n- **Personification**: gives human qualities to things. *The wind whispered through the cane fields.*\n- **Hyperbole**: deliberate exaggeration. *I've told you a million times.*\n\nAsk: what picture does it create, and what feeling does it give?"
      },
      {
        title: "Sound and writing about a poem",
        body: "- **Rhyme**: words that end with the same sound.\n- **Rhythm**: the beat of the lines.\n- **Alliteration**: repeated first sounds. *Silver sand and swaying sails.*\n- **Onomatopoeia**: words that sound like their meaning. *buzz, crash, splash*.\n\nTo write about a poem use **PEA**: make a **Point**, give **Evidence** (a short quotation), **Analyse** the effect of particular words.\n\n*The poet makes the storm frightening: “the sky cracked open”. The verb “cracked” suggests violence and sudden danger.*"
      }
    ],
    facts: [
      {
        name: "Simile",
        note: "A comparison using like or as."
      },
      {
        name: "Metaphor",
        note: "Saying one thing is another."
      },
      {
        name: "Personification",
        note: "Giving human qualities to non-human things."
      }
    ],
    quiz: [
      {
        q: "“Her smile was sunshine” is a:",
        options: [
          "simile",
          "metaphor",
          "personification",
          "onomatopoeia"
        ],
        answer: 1,
        why: "It says her smile is sunshine, without like or as."
      },
      {
        q: "“The old house groaned in the wind” is:",
        options: [
          "personification",
          "simile",
          "rhyme",
          "alliteration"
        ],
        answer: 0,
        why: "A house cannot really groan."
      },
      {
        q: "Which is onomatopoeia?",
        options: [
          "beautiful",
          "sizzle",
          "slowly",
          "ocean"
        ],
        answer: 1,
        why: "Sizzle sounds like its meaning."
      },
      {
        q: "“As brave as a lion” is a:",
        options: [
          "metaphor",
          "simile",
          "hyperbole",
          "rhyme"
        ],
        answer: 1,
        why: "Uses as ... as."
      }
    ],
    written: {
      prompt: "Write an eight-line poem about a cyclone or a day at the beach. Use at least one simile, one metaphor and one example of personification. Then write two sentences explaining the effect of one of them.",
      outline: "Eight lines on topic; simile, metaphor and personification correctly used; explanation identifies the device, quotes it, and explains the picture or feeling created."
    },
    cards: [
      [
        "Simile or metaphor: “as quiet as a mouse”",
        "Simile."
      ],
      [
        "What is alliteration?",
        "Repeating the first sound in nearby words."
      ],
      [
        "PEA when writing about poetry",
        "Point, Evidence, Analysis."
      ]
    ]
  },
  {
    id: "novel-study",
    grade: 9,
    title: "Studying a novel: plot, theme and character",
    summary: "How to follow the structure of a novel, track how characters are built and change, find its themes, and write about it.",
    sections: [
      {
        title: "Plot, structure and narrative voice",
        body: "**Plot** is the sequence of events. Most novels follow a shape like this:\n\n1. **Exposition**: we meet the characters and **setting** (time and place).\n2. **Rising action**: a **conflict** appears and grows.\n3. **Climax**: the turning point, the moment of highest tension.\n4. **Falling action**: the results of the climax.\n5. **Resolution**: loose ends are tied up (or deliberately left open).\n\nWriters also play with structure: **flashbacks** jump back in time; **foreshadowing** hints at what is coming; **multiple narrators** show events from different eyes.\n\n**Narrative voice** is who tells the story:\n- **First person** (*I, we*): close to one character's thoughts, but we only know what they know, and they may be **unreliable**.\n- **Third person** (*he, she, they*): **omniscient** narrators know everyone's thoughts; **limited** narrators follow one character.\n\nAs you read, keep a **reading log**: chapter, key events, new characters, and one quotation per chapter that seems important."
      },
      {
        title: "Character and theme",
        body: "**Characterisation** is how a writer builds a character.\n\n- **Direct**: the narrator tells us. *Ravi was greedy.*\n- **Indirect**: we work it out from what a character **says, does, thinks**, how others **react** to them, and how they are **described**. *Ravi slipped the last samoussa into his pocket before anyone noticed.*\n\nThe **protagonist** is the main character; the **antagonist** opposes them. A **round** character is complex and changes; a **flat** character has one main trait. Ask: *How and why does this character change from beginning to end?*\n\nA **theme** is a big idea the novel explores, such as **friendship, injustice, growing up, identity, family, power** or **belonging**. A theme is not just a topic: ‘family’ is a topic; ‘families can both protect and trap us’ is a theme.\n\nWriters often carry themes through **symbols** (an object standing for an idea, such as a locked gate for exclusion) and **motifs** (images or ideas that keep returning).\n\n**Writing about a novel:** use **PEEL** paragraphs with short, embedded quotations, and always explain the writer's choices: *The writer shows…; the word… suggests…; this makes the reader feel…*"
      }
    ],
    facts: [
      {
        name: "Plot structure",
        note: "Exposition, rising action, climax, falling action, resolution."
      },
      {
        name: "Narrative voice",
        note: "First person (I) or third person (he, she, they); third person may be omniscient or limited."
      },
      {
        name: "Indirect characterisation",
        note: "Revealing character through speech, actions, thoughts, others' reactions and description."
      },
      {
        name: "Theme",
        note: "A big idea or message explored by the text, not just its topic."
      },
      {
        name: "Symbol",
        note: "An object, colour or place that stands for an idea."
      }
    ],
    quiz: [
      {
        q: "The turning point of highest tension in a novel is the…",
        options: [
          "exposition",
          "resolution",
          "climax",
          "setting"
        ],
        answer: 2,
        why: "The climax is the peak of the conflict."
      },
      {
        q: "“I never told anyone what I saw that night.” What narrative voice is this?",
        options: [
          "First person",
          "Third person omniscient",
          "Third person limited",
          "Second person"
        ],
        answer: 0,
        why: "The narrator uses ‘I’."
      },
      {
        q: "Which sentence shows character indirectly?",
        options: [
          "Mila was very kind.",
          "Jean was a liar.",
          "Zoé was brave.",
          "Kavi gave his last coin to the old man at the bus stop."
        ],
        answer: 3,
        why: "We infer kindness from his action, without being told."
      },
      {
        q: "Which of these is a theme rather than a topic?",
        options: [
          "School",
          "Loyalty can come at a heavy price",
          "A village",
          "The sea"
        ],
        answer: 1,
        why: "A theme is an idea or message about a topic."
      }
    ],
    written: {
      prompt: "Choose a novel you have read this year. How does the writer present the change in one main character from the beginning to the end of the novel? Write about 400 words, using at least three short quotations.",
      outline: "Introduction naming the novel, writer and character, with a clear argument about how they change. Paragraphs following the novel's structure (beginning, turning point, end). Each uses PEEL: point, short embedded quotation, explanation of particular words or methods (speech, action, others' reactions, narrative voice, symbols), link to the question. Comment on why the writer shows this change (theme). Conclusion. Accurate quotations, clear paragraphs, formal tone."
    },
    cards: [
      [
        "Five stages of plot",
        "Exposition, rising action, climax, falling action, resolution."
      ],
      [
        "Round vs flat character",
        "Round: complex, changes. Flat: one main trait."
      ],
      [
        "Topic vs theme",
        "Topic: the subject. Theme: the idea about it."
      ]
    ]
  },
  {
    id: "complex-grammar-g9",
    grade: 9,
    title: "Grammar for effect: clauses and sentence variety",
    summary: "Main and subordinate clauses, the four sentence types, relative clauses, and how varying sentences creates effects.",
    sections: [
      {
        title: "Clauses and sentence types",
        body: "A **clause** is a group of words with a **subject** and a **verb**.\n\n- A **main clause** makes sense on its own: *The rain stopped.*\n- A **subordinate clause** depends on a main clause, often starting with a **subordinating conjunction**: *because, although, when, if, while, since, until, unless*.\n\n**Four sentence types:**\n\n| Type | Structure | Example |\n|---|---|---|\n| Simple | one main clause | *The bus was late.* |\n| Compound | two main clauses + **and, but, or, so** | *The bus was late, so we walked.* |\n| Complex | main + subordinate clause | *Although the bus was late, we arrived on time.* |\n| Compound-complex | two main + at least one subordinate | *When the rain began, the market emptied and the traders packed up.* |\n\n**Comma rule:** when a subordinate clause comes **first**, put a comma after it. *If it rains, we will stay in.* No comma is needed when it comes second: *We will stay in if it rains.*\n\n**Relative clauses** add information using **who, which, that, whose, where**.\n- **Defining** (essential, no commas): *The girl who won the race is my cousin.*\n- **Non-defining** (extra, with commas): *Leena, who lives in Mahébourg, won the race.*"
      },
      {
        title: "Varying sentences for effect",
        body: "Good writers choose sentence shapes on purpose.\n\n- **Short simple sentences** create **tension, shock or emphasis**. *Then the door opened.*\n- **Long complex sentences** build **detail, description or a flowing mood**. *As the sun sank behind Le Morne, the lagoon turned from turquoise to gold and the fishermen, tired but content, pulled their boats onto the sand.*\n- **Minor sentences** (no main verb) add drama or voice. *Silence. Nothing at all.*\n- **Rhetorical questions** make readers think. *How long can we ignore this?*\n- **Fronted adverbials** vary openings. *Slowly, carefully, she lifted the lid.*\n- **Lists of three** give rhythm. *It was hot, crowded and loud.*\n\n**Before and after:**\n\n*Weak:* I walked home. It was dark. I heard a noise. I was scared. I ran.\n\n*Stronger:* As I walked home through the dark lanes of the village, I heard it: a scrape behind me. I froze. Then I ran.\n\nThe second version mixes a long complex sentence (setting), a colon (building suspense), and two very short sentences (shock and speed).\n\n**When analysing**, name the structure and explain its **effect** on the reader."
      }
    ],
    facts: [
      {
        name: "Main clause",
        note: "A clause that makes sense on its own."
      },
      {
        name: "Subordinate clause",
        note: "A clause that depends on a main clause; often begins with because, although, when, if."
      },
      {
        name: "Complex sentence",
        note: "A main clause plus at least one subordinate clause."
      },
      {
        name: "Non-defining relative clause",
        note: "Adds extra information and is separated by commas."
      },
      {
        name: "Short sentences",
        note: "Create tension, shock or emphasis."
      }
    ],
    quiz: [
      {
        q: "Which is a complex sentence?",
        options: [
          "The dog barked and the cat ran.",
          "Because the road was flooded, school closed early.",
          "The sky was grey.",
          "Run!"
        ],
        answer: 1,
        why: "It has a subordinate clause (Because…) and a main clause."
      },
      {
        q: "Which word is a subordinating conjunction?",
        options: [
          "and",
          "but",
          "so",
          "although"
        ],
        answer: 3,
        why: "‘Although’ begins a subordinate clause."
      },
      {
        q: "Which sentence is punctuated correctly?",
        options: [
          "My brother, who is a nurse, works in Curepipe.",
          "My brother who is a nurse, works in Curepipe.",
          "My brother, who is a nurse works in Curepipe.",
          "My brother who, is a nurse works in Curepipe."
        ],
        answer: 0,
        why: "A non-defining relative clause needs a comma on both sides."
      },
      {
        q: "A writer follows three long sentences with “Then nothing.” What is the main effect?",
        options: [
          "It explains the setting in detail",
          "It slows the story down",
          "It creates sudden tension and emphasis",
          "It introduces a new character"
        ],
        answer: 2,
        why: "A short minor sentence after long ones jolts the reader."
      }
    ],
    written: {
      prompt: "Rewrite this paragraph to make it more effective, using at least one complex sentence, one compound sentence, one short sentence for effect and one relative clause: “The market was busy. There were many people. There was a smell of spices. A man was selling pineapples. He was shouting. I lost my mother. I was worried.” Then explain in two or three sentences the effect of two of your choices.",
      outline: "Rewritten paragraph keeps the meaning; includes a correctly punctuated complex sentence (e.g. ‘As I pushed through the crowd, …’), a compound sentence with and/but/so, a short sentence for impact (e.g. ‘She was gone.’), and a relative clause (e.g. ‘a man, who was shouting prices, …’). Commas correct after fronted clauses. Explanation names two structures and their effects (detail, tension, emphasis, pace)."
    },
    cards: [
      [
        "Comma rule for a subordinate clause first",
        "Put a comma after it: “If it rains, we stay in.”"
      ],
      [
        "Defining vs non-defining relative clause",
        "Defining: essential, no commas. Non-defining: extra, with commas."
      ],
      [
        "Effect of a short sentence",
        "Tension, shock or emphasis."
      ]
    ]
  },
  {
    id: "narrative-g9",
    grade: 9,
    title: "Writing narratives with tension",
    summary: "Planning a gripping story and using structure, pace, detail and dialogue to build tension.",
    sections: [
      {
        title: "Planning and structure",
        body: "A strong story has a **simple plot** you can tell well in the time you have. Plan in **five parts**:\n\n1. **Hook**: start in the middle of action, with dialogue, or with a strange detail. *The text arrived at 2:14 a.m.: “Don't open the door.”*\n2. **Build-up**: introduce the character, setting and problem.\n3. **Rising tension**: obstacles; things get worse.\n4. **Climax**: the most intense moment.\n5. **Resolution**: a satisfying ending, a **twist**, or a **cliffhanger**.\n\n**Keep it focused:** one main character, one setting, a short time span (an hour, a night) is often better than a whole life.\n\n**Foreshadowing** plants clues early: a radio warning about a cyclone in paragraph one makes readers uneasy when the wind rises later.\n\n**Circular structure:** end with an echo of the opening (the same object, place or line) to make the story feel complete.\n\nBefore writing, decide: **Who** is the main character? **What** do they want? **What** stands in their way? **How** does it end?"
      },
      {
        title: "Techniques for tension",
        body: "- **Show, don't tell.** Instead of *She was frightened*, write *Her hands shook so much the torch beam jumped across the cane leaves.*\n- **Control the pace.** Slow down at the climax: describe a few seconds in detail, moment by moment. Speed up the less important parts.\n- **Vary sentences.** Long sentences for description; very short ones at the peak. *The footsteps stopped. Silence.*\n- **Use the senses**, especially **sound**, in tense moments: a creak, a drip, distant thunder.\n- **Withhold information.** Let the reader hear the noise before they see what made it.\n- **Pathetic fallacy**: weather that mirrors mood (rising wind as danger grows).\n- **Ticking clock**: a time limit raises the stakes. *The last boat leaves in ten minutes.*\n\n**Dialogue rules:**\n- New speaker, **new line**.\n- Punctuation goes **inside** the speech marks. *“Stay here,” whispered Jean. “I'll check.”*\n- Use dialogue to reveal character and move the plot, not for small talk.\n\n**Edit for impact:** cut weak words (*very, really, suddenly*), choose precise verbs (*crept, lunged, gasped*)."
      }
    ],
    facts: [
      {
        name: "Show, don't tell",
        note: "Reveal feelings through actions, body language and detail instead of naming them."
      },
      {
        name: "Foreshadowing",
        note: "Early hints of what will happen later."
      },
      {
        name: "Pace",
        note: "Slow down at key moments with detail; speed up less important parts."
      },
      {
        name: "Pathetic fallacy",
        note: "Weather or setting that reflects the mood."
      },
      {
        name: "Dialogue layout",
        note: "New speaker, new line; punctuation inside the speech marks."
      }
    ],
    quiz: [
      {
        q: "Which sentence shows rather than tells?",
        options: [
          "He was nervous.",
          "She felt sad.",
          "They were happy.",
          "His knee jiggled and he kept checking the clock."
        ],
        answer: 3,
        why: "We infer his nerves from his actions."
      },
      {
        q: "A hint early in a story about what will happen later is called…",
        options: [
          "foreshadowing",
          "a flashback",
          "a resolution",
          "dialogue"
        ],
        answer: 0,
        why: "Foreshadowing prepares the reader for later events."
      },
      {
        q: "At the climax, a good writer often…",
        options: [
          "skips ahead quickly",
          "slows the pace with moment-by-moment detail",
          "introduces many new characters",
          "starts a new story"
        ],
        answer: 1,
        why: "Slowing down stretches the tension."
      },
      {
        q: "Which line of dialogue is punctuated correctly?",
        options: [
          "“Wait here” she said.",
          "“Wait here”, she said.",
          "“Wait here,” she said.",
          "“Wait here, she said.”"
        ],
        answer: 2,
        why: "The comma goes inside the speech marks, and the marks close before ‘she said’."
      }
    ],
    written: {
      prompt: "Write a story (400–500 words) called “The Lights Went Out”. Build tension and include a short section of dialogue.",
      outline: "Clear five-part structure with an engaging hook and a satisfying ending (resolution, twist or cliffhanger). Focused plot, one main setting. Tension built through pace (slow, detailed climax), varied sentence lengths, sensory detail especially sound, withheld information, show-not-tell. Dialogue correctly punctuated and laid out. Precise vocabulary; accurate spelling and paragraphing; length within range."
    },
    cards: [
      [
        "Five parts of a story plan",
        "Hook, build-up, rising tension, climax, resolution."
      ],
      [
        "How to build tension with sentences",
        "Mix long descriptive ones with very short ones at the peak."
      ],
      [
        "What is a ticking clock?",
        "A time limit that raises the stakes."
      ]
    ]
  },
  {
    id: "argument-g9",
    grade: 9,
    title: "Discursive and argumentative essays",
    summary: "The difference between arguing one side and discussing both, and how to structure, support and connect a persuasive essay.",
    sections: [
      {
        title: "Two kinds of essay",
        body: "- An **argumentative essay** takes **one side** and argues it strongly, answering the other side to knock it down.\n- A **discursive essay** explores **both sides** fairly, then gives a **balanced conclusion** (which may lean one way).\n\nRead the task carefully: *‘Do you agree?’* invites argument; *‘Discuss’* invites both sides.\n\n**Structure:**\n\n1. **Introduction**: hook, background, and a clear **thesis** (your position or the issue).\n2. **Body paragraphs** (3–4): one main point each, in **PEEL** form: **P**oint, **E**vidence (fact, example, statistic, expert view), **E**xplain, **L**ink to the question.\n3. **Counter-argument and rebuttal**: state the opposing view fairly, then show why it is weaker. *Some argue that… However, this ignores…*\n4. **Conclusion**: sum up and give your final judgement; do not add new points.\n\n**Discursive plan:** introduction → arguments for → arguments against → conclusion. Or alternate: for, against, for, against."
      },
      {
        title: "Language and evidence",
        body: "**Connectives** guide the reader through your reasoning:\n\n| Purpose | Connectives |\n|---|---|\n| Adding | furthermore, moreover, in addition |\n| Contrasting | however, on the other hand, nevertheless |\n| Cause and effect | therefore, as a result, consequently |\n| Examples | for instance, such as |\n| Concluding | overall, in conclusion, on balance |\n\n**Tone:** formal and reasoned. Avoid slang, contractions (*don't* → *do not*) and personal attacks. Use the **third person** for authority (*Many students find…*), and *I believe* only for your final view.\n\n**Types of evidence:** facts and figures, examples from daily life in Mauritius, expert opinion, comparisons with other countries.\n\n**Example paragraph:**\n\n*Firstly, a four-day school week would harm learning. Pupils in Mauritius already cover a heavy syllabus before their School Certificate. Removing a fifth of teaching time would mean either rushing topics or dropping them entirely. Therefore, a shorter week would put exam results at risk.*\n\nNotice: clear topic sentence, evidence, explanation, link. **Hedging words** (*may, often, most*) make claims more accurate and harder to attack."
      }
    ],
    facts: [
      {
        name: "Argumentative essay",
        note: "Argues one side and rebuts the opposing view."
      },
      {
        name: "Discursive essay",
        note: "Discusses both sides fairly, ending with a balanced conclusion."
      },
      {
        name: "Thesis",
        note: "The main position or issue stated in the introduction."
      },
      {
        name: "Rebuttal",
        note: "Answering an opposing argument to show why it is weaker."
      },
      {
        name: "PEEL",
        note: "Point, Evidence, Explain, Link."
      }
    ],
    quiz: [
      {
        q: "A discursive essay…",
        options: [
          "argues only one side",
          "is always a story",
          "explores both sides before a balanced conclusion",
          "has no conclusion"
        ],
        answer: 2,
        why: "Discursive writing weighs up both sides."
      },
      {
        q: "A rebuttal is…",
        options: [
          "answering an opposing view to show its weakness",
          "a list of facts",
          "the title of the essay",
          "a story about yourself"
        ],
        answer: 0,
        why: "You state the other view, then counter it."
      },
      {
        q: "Which connective shows contrast?",
        options: [
          "Furthermore",
          "Therefore",
          "For instance",
          "Nevertheless"
        ],
        answer: 3,
        why: "Nevertheless introduces a contrasting point."
      },
      {
        q: "Which sentence is most suitable in a formal essay?",
        options: [
          "Phones are, like, totally bad.",
          "There is strong evidence that phones can distract pupils in lessons.",
          "Anyone who likes phones is silly.",
          "Phones? Rubbish!"
        ],
        answer: 1,
        why: "It is formal, reasoned and hedged."
      }
    ],
    written: {
      prompt: "“Mobile phones should be banned in secondary schools.” Write a discursive essay (about 400 words) discussing both sides of this statement and ending with your own balanced conclusion.",
      outline: "Introduction with context and the issue. Arguments for a ban (distraction, cyberbullying, cheating, less face-to-face talk) and against (safety and contact with parents, learning tools such as dictionaries and calculators, preparing for responsible use, rules rather than bans), each in PEEL paragraphs with evidence or examples. Fair tone, formal register, range of connectives. Conclusion weighs both sides and states a clear judgement without new points. Accurate spelling and punctuation."
    },
    cards: [
      [
        "‘Discuss’ in a question means…",
        "Write a discursive essay: both sides."
      ],
      [
        "Three contrast connectives",
        "However, on the other hand, nevertheless."
      ],
      [
        "What should a conclusion NOT do?",
        "Introduce new points."
      ]
    ]
  },
  {
    id: "comprehension-g9",
    grade: 9,
    title: "Comprehension: explaining meaning in your own words",
    summary: "Retrieving, inferring and explaining meaning and effect in a passage, and answering accurately in your own words.",
    sections: [
      {
        title: "Types of question",
        body: "**Retrieval:** find information stated in the text. *Where did the boat land?* Keep answers short and precise.\n\n**Own words:** explain a phrase without copying its key words. Replace each key word with a **synonym** or explain the idea.\n- Text: *The village was deserted.* → **No one was there; everyone had left.**\n- Text: *He was reluctant to leave.* → **He did not want to go.**\n\n**Inference:** work out what is **suggested** but not stated, using clues. *She slammed her bag down and did not reply.* → **She was angry or upset.** Always give the clue that led to your answer.\n\n**Vocabulary:** give a word or phrase with the same meaning **in context**. ‘Sharp’ can mean pointed, clever, sudden or harshly spoken; the sentence decides which.\n\n**Language effect:** explain **how** a word or phrase makes the reader think or feel. Name what the word suggests, then its effect.\n\n**Use the marks:** a 2-mark question usually needs **two** points; a 3-mark question needs **three**."
      },
      {
        title: "Writing strong answers",
        body: "**Read the passage twice**: once for the gist, once slowly with the questions in mind. Note the **line numbers** each question refers to and look only there.\n\n**Example passage:** *The bus wheezed up the hill towards Curepipe, its windows streaming with rain. Inside, Mila pressed her forehead to the glass. Every stop brought her closer to the new school, and every stop she wished the driver would turn back.*\n\n**Q: What does ‘wheezed’ suggest about the bus?** (2)\n*Answer:* It suggests the bus is **old and struggling**, like a person breathing with difficulty (1), which makes the climb seem slow and tiring (1).\n\n**Q: How does Mila feel about the new school? Explain in your own words.** (2)\n*Answer:* She is **anxious and does not want to go** (1); she hopes the journey will be cancelled (1).\n\n**Common mistakes:**\n- Copying whole sentences instead of selecting.\n- Repeating the word you were asked to explain.\n- Saying an image is ‘effective’ without saying **why**.\n- Answering from general knowledge instead of the passage.\n\n**Useful phrases:** *This suggests…; This implies…; The word… creates an image of…; This makes the reader feel…*"
      }
    ],
    facts: [
      {
        name: "Retrieval",
        note: "Finding information that is stated directly in the text."
      },
      {
        name: "Inference",
        note: "Working out what is suggested, using clues in the text."
      },
      {
        name: "Own words",
        note: "Explain the meaning using synonyms, not the key words of the text."
      },
      {
        name: "Marks guide",
        note: "Usually one clear point per mark."
      }
    ],
    quiz: [
      {
        q: "Working out what is suggested but not directly stated is called…",
        options: [
          "retrieval",
          "inference",
          "summary",
          "proofreading"
        ],
        answer: 1,
        why: "Inference reads between the lines."
      },
      {
        q: "“The village was deserted.” Which is the best own-words explanation?",
        options: [
          "Everyone had left; nobody was there.",
          "The village was deserted and empty.",
          "It was a desert village.",
          "The village was dry."
        ],
        answer: 0,
        why: "It explains the meaning without repeating ‘deserted’."
      },
      {
        q: "A question is worth 3 marks. You should usually make…",
        options: [
          "one long point",
          "no points, just a quotation",
          "two points",
          "three clear points"
        ],
        answer: 3,
        why: "One mark is usually given for each relevant point."
      },
      {
        q: "Which is the best explanation of “the wind howled”?",
        options: [
          "It is a good description.",
          "It uses words.",
          "It makes the wind sound like a wild animal, which creates fear.",
          "The wind was windy."
        ],
        answer: 2,
        why: "It says what the image suggests and its effect."
      }
    ],
    written: {
      prompt: "Read the passage: “The fishermen of Trou d'Eau Douce had seen many storms, but none like this. By noon the lagoon, usually calm and glassy, was a churning grey mass. Old Ravi watched from the shore, his face unreadable, while the younger men argued about whether to haul the boats higher up the beach.” (a) In your own words, how had the lagoon changed? (2) (b) What can you infer about Ravi from ‘his face unreadable’? (2) (c) Explain the effect of the word ‘churning’. (2)",
      outline: "(a) It was normally still and smooth (1) but became rough, wild and dark (1), without repeating ‘calm’, ‘glassy’ or ‘churning’. (b) He was hiding his feelings / staying calm (1); possibly worried but experienced, unlike the arguing younger men (1). (c) ‘Churning’ suggests violent, constant mixing like a machine or butter churn (1), showing the storm's power and creating danger or unease (1)."
    },
    cards: [
      [
        "Retrieval vs inference",
        "Retrieval: stated. Inference: suggested."
      ],
      [
        "How to answer an own-words question",
        "Replace key words with synonyms or explain the idea."
      ],
      [
        "Language effect answer pattern",
        "What the word suggests + how it makes the reader feel."
      ]
    ]
  },
  {
    id: "summary-g9",
    grade: 9,
    title: "Summary writing",
    summary: "Selecting the relevant points from a passage and rewriting them concisely, in your own words, within a word limit.",
    sections: [
      {
        title: "Selecting the points",
        body: "A **summary** gives the **main points** of a text, on a given **focus**, in far fewer words.\n\n**Step 1: Read the question.** What exactly must you summarise? (*the causes*, *the advantages*, *what the writer learned*). Underline the focus and the **word limit**.\n\n**Step 2: Read the passage** for the gist.\n\n**Step 3: Select.** Underline only points that match the focus. Number them.\n\n**Leave out:**\n- **examples** and **illustrations** (keep the idea, not the example)\n- **repetition**\n- **quotations and dialogue**\n- **descriptive detail** and figures of speech\n- the writer's **asides** and opinions not asked for\n\n**Generalise lists:** *mangoes, lychees, papayas and pineapples* → **tropical fruit**.\n\n**Step 4: Make notes** in your own words, one line per point.\n\n*Example:* text: *‘Many visitors arrive with plastic bottles, which end up in the lagoon at Blue Bay, where turtles mistake them for food.’* → note: **plastic waste harms sea life**."
      },
      {
        title: "Writing the summary",
        body: "**Step 5: Write in continuous prose** (full sentences in a paragraph, not bullet points) unless the task says notes.\n\n- Use **your own words** as far as possible; technical terms can stay.\n- Combine points using **connectives**: *also, however, as a result, in addition, because*.\n- Write in the **third person** and a neutral tone.\n- Do **not** add your own opinions or new information.\n\n**Step 6: Check the length.** Count the words. Going far over the limit loses marks; so does missing key points.\n\n**Worked example** (focus: problems facing Mauritian lagoons; limit 40 words):\n\n*Lagoons are damaged by plastic waste, which harms marine animals, and by fertiliser run-off from farms, which encourages algae. Warmer seas bleach coral, and unregulated boat traffic disturbs wildlife and erodes seagrass beds.* (33 words)\n\nNotice: four separate points, no examples, linked smoothly, well within the limit.\n\n**Final check:** have I covered **every** relevant point once? Is it in **my own words**? Is it **under the limit**?"
      }
    ],
    facts: [
      {
        name: "Summary",
        note: "The main points of a text on a given focus, written concisely in your own words."
      },
      {
        name: "What to leave out",
        note: "Examples, repetition, quotations, description and opinions."
      },
      {
        name: "Generalising",
        note: "Replacing a list with one umbrella term, e.g. fruit for mangoes, lychees and papayas."
      },
      {
        name: "Continuous prose",
        note: "Full sentences in a paragraph, linked with connectives."
      }
    ],
    quiz: [
      {
        q: "What is the first step in writing a summary?",
        options: [
          "Read the question and identify the focus and word limit",
          "Start writing straight away",
          "Copy the first paragraph",
          "Count the words in the passage"
        ],
        answer: 0,
        why: "You must know exactly what to summarise and how long it can be."
      },
      {
        q: "Which is the best generalisation of “buses, taxis, cars and the Metro Express”?",
        options: [
          "vehicles that are noisy",
          "transport",
          "the Metro",
          "roads"
        ],
        answer: 1,
        why: "‘Transport’ covers all of them in one word."
      },
      {
        q: "In a summary, you should usually…",
        options: [
          "add your own opinion",
          "include quotations",
          "write in continuous prose",
          "copy examples"
        ],
        answer: 2,
        why: "Unless notes are asked for, write linked full sentences."
      },
      {
        q: "Which should you leave out of a summary?",
        options: [
          "The main idea",
          "A key cause",
          "An important result",
          "An example used to illustrate a point"
        ],
        answer: 3,
        why: "Keep the idea, drop the example."
      }
    ],
    written: {
      prompt: "Read this passage: “Many families in Mauritius are now growing some of their own vegetables. Rising food prices are one reason: a kilo of tomatoes can cost twice as much after a cyclone. Others say that home-grown food simply tastes better and that they know no harmful sprays were used. Gardening also gets children outdoors, away from screens, and teaches them patience. Some neighbours even swap their extra chillies, pumpkins and greens, which builds friendships. However, small gardens need regular water, and in dry months this can be difficult.” Summarise the benefits of home gardening in no more than 50 words.",
      outline: "Points: saves money as food prices rise; tastier food; fewer chemicals / safer; children spend time outdoors and away from screens; teaches patience; swapping produce builds community. The drawback (water) is NOT included because the focus is benefits. Examples (tomatoes, cyclone, chillies, pumpkins) omitted or generalised. Own words, continuous prose, under 50 words."
    },
    cards: [
      [
        "Four things to leave out of a summary",
        "Examples, repetition, quotations, description (and your opinion)."
      ],
      [
        "Why check the focus?",
        "Only points matching it get marks."
      ],
      [
        "Format of a summary unless told otherwise",
        "Continuous prose."
      ]
    ]
  },
  {
    id: "speeches",
    grade: 9,
    title: "Writing and giving speeches",
    summary: "Writing a speech for a real audience and purpose, using rhetorical devices, and delivering it with confidence.",
    sections: [
      {
        title: "Writing a speech",
        body: "Begin with **GAP**: **G**enre (speech), **A**udience (classmates? parents? a minister?), **P**urpose (persuade, inform, inspire, thank).\n\n**Structure:**\n1. **Greeting**: *Good morning, Principal, teachers and fellow students.*\n2. **Hook**: a question, a surprising fact, or a short story.\n3. **Main points** (usually three), each in its own paragraph.\n4. **Call to action**: what should the audience do?\n5. **Memorable ending** and thanks: *Thank you for listening.*\n\n**Rhetorical devices:**\n\n| Device | Example |\n|---|---|\n| Direct address | *You can make a difference.* |\n| Rhetorical question | *Do we want our children to swim in plastic?* |\n| Rule of three | *Reduce, reuse, recycle.* |\n| Repetition | *We can act. We must act. We will act.* |\n| Inclusive pronouns | *we, us, our island* |\n| Emotive language | *helpless turtles choking on plastic* |\n| Anecdote | a short personal story |\n| Statistics | *one in three…* |\n\nWrite for the **ear**: shorter sentences, clear signposts (*Firstly… Secondly… Finally…*), and no complicated punctuation."
      },
      {
        title: "Giving a speech",
        body: "**Preparation:**\n- Rehearse aloud several times; time yourself.\n- Use **cue cards** with key words, not the full text, so you can look up.\n- Mark pauses ( / ) and words to stress.\n\n**Voice:**\n- **Pace**: slower than normal conversation.\n- **Volume**: loud enough for the back of the room.\n- **Pause** after an important point so it sinks in.\n- **Vary your tone**; a flat voice loses listeners.\n\n**Body language:**\n- Stand still and upright; feet apart.\n- Make **eye contact** with different parts of the audience.\n- Use natural hand gestures to stress points.\n- Smile at the start and end.\n\n**Nerves are normal.** Breathe slowly before you begin, and remember the audience wants you to succeed.\n\n**Example opening:**\n\n*Good morning, everyone. Last Saturday, I walked along the beach at Flic en Flac. In twenty minutes, I filled a whole bag with bottle caps, straws and wrappers. Twenty minutes. One bag. Now imagine what all of us could do together.*\n\nThis uses an **anecdote**, **repetition** and **direct address**, and leads to a call to action."
      }
    ],
    facts: [
      {
        name: "GAP",
        note: "Genre, audience, purpose: decide these before writing."
      },
      {
        name: "Rule of three",
        note: "Grouping ideas in threes for rhythm and impact."
      },
      {
        name: "Call to action",
        note: "Telling the audience what they should do next."
      },
      {
        name: "Delivery",
        note: "Clear pace, volume, pauses, eye contact and cue cards."
      }
    ],
    quiz: [
      {
        q: "“Clean beaches, healthy reefs, happy visitors.” This is an example of…",
        options: [
          "an anecdote",
          "a rhetorical question",
          "the rule of three",
          "a statistic"
        ],
        answer: 2,
        why: "Three linked ideas grouped together."
      },
      {
        q: "What should cue cards contain?",
        options: [
          "The whole speech word for word",
          "Pictures only",
          "Nothing",
          "Key words and prompts"
        ],
        answer: 3,
        why: "Key words let you look up and speak naturally."
      },
      {
        q: "The ‘A’ in GAP stands for…",
        options: [
          "Audience",
          "Argument",
          "Anecdote",
          "Alliteration"
        ],
        answer: 0,
        why: "Genre, Audience, Purpose."
      },
      {
        q: "Why do speeches use inclusive pronouns like ‘we’ and ‘our’?",
        options: [
          "To make sentences longer",
          "To make the audience feel part of a shared group and cause",
          "To confuse the listener",
          "Because ‘I’ is not allowed"
        ],
        answer: 1,
        why: "‘We’ builds unity between speaker and audience."
      }
    ],
    written: {
      prompt: "Write a speech (about 350 words) to be given at your school assembly persuading students to save water at home and at school.",
      outline: "Greeting suited to the assembly audience; strong hook (question, fact or anecdote); three clear points (why water matters in Mauritius, e.g. dry months and reservoirs; simple actions such as turning off taps and reporting leaks; benefits for everyone); rhetorical devices (direct address, rule of three, rhetorical questions, repetition, inclusive pronouns, emotive language); signposting; call to action; memorable ending and thanks. Spoken register, accurate spelling and punctuation."
    },
    cards: [
      [
        "Five parts of a speech",
        "Greeting, hook, main points, call to action, ending and thanks."
      ],
      [
        "What is an anecdote?",
        "A short personal story used to make a point."
      ],
      [
        "Two delivery tips",
        "Eye contact; slow pace with pauses."
      ]
    ]
  },
  {
    id: "drama-g9",
    grade: 9,
    title: "Drama: dialogue and stage directions",
    summary: "How playscripts are set out, how dialogue and stage directions reveal character, and key dramatic techniques.",
    sections: [
      {
        title: "Reading a playscript",
        body: "A **play** is written to be **performed**. Its text is a **script**.\n\n**Layout:**\n- **Character name** on the left (often in capitals), then what they say. **No speech marks.**\n- **Stage directions** in *italics* or brackets, written in the **present tense**: they tell actors how to move and speak, and describe set, lighting and sound.\n- Plays are divided into **acts** and **scenes**.\n\n**Example:**\n\n*A kitchen in Vacoas. Evening. Rain on the roof. PRIYA sits at the table, a letter in her hand.*\n\nKAVI: *(entering, shaking his umbrella)* You're still up?\n\nPRIYA: *(folding the letter quickly)* I couldn't sleep.\n\nKAVI: What's that?\n\nPRIYA: Nothing. Just a bill.\n\n*(KAVI looks at her for a long moment. She does not meet his eyes.)*\n\nHere the stage directions show what Priya **hides**: the quick folding and avoided eye contact tell us the letter is not ‘just a bill’. Meaning beneath the words is called **subtext**."
      },
      {
        title: "Dramatic techniques",
        body: "| Technique | Meaning |\n|---|---|\n| **Dialogue** | conversation between characters; reveals personality, relationships and conflict |\n| **Monologue** | one character speaks at length to others |\n| **Soliloquy** | a character speaks their thoughts alone on stage |\n| **Aside** | a short remark to the audience that other characters do not hear |\n| **Dramatic irony** | the audience knows something a character does not |\n| **Subtext** | meaning beneath what is actually said |\n| **Conflict** | the clash that drives a play: between people, or within one character |\n\n**Writing a scene:**\n1. Start with a short stage direction to set the **scene**.\n2. Give each character a distinct **voice** (formal, nervous, cheeky…).\n3. Build **conflict** quickly: someone wants something they cannot easily get.\n4. Use stage directions sparingly but purposefully, for **movement, tone and pauses**.\n5. End on a moment of change or a question.\n\n**Writing about drama:** always remember the **audience**. Ask: *How would this look and sound on stage? What would the audience feel?*"
      }
    ],
    facts: [
      {
        name: "Stage directions",
        note: "Instructions in italics or brackets, in the present tense, about movement, tone, set, lighting and sound."
      },
      {
        name: "Script layout",
        note: "Character name, then words; no speech marks."
      },
      {
        name: "Soliloquy",
        note: "A character alone on stage speaks their thoughts aloud."
      },
      {
        name: "Dramatic irony",
        note: "The audience knows something a character does not."
      },
      {
        name: "Subtext",
        note: "The meaning beneath the words actually spoken."
      }
    ],
    quiz: [
      {
        q: "In a playscript, stage directions are usually written in…",
        options: [
          "the past tense",
          "speech marks",
          "the present tense",
          "capital letters only"
        ],
        answer: 2,
        why: "They describe what happens on stage now."
      },
      {
        q: "A character alone on stage speaking their thoughts is giving…",
        options: [
          "an aside",
          "a soliloquy",
          "a stage direction",
          "dramatic irony"
        ],
        answer: 1,
        why: "A soliloquy is spoken alone."
      },
      {
        q: "The audience knows a gift is a trick, but the character happily opens it. This is…",
        options: [
          "subtext",
          "a monologue",
          "a flashback",
          "dramatic irony"
        ],
        answer: 3,
        why: "The audience knows more than the character."
      },
      {
        q: "Which is correct script layout?",
        options: [
          "ZOÉ: Where were you?",
          "“Where were you?” asked Zoé.",
          "Zoé said “where were you”",
          "(Where were you?) ZOÉ"
        ],
        answer: 0,
        why: "Name, colon, words: no speech marks."
      }
    ],
    written: {
      prompt: "Write a short scene (about 300 words) in which two siblings argue about something one of them has broken. Use correct script layout, at least four stage directions, and include some subtext.",
      outline: "Opening stage direction sets time and place. Correct layout: names on the left, no speech marks, stage directions in brackets or italics in the present tense (at least four, showing movement, tone, pauses). Two distinct voices; clear conflict that builds; subtext (e.g. one sibling hides guilt or a deeper hurt). Ending with a change or unresolved question. Accurate punctuation and spelling."
    },
    cards: [
      [
        "Aside",
        "A short remark to the audience that other characters do not hear."
      ],
      [
        "Subtext",
        "Meaning beneath the words."
      ],
      [
        "Tense of stage directions",
        "Present tense."
      ]
    ]
  },
  {
    id: "non-fiction-g9",
    grade: 9,
    title: "Non-fiction: biography and travel writing",
    summary: "Features of biography, autobiography and travel writing, how they mix fact with personal view, and how to write them.",
    sections: [
      {
        title: "Life writing",
        body: "| Form | Who writes it | Person |\n|---|---|---|\n| **Biography** | someone else | third person (*she, he, they*) |\n| **Autobiography** | the subject, about their whole life | first person (*I*) |\n| **Memoir** | the subject, about one part of life or a theme | first person |\n| **Diary / journal** | the writer, day by day | first person, often informal |\n\n**Features of a biography:**\n- Mostly **chronological** (birth, childhood, achievements, later life).\n- **Facts**: dates, places, names, achievements.\n- **Quotations** from the person or people who knew them.\n- The writer's **interpretation**: why the person matters.\n\n**Fact or opinion?** A **fact** can be checked: *Mauritius became independent in 1968.* An **opinion** is a view: *She was the finest teacher the village ever had.* Biographies mix both; good readers notice which is which.\n\n**Writing a short biography:** research; choose 3–4 key stages or turning points; open with a striking moment rather than ‘X was born in…’; end with their **legacy** (why they matter today)."
      },
      {
        title: "Travel writing",
        body: "**Travel writing** describes a journey or a place through the writer's own experience. It aims to **inform** and **entertain**.\n\n**Features:**\n- **First person**, usually **past tense**.\n- Vivid **sensory description**: sights, sounds, smells, tastes, textures.\n- **Facts** (history, geography, local customs) blended with **personal reflection**.\n- **Encounters** with local people, often with a little dialogue.\n- A sense of **journey**: arriving, exploring, leaving changed.\n- Often **humour** or honest moments when things go wrong.\n\n**Example:**\n\n*The road to Chamarel twisted so sharply that my stomach followed a second behind the car. Then, through a gap in the trees, the earth appeared: ridges of red, violet and ochre, as if someone had poured spices across the hillside. A guide told us the colours come from minerals in weathered volcanic rock. I believed him, but part of me preferred the spice story.*\n\nNotice: a **simile**, **colour vocabulary**, a **fact** from a local guide, and a **personal, slightly humorous reflection**.\n\n**Analysing non-fiction:** ask about **purpose**, **audience**, **tone** and the writer's **viewpoint**."
      }
    ],
    facts: [
      {
        name: "Biography",
        note: "A life story written by someone else, in the third person."
      },
      {
        name: "Autobiography",
        note: "A person's own life story, in the first person."
      },
      {
        name: "Fact vs opinion",
        note: "A fact can be checked; an opinion is a personal view."
      },
      {
        name: "Travel writing",
        note: "First-person account of a place or journey, mixing sensory description, facts and reflection."
      }
    ],
    quiz: [
      {
        q: "A book about a famous athlete, written by a journalist, is…",
        options: [
          "an autobiography",
          "a memoir",
          "a diary",
          "a biography"
        ],
        answer: 3,
        why: "It is written about the person by someone else."
      },
      {
        q: "Which is an opinion?",
        options: [
          "Port Louis is the capital of Mauritius.",
          "Le Morne is the most beautiful place on Earth.",
          "The Aapravasi Ghat is in Port Louis.",
          "Mauritius has two main seasons."
        ],
        answer: 1,
        why: "‘Most beautiful’ is a personal judgement that cannot be proved."
      },
      {
        q: "Which feature is typical of travel writing?",
        options: [
          "Sensory description and personal reflection",
          "Numbered instructions",
          "A list of ingredients",
          "Stage directions"
        ],
        answer: 0,
        why: "Travel writers share how a place looked, sounded and felt to them."
      },
      {
        q: "An autobiography is usually written in…",
        options: [
          "the third person",
          "the second person",
          "the first person",
          "stage directions"
        ],
        answer: 2,
        why: "The writer tells their own story using ‘I’."
      }
    ],
    written: {
      prompt: "Write a piece of travel writing (about 350 words) about a day trip to a place in Mauritius or Rodrigues that you know well, for a magazine read by young people from other countries.",
      outline: "First person, mainly past tense; clear sense of journey (arriving, exploring, leaving). Vivid sensory description using at least three senses, with similes or metaphors. Some accurate facts about the place blended with personal reflection and opinion. An encounter with a person or small moment of humour. Suited to a young international audience (explains local terms). Paragraphed, accurate spelling and punctuation."
    },
    cards: [
      [
        "Biography vs autobiography",
        "Biography: by someone else. Autobiography: by the person themselves."
      ],
      [
        "Two purposes of travel writing",
        "To inform and to entertain."
      ],
      [
        "How to test a fact",
        "It can be checked and proved."
      ]
    ]
  },
  {
    id: "proofreading",
    grade: 9,
    title: "Editing and proofreading",
    summary: "A method for checking your writing and fixing the most common errors in spelling, punctuation and grammar.",
    sections: [
      {
        title: "How to check your work",
        body: "**Editing** improves the **content and style**: Is it clear? Is it in the right order? Are there weak words or repeated ideas?\n\n**Proofreading** fixes **surface errors**: spelling, punctuation, grammar and capital letters.\n\n**Method:**\n1. **Leave time**: plan to spend the last 5 minutes of an exam checking.\n2. **Read slowly**, word by word; your brain tends to read what you *meant*, not what you wrote.\n3. **Read ‘aloud’ in your head**: if you stumble, a sentence probably needs fixing.\n4. **Check one thing at a time**: first full stops and capitals, then spelling, then tense.\n5. **Correct neatly**: one line through the error, the correction above.\n\n**Editing checklist:**\n- Does each paragraph have one clear focus?\n- Is there variety in sentence openings and lengths?\n- Have I replaced vague words (*nice, good, thing, stuff*) with precise ones?\n- Have I cut repetition?\n- Is the tone right for the audience?"
      },
      {
        title: "The most common errors",
        body: "| Error | Wrong | Right |\n|---|---|---|\n| their / there / they're | *Their going to the beach.* | *They're going to the beach.* |\n| its / it's | *The dog wagged it's tail.* | *The dog wagged its tail.* (it's = it is) |\n| your / you're | *Your late.* | *You're late.* |\n| affect / effect | *The rain effected the match.* | *The rain affected the match.* (verb: affect; noun: effect) |\n| comma splice | *It was late, we went home.* | *It was late, so we went home.* / *It was late. We went home.* |\n| subject–verb agreement | *The list of names are long.* | *The list of names is long.* |\n| tense shift | *She walks in and sat down.* | *She walked in and sat down.* |\n| apostrophe for plurals | *Fresh mango's for sale* | *Fresh mangoes for sale* |\n| capitals | *we went to port louis in april.* | *We went to Port Louis in April.* |\n| could of | *I could of won.* | *I could have won.* |\n\n**Apostrophes** show **possession** (*Leena's bag*, *the girls' team*) or **omission** (*don't*, *it's*). Never use them just to make a plural.\n\n**Spelling tips:** learn your own ‘trouble words’ (*necessary, separate, definitely, environment, government, beginning*) and test yourself weekly."
      }
    ],
    facts: [
      {
        name: "Editing vs proofreading",
        note: "Editing improves content and style; proofreading fixes spelling, punctuation and grammar."
      },
      {
        name: "its / it's",
        note: "its = belonging to it; it's = it is or it has."
      },
      {
        name: "Comma splice",
        note: "Two main clauses joined only by a comma; fix with a full stop, a conjunction or a semicolon."
      },
      {
        name: "Apostrophes",
        note: "Show possession or omission; never for plain plurals."
      },
      {
        name: "affect / effect",
        note: "Affect is usually the verb; effect is usually the noun."
      }
    ],
    quiz: [
      {
        q: "Which sentence is correct?",
        options: [
          "Their coming tomorrow.",
          "There coming tomorrow.",
          "They're coming tomorrow.",
          "Theyre coming tomorrow."
        ],
        answer: 2,
        why: "They're = they are."
      },
      {
        q: "Which sentence contains a comma splice?",
        options: [
          "When it rained, we stayed in.",
          "It rained, so we stayed in.",
          "It rained; we stayed in.",
          "It rained, we stayed in."
        ],
        answer: 3,
        why: "Two main clauses joined only by a comma."
      },
      {
        q: "Choose the correct word: “The new rule will ___ everyone.”",
        options: [
          "affect",
          "effect",
          "effects",
          "affection"
        ],
        answer: 0,
        why: "A verb is needed here: affect."
      },
      {
        q: "Which uses the apostrophe correctly?",
        options: [
          "The cat licked it's paw.",
          "Kavi's bicycle has a flat tyre.",
          "Pineapple's for sale!",
          "The boy's are playing."
        ],
        answer: 1,
        why: "It shows that the bicycle belongs to Kavi."
      }
    ],
    written: {
      prompt: "Proofread this paragraph. Find and correct ten errors, then rewrite it correctly: “last saturday me and my freinds went to grand baie. Their was alot of people on the beach, we couldnt find a place to sit. My sister bought three ice cream's and dropped one, it's wrapper blew into the sea. I could of cried. The waves was huge and we definately decided to go home early.”",
      outline: "Corrections (any ten): last → Last; saturday → Saturday; me and my freinds → my friends and I (and freinds → friends); grand baie → Grand Baie; Their → There; alot → a lot; comma splice after ‘beach’ → ‘beach, so we’ or a full stop; couldnt → couldn't; ice cream's → ice creams; comma splice ‘one, it's’ → ‘one, and its’ / new sentence; it's → its; could of → could have; waves was → waves were; definately → definitely. Clean rewritten paragraph."
    },
    cards: [
      [
        "it's =",
        "it is / it has."
      ],
      [
        "Three ways to fix a comma splice",
        "Full stop, conjunction (and, but, so), or semicolon."
      ],
      [
        "Spell it: def-…-ly",
        "Definitely."
      ]
    ]
  },
  {
    id: "revision-g9-english",
    grade: 9,
    title: "End of lower secondary revision",
    summary: "A guided review of reading, writing and grammar skills from Grades 7 to 9, with planning and timing advice for exams.",
    sections: [
      {
        title: "Reading skills",
        body: "**Comprehension:**\n- **Retrieval**: find stated facts; be brief.\n- **Own words**: use synonyms, not the text's key words.\n- **Inference**: what is suggested; give the clue.\n- **Language effect**: what the word suggests + how the reader feels.\n- One point per mark.\n\n**Summary:** read the focus and word limit; select relevant points; leave out examples, repetition and quotations; write continuous prose in your own words.\n\n**Literature (poetry, novel, drama):**\n- **Poetry**: imagery (simile, metaphor, personification), sound (alliteration, rhyme, rhythm).\n- **Novel**: plot structure, narrative voice, characterisation, theme.\n- **Drama**: stage directions, subtext, dramatic irony, soliloquy.\n\n**Analytical paragraphs (PEEL):** **P**oint → **E**vidence (short quotation) → **E**xplain the effect of specific words → **L**ink to the question.\n\n*The writer presents the sea as dangerous. The waves are described as ‘clawing at the rocks’. The verb ‘clawing’ suggests a wild animal attacking, making the sea seem alive and threatening.*"
      },
      {
        title: "Writing skills and exam technique",
        body: "**Know the form:**\n\n| Task | Key features |\n|---|---|\n| Narrative | hook, tension, show not tell, varied sentences, clear ending |\n| Descriptive | senses, imagery, precise vocabulary, little plot |\n| Argumentative / discursive | thesis, PEEL paragraphs, rebuttal, connectives, formal tone |\n| Speech | greeting, rhetorical devices, call to action |\n| Formal letter or email | addresses or subject line, formal greeting and sign-off, clear purpose |\n| Travel writing / biography | first or third person, facts plus reflection |\n\n**Timing** (for a 45-minute writing task): **5 minutes planning**, **35 writing**, **5 checking**.\n\n**Planning:** a quick spider diagram or numbered list of paragraphs. Decide your ending before you start.\n\n**Grammar and punctuation checklist:**\n- Full stops, not comma splices.\n- Commas after fronted clauses; around non-defining relative clauses.\n- Apostrophes for possession and omission only.\n- Speech punctuation inside the marks.\n- Consistent tense.\n- Homophones: their / there / they're; its / it's; your / you're.\n\n**Final tip:** quality beats quantity. A well-planned, carefully checked answer scores higher than a long, rushed one."
      }
    ],
    facts: [
      {
        name: "PEEL",
        note: "Point, Evidence, Explain, Link: the structure for analytical paragraphs."
      },
      {
        name: "Timing for writing",
        note: "About 5 minutes planning, 35 writing, 5 checking in a 45-minute task."
      },
      {
        name: "Summary rules",
        note: "Focus, own words, no examples or quotations, within the word limit."
      },
      {
        name: "Discursive vs argumentative",
        note: "Discursive weighs both sides; argumentative takes one side."
      }
    ],
    quiz: [
      {
        q: "“The classroom was a furnace.” This is a…",
        options: [
          "simile",
          "metaphor",
          "rhetorical question",
          "stage direction"
        ],
        answer: 1,
        why: "It says the room is a furnace, without like or as."
      },
      {
        q: "In a 45-minute writing task, how long should you spend planning?",
        options: [
          "None",
          "20 minutes",
          "About 5 minutes",
          "40 minutes"
        ],
        answer: 2,
        why: "A short plan keeps writing focused while leaving time to write and check."
      },
      {
        q: "Which sentence is correct?",
        options: [
          "Its going to rain, we should go.",
          "It's going to rain, we should go.",
          "Its going to rain; we should go.",
          "It's going to rain, so we should go."
        ],
        answer: 3,
        why: "It's = it is, and ‘so’ avoids a comma splice."
      },
      {
        q: "In PEEL, the second E stands for…",
        options: [
          "Explain",
          "Example",
          "Ending",
          "Emotion"
        ],
        answer: 0,
        why: "Point, Evidence, Explain, Link."
      }
    ],
    written: {
      prompt: "Your school is holding a debate: “Homework should be abolished for students under 16.” Write the speech you would give either for or against the motion (about 400 words). Before you write, make a brief plan.",
      outline: "Brief plan with three points and a call to action. Speech greeting; hook; clear position; three developed points with evidence and examples (e.g. rest, family time and well-being vs practice, independence, exam preparation); rebuttal of the other side; rhetorical devices (direct address, rule of three, rhetorical questions, inclusive pronouns); connectives; strong ending and thanks. Varied sentences, accurate punctuation (no comma splices), correct homophones."
    },
    cards: [
      [
        "Three parts of answering a language question",
        "Quote, say what it suggests, explain the effect on the reader."
      ],
      [
        "Planning, writing, checking split (45 min)",
        "5, 35, 5."
      ],
      [
        "Five common homophone traps",
        "their/there/they're, its/it's, your/you're, affect/effect, to/too."
      ]
    ]
  }
];
