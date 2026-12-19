import type { HsLesson } from "../types";

// Grade 6 english: the full year, one lesson per unit of the year plan, in order.

export const g6English: HsLesson[] = [
  {
    id: "parts-of-speech",
    grade: 6,
    title: "Parts of speech",
    summary: "Nouns, verbs, adjectives, adverbs, pronouns and prepositions: what each word does in a sentence.",
    sections: [
      {
        title: "The main word classes",
        body: "- **Noun**: a person, place, thing or idea: *girl, Curepipe, table, happiness*. **Proper nouns** start with a capital letter: *Mauritius, Monday*.\n- **Verb**: an action or state: *run, think, is*.\n- **Adjective**: describes a noun: *a* ***tall*** *tree*.\n- **Adverb**: describes a verb, often ending in *-ly*: *she sang* ***softly***.\n- **Pronoun**: takes the place of a noun: *he, she, it, they, we*.\n- **Preposition**: shows position or time: *on, under, before, between*.\n- **Conjunction**: joins words or clauses: *and, but, because, although*."
      },
      {
        title: "Finding them in a sentence",
        body: "*The* ***excited*** *(adjective)* ***children*** *(noun)* ***ran*** *(verb)* ***quickly*** *(adverb)* ***to*** *(preposition) the* ***beach*** *(noun)* ***because*** *(conjunction)* ***they*** *(pronoun) wanted to swim.*\n\nTip: ask what job the word is doing. *Run* is a verb in *I run*, but a noun in *a long run*."
      }
    ],
    facts: [
      {
        name: "Noun",
        note: "Names a person, place, thing or idea."
      },
      {
        name: "Adverb",
        note: "Describes how, when or where an action happens; often ends in -ly."
      },
      {
        name: "Conjunction",
        note: "Joins words or clauses: and, but, because, although."
      }
    ],
    quiz: [
      {
        q: "In “The dog barked loudly”, which word is an adverb?",
        options: [
          "dog",
          "barked",
          "loudly",
          "The"
        ],
        answer: 2,
        why: "Loudly tells us how the dog barked."
      },
      {
        q: "Which word is a proper noun?",
        options: [
          "city",
          "Port Louis",
          "river",
          "happy"
        ],
        answer: 1,
        why: "Port Louis names a particular place and starts with capitals."
      },
      {
        q: "In “She smiled”, “She” is a:",
        options: [
          "noun",
          "pronoun",
          "verb",
          "adjective"
        ],
        answer: 1,
        why: "She takes the place of a person's name."
      },
      {
        q: "Which word is a preposition?",
        options: [
          "under",
          "quickly",
          "blue",
          "jump"
        ],
        answer: 0,
        why: "Under shows position."
      }
    ],
    written: {
      prompt: "Write two sentences about your favourite place in Mauritius. Then underline (or list) one noun, one verb, one adjective and one adverb you used.",
      outline: "Two correct sentences with capital letters and full stops. One correctly identified example each of noun, verb, adjective and adverb."
    },
    cards: [
      [
        "What does an adjective do?",
        "Describes a noun."
      ],
      [
        "Give three conjunctions",
        "and, but, because (also: although, so, or)."
      ],
      [
        "What is a pronoun?",
        "A word that takes the place of a noun: he, she, it, they."
      ]
    ]
  },
  {
    id: "sentences",
    grade: 6,
    title: "Sentences: simple, compound and complex",
    summary: "What makes a complete sentence, and how to join ideas with conjunctions to make writing flow.",
    sections: [
      {
        title: "Simple and compound sentences",
        body: "A **sentence** has a **subject** (who or what) and a **verb** (the action or state), and makes complete sense.\n\n- **Simple sentence:** one main clause. *The cyclone passed in the night.*\n- **Compound sentence:** two main clauses joined by **and, but, or, so**. *The wind howled, **but** our house stayed safe.*\n\nEach clause in a compound sentence could stand alone as a sentence.\n\nA **fragment** is not a sentence: *Because the road was flooded.* It needs another clause."
      },
      {
        title: "Complex sentences",
        body: "A **complex sentence** has a main clause and a **subordinate clause** that cannot stand alone. Subordinate clauses often start with **because, when, although, if, after, while, since, until**.\n\n- *We stayed indoors **because the warning was class 3**.*\n- ***Although it was raining**, the match went on.*\n\nWhen the subordinate clause comes first, put a **comma** after it.\n\n**Why it matters:** mixing short and long sentences makes your writing more interesting. A short sentence after long ones adds punch. *Then the lights went out.*"
      }
    ],
    facts: [
      {
        name: "Sentence",
        note: "Has a subject and a verb and makes complete sense."
      },
      {
        name: "Compound sentence",
        note: "Two main clauses joined by and, but, or, so."
      },
      {
        name: "Complex sentence",
        note: "A main clause plus a subordinate clause (because, when, although, if…)."
      }
    ],
    quiz: [
      {
        q: "Which is a complete sentence?",
        options: [
          "The children played on the beach.",
          "After the storm.",
          "Running down the hill.",
          "Because it was late."
        ],
        answer: 0,
        why: "It has a subject (the children) and a verb (played) and makes sense alone."
      },
      {
        q: "Which word joins two main clauses in a compound sentence?",
        options: [
          "because",
          "but",
          "although",
          "when"
        ],
        answer: 1,
        why: "And, but, or and so join main clauses; the others start subordinate clauses."
      },
      {
        q: "Find the subordinate clause: 'When the bell rang, we ran outside.'",
        options: [
          "we ran outside",
          "the bell",
          "When the bell rang",
          "ran outside"
        ],
        answer: 2,
        why: "'When the bell rang' cannot stand alone."
      },
      {
        q: "Where does the comma go? 'If you finish early you may read.'",
        options: [
          "After 'If'",
          "After 'may'",
          "No comma needed",
          "After 'early'"
        ],
        answer: 3,
        why: "Put a comma after a subordinate clause that comes first: 'If you finish early, you may read.'"
      }
    ],
    written: {
      prompt: "Write a short paragraph (5–6 sentences) about a rainy day. Use at least one simple, one compound and one complex sentence, and underline each type.",
      outline: "Paragraph on topic; one simple sentence; one compound with and/but/or/so; one complex with a subordinating conjunction and correct comma if it comes first; sentences correctly punctuated."
    },
    cards: [
      [
        "Two parts every sentence needs?",
        "A subject and a verb."
      ],
      [
        "Four joining words for compound sentences?",
        "And, but, or, so."
      ],
      [
        "Example of a subordinating conjunction?",
        "Because, when, although, if, after, while…"
      ]
    ]
  },
  {
    id: "punctuation",
    grade: 6,
    title: "Punctuation that makes sense",
    summary: "Capital letters, full stops, commas, question and exclamation marks, apostrophes and speech marks.",
    sections: [
      {
        title: "Ending and joining sentences",
        body: "Every sentence starts with a **capital letter** and ends with a **full stop (.)**, **question mark (?)** or **exclamation mark (!)**.\n\n**Commas (,)** separate items in a list: *We bought mangoes, lychees and pineapples.* They also follow an opening phrase: *After lunch, we went to the beach.*"
      },
      {
        title: "Apostrophes and speech marks",
        body: "**Apostrophes (')** do two jobs:\n- show a letter is missing: *do not → don't, it is → it's*\n- show ownership: *the girl's bag* (one girl), *the girls' bags* (more than one girl)\n\nNote: *its* (belonging to it) has **no** apostrophe: *The cat licked its paw.*\n\n**Speech marks (\" \")** go around the words someone says: *\"Can we go now?\" asked Ravi.* The punctuation of the speech goes **inside** the speech marks, and each new speaker starts a new line."
      }
    ],
    facts: [
      {
        name: "Apostrophe for missing letters",
        note: "don't = do not; it's = it is."
      },
      {
        name: "Its / it's",
        note: "its = belonging to it; it's = it is."
      },
      {
        name: "Speech marks",
        note: "Go around the spoken words; the speech's punctuation stays inside them."
      }
    ],
    quiz: [
      {
        q: "Which is correct?",
        options: [
          "The dog wagged it's tail.",
          "The dog wagged its tail.",
          "The dog wagged its' tail.",
          "The dog wagged its's tail."
        ],
        answer: 1,
        why: "Its (belonging to it) has no apostrophe."
      },
      {
        q: "Which sentence is punctuated correctly?",
        options: [
          "\"Where are you going?\" asked Mum.",
          "\"Where are you going\"? asked Mum.",
          "Where are you going? \"asked Mum.\"",
          "\"Where are you going asked Mum?\""
        ],
        answer: 0,
        why: "The question mark belongs to the speech, so it goes inside the speech marks."
      },
      {
        q: "“The teachers' room” means a room belonging to:",
        options: [
          "one teacher",
          "more than one teacher",
          "nobody",
          "a pupil"
        ],
        answer: 1,
        why: "The apostrophe after the s shows a plural owner."
      },
      {
        q: "What is missing: “we went to grand baie on saturday”",
        options: [
          "Commas",
          "Capital letters and a full stop",
          "An apostrophe",
          "Speech marks"
        ],
        answer: 1,
        why: "We, Grand Baie and Saturday need capitals, and the sentence needs a full stop."
      }
    ],
    written: {
      prompt: "Write a short conversation (four lines) between two friends planning a picnic. Use speech marks, commas, a question mark and at least one apostrophe correctly.",
      outline: "Speech marks around spoken words with punctuation inside; new line for each speaker; at least one correct question mark, comma and apostrophe; capital letters at sentence starts."
    },
    cards: [
      [
        "When does a sentence need a question mark?",
        "When it asks a question."
      ],
      [
        "the girl's bag / the girls' bags",
        "One girl owns it / more than one girl own them."
      ],
      [
        "Where does the punctuation of speech go?",
        "Inside the speech marks."
      ]
    ]
  },
  {
    id: "reading-comprehension",
    grade: 6,
    title: "Reading for meaning",
    summary: "How to read a passage carefully, find facts, work out meanings from context, and answer in full sentences.",
    sections: [
      {
        title: "A strategy for any passage",
        body: "1. **Skim** the whole passage first to get the main idea.\n2. **Read the questions**, then read the passage again carefully.\n3. **Underline** the part of the text that answers each question.\n4. Answer in **full sentences**, using your own words where you can.\n\nThere are three kinds of question:\n- **Finding** questions: the answer is written in the text.\n- **Thinking** questions (inference): you use clues to work out what the writer means.\n- **Word** questions: you explain what a word means *in this passage*."
      },
      {
        title: "Practice passage",
        body: "> *The dodo lived only on Mauritius. It was a large bird that could not fly, because it had no enemies on the island and no need to escape. When sailors arrived in the 1600s, they brought rats, pigs and monkeys that ate the dodo's eggs. By about 1680 the dodo had disappeared for ever.*\n\n- Finding: *Where did the dodo live?* It lived only on Mauritius.\n- Thinking: *Why did the dodo not need to fly?* It had no enemies on the island, so it never needed to escape.\n- Word: *What does “disappeared for ever” mean here?* It became extinct: no dodos were left anywhere."
      }
    ],
    facts: [
      {
        name: "Skim and scan",
        note: "Skim for the main idea; scan for a particular fact."
      },
      {
        name: "Inference",
        note: "Working out what the writer means from clues in the text."
      },
      {
        name: "The dodo",
        note: "A flightless bird found only on Mauritius, extinct by about 1680."
      }
    ],
    quiz: [
      {
        q: "What should you do first with a new passage?",
        options: [
          "Answer the questions",
          "Skim it for the main idea",
          "Copy it out",
          "Look up every word"
        ],
        answer: 1,
        why: "Skimming first gives you the main idea."
      },
      {
        q: "According to the passage, why did the dodo disappear?",
        options: [
          "It flew away",
          "Animals the sailors brought ate its eggs",
          "The island became too cold",
          "It had too many enemies before 1600"
        ],
        answer: 1,
        why: "Rats, pigs and monkeys ate the dodo's eggs."
      },
      {
        q: "An inference question asks you to:",
        options: [
          "copy a sentence",
          "work out meaning from clues",
          "count the words",
          "give the title"
        ],
        answer: 1,
        why: "Inference means reading between the lines."
      },
      {
        q: "How should you usually answer comprehension questions?",
        options: [
          "One word",
          "In full sentences",
          "With a drawing",
          "With a question"
        ],
        answer: 1,
        why: "Full sentences show you understood."
      }
    ],
    written: {
      prompt: "Read the dodo passage again. In three or four full sentences, explain in your own words how people's arrival in Mauritius led to the end of the dodo.",
      outline: "Sailors arrived in the 1600s; they brought rats, pigs and monkeys; these ate dodo eggs; the dodo could not fly or escape; it was extinct by about 1680. Own words, full sentences, correct order of events."
    },
    cards: [
      [
        "Three kinds of comprehension question",
        "Finding, thinking (inference) and word questions."
      ],
      [
        "What does skim mean?",
        "Read quickly to get the main idea."
      ],
      [
        "When did the dodo disappear?",
        "By about 1680."
      ]
    ]
  },
  {
    id: "vocabulary",
    grade: 6,
    title: "Building vocabulary: synonyms, antonyms and word families",
    summary: "Choosing better words, finding opposites, and using prefixes and suffixes to understand new words.",
    sections: [
      {
        title: "Synonyms and antonyms",
        body: "**Synonyms** are words with similar meanings: *big, large, huge, enormous*. They help you avoid repeating the same word and choose the most exact one.\n\n*The wave was **big*** → *The wave was **enormous***.\n\n**Antonyms** are opposites: *ancient – modern*, *generous – mean*, *arrive – depart*.\n\nTip: synonyms are rarely identical. *Thin*, *slim* and *skinny* all mean not fat, but *slim* sounds positive and *skinny* can sound unkind."
      },
      {
        title: "Prefixes, suffixes and word families",
        body: "A **prefix** goes at the start and changes the meaning:\n\n- **un-**, **dis-**, **im-**, **in-** mean *not*: unhappy, disagree, impossible, incorrect\n- **re-** means *again*: rewrite\n- **pre-** means *before*: preview\n\nA **suffix** goes at the end and often changes the word class:\n\n- **-ful**, **-less**: hopeful, hopeless (adjectives)\n- **-ness**, **-ment**: kindness, enjoyment (nouns)\n- **-ly**: quickly (adverb)\n\nA **word family** shares a root: *act, actor, action, active, react*. Knowing the root helps you guess new words."
      }
    ],
    facts: [
      {
        name: "Synonym",
        note: "A word with a similar meaning."
      },
      {
        name: "Antonym",
        note: "A word with the opposite meaning."
      },
      {
        name: "Prefix and suffix",
        note: "A prefix is added at the start, a suffix at the end, to make new words."
      }
    ],
    quiz: [
      {
        q: "Which is a synonym of 'tiny'?",
        options: [
          "minute",
          "huge",
          "wide",
          "tall"
        ],
        answer: 0,
        why: "Minute (my-NEWT) means very small."
      },
      {
        q: "What is the antonym of 'generous'?",
        options: [
          "kind",
          "selfish",
          "rich",
          "happy"
        ],
        answer: 1,
        why: "Generous means happy to give; selfish is the opposite."
      },
      {
        q: "Which prefix makes 'possible' mean 'not possible'?",
        options: [
          "un-",
          "dis-",
          "im-",
          "re-"
        ],
        answer: 2,
        why: "Impossible."
      },
      {
        q: "Which word is a noun made with a suffix?",
        options: [
          "careful",
          "quickly",
          "unkind",
          "happiness"
        ],
        answer: 3,
        why: "Happy + -ness = happiness, a noun."
      }
    ],
    written: {
      prompt: "Rewrite these sentences using better words for the underlined ones: 'It was a nice day. We went to a nice beach and ate nice food. Then we walked a lot and felt tired.'",
      outline: "Replaces each 'nice' with a precise synonym (sunny/beautiful, sandy/quiet, delicious), improves 'a lot' (for hours/miles) and 'tired' (exhausted, worn out). Sentences still make sense."
    },
    cards: [
      [
        "Synonym of 'angry'?",
        "Furious, cross, annoyed."
      ],
      [
        "Meaning of the prefix 're-'?",
        "Again."
      ],
      [
        "Make an adverb from 'careful'",
        "Carefully."
      ]
    ]
  },
  {
    id: "tenses-g6",
    grade: 6,
    title: "Verb tenses and subject–verb agreement",
    summary: "Using past, present and future tenses correctly and making the verb agree with its subject.",
    sections: [
      {
        title: "The main tenses",
        body: "| Tense | Example |\n|---|---|\n| Simple present | She **walks** to school. |\n| Present continuous | She **is walking** to school. |\n| Simple past | She **walked** to school. |\n| Past continuous | She **was walking** to school. |\n| Present perfect | She **has walked** to school. |\n| Future | She **will walk** to school. |\n\n**Irregular past forms** must be learned: go → went, see → saw, take → took, write → wrote, buy → bought, eat → ate.\n\nKeep the **same tense** through a story unless the time really changes."
      },
      {
        title: "Subject–verb agreement",
        body: "A singular subject takes a singular verb; a plural subject takes a plural verb.\n\n- *The dog **barks**.* / *The dogs **bark**.*\n- *My brother **is** late.* / *My brothers **are** late.*\n\n**Tricky cases:**\n- *Everyone, each, nobody* are singular: *Everyone **is** here.*\n- Ignore the words between subject and verb: *The box of mangoes **is** heavy* (the box is heavy).\n- Two subjects joined by *and* are plural: *Ravi and Mia **are** friends.*"
      }
    ],
    facts: [
      {
        name: "Simple past",
        note: "A finished action: walked, went, saw."
      },
      {
        name: "Present perfect",
        note: "Has/have + past participle: has eaten, have gone."
      },
      {
        name: "Agreement",
        note: "Singular subject, singular verb; plural subject, plural verb."
      }
    ],
    quiz: [
      {
        q: "Choose the past tense: 'Yesterday we ___ to Grand Baie.'",
        options: [
          "went",
          "go",
          "goes",
          "going"
        ],
        answer: 0,
        why: "Go is irregular; its past tense is went."
      },
      {
        q: "Which is correct?",
        options: [
          "The children was happy.",
          "The children were happy.",
          "The children is happy.",
          "The children be happy."
        ],
        answer: 1,
        why: "Children is plural, so 'were'."
      },
      {
        q: "'Everyone ___ invited.'",
        options: [
          "are",
          "were",
          "is",
          "be"
        ],
        answer: 2,
        why: "Everyone is singular."
      },
      {
        q: "Which sentence is in the present perfect?",
        options: [
          "I ate lunch.",
          "I will eat lunch.",
          "I am eating lunch.",
          "I have eaten lunch."
        ],
        answer: 3,
        why: "Have + past participle (eaten)."
      }
    ],
    written: {
      prompt: "Correct the verbs in this paragraph: 'Last Sunday my family go to the market. My mother buy vegetables and my sisters looks at the clothes. Everyone were happy.'",
      outline: "went; bought; look; was. All four errors corrected; past tense kept consistent."
    },
    cards: [
      [
        "Past tense of 'take'?",
        "Took."
      ],
      [
        "Is 'each' singular or plural?",
        "Singular."
      ],
      [
        "Present continuous of 'read' (he)?",
        "He is reading."
      ]
    ]
  },
  {
    id: "narrative-writing",
    grade: 6,
    title: "Writing a story",
    summary: "Plan and write a short story with a clear beginning, middle and end, interesting words and paragraphs.",
    sections: [
      {
        title: "Plan before you write",
        body: "A good story has:\n- **Beginning**: who, where and when. Hook the reader with an interesting first sentence.\n- **Middle**: a problem or adventure that builds up.\n- **End**: how the problem is solved and how the character feels.\n\nSpend five minutes making a plan: three boxes for beginning, middle and end, with key words in each."
      },
      {
        title: "Make it interesting",
        body: "- Use **paragraphs**: start a new one when the time, place or speaker changes.\n- Use **the senses**: what the character sees, hears, smells, feels.\n- Choose **strong verbs**: *dashed* instead of *went quickly*.\n- Mix **short and long sentences**: *The lights went out. Somewhere in the dark house, a door creaked slowly open.*\n- **Show, don't tell**: instead of *She was scared*, write *Her hands shook as she reached for the door.*\n- Read your story again and check spelling and punctuation."
      }
    ],
    facts: [
      {
        name: "Story structure",
        note: "Beginning (who, where, when), middle (problem), end (solution)."
      },
      {
        name: "New paragraph",
        note: "When the time, place, speaker or topic changes."
      },
      {
        name: "Show, don't tell",
        note: "Describe actions and details that show a feeling, instead of naming it."
      }
    ],
    quiz: [
      {
        q: "Which is the best story opening?",
        options: [
          "This is my story.",
          "One day I went out.",
          "The storm hit Mahébourg just as the fishing boats turned for home.",
          "I will write about a storm."
        ],
        answer: 2,
        why: "It sets the place, the time and a problem, and makes us want to read on."
      },
      {
        q: "Which verb is the strongest?",
        options: [
          "went",
          "moved",
          "sprinted",
          "got"
        ],
        answer: 2,
        why: "Sprinted shows exactly how the character moved."
      },
      {
        q: "When should you start a new paragraph?",
        options: [
          "Every sentence",
          "When the time, place or speaker changes",
          "Never",
          "Only at the end"
        ],
        answer: 1,
        why: "Paragraphs show a change."
      },
      {
        q: "Which sentence “shows” rather than “tells”?",
        options: [
          "He was angry.",
          "He slammed the door and stamped up the stairs.",
          "He felt angry.",
          "He was very very angry."
        ],
        answer: 1,
        why: "The actions show the anger."
      }
    ],
    written: {
      prompt: "Write a story of about 150 to 200 words called “The Lost Key”. Plan it first with a beginning, middle and end.",
      outline: "Clear beginning (characters, setting), middle (problem: the key is lost, search), end (resolution). Paragraphs; varied sentences; at least two strong verbs or sensory details; mostly correct spelling and punctuation; around the word count."
    },
    cards: [
      [
        "Three parts of a story",
        "Beginning, middle and end."
      ],
      [
        "Show, don't tell: example",
        "“Her hands shook” instead of “she was scared”."
      ],
      [
        "Why mix short and long sentences?",
        "It changes the pace and keeps the reader interested."
      ]
    ]
  },
  {
    id: "descriptive-writing",
    grade: 6,
    title: "Describing people and places",
    summary: "Painting pictures with words using the senses, precise adjectives and comparisons.",
    sections: [
      {
        title: "Using the five senses",
        body: "Good description lets the reader **see, hear, smell, taste and feel** the scene.\n\n*At Port Louis market, the air smelled of ripe pineapples and frying gato piment. Sellers shouted prices over the hum of the crowd, and the floor was slippery under my sandals.*\n\nPlan with a **senses grid**: write two or three details for each sense before you start.\n\nUse **precise nouns and verbs**: not *a bird went*, but *a mynah hopped*."
      },
      {
        title: "Adjectives, similes and metaphors",
        body: "Choose adjectives that add something new: *the **cracked**, **sun-faded** door*. Two strong adjectives are better than five weak ones.\n\nA **simile** compares using *like* or *as*: *The sea was **as smooth as glass**.*\n\nA **metaphor** says one thing *is* another: *The lagoon **was a sheet of turquoise silk**.*\n\nWhen describing a **person**, mix appearance with character and actions: *Grandpa's hands, rough as tree bark, moved gently as he tied my laces.*"
      }
    ],
    facts: [
      {
        name: "Senses",
        note: "Sight, sound, smell, taste, touch: use several in a description."
      },
      {
        name: "Simile",
        note: "A comparison using like or as."
      },
      {
        name: "Metaphor",
        note: "Says one thing is another, without like or as."
      }
    ],
    quiz: [
      {
        q: "Which is a simile?",
        options: [
          "The moon was like a silver coin.",
          "The moon was a lantern.",
          "The moon shone brightly.",
          "The moon rose."
        ],
        answer: 0,
        why: "It compares using 'like'."
      },
      {
        q: "Which sentence uses the sense of smell?",
        options: [
          "The waves crashed.",
          "The kitchen smelled of cinnamon.",
          "The bread was golden.",
          "The sand was hot."
        ],
        answer: 1,
        why: "Smelled of cinnamon."
      },
      {
        q: "Which verb is most precise?",
        options: [
          "went",
          "moved",
          "dashed",
          "got"
        ],
        answer: 2,
        why: "'Dashed' shows exactly how someone moved."
      },
      {
        q: "'Her voice was music' is…",
        options: [
          "a simile",
          "an antonym",
          "a question",
          "a metaphor"
        ],
        answer: 3,
        why: "It says her voice is music, without like or as."
      }
    ],
    written: {
      prompt: "Describe a place in Mauritius you know well (a beach, market, garden or street) in about 120 words. Use at least three senses, one simile and one metaphor.",
      outline: "Clear sense of place; details from at least three senses; one correct simile; one correct metaphor; varied sentences; accurate spelling and punctuation."
    },
    cards: [
      [
        "Simile or metaphor: 'as brave as a lion'?",
        "Simile."
      ],
      [
        "Why use the senses?",
        "So the reader can imagine being there."
      ],
      [
        "Better than 'said'?",
        "Whispered, shouted, muttered, explained…"
      ]
    ]
  },
  {
    id: "letters-g6",
    grade: 6,
    title: "Writing letters and messages",
    summary: "The layout and tone of friendly and formal letters, emails and short notes.",
    sections: [
      {
        title: "Friendly letters and messages",
        body: "A **friendly (informal) letter** goes to someone you know well.\n\n- Your address and the date at the top right\n- Greeting: *Dear Leena,*\n- Opening: ask how they are, or answer their news\n- Paragraphs: one idea each\n- Closing: *See you soon,* / *Love,* then your name\n\nThe tone can be chatty, with contractions (*I'm, can't*).\n\nA **short message or note** gives only what the reader needs: who, what, when, where. *Mum, I've gone to Priya's to do homework. Back by 5 pm. Kavi*"
      },
      {
        title: "Formal letters",
        body: "A **formal letter** goes to someone you do not know, or about an official matter.\n\n- Your address, the date, then the receiver's title and address\n- Greeting: *Dear Sir/Madam,* or *Dear Mrs Ramsamy,*\n- First paragraph: why you are writing\n- Middle paragraphs: details\n- Last paragraph: what you would like to happen\n- Closing: *Yours faithfully,* (Sir/Madam) or *Yours sincerely,* (named person)\n\nUse full forms (*I am*, not *I'm*) and polite words (*I would be grateful if…*)."
      }
    ],
    facts: [
      {
        name: "Yours faithfully",
        note: "Ends a formal letter that began Dear Sir/Madam."
      },
      {
        name: "Yours sincerely",
        note: "Ends a formal letter to a named person."
      },
      {
        name: "Informal tone",
        note: "Chatty, may use contractions; formal tone is polite and uses full forms."
      }
    ],
    quiz: [
      {
        q: "A letter begins 'Dear Sir/Madam'. How should it end?",
        options: [
          "Yours faithfully,",
          "Love,",
          "See you,",
          "Yours sincerely,"
        ],
        answer: 0,
        why: "Dear Sir/Madam goes with Yours faithfully."
      },
      {
        q: "Which belongs in a formal letter?",
        options: [
          "Hiya!",
          "I am writing to complain about…",
          "I'm writing to say…",
          "Cheers,"
        ],
        answer: 1,
        why: "Formal letters use full forms and a clear purpose."
      },
      {
        q: "What should the first paragraph of a formal letter do?",
        options: [
          "Say goodbye",
          "Tell a joke",
          "Explain why you are writing",
          "List your hobbies"
        ],
        answer: 2,
        why: "State the purpose first."
      },
      {
        q: "Which detail is LEAST needed in a short note?",
        options: [
          "Where you are",
          "When you will be back",
          "Who it is from",
          "Your favourite colour"
        ],
        answer: 3,
        why: "A note gives only what the reader needs."
      }
    ],
    written: {
      prompt: "Write a formal letter to the manager of your local library asking if the library could open on Saturday afternoons. Give two reasons.",
      outline: "Formal layout (addresses, date, Dear Sir/Madam), purpose in paragraph 1, two clear reasons, polite request, Yours faithfully and name; no contractions."
    },
    cards: [
      [
        "'Dear Mrs Patel' ends with…",
        "Yours sincerely."
      ],
      [
        "Contractions in formal letters?",
        "Avoid them: write I am, not I'm."
      ],
      [
        "Four things a short note gives?",
        "Who, what, when, where."
      ]
    ]
  },
  {
    id: "poems-g6",
    grade: 6,
    title: "Enjoying poems",
    summary: "Reading poems aloud, spotting rhyme, rhythm and imagery, and saying how a poem makes you feel.",
    sections: [
      {
        title: "How poems work",
        body: "Poems are written in **lines** grouped into **stanzas** (verses).\n\n- **Rhyme:** words that end with the same sound (*sea / free*).\n- **Rhythm:** the beat you hear when you read aloud.\n- **Repetition:** repeating a word or line for effect.\n- **Alliteration:** words close together starting with the same sound: *silver sand slipping*.\n- **Onomatopoeia:** words that sound like their meaning: *splash, crackle, buzz*.\n\nAlways **read a poem aloud** at least twice before answering questions about it."
      },
      {
        title: "Talking about a poem",
        body: "Use the **What – How – Why** method:\n\n1. **What** is the poem about? (the subject and the mood)\n2. **How** does the poet show it? (a word, image or sound you can quote)\n3. **Why** does it work? (the effect on the reader)\n\n*The poem is about a cyclone. The poet uses onomatopoeia, “the wind went whoosh and roar”, which makes the storm sound loud and frightening.*\n\nThe **mood** is the feeling: calm, joyful, sad, tense, mysterious."
      }
    ],
    facts: [
      {
        name: "Stanza",
        note: "A group of lines in a poem, like a paragraph."
      },
      {
        name: "Alliteration",
        note: "Nearby words that start with the same sound."
      },
      {
        name: "Onomatopoeia",
        note: "A word that sounds like what it means: splash, buzz."
      }
    ],
    quiz: [
      {
        q: "Which is an example of alliteration?",
        options: [
          "Busy bees buzzed by.",
          "The sun set.",
          "It went bang.",
          "The sky was blue."
        ],
        answer: 0,
        why: "Busy, bees, buzzed and by all begin with b."
      },
      {
        q: "Which word is onomatopoeia?",
        options: [
          "happy",
          "sizzle",
          "mountain",
          "slowly"
        ],
        answer: 1,
        why: "Sizzle sounds like the noise it describes."
      },
      {
        q: "What is a group of lines in a poem called?",
        options: [
          "A chapter",
          "A paragraph",
          "A stanza",
          "A rhyme"
        ],
        answer: 2,
        why: "Poems are organised into stanzas."
      },
      {
        q: "The 'mood' of a poem is…",
        options: [
          "its title",
          "the number of lines",
          "the poet's name",
          "the feeling it creates"
        ],
        answer: 3,
        why: "Mood is the feeling or atmosphere."
      }
    ],
    written: {
      prompt: "Write a poem of two or three stanzas about the sea or the rain. Use at least one example each of rhyme, alliteration and onomatopoeia. Then write two sentences explaining the mood you wanted.",
      outline: "Poem in stanzas on the topic; at least one rhyme, one alliteration, one onomatopoeia; two sentences naming and explaining the mood."
    },
    cards: [
      [
        "What – How – Why stands for…",
        "What it's about, how the poet shows it, why it works."
      ],
      [
        "Example of onomatopoeia?",
        "Splash, crash, hiss, buzz."
      ],
      [
        "Mood words?",
        "Calm, joyful, sad, tense, mysterious."
      ]
    ]
  },
  {
    id: "spelling-rules",
    grade: 6,
    title: "Spelling rules and common mistakes",
    summary: "Useful spelling patterns, plurals and the homophones that catch everyone out.",
    sections: [
      {
        title: "Patterns and plurals",
        body: "**i before e except after c** (when the sound is *ee*): believe, field, receive, ceiling. Watch out for exceptions: *seize, weird*.\n\n**Plurals:**\n- most words add **-s**: books\n- words ending s, x, ch, sh add **-es**: boxes, churches\n- consonant + y → **-ies**: baby → babies; but vowel + y adds -s: day → days\n- many -f/-fe words → **-ves**: leaf → leaves, knife → knives\n- irregular: child → children, mouse → mice, tooth → teeth\n\n**Doubling:** short vowel + one consonant doubles before -ing/-ed: run → running, stop → stopped."
      },
      {
        title: "Homophones",
        body: "Homophones sound the same but are spelled differently.\n\n- **there** (place) / **their** (belongs to them) / **they're** (they are)\n- **your** (belongs to you) / **you're** (you are)\n- **its** (belongs to it) / **it's** (it is)\n- **to** / **too** (also, or more than enough) / **two** (2)\n- **where** (place) / **wear** (clothes) / **were** (past of are)\n\nTest: if you can say *it is* or *they are* instead, use the apostrophe form."
      }
    ],
    facts: [
      {
        name: "Consonant + y plural",
        note: "Change y to i and add -es: city → cities."
      },
      {
        name: "Its / it's",
        note: "Its = belonging to it; it's = it is."
      },
      {
        name: "There / their / they're",
        note: "Place / belonging to them / they are."
      }
    ],
    quiz: [
      {
        q: "What is the plural of 'lady'?",
        options: [
          "ladies",
          "ladys",
          "ladyes",
          "ladis"
        ],
        answer: 0,
        why: "Consonant + y → ies."
      },
      {
        q: "Choose: '___ going to the beach.'",
        options: [
          "Their",
          "They're",
          "There",
          "Thier"
        ],
        answer: 1,
        why: "They're = they are."
      },
      {
        q: "Which is spelled correctly?",
        options: [
          "recieve",
          "receeve",
          "receive",
          "receve"
        ],
        answer: 2,
        why: "After c, e comes before i."
      },
      {
        q: "Choose: 'The cat licked ___ paw.'",
        options: [
          "it's",
          "its'",
          "it is",
          "its"
        ],
        answer: 3,
        why: "Its = belonging to it."
      }
    ],
    written: {
      prompt: "Write six sentences, each using one of these correctly: there, their, they're, your, you're, its.",
      outline: "Six sentences, each homophone used with the right meaning; sentences make sense and are punctuated."
    },
    cards: [
      [
        "Plural of 'knife'?",
        "Knives."
      ],
      [
        "you're = ?",
        "You are."
      ],
      [
        "Spell the -ing form of 'swim'",
        "Swimming."
      ]
    ]
  },
  {
    id: "psac-revision-english",
    grade: 6,
    title: "PSAC revision: reading and writing",
    summary: "How to answer comprehension questions well and plan a strong piece of writing in exam time.",
    sections: [
      {
        title: "Comprehension in the exam",
        body: "1. **Read the questions first**, then the passage, so you know what to look for.\n2. **Read the passage twice**: once for the gist, once carefully.\n3. Look at the **marks**: a 2-mark question usually needs two points.\n4. **Find the evidence** in the text and use your own words unless asked to quote.\n5. Answer in **full sentences**.\n\n**Question types:** finding facts (*Where did…?*), word meaning (*What does “anxious” mean?*), inference (*How do we know she was nervous?*), and opinion (*Would you like…? Why?*)."
      },
      {
        title: "Writing in exam time",
        body: "Spend about **5 minutes planning**:\n\n- Read the task: is it a story, description, letter or report? Who is the audience?\n- Jot down a beginning, middle and end (or your paragraph topics).\n- Pick two or three interesting words and one simile to use.\n\nWhile writing, use **paragraphs**, vary your sentences, and keep to one tense.\n\nSave **5 minutes to check**: capital letters, full stops, spelling of common words, and that every sentence makes sense."
      }
    ],
    facts: [
      {
        name: "Marks guide answers",
        note: "A 2-mark question usually needs two points."
      },
      {
        name: "Inference",
        note: "Working out what is meant but not stated, using clues in the text."
      },
      {
        name: "Plan, write, check",
        note: "About 5 minutes planning and 5 minutes checking."
      }
    ],
    quiz: [
      {
        q: "What should you do before reading the passage?",
        options: [
          "Read the questions",
          "Write the answers",
          "Count the words",
          "Check spelling"
        ],
        answer: 0,
        why: "Then you know what to look for."
      },
      {
        q: "'How do we know Tom was scared?' is a… question",
        options: [
          "fact-finding",
          "inference",
          "spelling",
          "opinion"
        ],
        answer: 1,
        why: "You must work it out from clues such as his actions."
      },
      {
        q: "A question is worth 3 marks. How many points should you make?",
        options: [
          "1",
          "2",
          "3",
          "6"
        ],
        answer: 2,
        why: "Usually one point per mark."
      },
      {
        q: "What is the best use of the last 5 minutes?",
        options: [
          "Start a new story",
          "Draw a picture",
          "Rewrite the title",
          "Check punctuation and spelling"
        ],
        answer: 3,
        why: "Checking catches easy mistakes."
      }
    ],
    written: {
      prompt: "In 30 minutes, write a story called 'The Lost Key'. Spend 5 minutes on a plan first (write it down), then write about 150–200 words, then check your work.",
      outline: "A written plan; story with a clear beginning, problem and ending; paragraphs; varied sentences and at least one simile; mostly accurate spelling and punctuation."
    },
    cards: [
      [
        "Read the questions or the passage first?",
        "The questions."
      ],
      [
        "What is inference?",
        "Working out what is meant from clues."
      ],
      [
        "Three steps for exam writing?",
        "Plan, write, check."
      ]
    ]
  }
];
