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
      },
      {
        title: "Paraphrasing and combining",
        body: "Two skills turn a list of notes into a good summary.\n\n**1. Paraphrasing** (saying the same thing in different words):\n\n| Passage | Own words |\n|---|---|\n| prices keep climbing | costs are rising |\n| a growing number of families | more and more households |\n| crisper and sweeter | tastes better |\n| travel over the fence | are given to neighbours |\n\nChange the **words** and, where you can, the **sentence structure**, but never the **meaning**.\n\n**2. Combining** (joining points so that no words are wasted):\n- Two notes: *Tourism creates jobs. Tourism brings in foreign money.*\n- Combined: *Tourism creates jobs **and** earns foreign currency.* (8 words instead of 9, and it reads better)\n- Use **although**, **whereas** or **however** to join opposite points, and **as well as**, **also** or **moreover** to add.\n\n**Cutting words:** remove introductions (*The passage says that…*), repetition and examples. One general word can replace a list: *brèdes, pumpkins and chillies* → **vegetables**."
      },
      {
        title: "Worked examples",
        body: "**Passage (an original text for practice):**\n\n*On a Saturday morning in Rose-Hill, Mrs Appadoo is on her knees among rows of lettuce and chillies. Like a growing number of families, she has turned a corner of her yard into a vegetable patch. \"Prices at the market keep climbing,\" she says, \"and a packet of seeds costs less than a single cauliflower.\" Her neighbour, a retired teacher, grows tomatoes for a different reason: he wants to know exactly what has been sprayed on his food, and in his garden the answer is nothing. Many growers also mention taste. A bean picked ten minutes before dinner, they insist, is crisper and sweeter than one that has spent days on a lorry and a shelf. Parents say that children who help in the garden learn where food comes from and are more willing to eat their greens. For others, the hour spent weeding after work is simply a way to relax and stay active. And when the harvest is too big, the extra brèdes and pumpkins travel over the fence, so the garden brings neighbours together too.*\n\n**Question:** Summarise the reasons families give for growing their own vegetables. Write no more than 80 words.\n\n**Step 1: notes (relevant points only)**\n1. saves money: seeds cheaper than rising market prices\n2. no chemicals sprayed\n3. fresher, tastes better\n4. children learn about food and eat more vegetables\n5. relaxation and exercise\n6. sharing extra crops brings neighbours together\n\n(Left out: Mrs Appadoo's name, the place, the cauliflower and bean examples, \"on her knees\".)\n\n**Step 2: model summary (70 words)**\n\n*Families grow their own vegetables mainly to save money, since seeds are far cheaper than rising market prices. Gardeners also know that no chemicals have been used on their crops, and freshly picked produce tastes better than food that has travelled for days. Children who help learn where food comes from and become readier to eat vegetables. Gardening offers relaxation and exercise, and sharing surplus crops strengthens friendships between neighbours.*\n\n**Why it works:** all six points; no examples or names; own words (*surplus*, *readier*, *strengthens friendships*); points joined with *since*, *also*, *and*; well within the limit.\n\n**A weaker answer, for comparison:** *Mrs Appadoo says prices at the market keep climbing and a packet of seeds costs less than a single cauliflower. A bean picked ten minutes before dinner is crisper and sweeter.* This copies the passage, includes examples, and has only two points."
      },
      {
        title: "Common mistakes",
        body: "- **Summarising the whole passage** instead of only what the question asks (for example, including disadvantages when only advantages are wanted).\n- **Lifting:** copying long phrases straight from the passage. Short everyday words are fine, but whole phrases show no understanding.\n- **Including examples, names and numbers** that only illustrate a point. Keep the point; drop the illustration.\n- **Writing a list or bullet points** when the question asks for continuous prose.\n- **Adding opinions or outside knowledge.** \"I think gardening is wonderful\" earns nothing and wastes words.\n- **Going over the word limit.** Material beyond the limit may not be credited, and the extra words usually come from padding.\n\n**Exam tips:**\n- Spend about a third of your summary time reading and noting, and the rest writing and checking.\n- Count your words at the end and write the total if the paper asks for it.\n- Tick each note as you use it so that no point is left out."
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
      },
      {
        name: "Combining points",
        note: "Join related points into one sentence with connectives (and, also, whereas, although) to save words."
      },
      {
        name: "Lifting",
        note: "Copying whole phrases from the passage; it shows little understanding and earns fewer marks for style."
      },
      {
        name: "Generalising",
        note: "Replace a list of examples with one general word: mangoes, lychees and pineapples → tropical fruit."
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
      },
      {
        q: "Which is the best combined version of “Tourism creates jobs. Tourism brings in foreign money.”?",
        options: [
          "Tourism creates jobs and earns foreign currency.",
          "Tourism creates jobs. Also tourism brings in foreign money.",
          "Jobs and money.",
          "Tourism is very good for everyone."
        ],
        answer: 0,
        why: "It keeps both points, uses fewer words and joins them smoothly."
      },
      {
        q: "What is “lifting” in summary writing?",
        options: [
          "Making the summary longer",
          "Copying long phrases straight from the passage",
          "Leaving out the examples",
          "Using a connective"
        ],
        answer: 1,
        why: "Lifting means copying the writer's words instead of using your own."
      },
      {
        q: "Which general word best replaces “brèdes, pumpkins and chillies”?",
        options: [
          "fruit",
          "plants",
          "vegetables",
          "spices"
        ],
        answer: 2,
        why: "All three are vegetables; “plants” is too vague and the others are inaccurate."
      },
      {
        q: "Which connective best joins two contrasting points?",
        options: [
          "moreover",
          "also",
          "as well as",
          "whereas"
        ],
        answer: 3,
        why: "“Whereas” shows a contrast; the others add similar points."
      },
      {
        q: "You are asked to summarise only the advantages of a new road. What should you do with the disadvantages in the passage?",
        options: [
          "Leave them out",
          "Put them in the last sentence",
          "Put them in brackets",
          "Write them as a list"
        ],
        answer: 0,
        why: "A summary includes only what the question asks for."
      },
      {
        q: "What is the safest way to handle a word limit?",
        options: [
          "Go a little over if your points are good",
          "Stay within it and count your words",
          "Write about half the limit",
          "Ignore it if your handwriting is neat"
        ],
        answer: 1,
        why: "Words beyond the limit may not be credited, so plan to stay inside it."
      }
    ],
    written: {
      prompt: "In no more than 80 words, summarise the advantages AND disadvantages of tourism for Mauritius, using what you know from your Geography lessons. Write in continuous prose and your own words.",
      outline: "Advantages: jobs, foreign income, infrastructure, demand for local products/crafts. Disadvantages: pressure on beaches/reefs, water and energy use, seasonal/low-paid jobs, rising prices/land use. Continuous prose, ≤80 words, balanced."
    },
    practice: [
      {
        prompt: "Read this passage: “Cycling to school has many benefits. It costs nothing once you own a bike, so families save on bus fares. Riders arrive awake and alert because the exercise wakes up the body and the mind. Cycling also keeps young people fit, which protects their health in later life. Finally, every bicycle on the road means one fewer car, so there is less traffic and less pollution near schools.” Write the four benefits of cycling to school in note form, using your own words.",
        outline: "One mark each for: (1) saves money / no fares; (2) students arrive alert and ready to learn; (3) keeps them fit / good for long-term health; (4) less traffic and pollution. Notes must be in own words (e.g. not “wakes up the body and the mind”). Total 4."
      },
      {
        prompt: "Read this passage: “Many schools now allow students to use tablets in class. Supporters say tablets let students look up information instantly and carry all their books in one light device. Teachers can set quizzes that are marked at once, so students know straight away what they got wrong. However, critics point out that tablets are expensive and can break. Some students are distracted by games and messages, and long hours looking at a screen may strain the eyes. There are also worries that students write by hand less often.” Summarise the advantages AND disadvantages of using tablets in class. Write no more than 70 words, in continuous prose and in your own words.",
        outline: "Advantages (1 mark each, max 3): quick access to information; lighter than carrying many books; instant marking/feedback. Disadvantages (1 mark each, max 4): costly; easily damaged; distraction from games/messages; eye strain; less handwriting practice. Style (up to 3): own words, points combined with connectives, continuous prose, within 70 words, no opinions. Total 10."
      }
    ],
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
      ],
      [
        "Lifting",
        "Copying whole phrases from the passage instead of using your own words."
      ],
      [
        "Combine: “It is cheap. It is quick.”",
        "It is cheap and quick."
      ],
      [
        "What to leave out of a summary",
        "Examples, names, figures, repetition and opinions."
      ],
      [
        "Connectives for contrasting points",
        "whereas, although, however"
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
      },
      {
        title: "Worked examples",
        body: "**Passage (original, for practice):**\n\n*The bus to Mahébourg was late again. Anaïs stood under the shelter with her school bag clutched to her chest, watching the clouds gather over the mountain. Around her, the other passengers had fallen into the weary silence of people who had waited too often. An old man sighed, folded his newspaper into a fan and flapped it at his face. When at last the bus groaned round the corner, nobody cheered; they simply shuffled forward, as if they had expected nothing better.*\n\n**Q1 (literal, 1 mark).** What was Anaïs holding?\n- **Model answer:** Her school bag.\n- *Comment:* one mark, one fact; no need for a full paragraph.\n\n**Q2 (own words, 2 marks).** Explain in your own words how the passengers behaved while they waited.\n- **Model answer:** They were quiet and tired, like people who are fed up because they have had to wait many times before.\n- *Comment:* \"weary silence\" becomes **quiet and tired**; \"waited too often\" becomes **had to wait many times before**. Two ideas for two marks.\n\n**Q3 (inference, 2 marks).** What does \"as if they had expected nothing better\" suggest about the passengers' view of the bus service?\n- **Model answer:** It suggests they think the service is usually poor, so they have stopped hoping for anything better and simply accept the delay.\n- *Comment:* states the idea (poor service, low expectations) and the attitude (resigned acceptance).\n\n**Q4 (language, 3 marks).** Explain the effect of the phrase \"the bus groaned round the corner\".\n- **Model answer:** The word \"groaned\" gives the bus a human sound of pain or effort (personification). It suggests the bus is old and struggling, and it matches the tired, unhappy mood of the passengers, as if the bus itself is weary of the journey.\n- *Comment:* names the technique, explains the literal picture, then links it to the mood of the whole passage: three clear points for three marks."
      },
      {
        title: "Common mistakes",
        body: "- **Answering a different question.** A *why* question needs a reason, not a description of *what* happened. Underline the question word.\n- **Copying when own words are required.** If the question says \"in your own words\", lifted phrases score little.\n- **Too few points for the marks.** A 3-mark question with one point can score only one mark.\n- **Long quotations.** Copying a whole sentence does not show which words matter. Quote only the key word or phrase.\n- **Naming a technique without explaining it.** \"This is personification\" earns little; say what picture it creates and what feeling it gives.\n- **Looking in the wrong part of the passage.** If the question gives line or paragraph numbers, the answer is there and only there."
      },
      {
        title: "Exam tips",
        body: "- **Read the passage once for the gist** before looking at the questions, then read each question and go back to the right part.\n- **Use the marks as a guide** to both length and number of points, and keep an eye on time: about one to one and a half minutes per mark.\n- **Write in full sentences** for explanation questions, but keep literal answers short.\n- **For language questions, use the three-step pattern:** quote the words, explain the meaning, then explain the effect on the reader.\n- **Leave a line** after each answer so you can add a point if you think of one later.\n- **Do not leave blanks.** A sensible attempt can still earn a mark."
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
      },
      {
        name: "Language questions",
        note: "Quote the key words, explain what they mean or show, then explain their effect on the reader or the mood."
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
      },
      {
        q: "A question begins “Explain the effect of the phrase…”. What type of question is it?",
        options: [
          "Literal",
          "Language",
          "Summary",
          "Vocabulary list"
        ],
        answer: 1,
        why: "It asks how the writer's words work, which is a language question."
      },
      {
        q: "“The bus groaned round the corner.” Which technique is used?",
        options: [
          "Simile",
          "Alliteration",
          "Personification",
          "Rhetorical question"
        ],
        answer: 2,
        why: "A bus cannot groan; giving it a human action is personification."
      },
      {
        q: "A question asks about lines 5–9 only. Where should you look for the answer?",
        options: [
          "Anywhere in the passage",
          "In the first paragraph",
          "In the last paragraph",
          "Only in lines 5–9"
        ],
        answer: 3,
        why: "The answer is in the lines the question gives."
      },
      {
        q: "Which answer is “lifted” from the passage “the weary silence of people who had waited too often”?",
        options: [
          "They were in a weary silence of people who had waited too often.",
          "They were quiet and fed up.",
          "They were tired of waiting again.",
          "They said nothing because they were used to delays."
        ],
        answer: 0,
        why: "It copies the writer's phrase word for word."
      },
      {
        q: "Which is the best short quotation to support the idea that the passengers were not excited when the bus came?",
        options: [
          "“The bus to Mahébourg was late again.”",
          "“nobody cheered”",
          "“watching the clouds gather over the mountain”",
          "“An old man sighed, folded his newspaper into a fan and flapped it at his face.”"
        ],
        answer: 1,
        why: "It is short and directly shows the lack of excitement."
      },
      {
        q: "A question asks “Why did Anaïs clutch her bag?” Which kind of answer is needed?",
        options: [
          "A description of the bag",
          "A quotation only",
          "A reason",
          "A summary of the passage"
        ],
        answer: 2,
        why: "“Why” questions need a reason or explanation."
      }
    ],
    written: {
      prompt: "Read this sentence: “The old market was a labyrinth of narrow alleys, where vendors bellowed their prices and the air was thick with the scent of spices.” (a) In your own words, explain what the market was like to move around in. (b) In your own words, describe the noise and the smell. (c) What impression of the market does the writer create overall? Support your answer with one short quotation.",
      outline: "(a) Confusing / easy to get lost in, with many small, tight paths (rephrasing “labyrinth” and “narrow alleys”). (b) Sellers shouted loudly about their prices; strong smell of spices filled the air (not copying “bellowed” or “thick”). (c) Busy, lively, crowded, full of the senses; supported by a short quotation such as “bellowed” or “thick with the scent”."
    },
    practice: [
      {
        prompt: "Read: “The village shop was tiny and crammed with goods: sacks of rice leaned against tins of sardines, and bunches of bananas hung from the ceiling like green chandeliers. Mr Lan, the owner, knew every customer by name.” (a) Give two things sold in the shop. (b) In your own words, what was the shop like inside? (c) What does the last sentence suggest about Mr Lan?",
        outline: "(a) Any two: rice, sardines, bananas [2]. (b) Small and very full / packed with goods, no spare space [2; own words, not “tiny and crammed”]. (c) He is friendly / knows his community well / the shop is a local place with loyal, regular customers [1 for idea, 1 for linking to “knew every customer by name”]. Total 6."
      },
      {
        prompt: "Read: “The cyclone had passed in the night. In the morning the street was unrecognisable: tin roofs lay crumpled like paper in the gardens, and a fallen flame tree sprawled across the road, its red flowers scattered like spilt paint. Yet, by nine o'clock, neighbours were already out with saws and brooms, calling to one another and laughing as they worked.” (a) In your own words, explain how the street had changed. (b) Explain the effect of the two similes “like paper” and “like spilt paint”. (c) How does the mood change in the last sentence? Support your answer with a short quotation.",
        outline: "(a) It was so damaged it looked completely different; roofs were wrecked and a tree had fallen across the road [2; own words]. (b) “like paper”: roofs, normally strong, look flimsy and easily destroyed, showing the cyclone's power [2]; “like spilt paint”: bright, messy scattering of colour, suggests chaos but also a strange beauty [2]. (c) From destruction to hope/community spirit [1]; quotation such as “laughing as they worked” or “calling to one another” [1]; brief explanation [1]. Total 9."
      }
    ],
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
      ],
      [
        "Three steps for a language answer",
        "Quote the words, explain the meaning, explain the effect."
      ],
      [
        "Time per mark (rough guide)",
        "About 1 to 1½ minutes."
      ],
      [
        "“Why” question needs…",
        "A reason, not a description."
      ],
      [
        "Personification",
        "Giving a human quality or action to a thing, e.g. “the bus groaned”."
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
        body: "Strong writing uses the **exact** word, not a vague one.\n\n| Vague | More precise |\n|---|---|\n| walked | strolled, trudged, marched, crept |\n| said | whispered, insisted, muttered, announced |\n| nice | welcoming, delicious, elegant, peaceful |\n| big | vast, towering, bulky, spacious |\n\nEach precise word carries a **connotation**: the feeling it suggests. *Slim* and *skinny* both mean thin, but *slim* is positive and *skinny* can sound negative.\n\n**Register:** match the word to the reader. In a formal report, write *children* not *kids*, *a great deal* not *loads*.\n\n**Building vocabulary:** keep a notebook of new words from your reading, with the sentence where you met them, and use each one in a sentence of your own within a week.\n\n**Formal and informal equivalents** (useful for letters, reports and essays):\n\n| Informal | Formal |\n|---|---|\n| get | obtain, receive |\n| find out | discover |\n| a lot of | a great deal of, many |\n| put off | postpone |\n| give up | abandon |\n| think about | consider |\n\nPhrasal verbs (*put off*, *find out*) are fine in stories and friendly letters, but a single formal verb often suits a report or a letter to an official better."
      },
      {
        title: "Key vocabulary: roots and word families",
        body: "Many English words are built from Latin and Greek **roots**. Knowing a few dozen roots lets you work out hundreds of words.\n\n| Root | Meaning | Examples |\n|---|---|---|\n| aud | hear | audible, audience, audition |\n| bene | good, well | benefit, benevolent |\n| mal | bad | malfunction, malnourished |\n| chron | time | chronological, chronic |\n| spect | look | spectator, inspect, prospect |\n| port | carry | transport, portable, export |\n| dict | say | predict, contradict, dictionary |\n| graph | write | autograph, biography |\n\n**Word families:** learn the whole family so you can use the right form in a sentence.\n- *decide* (verb), *decision* (noun), *decisive* (adjective), *decisively* (adverb)\n- *anxious*, *anxiety*, *anxiously*\n\n**Synonyms are rarely exact.** *Glance*, *stare* and *peer* all mean \"look\", but each describes a different way of looking. When you choose a word, ask: does it fit the **meaning**, the **feeling** and the **formality** of the sentence?"
      },
      {
        title: "Worked examples",
        body: "**Example 1 (meaning in context).** *\"The new manager was* ***meticulous****: she checked every receipt twice and noticed a missing rupee.\"*\n- Clues: \"checked every receipt twice\", \"noticed a missing rupee\".\n- **Answer:** very careful and precise about details.\n- Test: \"The new manager was very careful about details\" ✓ fits.\n\n**Example 2 (word with several meanings).** *\"The sudden rain* ***dampened*** *the crowd's enthusiasm.\"*\n- \"Dampened\" can mean \"made slightly wet\", but enthusiasm cannot get wet.\n- **Answer:** reduced, made less lively.\n\n**Example 3 (using word parts).** *\"The ink was* ***indelible****, so the stain stayed on her shirt.\"*\n- in- (not) + delete + -ible (can be) → \"cannot be removed\".\n- **Answer:** permanent; impossible to wash out.\n\n**Example 4 (improving precision).** *\"The nice old lady said hello and walked into the big market.\"*\n- **Improved:** *\"The cheerful old lady called out a greeting and shuffled into the bustling market.\"*\n- *Comment:* \"cheerful\" names the kind of niceness; \"called out a greeting\" shows how she spoke; \"shuffled\" suggests her age; \"bustling\" tells us the market is busy rather than just large.\n\n**Example 5 (connotation).** Compare *\"The politician was* ***determined****\"* with *\"The politician was* ***stubborn****.\"* Both mean she would not change her mind, but \"determined\" praises her and \"stubborn\" criticises her."
      },
      {
        title: "Common mistakes",
        body: "- **Giving a meaning that does not fit the sentence.** Always put your answer back in the sentence and read it.\n- **Explaining with the same word.** \"Postponed means it was postponed\" earns nothing; use a different word.\n- **Changing the word class.** If the word is an adjective (*tranquil*), your answer should be an adjective (*calm*), not a noun (*calmness*).\n- **Using \"fancy\" words wrongly.** A long word used in the wrong place is worse than a simple word used correctly.\n- **Ignoring connotation.** Calling a friend \"skinny\" or \"cunning\" in a compliment sends the wrong message.\n- **Mixing registers.** Slang (*loads*, *kids*, *gonna*) in a formal letter or report loses marks for style.\n\n**Exam tip:** when a vocabulary question carries one mark, a single precise word or short phrase is enough. Do not write a long explanation that contains a wrong meaning as well as the right one."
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
      },
      {
        name: "Word roots",
        note: "Latin and Greek roots carry meaning: aud (hear), bene (good), mal (bad), chron (time), spect (look), port (carry), dict (say)."
      },
      {
        name: "Word class",
        note: "A meaning answer should be the same part of speech as the word in the passage (adjective for adjective, verb for verb)."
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
      },
      {
        q: "“The meticulous manager checked every receipt twice.” What does “meticulous” mean here?",
        options: [
          "Rude",
          "Very careful about details",
          "Lazy",
          "Fast"
        ],
        answer: 1,
        why: "Checking every receipt twice shows great care with details."
      },
      {
        q: "What does the root “mal-” mean, as in “malfunction”?",
        options: [
          "Many",
          "Good",
          "Bad or badly",
          "Again"
        ],
        answer: 2,
        why: "A malfunction is a fault, so the root “mal” means bad or badly."
      },
      {
        q: "Which root means “hear”?",
        options: [
          "spect",
          "port",
          "graph",
          "aud"
        ],
        answer: 3,
        why: "Aud gives audible, audience and audition."
      },
      {
        q: "Which verb is the most precise replacement for “ran quickly” in a race?",
        options: [
          "sprinted",
          "moved",
          "went",
          "strolled"
        ],
        answer: 0,
        why: "“Sprinted” means ran at full speed; “strolled” means walked slowly."
      },
      {
        q: "“The rain dampened their enthusiasm.” What does “dampened” mean here?",
        options: [
          "Made wet",
          "Reduced",
          "Increased",
          "Dried"
        ],
        answer: 1,
        why: "Enthusiasm cannot get wet, so the meaning is “reduced”."
      },
      {
        q: "Which word praises a person who will not change her mind?",
        options: [
          "stubborn",
          "pig-headed",
          "determined",
          "obstinate"
        ],
        answer: 2,
        why: "“Determined” has a positive connotation; the others criticise."
      }
    ],
    written: {
      prompt: "Explain the meaning of each underlined word as it is used, in a word or short phrase: (a) “The meeting was postponed because of the cyclone warning.” — postponed. (b) “Her reply was so terse that we knew she was annoyed.” — terse. (c) “The lagoon was tranquil in the early morning.” — tranquil. Then (d) rewrite this sentence with more precise words: “The nice man walked to the big boat.”",
      outline: "(a) Put off until later / delayed. (b) Short and abrupt / curt. (c) Calm, still, peaceful. (d) Any version with precise, fitting replacements for nice, walked and big, e.g. “The friendly fisherman strolled towards the huge trawler.” One mark per part."
    },
    practice: [
      {
        prompt: "Give the meaning of each word in bold as it is used: (a) “The road was **impassable** after the floods.” (b) “He gave a **candid** answer, admitting every mistake.” (c) “The film was so **tedious** that half the audience fell asleep.” (d) Write one sentence using “benefit” as a verb and one using “beneficial”.",
        outline: "(a) Could not be travelled along / blocked [1]. (b) Honest, frank [1]. (c) Boring, dull and too long [1]. (d) Verb sentence correct, e.g. “The new park will benefit the whole village.” [1]; adjective sentence correct, e.g. “Regular exercise is beneficial.” [1]. Total 5."
      },
      {
        prompt: "Read: “The harbour, usually a tranquil place, was transformed into a scene of frantic activity. Fishermen hauled their boats up the beach while anxious families scanned the darkening sky. The radio crackled with ominous warnings.” (a) Give the meaning of “tranquil”, “frantic” and “ominous” as used here. (b) Explain how the writer's choice of words creates a sense of danger. Refer to at least two words or phrases. (c) Rewrite the second sentence in a calm tone by changing three words, and explain how your changes alter the mood.",
        outline: "(a) tranquil: calm, peaceful [1]; frantic: wild and hurried, desperate [1]; ominous: threatening, suggesting something bad is coming [1]. (b) Two well-chosen references, e.g. “frantic” suggests panic; “anxious … darkening sky” shows fear of a storm; “ominous warnings” predicts disaster [2 per developed point, max 4]. (c) Three sensible changes, e.g. “Fishermen pulled their boats up the beach while relaxed families watched the evening sky.” [2]; explanation that the mood becomes peaceful [1]. Total 10."
      }
    ],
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
      ],
      [
        "Root “spect”",
        "look (spectator, inspect)"
      ],
      [
        "Root “chron”",
        "time (chronological, chronic)"
      ],
      [
        "“Indelible” means",
        "cannot be removed; permanent"
      ],
      [
        "Test for a meaning answer",
        "Put it back into the sentence: does it fit?"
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
      },
      {
        title: "Pace, tension and time",
        body: "**Pace** is the speed at which a story seems to move.\n- **Slow the pace** at the important moment: zoom in on small details, thoughts and senses. A few seconds of the climax can fill a whole paragraph.\n- **Speed up** the less important parts: *For the next hour we walked in silence.* One sentence can cover a long time.\n\n**Building tension:**\n- Delay: make the reader wait for the answer to a question (*What was behind the door?*).\n- Hints and warnings (**foreshadowing**): *Nobody noticed the dark line of cloud on the horizon.*\n- Short sentences and fragments at the peak: *A crack. Then silence.*\n- A ticking clock: a time limit adds pressure (*the last boat left at six*).\n\n**Handling time:**\n- Most exam stories work best in **chronological order**.\n- A short **flashback** (a jump back to an earlier event) can explain a character's feelings, but signal it clearly with the past perfect: *She **had promised** her grandmother she would never go there.*\n- Avoid stories that cover years; one afternoon or one evening is plenty."
      },
      {
        title: "Worked examples",
        body: "**A five-minute plan** for the title *\"The Wrong Bus\"*:\n- **Opening:** narrator realises, as the doors close, that the bus is going the wrong way.\n- **Build-up:** unfamiliar places pass; phone battery almost dead; little money.\n- **Climax:** gets off at an empty stop as it grows dark; a stranger approaches.\n- **Resolution:** the stranger is a kind shopkeeper who lends a phone; narrator reflects on panic and kindness.\n- **Feeling to show:** panic turning into relief. **Image to use:** the fields of cane \"that all looked exactly the same\".\n\n**Model opening (original), with comments:**\n\n*The doors hissed shut behind me before I noticed the sign. Curepipe, not Quatre Bornes. I grabbed the rail as the bus lurched forward, and a cold drop of panic slid down my back. Outside, the familiar shops slipped away one by one, replaced by fields of cane that all looked exactly the same. I had a few coins in my pocket, a phone with two per cent battery, and no idea where I was going.*\n\n- **Starts with action** (\"The doors hissed shut\"), not with waking up or a weather report.\n- **Short sentence** (\"Curepipe, not Quatre Bornes.\") delivers the problem with a jolt.\n- **Shows the feeling** (\"a cold drop of panic slid down my back\") instead of saying \"I was scared\".\n- **Precise details** (two per cent battery, a few coins) raise the stakes and make the problem believable.\n\n**Model ending, with comments:**\n\n*When the bus finally dropped me at my own stop, the streetlights were on. I looked back at the cane fields, dark now and still exactly the same, and realised I would never again be quite so sure of the way home.*\n\n- **Echoes the opening** image of the cane fields, giving the story a shape.\n- **Shows change** in the narrator, a quiet reflection rather than a moral lecture."
      },
      {
        title: "Common mistakes",
        body: "- **Too much plot.** Ten events in 450 words leaves no room for detail. Choose one main event and develop it.\n- **A slow start.** Waking up, eating breakfast and describing the weather before anything happens loses the reader.\n- **Telling instead of showing.** \"I was terrified\" is weaker than one physical detail that shows fear.\n- **Tense slips.** Starting in the past and drifting into the present (\"Then he opens the door\") is one of the most common errors.\n- **Dialogue overload.** Long conversations about nothing slow the story; keep speech short and purposeful, and punctuate it correctly.\n- **Weak endings.** \"It was all a dream\", \"Then I woke up\" or a sudden rescue from nowhere make the whole story feel pointless.\n\n**Exam tips:**\n- Spend about five minutes planning and five minutes checking.\n- Aim for the word count given; quality matters more than length.\n- Check that the story clearly fits the title, especially if the title is a quotation such as a final line you must end with."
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
      },
      {
        name: "Pace",
        note: "Slow down the key moment with detail and senses; speed up less important parts with summary sentences."
      },
      {
        name: "Foreshadowing",
        note: "An early hint of what will happen later, used to build tension."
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
      },
      {
        q: "How should you handle pace at the climax of a story?",
        options: [
          "Speed through it in one sentence",
          "Slow it down with detail, thoughts and senses",
          "Skip it and go to the ending",
          "Write it as dialogue only"
        ],
        answer: 1,
        why: "Slowing the key moment makes it more intense for the reader."
      },
      {
        q: "What is foreshadowing?",
        options: [
          "A description of shadows",
          "The final line of a story",
          "An early hint of what will happen later",
          "A flashback to the past"
        ],
        answer: 2,
        why: "Foreshadowing plants a clue about later events and builds tension."
      },
      {
        q: "Which opening sentence hooks the reader best?",
        options: [
          "I woke up and had breakfast.",
          "It was a normal day.",
          "This story is about a trip.",
          "The doors hissed shut before I noticed the sign."
        ],
        answer: 3,
        why: "It begins with action and creates a question in the reader's mind."
      },
      {
        q: "Which sentence keeps the past tense correctly?",
        options: [
          "She ran to the gate and pushed it open.",
          "She ran to the gate and pushes it open.",
          "She runs to the gate and pushed it open.",
          "She ran to the gate and is pushing it open."
        ],
        answer: 0,
        why: "Both verbs, ran and pushed, are in the past tense."
      },
      {
        q: "Which tense signals a short flashback in a past-tense story?",
        options: [
          "The past perfect (had + past participle)",
          "The present tense",
          "The future tense",
          "The imperative"
        ],
        answer: 0,
        why: "The past perfect shows an event earlier than the main story, e.g. “she had promised”."
      },
      {
        q: "How many main events should a 400-word exam story usually have?",
        options: [
          "As many as possible",
          "At least five",
          "None",
          "One main event, well developed"
        ],
        answer: 3,
        why: "A single focused event leaves room for detail and tension."
      }
    ],
    written: {
      prompt: "Write a story titled “The Storm” (about 350–450 words). Plan first in a few lines: opening, build-up, climax, resolution.",
      outline: "Content: clear focus on a storm; engaging opening (action, dialogue or striking detail); tension builds to a clear climax; satisfying resolution. Style: shows feelings through actions and senses; varied sentence lengths; any dialogue correctly punctuated. Accuracy: consistent tense and viewpoint, correct spelling and paragraphing. Uses the title directly."
    },
    practice: [
      {
        prompt: "Rewrite this paragraph to show, not tell, and to vary sentence length: “I was very nervous before the race. I was at the start line. Everyone was looking at me. Then the race started and I ran.” (about 80–120 words)",
        outline: "Feelings shown through physical detail (e.g. shaking hands, dry mouth, heartbeat) [2]; senses used (crowd noise, heat, smell of grass) [2]; at least one short sentence for effect and one longer sentence [2]; consistent past tense and accurate punctuation [2]. Total 8."
      },
      {
        prompt: "Write a story that begins with the words: “Nobody noticed the dark line of cloud on the horizon.” (about 350–450 words). Plan first in a few lines.",
        outline: "Plan with opening, build-up, climax, resolution [2]. Content and structure (up to 8): uses the given opening, foreshadowing developed into tension, one clear main event, climax slowed with detail, satisfying resolution that shows change or echoes the opening. Style (up to 6): shows feelings, varied sentences, precise vocabulary, any dialogue purposeful. Accuracy (up to 4): consistent tense and viewpoint, paragraphing, punctuation of speech, spelling. Total 20."
      }
    ],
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
      ],
      [
        "Pace",
        "How fast a story seems to move; slow down the key moment."
      ],
      [
        "Foreshadowing",
        "An early hint of later events."
      ],
      [
        "Signalling a flashback",
        "Use the past perfect: “she had promised…”."
      ],
      [
        "Good way to shape an ending",
        "Echo an image from the opening and show a change."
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
      },
      {
        title: "Key vocabulary for description",
        body: "Precise verbs and adjectives do most of the work in description. Build banks of words like these and use them carefully.\n\n| Light | Sound | Movement | Texture |\n|---|---|---|---|\n| glimmer | rustle | drift | coarse |\n| glare | murmur | sway | brittle |\n| flicker | clatter | scurry | velvety |\n| shimmer | hiss | lurch | gritty |\n| gloom | thud | glide | slick |\n\n**Verbs beat adjectives.** *\"The bus was very loud and slow\"* tells; *\"The bus rattled and wheezed up the hill\"* shows.\n\n**Sound devices:**\n- **Alliteration**: repeated first sounds, e.g. *the slow, soft slap of the sea*\n- **Onomatopoeia**: words that sound like their meaning, e.g. *crackle*, *sizzle*, *thud*\n\n**Pathetic fallacy**: using weather or surroundings to reflect a mood, e.g. heavy grey clouds over a sad scene.\n\n**Sentence variety:** a long, flowing sentence suits a calm scene; short sentences suit tension. A one-word sentence used once (*Silence.*) can be powerful."
      },
      {
        title: "Worked examples",
        body: "**Example 1: improving a flat paragraph.**\n\n*Before:* \"The beach was nice in the morning. The sea was blue and the sand was white. There were some boats. It was quiet.\"\n\n*After (original model):* \"At six o'clock the lagoon lay perfectly still, a sheet of pale glass stretching to the reef. The sand was cool under my feet and still printed with the tiny tracks of crabs. Two pirogues rested on their sides near the water's edge, their painted names faded by years of sun. Somewhere behind the filao trees a dog barked once, and then the only sound was the slow, soft slap of water against the shore.\"\n\n**What changed:**\n- Vague words (*nice*, *some*) replaced with precise detail (*pirogues*, *filao trees*, *tracks of crabs*).\n- More senses: **touch** (cool sand) and **sound** (a single bark, the slap of water), not only sight.\n- Imagery: the lagoon as \"a sheet of pale glass\" (metaphor) and alliteration in \"slow, soft slap\".\n- Mood: every detail supports calm and stillness.\n\n**Example 2: a plan for \"Describe a busy market at its busiest moment\".**\n1. **Wide view** from the entrance: noise, crowd, colours.\n2. **Zoom in** on one stall: the vegetable seller, her voice, her hands.\n3. **Smells and tastes**: spices, frying snacks, ripe fruit.\n4. **A moment of contrast**: a quiet old man sitting still amid the rush.\n5. **Ending image**: the sun reaching the tin roof as the noise rises again.\n\nEach paragraph has one focus, and the plan moves from wide to close-up and back out: a clear shape with no storyline."
      },
      {
        title: "Common mistakes",
        body: "- **Turning the description into a story.** If events start to happen one after another, you have drifted into narrative. Keep the focus on the scene.\n- **Listing.** \"There was a table, a chair, a lamp and a bed\" is an inventory, not a description. Choose fewer details and develop each one.\n- **Overloading with adjectives.** \"The big, old, dark, scary, creepy house\" is weaker than one precise word and a strong verb.\n- **Clichés** such as \"as quiet as a mouse\" or \"the sun was shining brightly\". Invent fresh comparisons.\n- **Mixing moods.** A peaceful scene spoiled by random \"terrifying\" words confuses the reader. Choose a mood and stay with it, unless you are deliberately showing a change.\n- **Sight only.** Using one sense makes a flat picture. Include at least three senses.\n\n**Exam tip:** a short plan listing your structure, the mood, and three or four strong images will keep your description focused and stop it becoming a story."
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
      },
      {
        name: "Pathetic fallacy",
        note: "Using weather or surroundings to reflect a character's mood or the atmosphere."
      },
      {
        name: "Sound devices",
        note: "Alliteration repeats first sounds; onomatopoeia uses words that sound like their meaning (crackle, thud)."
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
      },
      {
        q: "Which is an example of onomatopoeia?",
        options: [
          "The sea was a mirror.",
          "The fire crackled.",
          "The tree was old.",
          "The sky was as grey as ash."
        ],
        answer: 1,
        why: "“Crackled” sounds like the noise it describes."
      },
      {
        q: "Grey, heavy clouds gather over a funeral scene. What is this technique called?",
        options: [
          "Alliteration",
          "Onomatopoeia",
          "Pathetic fallacy",
          "Flashback"
        ],
        answer: 2,
        why: "The weather reflects the sad mood: pathetic fallacy."
      },
      {
        q: "Which sentence shows rather than tells?",
        options: [
          "The bus was very loud and slow.",
          "The bus was noisy.",
          "The bus was old.",
          "The bus rattled and wheezed up the hill."
        ],
        answer: 3,
        why: "Precise verbs let the reader hear and picture the bus."
      },
      {
        q: "Which phrase uses alliteration?",
        options: [
          "the slow, soft slap of the sea",
          "the big blue sea",
          "the sea was calm",
          "the waves came in"
        ],
        answer: 0,
        why: "The repeated “s” sound at the start of words is alliteration."
      },
      {
        q: "What is the main problem with “There was a table, a chair, a lamp and a bed”?",
        options: [
          "It is a list with no developed detail",
          "It uses too many senses",
          "It is too poetic",
          "It uses metaphor"
        ],
        answer: 0,
        why: "Listing objects gives no picture or mood; fewer, developed details work better."
      },
      {
        q: "Which word best describes the texture of an old, dry leaf?",
        options: [
          "velvety",
          "slick",
          "glimmering",
          "brittle"
        ],
        answer: 3,
        why: "Brittle means hard and easily broken, which suits a dry leaf."
      }
    ],
    written: {
      prompt: "Describe a beach or lagoon at two different times of day (about 350–450 words).",
      outline: "Clear contrast between the two times; uses at least three senses; fresh imagery (similes, metaphors, personification); clear mood in each part; paragraphed with one focus each; little or no plot; precise vocabulary; accurate spelling and punctuation; strong final image."
    },
    practice: [
      {
        prompt: "Write one paragraph (about 100 words) describing a school canteen at lunchtime. Use at least three senses, one simile or metaphor, and one example of onomatopoeia. Underline each technique.",
        outline: "Three or more senses used [3]; simile or metaphor that is fresh and fitting [1]; onomatopoeia used naturally [1]; techniques underlined correctly [1]; clear mood, no story, accurate sentences [2]. Total 8."
      },
      {
        prompt: "Describe a street in your town just before and during a heavy rainstorm (about 350–450 words). Plan your structure first and choose a mood for each part.",
        outline: "Plan showing structure (e.g. contrast before/during, or zoom) [2]. Content and structure (up to 8): description not story; clear change of mood from before to during; one focus per paragraph; strong ending image. Style (up to 6): range of senses, fresh imagery, precise verbs, varied sentences, sound devices or pathetic fallacy. Accuracy (up to 4): tense consistency, punctuation, spelling, paragraphing. Total 20."
      }
    ],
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
      ],
      [
        "Onomatopoeia",
        "A word that sounds like what it means: hiss, thud, sizzle."
      ],
      [
        "Pathetic fallacy",
        "Weather or setting that reflects mood."
      ],
      [
        "Verbs or adjectives?",
        "Strong verbs often describe better than piles of adjectives."
      ],
      [
        "How many senses should you aim for?",
        "At least three, not only sight."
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
        body: "Use **PEEL** for each main paragraph:\n\n| | |\n|---|---|\n| **P**oint | Clear topic sentence |\n| **E**vidence | an example, fact or experience |\n| **E**xplain | why it supports your view |\n| **L**ink | back to the question |\n\n**Counter-argument:** show you understand the other side, then answer it.\n*Some argue that new hotels create jobs. However, these jobs depend on clean beaches, which over-development would damage.*\n\n**Persuasive techniques** (use with judgement): rhetorical questions, a rule of three, direct address, a short emphatic sentence.\n\n**Connectives:** *Firstly, Furthermore, In addition, On the other hand, Nevertheless, Consequently, In conclusion.*\n\n**Conclusion:** restate your position in fresh words and leave the reader with a strong final thought; do not add new arguments.\n\n**Types of evidence you can use in an exam** (where you cannot look things up):\n- **Personal experience:** *At my own school, the canteen queue lasts twenty minutes.*\n- **Common knowledge:** *Most families now own at least one mobile phone.*\n- **A typical example:** *A student who sleeps only five hours will struggle to concentrate in class.*\n- **An expert view, stated generally:** *Doctors often advise teenagers to sleep eight to ten hours.*\n\nUse evidence you can stand behind. A specific, believable example persuades better than a dramatic statistic that the reader suspects you invented.\n\n**Tone:** confident but reasonable. Words such as *clearly*, *surely* and *undoubtedly* add force, but use them where your reasoning is strong, not to cover a weak point."
      },
      {
        title: "Worked examples",
        body: "Title: *\"Every secondary school should grow its own vegetable garden.\" Do you agree?*\n\n**Model introduction (original):**\n*Across Mauritius, many teenagers can name a dozen brands of crisps but not a single variety of brède. At the same time, schools struggle to find room in a busy timetable for practical learning. I believe that every secondary school should have its own vegetable garden, because it teaches useful skills, improves health and brings the school community together.*\n\n- Opens with a **striking contrast** to hook the reader.\n- States the position **clearly in one sentence**.\n- Previews **three reasons**, which become the three main paragraphs.\n\n**Model PEEL paragraph:**\n*(P) First, a garden teaches skills that no textbook can. (E) Students who plant seeds, water them and protect them from pests learn patience, responsibility and some basic science. (E) These are skills employers value and that many young people never practise, because almost everything they eat comes from a shop. (L) A garden therefore gives schools a simple way to prepare students for real life.*\n\n**Model counter-argument paragraph:**\n*Some will argue that schools have no time or money for gardening when exams are so important. However, a garden need not be large or costly: a few raised beds and a weekly club are enough. Moreover, lessons in biology and geography can use the garden directly, so the time supports exam work rather than replacing it.*\n\n- Presents the opposing view **fairly**, then answers it with **reasons**, not insults.\n\n**Model conclusion:**\n*A school garden costs little and gives a great deal: practical skills, healthier habits and a stronger community. If we want young people who can look after themselves and their island, the place to start is a small patch of earth behind the classroom.*\n\n- Restates the view in **fresh words** and ends with a memorable image. No new arguments."
      },
      {
        title: "Common mistakes",
        body: "- **Sitting on the fence** in an argumentative essay. If the title asks \"Do you agree?\", take a clear side and keep it to the end.\n- **Points without evidence or explanation.** A paragraph that only says \"Gardens are good\" is assertion, not argument. Add an example and explain it.\n- **Ignoring the other side**, or mocking it. A fair counter-argument followed by a strong reply is far more persuasive.\n- **Overusing persuasive tricks.** Five rhetorical questions in a row sound like shouting. Use devices sparingly and purposefully.\n- **Exaggerated or invented statistics.** Made-up numbers damage your credibility. Use examples from experience or general knowledge instead.\n- **Repetitive connectives.** \"Also… also… also\" is weak. Vary: *furthermore*, *in addition*, *what is more*, *on the other hand*, *nevertheless*."
      },
      {
        title: "Exam tips",
        body: "- **Plan for five minutes:** position, three reasons with one example each, the strongest counter-argument and your reply.\n- **Paragraph plan for a 350–450-word essay:** introduction, three main paragraphs, one counter-argument paragraph, conclusion.\n- **Keep a formal, confident tone:** \"I believe\", \"It is clear that\"; avoid slang and over-casual phrases.\n- **Vary sentence openings:** start with a connective, a short question, or a subordinate clause (*Although…*, *If…*).\n- **Leave five minutes to check** for agreement, tense and spelling errors, and that every paragraph links back to the title.\n- **Discursive titles** (\"Discuss…\", \"What are the advantages and disadvantages…\") need balance: give both sides fair space before your conclusion."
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
      },
      {
        name: "Rhetorical question",
        note: "A question asked for effect, not for an answer, to make the reader think (use sparingly)."
      },
      {
        name: "Essay structure",
        note: "Introduction with clear position, three PEEL paragraphs, a counter-argument paragraph, and a conclusion with no new points."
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
      },
      {
        q: "What should the introduction of an argumentative essay include?",
        options: [
          "A clear statement of your position",
          "All your evidence",
          "Only a question",
          "A summary of the counter-argument"
        ],
        answer: 0,
        why: "The reader needs to know your view from the start."
      },
      {
        q: "What is a rhetorical question?",
        options: [
          "A question the reader must answer in writing",
          "A question asked for effect, not for an answer",
          "A question in the title",
          "A question about grammar"
        ],
        answer: 1,
        why: "It makes the reader think rather than expecting a reply."
      },
      {
        q: "Which is the best way to deal with an opposing view?",
        options: [
          "Ignore it",
          "Make fun of it",
          "State it fairly, then answer it with reasons",
          "Agree with it completely"
        ],
        answer: 2,
        why: "A fair counter-argument and a reasoned reply make your case stronger."
      },
      {
        q: "Which sentence suits the formal tone of an argumentative essay?",
        options: [
          "Gardens are like totally awesome.",
          "Honestly, who cares?",
          "Loads of kids love it.",
          "It is clear that a garden benefits students."
        ],
        answer: 3,
        why: "It is confident and formal, with no slang."
      },
      {
        q: "A title says “Do you agree?” What should you avoid?",
        options: [
          "Sitting on the fence without a clear view",
          "Using PEEL paragraphs",
          "Writing a conclusion",
          "Including a counter-argument"
        ],
        answer: 0,
        why: "The question asks for your view, so you must take a side."
      },
      {
        q: "Which connective adds a further point?",
        options: [
          "However",
          "Furthermore",
          "Nevertheless",
          "On the other hand"
        ],
        answer: 1,
        why: "“Furthermore” adds; the others introduce a contrast."
      }
    ],
    written: {
      prompt: "“Young people spend too much time on screens.” Write an argumentative essay giving your views (about 350–450 words).",
      outline: "Clear position stated in the introduction; at least three developed PEEL paragraphs with examples; one counter-argument fairly stated and rebutted; range of connectives; persuasive devices used with control; formal register; conclusion restates the view without new points; accurate grammar and spelling."
    },
    practice: [
      {
        prompt: "Write one PEEL paragraph (about 100–120 words) arguing that students should walk or cycle to school where it is safe to do so. Label P, E, E and L in the margin.",
        outline: "Clear point / topic sentence [1]; relevant evidence or example [1]; explanation of why it supports the view [2]; link back to the question [1]; formal tone and accurate sentences [2]; labels correct [1]. Total 8."
      },
      {
        prompt: "“Homework should be banned in secondary schools.” Write an argumentative essay giving your views (about 350–450 words). Include at least one counter-argument.",
        outline: "Content and structure (up to 10): clear position in the introduction; three developed reasons with evidence and explanation; a fair counter-argument with a reasoned reply; conclusion that restates without new points; logical paragraphing. Style (up to 6): formal, confident tone; varied connectives and sentence openings; persuasive devices used sparingly. Accuracy (up to 4): agreement, tenses, punctuation, spelling. Total 20."
      }
    ],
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
      ],
      [
        "Rhetorical question",
        "A question asked for effect, not for an answer."
      ],
      [
        "Plan for an argument",
        "Position, three reasons with examples, counter-argument and reply."
      ],
      [
        "Discursive essay needs…",
        "Both sides given fair space, then a conclusion."
      ],
      [
        "Danger of invented statistics",
        "They damage your credibility; use real examples instead."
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
      },
      {
        title: "Punctuation for clarity",
        body: "**Commas:**\n- After an introductory word or clause: *However, the bus was late.* / *When the bell rang, everyone left.*\n- Around extra information that could be removed: *My cousin, who lives in Goodlands, is visiting.*\n- Between items in a list: *rice, lentils and chutney*.\n- **Not** between a subject and its verb: ❌ *The boy in the red shirt, ran away.*\n\n**Semicolon (;):** joins two closely linked complete sentences: *The shop was closed; we went home.*\n\n**Colon (:):** introduces a list, an explanation or an example: *She packed three things: water, a map and a torch.*\n\n**Speech punctuation:**\n- *\"We're late,\" said Kavi.* (comma inside the speech marks before *said*)\n- *Kavi said, \"We're late.\"*\n- *\"Are we late?\" asked Kavi.* (question mark replaces the comma)\n\n**Capital letters:** for names of people, places, days, months, languages and titles: *Monday*, *August*, *Creole*, *Port Louis*, *Mr Ramdin* (but not for seasons: *summer*).\n\n**Hyphens and dashes:** a hyphen joins words (*well-known*, *twelve-year-old*); a dash marks a sharp break in a sentence (*I opened the box – it was empty*)."
      },
      {
        title: "Worked examples",
        body: "**Example 1.** Correct: *\"Me and my brother was walking to the shop, it was raining.\"*\n- *Me and my brother* → **My brother and I** (subject pronoun; polite order).\n- *was* → **were** (two people make a plural subject).\n- Comma splice → **…to the shop. It was raining.** or **…to the shop while it was raining.**\n- ✅ *My brother and I were walking to the shop while it was raining.*\n\n**Example 2.** Correct: *\"The team have lost there last match and there coach is upset, he says the player's need to train more.\"*\n- *there* (twice) → **their** (belonging to them).\n- Comma splice → **…is upset. He says…**\n- *player's* → **players** (a plural, not possession).\n- ✅ *The team have lost their last match and their coach is upset. He says the players need to train more.* (*The team has* is also acceptable; be consistent.)\n\n**Example 3.** Correct: *\"I should of studied harder, if I would have known the test was today.\"*\n- *should of* → **should have** (the sound \"should've\" is a contraction of *have*).\n- Conditional: *if I would have known* → **if I had known**.\n- ✅ *I should have studied harder if I had known the test was today.*\n\n**Example 4.** Correct: *\"Walking along the beach, the sunset was beautiful.\"*\n- This is a **dangling modifier**: it says the sunset was walking.\n- ✅ *Walking along the beach, we watched a beautiful sunset.*"
      },
      {
        title: "Common mistakes",
        body: "| Error | Correct |\n|---|---|\n| should of / could of / would of | should have / could have / would have |\n| then / than confusion: *bigger then me* | bigger **than** me (comparison); **then** means next |\n| *I done it* | I **did** it / I **have done** it |\n| *Between you and I* | between you and **me** |\n| *We was* / *They was* | we **were** / they **were** |\n| *Who's bag is this?* | **Whose** bag is this? |\n| *I don't know nothing* | I don't know **anything** |\n| *If I would have…* | If I **had**… |\n\n**Proofreading routine for the exam (about five minutes):**\n1. Read each sentence on its own: does it have a main verb and make sense alone?\n2. Check every verb: right tense, and does it agree with its subject?\n3. Check apostrophes: possession or omission? Never for plurals.\n4. Check your personal list of three or four errors you often make.\n5. Correct neatly: one line through the error and the correction above it."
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
      },
      {
        name: "Semicolon and colon",
        note: "A semicolon joins two linked complete sentences; a colon introduces a list, explanation or example."
      },
      {
        name: "Should have",
        note: "Write should have / could have / would have, never should of."
      },
      {
        name: "Dangling modifier",
        note: "An opening phrase must describe the subject that follows: “Walking home, we saw…”, not “Walking home, the rain fell…”."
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
      },
      {
        q: "Which sentence uses the correct form after “should”?",
        options: [
          "I should of called you.",
          "I should have called you.",
          "I should off called you.",
          "I should had called you."
        ],
        answer: 1,
        why: "The correct form is should have; “should of” comes from mishearing should've."
      },
      {
        q: "Which sentence uses a colon correctly?",
        options: [
          "She: packed water.",
          "She packed: water a map and a torch.",
          "She packed three things: water, a map and a torch.",
          "She packed three things, water: a map and a torch."
        ],
        answer: 2,
        why: "The colon introduces the list after a complete clause."
      },
      {
        q: "Which is correctly punctuated speech?",
        options: [
          "“We're late” said Kavi.",
          "“We're late.” said Kavi.",
          "“We're late”, said Kavi.",
          "“We're late,” said Kavi."
        ],
        answer: 3,
        why: "A comma goes inside the closing speech mark before “said”."
      },
      {
        q: "“Walking along the beach, the sunset was beautiful.” What is wrong?",
        options: [
          "It suggests the sunset was walking",
          "It has a comma splice",
          "It uses the wrong tense",
          "Nothing is wrong"
        ],
        answer: 0,
        why: "The opening phrase should describe the people walking, not the sunset."
      },
      {
        q: "Choose the correct word: “___ bag is this?”",
        options: [
          "Who's",
          "Whose",
          "Whos",
          "Who"
        ],
        answer: 1,
        why: "Whose shows possession; who's means who is."
      },
      {
        q: "Which conditional sentence is correct?",
        options: [
          "If I would have known, I would have come.",
          "If I had of known, I would have come.",
          "If I had known, I would have come.",
          "If I knew, I would have came."
        ],
        answer: 2,
        why: "The past conditional uses if + had + past participle."
      }
    ],
    written: {
      prompt: "Correct the errors in this paragraph and explain each correction briefly: “Yesterday me and Kavi goes to the market, it was very crowded. There was less people than usual on the bus but the driver lost it's way. Each of the passengers were annoyed.”",
      outline: "“Kavi and I went” (subject pronoun; past tense). Comma splice after “market”: full stop or “, and”/semicolon. “fewer people” (countable). “its way” (possessive, no apostrophe). “Each of the passengers was annoyed” (each is singular). One mark per error found and correctly explained."
    },
    practice: [
      {
        prompt: "Correct each sentence and name the error: (a) “Their going to the market tomorrow.” (b) “The list of prices were on the wall.” (c) “I could of won the race.” (d) “She is taller then her sister.”",
        outline: "(a) They're (they are) [1]. (b) was – agreement with “list” [1]. (c) could have [1]. (d) than – comparison [1]. One mark each for correction; half credit if the name of the error is missing may be given at the parent's discretion. Total 4."
      },
      {
        prompt: "Correct every error in this paragraph, then rewrite it as a clean version: “Last saturday me and my cousin's went to Grand Baie, we was hoping to swim. When we arrived the beach were crowded and the water was more colder then we expected. Walking to the car, a dog followed us all the way, it's tail wagging. If we would have left earlier we would of found a quiet spot.”",
        outline: "Saturday (capital) [1]; my cousins and I (pronoun and plural, no apostrophe) [2]; comma splice after Grand Baie fixed [1]; we were [1]; comma after “When we arrived” [1]; the beach was [1]; colder (not more colder) [1]; than [1]; dangling modifier fixed, e.g. “As we walked to the car, a dog followed us” [1]; comma splice fixed and its tail [1]; If we had left [1]; would have [1]. Clean, accurate rewrite [1]. Total 14."
      }
    ],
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
      ],
      [
        "should of → ?",
        "should have"
      ],
      [
        "Semicolon joins…",
        "two closely linked complete sentences."
      ],
      [
        "Whose or who's: “___ coming?”",
        "Who's (who is)"
      ],
      [
        "Between you and I / me?",
        "Between you and me"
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
      },
      {
        title: "Directed writing: using the material",
        body: "Many writing tasks give you **material to read first** (a letter, a notice, notes or a short article) and ask you to turn it into a speech, article, letter or report. This is **directed writing**.\n\n**How to approach it:**\n1. Read the **task** first: who is the audience, what is the purpose, and what form is required?\n2. Read the material and **underline** every detail you need. Tick each bullet point in the task.\n3. **Do not copy** the material. Select, reorganise and rewrite it in your own words and in the right register.\n4. **Develop** the points: add a reason, an example or a consequence, as long as it fits the material.\n5. Write in the **voice** asked for: a student, a club secretary, a resident.\n\n**Marks** are usually given for both **content** (covering all bullet points with developed ideas) and **language** (register, organisation, accuracy). Missing a bullet point loses content marks however good the style.\n\n**Opinion or neutral?** A speech to persuade or an opinion article should show a clear view. A report or a news article should be more objective."
      },
      {
        title: "Worked examples",
        body: "**Task:** You are the head of your school's environment club. Write the speech you will give at assembly to launch a beach clean-up next Saturday.\n\n**Model opening (original), with comments:**\n\n*Good morning, Principal, teachers and fellow students. Last month, I walked along the beach at Flic en Flac and counted forty plastic bottles in just ten minutes. Forty. That is not a beach; that is a rubbish tip with a view. This Saturday, we can change that, and I want every one of you to help.*\n\n- **Greeting** that matches a school assembly.\n- **Personal anecdote** with a detail (forty bottles) to make the problem real.\n- **One-word sentence** (\"Forty.\") for emphasis: it works well when spoken aloud.\n- **Direct address and a call to action** (\"I want every one of you\").\n\n**Model ending:**\n*So bring a hat, bring a friend, and bring your energy. Meet at the school gate at eight o'clock on Saturday. Together, we can give our beach back its beauty. Thank you for listening.*\n\n- **Rule of three** (\"bring a hat, bring a friend, and bring your energy\").\n- **Practical details** (time and place), then a strong final line and thanks.\n\n**Task:** Write an article for the school magazine about the clean-up after it has happened.\n\n**Model opening:**\n*Headline:* **Thirty Bags and a Cleaner Coast**\n*Subheading:* Students give up their Saturday to clear Flic en Flac beach\n\n*Forty-five students and five teachers spent last Saturday morning collecting rubbish at Flic en Flac, filling thirty bags in under three hours. The clean-up, organised by the environment club, aimed to raise awareness of plastic waste along our coast.*\n\n- Answers **who, what, where, when and why** in the first two sentences.\n- Neutral, reporting voice in the **third person**; opinions come later, through quotations."
      },
      {
        title: "Common mistakes",
        body: "- **Wrong form.** Writing a letter when a speech is asked for (or forgetting the headline of an article) shows you have not read the task.\n- **Missing bullet points.** Every bullet in the task must be covered; tick them off in your plan.\n- **Copying the material.** Lifting sentences from the input text earns little; reshape it in your own words.\n- **Wrong register.** Too casual (\"Hey guys!\") for a formal audience, or too stiff for a friendly magazine piece.\n- **No sense of audience.** A speech that never says \"you\" or \"we\" sounds like an essay read aloud.\n- **Weak ending.** Stopping suddenly without a call to action or closing thought; and for a speech, forgetting to thank the audience.\n\n**Exam tip:** before writing, jot down **F-A-P**: Form, Audience, Purpose. Glance at it after each paragraph to check you are still on track."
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
      },
      {
        name: "Directed writing",
        note: "A task that gives material to read and reshape into a new form for a stated audience and purpose; cover every bullet point in your own words."
      },
      {
        name: "Form, audience, purpose",
        note: "Check FAP before writing: the form (speech, article, letter, report), who it is for, and what it must achieve."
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
      },
      {
        q: "In directed writing, what should you do with the material you are given?",
        options: [
          "Copy the best sentences",
          "Select and rewrite it in your own words for the new audience",
          "Ignore it and write your own ideas",
          "Summarise it in a list"
        ],
        answer: 1,
        why: "You must use the material but reshape it in your own words and the right register."
      },
      {
        q: "What does FAP stand for when planning a writing task?",
        options: [
          "Facts, Arguments, Points",
          "First, Again, Persuade",
          "Form, Audience, Purpose",
          "Format, Answer, Paragraph"
        ],
        answer: 2,
        why: "Form, audience and purpose decide how you write."
      },
      {
        q: "Which opening suits a speech to a school assembly?",
        options: [
          "Dear Sir or Madam,",
          "Headline: Clean-Up Success",
          "Yours faithfully,",
          "Good morning, Principal, teachers and fellow students."
        ],
        answer: 3,
        why: "A spoken greeting to the audience opens a speech."
      },
      {
        q: "Which voice is usual for a news report article?",
        options: [
          "Third person, mostly neutral",
          "Second person only",
          "Constant rhetorical questions",
          "Slang and abbreviations"
        ],
        answer: 0,
        why: "Reports present events objectively, usually in the third person."
      },
      {
        q: "A task has four bullet points and you cover three very well. What happens?",
        options: [
          "Full marks for content",
          "You lose content marks for the missing point",
          "The examiner ignores the bullet points",
          "You get extra marks for style"
        ],
        answer: 1,
        why: "Every bullet point must be addressed to gain full content marks."
      },
      {
        q: "Why is a one-word sentence such as “Forty.” effective in a speech?",
        options: [
          "It saves time",
          "It is a rule of grammar",
          "It creates emphasis when spoken aloud",
          "It replaces the greeting"
        ],
        answer: 2,
        why: "A short pause on a key word makes listeners notice it."
      }
    ],
    written: {
      prompt: "Your school wants to reduce plastic waste. Write the speech you will give at assembly to persuade students to bring reusable bottles. Include: the problem, two practical ideas, and how students will benefit (about 300–400 words).",
      outline: "Greeting of the audience; clear statement of purpose; problem explained with an example; two practical ideas developed; benefits to students; speech features (direct address, rhetorical question, rule of three, signposting); call to action and thanks; formal but warm register; accurate language."
    },
    practice: [
      {
        prompt: "Write a headline, a subheading and the opening paragraph (about 80 words) of a school magazine article about a sports day held last Friday.",
        outline: "Short, catchy headline [1]; subheading that adds information [1]; opening that covers who, what, where, when and why [3]; third-person, neutral reporting tone [1]; accuracy [2]. Total 8."
      },
      {
        prompt: "Read these notes from a student council meeting: “Canteen queues very long (15–20 minutes). Some students skip lunch. Idea 1: open a second serving point. Idea 2: stagger lunch times by year group. Survey: most students would support change.” You are the council president. Write the speech you will give to the whole school explaining the problem and persuading students to support one of the ideas (about 300–400 words).",
        outline: "Content (up to 8): explains the queue problem and its effect (skipped lunches); presents both ideas fairly; argues clearly for one with reasons; uses the survey; own words, not copied notes. Speech features (up to 6): greeting, direct address, signposting, rhetorical question or rule of three, call to action, thanks. Accuracy and register (up to 6): formal but warm, well organised, few errors. Total 20."
      }
    ],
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
      ],
      [
        "Directed writing",
        "Rewrite given material in a new form for a stated audience and purpose."
      ],
      [
        "FAP",
        "Form, Audience, Purpose"
      ],
      [
        "Ending a speech",
        "Call to action, strong final line, “Thank you for listening.”"
      ],
      [
        "First paragraph of a news article answers…",
        "Who, what, where, when and why."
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
      },
      {
        title: "Informal letters and emails",
        body: "Not every letter is formal. Choose the register from the **reader**:\n\n| | Formal | Informal |\n|---|---|---|\n| Reader | official, stranger, head of a company | friend, relative, pen-friend |\n| Opening | Dear Sir or Madam / Dear Mr Ramdin | Dear Leena / Hi Leena |\n| Tone | polite, objective, no contractions | warm, chatty, contractions allowed |\n| Ending | Yours faithfully / Yours sincerely | Best wishes / Love / See you soon |\n\nEven an informal letter needs **paragraphs**, correct grammar and a clear purpose; \"chatty\" does not mean careless.\n\n**Formal emails** follow the same rules as formal letters: a clear **subject line**, a polite greeting, short paragraphs, and a formal closing such as *Kind regards* followed by your full name.\n\n**Semi-formal** (for example, writing to a teacher you know): *Dear Mrs Lee*, polite but friendly, ending *Yours sincerely* or *Kind regards*."
      },
      {
        title: "Worked examples",
        body: "**Task:** Write to the District Council about the broken streetlights on your road.\n\n**Model letter (body only), with comments:**\n\n*Dear Sir or Madam,*\n\n*Re: Broken streetlights on Avenue des Manguiers*\n\n*I am writing to report that four of the six streetlights on Avenue des Manguiers have not worked for over a month, and to ask the Council to repair them as soon as possible.*\n→ **Paragraph 1:** states the purpose at once.\n\n*The road is used every evening by students returning from tuition classes and by workers coming home from the bus stop. Since the lights failed, residents have reported two falls on the uneven pavement, and many parents no longer allow their children to walk home after dark.*\n→ **Paragraph 2:** evidence and effects, calmly stated, with specific details.\n\n*I would be grateful if the Council could replace the faulty lights and, if possible, inspect the pavement at the same time. I have enclosed photographs showing the affected section of the road.*\n→ **Paragraph 3:** clear, polite requests.\n\n*Thank you for your attention to this matter. I look forward to your reply.*\n\n*Yours faithfully,*\n*Anya Doorgakant*\n→ \"Yours faithfully\" because the letter began \"Dear Sir or Madam\".\n\n**Model report extract:**\n\n**Findings – Canteen queues**\n*Of the 60 students surveyed, 40 (two-thirds) said they wait more than 15 minutes for lunch. Year 7 students were the most affected, because their break begins at the same time as the older classes.*\n\n**Recommendations**\n*It is recommended that the canteen open a second serving point, and that lunch for Years 7 and 8 begin ten minutes earlier.*\n\n→ Subheadings, figures checked (40 ÷ 60 = ⅔), and recommendations that follow directly from the findings."
      },
      {
        title: "Common mistakes",
        body: "- **Mismatched closings.** \"Dear Sir or Madam\" with \"Yours sincerely\", or \"Dear Mr Ramdin\" with \"Yours faithfully\".\n- **Contractions and slang** (*can't*, *gonna*, *ASAP*) in a formal letter or report.\n- **Angry or rude tone** in a complaint. Firm and polite is far more persuasive: *I would be grateful if…*\n- **No clear purpose** in the first paragraph, so the reader has to search for why you are writing.\n- **A report written like a story**, without headings or recommendations.\n- **Recommendations that do not match the findings**, or figures that do not add up. Check your arithmetic.\n\n**Exam tips:**\n- Cover every bullet point in the task, in order if possible: it gives you a ready-made paragraph plan.\n- Unless the task asks for addresses, focus your time on the body; follow the layout instructions given in the question.\n- Re-read as the person receiving the letter: is it clear, polite and complete?"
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
      },
      {
        name: "Informal letter",
        note: "For friends and family: warm, chatty tone, contractions allowed, ending such as Best wishes; still in paragraphs and accurate."
      },
      {
        name: "Formal email",
        note: "Clear subject line, polite greeting, short paragraphs, formal closing such as Kind regards and your full name."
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
      },
      {
        q: "Which ending suits a letter to a friend?",
        options: [
          "Yours faithfully",
          "Best wishes",
          "Yours sincerely, Director",
          "Respectfully submitted"
        ],
        answer: 1,
        why: "Best wishes is warm and informal, right for a friend."
      },
      {
        q: "What should the first paragraph of a formal complaint letter do?",
        options: [
          "Tell a long story",
          "Thank the reader for everything",
          "State clearly why you are writing",
          "List all your qualifications"
        ],
        answer: 2,
        why: "The reader should know your purpose straight away."
      },
      {
        q: "Which sentence keeps a firm but polite tone in a complaint?",
        options: [
          "You lot never fix anything!",
          "This is a total disgrace, honestly.",
          "Fix it now or else.",
          "I would be grateful if the lights could be repaired soon."
        ],
        answer: 3,
        why: "It is polite, formal and clear about what is wanted."
      },
      {
        q: "In a report, recommendations should…",
        options: [
          "follow directly from the findings",
          "be unrelated to the findings",
          "appear before the introduction",
          "be written as a story"
        ],
        answer: 0,
        why: "Recommendations make sense only if they answer what the findings show."
      },
      {
        q: "Which feature is essential in a formal email?",
        options: [
          "A clear subject line",
          "Emoji",
          "Text abbreviations",
          "No greeting"
        ],
        answer: 0,
        why: "A subject line tells the reader at once what the email is about."
      },
      {
        q: "A survey finds that 18 of 24 students want later start times. What percentage is that?",
        options: [
          "18%",
          "24%",
          "80%",
          "75%"
        ],
        answer: 3,
        why: "18 ÷ 24 = 0.75 = 75%."
      }
    ],
    written: {
      prompt: "The bus stop outside your school has no shelter and no lighting. Write a formal letter to the District Council explaining the problem and what you would like done. Include: who is affected, when the problems are worst, and two requests (about 250–350 words).",
      outline: "Correct layout (addresses, date, salutation, subject line, “Yours faithfully” or matching closing); opening states purpose; problem explained (rain, heat, darkness in winter evenings), who is affected; two clear requests (shelter, lighting); polite formal register with no contractions; logical paragraphs; thanks and closing."
    },
    practice: [
      {
        prompt: "Write a short informal email (about 120 words) to a cousin overseas inviting them to visit Mauritius during the school holidays. Mention two places you will take them and why.",
        outline: "Informal greeting and closing [2]; warm, chatty but accurate tone [2]; two places named with a reason for each [2]; paragraphs and accuracy [2]. Total 8."
      },
      {
        prompt: "Your school's library is open only during lessons. You surveyed 50 students: 35 want it open at lunchtime and 20 want it open after school (some chose both). Write a report to the principal with an introduction, findings under subheadings, and recommendations (about 250–350 words).",
        outline: "Report layout: title, To/From/Date if used, subheadings [3]. Introduction gives purpose and method (survey of 50 students) [2]. Findings use figures accurately: 35 of 50 = 70% want lunchtime opening; 20 of 50 = 40% want after-school opening; note that some chose both [4]. Recommendations follow from findings (e.g. open at lunchtime first; trial after-school opening) [4]. Formal, objective tone and conclusion [3]. Accuracy [4]. Total 20."
      }
    ],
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
      ],
      [
        "Ending for a letter to a friend",
        "Best wishes / See you soon"
      ],
      [
        "Opening paragraph of a formal letter",
        "States the purpose clearly."
      ],
      [
        "Tone for a complaint",
        "Firm but polite: “I would be grateful if…”"
      ],
      [
        "Formal email essentials",
        "Subject line, polite greeting, short paragraphs, formal closing."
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
      },
      {
        title: "Viewpoint and structure",
        body: "**Narrative viewpoint** shapes what we know and how we feel.\n- **First person** (*I*): close to one character's thoughts; we may share their mistakes and doubts. The narrator may be **unreliable**.\n- **Third person limited** (*she*, following one character): we see mostly through one character's eyes.\n- **Third person omniscient**: the narrator knows everyone's thoughts and can comment on events.\n\n**Structure** is how the writer arranges the story and the extract:\n- **Openings** set up character, setting and a question for the reader.\n- **Shifts** in focus (from the setting to a character, or from the past to the present) change the mood.\n- **Contrast**: calm before danger, or a lively place now empty.\n- **Endings** of an extract often leave tension unresolved or reveal something new.\n\n**Sentence-level choices:**\n- A **short sentence** after long ones creates impact or shock.\n- **Repetition** emphasises a feeling or an idea.\n- **Lists** can suggest abundance, chaos or overwhelming detail.\n\nWhen you write about structure, always connect it to an **effect**: \"The sudden short sentence 'Nobody came.' stops the flow and makes her loneliness hit the reader.\""
      },
      {
        title: "Worked examples",
        body: "**Extract (original):**\n\n*Mrs Ramsamy's shop had not changed in forty years. The same tins stood in the same rows, their labels fading to the colour of weak tea, and the bell above the door still gave its tired, cracked ring whenever someone came in, which was not often now. She kept the counter polished anyway. Every morning she wiped it until she could see her face in it, then sat on her stool and waited, hands folded, eyes on the door.*\n\n**Question:** How does the writer present Mrs Ramsamy and her shop?\n\n**Model answer (PQE paragraphs):**\n\n*(P) The writer presents the shop as old and forgotten. (Q) The labels are \"fading to the colour of weak tea\", (E) a simile that suggests something pale and lifeless, as if the shop is slowly losing its colour and energy. The repetition of \"the same tins … the same rows\" emphasises that nothing has changed, so time seems to have stopped.*\n\n*(P) The bell is personified to show the decline. (Q) It gives a \"tired, cracked ring\", (E) words that make the bell seem worn out and old, like the shop itself. The phrase \"which was not often now\" quietly reveals that customers have stopped coming, which creates a sad atmosphere.*\n\n*(P) Mrs Ramsamy herself is presented as proud and patient. (Q) She keeps the counter polished \"anyway\", (E) and this single word shows she keeps her standards even though few people will notice. The final image of her waiting with \"hands folded, eyes on the door\" makes the reader feel sympathy: she is still hoping, but the structure of the paragraph, ending on the empty door, suggests that hope may be disappointed.*\n\n**Why it works:** each paragraph makes a clear point, uses short embedded quotations, and explains the effect of specific words (*weak tea*, *tired*, *anyway*) and of structure (ending on the door)."
      },
      {
        title: "Common mistakes",
        body: "- **Retelling the story.** Explaining what happens is not analysis. Ask \"How does the writer make us feel this?\" not \"What happens?\"\n- **Feature-spotting.** \"There is a simile and some alliteration\" earns little without an explanation of the effect.\n- **Long quotations.** Copying three lines hides the word you want to discuss. Choose a few words and zoom in.\n- **Vague effects.** \"It makes the reader want to read on\" or \"it is very descriptive\" could apply to any text. Be specific about the feeling or idea created.\n- **Ignoring the question focus.** If the question asks about atmosphere, do not write mostly about character.\n- **Forgetting the writer.** Write \"the writer presents…\" or \"the writer suggests…\" to show you know these are deliberate choices.\n\n**Exam tip:** aim for three well-developed PQE paragraphs rather than six thin ones; depth gains more marks than coverage."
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
      },
      {
        name: "Narrative viewpoint",
        note: "First person (I) gives closeness to one character; third person limited follows one character; omniscient knows all characters' thoughts."
      },
      {
        name: "Structure",
        note: "How the text is arranged: openings, shifts in focus, contrasts, short sentences and endings, each chosen for an effect."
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
      },
      {
        q: "A story is told by “I”, a character who may misunderstand events. What is this called?",
        options: [
          "Omniscient narration",
          "An unreliable first-person narrator",
          "Third person limited",
          "A flashback"
        ],
        answer: 1,
        why: "A first-person narrator whose view may be wrong is unreliable."
      },
      {
        q: "The labels were “fading to the colour of weak tea”. What does this simile suggest?",
        options: [
          "The shop is brand new",
          "The shop sells tea",
          "Things are pale and losing their life",
          "The owner is cheerful"
        ],
        answer: 2,
        why: "Weak tea is pale and dull, suggesting the shop is faded and declining."
      },
      {
        q: "Which comment avoids simply retelling the story?",
        options: [
          "She sat on her stool.",
          "Then she wiped the counter.",
          "The shop had tins in rows.",
          "The word “anyway” shows she keeps her pride even with few customers."
        ],
        answer: 3,
        why: "It explains the effect of a specific word choice."
      },
      {
        q: "What is the effect of a very short sentence after several long ones?",
        options: [
          "It creates impact or emphasis",
          "It makes the text more formal",
          "It always shows happiness",
          "It has no effect"
        ],
        answer: 0,
        why: "The sudden change of rhythm makes the reader pause and notice."
      },
      {
        q: "A narrator knows the thoughts of every character. This is…",
        options: [
          "third person omniscient",
          "first person",
          "second person",
          "a monologue"
        ],
        answer: 0,
        why: "An omniscient narrator is all-knowing."
      },
      {
        q: "Which is “feature-spotting”?",
        options: [
          "The verb “gripped” suggests determination.",
          "The repetition stresses that nothing changes.",
          "The bell's “tired” ring mirrors the shop's decline.",
          "There is a simile in line 2."
        ],
        answer: 3,
        why: "It names a technique without explaining its effect."
      }
    ],
    written: {
      prompt: "Read this extract: “Jean waited at the edge of the quay long after the last boat had come in. The sky darkened, the gulls fell silent, and still he stared at the empty sea, twisting his father's old cap in his hands.” How does the writer create a sense of worry? Refer to at least three details and explain their effect.",
      outline: "Point about waiting “long after the last boat” (someone has not returned); darkening sky and silent gulls create an ominous, lonely atmosphere; “stared at the empty sea” stresses absence; “twisting” the cap shows anxiety through action; “father's” cap hints at who is missing. Each detail quoted briefly and its effect explained (PQE)."
    },
    practice: [
      {
        prompt: "Read: “The classroom was empty except for Dev, who sat by the window, drawing slow circles on the steamed-up glass. Outside, the others shrieked and chased each other across the yard.” Write one PQE paragraph explaining how the writer presents Dev as lonely.",
        outline: "Clear point about loneliness [1]; short, embedded quotation (e.g. “empty except for Dev”, “slow circles”) [1]; explanation of word effect (e.g. “slow” suggests boredom or sadness) [2]; comment on contrast with the noisy children outside [2]. Total 6."
      },
      {
        prompt: "Read: “Grandfather's boat lay on the sand where it had been for three years, its blue paint peeling like old skin. Every evening he walked down to it, ran his hand along its side, and stood looking out at the reef. He never spoke about the sea any more. He did not need to.” How does the writer present Grandfather's feelings about the sea and his boat? Write about 200 words, referring to language and structure.",
        outline: "Up to 4 marks for points about feelings (loss, longing, loyalty to his past, unspoken grief). Up to 4 for language analysis with short quotations (e.g. simile “like old skin” links boat to ageing body; “ran his hand” suggests tenderness). Up to 2 for structure (routine “every evening”; short final sentences create emphasis and silence). Total 10."
      }
    ],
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
      ],
      [
        "Unreliable narrator",
        "A narrator whose account may be mistaken or biased."
      ],
      [
        "Omniscient narrator",
        "Knows every character's thoughts."
      ],
      [
        "Feature-spotting",
        "Naming a technique without explaining its effect."
      ],
      [
        "Short sentence after long ones",
        "Creates impact; makes the reader pause."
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
        body: "**Planning a composition (about 5 minutes):**\n- Underline key words in the title or task.\n- Jot a **spider diagram** or **numbered list** of paragraph ideas.\n- Decide your opening line and ending.\n- For directed tasks, tick off each **bullet point** in the question as you plan it.\n\nA plan saves time: you will not stop mid-essay wondering what comes next.\n\n**Checking (last 5 minutes):**\n- Sentence endings: comma splices, missing full stops.\n- Agreement and tense slips.\n- Spellings of words you often get wrong (*their/there*, *definitely*, *environment*).\n- Have you answered **every** part, and kept within the word guide?\n\nCross out neatly with a single line; examiners read corrections.\n\n**Planning the reading paper:** you do not write a plan, but you do plan your **attention**. Underline the key words of each question, glance at the marks, and mark the lines of the passage that each question refers to. For a summary, number your points in the margin of the passage before you write.\n\n**Planning directed writing:** list each bullet point from the task as a paragraph heading in your plan, add one or two ideas under each, and note the form and register at the top (e.g. *speech, formal, students*). This takes about three minutes and makes sure no bullet is forgotten."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (working out a timetable).** A paper lasts 1 hour 30 minutes. It has three questions worth 10, 15 and 15 marks.\n- Total time: 90 minutes. Keep 5 minutes to read and 5 to check: **80 working minutes**.\n- Total marks: 10 + 15 + 15 = 40, so 80 ÷ 40 = **2 minutes per mark**.\n- Question 1: 10 × 2 = **20 minutes**; Questions 2 and 3: 15 × 2 = **30 minutes each**.\n- If the paper starts at 9:00, write finishing times: Q1 by **9:25** (after reading), Q2 by **9:55**, Q3 by **10:25**, check until **10:30**.\n\n**Example 2 (a five-minute composition plan).** Title: *\"A Day I Will Never Forget\"*.\n1. Opening: arriving at the hospital as my baby sister was born (start with the phone call).\n2. Build-up: the long wait in the corridor; the smell of disinfectant; my father pacing.\n3. Climax: the nurse's smile; first sight of her tiny hand.\n4. Resolution: walking home at dawn, feeling older and responsible.\n- Image to use: \"her fingers curled round mine like a question mark\".\n- Two words to spell carefully: *corridor*, *disinfectant*.\n\n**Example 3 (rescuing an overrun).** You have 10 minutes left and one question worth 12 marks untouched.\n- Do **not** keep polishing the previous answer.\n- Write a quick plan (1 minute), then answer in **short, clear points or paragraphs**: covering the main ideas can earn a good share of the marks.\n- Leave the last 1–2 minutes to check names, dates and sentence endings."
      },
      {
        title: "Common mistakes",
        body: "- **Spending too long on the first question** because it feels familiar, then rushing the composition, which often carries the most marks.\n- **Skipping the plan** to \"save time\", then losing the thread halfway through and wasting more time.\n- **Writing far more than the word guide.** Long answers take time and usually contain more errors.\n- **Never looking at the clock.** Glance at it each time you finish a paragraph or a question.\n- **Leaving no time to check.** A few minutes of checking can fix errors that cost marks in every paragraph.\n- **Leaving questions blank.** A short, sensible attempt nearly always scores something; a blank scores nothing."
      },
      {
        title: "Exam tips",
        body: "**Before the exam:**\n- Find out from your teacher how long each paper lasts and how many marks each section carries, and practise with those timings.\n- Time yourself on at least one full practice paper so the pace feels familiar.\n\n**In the exam room:**\n- Read the instructions on the front page: how many questions to answer, and any choices.\n- For the reading paper, read the passage once for the gist, then answer the questions in order.\n- For the writing paper, choose your composition title quickly (within two minutes) and commit to it.\n- If you panic, stop for a moment, breathe slowly, and re-read the question: calm thinking is quicker than frantic writing.\n\n**Presentation:** write clearly, number every answer exactly as on the paper, and start each new question on a new line."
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
      },
      {
        name: "Working minutes",
        note: "Total time minus reading and checking time; divide by total marks to get minutes per mark."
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
      },
      {
        q: "A 90-minute paper keeps 10 minutes for reading and checking. It has 40 marks. How many minutes per mark?",
        options: [
          "1.5 minutes",
          "2 minutes",
          "2.25 minutes",
          "3 minutes"
        ],
        answer: 1,
        why: "80 working minutes ÷ 40 marks = 2 minutes per mark."
      },
      {
        q: "With 2 minutes per mark, how long should a 15-mark question take?",
        options: [
          "15 minutes",
          "20 minutes",
          "30 minutes",
          "45 minutes"
        ],
        answer: 2,
        why: "15 × 2 = 30 minutes."
      },
      {
        q: "You have 10 minutes left and an untouched 12-mark question. What should you do?",
        options: [
          "Keep improving your last answer",
          "Leave it blank",
          "Rewrite your plan for the essay",
          "Make a quick plan and answer the main points briefly"
        ],
        answer: 3,
        why: "Covering the main ideas briefly earns marks; a blank earns none."
      },
      {
        q: "How quickly should you choose your composition title?",
        options: [
          "Within about two minutes",
          "After half an hour",
          "Only after writing two openings",
          "At the end of the exam"
        ],
        answer: 0,
        why: "Deciding quickly leaves time for planning and writing."
      },
      {
        q: "When is a good moment to glance at the clock?",
        options: [
          "Only at the very end",
          "Each time you finish a paragraph or question",
          "Never, it causes stress",
          "Only before starting"
        ],
        answer: 1,
        why: "Regular checks keep you on your timetable."
      },
      {
        q: "Which is the main risk of skipping a composition plan?",
        options: [
          "Your handwriting gets worse",
          "You will write too little",
          "You may lose the thread and waste time mid-essay",
          "Examiners will not read the essay"
        ],
        answer: 2,
        why: "Without a plan you may stall or drift from the title."
      }
    ],
    written: {
      prompt: "A paper lasts 1 hour 45 minutes and has three questions worth 10, 20 and 30 marks. You want 5 minutes to read at the start and 10 minutes to check at the end. (a) How many working minutes are left? (b) Work out how long to spend on each question. (c) Explain two ways you will use your 10 minutes of checking.",
      outline: "(a) 105 − 5 − 10 = 90 minutes. (b) 90 ÷ 60 marks = 1.5 minutes per mark: 15, 30 and 45 minutes. (c) Any two sensible checks, e.g. sentence boundaries and comma splices; subject–verb agreement and tense; spelling of common errors; every bullet point answered."
    },
    practice: [
      {
        prompt: "A paper lasts 2 hours and has two sections: Section A (reading) worth 30 marks and Section B (writing) worth 50 marks. You want 5 minutes to read the paper and 10 minutes to check. (a) How many working minutes do you have? (b) How many minutes per mark is that? (c) How long should you spend on each section?",
        outline: "(a) 120 − 15 = 105 minutes [1]. (b) 105 ÷ 80 ≈ 1.3 minutes per mark [1]. (c) Section A: 30 × 1.3125 ≈ 39 minutes [1]; Section B: 50 × 1.3125 ≈ 66 minutes [1] (answers around 40 and 65 minutes accepted). Total 4."
      },
      {
        prompt: "Write a five-minute plan for the composition title “The Day the Lights Went Out”. Your plan must include: four stages of the story, one feeling you will show, one image you will use, and two words you will check the spelling of. Then explain in 3–4 sentences how you would divide a 45-minute writing time between planning, writing and checking, and why.",
        outline: "Four clear stages (opening, build-up, climax, resolution) [4]; feeling to show [1]; image [1]; two spelling words [1]. Timing: about 5 minutes planning, 35 writing, 5 checking (or similar sensible split) [2]; reason given (plan keeps the story focused; checking catches errors) [1]. Total 10."
      }
    ],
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
      ],
      [
        "Working minutes",
        "Total time − reading time − checking time"
      ],
      [
        "When to glance at the clock",
        "After each paragraph or question."
      ],
      [
        "Overrunning badly?",
        "Move on; brief answers to the next question score more."
      ],
      [
        "Blank answer vs short attempt",
        "A short sensible attempt usually earns something; a blank earns nothing."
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
        body: "**Comprehension:**\n- Read the question twice; underline the command word (*explain*, *identify*, *in your own words*).\n- Use the marks as a guide to the number of points.\n- For inference: idea + evidence.\n- For language: quotation + effect.\n\n**Summary:**\n- Identify only the points the question asks for.\n- Leave out examples, repetition and opinions.\n- Write in your own words, in continuous prose, within the word limit.\n\n**Vocabulary:**\n- Give a meaning that fits **this** context, and test it in the sentence.\n\n**Revision routine for the holidays:** one reading passage and one short writing task each week, timed. Mark your work against the checklists above, and keep a list of your **own** frequent errors to check first in the exam.\n\n**Language questions:**\n- Quote the precise word or phrase.\n- Explain its literal meaning or picture.\n- Explain its effect: the feeling, mood or idea it creates.\n\n**Common command words:**\n\n| Command word | What it asks |\n|---|---|\n| Identify / Give | pick out or state briefly |\n| Explain | give reasons or meaning in full sentences |\n| In your own words | rephrase, do not copy |\n| How does the writer… | analyse the methods and their effects |\n| Summarise | select relevant points and write them concisely |"
      },
      {
        title: "A revision timetable",
        body: "Revising English means **practising skills**, not just re-reading notes. Here is a four-week plan you can adapt.\n\n| Week | Reading skills | Writing skills |\n|---|---|---|\n| 1 | comprehension: literal and own-words questions | narrative: one plan and one opening a day |\n| 2 | inference and language questions (PQE) | descriptive and argumentative paragraphs |\n| 3 | summary: notes, then a timed summary | letters, reports, speeches and articles |\n| 4 | one full timed reading practice | one full timed writing practice |\n\n**Every day (10 minutes):**\n- Learn five new words in context and write a sentence for each.\n- Correct one short paragraph from your own work using your **personal error list**.\n\n**After each practice:** mark it with the checklists above, write **one thing done well** and **one target**, and work on that target next time.\n\n**Read widely:** a newspaper article, a short story or a chapter of a novel every few days improves vocabulary, spelling and style faster than any list."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (vocabulary in context).** *\"The village was* ***desolate*** *after the factory closed.\"*\n- **Answer:** empty and lifeless; abandoned and sad.\n\n**Example 2 (own-words comprehension).** *\"Ravi was reluctant to leave the warmth of the kitchen.\"* Explain in your own words how Ravi felt.\n- **Answer:** He did not want to go out because he was comfortable and cosy inside.\n\n**Example 3 (inference).** *\"Sara read the message twice, then put her phone face down on the table.\"* What can you infer about Sara?\n- **Answer:** She is upset or worried by the message: reading it twice suggests shock, and turning the phone over suggests she does not want to see it again.\n\n**Example 4 (language effect).** *\"The traffic crawled along the coast road.\"*\n- **Answer:** \"Crawled\" compares the cars to something slow and low to the ground, emphasising how slowly the traffic moved and suggesting the drivers' frustration.\n\n**Example 5 (summary sentence).** Combine these notes into one sentence: *tablets are light; tablets give instant information; tablets can distract students*.\n- **Answer:** *Although tablets are light and give instant access to information, they can distract students.*\n\n**Example 6 (correcting errors).** *\"Each of the girls have their own locker's.\"* → *Each of the girls **has** her own **locker**.*"
      },
      {
        title: "Common mistakes",
        body: "The mistakes that cost Grade 10 students the most marks across both papers:\n\n- **Not reading the question precisely:** answering *what* instead of *why*, or summarising the wrong part.\n- **Copying the passage** when \"own words\" are required.\n- **Naming techniques without explaining effects** in language questions.\n- **Writing the wrong form**, or missing a bullet point, in directed writing.\n- **Stories with too much plot** and descriptions that turn into stories.\n- **Comma splices, agreement errors and tense slips**, repeated throughout a piece.\n- **Poor timing:** an unfinished final question or no time to check.\n\n**How to fix them:** keep your personal error list visible when you practise, reread every question before you hand in, and practise under timed conditions at least once a week in the run-up to exams."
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
      },
      {
        name: "Revision method",
        note: "Practise skills under timed conditions, mark with checklists, set one target each time and work on it next time."
      },
      {
        name: "Reading widely",
        note: "Regular reading of articles and fiction builds vocabulary, spelling and style."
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
      },
      {
        q: "“The village was desolate after the factory closed.” What does “desolate” mean?",
        options: [
          "Crowded and busy",
          "Empty and lifeless",
          "Newly built",
          "Noisy and dirty"
        ],
        answer: 1,
        why: "The context of the factory closing suggests emptiness and sadness."
      },
      {
        q: "Which is the best combined summary sentence?",
        options: [
          "Tablets are light. Tablets give information. Tablets distract.",
          "Tablets are good and bad.",
          "Although tablets are light and give instant information, they can distract students.",
          "I think tablets distract students a lot."
        ],
        answer: 2,
        why: "It keeps all three points, joins them with a contrast and adds no opinion."
      },
      {
        q: "Correct this: “Each of the girls have their own locker's.”",
        options: [
          "Each of the girls have her own lockers.",
          "Each of the girl has their own locker's.",
          "Each of the girls having own locker.",
          "Each of the girls has her own locker."
        ],
        answer: 3,
        why: "“Each” is singular, so “has” and “her”, and no apostrophe in “locker”."
      },
      {
        q: "What is the most useful way to revise English skills?",
        options: [
          "Timed practice, marked against checklists, with a target each time",
          "Reading notes once the night before",
          "Learning model essays by heart",
          "Only reading novels"
        ],
        answer: 0,
        why: "Skills improve through practice, feedback and targets."
      },
      {
        q: "“The traffic crawled along the coast road.” What does “crawled” emphasise?",
        options: [
          "How slowly the traffic moved",
          "The cars were very fast",
          "The road was empty",
          "The drivers were happy"
        ],
        answer: 0,
        why: "Crawling is slow movement, so the verb stresses the slowness."
      },
      {
        q: "“Sara read the message twice, then put her phone face down.” What is the best inference?",
        options: [
          "She was bored.",
          "She was hungry.",
          "She was excited.",
          "She was upset or worried by the message."
        ],
        answer: 3,
        why: "Re-reading and hiding the phone suggest shock or distress."
      }
    ],
    written: {
      prompt: "Choose ONE: (a) Write an article for your school magazine titled “What I Learned This Year”, or (b) Write a story that ends with the words “…and that was when everything changed.” Write about 350–450 words. Then list three errors you checked for at the end.",
      outline: "(a) Headline, engaging opening, paragraphs with clear topics, specific examples, suitable register, strong close. Or (b) clear structure leading to the given ending, show-don't-tell, varied sentences, consistent tense and viewpoint. Both: accurate grammar, spelling and punctuation; list of three sensible checks (e.g. comma splices, agreement, apostrophes)."
    },
    practice: [
      {
        prompt: "(a) Give the meaning of “reluctant” in: “She was reluctant to lend him her new bicycle.” (b) Correct: “Neither of the boys were ready, they was still eating.” (c) Combine into one sentence: “The festival was colourful. The festival was crowded. Some visitors found it too noisy.”",
        outline: "(a) Unwilling, hesitant [1]. (b) “Neither of the boys was ready; they were still eating.” (agreement ×2, comma splice) [3]. (c) e.g. “The festival was colourful and crowded, although some visitors found it too noisy.” [2]. Total 6."
      },
      {
        prompt: "Timed practice (45 minutes): Write a report for your school principal on how students could revise more effectively before exams. Use information from a survey you imagine of 40 students. Include an introduction, findings under subheadings, recommendations and a conclusion (about 300–350 words). Then list three errors you checked for at the end.",
        outline: "Report form: title, introduction with purpose and method, subheadings, recommendations, conclusion [5]. Findings use clear, consistent figures out of 40 (e.g. 30 of 40 = 75%) [3]. Recommendations follow from the findings [4]. Formal, objective register [3]. Accuracy [3]. Three sensible checked errors listed (e.g. agreement, comma splices, apostrophes) [2]. Total 20."
      }
    ],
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
      ],
      [
        "Daily English habit",
        "Five new words in context and one corrected paragraph."
      ],
      [
        "After every practice piece",
        "One thing done well and one target."
      ],
      [
        "“Desolate” means",
        "empty, lifeless, abandoned"
      ],
      [
        "Best way to improve vocabulary",
        "Read widely and use new words in your own sentences."
      ]
    ]
  }
];
