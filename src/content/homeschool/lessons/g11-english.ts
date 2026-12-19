import type { HsLesson } from "../types";

// Grade 11 english: the full year, one lesson per unit of the year plan, in order.

export const g11English: HsLesson[] = [
  {
    id: "directed-writing",
    grade: 11,
    title: "Directed and discursive writing",
    summary: "Writing for a given audience and purpose: letters, reports, speeches and balanced essays.",
    sections: [
      {
        title: "Audience, purpose, form",
        body: "Before writing, decide:\n- **Audience**: who is reading? (headteacher, friend, newspaper readers)\n- **Purpose**: inform, persuade, argue, describe, advise?\n- **Form**: letter, report, speech, article, email.\n\n**Formal letter**: your address, date, recipient's address, *Dear Sir/Madam*, clear paragraphs, *Yours faithfully* (name unknown) or *Yours sincerely* (name known).\n\n**Report**: title, headings, an introduction, findings, recommendations, neutral tone.\n\n**Speech**: greet the audience, use direct address (*you*), rhetorical questions, a memorable ending."
      },
      {
        title: "The discursive essay",
        body: "A **discursive** essay looks at **both sides** before reaching a conclusion.\n\n1. **Introduction**: explain the issue and why it matters.\n2. **Arguments for** (two paragraphs, each with evidence).\n3. **Arguments against** (two paragraphs).\n4. **Conclusion**: weigh the arguments and give your reasoned view.\n\nUse a formal tone, avoid slang, vary sentence openings, and link paragraphs: *On the other hand, Admittedly, Nevertheless, Taking everything into account*."
      }
    ],
    facts: [
      {
        name: "Yours faithfully / sincerely",
        note: "Faithfully when you don't know the name (Dear Sir/Madam); sincerely when you do."
      },
      {
        name: "Discursive essay",
        note: "Presents both sides before a reasoned conclusion."
      },
      {
        name: "Audience and purpose",
        note: "Decide who you write for and why before choosing tone and form."
      }
    ],
    quiz: [
      {
        q: "A letter starting “Dear Sir” should end:",
        options: [
          "Yours sincerely",
          "Yours faithfully",
          "Love from",
          "Cheers"
        ],
        answer: 1,
        why: "Name unknown: Yours faithfully."
      },
      {
        q: "A discursive essay:",
        options: [
          "argues one side only",
          "presents both sides then concludes",
          "tells a story",
          "describes a place"
        ],
        answer: 1,
        why: "It discusses both sides."
      },
      {
        q: "Which form uses headings?",
        options: [
          "Speech",
          "Report",
          "Story",
          "Diary"
        ],
        answer: 1,
        why: "Reports use headings."
      },
      {
        q: "Which phrase introduces a counter-point?",
        options: [
          "Furthermore",
          "On the other hand",
          "In addition",
          "Firstly"
        ],
        answer: 1,
        why: "It signals the other side."
      }
    ],
    written: {
      prompt: "“Homework should be abolished for secondary school students.” Write a discursive essay of 350 to 450 words.",
      outline: "Introduction framing the issue; at least two arguments for and two against with examples; formal tone; varied linking; reasoned conclusion; accurate grammar, punctuation and paragraphing; within word range."
    },
    cards: [
      [
        "Three questions before writing",
        "Audience? Purpose? Form?"
      ],
      [
        "Features of a speech",
        "Greeting, direct address, rhetorical questions, memorable ending."
      ],
      [
        "Structure of a discursive essay",
        "Intro, arguments for, arguments against, reasoned conclusion."
      ]
    ]
  },
  {
    id: "language-analysis",
    grade: 11,
    title: "Analysing a writer's use of language",
    summary: "How to explain the effect of words and images in a passage, as Cambridge papers ask.",
    sections: [
      {
        title: "What examiners want",
        body: "Questions like *“Explain how the writer creates a sense of danger”* need you to:\n\n1. **Select** short, precise quotations (a word or phrase, not whole sentences).\n2. **Identify** the technique if there is one (metaphor, verb choice, contrast, sentence length).\n3. **Explain the effect**: what it suggests, what picture it creates, how it makes the reader feel.\n\nFocus on **connotations**: the ideas and feelings a word carries beyond its dictionary meaning. *“The waves* ***clawed*** *at the boat”*: *clawed* suggests a wild animal attacking, making the sea seem alive and vicious."
      },
      {
        title: "Building a strong answer",
        body: "- Zoom in on **single words**: why *crept* and not *walked*?\n- Comment on **sentence structure**: short sentences build tension; lists can suggest chaos or abundance.\n- Avoid vague comments like *“it makes the reader want to read on”* or *“it creates a picture in your mind”* without saying **what** picture.\n- Link back to the question every time.\n\n*The writer describes the market as “a* ***boiling*** *pot of colour and noise”. The metaphor suggests the market is hot, crowded and bubbling with energy, conveying how overwhelming it feels.*"
      }
    ],
    facts: [
      {
        name: "Connotation",
        note: "The ideas and feelings a word suggests beyond its literal meaning."
      },
      {
        name: "Short quotations",
        note: "Quote the key word or phrase, not whole sentences."
      },
      {
        name: "Effect",
        note: "Say what the language suggests and how the reader is meant to feel."
      }
    ],
    quiz: [
      {
        q: "Which comment is strongest?",
        options: [
          "It is a good word.",
          "It makes you want to read on.",
          "“Crept” suggests secrecy and fear, as if the character dreads being heard.",
          "It is a verb."
        ],
        answer: 2,
        why: "It explains the precise effect."
      },
      {
        q: "Short sentences often:",
        options: [
          "slow the reader down calmly",
          "build tension or shock",
          "show boredom",
          "have no effect"
        ],
        answer: 1,
        why: "They create pace and tension."
      },
      {
        q: "What is a connotation?",
        options: [
          "A dictionary definition",
          "The feelings and ideas a word suggests",
          "A spelling rule",
          "A type of sentence"
        ],
        answer: 1,
        why: "Connotations go beyond the literal meaning."
      },
      {
        q: "How long should a quotation usually be?",
        options: [
          "A whole paragraph",
          "A few key words",
          "Two sentences",
          "None needed"
        ],
        answer: 1,
        why: "Short, precise quotations."
      }
    ],
    written: {
      prompt: "Write your own paragraph (about 100 words) describing a busy bus station in Port Louis. Then choose two phrases from your paragraph and explain the effect of the words you chose, as an examiner would want.",
      outline: "Vivid descriptive paragraph with deliberate word choices; two analyses each quoting a short phrase, naming a technique where relevant, and explaining connotations and effect on the reader."
    },
    cards: [
      [
        "Three steps in a language answer",
        "Select a quotation, identify the technique, explain the effect."
      ],
      [
        "Connotations of “clawed”",
        "An attacking animal: wild, violent, dangerous."
      ],
      [
        "Effect of a list",
        "Can suggest abundance, chaos or overwhelming detail."
      ]
    ]
  },
  {
    id: "summary-g11",
    grade: 11,
    title: "Summary under exam conditions",
    summary: "Selecting the right points quickly, turning them into a concise paragraph in your own words, and keeping to the word limit in the time allowed.",
    sections: [
      {
        title: "Reading the task, then the passage",
        body: "In Grade 10 you learned what a summary is. In the exam the challenge is doing it **well and quickly**.\n\n**Step 1: Read the question first** and underline the **focus**. *Summarise the reasons why young people in Mauritius are choosing to cycle to school* is not the same as *Summarise the problems cyclists face*.\n\n**Step 2: Read the relevant part of the passage** (the question often names the paragraphs). Underline only material that answers the focus.\n\n**Step 3: Number the points in the margin.** Aim to find more points than you think you need; the mark scheme usually lists more than the maximum.\n\n**What to skip:**\n- examples and anecdotes (*my neighbour Ravi, for instance…*)\n- statistics, unless the figure *is* the point\n- repetition and rhetorical questions\n- the writer's jokes and asides\n\n**Timing guide:** spend about a quarter of the time reading and selecting, half writing, and the rest checking and counting words."
      },
      {
        title: "Writing it concisely",
        body: "**Use your own words as far as possible.** Copying long phrases shows less understanding. Keep only technical words that have no easy synonym.\n\n**Techniques that save words:**\n\n| Passage | Your summary |\n|---|---|\n| *buses, vans, taxis and the Metro* | public transport |\n| *in the event that it should rain* | if it rains |\n| *it is a fact that cycling is cheap; it also costs nothing to park* | cycling is cheap and parking is free |\n\n**Write in continuous prose** unless the task asks for notes. Link points with short connectives: *also, moreover, however, as a result, because*.\n\n**Do not** add your opinion, a title, or an introduction such as *This passage is about…* Start straight with the first point.\n\n**Word limit:** if you go well over, the examiner may stop reading and points after the limit earn nothing. Count in fives or tens and write the total at the end if asked."
      },
      {
        title: "A worked example",
        body: "**Question:** Summarise the advantages of cycling to school, as described in the passage.\n\n**Points found:**\n1. It costs nothing to run.\n2. It is quicker than the bus in heavy traffic.\n3. Pupils arrive alert after exercise.\n4. It produces no fumes.\n5. Pupils gain independence.\n6. It reduces congestion around school gates.\n\n**Weak answer (copies, includes examples):** *The passage says that cycling is good because, as Priya says, she saves Rs 1 200 a month which she can spend on books…*\n\n**Strong answer:** *Cycling is free and often quicker than the bus in traffic. Pupils who cycle arrive more alert because of the exercise and become more independent. It also causes no pollution and eases congestion near schools.* (37 words, six points)\n\nNotice: every sentence carries **two points**, and nothing is wasted."
      }
    ],
    facts: [
      {
        name: "Question focus",
        note: "Underline exactly what the summary must cover; only points on that focus earn marks."
      },
      {
        name: "Own words",
        note: "Paraphrase the passage; keep only technical words with no easy synonym."
      },
      {
        name: "Word limit",
        note: "Keep within the limit; content beyond it may not be credited."
      },
      {
        name: "Concise writing",
        note: "Generalise lists, cut repetition and examples, and combine two points in one sentence."
      }
    ],
    quiz: [
      {
        q: "What should you read first in a summary task?",
        options: [
          "The last paragraph",
          "The title of the passage",
          "The question",
          "The word limit only"
        ],
        answer: 2,
        why: "The question tells you which points are relevant."
      },
      {
        q: "Which is the most concise version of “in the event that the bus is late”?",
        options: [
          "if the bus is late",
          "when it happens that the bus is late",
          "in case of the bus being late",
          "should it be the case that the bus is late"
        ],
        answer: 0,
        why: "Four words carry the same meaning."
      },
      {
        q: "Which of these belongs in a summary?",
        options: [
          "A personal opinion",
          "An anecdote about a named person",
          "A rhetorical question",
          "A main point that answers the focus"
        ],
        answer: 3,
        why: "Only relevant main points earn marks."
      },
      {
        q: "How should a summary usually begin?",
        options: [
          "“This passage is about…”",
          "Straight away with the first point",
          "With a title",
          "With a quotation"
        ],
        answer: 1,
        why: "An introduction wastes words and earns no marks."
      }
    ],
    written: {
      prompt: "Imagine a passage about a beach clean-up at Flic en Flac that describes these benefits: the beach looks cleaner for visitors; turtles and fish are protected from plastic; volunteers meet new people; children learn about pollution; local businesses gain customers; the village feels proud. In no more than 50 words of continuous prose, summarise the benefits of the clean-up.",
      outline: "At least five of the six benefits; own words; continuous prose with linking words; no examples, opinions or introduction; within 50 words. Sample: The clean-up made the beach more attractive to visitors and protected sea life from plastic. Volunteers made friends, children learned about pollution, nearby businesses gained trade and residents felt proud of their village."
    },
    cards: [
      [
        "Three things to leave out of a summary",
        "Examples, repetition, your opinion."
      ],
      [
        "Generalise “trains, buses and taxis”",
        "Public transport."
      ],
      [
        "Format unless told otherwise",
        "Continuous prose."
      ]
    ]
  },
  {
    id: "comprehension-g11",
    grade: 11,
    title: "Comprehension: inference and writer's purpose",
    summary: "Reading between the lines, explaining what a writer implies, and identifying why a text was written and how it tries to affect the reader.",
    sections: [
      {
        title: "Inference: reading between the lines",
        body: "**Retrieval** questions ask what the text *says*. **Inference** questions ask what it *suggests* without stating it.\n\n*Kavi glanced at the clock for the third time and tapped his pen against the desk.*\n\nThe text never says Kavi is impatient, but we **infer** it from the evidence: he keeps checking the time and fidgets.\n\n**How to answer an inference question:**\n1. Find the **clue** (a detail, word or action).\n2. Say what it **suggests** (a feeling, attitude or situation).\n3. Use **your own words**, unless asked to quote.\n\n**Signal words in questions:** *suggest, imply, what impression, how do you know, why might*.\n\n**Common mistake:** retelling the passage. *He looked at the clock and tapped his pen* only repeats the text; it gets no marks for inference. *He is impatient and wants the lesson to end* explains the meaning."
      },
      {
        title: "Writer's purpose and viewpoint",
        body: "Every text has a **purpose**: to **inform**, **persuade**, **entertain**, **describe**, **advise** or **argue**. Many have more than one.\n\n| Clue | Likely purpose |\n|---|---|\n| facts, figures, neutral tone | inform |\n| emotive words, direct address (*you*), rhetorical questions | persuade |\n| imperative verbs (*check, avoid*), steps | advise |\n| vivid imagery, story, suspense | entertain or describe |\n\n**Viewpoint:** what does the writer think? Look for **evaluative words**: *sadly, sensible, reckless, remarkable*. A writer who calls a new hotel *a concrete scar on the coastline* clearly opposes it.\n\n**Bias:** a text that gives only one side, chooses loaded words, or leaves out inconvenient facts is **biased**.\n\n**Answering purpose questions:** name the purpose, then support it with evidence: *The writer wants to persuade readers to save water, using the direct question “Would you waste what your grandchildren will need?” to make readers feel responsible.*"
      }
    ],
    facts: [
      {
        name: "Inference",
        note: "Working out what the text suggests from clues, rather than what it states directly."
      },
      {
        name: "Writer's purpose",
        note: "Why the text was written: to inform, persuade, entertain, describe, advise or argue."
      },
      {
        name: "Evaluative language",
        note: "Words that reveal the writer's opinion, e.g. reckless, sadly, remarkable."
      },
      {
        name: "Bias",
        note: "A one-sided presentation using loaded words or leaving out other views."
      }
    ],
    quiz: [
      {
        q: "“Leena slammed her bag on the table and did not say a word.” What can we infer?",
        options: [
          "Leena is tired of school",
          "Leena is upset or angry",
          "The bag is heavy",
          "Leena is shy"
        ],
        answer: 1,
        why: "Slamming and silence are clues to anger or upset."
      },
      {
        q: "Which feature most suggests a text is meant to persuade?",
        options: [
          "A table of dates",
          "Numbered steps",
          "Neutral, factual tone",
          "Direct questions to “you” and emotive words"
        ],
        answer: 3,
        why: "Direct address and emotive language are persuasive techniques."
      },
      {
        q: "A writer calls a new road “a reckless waste of public money”. What is the writer's viewpoint?",
        options: [
          "Strongly against the road",
          "In favour of the road",
          "Neutral",
          "Unsure"
        ],
        answer: 0,
        why: "“Reckless” and “waste” are strongly negative evaluative words."
      },
      {
        q: "Which answer shows inference rather than retelling?",
        options: [
          "“He looked at the clock.”",
          "“The clock was on the wall.”",
          "“He is anxious to leave.”",
          "“It was three o'clock.”"
        ],
        answer: 2,
        why: "It explains what the detail suggests about him."
      }
    ],
    written: {
      prompt: "Read this extract: “The new car park was finished in record time. Where once forty old banyan trees shaded the square, three hundred vehicles now bake in the sun. The council calls it progress.” (a) What is the writer's attitude to the car park? (b) Give two pieces of evidence and explain how each shows this attitude. (c) What is the effect of the final sentence?",
      outline: "(a) Disapproving or critical. (b) Contrast between “shaded” trees and cars that “bake”, suggesting loss of something pleasant; “forty old banyan trees” stresses what was destroyed; “once” suggests nostalgia. Each explained. (c) The short final sentence is ironic: the writer doubts that this is progress and mocks the council's claim."
    },
    cards: [
      [
        "Inference in three steps",
        "Find the clue, say what it suggests, use your own words."
      ],
      [
        "Six purposes of a text",
        "Inform, persuade, entertain, describe, advise, argue."
      ],
      [
        "Signal words for inference questions",
        "Suggest, imply, what impression, how do you know."
      ]
    ]
  },
  {
    id: "composition-g11",
    grade: 11,
    title: "Choosing and planning the composition",
    summary: "Choosing the composition title that suits you, and planning a clear, well-shaped piece in the first minutes of the exam.",
    sections: [
      {
        title: "Choosing the right title",
        body: "The composition section usually offers a choice of **descriptive**, **narrative** and **argumentative or discursive** titles. Follow the length stated on the paper (often around 350–500 words).\n\n**Choose the title for which you can:**\n- think of a clear plan in **two minutes**\n- use **varied, precise vocabulary**\n- write with control from start to end\n\n**Do not** choose a title just because you wrote something similar before. Adapting a memorised essay to a different title usually drifts **off the task**, and relevance matters.\n\n| Type | What it needs |\n|---|---|\n| Descriptive | sensory detail, a clear focus, little or no plot |\n| Narrative | a shaped story with a turning point and an ending that fits |\n| Argumentative | a clear view supported by reasons and examples |\n| Discursive | both sides weighed, then a conclusion |\n\nUnderline the **key words** of the title. *Describe a market as it closes for the day* needs the **closing**, not the whole day."
      },
      {
        title: "Planning in five minutes",
        body: "A short plan saves time later and gives your writing a shape.\n\n**Narrative plan (5 boxes):**\n1. **Opening**: a hook (action, dialogue or a striking detail)\n2. **Build-up**: characters and setting\n3. **Problem or turning point**\n4. **Climax**\n5. **Resolution**: link back to the opening if you can\n\n**Descriptive plan:** choose a **viewpoint** and a **movement** through time or space, e.g. the Port Louis market from 4 pm (crowded) to 6 pm (empty), one paragraph per stage, each with a different sense.\n\n**Argumentative plan:** introduction with your view → three reasons (one per paragraph, each with an example) → answer one counter-argument → conclusion.\n\nWrite the plan as **brief notes**, not full sentences. Tick off each point as you write it."
      },
      {
        title: "Openings and endings",
        body: "**Strong openings:**\n- *Action*: *The lights went out just as Zoé reached the top step.*\n- *Dialogue*: *“Don't open it,” said Jean, but it was too late.*\n- *A vivid detail*: *Steam curled from the dholl puri stall into the cool morning air.*\n- *A bold statement* (argument): *Plastic bags have no place on an island that lives from its lagoons.*\n\n**Weak openings:** *One day I woke up…*; *In this essay I will write about…*\n\n**Strong endings:**\n- return to an image from the opening (a **circular** ending)\n- a short reflective sentence\n- a clear restatement of your view, with a final reason or call to action\n\n**Avoid** *…and then I woke up and it was all a dream*: it cancels the story.\n\nPlan the ending **before** you begin, so the whole piece leads towards it."
      }
    ],
    facts: [
      {
        name: "Choosing a title",
        note: "Pick the one you can plan quickly and write with precise vocabulary and control, not a memorised essay."
      },
      {
        name: "Narrative structure",
        note: "Opening, build-up, turning point, climax, resolution."
      },
      {
        name: "Relevance",
        note: "Every paragraph must answer the exact title, including its key words."
      },
      {
        name: "Circular ending",
        note: "Returning to an image or idea from the opening to give a sense of completeness."
      }
    ],
    quiz: [
      {
        q: "Which is the best reason to choose a composition title?",
        options: [
          "It is the first one on the paper",
          "It is the shortest title",
          "You once wrote an essay with a similar title",
          "You can plan it quickly and write about it with control"
        ],
        answer: 3,
        why: "A clear plan and controlled writing earn the most marks."
      },
      {
        q: "Which opening is strongest?",
        options: [
          "One day I woke up early.",
          "The lights went out just as Zoé reached the top step.",
          "In this story I will tell you about a scary night.",
          "It was a normal day."
        ],
        answer: 1,
        why: "It starts with action and creates suspense."
      },
      {
        q: "What does a descriptive composition mainly need?",
        options: [
          "A complicated plot",
          "Arguments for and against",
          "Sensory detail and a clear focus",
          "Lots of dialogue"
        ],
        answer: 2,
        why: "Description builds a picture rather than telling a story."
      },
      {
        q: "Why is “and then I woke up and it was a dream” a weak ending?",
        options: [
          "It cancels the story and feels like a shortcut",
          "It is too long",
          "It uses the past tense",
          "It has no dialogue"
        ],
        answer: 0,
        why: "It undoes everything that happened and shows no real ending was planned."
      }
    ],
    written: {
      prompt: "Choose ONE title and write a full plan (not the composition): (a) “Describe a busy market as it closes for the day.” (b) “Write a story that begins with a power cut.” (c) “Young people spend too much time on their phones. Do you agree?” Your plan should show paragraph-by-paragraph content, your opening sentence and your final sentence.",
      outline: "Plan matches the chosen type: (a) time or space movement, one sense or stage per paragraph, focus on closing; (b) five-stage structure with a turning point and a planned ending linked to the power cut; (c) clear view, three reasons with examples, one counter-argument answered, conclusion. Opening sentence is engaging; final sentence fits and avoids clichés."
    },
    cards: [
      [
        "Five parts of a narrative plan",
        "Opening, build-up, turning point, climax, resolution."
      ],
      [
        "Two weak openings to avoid",
        "“One day…” and “In this essay I will…”"
      ],
      [
        "How long to spend planning",
        "About five minutes."
      ]
    ]
  },
  {
    id: "register",
    grade: 11,
    title: "Tone, register and audience",
    summary: "Matching formality, vocabulary and tone to the reader and purpose, and keeping it consistent from start to finish.",
    sections: [
      {
        title: "Register: formal and informal",
        body: "**Register** is the level of formality in your language. It depends on the **audience** (who reads) and the **purpose** (why you write).\n\n| Feature | Formal | Informal |\n|---|---|---|\n| Contractions | *I do not, it is* | *I don't, it's* |\n| Vocabulary | *obtain, assist, numerous* | *get, help, loads of* |\n| Sentences | complete, often complex | shorter, can be fragments |\n| Address | *Dear Sir/Madam*, *Yours faithfully* | *Hi Mila*, *See you soon* |\n| Tone | polite, measured | chatty, personal |\n\n**Examples:**\n- To the Minister: *I am writing to express my concern about the condition of the road to our school.*\n- To a friend: *You won't believe how bad the road to school has got!*\n\nA school magazine article for students sits **in between**: lively and direct, but still in correct standard English with no slang."
      },
      {
        title: "Tone and keeping it consistent",
        body: "**Tone** is the attitude your writing conveys: serious, enthusiastic, concerned, humorous, respectful, urgent.\n\nThe same message can be written in different tones:\n- *Concerned:* *I am worried that the library will close before the exams.*\n- *Urgent:* *Unless action is taken this week, the library will close before the exams.*\n- *Polite request:* *Would it be possible to keep the library open until the exams?*\n\n**Keep the register consistent.** Examiners notice slips such as a formal letter that suddenly says *Anyway, that's all from me!*\n\n**Directed writing tasks** say who you are, who you are writing to and why. Before writing, note:\n1. **Audience:** e.g. the hotel manager\n2. **Purpose:** e.g. complain and ask for a refund\n3. **Form:** e.g. formal email\n4. **Tone:** e.g. firm but polite\n\nIn French-influenced or Kreol-influenced English, watch out for overly familiar forms (*Hello Sir*) and translated phrases that sound odd in formal English."
      }
    ],
    facts: [
      {
        name: "Register",
        note: "The level of formality, chosen to suit the audience and purpose."
      },
      {
        name: "Tone",
        note: "The attitude the writing conveys, e.g. concerned, enthusiastic, urgent."
      },
      {
        name: "Formal features",
        note: "No contractions or slang, precise vocabulary, complete sentences, polite address."
      },
      {
        name: "Consistency",
        note: "Keep the same register from the opening to the closing."
      }
    ],
    quiz: [
      {
        q: "Which sentence is most suitable for a letter to a company?",
        options: [
          "I would be grateful if you could refund my payment.",
          "Give me my money back now.",
          "Hey, can I get a refund?",
          "Refund pls!"
        ],
        answer: 0,
        why: "It is polite, complete and formal."
      },
      {
        q: "What is the formal equivalent of “loads of”?",
        options: [
          "lots of",
          "a bunch of",
          "numerous",
          "tons of"
        ],
        answer: 2,
        why: "“Numerous” is formal; the others are informal."
      },
      {
        q: "A school magazine article for students should be:",
        options: [
          "full of slang",
          "lively but in correct standard English",
          "as formal as a legal document",
          "written in note form"
        ],
        answer: 1,
        why: "It should engage students without becoming careless."
      },
      {
        q: "Which slip breaks the register of a formal letter?",
        options: [
          "Yours faithfully",
          "I am writing to inform you",
          "I look forward to your reply",
          "Anyway, that's all from me!"
        ],
        answer: 3,
        why: "It is chatty and informal."
      }
    ],
    written: {
      prompt: "Your school's Wi-Fi has not worked for two weeks. Write two short pieces (about 80 words each): (a) an email to the Rector asking for the problem to be fixed; (b) a message to a friend about the same problem. Then write two sentences explaining the main differences in register between them.",
      outline: "(a) Formal: polite greeting (Dear Sir/Madam or Dear Rector), clear reason, effect on studies, polite request, formal closing, no contractions or slang. (b) Informal: chatty greeting, contractions, personal tone, maybe humour, informal sign-off. Explanation names at least two differences: vocabulary, contractions, greeting and closing, sentence length, tone."
    },
    cards: [
      [
        "Four questions before directed writing",
        "Audience? Purpose? Form? Tone?"
      ],
      [
        "Formal for “get”",
        "Obtain or receive."
      ],
      [
        "Register means…",
        "The level of formality."
      ]
    ]
  },
  {
    id: "error-correction",
    grade: 11,
    title: "Common errors and how to fix them",
    summary: "Spotting and correcting the grammar, punctuation and usage mistakes that cost the most marks in exam writing.",
    sections: [
      {
        title: "Grammar errors",
        body: "**Subject–verb agreement:** find the real subject.\n- ✗ *The list of names **are** on the board.* ✓ *The list … **is** on the board.* (the subject is *list*)\n- *Each of the students **has** a book.* (*each* is singular)\n\n**Tense consistency:** do not switch tense without a reason.\n- ✗ *She **walked** to the bus stop and **sees** her friend.* ✓ *…and **saw** her friend.*\n\n**Past perfect** for an earlier past: *When I arrived, the bus **had left**.*\n\n**Pronouns:** *between you and **me*** (not *I*); *Priya and **I** went* (not *me went*).\n\n**Errors influenced by French or Kreol:**\n\n| ✗ | ✓ |\n|---|---|\n| *I am here **since** three years.* | *I **have been** here **for** three years.* |\n| *We **discussed about** it.* | *We **discussed** it.* |\n| *She **explained me** the rule.* | *She **explained the rule to me**.* |\n| *an **information**, **advices*** | ***some** information, advice* |"
      },
      {
        title: "Punctuation and sentence errors",
        body: "**Comma splice:** two sentences joined only by a comma.\n- ✗ *It was raining, we stayed inside.*\n- ✓ *It was raining, **so** we stayed inside.* / *It was raining**;** we stayed inside.* / *It was raining. We stayed inside.*\n\n**Sentence fragment:** a group of words with no main verb or that cannot stand alone.\n- ✗ *Because the road was flooded.* ✓ *We were late because the road was flooded.*\n\n**Apostrophes:**\n- possession: *the girl's bag* (one girl), *the girls' bags* (more than one)\n- *it's* = it is; *its* = belonging to it: *The dog wagged **its** tail.*\n- never for plurals: ✗ *mango's for sale* ✓ *mangoes for sale*\n\n**Commonly confused words:** *their / there / they're*; *your / you're*; *affect* (verb) / *effect* (noun); *lose* / *loose*; *quiet* / *quite*; *advice* (noun) / *advise* (verb).\n\n**Checking routine:** leave five minutes at the end. Read for **one error type at a time**: first verbs, then full stops, then spellings."
      }
    ],
    facts: [
      {
        name: "Subject–verb agreement",
        note: "The verb agrees with the real subject: “The list of names is…”; “Each of them has…”."
      },
      {
        name: "Comma splice",
        note: "Two sentences joined by only a comma; fix with a full stop, semicolon or conjunction."
      },
      {
        name: "Its / it's",
        note: "Its = belonging to it; it's = it is or it has."
      },
      {
        name: "Present perfect with for/since",
        note: "“I have lived here for three years / since 2023”, not “I am here since…”."
      }
    ],
    quiz: [
      {
        q: "Which sentence is correct?",
        options: [
          "The box of mangoes are heavy.",
          "The box of mangoes were heavy.",
          "The box of mangoes is heavy.",
          "The box of mangoes be heavy."
        ],
        answer: 2,
        why: "The subject is “box”, which is singular."
      },
      {
        q: "Which sentence is correct?",
        options: [
          "I have lived in Rose-Hill for five years.",
          "I live in Rose-Hill since five years.",
          "I am living in Rose-Hill since five years.",
          "I lived in Rose-Hill since five years."
        ],
        answer: 0,
        why: "English uses the present perfect with “for” for a period up to now."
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
        why: "Two full sentences are joined only by a comma."
      },
      {
        q: "Choose the correct word: “The school changed ___ timetable.”",
        options: [
          "it's",
          "its",
          "its'",
          "it is"
        ],
        answer: 1,
        why: "“Its” shows possession; “it's” means “it is”."
      }
    ],
    written: {
      prompt: "Rewrite this paragraph correctly, then list each error you fixed and the rule behind it: “Yesterday me and Ravi goes to the beach at Mont Choisy. The water was very clear, we saw many fishes. Ravi explained me that the reef protect the lagoon. Its important to keep it's water clean.”",
      outline: "Corrected: “Yesterday Ravi and I went to the beach at Mont Choisy. The water was very clear, and we saw many fish. Ravi explained to me that the reef protects the lagoon. It's important to keep its water clean.” Errors: me → I (subject pronoun); goes → went (tense); comma splice fixed; fishes → fish (usual plural); explained me → explained to me; protect → protects (agreement); Its → It's; it's → its. At least six correctly identified with rules."
    },
    cards: [
      [
        "Fix: “We discussed about the plan.”",
        "We discussed the plan."
      ],
      [
        "Three ways to fix a comma splice",
        "Full stop, semicolon, or comma + conjunction."
      ],
      [
        "Affect or effect: “The rain will ___ the match.”",
        "Affect (verb)."
      ],
      [
        "Plural of “information”",
        "Information (uncountable): some information, pieces of information."
      ]
    ]
  },
  {
    id: "literature-g11",
    grade: 11,
    title: "Writing about a set text",
    summary: "Writing clear analytical paragraphs about a novel, play or poem, using evidence and explaining the writer's choices.",
    sections: [
      {
        title: "Knowing the text",
        body: "Whatever text you study, you need to know four things well:\n\n1. **Plot:** the key events in order. Make a one-page timeline.\n2. **Characters:** what each one is like, how they **change**, and how they relate to others. For each main character, learn **three short quotations**.\n3. **Themes:** the big ideas, such as family, ambition, injustice, growing up, belonging, power.\n4. **Context:** when and where the text was written or set, and how that shapes its ideas (for example, a story set in a colonial plantation society).\n\n**Revision tools:**\n- a **character card** for each person: traits, quotations, how they change\n- a **theme grid**: theme across the top, key moments down the side\n- short **quotation tests** with a parent: they read the start, you finish it\n\nKnow **who says** each quotation and **when** in the text, so you can use it in context."
      },
      {
        title: "The analytical paragraph",
        body: "Use a clear structure for each paragraph, such as **PEEL**:\n\n- **P**oint: a clear claim that answers the question.\n- **E**vidence: a short, embedded quotation or a precise reference.\n- **E**xplain: what the evidence shows, focusing on key **words** and the writer's **choices**.\n- **L**ink: back to the question, or to a wider theme or context.\n\n**Example (on a character's loneliness):**\n*The writer presents the old fisherman as isolated from the village. He sits “apart from the others, mending nets no one would use”. The word “apart” stresses physical distance, while the useless nets suggest his skills now have no value to anyone. This shows how change in the village has left older people behind, a central theme of the novel.*\n\n**Avoid:**\n- retelling the story (*Then he goes to the market and…*)\n- long quotations with no comment\n- *I think the writer is good*: judge the **effect**, not the quality."
      },
      {
        title: "Planning an essay answer",
        body: "**Read the question carefully.** *How does the writer present the relationship between Leena and her mother?* asks about **presentation** (the writer's methods), not just what happens.\n\n**Plan in five minutes:**\n1. Choose **three or four moments** from across the text: beginning, middle, end. This shows how things develop.\n2. For each, note a quotation and the point it makes.\n3. Decide your overall **argument** (e.g. *the relationship moves from conflict to understanding*).\n\n**Introduction:** two or three sentences giving your argument. No long background.\n\n**Main paragraphs:** one PEEL paragraph per moment, in text order.\n\n**Conclusion:** sum up how the relationship (or theme) develops and why it matters in the text as a whole.\n\nUse **present tense** for what happens in a text: *Leena argues with her mother*, not *argued*.\n\nRefer to the writer by surname and to the work by its title."
      }
    ],
    facts: [
      {
        name: "PEEL",
        note: "Point, Evidence, Explain, Link: a structure for analytical paragraphs."
      },
      {
        name: "Embedded quotation",
        note: "A short quotation built into your own sentence, not a long block."
      },
      {
        name: "Literary present",
        note: "Describe events in a text in the present tense."
      },
      {
        name: "Presentation questions",
        note: "“How does the writer present…” asks about methods and choices, not just plot."
      }
    ],
    quiz: [
      {
        q: "What does the first E in PEEL stand for?",
        options: [
          "Example of a story",
          "Evidence",
          "Ending",
          "Effect on the writer"
        ],
        answer: 1,
        why: "Point, Evidence, Explain, Link."
      },
      {
        q: "Which tense is normally used to write about events in a novel?",
        options: [
          "Future",
          "Past perfect",
          "Conditional",
          "Present"
        ],
        answer: 3,
        why: "We use the literary present: “Leena argues…”."
      },
      {
        q: "Which sentence is analysis rather than retelling?",
        options: [
          "The word “apart” stresses how cut off he is from the village.",
          "He sits apart from the others.",
          "Then he goes to the market.",
          "He mends the nets."
        ],
        answer: 0,
        why: "It explains the effect of the writer's word choice."
      },
      {
        q: "Why choose moments from the beginning, middle and end of a text?",
        options: [
          "To fill more pages",
          "Because examiners only read the ending",
          "To show how a character or theme develops",
          "To avoid using quotations"
        ],
        answer: 2,
        why: "Development across the text shows a full understanding."
      }
    ],
    written: {
      prompt: "Using any novel, play or short story you have studied (or a story you know well), write two PEEL paragraphs on: “How does the writer make one main character interesting to the reader?” Each paragraph must include a short quotation or precise reference.",
      outline: "Two paragraphs, each with a clear point about the character; short embedded quotation or precise reference; explanation of specific word or structural choices and their effect; link to the question or a theme; present tense; no plot retelling. Credit accurate knowledge of the chosen text."
    },
    cards: [
      [
        "Four things to know about a set text",
        "Plot, characters, themes, context."
      ],
      [
        "How long should a quotation be?",
        "Short: a few key words, embedded in your sentence."
      ],
      [
        "“How does the writer present…” means…",
        "Explain the writer's methods and their effects."
      ]
    ]
  },
  {
    id: "timed-writing",
    grade: 11,
    title: "Timed writing practice",
    summary: "Building the speed and stamina to plan, write and check a full piece of writing within exam time.",
    sections: [
      {
        title: "Splitting the time",
        body: "In the exam you will not have time to write a rough draft and copy it out. You must **plan once, write once, and check**.\n\n**A model split for a composition of about 400 words in 45 minutes:**\n\n| Stage | Time |\n|---|---|\n| Read titles, choose, underline key words | 3 min |\n| Plan | 5 min |\n| Write | 32 min |\n| Check and correct | 5 min |\n\nAdjust the times to the real paper, but keep the proportions.\n\n**Know your speed.** Time yourself writing neatly for 10 minutes and count the words. If you write about 120 words in 10 minutes, 400 words takes about 35 minutes. If you are slower, practise until you are not.\n\n**Word count shortcut:** count the words on three typical lines and take the average. Multiply by the number of lines you write."
      },
      {
        title: "Building speed and stamina",
        body: "**Week-by-week plan for the final term:**\n- **Weeks 1–2:** 15-minute bursts: one strong opening paragraph and plan to a given title.\n- **Weeks 3–4:** 30-minute pieces of about 250 words.\n- **Weeks 5–6:** full pieces at full exam length, under real time.\n- **Then:** one full paper each week, in one sitting.\n\n**Rules for practice:**\n- no phone, no dictionary, a clock on the table\n- write by hand, on lined paper, as in the exam\n- stop when time ends, even mid-sentence, then note how far you got\n\n**After each practice, a parent can check:**\n1. Did it answer the exact title?\n2. Is there a clear beginning, middle and end?\n3. Are there paragraphs?\n4. List the three most frequent errors.\n\nKeep the pieces in a folder so you can see your progress."
      },
      {
        title: "Checking well in five minutes",
        body: "**Checking is not re-reading for pleasure.** Read with a purpose:\n\n1. **Full stops:** does every sentence end properly? Fix comma splices.\n2. **Verbs:** consistent tense; subject–verb agreement.\n3. **Spellings** of words you know you often get wrong (keep a personal list).\n4. **Missing words:** reading slowly, as if aloud, catches *the* and *to* left out.\n\n**Making corrections neatly:** cross out with **one straight line** and write the correction above. Use an asterisk (*) to add a sentence at the end. Never use correction fluid if the exam rules forbid it.\n\n**If time runs out:** a short, clear concluding sentence is better than a long unfinished paragraph. Watch the clock so the ending is not rushed.\n\nRemember: accuracy is part of the mark. Ten careless errors fixed in five minutes can move a piece up a band."
      }
    ],
    facts: [
      {
        name: "Time split",
        note: "Choose and plan (about 15–20%), write (about 70%), check (about 10%)."
      },
      {
        name: "Plan once, write once",
        note: "There is no time for a full rough draft in the exam."
      },
      {
        name: "Checking order",
        note: "Full stops, verbs, personal spelling list, missing words."
      },
      {
        name: "Neat corrections",
        note: "One straight line through the error, correction written above."
      }
    ],
    quiz: [
      {
        q: "In a 45-minute composition, about how long should you spend writing?",
        options: [
          "10 minutes",
          "45 minutes",
          "20 minutes",
          "30–35 minutes"
        ],
        answer: 3,
        why: "Most of the time is for writing, after a short plan and before checking."
      },
      {
        q: "Why should you not write a full rough draft in the exam?",
        options: [
          "Examiners forbid planning",
          "There is not enough time to write it twice",
          "Rough drafts are marked lower",
          "It uses too much ink"
        ],
        answer: 1,
        why: "Copying out a draft takes time you need for writing and checking."
      },
      {
        q: "What is the best way to correct an error in the exam?",
        options: [
          "Scribble over it heavily",
          "Tear out the page",
          "Cross it out with one line and write the correction above",
          "Leave it and hope"
        ],
        answer: 2,
        why: "One neat line keeps the answer readable."
      },
      {
        q: "If time is almost up and your story is unfinished, what should you do?",
        options: [
          "Write a short, clear concluding sentence",
          "Start a new paragraph of action",
          "Write “ran out of time”",
          "Leave it mid-sentence"
        ],
        answer: 0,
        why: "A clear ending is better than an unfinished one."
      }
    ],
    written: {
      prompt: "Timed task (40 minutes): write a composition of about 350 words with the title “The Longest Day”. Spend the first five minutes on a written plan and the last five checking. At the end, write your word count and note the time you finished each stage.",
      outline: "Plan visible; piece relevant to the title (a story or description centred on a long day); clear structure and paragraphs; varied sentences and precise vocabulary; consistent tense; about 350 words; evidence of checking (neat corrections). Parent notes timing of each stage and the three most frequent errors."
    },
    cards: [
      [
        "How to measure your writing speed",
        "Write for 10 minutes, count the words."
      ],
      [
        "Four things to check",
        "Full stops, verbs, spellings, missing words."
      ],
      [
        "Out of time?",
        "Write a short, clear ending."
      ]
    ]
  },
  {
    id: "paper1-practice",
    grade: 11,
    title: "Paper 1 practice",
    summary: "Practising the writing paper: a directed writing task that uses given material, and a composition, with clear marking criteria.",
    sections: [
      {
        title: "What Paper 1 tests",
        body: "Paper 1 is the **writing** paper. It usually has two parts (check the current syllabus for exact marks and timings):\n\n1. **Directed writing:** you read short source material (an article, notes, an email, opinions) and use it to write a piece in a given **form** for a given **audience**: a letter, speech, article or report.\n2. **Composition:** you choose one title from several and write a descriptive, narrative or argumentative piece.\n\n**Marks are usually given for two things:**\n- **Content and structure:** relevance, ideas, development, organisation, awareness of audience\n- **Language:** accuracy, range of vocabulary and sentence structures, register\n\nSo a piece with good ideas but many errors loses marks, and so does an accurate piece that wanders off the task."
      },
      {
        title: "Directed writing: using the material",
        body: "**Read the task box first.** Note: **who** you are, **who** you write to, the **form**, the **purpose**, and the **bullet points** you must cover.\n\n**Then read the material** and highlight ideas that fit each bullet.\n\n**Do not copy** the material. **Select, develop and evaluate**:\n- *Select*: choose the relevant points.\n- *Develop*: add explanation, consequences or examples.\n- *Evaluate*: give your view on which points matter most and why.\n\n**Example bullet:** *Explain why the school garden project should continue.*\n- Material says: *students grew 40 kg of vegetables last year.*\n- Weak: *Students grew 40 kg of vegetables last year.*\n- Strong: *Last year we grew 40 kg of vegetables, which went straight to the canteen. That shows the project is not just a hobby: it saves money and puts fresh food on our plates.*\n\nCover **every bullet**, in roughly equal depth, and keep the register consistent."
      },
      {
        title: "Practising with a parent",
        body: "**Set up a mock:** quiet room, clock, lined paper, no phone.\n\n**Marking guide for a parent (score each from 1 to 5):**\n\n| Criterion | Look for |\n|---|---|\n| Task | all bullets covered; right form and audience |\n| Ideas | developed, not just listed; some evaluation |\n| Structure | clear paragraphs; logical order; good opening and ending |\n| Register | consistent and suitable |\n| Accuracy | few errors; correct punctuation and spelling |\n| Range | varied vocabulary and sentence openings |\n\n**After marking:** choose **one** improvement target for the next attempt, e.g. *develop each point with an example* or *fix comma splices*. One target at a time works better than ten.\n\nMix tasks: a formal letter one week, a speech the next, then an article, so no form is a surprise on the day."
      }
    ],
    facts: [
      {
        name: "Directed writing",
        note: "Use the given material to write in a set form for a set audience, covering every bullet point."
      },
      {
        name: "Select, develop, evaluate",
        note: "Choose relevant points, expand them, and judge their importance; do not copy the material."
      },
      {
        name: "Two marking areas",
        note: "Content and structure; language (accuracy, range, register)."
      },
      {
        name: "One target at a time",
        note: "After each practice, pick a single improvement to focus on next time."
      }
    ],
    quiz: [
      {
        q: "What should you read first in a directed writing task?",
        options: [
          "The task box with its bullet points",
          "The longest source text",
          "The composition titles",
          "The last line of the material"
        ],
        answer: 0,
        why: "The task tells you the audience, form and points to cover."
      },
      {
        q: "What is the main problem with copying sentences from the source material?",
        options: [
          "It is too short",
          "It is always inaccurate",
          "It shows no development or evaluation of the ideas",
          "It is too formal"
        ],
        answer: 2,
        why: "Marks reward selecting, developing and evaluating ideas."
      },
      {
        q: "A directed writing answer covers two of the three bullet points very well. What is the likely result?",
        options: [
          "Full marks for content",
          "Lower content marks for missing a bullet",
          "No marks at all",
          "Extra marks for depth"
        ],
        answer: 1,
        why: "Every bullet must be addressed."
      },
      {
        q: "Which pair of areas are writing pieces usually marked on?",
        options: [
          "Handwriting and length",
          "Spelling and titles",
          "Speed and neatness",
          "Content and structure; language"
        ],
        answer: 3,
        why: "These are the two main areas in the mark scheme."
      }
    ],
    written: {
      prompt: "Directed writing. Your school wants to stop the weekly lunchtime music club because of noise complaints. Material: 60 students attend; it helped three students win a regional competition; teachers in nearby rooms say it is noisy; it is the only club for students who do not play sport. Write a letter to the Rector (about 250 words) arguing that the club should continue, and suggesting one way to solve the noise problem.",
      outline: "Formal letter layout and register (Dear Sir/Madam or Dear Rector, Yours faithfully/sincerely as appropriate). Uses material: numbers attending, competition success, inclusion of non-sporty students; acknowledges noise complaints. Develops and evaluates points (e.g. why inclusion matters most). Proposes a practical solution (another room, soundproofing, fixed quiet times). Clear paragraphs, polite tone, accurate language."
    },
    cards: [
      [
        "Three verbs for using source material",
        "Select, develop, evaluate."
      ],
      [
        "Two parts of Paper 1",
        "Directed writing and composition."
      ],
      [
        "Five things in the task box",
        "Who you are, reader, form, purpose, bullets."
      ]
    ]
  },
  {
    id: "paper2-practice",
    grade: 11,
    title: "Paper 2 practice",
    summary: "Practising the reading paper: retrieval, own-words, vocabulary, language and summary questions on unseen passages.",
    sections: [
      {
        title: "What Paper 2 tests",
        body: "Paper 2 is the **reading** paper. You answer questions on unseen passages, usually one more factual and one more literary. Check the current syllabus for its exact sections and marks.\n\n**Question types you will meet:**\n\n| Type | What to do |\n|---|---|\n| Retrieval | find the fact; answer briefly |\n| Own words | explain the meaning without copying key words |\n| Inference | say what is suggested, with evidence |\n| Vocabulary | give the meaning of a word **as used in the passage** |\n| Language / writer's craft | quote short phrases and explain their effect |\n| Summary | select points on a focus and write concisely |\n\n**Marks guide length.** A [1] answer can be a phrase. A [3] answer needs three clear points or a point with full explanation."
      },
      {
        title: "Answering precisely",
        body: "**Own-words questions:** the examiner wants proof you understand. If the text says *the villagers were apprehensive*, writing *the villagers were apprehensive* earns nothing; *the villagers were worried about what might happen* earns the mark.\n\n**Vocabulary in context:** the meaning must fit the sentence. *The storm **abated** by morning* → *became less strong*. Test your answer by putting it back into the sentence.\n\n**Lifting:** copying a whole sentence in the hope that the answer is inside it usually loses the mark, because it shows no selection.\n\n**Quoting:** when a question says *quote* or *identify a phrase*, copy the **exact words**, kept short, in quotation marks.\n\n**Two-part questions:** answer both parts. If asked *what and why*, give both, ideally in separate sentences.\n\n**Check the line references:** answers must come from the lines named."
      },
      {
        title: "A practice routine",
        body: "**Each week:**\n1. Choose a passage of about 600–800 words: a newspaper feature, a travel piece, or an extract from a novel.\n2. A parent (or you, the day before) writes **eight questions** of the types above, with marks in brackets.\n3. Answer them in **35–40 minutes**.\n4. Mark against a list of acceptable points.\n\n**Record your results by question type:**\n\n| Week | Retrieval | Own words | Vocabulary | Language | Summary |\n|---|---|---|---|---|---|\n| 1 | 4/4 | 2/4 | 3/5 | 2/6 | 6/10 |\n\nThe table shows where to focus. In this example, **language** and **own words** need the most work.\n\n**Read widely** in the final months: editorials, feature articles and fiction. Notice how writers create effects; you will meet the same techniques in the exam."
      }
    ],
    facts: [
      {
        name: "Own words",
        note: "Explain the meaning without reusing the key words of the passage."
      },
      {
        name: "Vocabulary in context",
        note: "Give the meaning as used in the passage; test it by substituting it back into the sentence."
      },
      {
        name: "Lifting",
        note: "Copying whole sentences without selecting the answer usually earns no marks."
      },
      {
        name: "Marks guide length",
        note: "The number of marks shows how many points or how much explanation is needed."
      }
    ],
    quiz: [
      {
        q: "“The crowd was jubilant.” Which own-words answer is best?",
        options: [
          "The crowd was very happy and celebrating.",
          "The crowd was jubilant.",
          "The crowd was big.",
          "The crowd was jubilant and happy."
        ],
        answer: 0,
        why: "It explains the meaning without reusing the key word."
      },
      {
        q: "“By evening, the wind had abated.” What does “abated” mean here?",
        options: [
          "Grown stronger",
          "Changed direction",
          "Become noisy",
          "Become less strong"
        ],
        answer: 3,
        why: "Substituted back, “the wind had become less strong” makes sense."
      },
      {
        q: "A question is worth [3] marks. What does that usually mean?",
        options: [
          "Write one word",
          "Write a full page",
          "Give three points or a fully explained point",
          "Answer only if you have time"
        ],
        answer: 2,
        why: "Marks indicate how much is needed."
      },
      {
        q: "What is “lifting”?",
        options: [
          "Quoting a short phrase",
          "Copying whole sentences without selecting the answer",
          "Summarising the passage",
          "Reading the passage twice"
        ],
        answer: 1,
        why: "Lifting shows no selection or understanding."
      }
    ],
    written: {
      prompt: "Read: “The fishermen of Trou d'Eau Douce rose before dawn, as their fathers had done. But the catch was dwindling, and the younger men gazed more often at the hotels along the coast than at the open sea.” Answer: (a) Give the meaning of “dwindling” as used here. [1] (b) In your own words, explain what is happening to the fishing community. [2] (c) What does the phrase “gazed more often at the hotels” suggest about the younger men? [2]",
      outline: "(a) Becoming smaller or decreasing. (b) Fewer fish are being caught, and the tradition passed from father to son is at risk because the younger generation is losing interest. (c) They are thinking about jobs in tourism or a different life; “gazed” suggests longing or daydreaming; the hotels represent new opportunities replacing fishing."
    },
    cards: [
      [
        "Test a vocabulary answer by…",
        "Putting it back into the sentence."
      ],
      [
        "Quote vs own words",
        "Quote: exact short words. Own words: explain without the key words."
      ],
      [
        "Six Paper 2 question types",
        "Retrieval, own words, inference, vocabulary, language, summary."
      ]
    ]
  },
  {
    id: "revision-g11-english",
    grade: 11,
    title: "SC revision",
    summary: "A final revision plan for SC English: checklists for each question type, vocabulary building and last-week preparation.",
    sections: [
      {
        title: "Checklists by question type",
        body: "Use these as quick reminders before every practice paper.\n\n**Directed writing:** audience, purpose, form, tone; every bullet covered; material developed, not copied.\n\n**Composition:** title key words underlined; five-minute plan; strong opening; paragraphs; planned ending; varied sentences.\n\n**Comprehension:** read the line references; own words where asked; marks guide length; inference = clue + what it suggests.\n\n**Language questions:** short quotation → technique if any → precise effect linked to the question.\n\n**Summary:** focus underlined; points numbered; own words; continuous prose; no examples or opinion; within the word limit.\n\n**Accuracy:** full stops, agreement, tense, apostrophes, confused words.\n\nCopy these onto cards and keep them in your pencil case for the last month."
      },
      {
        title: "Vocabulary and style",
        body: "**Precise vocabulary** lifts writing more than long words do.\n\n| Instead of | Try |\n|---|---|\n| *very big* | vast, enormous, immense |\n| *said* | muttered, insisted, admitted |\n| *walked* | strolled, trudged, hurried |\n| *good* | valuable, impressive, generous (depending on meaning) |\n| *bad* | harmful, disappointing, careless |\n\n**Learn ten words a week** in context: write each in your own sentence. Choose words that suit **your** writing topics: the sea, weather, crowds, emotions, the environment, school life.\n\n**Sentence variety:**\n- start with an adverb: *Slowly, the tide crept in.*\n- start with a subordinate clause: *Although it was late, the market was still busy.*\n- use a short sentence for impact after longer ones: *Then silence.*\n\nDo not force difficult words where a simple one is clearer."
      },
      {
        title: "The last week",
        body: "**Five days before:**\n- one full timed paper each for Paper 1 and Paper 2\n- re-read your **mistakes list** and checklists\n\n**Two days before:**\n- light practice only: plans for three composition titles, not full essays\n- check the exam timetable, venue and start times\n\n**The day before:**\n- pack: pens (blue or black, and spares), pencil, ruler, watch (if allowed), national identity or exam card\n- sleep well; no all-night revision\n\n**In the exam room:**\n- read every instruction on the front cover\n- note the time each section should end\n- answer all the required questions; a guess can earn a mark, a blank cannot\n- keep five minutes for checking\n\nStay calm if a title looks hard: there is always a choice in the composition, and a careful plan will carry you through."
      }
    ],
    facts: [
      {
        name: "Language answer formula",
        note: "Short quotation, technique if any, precise effect linked to the question."
      },
      {
        name: "Precise vocabulary",
        note: "Choose the exact word for the meaning (trudged, strolled) rather than a long or vague one."
      },
      {
        name: "Sentence variety",
        note: "Vary openings and lengths: adverb starts, subordinate clauses, short sentences for impact."
      },
      {
        name: "No blanks",
        note: "Attempt every required question; a reasoned attempt can earn marks."
      }
    ],
    quiz: [
      {
        q: "Which is the most precise replacement for “walked slowly and tiredly”?",
        options: [
          "went",
          "trudged",
          "ran",
          "moved"
        ],
        answer: 1,
        why: "“Trudged” means walking slowly and heavily, as if tired."
      },
      {
        q: "What should you do two days before the exam?",
        options: [
          "Write five full essays",
          "Learn a new set text",
          "Stay up all night",
          "Light practice, such as plans, and check the timetable"
        ],
        answer: 3,
        why: "Light practice keeps skills fresh without exhaustion."
      },
      {
        q: "Which sentence opens with a subordinate clause?",
        options: [
          "Although it was late, the market was still busy.",
          "The market was busy.",
          "Then silence.",
          "Slowly, the tide crept in."
        ],
        answer: 0,
        why: "“Although it was late” is a subordinate clause."
      },
      {
        q: "You are unsure of an answer worth 2 marks. What should you do?",
        options: [
          "Leave it blank",
          "Write “don't know”",
          "Write a reasoned attempt",
          "Copy the whole paragraph"
        ],
        answer: 2,
        why: "A sensible attempt may earn marks; a blank cannot."
      }
    ],
    written: {
      prompt: "Write a one-page personal revision plan for the last four weeks before your SC English exam. Include: your two weakest question types and how you will improve them; a weekly timetable with at least three practice sessions; and a list of ten new words you will learn, each used in a sentence.",
      outline: "Two weaknesses identified honestly with specific strategies (e.g. own-words practice, error list); realistic weekly timetable with timed practice and marking; ten suitable words used correctly in sentences; clear layout. Parent checks the plan is specific and achievable."
    },
    cards: [
      [
        "Better than “said”",
        "Muttered, insisted, admitted, replied."
      ],
      [
        "Three ways to vary sentences",
        "Adverb start, subordinate clause start, short sentence for impact."
      ],
      [
        "Last thing before leaving the exam",
        "Check every answer and that no required question is blank."
      ]
    ]
  }
];
