import type { HsLesson } from "../types";

// Grade 10 english: the full year, one lesson per unit of the year plan, in order.

export const g10English: HsLesson[] = [
  {
    id: "summary",
    grade: 10,
    title: "Summary writing",
    summary: "Finding the relevant points in a passage and writing them concisely in your own words.",
    sections: [
      {
        title: "Finding the points",
        body: "1. Read the **question** carefully: what exactly must you summarise? (e.g. *the advantages of living on an island*)\n2. Read the passage and **underline only relevant points**.\n3. Ignore examples, repetition, quotations and figures of speech unless the question needs them.\n4. Make a **numbered list** of points in note form.\n\nThe exam usually has a **word limit**: count carefully and never go over."
      },
      {
        title: "Writing it up",
        body: "- Write in **continuous prose** (paragraph form), not a list, unless told otherwise.\n- Use **your own words** as far as possible; key technical words may stay.\n- **Combine** points with connectives: *also, moreover, whereas, as a result*.\n- **Generalise**: replace a list with one word. *Mangoes, lychees and pineapples* → *tropical fruit*.\n- Do not add your own opinions or information that is not in the passage.\n\nCheck: every point included, own words, within the word limit, accurate grammar."
      }
    ],
    facts: [
      {
        name: "Relevant points only",
        note: "Summarise exactly what the question asks; ignore examples and repetition."
      },
      {
        name: "Own words",
        note: "Paraphrase; keep only essential technical words."
      },
      {
        name: "Word limit",
        note: "Never exceed it; count your words."
      }
    ],
    quiz: [
      {
        q: "What should a summary leave out?",
        options: [
          "Main points",
          "Examples and repetition",
          "The topic",
          "Key facts"
        ],
        answer: 1,
        why: "Examples and repetition are not main points."
      },
      {
        q: "Generalise “cars, buses and lorries”:",
        options: [
          "roads",
          "vehicles",
          "drivers",
          "transport workers"
        ],
        answer: 1,
        why: "One word for the whole list."
      },
      {
        q: "Should you add your opinion to a summary?",
        options: [
          "Yes, at the end",
          "No",
          "Only if you agree",
          "Yes, in brackets"
        ],
        answer: 1,
        why: "A summary only reports the passage."
      },
      {
        q: "The first step in summary writing is:",
        options: [
          "Start writing",
          "Read the question carefully",
          "Count words",
          "Write the conclusion"
        ],
        answer: 1,
        why: "The question tells you which points matter."
      }
    ],
    written: {
      prompt: "In no more than 80 words, summarise the advantages AND disadvantages of tourism for Mauritius, using what you know from your Geography lessons. Write in continuous prose and your own words.",
      outline: "Advantages: jobs, foreign income, infrastructure, demand for local products/crafts. Disadvantages: pressure on beaches/reefs, water and energy use, seasonal/low-paid jobs, rising prices/land use. Continuous prose, ≤80 words, balanced."
    },
    cards: [
      [
        "How do you keep a summary short?",
        "Leave out examples, combine points, generalise lists."
      ],
      [
        "Format of a summary answer",
        "Continuous prose, unless told otherwise."
      ],
      [
        "Generalise “football, tennis and swimming”",
        "Sports."
      ]
    ]
  },
  {
    id: "comprehension-g10",
    grade: 10,
    title: "Comprehension: answering in your own words",
    summary: "Reading the question precisely, finding the right part of the passage, and answering in your own words rather than copying.",
    sections: [
      {
        title: "Kinds of comprehension question",
        body: "Reading papers ask three main kinds of question:\n\n| Type | What it asks | Clue words |\n|---|---|---|\n| **Literal** | facts stated in the passage | *What*, *Where*, *Give two reasons…* |\n| **Inferential** | what is suggested but not said | *What does this suggest…*, *Why do you think…* |\n| **Language** | how the writer uses words | *Explain the effect of…*, *What does the word… tell you…* |\n\n**The marks tell you how much to write.** A 2-mark question usually needs two separate points. A 1-mark question needs one precise answer, not a paragraph.\n\n**Find the right place:** questions usually follow the order of the passage. If the question names a paragraph or line, look only there."
      },
      {
        title: "Using your own words",
        body: "When a question says **“in your own words”**, copying the writer's phrases scores little or nothing. You must show you **understand** the meaning.\n\n**Passage:** *The fisherman's hands were weathered and calloused, testimony to decades spent hauling nets in the lagoon.*\n\n**Question:** In your own words, what do his hands show?\n\n- ❌ *They are weathered and calloused, testimony to decades.* (lifted)\n- ✅ *His hands are rough and hardened, which shows he has done heavy work at sea for many years.*\n\n**How to do it:**\n1. Underline the key words in the passage.\n2. Find a simpler word or phrase for each (**calloused** → hardened; **decades** → many years).\n3. Write a full sentence that answers the question.\n\nYou may keep small, everyday words (*hands*, *lagoon*) that have no sensible alternative."
      },
      {
        title: "Answering inference questions",
        body: "An **inference** is a sensible conclusion drawn from clues. Point to the clue, then say what it suggests.\n\n**Passage:** *Mila glanced at the clock for the fifth time, tapping her pen against the desk.*\n\n**Question:** How is Mila feeling? Give evidence.\n\n**Answer:** Mila is **impatient or anxious**. She keeps checking the clock (“for the fifth time”) and taps her pen, both signs of restlessness.\n\n**Good habits:**\n- Answer the question **first**, then support it.\n- Use short quotations (a few words), not whole sentences.\n- Do not invent details that are not suggested by the text.\n- Re-read your answer: does it answer **exactly** what was asked (e.g. *why*, not *what*)?"
      }
    ],
    facts: [
      {
        name: "Own words",
        note: "Rephrase key words to show understanding; copying the passage scores little when own words are required."
      },
      {
        name: "Mark allocation",
        note: "The number of marks usually equals the number of separate points needed."
      },
      {
        name: "Inference",
        note: "A conclusion drawn from clues in the text: state the idea, then give the clue as evidence."
      },
      {
        name: "Question types",
        note: "Literal (stated facts), inferential (suggested meaning), language (effect of the writer's words)."
      }
    ],
    quiz: [
      {
        q: "A question is worth 2 marks. How many separate points should you usually make?",
        options: [
          "One long point",
          "Two",
          "Four",
          "As many as possible"
        ],
        answer: 1,
        why: "Marks usually match the number of distinct points."
      },
      {
        q: "Which is the best own-words version of “the town was deserted”?",
        options: [
          "The town was deserted.",
          "The town was desserted.",
          "There was nobody in the town.",
          "The town was busy and noisy."
        ],
        answer: 2,
        why: "It keeps the meaning (empty, no people) without copying the key word."
      },
      {
        q: "What is an inference?",
        options: [
          "A fact stated clearly in the text",
          "A word copied from the passage",
          "A summary of the whole text",
          "A conclusion drawn from clues in the text"
        ],
        answer: 3,
        why: "Inference means working out what is suggested but not stated."
      },
      {
        q: "“Ravi slammed the door and stormed upstairs.” What can you infer?",
        options: [
          "Ravi is angry.",
          "Ravi is tired.",
          "Ravi is excited.",
          "Ravi is lost."
        ],
        answer: 0,
        why: "Slamming and storming are clues to anger."
      }
    ],
    written: {
      prompt: "Read this sentence: “The old market was a labyrinth of narrow alleys, where vendors bellowed their prices and the air was thick with the scent of spices.” (a) In your own words, explain what the market was like to move around in. (b) In your own words, describe the noise and the smell. (c) What impression of the market does the writer create overall? Support your answer with one short quotation.",
      outline: "(a) Confusing / easy to get lost in, with many small, tight paths (rephrasing “labyrinth” and “narrow alleys”). (b) Sellers shouted loudly about their prices; strong smell of spices filled the air (not copying “bellowed” or “thick”). (c) Busy, lively, crowded, full of the senses; supported by a short quotation such as “bellowed” or “thick with the scent”."
    },
    cards: [
      [
        "What does “in your own words” require?",
        "Rephrasing the key words to show you understand them."
      ],
      [
        "Steps for an inference answer",
        "State the idea, then quote the clue."
      ],
      [
        "How long should quotations be?",
        "Short: a few words."
      ]
    ]
  },
  {
    id: "vocabulary-g10",
    grade: 10,
    title: "Vocabulary in context",
    summary: "Working out the meaning of unfamiliar words from context and choosing precise words in your own writing.",
    sections: [
      {
        title: "Working out meaning from context",
        body: "Exam questions often ask: *Give the meaning of… as it is used in the passage.* The word may have several meanings, so the **context** decides.\n\n**Clues to use:**\n- **Surrounding words:** *The path was so* ***treacherous*** *that two hikers slipped on the wet rocks.* → dangerous.\n- **Contrast words** (*but*, *however*, *unlike*): *Unlike her* ***garrulous*** *brother, Zoé hardly spoke.* → talkative.\n- **Word parts:** *un-* (not), *re-* (again), *-less* (without), *-ible/-able* (can be). **Inaudible** = cannot be heard.\n\n**Answering:** give a word or short phrase that could **replace** the word in the sentence. Test it by reading the sentence with your answer in place.\n\n*The crowd was* ***subdued*** *after the defeat.* → quiet, low in spirits ✓ (not “conquered”, another meaning that does not fit here)."
      },
      {
        title: "Precise word choice",
        body: "Strong writing uses the **exact** word, not a vague one.\n\n| Vague | More precise |\n|---|---|\n| walked | strolled, trudged, marched, crept |\n| said | whispered, insisted, muttered, announced |\n| nice | welcoming, delicious, elegant, peaceful |\n| big | vast, towering, bulky, spacious |\n\nEach precise word carries a **connotation**: the feeling it suggests. *Slim* and *skinny* both mean thin, but *slim* is positive and *skinny* can sound negative.\n\n**Register:** match the word to the reader. In a formal report, write *children* not *kids*, *a great deal* not *loads*.\n\n**Building vocabulary:** keep a notebook of new words from your reading, with the sentence where you met them, and use each one in a sentence of your own within a week."
      }
    ],
    facts: [
      {
        name: "Meaning in context",
        note: "Choose the meaning that fits the sentence; test by replacing the word with your answer."
      },
      {
        name: "Connotation",
        note: "The feeling or association a word carries beyond its basic meaning."
      },
      {
        name: "Word parts",
        note: "Prefixes and suffixes give clues: un- (not), re- (again), -less (without), -able (can be)."
      },
      {
        name: "Register",
        note: "The level of formality of language, matched to audience and purpose."
      }
    ],
    quiz: [
      {
        q: "“Despite the chaos around him, Jean remained composed.” What does “composed” mean here?",
        options: [
          "Written music",
          "Made up of parts",
          "Calm and in control",
          "Confused"
        ],
        answer: 2,
        why: "The contrast with “chaos” shows he stayed calm."
      },
      {
        q: "Which word has the most negative connotation?",
        options: [
          "Thrifty",
          "Careful with money",
          "Economical",
          "Stingy"
        ],
        answer: 3,
        why: "“Stingy” suggests meanness; the others are neutral or positive."
      },
      {
        q: "What does “irreversible” mean?",
        options: [
          "Cannot be undone",
          "Done again",
          "Not important",
          "Easily changed"
        ],
        answer: 0,
        why: "ir- (not) + reverse + -ible (can be): cannot be reversed."
      },
      {
        q: "Which word suits a formal letter to a headteacher?",
        options: [
          "Loads",
          "Numerous",
          "Tons",
          "Heaps"
        ],
        answer: 1,
        why: "“Numerous” is formal; the others are informal."
      }
    ],
    written: {
      prompt: "Explain the meaning of each underlined word as it is used, in a word or short phrase: (a) “The meeting was postponed because of the cyclone warning.” — postponed. (b) “Her reply was so terse that we knew she was annoyed.” — terse. (c) “The lagoon was tranquil in the early morning.” — tranquil. Then (d) rewrite this sentence with more precise words: “The nice man walked to the big boat.”",
      outline: "(a) Put off until later / delayed. (b) Short and abrupt / curt. (c) Calm, still, peaceful. (d) Any version with precise, fitting replacements for nice, walked and big, e.g. “The friendly fisherman strolled towards the huge trawler.” One mark per part."
    },
    cards: [
      [
        "Connotation",
        "The feeling or association a word carries."
      ],
      [
        "How to check a meaning answer",
        "Put it in place of the word and re-read the sentence."
      ],
      [
        "Prefix “mis-” means",
        "Wrongly (misread, misjudge)."
      ],
      [
        "More precise word for “said” (quietly)",
        "Whispered or murmured."
      ]
    ]
  },
  {
    id: "narrative-g10",
    grade: 10,
    title: "Narrative composition",
    summary: "Planning and writing a gripping story with a clear structure, vivid detail and controlled ending.",
    sections: [
      {
        title: "Planning the shape of a story",
        body: "A strong exam story is **focused**: few characters, a short time span, one main event.\n\n**A simple structure:**\n1. **Opening**: hook the reader and set the scene quickly.\n2. **Build-up**: introduce the problem; tension grows.\n3. **Climax**: the turning point, the most intense moment.\n4. **Resolution**: what changes; how the character feels.\n\n**Openings that hook:**\n- Start with action: *The boat lurched sideways.*\n- Start with dialogue: *“Don't look down,” Kavi whispered.*\n- Start with a striking detail: *The letter had been waiting under the mat for three days.*\n\n**Plan in five minutes:** a line for each stage, the main character's feeling, and one image you want to use. Stick to the title you chose; a story that drifts away from the title loses marks."
      },
      {
        title: "Making the story come alive",
        body: "**Show, don't tell.** Instead of naming a feeling, show it through actions and senses.\n\n- Tell: *Priya was scared.*\n- Show: *Priya's breath caught. She pressed her back against the cold wall and listened.*\n\n**Vary your sentences:** a long sentence builds atmosphere; a **short one** shocks. *Then the lights went out.*\n\n**Dialogue:** use it sparingly to reveal character or move the action. Start a new line for each speaker, and punctuate correctly:\n*“Where are you going?” asked Leena.*\n\n**Viewpoint and tense:** choose first person (*I*) or third person (*she*), and past or present tense, then **stay consistent**.\n\n**Endings:** avoid “it was all a dream”. End with a moment of change, a reflection, or a final image that echoes the opening."
      }
    ],
    facts: [
      {
        name: "Story structure",
        note: "Opening, build-up, climax, resolution."
      },
      {
        name: "Show, don't tell",
        note: "Reveal feelings through actions, senses and speech instead of naming them."
      },
      {
        name: "Dialogue punctuation",
        note: "New line for each speaker; spoken words inside speech marks with punctuation inside the closing mark."
      },
      {
        name: "Consistency",
        note: "Keep the same viewpoint and tense throughout the story."
      }
    ],
    quiz: [
      {
        q: "Which is the strongest example of “showing”?",
        options: [
          "He was very nervous.",
          "He felt nervous and scared.",
          "Nervousness filled him.",
          "His hands shook as he reached for the handle."
        ],
        answer: 3,
        why: "It shows the feeling through a physical detail."
      },
      {
        q: "What is the climax of a story?",
        options: [
          "The turning point or most intense moment",
          "The first paragraph",
          "The list of characters",
          "The title"
        ],
        answer: 0,
        why: "The climax is where the tension peaks."
      },
      {
        q: "Which line of dialogue is correctly punctuated?",
        options: [
          "“Wait for me” Mila shouted.",
          "“Wait for me!” Mila shouted.",
          "“Wait for me”! Mila shouted.",
          "Wait for me! “Mila shouted.”"
        ],
        answer: 1,
        why: "The exclamation mark goes inside the closing speech mark."
      },
      {
        q: "Why should an exam story have few characters?",
        options: [
          "Examiners dislike names",
          "Characters are not allowed",
          "So that each can be developed in the time available",
          "Because stories must be in the first person"
        ],
        answer: 2,
        why: "A short story has room to develop only one or two characters well."
      }
    ],
    written: {
      prompt: "Write a story titled “The Storm” (about 350–450 words). Plan first in a few lines: opening, build-up, climax, resolution.",
      outline: "Content: clear focus on a storm; engaging opening (action, dialogue or striking detail); tension builds to a clear climax; satisfying resolution. Style: shows feelings through actions and senses; varied sentence lengths; any dialogue correctly punctuated. Accuracy: consistent tense and viewpoint, correct spelling and paragraphing. Uses the title directly."
    },
    cards: [
      [
        "Four stages of a story",
        "Opening, build-up, climax, resolution."
      ],
      [
        "Show or tell: “She was sad.”",
        "Tell. Show it through actions instead."
      ],
      [
        "Effect of a very short sentence",
        "Creates shock or sudden tension."
      ],
      [
        "Ending to avoid",
        "“It was all a dream.”"
      ]
    ]
  },
  {
    id: "descriptive-g10",
    grade: 10,
    title: "Descriptive composition",
    summary: "Painting a picture in words: using the senses, imagery and structure to describe a place, person or moment.",
    sections: [
      {
        title: "What makes description different",
        body: "A **descriptive composition** creates a picture and a mood. It has **little or no plot**; if you start telling a story, you have drifted away from the task.\n\n**Use all five senses:** sight, sound, smell, touch, taste.\n\n*The market at Port Louis on a Saturday morning*: the **sound** of vendors calling, the **smell** of ripe pineapples and frying gâteaux piments, the **feel** of the crowd pressing close.\n\n**Imagery:**\n- **Simile**: *The waves crashed like breaking glass.*\n- **Metaphor**: *The road was a ribbon of heat.*\n- **Personification**: *The wind whispered through the cane fields.*\n\nUse images that are **fresh**; avoid clichés such as *as white as snow*."
      },
      {
        title: "Structuring a description",
        body: "Give the description a **shape** so it does not become a list.\n\n**Ways to structure:**\n- **Zoom in:** start with the wide view, then focus on smaller details (the beach → one fisherman → his hands mending a net).\n- **Time passing:** the same place at dawn, noon and dusk.\n- **Movement:** walk the reader through a place.\n- **Contrast:** a busy scene that becomes quiet, or calm before a storm.\n\n**Paragraphs:** one focus per paragraph. Begin each with a clear topic so the reader knows where they are.\n\n**Mood:** decide on the atmosphere (peaceful, tense, joyful, eerie) and choose every detail to support it. In a peaceful scene: *gentle*, *drifting*, *soft gold light*; in a tense one: *jagged*, *flickering*, *silence*.\n\n**End** with a lasting image or a change in the scene, not a summary."
      }
    ],
    facts: [
      {
        name: "Descriptive writing",
        note: "Creates a picture and mood; little or no plot."
      },
      {
        name: "Five senses",
        note: "Sight, sound, smell, touch, taste: use more than sight alone."
      },
      {
        name: "Imagery",
        note: "Simile (like/as), metaphor (says one thing is another), personification (human qualities for non-human things)."
      },
      {
        name: "Structure",
        note: "Zoom in, time passing, movement or contrast; one focus per paragraph."
      }
    ],
    quiz: [
      {
        q: "Which sentence uses personification?",
        options: [
          "The sea was as blue as ink.",
          "The sea was a mirror.",
          "The sea was calm today.",
          "The sea sighed against the rocks."
        ],
        answer: 3,
        why: "Sighing is a human action given to the sea."
      },
      {
        q: "What should a descriptive composition mostly avoid?",
        options: [
          "A long sequence of plot events",
          "The five senses",
          "Imagery",
          "Paragraphs"
        ],
        answer: 0,
        why: "Description focuses on picture and mood, not on a storyline."
      },
      {
        q: "“The cane leaves were green swords.” This is a:",
        options: [
          "simile",
          "metaphor",
          "personification",
          "cliché"
        ],
        answer: 1,
        why: "It says the leaves are swords, without “like” or “as”."
      },
      {
        q: "Which is a “zoom in” structure?",
        options: [
          "Dawn, then noon, then night",
          "A quiet scene, then a noisy one",
          "The whole beach, then one boat, then a rope on its deck",
          "A list of objects in any order"
        ],
        answer: 2,
        why: "It moves from the wide view to a small detail."
      }
    ],
    written: {
      prompt: "Describe a beach or lagoon at two different times of day (about 350–450 words).",
      outline: "Clear contrast between the two times; uses at least three senses; fresh imagery (similes, metaphors, personification); clear mood in each part; paragraphed with one focus each; little or no plot; precise vocabulary; accurate spelling and punctuation; strong final image."
    },
    cards: [
      [
        "Simile",
        "Comparison using like or as."
      ],
      [
        "Metaphor",
        "Says one thing is another."
      ],
      [
        "Personification",
        "Gives human qualities to something not human."
      ],
      [
        "Main danger in descriptive writing",
        "Turning it into a story with lots of plot."
      ]
    ]
  },
  {
    id: "argumentative-g10",
    grade: 10,
    title: "Argumentative composition",
    summary: "Taking a clear position, building it with developed paragraphs, and answering the other side.",
    sections: [
      {
        title: "Argumentative or discursive?",
        body: "- An **argumentative** essay takes **one side** and persuades the reader.\n- A **discursive** essay weighs **both sides** fairly before reaching a conclusion.\n\nRead the title carefully: *“Mobile phones should be banned in schools.” Do you agree?* invites argument; *Discuss the advantages and disadvantages…* asks for discussion.\n\n**Plan:**\n1. Decide your **position** (your thesis).\n2. List **three strong reasons**.\n3. Note the main **counter-argument** and your reply.\n\n**Introduction:** introduce the issue and state your view clearly in one sentence.\n\n*Tourism has brought great wealth to Mauritius, but I believe the country must now limit hotel building along its coast to protect the lagoons on which that tourism depends.*"
      },
      {
        title: "Building strong paragraphs",
        body: "Use **PEEL** for each main paragraph:\n\n| | |\n|---|---|\n| **P**oint | Clear topic sentence |\n| **E**vidence | an example, fact or experience |\n| **E**xplain | why it supports your view |\n| **L**ink | back to the question |\n\n**Counter-argument:** show you understand the other side, then answer it.\n*Some argue that new hotels create jobs. However, these jobs depend on clean beaches, which over-development would damage.*\n\n**Persuasive techniques** (use with judgement): rhetorical questions, a rule of three, direct address, a short emphatic sentence.\n\n**Connectives:** *Firstly, Furthermore, In addition, On the other hand, Nevertheless, Consequently, In conclusion.*\n\n**Conclusion:** restate your position in fresh words and leave the reader with a strong final thought; do not add new arguments."
      }
    ],
    facts: [
      {
        name: "Argumentative essay",
        note: "Takes one clear side and persuades."
      },
      {
        name: "Discursive essay",
        note: "Weighs both sides fairly, then concludes."
      },
      {
        name: "PEEL",
        note: "Point, Evidence, Explain, Link."
      },
      {
        name: "Counter-argument",
        note: "State the opposing view fairly, then rebut it with a reason."
      }
    ],
    quiz: [
      {
        q: "What does the first E in PEEL stand for?",
        options: [
          "Ending",
          "Evidence",
          "Emotion",
          "Essay"
        ],
        answer: 1,
        why: "Point, Evidence, Explain, Link."
      },
      {
        q: "“Discuss the advantages and disadvantages of online learning.” What kind of essay is this?",
        options: [
          "Narrative",
          "Descriptive",
          "Discursive",
          "Argumentative only"
        ],
        answer: 2,
        why: "It asks you to weigh both sides."
      },
      {
        q: "Which connective introduces an opposing point?",
        options: [
          "Furthermore",
          "In addition",
          "Consequently",
          "On the other hand"
        ],
        answer: 3,
        why: "“On the other hand” signals a contrast."
      },
      {
        q: "What should a conclusion NOT do?",
        options: [
          "Introduce a brand-new argument",
          "Restate your position",
          "Leave a strong final thought",
          "Link back to the title"
        ],
        answer: 0,
        why: "New arguments belong in the body, where they can be developed."
      }
    ],
    written: {
      prompt: "“Young people spend too much time on screens.” Write an argumentative essay giving your views (about 350–450 words).",
      outline: "Clear position stated in the introduction; at least three developed PEEL paragraphs with examples; one counter-argument fairly stated and rebutted; range of connectives; persuasive devices used with control; formal register; conclusion restates the view without new points; accurate grammar and spelling."
    },
    cards: [
      [
        "Argumentative vs discursive",
        "One side vs both sides weighed."
      ],
      [
        "PEEL",
        "Point, Evidence, Explain, Link."
      ],
      [
        "How to handle the other side",
        "State it fairly, then rebut it."
      ],
      [
        "What a conclusion should avoid",
        "New arguments."
      ]
    ]
  },
  {
    id: "grammar-g10",
    grade: 10,
    title: "Accurate grammar for examinations",
    summary: "Fixing the errors that cost the most marks: sentence boundaries, agreement, tenses, apostrophes and commonly confused words.",
    sections: [
      {
        title: "Sentence boundaries and agreement",
        body: "**Comma splice:** two complete sentences joined only by a comma.\n- ❌ *It was raining, we stayed inside.*\n- ✅ *It was raining, so we stayed inside.* / *It was raining. We stayed inside.* / *It was raining; we stayed inside.*\n\n**Fragment:** a group of words without a main verb or complete idea.\n- ❌ *Because the bus was late.* ✅ *We missed assembly because the bus was late.*\n\n**Subject–verb agreement:** find the real subject.\n- *The box of mangoes **is** heavy.* (the box is)\n- *Each of the students **has** a tablet.* (each = one)\n- *Neither Ravi nor his sisters **are** coming.* (verb agrees with the nearer subject)\n\n**Pronouns:** make it clear who *he*, *she* or *they* refers to, and use *I* as a subject, *me* as an object: *Priya and **I** went*; *between you and **me***."
      },
      {
        title: "Tenses, apostrophes and confused words",
        body: "**Tense consistency:** do not slip between past and present in a story.\n- ❌ *She opened the door and sees a stranger.* ✅ *…and saw a stranger.*\n\n**Past perfect** for an earlier past: *By the time we arrived, the film **had started**.*\n\n**Apostrophes:**\n- Possession: *Leena's bag* (one owner), *the girls' room* (plural owner)\n- Omission: *don't*, *it's* (= it is)\n- **its** (belonging to it) has **no** apostrophe: *The dog wagged its tail.*\n- Never use an apostrophe to make a plural: *mangoes*, not *mango's*\n\n**Commonly confused:**\n\n| | |\n|---|---|\n| their / there / they're | belonging to them / place / they are |\n| affect / effect | verb / noun (usually) |\n| lose / loose | misplace / not tight |\n| fewer / less | countable / uncountable |"
      }
    ],
    facts: [
      {
        name: "Comma splice",
        note: "Two sentences joined by a comma alone; fix with a full stop, semicolon or conjunction."
      },
      {
        name: "Subject–verb agreement",
        note: "The verb agrees with the real subject: “The box of mangoes is…”; “Each … has…”."
      },
      {
        name: "Its / it's",
        note: "Its = belonging to it; it's = it is or it has."
      },
      {
        name: "Fewer / less",
        note: "Fewer with things you can count; less with amounts you cannot."
      }
    ],
    quiz: [
      {
        q: "Which sentence is correct?",
        options: [
          "The list of names are long.",
          "The list of names is long.",
          "The list of names were long.",
          "The list of names be long."
        ],
        answer: 1,
        why: "The subject is “list” (singular), so “is”."
      },
      {
        q: "Which sentence contains a comma splice?",
        options: [
          "I was tired, so I slept.",
          "I was tired; I slept.",
          "I was tired, I slept early.",
          "Because I was tired, I slept."
        ],
        answer: 2,
        why: "Two full sentences are joined by a comma alone."
      },
      {
        q: "Choose the correct word: “There were ___ people at the beach today.”",
        options: [
          "less",
          "lesser",
          "least",
          "fewer"
        ],
        answer: 3,
        why: "People can be counted, so “fewer”."
      },
      {
        q: "Which is correct?",
        options: [
          "The school changed its timetable.",
          "The school changed it's timetable.",
          "The school changed its' timetable.",
          "The school changed it timetable."
        ],
        answer: 0,
        why: "Possessive “its” has no apostrophe."
      }
    ],
    written: {
      prompt: "Correct the errors in this paragraph and explain each correction briefly: “Yesterday me and Kavi goes to the market, it was very crowded. There was less people than usual on the bus but the driver lost it's way. Each of the passengers were annoyed.”",
      outline: "“Kavi and I went” (subject pronoun; past tense). Comma splice after “market”: full stop or “, and”/semicolon. “fewer people” (countable). “its way” (possessive, no apostrophe). “Each of the passengers was annoyed” (each is singular). One mark per error found and correctly explained."
    },
    cards: [
      [
        "Fix for a comma splice",
        "Full stop, semicolon, or comma + conjunction."
      ],
      [
        "It's =",
        "It is (or it has)."
      ],
      [
        "“Each of the boys ___ ready.”",
        "is"
      ],
      [
        "Affect or effect (verb)?",
        "Affect."
      ]
    ]
  },
  {
    id: "speech-article-g10",
    grade: 10,
    title: "Speeches and articles",
    summary: "Writing for a listening audience or a newspaper or magazine reader, with the right features and register.",
    sections: [
      {
        title: "Writing a speech",
        body: "A **speech** is written to be **heard**, so it must be clear and engaging for listeners.\n\n**Features:**\n- **Greeting the audience:** *Good morning, Principal, teachers and fellow students.*\n- **Direct address:** *you*, *we*, *all of us*.\n- **Signposting:** *My first point is…*, *Finally…* (listeners cannot re-read).\n- **Rhetorical questions:** *How many of us really walk to school?*\n- **Rule of three:** *cleaner, safer and healthier*.\n- **Repetition** of a key phrase for emphasis.\n- **Closing:** a call to action and *Thank you for listening.*\n\n**Register:** usually formal but warm; adjust for the audience (a school assembly is different from a national youth forum).\n\n**Example opening:** *Imagine a school where every plastic bottle is refilled, not thrown away. That school could be ours by next term.*"
      },
      {
        title: "Writing an article",
        body: "An **article** is written for a **school magazine, newspaper or website**.\n\n**Features:**\n- A **headline** that is short and catchy: *Cleaner Beaches Start With Us*\n- Optional **subheading** to explain: *Students lead a weekend clean-up at Flic en Flac*\n- An **opening paragraph** that answers the main questions: who, what, where, when, why.\n- **Paragraphs** with clear topics; quotations from people involved: *“We filled thirty bags in two hours,” said Zoé.*\n- A **conclusion** that looks ahead or invites readers to act.\n\n**Speech vs article:**\n\n| Speech | Article |\n|---|---|\n| heard | read |\n| greeting and thanks | headline and subheading |\n| more repetition and signposting | more facts, quotations |\n| “you” and “we” | often third person |\n\nIn the exam, the **task** tells you the audience and purpose: re-read it and use every bullet point given."
      }
    ],
    facts: [
      {
        name: "Speech features",
        note: "Greeting, direct address, signposting, rhetorical questions, rule of three, call to action, thanks."
      },
      {
        name: "Article features",
        note: "Headline, optional subheading, opening that answers who/what/where/when/why, paragraphs, quotations."
      },
      {
        name: "Audience and purpose",
        note: "Decide who will hear or read the piece and why, and choose register to match."
      }
    ],
    quiz: [
      {
        q: "Which feature belongs to a speech rather than an article?",
        options: [
          "A headline",
          "A subheading",
          "Greeting the audience at the start",
          "A byline"
        ],
        answer: 2,
        why: "Speeches open by addressing the listeners."
      },
      {
        q: "Why is signposting useful in a speech?",
        options: [
          "It makes the speech longer",
          "It replaces paragraphs",
          "It adds humour",
          "Listeners cannot re-read, so they need to know where the speech is going"
        ],
        answer: 3,
        why: "Signposting helps listeners follow the structure."
      },
      {
        q: "What should the opening paragraph of a news article do?",
        options: [
          "Answer who, what, where, when and why",
          "Thank the readers",
          "Give the writer's whole life story",
          "Repeat the headline exactly"
        ],
        answer: 0,
        why: "The opening gives readers the key facts quickly."
      },
      {
        q: "“Cleaner, safer and healthier” is an example of:",
        options: [
          "a rhetorical question",
          "the rule of three",
          "a simile",
          "a headline"
        ],
        answer: 1,
        why: "Three linked words grouped for emphasis."
      }
    ],
    written: {
      prompt: "Your school wants to reduce plastic waste. Write the speech you will give at assembly to persuade students to bring reusable bottles. Include: the problem, two practical ideas, and how students will benefit (about 300–400 words).",
      outline: "Greeting of the audience; clear statement of purpose; problem explained with an example; two practical ideas developed; benefits to students; speech features (direct address, rhetorical question, rule of three, signposting); call to action and thanks; formal but warm register; accurate language."
    },
    cards: [
      [
        "How does a speech end?",
        "Call to action, then thank the audience."
      ],
      [
        "Five Ws of an article opening",
        "Who, what, where, when, why."
      ],
      [
        "Rule of three",
        "Three linked words or ideas for emphasis."
      ]
    ]
  },
  {
    id: "formal-letter-g10",
    grade: 10,
    title: "Formal letters and reports",
    summary: "Writing clear, polite formal letters and well-organised reports with headings and recommendations.",
    sections: [
      {
        title: "The formal letter",
        body: "**Layout (one common style):**\n- Your address (top right) and the date\n- The recipient's title and address (left)\n- **Salutation:** *Dear Sir or Madam,* (name unknown) or *Dear Mr Ramdin,* (name known)\n- **Subject line** (optional): *Re: Lighting at the bus stop*\n- **Body** in paragraphs\n- **Closing:** *Yours faithfully,* (after *Dear Sir or Madam*) or *Yours sincerely,* (after a name)\n- Signature and full name\n\n**Paragraph plan:**\n1. Why you are writing.\n2–3. Details: the problem, evidence, effects.\n4. What you would like to happen, and thanks.\n\n**Register:** polite and formal: no contractions (*do not*, not *don't*), no slang. Even a complaint stays calm: *I would be grateful if you could…*"
      },
      {
        title: "The report",
        body: "A **report** gives information and recommendations to someone who must make a decision (a principal, a council, a club committee).\n\n**Structure:**\n- **Title** (and *To / From / Date* if asked)\n- **Introduction:** purpose of the report and how information was gathered (*I surveyed 60 students…*)\n- **Findings** under clear **subheadings**\n- **Recommendations:** what should be done, linked to the findings\n- **Conclusion**\n\n**Style:** formal, objective, mostly third person. Use facts and figures: *Two-thirds of students (40 of 60) said the canteen queue was too long.* Check figures: 40 ÷ 60 = ⅔ ✓.\n\n**Useful phrases:** *The purpose of this report is to…*, *It was found that…*, *It is recommended that…*\n\nA letter speaks **to** someone; a report is **organised for** someone to scan quickly, so headings matter."
      }
    ],
    facts: [
      {
        name: "Yours faithfully / sincerely",
        note: "Faithfully after “Dear Sir or Madam”; sincerely after a named person."
      },
      {
        name: "Formal register",
        note: "No contractions or slang; polite, calm and clear."
      },
      {
        name: "Report structure",
        note: "Title, introduction (purpose and method), findings with subheadings, recommendations, conclusion."
      },
      {
        name: "Recommendations",
        note: "Practical actions that follow directly from the findings."
      }
    ],
    quiz: [
      {
        q: "Your letter starts “Dear Sir or Madam”. How should it end?",
        options: [
          "Yours sincerely",
          "Best wishes",
          "Yours faithfully",
          "Love from"
        ],
        answer: 2,
        why: "“Yours faithfully” goes with an unnamed recipient."
      },
      {
        q: "Which sentence suits a formal letter?",
        options: [
          "I'm really fed up with the noise!",
          "The noise is driving us mad, honestly.",
          "Sort out the noise ASAP.",
          "I would be grateful if the noise could be reduced after 10 pm."
        ],
        answer: 3,
        why: "It is polite, calm and has no contractions or slang."
      },
      {
        q: "What makes a report different from a letter?",
        options: [
          "It uses headings so it can be scanned quickly",
          "It has no recommendations",
          "It is always informal",
          "It must be written in the first person"
        ],
        answer: 0,
        why: "Reports are organised with headings for a decision-maker."
      },
      {
        q: "45 of 60 students surveyed want a longer lunch break. What fraction is that?",
        options: [
          "⅔",
          "¾",
          "⅗",
          "⅘"
        ],
        answer: 1,
        why: "45 ÷ 60 = ¾."
      }
    ],
    written: {
      prompt: "The bus stop outside your school has no shelter and no lighting. Write a formal letter to the District Council explaining the problem and what you would like done. Include: who is affected, when the problems are worst, and two requests (about 250–350 words).",
      outline: "Correct layout (addresses, date, salutation, subject line, “Yours faithfully” or matching closing); opening states purpose; problem explained (rain, heat, darkness in winter evenings), who is affected; two clear requests (shelter, lighting); polite formal register with no contractions; logical paragraphs; thanks and closing."
    },
    cards: [
      [
        "Closing after “Dear Mrs Lee”",
        "Yours sincerely."
      ],
      [
        "Sections of a report",
        "Introduction, findings, recommendations, conclusion."
      ],
      [
        "Contractions in a formal letter?",
        "Avoid them: write “do not”, not “don't”."
      ],
      [
        "Useful report phrase for advice",
        "“It is recommended that…”"
      ]
    ]
  },
  {
    id: "reading-fiction-g10",
    grade: 10,
    title: "Reading fiction closely",
    summary: "Analysing character, setting and atmosphere in prose, and writing about a writer's choices with evidence.",
    sections: [
      {
        title: "Character, setting and atmosphere",
        body: "When reading fiction, ask what the writer wants us to **think and feel**.\n\n**Character** is revealed through:\n- **actions**: *She tore up the letter without opening it.*\n- **speech**: what and how they speak\n- **description**: appearance, posture\n- **other characters' reactions**\n\n**Setting** is where and when the story happens. It often reflects mood: a storm during a crisis, sunshine at a reunion.\n\n**Atmosphere** is the feeling the reader gets: tense, peaceful, eerie, joyful. It is built from **word choice**, **sentence length** and **details**.\n\n*The corridor stretched ahead, dim and silent, apart from the slow drip of water somewhere in the dark.*\n→ an **eerie, tense** atmosphere: “dim”, “silent”, the isolated sound and the unknown “somewhere in the dark”."
      },
      {
        title: "Writing about the writer's choices",
        body: "Use **PQE**: **Point – Quotation – Explain the effect**.\n\n**Example:** *The writer presents the grandmother as strong. She “gripped the hoe as if the earth owed her a debt”. The verb “gripped” suggests firm determination, and the simile makes her work seem like a battle she intends to win, so we admire her toughness.*\n\n**Good habits:**\n- Embed **short** quotations in your own sentence.\n- Zoom in on **one word** and its connotations.\n- Say what the reader **feels or understands** because of it.\n- Use precise terms (verb, simile, contrast) only when you also explain the effect: naming a technique alone earns little.\n\n**Useful phrases:** *suggests, implies, emphasises, creates a sense of, makes the reader feel…*\n\nAvoid vague comments such as *it makes it more interesting*; say **how** and **why**."
      }
    ],
    facts: [
      {
        name: "Characterisation",
        note: "Revealed through actions, speech, description and how others react."
      },
      {
        name: "Atmosphere",
        note: "The mood the reader feels, built from word choice, sentence length and details."
      },
      {
        name: "PQE",
        note: "Point, Quotation, Explain the effect on the reader."
      },
      {
        name: "Technique and effect",
        note: "Naming a device is not enough; explain what it makes the reader think or feel."
      }
    ],
    quiz: [
      {
        q: "What does PQE stand for?",
        options: [
          "Plan, Quote, End",
          "Point, Question, Example",
          "Paragraph, Quote, Evaluate",
          "Point, Quotation, Explain"
        ],
        answer: 3,
        why: "Make a point, support it with a quotation, explain its effect."
      },
      {
        q: "“The house crouched at the end of the lane.” What atmosphere does “crouched” create?",
        options: [
          "Threatening or secretive",
          "Cheerful and welcoming",
          "Busy and noisy",
          "Calm and open"
        ],
        answer: 0,
        why: "Crouching suggests something hiding or ready to spring."
      },
      {
        q: "Which comment on a quotation is strongest?",
        options: [
          "It is a simile.",
          "The simile suggests he is trapped, which makes us pity him.",
          "It makes the story more interesting.",
          "The writer uses good words."
        ],
        answer: 1,
        why: "It names the device and explains the effect on the reader."
      },
      {
        q: "Which is NOT a usual way a writer reveals character?",
        options: [
          "Speech",
          "Actions",
          "The page number",
          "Other characters' reactions"
        ],
        answer: 2,
        why: "Page numbers tell us nothing about a character."
      }
    ],
    written: {
      prompt: "Read this extract: “Jean waited at the edge of the quay long after the last boat had come in. The sky darkened, the gulls fell silent, and still he stared at the empty sea, twisting his father's old cap in his hands.” How does the writer create a sense of worry? Refer to at least three details and explain their effect.",
      outline: "Point about waiting “long after the last boat” (someone has not returned); darkening sky and silent gulls create an ominous, lonely atmosphere; “stared at the empty sea” stresses absence; “twisting” the cap shows anxiety through action; “father's” cap hints at who is missing. Each detail quoted briefly and its effect explained (PQE)."
    },
    cards: [
      [
        "PQE",
        "Point, Quotation, Explain the effect."
      ],
      [
        "Four ways character is revealed",
        "Actions, speech, description, others' reactions."
      ],
      [
        "Atmosphere",
        "The mood or feeling a passage creates."
      ]
    ]
  },
  {
    id: "planning-time",
    grade: 10,
    title: "Planning and timing in the exam",
    summary: "Dividing your time by marks, planning quickly, and leaving time to check, so every question gets a fair attempt.",
    sections: [
      {
        title: "Dividing your time",
        body: "**Rule:** spend time in proportion to the **marks**.\n\nCheck the time printed on your paper and the marks for each section, then work out a rough timetable **before** you start.\n\n**Example:** a 2-hour paper (120 minutes) with two tasks worth 30 marks each:\n- 5 minutes reading the whole paper\n- about 55 minutes for each task (including planning)\n- 5 minutes for a final check\n\nA quick way: **minutes per mark** = time available ÷ total marks. In this example, 110 working minutes ÷ 60 marks ≈ 1.8 minutes per mark, so a 10-mark question deserves about 18 minutes.\n\n**Write your finishing times** next to each question on the paper (e.g. 10:00, 10:55) and glance at the clock as you go. If a question overruns, **move on**: the first marks on the next question are easier to gain than the last marks on this one."
      },
      {
        title: "Planning quickly and checking",
        body: "**Planning a composition (about 5 minutes):**\n- Underline key words in the title or task.\n- Jot a **spider diagram** or **numbered list** of paragraph ideas.\n- Decide your opening line and ending.\n- For directed tasks, tick off each **bullet point** in the question as you plan it.\n\nA plan saves time: you will not stop mid-essay wondering what comes next.\n\n**Checking (last 5 minutes):**\n- Sentence endings: comma splices, missing full stops.\n- Agreement and tense slips.\n- Spellings of words you often get wrong (*their/there*, *definitely*, *environment*).\n- Have you answered **every** part, and kept within the word guide?\n\nCross out neatly with a single line; examiners read corrections."
      }
    ],
    facts: [
      {
        name: "Time by marks",
        note: "Minutes per mark = working time ÷ total marks; give each question time in proportion to its marks."
      },
      {
        name: "Plan",
        note: "About 5 minutes per composition: key words, paragraph list, opening and ending."
      },
      {
        name: "Check",
        note: "Leave a few minutes for sentence boundaries, agreement, tense and spelling."
      },
      {
        name: "Overrunning",
        note: "Move on; the first marks of a new question are easier to win than the last marks of an old one."
      }
    ],
    quiz: [
      {
        q: "You have 90 working minutes for 60 marks. How long should a 20-mark question take?",
        options: [
          "20 minutes",
          "30 minutes",
          "45 minutes",
          "60 minutes"
        ],
        answer: 1,
        why: "90 ÷ 60 = 1.5 minutes per mark; 20 × 1.5 = 30 minutes."
      },
      {
        q: "What should you do if one question is taking far too long?",
        options: [
          "Keep going until it is perfect",
          "Start the paper again",
          "Move on and return later if there is time",
          "Leave the exam"
        ],
        answer: 2,
        why: "Moving on secures easier marks elsewhere."
      },
      {
        q: "Why plan a composition before writing?",
        options: [
          "Planning gets extra marks on its own",
          "It makes the essay shorter",
          "Examiners only read plans",
          "You will not stop mid-essay unsure what comes next"
        ],
        answer: 3,
        why: "A plan keeps the writing organised and saves time."
      },
      {
        q: "Which is a sensible checking task in the last five minutes?",
        options: [
          "Fixing comma splices and spelling",
          "Rewriting the whole essay",
          "Starting a new composition",
          "Adding a new paragraph of fresh ideas"
        ],
        answer: 0,
        why: "Quick accuracy checks are the best use of a few minutes."
      }
    ],
    written: {
      prompt: "A paper lasts 1 hour 45 minutes and has three questions worth 10, 20 and 30 marks. You want 5 minutes to read at the start and 10 minutes to check at the end. (a) How many working minutes are left? (b) Work out how long to spend on each question. (c) Explain two ways you will use your 10 minutes of checking.",
      outline: "(a) 105 − 5 − 10 = 90 minutes. (b) 90 ÷ 60 marks = 1.5 minutes per mark: 15, 30 and 45 minutes. (c) Any two sensible checks, e.g. sentence boundaries and comma splices; subject–verb agreement and tense; spelling of common errors; every bullet point answered."
    },
    cards: [
      [
        "Minutes per mark",
        "Working time ÷ total marks."
      ],
      [
        "How long to plan a composition?",
        "About 5 minutes."
      ],
      [
        "What to write next to each question?",
        "Your planned finishing time."
      ]
    ]
  },
  {
    id: "revision-g10-english",
    grade: 10,
    title: "Year revision: Paper 1 and 2 practice",
    summary: "Bringing together the year's writing and reading skills, with checklists and mixed practice for both papers.",
    sections: [
      {
        title: "Writing paper checklist",
        body: "**Before writing:**\n- What **type** of text? (story, description, argument, letter, report, speech, article)\n- Who is the **audience** and what is the **purpose**?\n- Which **register**: formal or informal?\n\n**Quick reminders by type:**\n\n| Type | Must have |\n|---|---|\n| Narrative | clear structure, show don't tell, strong ending |\n| Descriptive | senses, imagery, mood, little plot |\n| Argumentative | clear position, PEEL, counter-argument |\n| Formal letter | layout, polite tone, matching closing |\n| Report | headings, findings, recommendations |\n| Speech | greeting, direct address, call to action |\n| Article | headline, five Ws, quotations |\n\n**Accuracy** is marked in every task: sentence boundaries, agreement, tense, apostrophes and spelling."
      },
      {
        title: "Reading paper checklist",
        body: "**Comprehension:**\n- Read the question twice; underline the command word (*explain*, *identify*, *in your own words*).\n- Use the marks as a guide to the number of points.\n- For inference: idea + evidence.\n- For language: quotation + effect.\n\n**Summary:**\n- Identify only the points the question asks for.\n- Leave out examples, repetition and opinions.\n- Write in your own words, in continuous prose, within the word limit.\n\n**Vocabulary:**\n- Give a meaning that fits **this** context, and test it in the sentence.\n\n**Revision routine for the holidays:** one reading passage and one short writing task each week, timed. Mark your work against the checklists above, and keep a list of your **own** frequent errors to check first in the exam."
      }
    ],
    facts: [
      {
        name: "Audience, purpose, register",
        note: "Identify all three before any writing task."
      },
      {
        name: "Comprehension",
        note: "Command word, marks as a guide, idea + evidence, quotation + effect."
      },
      {
        name: "Summary",
        note: "Relevant points only, own words, continuous prose, within the word limit."
      },
      {
        name: "Personal error list",
        note: "Keep a list of your own frequent mistakes and check for them first."
      }
    ],
    quiz: [
      {
        q: "Which feature is essential in a report but not in a story?",
        options: [
          "Dialogue",
          "A climax",
          "Headings and recommendations",
          "A first-person narrator"
        ],
        answer: 2,
        why: "Reports are organised under headings and end with recommendations."
      },
      {
        q: "What should a summary leave out?",
        options: [
          "The main points asked for",
          "Your own words",
          "Continuous prose",
          "Examples and repetition"
        ],
        answer: 3,
        why: "Summaries keep only the relevant main points."
      },
      {
        q: "“Explain the effect of the word ‘lurking’.” What should your answer include?",
        options: [
          "What the word suggests and how it makes the reader feel",
          "A dictionary definition only",
          "A synonym only",
          "The number of letters in the word"
        ],
        answer: 0,
        why: "Language questions need meaning plus effect."
      },
      {
        q: "A letter begins “Dear Ms Gopal”. Which closing matches?",
        options: [
          "Yours faithfully",
          "Yours sincerely",
          "Cheers",
          "From your friend"
        ],
        answer: 1,
        why: "A named recipient takes “Yours sincerely”."
      }
    ],
    written: {
      prompt: "Choose ONE: (a) Write an article for your school magazine titled “What I Learned This Year”, or (b) Write a story that ends with the words “…and that was when everything changed.” Write about 350–450 words. Then list three errors you checked for at the end.",
      outline: "(a) Headline, engaging opening, paragraphs with clear topics, specific examples, suitable register, strong close. Or (b) clear structure leading to the given ending, show-don't-tell, varied sentences, consistent tense and viewpoint. Both: accurate grammar, spelling and punctuation; list of three sensible checks (e.g. comma splices, agreement, apostrophes)."
    },
    cards: [
      [
        "Three questions before any writing task",
        "Audience? Purpose? Register?"
      ],
      [
        "Inference answer formula",
        "Idea + evidence."
      ],
      [
        "Language answer formula",
        "Quotation + effect."
      ],
      [
        "Summary must be written in…",
        "Your own words, continuous prose."
      ]
    ]
  }
];
