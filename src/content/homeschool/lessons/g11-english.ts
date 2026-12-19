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
        body: "Before writing, decide:\n- **Audience**: who is reading? (headteacher, friend, newspaper readers)\n- **Purpose**: inform, persuade, argue, describe, advise?\n- **Form**: letter, report, speech, article, email.\n\n**Formal letter**: your address, date, recipient's address, *Dear Sir/Madam*, clear paragraphs, *Yours faithfully* (name unknown) or *Yours sincerely* (name known).\n\n**Report**: title, headings, an introduction, findings, recommendations, neutral tone.\n\n**Speech**: greet the audience, use direct address (*you*), rhetorical questions, a memorable ending.\n\n**Tone follows audience.** A letter to a newspaper editor about litter on the beach should sound **concerned and reasonable**, not angry; a speech to younger students can be **warm and encouraging**. Before writing, jot three words to describe the tone you want (e.g. *polite, firm, constructive*) and check your finished piece against them.\n\n**Paragraphing:** one main idea per paragraph, opened with a **topic sentence**. In a letter, the first paragraph says why you are writing and the last says what you want to happen next."
      },
      {
        title: "The discursive essay",
        body: "A **discursive** essay looks at **both sides** before reaching a conclusion.\n\n1. **Introduction**: explain the issue and why it matters.\n2. **Arguments for** (two paragraphs, each with evidence).\n3. **Arguments against** (two paragraphs).\n4. **Conclusion**: weigh the arguments and give your reasoned view.\n\nUse a formal tone, avoid slang, vary sentence openings, and link paragraphs: *On the other hand, Admittedly, Nevertheless, Taking everything into account*.\n\n**Making the conclusion count.** A strong conclusion does not just repeat; it **weighs** the arguments: *Although homework can be excessive, well-planned tasks of a reasonable length bring clear benefits, so it should be limited rather than abolished.* This shows judgement, which examiners reward.\n\n**Balance of space:** give each side roughly equal space, even if you disagree with one. Use a **personal but formal** voice in the conclusion only (*In my view…*)."
      },
      {
        title: "Formats in detail",
        body: "Each form has its own **conventions**. Using them shows the examiner you understand the task.\n\n| Form | Opening | Layout and features | Ending |\n|---|---|---|---|\n| **Formal letter** | *Dear Mr Ramdin* / *Dear Sir or Madam* | reason for writing in the first paragraph; one topic per paragraph | *Yours sincerely* / *Yours faithfully*, full name |\n| **Email (formal)** | clear subject line; *Dear Ms Li* | short paragraphs; polite requests | *Kind regards*, name |\n| **Report** | title; *To / From / Date / Subject* if asked | headings: Introduction, Findings, Recommendations; third person; neutral | a conclusion or list of recommendations |\n| **Article** | headline (and sub-heading) | engaging opening; lively but correct English; can address the reader | a memorable final line |\n| **Speech** | *Good morning, Rector, teachers and fellow students* | direct address, rhetorical questions, repetition, short punchy sentences | thank the audience |\n\n**Argumentative or discursive?**\n- A **discursive** essay weighs **both sides** fairly and reaches a conclusion at the end.\n- An **argumentative** essay takes **one side** from the start and defends it, dealing with the other side through **rebuttal**: *Some claim that homework is a burden. However, a well-planned task of thirty minutes builds the habits needed for the SC year.*\n\n**Persuasive techniques** to use with control (not all at once): rhetorical questions, the **rule of three** (*cheaper, cleaner and safer*), emotive language, facts and figures, expert opinion, direct address, and a call to action."
      },
      {
        title: "Worked examples",
        body: "**Model opening of a formal letter** (to the Municipal Council about broken street lights):\n\n> *Dear Sir or Madam,*\n> *I am writing on behalf of the residents of Avenue des Flamboyants to draw your attention to the street lights near the bus shelter, which have not worked for over a month. This has made the area unsafe for students and workers returning home after dark.*\n\nWhy it works: the **reason for writing** is clear in the first sentence; the tone is **polite and formal**; the second sentence explains **why it matters**.\n\n**Model discursive paragraph** (on abolishing homework):\n\n> *Supporters of homework argue that it builds independent study habits. A student who regularly revises at home learns to organise time without a teacher, a skill that becomes essential at university and work. Nevertheless, this benefit depends on the amount set: three hours a night can leave little time for rest, family or sport.*\n\nAnnotation: **topic sentence** names the argument; the second sentence **develops** it with an explanation; *Nevertheless* introduces a **balancing** point, which is what discursive writing needs.\n\n**Model speech opening:**\n\n> *Good morning, Rector, teachers and fellow students. How many of you can swim? On an island surrounded by lagoons, that question should not make anyone uncomfortable, yet for many of us it does.*\n\nFeatures: greeting the audience, a **direct question**, and a link to **local context** that makes the topic matter."
      },
      {
        title: "Common mistakes",
        body: "- **Ignoring the audience.** A letter to the Rector that sounds like a message to a friend loses marks for register.\n- **Missing a bullet point** in the task. Tick each one off in your plan.\n- **Listing points without developing them.** Each paragraph needs an explanation, an example or a consequence.\n- **A one-sided \"discursive\" essay.** If the title says *discuss*, give both sides fairly before concluding.\n- **Mixing letter endings**: *Dear Sir* … *Yours sincerely*. Match *faithfully* with an unknown name.\n- **A conclusion that adds a new argument.** The conclusion weighs what you have already said."
      },
      {
        title: "Exam tips",
        body: "- Spend the first minutes underlining **audience, purpose and form** in the question.\n- Plan **one paragraph per point**, with linking words ready: *Firstly, Furthermore, On the other hand, Admittedly, In conclusion*.\n- Keep to the suggested length; quality matters more than quantity.\n- Leave time to check the opening and closing conventions of your form."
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
      },
      {
        name: "Argumentative essay",
        note: "Takes one side throughout and answers the other side with rebuttal."
      },
      {
        name: "Report conventions",
        note: "Title, headings (introduction, findings, recommendations), neutral third-person tone."
      },
      {
        name: "Rule of three",
        note: "A list of three items for emphasis, e.g. cheaper, cleaner and safer."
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
      },
      {
        q: "A letter begins “Dear Mrs Ramdin”. How should it end?",
        options: [
          "Yours sincerely",
          "Yours faithfully",
          "Best wishes, see you!",
          "Kind regards, your friend"
        ],
        answer: 0,
        why: "When you know the person's name, end with Yours sincerely."
      },
      {
        q: "How does an argumentative essay differ from a discursive one?",
        options: [
          "It gives both sides equal space and decides at the end",
          "It takes one side throughout and rebuts the other",
          "It tells a story with a moral",
          "It has no conclusion"
        ],
        answer: 1,
        why: "Argumentative writing defends one view; discursive writing weighs both."
      },
      {
        q: "Which feature is expected in a newspaper article?",
        options: [
          "Yours faithfully",
          "To / From / Date headings",
          "A headline and an engaging opening",
          "A greeting to the audience"
        ],
        answer: 2,
        why: "Articles use a headline and try to hook the reader at once."
      },
      {
        q: "What is a rhetorical question?",
        options: [
          "A question the writer then answers in detail",
          "A question in a report heading",
          "A question that uses formal vocabulary",
          "A question asked for effect, not for an answer"
        ],
        answer: 3,
        why: "It makes the audience think and agree, without expecting a reply."
      },
      {
        q: "Which is the best topic sentence for a discursive paragraph?",
        options: [
          "Supporters of homework argue that it builds independent study habits.",
          "Homework is boring and everybody hates it.",
          "In this paragraph I will talk about homework.",
          "My friend Ravi never does his homework."
        ],
        answer: 0,
        why: "It states one clear argument in a formal, balanced way."
      },
      {
        q: "Which section usually ends a report?",
        options: [
          "Greeting",
          "Recommendations",
          "Headline",
          "Rhetorical question"
        ],
        answer: 1,
        why: "Reports end by suggesting what should be done."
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
      ],
      [
        "Argumentative vs discursive",
        "Argumentative: one side plus rebuttal. Discursive: both sides, then a conclusion."
      ],
      [
        "Rebuttal",
        "Stating the opposing view and showing why it is weaker."
      ],
      [
        "Headings in a report",
        "Introduction, Findings, Recommendations (or Conclusion)."
      ]
    ],
    practice: [
      {
        prompt: "The street lights near your bus stop have not worked for a month. Write the opening, first paragraph and closing of a formal letter (about 120 words) to the Municipal Council asking for them to be repaired.",
        outline: "Award marks for: correct salutation (Dear Sir or Madam) and matching close (Yours faithfully) with full name [1]; reason for writing stated in the first sentence [1]; the problem explained with at least one consequence (safety, students returning in the dark) [1]; a clear, polite request for action [1]; formal register throughout, no contractions or slang [1]."
      },
      {
        prompt: "Write a speech (350–450 words) to be given at your school assembly, arguing that every student should learn to swim before leaving secondary school.",
        outline: "Content and structure: greeting the audience and a hook [2]; at least three developed reasons, e.g. safety on an island with many beaches and lagoons, health and fitness, confidence and job opportunities [3]; a rebuttal of one objection (cost, time, lack of pools) [2]; a call to action and thanks to the audience [1]. Language: speech features used with control (direct address, rhetorical question, rule of three) [2]; accurate, varied sentences and suitable register [2]."
      }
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
        body: "Questions like *“Explain how the writer creates a sense of danger”* need you to:\n\n1. **Select** short, precise quotations (a word or phrase, not whole sentences).\n2. **Identify** the technique if there is one (metaphor, verb choice, contrast, sentence length).\n3. **Explain the effect**: what it suggests, what picture it creates, how it makes the reader feel.\n\nFocus on **connotations**: the ideas and feelings a word carries beyond its dictionary meaning. *“The waves* ***clawed*** *at the boat”*: *clawed* suggests a wild animal attacking, making the sea seem alive and vicious.\n\n**A useful sentence frame:** *The writer uses \"[quotation]\" to suggest… This makes the reader feel/see… because…*\n\nUse it as a scaffold at first, then vary it so your answer does not sound mechanical. The aim is always to explain **why this word, here**: what it adds that a plainer word would not."
      },
      {
        title: "Building a strong answer",
        body: "- Zoom in on **single words**: why *crept* and not *walked*?\n- Comment on **sentence structure**: short sentences build tension; lists can suggest chaos or abundance.\n- Avoid vague comments like *“it makes the reader want to read on”* or *“it creates a picture in your mind”* without saying **what** picture.\n- Link back to the question every time.\n\n*The writer describes the market as “a* ***boiling*** *pot of colour and noise”. The metaphor suggests the market is hot, crowded and bubbling with energy, conveying how overwhelming it feels.*\n\n**Explore more than one meaning.** Strong answers sometimes offer two readings: *\"Boiling\" suggests heat and crowding, but also a sense that tempers could boil over, hinting at tension in the market.* Use *perhaps* or *could also suggest* to show you are thinking.\n\n**Group effects:** if several words share a field (e.g. *clawed, hunted, prey*), point out the **pattern**: together they present the sea as a predator."
      },
      {
        title: "Techniques and their effects",
        body: "Naming a technique earns little by itself; the marks are for the **effect**. Use this table as a starting point, then make your comment **specific** to the passage.\n\n| Technique | Example | Possible effect |\n|---|---|---|\n| **Metaphor** | *the sun was a furnace* | stresses unbearable, punishing heat |\n| **Simile** | *the bus swayed like a tired elephant* | slow, heavy, clumsy movement |\n| **Personification** | *the wind whispered through the cane* | the setting seems alive, gentle or secretive |\n| **Powerful verb** | *the crowd surged* | force and speed, like a wave |\n| **Sibilance** | *silent, soft sand slipped* | a hushed, calm (or sinister) sound |\n| **Onomatopoeia** | *the rain drummed on the iron roof* | the reader hears the scene |\n| **Hyperbole** | *a million voices* | exaggerates noise or crowding |\n| **Contrast** | *bright hotels beside crumbling huts* | highlights inequality or change |\n| **Short sentence** | *Then silence.* | shock, suspense, a sudden stop |\n| **List** | *fish, spices, plastic toys, saris* | abundance or chaos |\n\n**Tone and atmosphere:** after looking at individual words, ask what **mood** they build together: threatening, peaceful, joyful, tense, nostalgic.\n\n**Useful verbs for your answers:** *suggests, implies, conveys, emphasises, evokes, highlights, creates a sense of*."
      },
      {
        title: "Worked examples",
        body: "**Extract (original):**\n*The cyclone arrived at midnight. It hurled itself against the shutters, howling like something wounded, and the old roof groaned under each blow. By dawn, the garden was a graveyard of broken branches.*\n\n**Question:** How does the writer show the power of the cyclone? [6]\n\n**Model answer:**\n- *\"Hurled itself\"* presents the cyclone as a living attacker deliberately throwing its whole body at the house, which suggests violent, uncontrollable force.\n- The simile *\"howling like something wounded\"* makes the wind sound both loud and desperate, so it seems dangerous and unpredictable, like an injured animal.\n- *\"Groaned under each blow\"* personifies the roof as a person in pain, showing that even the building is suffering and might give way; *\"each blow\"* suggests repeated, relentless attacks.\n- The metaphor *\"a graveyard of broken branches\"* links the damage to death, conveying how complete the destruction is by morning.\n- The short first sentence is blunt and ominous, as if the arrival cannot be stopped.\n\n**Why this scores well:** short quotations; the technique named only when useful; each comment explains a **specific** effect and links to **power**."
      },
      {
        title: "Common mistakes",
        body: "- **Feature-spotting**: *\"This is a simile.\"* with no effect explained.\n- **Vague effects**: *\"It makes the reader want to read on\"* or *\"It creates a picture\"*. Say **what** picture and **what** feeling.\n- **Quoting long sentences.** Pick the key words, then zoom in on one or two.\n- **Paraphrasing instead of analysing**: retelling what happens does not answer a *how* question.\n- **Ignoring the question focus**: if it asks about *danger*, every comment must link to danger.\n- **Writing about only one paragraph** when the question covers two. Spread your choices."
      },
      {
        title: "Exam tips",
        body: "- For a typical language question, choose **two or three phrases from each paragraph** named and comment on each.\n- Underline the focus word of the question (e.g. *fear*, *beauty*) and use it in your answer.\n- Explain both the **literal meaning** and the **connotation** when a word is unusual.\n- Use precise verbs: *suggests*, *emphasises*, *conveys*."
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
      },
      {
        name: "Metaphor",
        note: "Describes something as if it were something else (the sun was a furnace)."
      },
      {
        name: "Personification",
        note: "Gives human qualities to something that is not human (the wind whispered)."
      },
      {
        name: "Feature-spotting",
        note: "Naming a technique without explaining its effect; it earns few or no marks."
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
      },
      {
        q: "“The sun was a furnace.” Which technique is this?",
        options: [
          "Simile",
          "Onomatopoeia",
          "Metaphor",
          "Alliteration"
        ],
        answer: 2,
        why: "It says the sun is a furnace, without like or as."
      },
      {
        q: "“The wind whispered through the cane fields.” Which technique is this?",
        options: [
          "Hyperbole",
          "Simile",
          "Contrast",
          "Personification"
        ],
        answer: 3,
        why: "Whispering is a human action given to the wind."
      },
      {
        q: "What does the verb in “the traffic crawled through the city” suggest?",
        options: [
          "Very slow, frustrating movement",
          "Fast and dangerous driving",
          "A quiet, empty road",
          "Traffic that has stopped completely"
        ],
        answer: 0,
        why: "Crawling is slow movement close to the ground, suggesting frustration."
      },
      {
        q: "Why does “This is a metaphor.” earn few marks on its own?",
        options: [
          "Metaphors are never tested",
          "It names a technique but explains no effect",
          "It is too long",
          "It uses the wrong tense"
        ],
        answer: 1,
        why: "Marks are for explaining the effect of the writer's choices."
      },
      {
        q: "“Silent, soft sand slipped beneath our feet.” Which technique is this?",
        options: [
          "Simile",
          "Hyperbole",
          "Sibilance",
          "Personification"
        ],
        answer: 2,
        why: "The repeated s sounds create a hushed effect."
      },
      {
        q: "What is the tone of a piece of writing?",
        options: [
          "The number of paragraphs",
          "The tense the writer uses",
          "The length of the sentences only",
          "The attitude or feeling the writer conveys"
        ],
        answer: 3,
        why: "Tone is the writer's attitude, e.g. angry, joyful, nostalgic."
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
      ],
      [
        "Metaphor",
        "Saying something is something else, e.g. the sun was a furnace."
      ],
      [
        "Feature-spotting",
        "Naming a technique without explaining its effect."
      ],
      [
        "Verbs for analysis",
        "Suggests, implies, conveys, emphasises, evokes."
      ]
    ],
    practice: [
      {
        prompt: "Read: “The market woke slowly. Stallholders yawned behind pyramids of mangoes, and a radio crackled somewhere in the shadows.” Explain the effect of (a) “woke slowly” and (b) “pyramids of mangoes”.",
        outline: "(a) Personification: the market is like a person getting up, suggesting a sleepy, gradual, peaceful start to the day [2]. (b) Metaphor: the fruit is stacked high and neatly, suggesting abundance, care and an impressive display [2]. Award 1 mark only for naming a technique without an effect."
      },
      {
        prompt: "Read: “The bus lurched out of Port Louis in a cloud of black smoke. Inside, passengers were packed shoulder to shoulder, clutching bags, babies and baskets of vegetables. Every bump jolted through the seats. Then, suddenly, the sea appeared: wide, calm and impossibly blue.” Explain how the writer contrasts discomfort with relief. Refer to at least four words or phrases. [8]",
        outline: "Discomfort: “lurched” suggests sudden, jerky, uncomfortable movement [1–2]; “cloud of black smoke” suggests dirt and pollution [1]; “packed shoulder to shoulder” stresses crowding and lack of space [1–2]; the list “bags, babies and baskets” suggests clutter and chaos (alliteration adds to the busy feel) [1]; “jolted” conveys repeated shocks [1]. Relief: “suddenly” and the short clause mark a turning point [1]; “wide, calm and impossibly blue” (list of three; “impossibly” as hyperbole) conveys space, peace and almost unreal beauty, the opposite of the crowded bus [2]. Credit precise effects linked to the contrast; maximum 8."
      }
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
      },
      {
        title: "Paraphrasing practice",
        body: "**Own words** does not mean changing every word. It means showing you understand by **restating** the idea in a new way.\n\n| Passage | Own words |\n|---|---|\n| *Residents voiced considerable dissatisfaction* | Many people living there complained |\n| *The scheme proved prohibitively expensive* | The plan cost far too much |\n| *Attendance has risen markedly* | Many more people now come |\n| *Visitors are drawn by the unspoilt coastline* | Tourists come for the natural beaches |\n\n**Three ways to paraphrase:**\n1. **Synonyms** for key words (*dissatisfaction* → *complaints*).\n2. **Change the grammar**: turn a noun into a verb (*there was an increase in* → *it increased*).\n3. **Generalise** a list or several examples into one idea.\n\n**Counting words quickly:** count the words in two typical lines of your handwriting, find the average per line, then multiply by the number of lines. Write the total at the end only if the paper asks for it."
      },
      {
        title: "Worked examples",
        body: "**Passage (original, extract):** *Since the community garden opened in Rose-Hill, older residents who once spent their days alone now meet every morning to water the beds. Children from the nearby school visit weekly and have learned to grow chillies, tomatoes and brèdes. The vegetables are shared, so families spend less at the market. The once-empty plot, which had attracted rubbish and stray dogs, is now tidy and green.*\n\n**Task:** Summarise the benefits of the community garden. (No more than 40 words.)\n\n**Step 1: points**\n1. Lonely older people now have company.\n2. Children learn to grow food.\n3. Families save money on food.\n4. An untidy, neglected space has become attractive.\n\n**Step 2: model summary (36 words):**\n*The garden gives isolated older residents company and children the chance to learn how to grow food. Sharing the vegetables reduces families' food costs, and a neglected, dirty plot has become clean and attractive.*\n\n**Notice:** the list *chillies, tomatoes and brèdes* became *food*; *rubbish and stray dogs* became *dirty*; no opinion was added."
      },
      {
        title: "Common mistakes",
        body: "- **Writing an introduction** (*The passage is about…*). It wastes words.\n- **Including examples, names and figures** that only illustrate a point.\n- **Repeating the same point** in different words to fill space.\n- **Going off focus**: including disadvantages when only benefits are asked.\n- **Copying whole phrases**; this shows less understanding and may lose language marks.\n- **Ignoring the word limit**; points after the limit may not be credited."
      },
      {
        title: "Exam tips",
        body: "- Spend about a third of the time selecting points and two-thirds writing.\n- Number your points in the margin and tick each one as you use it.\n- Combine two related points in one sentence using *and*, *while*, *as well as*.\n- Read your summary once to check that it makes sense to someone who has not read the passage."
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
      },
      {
        q: "Which is the best own-words version of “Residents voiced considerable dissatisfaction”?",
        options: [
          "Many people living there complained",
          "Residents voiced dissatisfaction",
          "People were very happy",
          "Residents said a lot of things"
        ],
        answer: 0,
        why: "It keeps the meaning but uses new words."
      },
      {
        q: "How should you deal with “chillies, tomatoes and brèdes” in a summary?",
        options: [
          "Copy the whole list",
          "Generalise it as “food” or “vegetables”",
          "Leave out the idea completely",
          "Add more examples"
        ],
        answer: 1,
        why: "Generalising a list saves words and shows understanding."
      },
      {
        q: "The task asks for benefits. The passage also mentions a problem. What should you do with the problem?",
        options: [
          "Include it briefly",
          "Put it in the conclusion",
          "Leave it out",
          "Use it as the first sentence"
        ],
        answer: 2,
        why: "Only points on the focus earn marks."
      },
      {
        q: "Which is a quick way to estimate your word count?",
        options: [
          "Count every letter",
          "Guess from the number of paragraphs",
          "Count the full stops",
          "Average words per line × number of lines"
        ],
        answer: 3,
        why: "Counting a few lines and multiplying is fast and reliable."
      },
      {
        q: "Which change turns a noun phrase into a verb to save words?",
        options: [
          "“There was an increase in visitors” → “Visitors increased”",
          "“Visitors increased” → “There was an increase in visitors”",
          "“Visitors” → “Tourists”",
          "“Increase” → “growth”"
        ],
        answer: 0,
        why: "Using the verb directly is shorter and clearer."
      },
      {
        q: "Roughly how should you divide summary time?",
        options: [
          "All the time writing",
          "About a third selecting points, two-thirds writing",
          "Most of the time counting words",
          "Half reading the question"
        ],
        answer: 1,
        why: "Careful selection makes the writing quicker and more accurate."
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
      ],
      [
        "Three ways to paraphrase",
        "Synonyms, change the grammar, generalise."
      ],
      [
        "First words of a summary",
        "Go straight to the first point; no introduction."
      ],
      [
        "Combining points",
        "Join two related points in one sentence with and, while, as well as."
      ]
    ],
    practice: [
      {
        prompt: "Rewrite each phrase in your own words: (a) “prohibitively expensive” (b) “attendance has risen markedly” (c) “visitors are drawn by the unspoilt coastline”.",
        outline: "(a) far too costly / so expensive people cannot afford it [1]. (b) many more people now come / attend [1]. (c) tourists come because the beaches are natural and undeveloped [1]. Do not credit answers that reuse the key words (expensive, attendance, unspoilt)."
      },
      {
        prompt: "Read: “Mauritius has seen a rise in electric bicycles. Riders say they save money on bus fares and fuel, and they no longer arrive at work hot and tired after climbing the hills of the central plateau. However, some complain that there are few safe cycle lanes and that charging points are rare. Shopkeepers report that riders stop more often at local stores. Doctors add that even assisted cycling improves fitness.” Summarise the advantages of electric bicycles in no more than 50 words of continuous prose.",
        outline: "Points (1 mark each, maximum 4): saves money on fares and fuel; easier on hills / riders arrive less tired; helps local shops (riders stop more); improves fitness / health. Do not credit the disadvantages (cycle lanes, charging points). Language (2 marks): own words, continuous prose, within 50 words, no introduction or opinion. Model: Electric bicycles save riders money on transport and make hilly journeys easier, so people arrive at work fresher. Riders also stop more at local shops, helping business, and the exercise improves their fitness. (32 words)"
      }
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
      },
      {
        title: "Fact, opinion and bias",
        body: "A **fact** can be checked and proved: *The new road is 4 km long.*\nAn **opinion** is a belief or judgement: *The new road is an eyesore.*\n\nWriters often **mix** them, so a sentence can sound factual but contain a judgement: *The council's disastrous decision cost Rs 40 million.* The cost may be a fact; *disastrous* is opinion.\n\n**Signs of bias** (a one-sided presentation):\n- **loaded words**: *reckless, heroic, scandalous, so-called*\n- only one side's views quoted, or experts only from one side\n- selected statistics that support one view\n- important information left out\n- generalisations: *everyone knows*, *all young people*\n\n**Questions on purpose and audience** often ask *Who is the intended reader? How can you tell?* Look at:\n- **vocabulary level** (technical or simple)\n- **form of address** (*you*, *parents*, *students*)\n- **content** chosen (what would interest that reader)\n- **layout clues** (headings, bullet points, a headline)\n\n**How to quote and explain in a viewpoint answer:** *The writer is critical of the hotel: calling it \"a concrete scar\" presents it as an ugly wound on the natural coastline.*"
      },
      {
        title: "Worked examples",
        body: "**Extract (original):**\n*Every Saturday, Mrs Ramdin still sets out two cups on the veranda, although her son left for Canada nine years ago. She tells neighbours that the village is \"much quieter these days\", then turns away to sweep leaves that are not there.*\n\n**Q1. What can you infer about Mrs Ramdin's feelings? Give evidence.** [3]\n*Model:* She misses her son and is lonely (1). She still sets out two cups, as if hoping he might join her (1). She turns away and sweeps leaves that are not there, suggesting she is hiding her sadness and keeping busy so she does not have to talk about it (1).\n\n**Q2. What is the effect of the phrase \"much quieter these days\"?** [2]\n*Model:* On the surface it is a simple comment about the village (1), but it hints that her life feels empty since her son left; she understates her loneliness rather than saying it directly (1).\n\n**Q3. What is the writer's purpose in this extract?** [2]\n*Model:* To make the reader feel sympathy for the parents left behind when young people emigrate (1), by showing small, quiet details of Mrs Ramdin's routine rather than telling us she is sad (1).\n\n**Why these answers score:** each one makes a **point**, supports it with **evidence**, and explains the **suggestion**, in the student's own words."
      },
      {
        title: "Common mistakes",
        body: "- **Retelling instead of inferring**: *\"She sets out two cups.\"* repeats the text; say what it **suggests**.\n- **No evidence**: a correct inference without a clue may lose a mark.\n- **Over-reading**: claims the text cannot support (*she is angry with her son*).\n- **One-word answers to multi-mark questions.** Check the marks in brackets.\n- **Confusing purpose with topic**: the topic is emigration; the purpose is to make us sympathise.\n- **Calling every statement a fact.** Ask: could it be proved?"
      },
      {
        title: "Exam tips",
        body: "- Read the question, then the lines it names, then answer. Do not wander into other paragraphs.\n- Use the pattern **clue → suggests → why it matters** for inference questions.\n- When asked for the writer's viewpoint, name it clearly in the first words: *The writer disapproves of…*\n- If a question says \"in your own words\", do not reuse the key words of the passage."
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
      },
      {
        name: "Fact and opinion",
        note: "A fact can be checked and proved; an opinion is a belief or judgement."
      },
      {
        name: "Loaded words",
        note: "Words with strong positive or negative connotations that reveal bias (reckless, heroic, scandalous)."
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
      },
      {
        q: "Which sentence is a fact?",
        options: [
          "The new road is an eyesore.",
          "The new road is a waste of money.",
          "The new road is 4 km long.",
          "The new road is the best in the district."
        ],
        answer: 2,
        why: "Its length can be measured and checked."
      },
      {
        q: "In “The council's disastrous decision cost Rs 40 million”, which word shows opinion?",
        options: [
          "council's",
          "cost",
          "million",
          "disastrous"
        ],
        answer: 3,
        why: "Disastrous is a judgement; the cost could be checked."
      },
      {
        q: "Mrs Ramdin still sets out two cups years after her son left. What does this suggest?",
        options: [
          "She misses him and hopes he will return",
          "She has many visitors",
          "She does not like tea",
          "She has forgotten he left"
        ],
        answer: 0,
        why: "The second cup suggests she still hopes for his company."
      },
      {
        q: "Which is a sign of bias in a text?",
        options: [
          "Both sides are quoted fairly",
          "Only one side's views are given",
          "Sources are named",
          "Figures are given for both sides"
        ],
        answer: 1,
        why: "Leaving out other views makes a text one-sided."
      },
      {
        q: "What is the difference between a text's topic and its purpose?",
        options: [
          "They mean the same thing",
          "The purpose is the title",
          "The topic is what it is about; the purpose is why it was written",
          "The topic is the writer's opinion"
        ],
        answer: 2,
        why: "A text about emigration (topic) may aim to make us sympathise (purpose)."
      },
      {
        q: "Which answer to an inference question is strongest?",
        options: [
          "She sweeps the leaves.",
          "She is sad.",
          "The writer uses good words here.",
          "She sweeps leaves that are not there, suggesting she is hiding her sadness."
        ],
        answer: 3,
        why: "It gives a clue and explains what it suggests."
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
      ],
      [
        "Fact or opinion test",
        "Could it be checked and proved? Yes = fact."
      ],
      [
        "Inference pattern",
        "Clue → suggests → why it matters."
      ],
      [
        "Clues to the intended reader",
        "Vocabulary, form of address, content, layout."
      ]
    ],
    practice: [
      {
        prompt: "Read: “The new shopping mall, the third in five years, opened on Monday. Crowds queued from 7 a.m., though some shopkeepers in the old bazaar watched quietly from across the road.” (a) Give one fact from the extract. (b) What does “watched quietly from across the road” suggest about the shopkeepers? [2]",
        outline: "(a) Any one: it opened on Monday; it is the third mall in five years; crowds queued from 7 a.m. [1]. (b) They are worried / feel threatened that the mall will take their customers [1], and feel powerless or resentful, standing apart rather than joining in [1]."
      },
      {
        prompt: "Read: “So-called ‘eco-tourism’ has arrived in our quiet bay. Glossy brochures promise ‘untouched nature’, yet each week brings more speedboats, more jet skis and more plastic on the sand. The developers call this progress. The fish, if they could speak, might disagree.” (a) What is the writer's viewpoint on eco-tourism? (b) Explain how three words or phrases show this viewpoint. (c) What is the effect of the final sentence? (d) Identify one way in which the writer's presentation is biased.",
        outline: "(a) The writer is critical / sceptical: it harms the bay and is not truly ‘eco’ [1]. (b) Any three, each with explanation [2 each, max 6]: “so-called” and the quotation marks suggest the label is false; “glossy brochures” suggests attractive but shallow advertising; the list with repetition “more speedboats, more jet skis and more plastic” stresses growing damage; “call this progress” mocks the developers' claim. (c) Ironic, humorous ending that gives the fish a voice, making the reader see the damage from nature's side and leaving a critical final note [2]. (d) Only the writer's side is given; no developers or tourists are quoted / loaded words such as “so-called” [1]."
      }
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
      },
      {
        title: "Developing paragraphs and style",
        body: "**Show, don't tell.** Instead of naming a feeling, show it through actions, details and senses.\n- Tell: *Ravi was nervous.*\n- Show: *Ravi folded and refolded the exam slip until its corners were soft.*\n\n**Paragraphing in a story:** start a new paragraph for a **new time, place, speaker or event**. Each line of dialogue by a new speaker starts on a new line.\n\n**Punctuating dialogue:**\n- *\"We should go back,\" whispered Zoé.* (comma inside the speech marks)\n- *\"Why?\" asked Jean.* (question mark inside; *asked* stays lower case)\n- Use dialogue sparingly: a few lines that reveal character are better than a long conversation.\n\n**Description that works:**\n- Use **all five senses**, not only sight.\n- Zoom in from a wide view to a small detail (*the whole beach → one fisherman → his cracked hands*).\n- Choose **precise nouns and verbs** rather than piling up adjectives.\n\n**Argument that convinces:** each paragraph needs a **topic sentence**, an **explanation**, an **example** (local if possible) and a **link** back to the title.\n\n**Sentence variety:** mix short sentences for impact with longer complex ones; vary openings (*As the rain fell, … / Suddenly, … / Exhausted, …*)."
      },
      {
        title: "Worked examples",
        body: "**Model plan for the title \"Young people spend too much time on their phones. Do you agree?\"**\n1. **Introduction:** partly agree; phones are useful but often overused.\n2. **For:** sleep lost to late-night scrolling → tired in class.\n3. **For:** less face-to-face time with family; example: a family meal where everyone is on a screen.\n4. **Against:** phones help learning: revision videos, school groups, dictionaries.\n5. **Against (rebuttal):** the problem is habits, not phones; schools and parents can teach balance.\n6. **Conclusion:** the answer is self-control, e.g. phone-free hours; final memorable line.\n\n**Model descriptive paragraph** (title: \"Describe a busy market as it closes for the day\"):\n*By six o'clock the light had turned the colour of weak tea. Stallholders folded their umbrellas with tired snaps, and the last bunches of coriander wilted in plastic crates. A boy dragged a cart of empty sacks over the cobbles, its wheel squealing at every turn, while somewhere a radio still played sega to no one at all.*\n\n**Annotation:** a time marker shows the **movement through time**; the simile *colour of weak tea* sets a fading mood; sounds (*snaps*, *squealing*, a radio) and sight (*wilted*) bring the scene alive; the last detail (*to no one at all*) suggests emptiness, which suits **closing**."
      },
      {
        title: "Common mistakes",
        body: "- **Off-topic writing**: the story starts well but never involves the key words of the title (e.g. the power cut).\n- **Too many events**: a story with ten events has no space for detail. Two or three well-developed moments are better.\n- **Descriptive writing that becomes a story** with lots of action and little description.\n- **No paragraphs**, or one-sentence paragraphs throughout.\n- **Overloaded adjectives**: *the big, huge, enormous, gigantic tree*.\n- **Endings that cancel the story** (*it was all a dream*) or stop suddenly with no resolution."
      },
      {
        title: "Exam tips",
        body: "- Write your plan as short notes, not sentences; cross it out lightly at the end if the paper asks.\n- Write your first and last sentences in the plan so you know where you are heading.\n- Keep about five minutes to check spelling, punctuation and paragraphing.\n- Use local settings you know well (a bus station, a market, a beach, a cyclone night); familiar detail is easier to write vividly."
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
      },
      {
        name: "Show, don't tell",
        note: "Reveal feelings through actions, details and senses rather than naming them."
      },
      {
        name: "New paragraph rule",
        note: "Start a new paragraph for a new time, place, speaker or event."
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
      },
      {
        q: "Which sentence shows rather than tells?",
        options: [
          "Ravi folded and refolded the exam slip until its corners were soft.",
          "Ravi was very nervous.",
          "Ravi felt nervous and worried.",
          "Ravi said he was nervous."
        ],
        answer: 0,
        why: "The repeated action lets the reader infer his nerves."
      },
      {
        q: "Which dialogue is punctuated correctly?",
        options: [
          "“We should go back.” Whispered Zoé.",
          "“We should go back,” whispered Zoé.",
          "“We should go back” whispered Zoé.",
          "We should go back, “whispered Zoé.”"
        ],
        answer: 1,
        why: "A comma goes inside the speech marks and the tag continues in lower case."
      },
      {
        q: "When should a new paragraph start in a story?",
        options: [
          "After exactly five sentences",
          "Only when the page ends",
          "At a new time, place, speaker or event",
          "Only at the end of the story"
        ],
        answer: 2,
        why: "Paragraphs mark shifts in the story."
      },
      {
        q: "What is the main weakness of a story with ten events in 400 words?",
        options: [
          "It is too descriptive",
          "It will be too short",
          "It has too much dialogue",
          "There is no space to develop any of them"
        ],
        answer: 3,
        why: "Fewer, well-developed moments create more interest."
      },
      {
        q: "In a descriptive composition about a market closing, what gives the piece structure?",
        options: [
          "Moving through time from busy to empty",
          "A list of everything for sale",
          "A long conversation between sellers",
          "A surprise twist ending"
        ],
        answer: 0,
        why: "A clear movement through time or space organises description."
      },
      {
        q: "Which is the best way to improve “the big, huge, enormous tree”?",
        options: [
          "Add another adjective",
          "Choose one precise word or detail, e.g. “the banyan's roots swallowed the wall”",
          "Use capital letters",
          "Write it twice for emphasis"
        ],
        answer: 1,
        why: "One precise detail is stronger than piled-up synonyms."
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
      ],
      [
        "Show, don't tell",
        "Use actions and details to reveal feelings."
      ],
      [
        "Dialogue layout",
        "New speaker, new line; punctuation inside the speech marks."
      ],
      [
        "Four parts of an argument paragraph",
        "Topic sentence, explanation, example, link."
      ]
    ],
    practice: [
      {
        prompt: "Rewrite each “telling” sentence so that it shows the feeling instead: (a) “Leena was excited.” (b) “The old man was tired.” (c) “The classroom was noisy.”",
        outline: "Award 1 mark for each rewrite that shows the feeling through action, detail or the senses without naming it, e.g. (a) Leena bounced on her toes, checking the gate every few seconds. (b) The old man lowered himself onto the bench, one hand pressed to his back. (c) Chairs scraped, someone's phone buzzed and three conversations collided across the room. [3]"
      },
      {
        prompt: "Write a descriptive composition (350–450 words): “Describe a beach early in the morning and again at midday.”",
        outline: "Content and structure (max 10): clear two-part structure contrasting morning and midday [2]; sensory detail beyond sight (sound, smell, touch, taste) [2]; precise vocabulary and imagery [2]; description rather than a story [2]; effective opening and ending [2]. Language (max 10): accurate sentences and punctuation [4]; varied sentence openings and lengths [3]; well-organised paragraphs [3]."
      }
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
      },
      {
        title: "Register across different forms",
        body: "Different forms call for different registers. Match the register to the **reader** and the **situation**.\n\n| Form | Usual register | Notes |\n|---|---|---|\n| Letter to an official, company or Rector | **formal** | polite requests: *I would be grateful if…* |\n| Report for a committee | **formal, impersonal** | third person; *It is recommended that…* |\n| Speech to assembly | **semi-formal** | direct address and some warmth, but no slang |\n| Article for a school magazine | **semi-formal, lively** | humour allowed; correct standard English |\n| Email or letter to a friend | **informal** | contractions and chatty tone, but still clear |\n\n**Formal swaps:**\n\n| Informal | Formal |\n|---|---|\n| a lot of | a great deal of, many |\n| get better | improve |\n| find out | discover, establish |\n| put up with | tolerate |\n| kids | children, young people |\n| sort out | resolve |\n\n**Politeness strategies** (formal): conditional verbs (*could, would*), softeners (*perhaps, it may be worth*), thanks in advance.\n\n**Mauritian context:** in daily life you may switch between Kreol, French and English. In the exam, write in **standard English** and avoid direct translations (e.g. *I am agree* → *I agree*)."
      },
      {
        title: "Worked examples",
        body: "**One message, three readers.** The canteen has started selling only fried snacks.\n\n**(a) Formal: letter to the Rector**\n*I am writing to express concern about the recent change in the canteen menu. Since only fried snacks are now available, many students have no healthy option at lunchtime. I would be grateful if fruit and sandwiches could be reintroduced.*\nFeatures: no contractions, polite conditional (*I would be grateful*), formal vocabulary (*express concern, reintroduced*).\n\n**(b) Semi-formal: school magazine article**\n*Samoussas on Monday, gâteaux piments on Tuesday, more samoussas on Wednesday… Is our canteen turning into a frying pan? Most of us enjoy a treat, but a whole week of oil is too much.*\nFeatures: lively opening list, rhetorical question, humour, but still correct sentences.\n\n**(c) Informal: message to a friend**\n*Have you seen the canteen? It's all fried stuff now! I miss the fruit. Let's ask the student council to sort it out.*\nFeatures: contractions (*It's, Let's*), exclamations, everyday words (*stuff, sort it out*)."
      },
      {
        title: "Common mistakes",
        body: "- **Drifting into informality** halfway through a formal letter (*Anyway…*, *Thanks a lot!*).\n- **Over-formal writing for a friend**, which sounds stiff and odd.\n- **Slang and text speak** in exam answers (*gonna, u, lol*).\n- **Rude or aggressive tone** in complaints. Firm and polite persuades better.\n- **Translated expressions**: *I am agree*, *make a party*, *open the light*. Use *I agree*, *have a party*, *switch on the light*.\n- **Forgetting the persona** given in the task, such as *You are the class prefect*."
      },
      {
        title: "Exam tips",
        body: "- Underline the reader in the task and keep a picture of that person in mind as you write.\n- Check your first and last sentences: they set and close the register.\n- Read your answer once looking only for contractions and slang in formal pieces."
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
      },
      {
        name: "Semi-formal register",
        note: "Correct standard English with some warmth or humour; suits speeches and magazine articles."
      },
      {
        name: "Politeness strategies",
        note: "Conditional verbs (could, would), softeners (perhaps), thanks in advance."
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
      },
      {
        q: "Which register suits a report for a school committee?",
        options: [
          "Chatty and personal",
          "Full of slang",
          "Formal and impersonal",
          "Informal with jokes"
        ],
        answer: 2,
        why: "Reports are neutral and formal."
      },
      {
        q: "What is the formal equivalent of “put up with”?",
        options: [
          "accept up",
          "carry with",
          "stand up to",
          "tolerate"
        ],
        answer: 3,
        why: "Tolerate is the formal verb with the same meaning."
      },
      {
        q: "Which sentence is correct standard English?",
        options: [
          "I agree with the proposal.",
          "I am agree with the proposal.",
          "I am agreeing the proposal.",
          "I agree the proposal with."
        ],
        answer: 0,
        why: "Agree is a verb; it does not take “am”."
      },
      {
        q: "Which sentence is the most polite request in a formal letter?",
        options: [
          "Keep the library open until 5 p.m.",
          "Could the library stay open until 5 p.m. during the exams?",
          "You need to keep the library open.",
          "Why don't you ever keep the library open?"
        ],
        answer: 1,
        why: "A question with “could” is polite and respectful."
      },
      {
        q: "Which expression is a translation to avoid in English writing?",
        options: [
          "switch on the light",
          "turn on the fan",
          "open the light",
          "close the door"
        ],
        answer: 2,
        why: "In English you switch on (not open) a light."
      },
      {
        q: "Which phrase best fits a formal report?",
        options: [
          "We reckon fruit would be cool.",
          "Fruit, guys, please!",
          "Honestly, just sell some fruit.",
          "It is recommended that fruit is sold daily."
        ],
        answer: 3,
        why: "Impersonal, formal phrasing suits a report."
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
      ],
      [
        "Formal for “find out”",
        "Discover or establish."
      ],
      [
        "Register of a speech to assembly",
        "Semi-formal: direct and warm, no slang."
      ],
      [
        "Fix: “I am agree.”",
        "I agree."
      ]
    ],
    practice: [
      {
        prompt: "Rewrite these sentences in a formal register: (a) “Loads of kids can't get to the library after school.” (b) “Can you sort out the broken fans ASAP?”",
        outline: "(a) e.g. Many students are unable to reach the library after school [2: 1 for formal vocabulary, 1 for no contraction]. (b) e.g. I would be grateful if the broken fans could be repaired as soon as possible [2: 1 for polite form, 1 for formal vocabulary, no abbreviation]."
      },
      {
        prompt: "The school canteen now sells only fried snacks. Write (a) a formal letter to the Rector (about 150 words) asking for healthier food, and (b) a lively article for the school magazine (about 150 words) on the same topic. Then (c) explain two differences in register between your pieces.",
        outline: "(a) Letter: correct opening and closing [1]; clear purpose [1]; polite requests and formal vocabulary, no contractions [2]; reasons developed (health, concentration, choice) [2]. (b) Article: headline and engaging opening [1]; lively devices such as a rhetorical question, humour or direct address [2]; correct standard English [1]; a closing call to action [1]. (c) Two valid differences, e.g. contractions and humour in the article but not the letter; polite conditionals in the letter; direct address to fellow students in the article [2]."
      }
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
      },
      {
        title: "Confusable words and usage",
        body: "Many lost marks come from words that sound alike or are used the French or Kreol way.\n\n| Word pair | Rule | Example |\n|---|---|---|\n| **their / there / they're** | belonging to them / place / they are | *They're leaving their bags over there.* |\n| **affect / effect** | verb / noun (usually) | *The rain will **affect** the match. The **effect** was huge.* |\n| **advice / advise** | noun / verb | *She gave me good **advice**. I **advise** you to rest.* |\n| **practice / practise** | noun / verb (British spelling) | *Football **practice**. I **practise** daily.* |\n| **lose / loose** | misplace / not tight | *Don't **lose** your key. The screw is **loose**.* |\n| **fewer / less** | countable / uncountable | ***fewer** cars, **less** traffic* |\n| **then / than** | time / comparison | *taller **than** me; **then** we left* |\n| **who's / whose** | who is / belonging to whom | ***Whose** bag is this? **Who's** coming?* |\n\n**Uncountable nouns** have no plural and take a singular verb: *information, advice, furniture, equipment, homework, luggage, news*. Say *a piece of advice*, not *an advice*.\n\n**Verbs with the wrong preposition:**\n- *discuss* ~~about~~ the plan; *explain* **to** me (not *explain me*)\n- *married* **to** (not *with*); *depend* **on** (not *of*); *arrive* **at/in** (not *to*)\n\n**Spelling patterns:** *necessary* (one c, two s), *accommodation* (two c, two m), *definitely*, *separate*, *beginning*, *environment*, *government*, *receive* (i before e except after c)."
      },
      {
        title: "Worked examples",
        body: "**Original paragraph:**\n*Yesterday me and Ravi goes to the beach at Mont Choisy. The water was very clear, we saw many fishes. Ravi explained me that the reef protect the lagoon. Its important to keep it's water clean.*\n\n**Corrected:**\n*Yesterday Ravi and I went to the beach at Mont Choisy. The water was very clear, and we saw many fish. Ravi explained to me that the reef protects the lagoon. It's important to keep its water clean.*\n\n**Errors and rules:**\n1. *me and Ravi* → *Ravi and I*: subject pronoun; put the other person first.\n2. *goes* → *went*: past tense after *yesterday*.\n3. Comma splice → add *and* (or a full stop).\n4. *fishes* → *fish*: the usual plural is *fish*.\n5. *explained me* → *explained to me*.\n6. *protect* → *protects*: singular subject *the reef*.\n7. *Its* → *It's* (it is); *it's water* → *its water* (belonging to it).\n\n**A second example:** *Each of the students have finished there homeworks and are waiting.* → *Each of the students **has** finished **their homework** and **is** waiting.* (each = singular; *their* = belonging; *homework* is uncountable.)"
      },
      {
        title: "Common mistakes",
        body: "These are the mistakes students make **when correcting** their own work:\n- **Reading too fast**, so the eye fills in missing words. Read slowly, word by word, as if aloud.\n- **Checking everything at once.** Do one sweep for full stops, one for verbs, one for spellings.\n- **Changing correct words** out of panic. Only change what you can explain with a rule.\n- **Messy corrections** that the examiner cannot read. One line through, correction above.\n- **Ignoring your personal error list.** Most students repeat the same five or six errors.\n- **Fixing spelling but not sentence boundaries**: comma splices cost more than one spelling slip."
      },
      {
        title: "Exam tips",
        body: "- Keep a **personal error list** and check every practice piece against it.\n- Prefer a simpler sentence you can control to a long one full of risks.\n- In the last five minutes, look first at **full stops and verbs**, then spelling."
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
        q: "Which sentence is correct: “for” or “since”?",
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
      },
      {
        q: "Choose the correct sentence.",
        options: [
          "They're leaving their bags over there.",
          "Their leaving there bags over they're.",
          "There leaving their bags over they're.",
          "They're leaving there bags over their."
        ],
        answer: 0,
        why: "They're = they are; their = belonging to them; there = place."
      },
      {
        q: "Which word completes the sentence: “She gave me some good ___.”?",
        options: [
          "advise",
          "advice",
          "advices",
          "an advice"
        ],
        answer: 1,
        why: "Advice is an uncountable noun; advise is the verb."
      },
      {
        q: "Which is correct?",
        options: [
          "There are less cars and fewer traffic today.",
          "There are less cars and less traffic today.",
          "There are fewer cars and less traffic today.",
          "There are fewer cars and fewer traffic today."
        ],
        answer: 2,
        why: "Fewer for countable nouns, less for uncountable ones."
      },
      {
        q: "Choose the correct version of Ravi's sentence.",
        options: [
          "Ravi explained me that the reef protect the lagoon.",
          "Ravi explained me that the reef protects the lagoon.",
          "Ravi explained to me that the reef protect the lagoon.",
          "Ravi explained to me that the reef protects the lagoon."
        ],
        answer: 3,
        why: "Explain to someone; the singular subject reef takes protects."
      },
      {
        q: "Which spelling is correct?",
        options: [
          "accommodation",
          "accomodation",
          "acommodation",
          "accommadation"
        ],
        answer: 0,
        why: "Accommodation has double c and double m."
      },
      {
        q: "Which verb form is correct? “Each of the students ___ finished.”",
        options: [
          "have",
          "has",
          "are",
          "were"
        ],
        answer: 1,
        why: "Each is singular, so it takes has."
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
      ],
      [
        "Fewer or less?",
        "Fewer for countable nouns; less for uncountable nouns."
      ],
      [
        "Advice or advise?",
        "Advice = noun; advise = verb."
      ],
      [
        "Five uncountable nouns",
        "Information, advice, furniture, equipment, homework."
      ]
    ],
    practice: [
      {
        prompt: "Correct each sentence: (a) “Me and my sister goes to school by bus.” (b) “The informations was useful.” (c) “It rained, the match was cancelled.”",
        outline: "(a) My sister and I go to school by bus [2: 1 for pronoun, 1 for verb]. (b) The information was useful [1]. (c) It rained, so the match was cancelled / It rained; the match was cancelled / two sentences [1]."
      },
      {
        prompt: "Rewrite this paragraph correctly, then explain each correction: “Last week our class visit the Pamplemousses garden. The guide which was very friendly explained us about the giant water lilies, she said they can support a small child. Everyone were amazed, we taked lots of photo's. Its a place that I will definately visit again.”",
        outline: "Corrected: Last week our class visited the Pamplemousses garden. The guide, who was very friendly, explained the giant water lilies to us. She said they can support a small child. Everyone was amazed, and we took lots of photos. It's a place that I will definitely visit again. One mark per correction with a rule (max 10): visit → visited (past tense); which → who for a person (and commas for the extra information); explained us about → explained … to us; comma splice after lilies; were → was (everyone is singular); comma splice after amazed; taked → took (irregular past); photo's → photos (no apostrophe for plurals); Its → It's (it is); definately → definitely (spelling)."
      }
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
      },
      {
        title: "Writing about poetry and drama",
        body: "**Poetry:** think about **what** the poem says and **how** it says it.\n- **Speaker and situation**: who is speaking, to whom, and when?\n- **Imagery**: metaphors, similes and personification and the pictures they create.\n- **Sound**: rhyme, rhythm, alliteration, repetition. Ask what **mood** they create.\n- **Structure**: stanza lengths, a change (a *turn*) in tone, the effect of the final line, enjambment (a sentence running over a line break) or end-stopped lines.\n- **Tone**: angry, nostalgic, tender, ironic.\n\n**Drama:** remember a play is written to be **performed**.\n- **Stage directions** reveal character and mood: *(slams the door)*.\n- **Dialogue** shows relationships: who interrupts, who speaks most, who is silent.\n- **Dramatic irony**: the audience knows something a character does not, creating tension.\n- **Soliloquy**: a character speaks thoughts aloud, alone on stage, revealing their true feelings.\n- Write about **the audience**, not only the reader: *The audience would feel uneasy when…*\n\n**Context** should explain the text, not replace it. One sentence connecting an idea to its time or place is enough: *Writing about a sugar estate in the nineteenth century, the writer shows how little power workers had over their own lives.*"
      },
      {
        title: "Worked examples",
        body: "**Question:** How does the writer present the relationship between Leena and her mother?\n\n**Model introduction:**\n*The writer presents a relationship that moves from silent conflict to quiet understanding. At first, misunderstanding and pride keep them apart, but a shared crisis forces them to recognise how much they rely on each other.*\n(Two sentences, a clear **argument**, a sense of **development**; no plot summary.)\n\n**Model paragraph (PEEL):**\n*Early in the novel, the writer shows the distance between them through what is not said. When Leena announces her exam results, her mother \"kept her eyes on the pot she was stirring\". The verb \"kept\" suggests a deliberate choice not to look up, as if pride or disappointment stops her from showing interest. The ordinary household task makes the silence feel even colder, because she gives the cooking more attention than her daughter. This sets up the tension that the rest of the novel slowly resolves.*\n\n**Annotation:** **Point** (distance shown through silence); **Evidence** (short embedded quotation); **Explain** (zooms in on *kept*, the effect of the household task); **Link** (development across the novel).\n\n**Model conclusion:**\n*By the final chapter, the mother's single word, \"Come\", replaces all the arguments of the past. The writer suggests that love in this family is shown through actions rather than speeches.*"
      },
      {
        title: "Common mistakes",
        body: "- **Retelling the plot** instead of analysing how the writer presents it.\n- **Long quotations** copied without comment.\n- **Writing about characters as real people** (*I think she should have…*). They are the writer's creations; discuss **the writer's choices**.\n- **Ignoring the question's key word** (e.g. *relationship*, *tension*, *setting*).\n- **Bolted-on context**: a paragraph of history not linked to the text.\n- **Using the past tense for events**; use the literary present (*Leena returns home*)."
      },
      {
        title: "Exam tips",
        body: "- Learn short, flexible quotations that fit several themes.\n- Aim for three or four well-developed paragraphs rather than many thin ones.\n- Use the writer's name or \"the writer\" often: *the writer contrasts…*, *the poet emphasises…*\n- Leave five minutes to check that every paragraph links back to the question."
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
      },
      {
        name: "Dramatic irony",
        note: "The audience knows something a character does not, creating tension."
      },
      {
        name: "Soliloquy",
        note: "A character alone on stage speaks their thoughts aloud."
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
      },
      {
        q: "What is dramatic irony?",
        options: [
          "A character speaks alone on stage",
          "A joke in a play",
          "The audience knows something a character does not",
          "A sad ending"
        ],
        answer: 2,
        why: "The gap in knowledge creates tension for the audience."
      },
      {
        q: "What is a soliloquy?",
        options: [
          "A conversation between two characters",
          "The stage directions",
          "The final scene of a play",
          "A character's thoughts spoken aloud while alone on stage"
        ],
        answer: 3,
        why: "It reveals a character's true feelings to the audience."
      },
      {
        q: "What is enjambment in a poem?",
        options: [
          "A sentence running over the end of a line",
          "A rhyme at the end of every line",
          "The title of the poem",
          "A pause in the middle of a line"
        ],
        answer: 0,
        why: "The line break does not stop the sense, which can create momentum or surprise."
      },
      {
        q: "Which sentence treats the character as the writer's creation?",
        options: [
          "Leena should have apologised to her mother.",
          "The writer presents Leena as proud through her refusal to apologise.",
          "I would have been angry too.",
          "Leena is a real girl from Mauritius."
        ],
        answer: 1,
        why: "It discusses the writer's choices rather than judging a real person."
      },
      {
        q: "What should a literature essay introduction mainly do?",
        options: [
          "Retell the whole plot",
          "Give the writer's full biography",
          "State your overall argument briefly",
          "List all the characters"
        ],
        answer: 2,
        why: "A short argument guides the rest of the essay."
      },
      {
        q: "How should context be used in a literature answer?",
        options: [
          "In a long separate paragraph",
          "Instead of quotations",
          "Not at all",
          "Briefly, to explain an idea in the text"
        ],
        answer: 3,
        why: "Context supports analysis; it does not replace it."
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
      ],
      [
        "Dramatic irony",
        "The audience knows something a character does not."
      ],
      [
        "Soliloquy",
        "A character alone on stage speaks their thoughts aloud."
      ],
      [
        "Enjambment",
        "A sentence running over a line break in a poem."
      ]
    ],
    practice: [
      {
        prompt: "Using a text you have studied (or a story you know well), write an introduction of two or three sentences to the question: “How does the writer present the theme of family?”",
        outline: "Award: a clear overall argument about how family is presented, not plot [1]; a sense of development or contrast across the text [1]; reference to the writer's methods (e.g. dialogue, symbols, setting) [1]; concise, no biography or long summary [1]."
      },
      {
        prompt: "Write an essay answer (about 400 words) on a text you have studied: “How does the writer create tension in one important scene or chapter?”",
        outline: "Introduction with a clear argument [2]; three or four PEEL paragraphs, each with a short embedded quotation or precise reference [4]; analysis of methods such as dialogue, short sentences, dramatic irony, stage directions or setting, with effects explained [4]; links to the question's key word (tension) throughout [2]; a brief relevant comment on context [1]; conclusion that does more than repeat [1]; literary present and accurate expression [2]."
      }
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
        body: "In the exam you will not have time to write a rough draft and copy it out. You must **plan once, write once, and check**.\n\n**A model split for a composition of about 400 words in 45 minutes:**\n\n| Stage | Time |\n|---|---|\n| Read titles, choose, underline key words | 3 min |\n| Plan | 5 min |\n| Write | 32 min |\n| Check and correct | 5 min |\n\nAdjust the times to the real paper, but keep the proportions.\n\n**Know your speed.** Time yourself writing neatly for 10 minutes and count the words. If you write about 120 words in 10 minutes, 400 words takes about 35 minutes. If you are slower, practise until you are not.\n\n**Word count shortcut:** count the words on three typical lines and take the average. Multiply by the number of lines you write.\n\n**For directed writing**, the same principle applies: read the task and material (about 5 minutes), plan with each bullet as a paragraph (about 5 minutes), write, then check. Practise both kinds of task under time, because they pull on different skills: using material versus inventing content."
      },
      {
        title: "Building speed and stamina",
        body: "**Week-by-week plan for the final term:**\n- **Weeks 1–2:** 15-minute bursts: one strong opening paragraph and plan to a given title.\n- **Weeks 3–4:** 30-minute pieces of about 250 words.\n- **Weeks 5–6:** full pieces at full exam length, under real time.\n- **Then:** one full paper each week, in one sitting.\n\n**Rules for practice:**\n- no phone, no dictionary, a clock on the table\n- write by hand, on lined paper, as in the exam\n- stop when time ends, even mid-sentence, then note how far you got\n\n**After each practice, a parent can check:**\n1. Did it answer the exact title?\n2. Is there a clear beginning, middle and end?\n3. Are there paragraphs?\n4. List the three most frequent errors.\n\nKeep the pieces in a folder so you can see your progress."
      },
      {
        title: "Checking well in five minutes",
        body: "**Checking is not re-reading for pleasure.** Read with a purpose:\n\n1. **Full stops:** does every sentence end properly? Fix comma splices.\n2. **Verbs:** consistent tense; subject–verb agreement.\n3. **Spellings** of words you know you often get wrong (keep a personal list).\n4. **Missing words:** reading slowly, as if aloud, catches *the* and *to* left out.\n\n**Making corrections neatly:** cross out with **one straight line** and write the correction above. Use an asterisk (*) to add a sentence at the end. Never use correction fluid if the exam rules forbid it.\n\n**If time runs out:** a short, clear concluding sentence is better than a long unfinished paragraph. Watch the clock so the ending is not rushed.\n\nRemember: accuracy is part of the mark. Ten careless errors fixed in five minutes can move a piece up a band."
      },
      {
        title: "Worked examples",
        body: "**A timed composition, stage by stage** (title: *\"The Longest Day\"*, 40 minutes).\n\n**Minutes 0–3: choose and underline.** Key words: *longest* (time dragging), *day* (one day only).\n\n**Minutes 3–8: plan.**\n1. Opening: 5 a.m., grandfather taken to hospital in Curepipe; the house is silent.\n2. Morning: waiting room; clock that seems frozen; details of other families.\n3. Midday: doctor's news is uncertain; the narrator remembers fishing with him at Mahébourg.\n4. Afternoon: rain on the windows; small acts of kindness (a nurse, a cup of tea).\n5. Evening: he opens his eyes and asks for his glasses; ending returns to the clock, now moving.\n\nFirst sentence: *At five o'clock, the house was quieter than I had ever heard it.*\nLast sentence: *Above the door, the clock finally began to move again.*\n\n**Minutes 8–35: write**, glancing at the plan at each new paragraph. Aim for about 75 words per paragraph.\n\n**Minutes 35–40: check** full stops, verbs and your personal spelling list.\n\n**Why this plan works:** it covers **one** day, shows time dragging (the frozen clock, the waiting), uses familiar settings, and has a **circular ending** with the clock."
      },
      {
        title: "Common mistakes",
        body: "- **Spending 15 minutes choosing a title.** Decide within three minutes; a good plan matters more than the perfect title.\n- **Starting without a plan**, then running out of ideas halfway.\n- **Writing far too much** and leaving no time to check, or rushing the ending.\n- **Not watching the clock.** Write the end time of each stage at the top of your plan.\n- **Copying out a full rough draft**; there is never enough time.\n- **Practising only on a computer** when the exam is handwritten."
      },
      {
        title: "Exam tips",
        body: "- Write the **stage end times** at the top of your plan (e.g. *plan done 9:08, writing done 9:35*).\n- If you are behind, **shorten the middle**, not the ending.\n- Use paragraph breaks as checkpoints to glance at the clock.\n- A well-controlled shorter piece scores better than a long one full of errors."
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
      },
      {
        name: "Stage end times",
        note: "Write the finishing time of each stage at the top of your plan and check them at each paragraph."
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
      },
      {
        q: "In a 40-minute composition, how long should choosing the title take?",
        options: [
          "About 3 minutes",
          "About 15 minutes",
          "About 30 seconds",
          "About 20 minutes"
        ],
        answer: 0,
        why: "A quick decision leaves time for planning and writing."
      },
      {
        q: "If you are behind time halfway through, what should you cut?",
        options: [
          "The ending",
          "Part of the middle, so you can still write a proper ending",
          "The checking only",
          "Nothing: keep writing until time ends"
        ],
        answer: 1,
        why: "A complete piece with a clear ending scores better."
      },
      {
        q: "Why does the plan for “The Longest Day” use a clock in the opening and ending?",
        options: [
          "Because clocks must appear in every story",
          "To make the story longer",
          "To create a circular ending and show time dragging",
          "To show the narrator is late for school"
        ],
        answer: 2,
        why: "Returning to the clock links the ending to the title's idea of time."
      },
      {
        q: "About how many words per paragraph suit a 5-paragraph, 350–400-word composition?",
        options: [
          "About 20",
          "About 200",
          "About 150",
          "About 75"
        ],
        answer: 3,
        why: "Five paragraphs of about 75 words give 375 words."
      },
      {
        q: "How should you practise for a handwritten exam?",
        options: [
          "By hand, on lined paper, with a clock",
          "Only on a computer",
          "Only by reading model essays",
          "Without any time limit"
        ],
        answer: 0,
        why: "Practice conditions should match the exam."
      },
      {
        q: "What is the best use of the final five minutes?",
        options: [
          "Starting a new paragraph",
          "Checking full stops, verbs and personal spelling errors",
          "Copying out the piece neatly",
          "Rewriting the opening"
        ],
        answer: 1,
        why: "Targeted checking fixes the errors that cost most marks."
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
      ],
      [
        "Behind time? Cut…",
        "Part of the middle, never the ending."
      ],
      [
        "Words per paragraph in a 375-word piece",
        "About 75 words in five paragraphs."
      ],
      [
        "Stage end times",
        "Write them at the top of the plan."
      ]
    ],
    practice: [
      {
        prompt: "In 15 minutes, write a full plan and the opening paragraph (about 80 words) for the title “A Day I Will Never Forget”. Note the time at which you finish each stage.",
        outline: "Plan shows a clear sequence of 4–5 stages with a planned ending [2]; opening paragraph uses a hook (action, dialogue or vivid detail) [1]; it is relevant to the title and sets up why the day was memorable [1]; accurate sentences [1]; stage times noted [1]."
      },
      {
        prompt: "Timed task (45 minutes): write an argumentative composition of about 400 words: “Tourism does more good than harm to Mauritius. Do you agree?” Spend five minutes planning and five minutes checking.",
        outline: "Content and structure (max 10): a clear position stated in the introduction [2]; three developed arguments with local examples (jobs, conservation funding, pressure on beaches and water, crowding) [4]; a rebuttal of the opposing view [2]; a conclusion that sums up and ends strongly [2]. Language (max 10): accurate punctuation and grammar [4]; varied vocabulary and sentence structures [3]; suitable register and clear paragraphs [3]. Check that a plan and timings were written."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Note on paper numbers:** syllabus versions differ in which paper is called Paper 1 and which Paper 2. Follow the numbering on your own timetable; the skills here are the **writing** skills either way.\n\n**Task:** *Your school wants to stop the weekly lunchtime music club because of noise complaints. Write a letter to the Rector arguing that it should continue.* (Material: 60 students attend; three students won a regional competition; nearby teachers say it is noisy; it is the only club for students who do not play sport.)\n\n**Model paragraph using the material:**\n*The club matters far more than its size suggests. Sixty students attend every week, and for many of them it is the only activity at school that is not a sport. Without it, students who are not athletic would have nowhere to belong outside lessons, and some might lose interest in school life altogether.*\n\n**What it does:** **selects** a fact (60 students), **develops** it (only non-sport club), and **evaluates** (*far more than its size suggests*; consequence of losing it).\n\n**Model paragraph dealing with the problem:**\n*I understand that teachers in the neighbouring rooms find the noise disruptive, and their concern is fair. A simple solution would be to move rehearsals to the hall, which is empty at lunchtime and far from the classrooms.*\n\n**What it does:** **acknowledges** the other side politely and offers a **practical solution**, as the task asks.\n\n**Composition marking example:** a story that opens with *\"The lights went out just as the cyclone siren began\"*, keeps to the title, uses varied sentences and has a clear ending, but has several comma splices, would score well for content and structure and lower for language. The improvement target: **sentence boundaries**."
      },
      {
        title: "Common mistakes",
        body: "- **Lifting sentences** from the material word for word.\n- **Forgetting the purpose**: writing a neutral report when the task asks you to **argue**.\n- **Ignoring one bullet** or the request for a solution.\n- **Wrong form conventions**: no greeting in a speech; no headline in an article.\n- **A composition that does not match the chosen title** or the chosen type (descriptive vs narrative).\n- **Spending too long on directed writing** and rushing the composition (or the reverse)."
      },
      {
        title: "Exam tips",
        body: "- Divide your time by the marks for each section and write the end time for each at the top of the paper.\n- Turn each bullet into a paragraph heading in your plan.\n- Use the material's facts, but always add **what they mean**: *This shows…*, *As a result…*\n- For the composition, choose your title in the first three minutes and plan in five."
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
      },
      {
        name: "Acknowledge and answer",
        note: "In argument, accept the other side's fair point politely, then answer it or offer a solution."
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
      },
      {
        q: "In directed writing, what does “evaluate” the material mean?",
        options: [
          "Copy the most important sentence",
          "Count the facts",
          "Judge how important a point is and why",
          "Leave out the facts"
        ],
        answer: 2,
        why: "Evaluation shows your own judgement about the material."
      },
      {
        q: "The task asks you to argue for the music club and suggest a solution to the noise. What must your answer include?",
        options: [
          "Only reasons to close the club",
          "A story about a concert",
          "A list of every student's name",
          "Reasons to keep the club and a practical solution"
        ],
        answer: 3,
        why: "Both parts of the task must be covered."
      },
      {
        q: "Which sentence develops the fact “60 students attend”?",
        options: [
          "Sixty students attend, and for many it is their only club, so closing it would leave them with nowhere to belong.",
          "60 students attend.",
          "The material says 60 students attend.",
          "There are lots of students."
        ],
        answer: 0,
        why: "It adds a consequence and explains why the fact matters."
      },
      {
        q: "How should you treat the teachers' noise complaint in the letter?",
        options: [
          "Ignore it",
          "Acknowledge it politely and offer a solution",
          "Say the teachers are wrong",
          "Make it the main argument for closing the club"
        ],
        answer: 1,
        why: "Answering the other side fairly makes your argument stronger."
      },
      {
        q: "A composition is lively and well organised but has many comma splices. Which mark is likely to be lower?",
        options: [
          "Content and structure",
          "Both equally high",
          "Language",
          "Neither"
        ],
        answer: 2,
        why: "Comma splices are errors of accuracy."
      },
      {
        q: "Which is the best first step in your plan for a directed writing task?",
        options: [
          "Write the conclusion",
          "Copy the material",
          "Choose a composition title",
          "Turn each bullet point into a paragraph"
        ],
        answer: 3,
        why: "This ensures every bullet is covered in order."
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
      ],
      [
        "Acknowledge and answer",
        "Accept a fair counter-point politely, then answer it."
      ],
      [
        "Fact + meaning",
        "Use the material's fact, then explain what it shows."
      ],
      [
        "Language marks lost by…",
        "Comma splices, agreement errors, spelling, register slips."
      ]
    ],
    practice: [
      {
        prompt: "Using the music club material, write ONE paragraph (about 80 words) of the letter to the Rector, explaining why the club's competition success matters.",
        outline: "Uses the fact (three students won a regional competition) [1]; develops it, e.g. brings pride and reputation to the school, motivates other students [1]; evaluates, e.g. shows the club produces real achievement, not just noise [1]; formal register and accurate expression [1]."
      },
      {
        prompt: "Directed writing. Material: the beach at Pointe aux Piments is covered with plastic every Monday; a group of students started a monthly clean-up; 45 volunteers came last time; a local hotel offered gloves and bags; some parents worry about safety near the water. Write an article for your school magazine (about 300 words) encouraging more students to join the clean-up, and explaining how safety will be managed.",
        outline: "Content and structure (max 10): headline and engaging opening [2]; uses and develops the material (plastic problem, growth to 45 volunteers, hotel support) [3]; persuasive purpose clear with a call to action [2]; addresses safety with practical measures (adult supervision, staying out of the water, gloves) [2]; clear paragraphing [1]. Language (max 10): semi-formal, lively register suited to students [3]; accurate grammar and punctuation [4]; varied vocabulary and sentences [3]."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Passage (original):**\n*For thirty years, Mr Joomun's bakery opened at four in the morning. Before the roads woke, the smell of warm bread drifted down the lane, and neighbours set their days by it. When the supermarket opened on the main road, he did not lower his prices or put up a sign. He simply kept baking, though the queues grew shorter each month. Last week, a handwritten note appeared on the door: \"Thank you for thirty years.\"*\n\n**(a) What time did the bakery open?** [1]\n*Model:* At four in the morning. (Retrieval: brief, exact.)\n\n**(b) Explain, in your own words, what \"neighbours set their days by it\" means.** [2]\n*Model:* The bakery was so regular that people used the smell of the bread to know what time it was (1) and to begin their daily routines (1).\n\n**(c) What does \"though the queues grew shorter each month\" suggest?** [2]\n*Model:* The bakery was slowly losing customers (1), probably to the supermarket, so it was struggling to survive (1).\n\n**(d) What is the effect of the final sentence?** [2]\n*Model:* The short, simple note tells us the bakery has closed without saying so directly (1); its gratitude, rather than anger, makes the ending moving and shows Mr Joomun's dignity (1).\n\n**(e) Give the meaning of \"drifted\" as used in the passage.** [1]\n*Model:* moved gently / slowly through the air. (Test: \"the smell moved gently down the lane\" ✓.)"
      },
      {
        title: "Common mistakes",
        body: "- **Answering from general knowledge** rather than the passage.\n- **Not matching the marks**: one point for a 2-mark question.\n- **Copying the key word** in an own-words answer (*neighbours set their days by it* → *they set their days by the bakery*).\n- **Giving a dictionary meaning** that does not fit the sentence.\n- **Naming a technique** in a language question without explaining the effect.\n- **Spending too long** on early short questions and rushing the summary at the end."
      },
      {
        title: "Exam tips",
        body: "- Read the passage once quickly for the gist, then closely for each question.\n- Use the line references; the answer is usually there or just around it.\n- For a 2-mark inference question, give **what** is suggested and **why** (with evidence).\n- Keep a steady pace: roughly one minute per mark, leaving the most time for the summary or extended question."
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
      },
      {
        q: "A retrieval question is worth [1]. How should you answer?",
        options: [
          "Briefly, with the exact fact",
          "In a long paragraph",
          "With your opinion",
          "With a quotation of the whole paragraph"
        ],
        answer: 0,
        why: "One mark needs one precise fact."
      },
      {
        q: "“Neighbours set their days by it.” Which is the best own-words answer?",
        options: [
          "Neighbours set their days by the bakery.",
          "People used the bakery's routine to know the time and start their day.",
          "The neighbours liked bread.",
          "The bakery opened every day."
        ],
        answer: 1,
        why: "It explains the meaning without repeating the key words."
      },
      {
        q: "What does “the queues grew shorter each month” suggest?",
        options: [
          "The bakery was getting more popular",
          "The bread was cheaper",
          "The bakery was losing customers",
          "The bakery was moving"
        ],
        answer: 2,
        why: "Fewer people queuing means fewer customers."
      },
      {
        q: "What does “drifted” mean in “the smell of warm bread drifted down the lane”?",
        options: [
          "Fell suddenly",
          "Stopped completely",
          "Was carried by water",
          "Moved gently through the air"
        ],
        answer: 3,
        why: "Substituting it back into the sentence makes sense."
      },
      {
        q: "Why is the final note (“Thank you for thirty years”) effective?",
        options: [
          "It shows the bakery has closed, with dignity rather than anger",
          "It gives the bakery's opening times",
          "It advertises a new shop",
          "It explains how bread is made"
        ],
        answer: 0,
        why: "The understated gratitude makes the ending moving."
      },
      {
        q: "Roughly how should you pace a reading paper?",
        options: [
          "Spend most time on the first question",
          "About one minute per mark, with extra time for longer questions",
          "Answer the summary first in 5 minutes",
          "Spend the same time on every question regardless of marks"
        ],
        answer: 1,
        why: "Marks guide time and length."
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
      ],
      [
        "Answering a 2-mark inference question",
        "What is suggested + why, with evidence."
      ],
      [
        "Pacing a reading paper",
        "About one minute per mark."
      ],
      [
        "Line references",
        "The answer is usually in, or just around, the lines named."
      ]
    ],
    practice: [
      {
        prompt: "Read: “The cyclone warning rose to class 3 overnight. By morning, the streets of Quatre Bornes were empty, shutters were bolted, and only the wind moved.” (a) What happened to the cyclone warning? [1] (b) What does “only the wind moved” suggest? [2]",
        outline: "(a) It was raised to class 3 overnight [1]. (b) Everyone was indoors / the town was deserted [1], creating an eerie, tense stillness before the storm [1]."
      },
      {
        prompt: "Read the bakery passage in the worked examples again. (a) In your own words, explain how Mr Joomun responded to the supermarket. [2] (b) Explain how the writer creates sympathy for Mr Joomun. Refer to three words or phrases. [6] (c) Summarise what the passage tells us about the bakery's importance to the neighbourhood, in no more than 30 words. [3]",
        outline: "(a) He did not compete by cutting prices or advertising [1]; he just carried on baking as before, quietly and steadily [1]. (b) Any three, 2 marks each: “thirty years” stresses long loyal service; “before the roads woke” personifies the town, showing how early and hard he worked; “neighbours set their days by it” shows how central he was to their lives; “queues grew shorter” shows gradual, painful decline; the handwritten note shows humility and gratitude, not bitterness. (c) e.g. For decades the bakery was part of daily life: its early bread marked the start of the day and neighbours relied on it as a regular part of their routine. [3: one per relevant point, within limit, own words]"
      }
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
        body: "Use these as quick reminders before every practice paper.\n\n**Directed writing:** audience, purpose, form, tone; every bullet covered; material developed, not copied.\n\n**Composition:** title key words underlined; five-minute plan; strong opening; paragraphs; planned ending; varied sentences.\n\n**Comprehension:** read the line references; own words where asked; marks guide length; inference = clue + what it suggests.\n\n**Language questions:** short quotation → technique if any → precise effect linked to the question.\n\n**Summary:** focus underlined; points numbered; own words; continuous prose; no examples or opinion; within the word limit.\n\n**Accuracy:** full stops, agreement, tense, apostrophes, confused words.\n\nCopy these onto cards and keep them in your pencil case for the last month.\n\n**How to use the checklists:** after each practice piece, tick each item you managed and circle the ones you missed. The circled items become your targets for the next week. Two or three targets at a time are enough; trying to fix everything at once rarely works."
      },
      {
        title: "Vocabulary and style",
        body: "**Precise vocabulary** lifts writing more than long words do.\n\n| Instead of | Try |\n|---|---|\n| *very big* | vast, enormous, immense |\n| *said* | muttered, insisted, admitted |\n| *walked* | strolled, trudged, hurried |\n| *good* | valuable, impressive, generous (depending on meaning) |\n| *bad* | harmful, disappointing, careless |\n\n**Learn ten words a week** in context: write each in your own sentence. Choose words that suit **your** writing topics: the sea, weather, crowds, emotions, the environment, school life.\n\n**Sentence variety:**\n- start with an adverb: *Slowly, the tide crept in.*\n- start with a subordinate clause: *Although it was late, the market was still busy.*\n- use a short sentence for impact after longer ones: *Then silence.*\n\nDo not force difficult words where a simple one is clearer."
      },
      {
        title: "The last week",
        body: "**Five days before:**\n- one full timed paper each for Paper 1 and Paper 2\n- re-read your **mistakes list** and checklists\n\n**Two days before:**\n- light practice only: plans for three composition titles, not full essays\n- check the exam timetable, venue and start times\n\n**The day before:**\n- pack: pens (blue or black, and spares), pencil, ruler, watch (if allowed), national identity or exam card\n- sleep well; no all-night revision\n\n**In the exam room:**\n- read every instruction on the front cover\n- note the time each section should end\n- answer all the required questions; a guess can earn a mark, a blank cannot\n- keep five minutes for checking\n\nStay calm if a title looks hard: there is always a choice in the composition, and a careful plan will carry you through."
      },
      {
        title: "Worked examples",
        body: "**Quick-fire model answers** to practise the formulas.\n\n**Language question:** *\"The rain hammered the tin roof.\"*\n*Model:* \"Hammered\" suggests loud, heavy, repeated blows, making the rain sound violent and almost aggressive, as if it is attacking the house.\n\n**Own words:** *\"The proposal met with widespread opposition.\"*\n*Model:* Many people disagreed with the plan.\n\n**Inference:** *\"She smiled, but her hands would not stop shaking.\"*\n*Model:* She is hiding her nerves: the smile is for show, while her shaking hands reveal fear.\n\n**Summary sentence combining two points:** *Cycling is cheaper than the bus. It also keeps people fit.*\n*Model:* Cycling is both cheaper than the bus and good for fitness.\n\n**Directed writing opening (formal email to the Rector):**\n*Dear Rector, I am writing on behalf of the Form 5 students to request that the library remain open until 5 p.m. during the examination period.*\n\n**Composition opening (narrative):**\n*Nobody noticed the boat until it was already on the reef.*"
      },
      {
        title: "Key vocabulary",
        body: "Useful words to learn **in context** for SC topics:\n\n| Topic | Words |\n|---|---|\n| Environment | pollution, conservation, sustainable, erosion, biodiversity, coral bleaching |\n| Society | community, generation, tradition, diversity, unemployment, migration |\n| Technology | access, digital, addiction, innovation, online safety |\n| Feelings | apprehensive, elated, resentful, nostalgic, relieved, bewildered |\n| Argument | admittedly, nevertheless, consequently, furthermore, in contrast |\n| Description | glistening, sweltering, desolate, bustling, murky, fragrant |\n\n**How to learn them:** write each word in a sentence about Mauritius or your own life, and use three of them in your next practice piece."
      },
      {
        title: "Common mistakes",
        body: "- **Revising by reading only.** English is a skill; you must write and be marked.\n- **Learning model essays by heart** and forcing them onto a different title.\n- **Ignoring your mistakes list** from earlier practice.\n- **Leaving the summary or composition until last** and rushing it.\n- **Using new, unfamiliar words incorrectly** to impress. Only use words you have practised.\n- **Not checking the exam timetable** and the rules about equipment."
      },
      {
        title: "Exam tips",
        body: "- In each paper, write the end time for every section at the top.\n- Read every instruction on the cover: the number of questions to answer, the word limits and the marks.\n- Keep five minutes at the end for checking: full stops, verbs, spelling."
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
      },
      {
        q: "Which is the best comment on “The rain hammered the tin roof”?",
        options: [
          "This is a good word.",
          "The writer uses a verb.",
          "“Hammered” suggests loud, heavy, repeated blows, making the rain seem violent.",
          "It makes the reader want to read on."
        ],
        answer: 2,
        why: "It explains a specific effect of the word choice."
      },
      {
        q: "Which is the best own-words version of “The proposal met with widespread opposition”?",
        options: [
          "The proposal met opposition.",
          "Everyone liked the plan.",
          "The plan was widely proposed.",
          "Many people disagreed with the plan."
        ],
        answer: 3,
        why: "It keeps the meaning without the key words."
      },
      {
        q: "“She smiled, but her hands would not stop shaking.” What can you infer?",
        options: [
          "She is hiding her nerves",
          "She is very relaxed",
          "She is cold",
          "She is angry with someone"
        ],
        answer: 0,
        why: "The shaking hands reveal the fear behind the smile."
      },
      {
        q: "Which word means “feeling worried about what might happen”?",
        options: [
          "elated",
          "apprehensive",
          "nostalgic",
          "relieved"
        ],
        answer: 1,
        why: "Apprehensive means anxious about the future."
      },
      {
        q: "Why is learning a model essay by heart risky?",
        options: [
          "Examiners never read essays",
          "It makes your essay too short",
          "It may not fit the exact title and goes off task",
          "It is always marked as copying a published text"
        ],
        answer: 2,
        why: "Relevance to the exact title is essential."
      },
      {
        q: "Which linking word introduces a contrast?",
        options: [
          "furthermore",
          "consequently",
          "firstly",
          "nevertheless"
        ],
        answer: 3,
        why: "Nevertheless shows that what follows goes against the previous point."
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
      ],
      [
        "Apprehensive",
        "Worried about what might happen."
      ],
      [
        "Nostalgic",
        "Fondly sad about the past."
      ],
      [
        "Three contrast linkers",
        "However, nevertheless, in contrast."
      ]
    ],
    practice: [
      {
        prompt: "Answer briefly: (a) Explain the effect of “the sea swallowed the last of the light”. (b) Put “The meeting was postponed indefinitely” into your own words. (c) Combine into one sentence: “The park is clean. It is also safe for children.”",
        outline: "(a) Personification/metaphor: the sea seems to take or eat the light, suggesting darkness falling completely, perhaps with a threatening mood [2]. (b) The meeting was delayed with no new date set [1]. (c) The park is both clean and safe for children [1]."
      },
      {
        prompt: "Complete a mini-mock in 50 minutes: (a) write a formal email (about 150 words) to the Rector asking for the library to stay open until 5 p.m. during the exam period; (b) write the plan and the first two paragraphs (about 200 words) of a narrative titled “The Boat on the Reef”.",
        outline: "(a) Correct opening and close [1]; clear purpose in the first sentence [1]; two developed reasons, e.g. quiet study space, access to books and computers [2]; polite formal register [1]; accurate language [1]. (b) Plan with a clear sequence and ending [2]; hook opening [1]; setting and character established with sensory detail [2]; varied sentences and accurate punctuation, including any dialogue [2]."
      }
    ]
  }
];
