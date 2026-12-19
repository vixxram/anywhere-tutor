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
        body: "- **Noun**: a person, place, thing or idea: *girl, Curepipe, table, happiness*. **Proper nouns** start with a capital letter: *Mauritius, Monday*.\n- **Verb**: an action or state: *run, think, is*.\n- **Adjective**: describes a noun: *a* ***tall*** *tree*.\n- **Adverb**: describes a verb, often ending in *-ly*: *she sang* ***softly***.\n- **Pronoun**: takes the place of a noun: *he, she, it, they, we*.\n- **Preposition**: shows position or time: *on, under, before, between*.\n- **Conjunction**: joins words or clauses: *and, but, because, although*.\n\n- **Determiner**: comes before a noun to point it out: *a, an, the, this, those, some, my*. Use **an** before a vowel sound: *an orange, an hour*.\n- **Interjection**: a short word that shows feeling: *Oh! Wow! Ouch!*"
      },
      {
        title: "Finding them in a sentence",
        body: "*The* ***excited*** *(adjective)* ***children*** *(noun)* ***ran*** *(verb)* ***quickly*** *(adverb)* ***to*** *(preposition) the* ***beach*** *(noun)* ***because*** *(conjunction)* ***they*** *(pronoun) wanted to swim.*\n\nTip: ask what job the word is doing. *Run* is a verb in *I run*, but a noun in *a long run*."
      },
      {
        title: "More about nouns and adjectives",
        body: "**Kinds of noun:**\n\n| Kind | What it names | Examples |\n|---|---|---|\n| Common | any person, place or thing | *boy, village, boat* |\n| Proper | a particular one (capital letter) | *Leena, Mahébourg, July* |\n| Collective | a group | *a* ***flock*** *of birds, a* ***team*** *of players, a* ***bunch*** *of bananas* |\n| Abstract | an idea or feeling you cannot touch | *courage, joy, friendship, fear* |\n\n**Comparing with adjectives:**\n\n| Adjective | Comparative (two things) | Superlative (three or more) |\n|---|---|---|\n| tall | taller | tallest |\n| sweet | sweeter | sweetest |\n| beautiful | more beautiful | most beautiful |\n| good | better | best |\n| bad | worse | worst |\n\nShort adjectives add **-er/-est**; long ones use **more/most**. Never use both: *more sweeter* is wrong.\n\n**Adverbs** answer *how?* (*slowly*), *when?* (*yesterday, soon*), *where?* (*outside, here*) and *how often?* (*always, never*). Not all adverbs end in *-ly*."
      },
      {
        title: "Pronouns and prepositions in more detail",
        body: "**Pronouns change with their job:**\n\n| Doing the action (subject) | Receiving it (object) | Owning (possessive) |\n|---|---|---|\n| I | me | mine |\n| you | you | yours |\n| he / she / it | him / her / it | his / hers / its |\n| we | us | ours |\n| they | them | theirs |\n\n*She helped* ***me***, *and I helped* ***her***. A quick test for pairs: take away the other person. *Mia and* ***me*** *went* → *me went* sounds wrong, so it is *Mia and* ***I*** *went*.\n\n**Prepositions of time and place:**\n- **at** a time or a point: *at 6 o'clock, at the bus stop*\n- **on** a day or a surface: *on Monday, on the table*\n- **in** a month, year or inside something: *in July, in 2025, in the box*\n- others: *under, behind, between, opposite, during, until*"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Labelling a sentence.**\n\n*Yesterday (adverb – when) my (determiner) little (adjective) brother (noun) found (verb) a (determiner) crab (noun) under (preposition) a (determiner) rock (noun).*\n\n**Example 2: The same word, different jobs.**\n- *We* ***fish*** *on Sundays.* → verb (an action)\n- *The* ***fish*** *was fresh.* → noun (a thing)\n- *She is a* ***fast*** *runner.* → adjective (describes the noun *runner*)\n- *She runs* ***fast***. → adverb (tells us how she runs)\n\n**Example 3: Model answer to the written task.**\n\n> *My favourite place is the beach at Flic en Flac. The warm waves splash gently over my feet.*\n>\n> Noun: *beach*. Verb: *splash*. Adjective: *warm*. Adverb: *gently*.\n\nWhy it is good: two full sentences with capital letters and full stops, and each word is labelled correctly because the pupil checked the job it does."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting capital letters on proper nouns:** *rose-hill* should be *Rose-Hill*, *monday* should be *Monday*.\n- **Writing \"a\" before a vowel sound:** *a apple* → **an apple**; *a hour* → **an hour**.\n- **Double comparatives:** *more bigger*, *most tallest* → **bigger**, **tallest**.\n- **Using an adjective where an adverb is needed:** *She sang beautiful* → *She sang* ***beautifully***.\n- **Thinking every -ly word is an adverb:** *friendly* and *lovely* are adjectives (*a friendly dog*).\n- **Labelling by the word, not its job:** always ask what the word is doing in *this* sentence."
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
      },
      {
        name: "Abstract noun",
        note: "Names an idea or feeling you cannot touch: courage, joy, fear."
      },
      {
        name: "Collective noun",
        note: "Names a group: a flock of birds, a team of players."
      },
      {
        name: "Comparatives and superlatives",
        note: "Tall, taller, tallest; beautiful, more beautiful, most beautiful; good, better, best."
      },
      {
        name: "Determiner",
        note: "Comes before a noun: a, an, the, this, some, my. Use an before a vowel sound."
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
      },
      {
        q: "Which word is an abstract noun?",
        options: [
          "courage",
          "table",
          "teacher",
          "Curepipe"
        ],
        answer: 0,
        why: "Courage is an idea you cannot touch."
      },
      {
        q: "Which word is a collective noun?",
        options: [
          "sheep",
          "flock",
          "field",
          "quickly"
        ],
        answer: 1,
        why: "A flock is a group of birds or sheep."
      },
      {
        q: "Choose the correct word: 'This mango is ___ than that one.'",
        options: [
          "sweetest",
          "more sweeter",
          "sweeter",
          "sweet"
        ],
        answer: 2,
        why: "We compare two mangoes, so we use the comparative 'sweeter'."
      },
      {
        q: "In 'I ate an orange', which word is a determiner?",
        options: [
          "ate",
          "orange",
          "I",
          "an"
        ],
        answer: 3,
        why: "'An' comes before the noun 'orange'."
      },
      {
        q: "In 'She sings beautifully', what does 'beautifully' tell us?",
        options: [
          "How she sings",
          "Who sings",
          "Where she sings",
          "What she sings"
        ],
        answer: 0,
        why: "It is an adverb telling us how the action is done."
      },
      {
        q: "What part of speech is 'happiness'?",
        options: [
          "adjective",
          "noun",
          "verb",
          "adverb"
        ],
        answer: 1,
        why: "It names a feeling, so it is an abstract noun."
      }
    ],
    written: {
      prompt: "Write two sentences about your favourite place in Mauritius. Then underline (or list) one noun, one verb, one adjective and one adverb you used.",
      outline: "Two correct sentences with capital letters and full stops. One correctly identified example each of noun, verb, adjective and adverb."
    },
    practice: [
      {
        prompt: "Sort these words into four groups: nouns, verbs, adjectives and adverbs. lagoon, swim, bright, slowly, island, shout, gentle, carefully.",
        outline: "Nouns: lagoon, island. Verbs: swim, shout. Adjectives: bright, gentle. Adverbs: slowly, carefully. ½ mark each word."
      },
      {
        prompt: "Write five sentences about a busy market day. Use at least one noun, verb, adjective, adverb, pronoun, preposition and conjunction, and label one example of each.",
        outline: "Five correct sentences on the topic with capital letters and full stops; seven word classes each correctly labelled once (1 mark each); at least one comparative or superlative used correctly earns a bonus mark."
      }
    ],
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
      ],
      [
        "What is an abstract noun?",
        "A noun for an idea or feeling: joy, courage."
      ],
      [
        "Comparative and superlative of 'good'",
        "Better, best."
      ],
      [
        "'a' or 'an' before 'hour'?",
        "An (it starts with a vowel sound)."
      ],
      [
        "Collective noun for players",
        "A team."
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
        body: "A **sentence** has a **subject** (who or what) and a **verb** (the action or state), and makes complete sense.\n\n- **Simple sentence:** one main clause. *The cyclone passed in the night.*\n- **Compound sentence:** two main clauses joined by **and, but, or, so**. *The wind howled, **but** our house stayed safe.*\n\nEach clause in a compound sentence could stand alone as a sentence.\n\nA **fragment** is not a sentence: *Because the road was flooded.* It needs another clause.\n\n**Finding the subject and verb:** ask *who or what is doing something?* (subject) and *what are they doing?* (verb). In *The old fisherman mended his net*, the subject is *the old fisherman* and the verb is *mended*. A sentence can have more than one subject: *Ravi and Mia* ***laughed***."
      },
      {
        title: "Complex sentences",
        body: "A **complex sentence** has a main clause and a **subordinate clause** that cannot stand alone. Subordinate clauses often start with **because, when, although, if, after, while, since, until**.\n\n- *We stayed indoors **because the warning was class 3**.*\n- ***Although it was raining**, the match went on.*\n\nWhen the subordinate clause comes first, put a **comma** after it.\n\n**Why it matters:** mixing short and long sentences makes your writing more interesting. A short sentence after long ones adds punch. *Then the lights went out.*"
      },
      {
        title: "Four kinds of sentence",
        body: "Sentences also have different **purposes**:\n\n| Kind | What it does | Ends with | Example |\n|---|---|---|---|\n| Statement | gives information | . | *The bus is late.* |\n| Question | asks something | ? | *Is the bus late?* |\n| Command | tells someone to do something | . or ! | *Wait here.* |\n| Exclamation | shows strong feeling | ! | *What a long wait!* |\n\nIn a **command** the subject (*you*) is hidden: *(You) Close the door.*\n\n**Run-on sentences:** two sentences pushed together with no joining word are wrong.\n- ✗ *It was hot we went swimming.*\n- ✗ *It was hot, we went swimming.* (a comma alone cannot join two sentences)\n- ✓ *It was hot. We went swimming.*\n- ✓ *It was hot, so we went swimming.*\n- ✓ *Because it was hot, we went swimming.*"
      },
      {
        title: "Going further: varied sentence openings",
        body: "Good writers do not start every sentence with *I* or *The*. Try these openings:\n\n- an **adverb**: ***Slowly**, the boat drifted towards the reef.*\n- a **preposition phrase**: ***Under the old banyan tree**, the children sat in the shade.*\n- a **time phrase**: ***Early the next morning**, we set off.*\n- a **subordinate clause**: ***As soon as the rain stopped**, the frogs began to sing.*\n- an **-ing word**: ***Laughing loudly**, Priya ran into the waves.*\n\nMost of these openings are followed by a **comma**. Read your work aloud: if three sentences in a row start the same way, change one."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Three ways to join two ideas.** *The rain stopped. We went to the beach.*\n- Compound: *The rain stopped, **so** we went to the beach.*\n- Complex (subordinate clause last): *We went to the beach **when** the rain stopped.*\n- Complex (subordinate clause first): ***When** the rain stopped, we went to the beach.* (comma after the clause)\n\n**Example 2: Fixing a fragment.** *After the match.* has no verb and no subject. Add a main clause: *After the match, the team celebrated.*\n\n**Example 3: Improving choppy writing.**\n\n> *Before:* We went to the market. It was busy. I bought some lychees. They were sweet.\n>\n> *After:* We went to the market, which was very busy. **Although** the queue was long, I bought some lychees. They were sweet!\n\nWhy it is better: the ideas are joined, the sentences have different lengths, and the last short sentence adds punch."
      },
      {
        title: "Common mistakes",
        body: "- **Comma splices:** a comma alone between two main clauses. Use a full stop or a joining word.\n- **Fragments:** *Because I was late.* is only half a sentence. Finish it.\n- **Starting every sentence the same way:** *Then… Then… Then…* Try *After lunch,…*, *Suddenly,…*, *Although…*\n- **Too many \"and\"s:** *We went and we ate and we played and…* Break it into two or three sentences.\n- **Forgetting the comma** when the subordinate clause comes first.\n- **Wrong end mark:** a question must end with **?** even when it is short: *Ready?*"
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
      },
      {
        name: "Four kinds of sentence",
        note: "Statement, question, command and exclamation."
      },
      {
        name: "Run-on sentence",
        note: "Two sentences joined with no word or with only a comma; fix with a full stop or a conjunction."
      },
      {
        name: "Subordinating conjunctions",
        note: "because, when, although, if, after, before, while, since, until."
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
      },
      {
        q: "What kind of sentence is 'Close the window, please.'?",
        options: [
          "question",
          "statement",
          "command",
          "exclamation"
        ],
        answer: 2,
        why: "It tells someone to do something."
      },
      {
        q: "Which is a run-on sentence?",
        options: [
          "It was hot, so we went swimming.",
          "It was hot. We went swimming.",
          "Because it was hot, we went swimming.",
          "It was hot we went swimming."
        ],
        answer: 3,
        why: "Two main clauses are pushed together with nothing to join them."
      },
      {
        q: "Which correctly joins 'We waited. The bus came.' with a subordinating conjunction?",
        options: [
          "We waited until the bus came.",
          "We waited and the bus came.",
          "We waited, the bus came.",
          "We waited the bus came."
        ],
        answer: 0,
        why: "'Until' starts a subordinate clause and joins the ideas correctly."
      },
      {
        q: "Which sentence is complex?",
        options: [
          "Ravi was tired.",
          "Although he was tired, Ravi finished his homework.",
          "Ravi was tired but he finished.",
          "Ravi finished his homework."
        ],
        answer: 1,
        why: "It has a subordinate clause starting with 'although'."
      },
      {
        q: "What is the subject of 'The old fisherman mended his net'?",
        options: [
          "mended",
          "his net",
          "The old fisherman",
          "old"
        ],
        answer: 2,
        why: "The subject is who does the action."
      },
      {
        q: "Which sentence is an exclamation?",
        options: [
          "Where is the sunset?",
          "The sun sets at six.",
          "Watch the sunset.",
          "What a beautiful sunset!"
        ],
        answer: 3,
        why: "It shows strong feeling and ends with an exclamation mark."
      }
    ],
    written: {
      prompt: "Write a short paragraph (5–6 sentences) about a rainy day. Use at least one simple, one compound and one complex sentence, and underline each type.",
      outline: "Paragraph on topic; one simple sentence; one compound with and/but/or/so; one complex with a subordinating conjunction and correct comma if it comes first; sentences correctly punctuated."
    },
    practice: [
      {
        prompt: "Join each pair of sentences using the word in brackets. (a) I was hungry. I ate a samoussa. (so) (b) We stayed inside. It was raining. (because) (c) The bell rang. Everyone ran out. (when — put it at the start)",
        outline: "(a) I was hungry, so I ate a samoussa. (b) We stayed inside because it was raining. (c) When the bell rang, everyone ran out. 1 mark each; (c) needs the comma."
      },
      {
        prompt: "Rewrite this paragraph to make it flow better. Use at least one compound and one complex sentence, and keep one short sentence for effect: 'The cyclone came. The wind was strong. Trees fell down. We stayed inside. We were scared. The power went off. It was dark.'",
        outline: "Ideas joined correctly (e.g. 'When the cyclone came, the wind was so strong that trees fell down.'); one compound sentence with and/but/so; one complex sentence with a subordinating conjunction and correct comma; one short sentence kept for effect ('It was dark.'); no comma splices; meaning kept."
      }
    ],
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
      ],
      [
        "Four kinds of sentence",
        "Statement, question, command, exclamation."
      ],
      [
        "What is a comma splice?",
        "Two sentences joined only by a comma (wrong)."
      ],
      [
        "Fix: 'It rained we stayed in.'",
        "It rained, so we stayed in. (or two sentences)"
      ],
      [
        "Hidden subject in a command?",
        "You."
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
        body: "Every sentence starts with a **capital letter** and ends with a **full stop (.)**, **question mark (?)** or **exclamation mark (!)**.\n\n**Commas (,)** separate items in a list: *We bought mangoes, lychees and pineapples.* They also follow an opening phrase: *After lunch, we went to the beach.*\n\n**More jobs for commas:**\n- after a name when you speak to someone: *Mia, can you help me?*\n- after *yes* and *no* at the start: *Yes, I can.*\n- around extra information: *Our teacher, Mrs Bhujun, is kind.*\n\n**Capital letters** are also needed for names of people, places, days, months, languages and the word **I**: *On Friday I speak Kreol, English and French.*"
      },
      {
        title: "Apostrophes and speech marks",
        body: "**Apostrophes (')** do two jobs:\n- show a letter is missing: *do not → don't, it is → it's*\n- show ownership: *the girl's bag* (one girl), *the girls' bags* (more than one girl)\n\nNote: *its* (belonging to it) has **no** apostrophe: *The cat licked its paw.*\n\n**Speech marks (\" \")** go around the words someone says: *\"Can we go now?\" asked Ravi.* The punctuation of the speech goes **inside** the speech marks, and each new speaker starts a new line.\n\n**Which side of the s?** First write the owner, then add the apostrophe:\n- one dog → *dog* + **'s** → *the dog's bone*\n- two dogs → *dogs* + **'** → *the dogs' bones*\n- plurals that do not end in s → add **'s**: *the women's team, the people's choice*\n\n**Reported speech** does not use speech marks: *Ravi asked if we could go.*"
      },
      {
        title: "Setting out conversation",
        body: "Rules for **direct speech**:\n\n1. Put **speech marks** around the exact words spoken.\n2. Start the spoken words with a **capital letter**.\n3. Put a **comma, question mark or exclamation mark** before the closing speech marks.\n4. Start a **new line** each time a new person speaks.\n\n**Speech first:** *\"I'm hungry,\" said Kavi.* (a comma, not a full stop, because the sentence carries on)\n\n**Speech second:** *Kavi said, \"I'm hungry.\"* (a comma after *said*, and the full stop inside)\n\n**Plurals never need apostrophes:** *I bought two mangoes* (not *mango's*). An apostrophe means **missing letters** or **belonging**.\n\n**Common contractions:** I'm (I am), you're (you are), we've (we have), can't (cannot), won't (will not), didn't (did not), let's (let us)."
      },
      {
        title: "Going further: brackets, dashes and hyphens",
        body: "- **Brackets ( )** hold extra information that the sentence could do without: *The dodo (a bird that could not fly) lived only on Mauritius.*\n- A **dash ( – )** adds a pause before a surprise or an extra comment: *We opened the box – it was empty!*\n- A **hyphen (-)** joins words to make one idea: *a well-known singer, a sugar-cane field, twenty-one.*\n- A **colon (:)** can introduce a list: *Bring three things: a pencil, a ruler and an eraser.*\n\nIf you take out the words in brackets, the sentence should still make sense."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Punctuating speech.**\n\n*Before:* where is my hat asked leena its on the chair said her mother\n\n*After:*\n> \"Where is my hat?\" asked Leena.\n>\n> \"It's on the chair,\" said her mother.\n\nWhat changed: capital letters for *Where*, *Leena* and *It's*; the question mark inside the speech marks; an apostrophe in *It's* (it is); a comma before the closing speech marks; a new line for the new speaker.\n\n**Example 2: Owners.**\n- *the cat's bowl* → one cat\n- *the cats' bowls* → several cats\n- *the children's games* → *children* is already plural, so add **'s**\n\n**Example 3: A model answer for the written task.**\n\n> \"Shall we have a picnic at Pereybère on Sunday?\" asked Riya.\n>\n> \"Yes, that's a great idea!\" said Tom.\n>\n> \"I'll bring sandwiches, fruit and juice,\" Riya replied.\n>\n> \"Don't forget the mat,\" laughed Tom."
      },
      {
        title: "Common mistakes",
        body: "- **Apostrophes in plurals:** *banana's for sale* ✗ → *bananas for sale* ✓.\n- **it's / its:** if you cannot say *it is*, write **its**.\n- **Punctuation outside the speech marks:** *\"Stop\"!* ✗ → *\"Stop!\"* ✓.\n- **Forgetting the new line** for a new speaker, so the reader cannot tell who is talking.\n- **Comma splices:** a comma cannot join two whole sentences.\n- **Missing capitals** for *I*, names, days and months."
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
      },
      {
        name: "Plurals",
        note: "Plurals do not take an apostrophe: two mangoes, not mango's."
      },
      {
        name: "Plural owners",
        note: "girls' (more than one girl); children's (irregular plural + 's)."
      },
      {
        name: "Comma in direct address",
        note: "Put a comma after a name when you speak to someone: Mia, come here."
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
      },
      {
        q: "Which sentence is missing an apostrophe?",
        options: [
          "The boys bike was red.",
          "The boys rode their bikes.",
          "Three apples fell.",
          "The dogs barked loudly."
        ],
        answer: 0,
        why: "The bike belongs to the boy, so it should be 'the boy's bike'."
      },
      {
        q: "What is the short form of 'they are'?",
        options: [
          "their",
          "they're",
          "there",
          "theyr'e"
        ],
        answer: 1,
        why: "The apostrophe replaces the missing 'a'."
      },
      {
        q: "Which sentence uses commas correctly in a list?",
        options: [
          "I packed, a towel a hat, sunscreen and water.",
          "I packed a towel a hat sunscreen, and, water.",
          "I packed a towel, a hat, sunscreen and water.",
          "I, packed a towel, a hat sunscreen and water."
        ],
        answer: 2,
        why: "Commas separate the items; 'and' joins the last two."
      },
      {
        q: "Where does the comma go in 'Mia can you help me?'",
        options: [
          "After 'can'",
          "After 'help'",
          "No comma is needed",
          "After 'Mia'"
        ],
        answer: 3,
        why: "Put a comma after the name of the person you are speaking to."
      },
      {
        q: "Which is correct for toys that belong to one child?",
        options: [
          "the child's toys",
          "the childs' toys",
          "the childs toys",
          "the children's toy's"
        ],
        answer: 0,
        why: "One owner: child + 's."
      },
      {
        q: "What is wrong with 'I like apple's and banana's.'?",
        options: [
          "It needs speech marks",
          "Plurals do not need apostrophes",
          "It needs a question mark",
          "The capital letter is missing"
        ],
        answer: 1,
        why: "Apples and bananas are plurals, not owners."
      }
    ],
    written: {
      prompt: "Write a short conversation (four lines) between two friends planning a picnic. Use speech marks, commas, a question mark and at least one apostrophe correctly.",
      outline: "Speech marks around spoken words with punctuation inside; new line for each speaker; at least one correct question mark, comma and apostrophe; capital letters at sentence starts."
    },
    practice: [
      {
        prompt: "Punctuate correctly and set out as a conversation: where is my hat asked leena its on the chair said her mother",
        outline: "\"Where is my hat?\" asked Leena. / (new line) \"It's on the chair,\" said her mother. Marks: capitals (Where, Leena, It's), question mark inside, apostrophe in It's, comma before closing speech marks, new line."
      },
      {
        prompt: "Rewrite this paragraph with all the correct punctuation: on saturday my cousins and i went to the beach we took sandwiches crisps water and a ball my cousins dog came too its name is spot can we swim now asked my little sister",
        outline: "On Saturday my cousins and I went to the beach. We took sandwiches, crisps, water and a ball. My cousin's dog came too (or cousins' if more than one owner). Its name is Spot. / \"Can we swim now?\" asked my little sister. Marks: capitals (On, Saturday, I, We, My, Its, Spot, Can), full stops, list commas, apostrophe in cousin's, no apostrophe in Its, speech punctuated with ? inside."
      }
    ],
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
      ],
      [
        "Do plurals take apostrophes?",
        "No: mangoes, not mango's."
      ],
      [
        "Ownership for 'children'",
        "children's."
      ],
      [
        "\"Stop\"! or \"Stop!\"?",
        "\"Stop!\" – the mark goes inside."
      ],
      [
        "won't = ?",
        "Will not."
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
      },
      {
        title: "Giving evidence and using your own words",
        body: "For thinking questions, a strong answer has three parts: **Point – Evidence – Explain**.\n\n- **Point:** answer the question. *Kiran felt tired and grumpy at first.*\n- **Evidence:** give a short quotation from the text. *He \"yawned\" and \"grumbled\".*\n- **Explain:** say how the evidence shows your point. *Yawning shows tiredness, and grumbling shows he did not want to be there.*\n\n**Own words:** when a question says *in your own words*, change the words of the text but keep the meaning. *\"The sky was still grey\"* → *it was not yet light.*\n\n**Fact and opinion:**\n- A **fact** can be checked and proved: *The dodo could not fly.*\n- An **opinion** is what someone thinks or feels: *The dodo was the funniest bird ever.*\n\n**Main idea:** what a paragraph is *mostly* about. Often (not always) the first sentence tells you."
      },
      {
        title: "Before, during and after reading",
        body: "- **Before:** look at the title and any pictures. Ask, *what do I think this will be about?*\n- **During:** stop after each paragraph and sum it up in a few words in the margin. Circle words you do not know and use the sentences around them to guess their meaning.\n- **After:** ask yourself who, what, where, when, why and how. Could you retell the passage to a friend in three sentences?\n\nReading a little every day (stories, newspapers, information books) is the best way to get better at comprehension."
      },
      {
        title: "Worked examples",
        body: "> *Kiran yawned as he followed Grandpa down to the beach at Trou d'Eau Douce. The sky was still grey, and the sand felt cold under his bare feet. Grandpa pushed the little wooden pirogue into the water without a word. \"Why so early?\" Kiran grumbled. Grandpa only smiled and pointed east. Slowly, a thin line of gold appeared above the sea, and the whole lagoon began to glow. Kiran forgot he was tired. By the time the sun was up, Grandpa had caught three fish and Kiran had caught none, but he did not mind at all.*\n\n**1. (Finding) What time of day does the story begin?** *It begins very early in the morning, before sunrise, because the sky was still grey.*\n\n**2. (Word) What does \"glow\" mean here?** *It means to shine with a soft, warm light.*\n\n**3. (Inference, 2 marks) Why do you think Grandpa took Kiran out so early?** *I think Grandpa wanted Kiran to see the sunrise over the lagoon (point). He \"pointed east\", where the sun rises, and only smiled instead of explaining (evidence), as if he wanted it to be a surprise (explain).*\n\n**4. (Inference) Why did Kiran \"not mind at all\" that he caught no fish?** *Because watching the beautiful sunrise with his grandfather mattered more to him than catching fish.*\n\nNotice: every answer is a full sentence, and the 2-mark answer makes two points."
      },
      {
        title: "Common mistakes",
        body: "- **Copying a whole chunk of the text** instead of picking the exact words that answer the question.\n- **Answering from your own ideas** instead of the passage. Everything must be backed by the text.\n- **One-word answers** to questions worth 2 or 3 marks.\n- **Ignoring \"in your own words\".** Copying will lose the marks.\n- **Giving the dictionary meaning** of a word instead of its meaning *in this passage*.\n- **Not reading the whole question:** *How* and *why* need an explanation, not just a fact."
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
      },
      {
        name: "Point – Evidence – Explain",
        note: "Answer, quote a short piece of the text, then explain how it shows your answer."
      },
      {
        name: "Fact and opinion",
        note: "A fact can be proved; an opinion is what someone thinks or feels."
      },
      {
        name: "Main idea",
        note: "What a paragraph is mostly about."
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
      },
      {
        q: "In the Kiran passage, which word shows that Kiran was tired at first?",
        options: [
          "pointed",
          "glow",
          "yawned",
          "smiled"
        ],
        answer: 2,
        why: "People yawn when they are tired."
      },
      {
        q: "Why did Grandpa most likely go out so early?",
        options: [
          "Because the shop opened early",
          "To avoid the rain",
          "Because Kiran asked him to",
          "To show Kiran the sunrise"
        ],
        answer: 3,
        why: "He pointed east, where the sun rises, and smiled."
      },
      {
        q: "A fact is something that can be…",
        options: [
          "proved true",
          "only felt",
          "imagined",
          "argued about"
        ],
        answer: 0,
        why: "Facts can be checked."
      },
      {
        q: "Which of these is an opinion?",
        options: [
          "Grandpa pushed the pirogue into the water.",
          "The lagoon is the most beautiful place on earth.",
          "The pirogue was made of wood.",
          "Grandpa caught three fish."
        ],
        answer: 1,
        why: "'Most beautiful' is what someone feels; it cannot be proved."
      },
      {
        q: "The main idea of a paragraph is…",
        options: [
          "the first word",
          "the longest sentence",
          "what the whole paragraph is mostly about",
          "the title of the book"
        ],
        answer: 2,
        why: "The main idea sums up the paragraph."
      },
      {
        q: "To scan a text means to…",
        options: [
          "read every word slowly",
          "read it aloud",
          "copy it out",
          "look quickly for a particular detail"
        ],
        answer: 3,
        why: "Scanning is searching for a fact, such as a name or date."
      }
    ],
    written: {
      prompt: "Read the dodo passage again. In three or four full sentences, explain in your own words how people's arrival in Mauritius led to the end of the dodo.",
      outline: "Sailors arrived in the 1600s; they brought rats, pigs and monkeys; these ate dodo eggs; the dodo could not fly or escape; it was extinct by about 1680. Own words, full sentences, correct order of events."
    },
    practice: [
      {
        prompt: "Read the Kiran passage. (a) Where did Kiran and Grandpa go? (b) Find one word that shows the sand was not warm. (c) How many fish did Kiran catch?",
        outline: "(a) To the beach at Trou d'Eau Douce, out on the lagoon in a pirogue. (b) 'cold'. (c) None. Full sentences expected."
      },
      {
        prompt: "How do Kiran's feelings change from the beginning to the end of the passage? Use two short quotations in your answer and explain each one.",
        outline: "Beginning: tired and unwilling – 'yawned', 'grumbled'. End: happy and amazed – 'forgot he was tired', 'did not mind at all'. Explains that the sunrise caused the change. Marks: two feelings named, two quotations, explanation of each, cause of the change."
      }
    ],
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
      ],
      [
        "Point – Evidence – Explain",
        "Answer, quote, then show how the quote proves it."
      ],
      [
        "Fact or opinion: 'Mangoes are the best fruit.'",
        "Opinion."
      ],
      [
        "What does 'scan' mean?",
        "Look quickly for one particular detail."
      ],
      [
        "What does 'in your own words' mean?",
        "Change the words but keep the meaning."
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
        body: "**Synonyms** are words with similar meanings: *big, large, huge, enormous*. They help you avoid repeating the same word and choose the most exact one.\n\n*The wave was **big*** → *The wave was **enormous***.\n\n**Antonyms** are opposites: *ancient – modern*, *generous – mean*, *arrive – depart*.\n\nTip: synonyms are rarely identical. *Thin*, *slim* and *skinny* all mean not fat, but *slim* sounds positive and *skinny* can sound unkind.\n\n**Shades of meaning:** synonyms can be put on a scale from weak to strong.\n\n| Weak | | | Strong |\n|---|---|---|---|\n| warm | hot | boiling | scorching |\n| annoyed | cross | angry | furious |\n| pleased | happy | delighted | overjoyed |\n\nPick the word that fits the situation exactly. A cup of tea can be *hot*; a cyclone afternoon is not *scorching*."
      },
      {
        title: "Prefixes, suffixes and word families",
        body: "A **prefix** goes at the start and changes the meaning:\n\n- **un-**, **dis-**, **im-**, **in-** mean *not*: unhappy, disagree, impossible, incorrect\n- **re-** means *again*: rewrite\n- **pre-** means *before*: preview\n\nA **suffix** goes at the end and often changes the word class:\n\n- **-ful**, **-less**: hopeful, hopeless (adjectives)\n- **-ness**, **-ment**: kindness, enjoyment (nouns)\n- **-ly**: quickly (adverb)\n\nA **word family** shares a root: *act, actor, action, active, react*. Knowing the root helps you guess new words.\n\nMore prefixes: **mis-** (wrongly: *misspell*), **over-** (too much: *overcooked*), **sub-** (under: *submarine*), **inter-** (between: *international*)."
      },
      {
        title: "Using context and a dictionary",
        body: "**Context clues:** when you meet a new word, read the sentences around it.\n\n*The path was so* ***narrow*** *that only one person could pass at a time.* → If only one person can pass, *narrow* must mean **not wide**.\n\nClues can be:\n- a **definition** in the sentence: *a* ***pirogue****, a small wooden fishing boat*\n- an **opposite**: *Unlike his* ***timid*** *sister, Ravi was brave.* → timid means shy or easily frightened\n- an **example**: ***Citrus*** *fruits, such as lemons and oranges…*\n\n**Using a dictionary:**\n- Words are in **alphabetical order**. If the first letters match, look at the second letter, then the third: *coast, cobalt, cocoa, coral*.\n- **Guide words** at the top of each page show the first and last word on that page.\n- An entry gives the **word class** (n. noun, v. verb, adj. adjective, adv. adverb), the **meaning** and often an **example sentence**.\n- Many words have **more than one meaning**: choose the one that fits your sentence."
      },
      {
        title: "Practise at home",
        body: "- **Word of the day:** choose one new word from a book or the news, write its meaning, and use it three times in conversation.\n- **Synonym ladders:** write a word like *walk* at the bottom of a page and climb up with stronger or more exact words: *stroll, march, stride, trudge, wander*.\n- **Word-family webs:** write a root in the middle (*act*, *port*, *sign*) and add as many family words as you can around it.\n- **Read widely:** stories, information books and newspapers all meet different words. Underline words you like and keep them in a notebook to use in your writing."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Building a word family.** Root: *help*\n- *helper* (noun: a person who helps), *helpful* (adjective), *helpless* (adjective, opposite meaning), *helpfully* (adverb), *unhelpful* (prefix *un-* + suffix *-ful*).\n\n**Example 2: Choosing the best synonym.** *The old man walked up the steep hill.*\n- *strolled* sounds relaxed – wrong for a steep hill\n- *raced* sounds fast – unlikely for an old man\n- **trudged** shows slow, tired steps – the best fit.\n\n**Example 3: A model answer to the written task.**\n\n> *It was a* ***glorious*** *day. We went to a* ***quiet, sandy*** *beach and ate* ***delicious*** *food. Then we walked* ***for hours*** *and felt* ***exhausted****.*\n\nWhy it works: each *nice* has become a different, exact word, so the paragraph is no longer repetitive."
      },
      {
        title: "Common mistakes",
        body: "- **Choosing a synonym that does not fit.** Check the shade of meaning: *ancient* bread sounds silly; *stale* bread is right.\n- **Mixing up prefixes:** *unpossible* ✗ → *impossible*; *disappear* has one **s** and two **p**s (*dis + appear*).\n- **Spelling changes with suffixes:** *happy → happiness* (y becomes i); *hope → hopeful* (keep the e).\n- **Using a big word you do not understand.** A simple word used well beats a long word used wrongly.\n- **Picking the first dictionary meaning** without checking it fits the sentence.\n- **Repeating the same word** (*nice, good, said, went*). Keep a list of better words in your notebook."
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
      },
      {
        name: "Shades of meaning",
        note: "Synonyms can be weaker or stronger: annoyed, cross, angry, furious."
      },
      {
        name: "Context clues",
        note: "Use the words around a new word (definitions, opposites, examples) to work out its meaning."
      },
      {
        name: "Alphabetical order",
        note: "If first letters match, compare the second letter, then the third."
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
      },
      {
        q: "Which word shows the strongest anger?",
        options: [
          "furious",
          "annoyed",
          "cross",
          "irritated"
        ],
        answer: 0,
        why: "Furious is at the strong end of the scale."
      },
      {
        q: "What does the prefix 'mis-' mean in 'misbehave'?",
        options: [
          "again",
          "badly or wrongly",
          "before",
          "not yet"
        ],
        answer: 1,
        why: "To misbehave is to behave badly."
      },
      {
        q: "Which word comes first in a dictionary?",
        options: [
          "coral",
          "cobalt",
          "coast",
          "cocoa"
        ],
        answer: 2,
        why: "Compare the third letters: coa, cob, coc, cor."
      },
      {
        q: "'The path was so narrow that only one person could pass.' What does 'narrow' mean?",
        options: [
          "very long",
          "muddy",
          "dangerous",
          "not wide"
        ],
        answer: 3,
        why: "If only one person can pass, the path is not wide."
      },
      {
        q: "Which word belongs to the same word family as 'sign'?",
        options: [
          "signature",
          "sing",
          "sigh",
          "single"
        ],
        answer: 0,
        why: "A signature is your name signed: it shares the root 'sign'."
      },
      {
        q: "What is the antonym of 'ancient'?",
        options: [
          "old",
          "modern",
          "broken",
          "huge"
        ],
        answer: 1,
        why: "Ancient means very old; modern means new."
      }
    ],
    written: {
      prompt: "Rewrite these sentences using better words for the underlined ones: 'It was a nice day. We went to a nice beach and ate nice food. Then we walked a lot and felt tired.'",
      outline: "Replaces each 'nice' with a precise synonym (sunny/beautiful, sandy/quiet, delicious), improves 'a lot' (for hours/miles) and 'tired' (exhausted, worn out). Sentences still make sense."
    },
    practice: [
      {
        prompt: "Give one synonym and one antonym for each word: happy, brave, noisy, begin.",
        outline: "Examples: happy – joyful / sad; brave – courageous / cowardly; noisy – loud / quiet; begin – start / finish (or end). ½ mark each correct word (accept other sensible answers)."
      },
      {
        prompt: "(a) Use the root 'kind' to make four new words with prefixes or suffixes, and use each in a sentence. (b) Explain what 'timid' means in this sentence and which clue helped you: 'Unlike his timid sister, who hid behind the door, Ravi walked straight up to the visitors.'",
        outline: "(a) e.g. kindness, unkind, kindly, kindest – four correct words, each in a sentence that shows its meaning. (b) Timid means shy or easily frightened; clues: 'unlike' shows she is the opposite of Ravi, and she 'hid behind the door'."
      }
    ],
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
      ],
      [
        "Put in order, weak to strong: hot, warm, scorching, boiling",
        "warm, hot, boiling, scorching."
      ],
      [
        "What are guide words?",
        "The first and last words on a dictionary page, shown at the top."
      ],
      [
        "Meaning of the prefix 'sub-'",
        "Under (submarine)."
      ],
      [
        "happy + ness = ?",
        "Happiness (y changes to i)."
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
        body: "| Tense | Example |\n|---|---|\n| Simple present | She **walks** to school. |\n| Present continuous | She **is walking** to school. |\n| Simple past | She **walked** to school. |\n| Past continuous | She **was walking** to school. |\n| Present perfect | She **has walked** to school. |\n| Future | She **will walk** to school. |\n\n**Irregular past forms** must be learned: go → went, see → saw, take → took, write → wrote, buy → bought, eat → ate.\n\nKeep the **same tense** through a story unless the time really changes.\n\n**When to use which:**\n- **Simple present** for habits and facts: *The sun rises in the east. I walk to school every day.*\n- **Present continuous** for something happening now: *Look! It is raining.*\n- **Simple past** for finished actions at a known time: *We visited Chamarel last year.*\n- **Present perfect** for past actions that matter now, with no exact time: *I have lost my key* (so I cannot get in)."
      },
      {
        title: "Subject–verb agreement",
        body: "A singular subject takes a singular verb; a plural subject takes a plural verb.\n\n- *The dog **barks**.* / *The dogs **bark**.*\n- *My brother **is** late.* / *My brothers **are** late.*\n\n**Tricky cases:**\n- *Everyone, each, nobody* are singular: *Everyone **is** here.*\n- Ignore the words between subject and verb: *The box of mangoes **is** heavy* (the box is heavy).\n- Two subjects joined by *and* are plural: *Ravi and Mia **are** friends.*\n\n- *There* ***is*** *one mango* but *There* ***are*** *three mangoes*: look at the noun after *is/are*."
      },
      {
        title: "Irregular verbs and the past participle",
        body: "The **past participle** is the form used after *has*, *have* or *had*. For regular verbs it is the same as the simple past (*walked → has walked*). Irregular verbs must be learned:\n\n| Verb | Simple past | Past participle |\n|---|---|---|\n| go | went | (has) gone |\n| see | saw | (has) seen |\n| write | wrote | (has) written |\n| eat | ate | (has) eaten |\n| take | took | (has) taken |\n| begin | began | (has) begun |\n| swim | swam | (has) swum |\n| bring | brought | (has) brought |\n| catch | caught | (has) caught |\n| teach | taught | (has) taught |\n\n✓ *She* ***has gone*** *home.* ✗ *She has went home.*\n\n**Talking about the future:** use **will** (*I will help you*) or **am/is/are going to** (*It is going to rain*).\n\n**Past continuous for interrupted actions:** *We* ***were playing*** *when the rain* ***started***. The long action uses *was/were + -ing*; the short action that interrupts it uses the simple past."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Model answer to the written task.**\n\n> *Last Sunday my family* ***went*** *to the market. My mother* ***bought*** *vegetables and my sisters* ***looked*** *at the clothes. Everyone* ***was*** *happy.*\n\n- *go → went* and *buy → bought*: the story is in the past (*Last Sunday*), and both are irregular.\n- *my sisters looks → looked*: past tense; in the present it would be *look* (plural subject).\n- *Everyone were → was*: *everyone* is singular.\n\n**Example 2: Choosing the tense.**\n- *Right now I* ***am reading*** *a book.* (present continuous – happening now)\n- *I* ***have finished*** *my homework, so I can play.* (present perfect – done, and it matters now)\n- *Tomorrow we* ***will visit*** *Grandma.* (future)\n\n**Example 3: Agreement with tricky subjects.** *The basket of lychees* ***is*** *on the table.* The verb agrees with *basket*, not *lychees*. *Neither of the boys* ***is*** *ready* – *neither* means *not one*, so it is singular."
      },
      {
        title: "Common mistakes",
        body: "- **Using the past tense after has/have:** *has went, have ate* ✗ → *has gone, have eaten* ✓.\n- **Adding -ed to irregular verbs:** *catched, buyed, teached* ✗ → *caught, bought, taught*.\n- **Switching tense in the middle of a story:** *We walked to the beach and we see a crab.* → *we* ***saw*** *a crab*.\n- **Agreeing with the wrong noun:** *The box of pens* ***are*** ✗ → *is* ✓.\n- **Treating everyone/each/nobody as plural:** *Everyone* ***is***, *each pupil* ***has***.\n- **Forgetting the -s** with he/she/it in the present: *She walk* ✗ → *She walk****s*** ✓."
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
      },
      {
        name: "Past participle",
        note: "Used after has/have/had: gone, seen, written, eaten, taken."
      },
      {
        name: "Future",
        note: "Will + verb (I will go) or am/is/are going to + verb (I am going to go)."
      },
      {
        name: "Past continuous",
        note: "Was/were + -ing for a longer past action: We were playing when it rained."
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
      },
      {
        q: "What is the past participle of 'write'?",
        options: [
          "wrote",
          "writed",
          "written",
          "writing"
        ],
        answer: 2,
        why: "Write, wrote, (has) written."
      },
      {
        q: "Which sentence is correct?",
        options: [
          "She has went home.",
          "She have gone home.",
          "She gone home.",
          "She has gone home."
        ],
        answer: 3,
        why: "Has + past participle 'gone'."
      },
      {
        q: "'Neither of the boys ___ ready.'",
        options: [
          "is",
          "are",
          "were",
          "be"
        ],
        answer: 0,
        why: "Neither means not one, so it takes a singular verb."
      },
      {
        q: "Which sentence is in the past continuous?",
        options: [
          "We played football.",
          "We were playing when it rained.",
          "We are playing now.",
          "We will play later."
        ],
        answer: 1,
        why: "Were + playing is the past continuous."
      },
      {
        q: "'The list of names ___ on the board.'",
        options: [
          "are",
          "were",
          "is",
          "have"
        ],
        answer: 2,
        why: "The subject is 'list', which is singular."
      },
      {
        q: "Which sentence talks about the future?",
        options: [
          "I visited Rodrigues last year.",
          "I have visited Rodrigues.",
          "I was visiting Rodrigues.",
          "I am going to visit Rodrigues next year."
        ],
        answer: 3,
        why: "'Am going to' + verb talks about the future."
      }
    ],
    written: {
      prompt: "Correct the verbs in this paragraph: 'Last Sunday my family go to the market. My mother buy vegetables and my sisters looks at the clothes. Everyone were happy.'",
      outline: "went; bought; look; was. All four errors corrected; past tense kept consistent."
    },
    practice: [
      {
        prompt: "Change these sentences into the simple past: (a) I eat breakfast. (b) I catch the bus. (c) The teacher teaches us. (d) We sing a song.",
        outline: "(a) I ate breakfast. (b) I caught the bus. (c) The teacher taught us. (d) We sang a song. 1 mark each."
      },
      {
        prompt: "Write three short paragraphs (3–4 sentences each): what you did yesterday, what you are doing today, and what you will do tomorrow. Use at least one irregular past verb, one present continuous verb and one present perfect verb, and underline them.",
        outline: "Paragraph 1 consistently in the past with at least one correct irregular verb; paragraph 2 in the present with a correct present continuous (am/is/are + -ing); a present perfect (has/have + past participle) used correctly; paragraph 3 uses will or going to; subject–verb agreement correct throughout."
      }
    ],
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
      ],
      [
        "Past participle of 'go'",
        "Gone (has gone)."
      ],
      [
        "Past tense of 'catch'",
        "Caught."
      ],
      [
        "Is 'neither' singular or plural?",
        "Singular."
      ],
      [
        "Two ways to talk about the future",
        "Will + verb; am/is/are going to + verb."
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
        body: "A good story has:\n- **Beginning**: who, where and when. Hook the reader with an interesting first sentence.\n- **Middle**: a problem or adventure that builds up.\n- **End**: how the problem is solved and how the character feels.\n\nSpend five minutes making a plan: three boxes for beginning, middle and end, with key words in each.\n\n**A story mountain** is another way to plan: draw a hill and write the five stages up and down it.\n\n1. **Opening:** introduce the character and setting.\n2. **Build-up:** something starts to happen.\n3. **Problem (climax):** the most exciting or difficult moment, at the top of the mountain.\n4. **Resolution:** how the problem is solved.\n5. **Ending:** how things are now, and how the character feels.\n\nDecide your **ending before you start**, so the story knows where it is going."
      },
      {
        title: "Make it interesting",
        body: "- Use **paragraphs**: start a new one when the time, place or speaker changes.\n- Use **the senses**: what the character sees, hears, smells, feels.\n- Choose **strong verbs**: *dashed* instead of *went quickly*.\n- Mix **short and long sentences**: *The lights went out. Somewhere in the dark house, a door creaked slowly open.*\n- **Show, don't tell**: instead of *She was scared*, write *Her hands shook as she reached for the door.*\n- Read your story again and check spelling and punctuation.\n\n- **Use time connectives** to move the story on: *Later that day, Meanwhile, The next morning, At last.*\n- **Give the reader a reason to care**: what does your character want, and what is stopping them?"
      },
      {
        title: "Openings, characters and dialogue",
        body: "**Four ways to open a story:**\n- **Dialogue:** *\"Don't open that door!\" shouted Grandma.*\n- **Action:** *Crash! The plate hit the floor and broke into pieces.*\n- **Question:** *Have you ever been completely lost?*\n- **Description:** *Mist hung over the sugar-cane fields like a grey blanket.*\n\n**Characters:** give your main character a name, one or two details about how they look, and one thing about how they feel or what they want. Two or three characters are enough for a short story.\n\n**Point of view:** in the **first person** the narrator is in the story (*I ran*); in the **third person** the narrator tells about others (*she ran*). Choose one and keep it.\n\n**Dialogue** brings characters to life. Keep it short, use speech marks, and start a new line for each speaker. Use interesting verbs instead of *said*: *whispered, gasped, called, muttered*.\n\n**Build to a climax:** the most exciting moment. Slow down here: use short sentences and lots of detail. Then wind down to the ending."
      },
      {
        title: "Worked examples",
        body: "**A model story: \"The Storm\" (about 170 words)**\n\n> *The sky above Mahébourg turned purple as Anil and his uncle pushed the pirogue out into the lagoon.* **(Opening: place, characters, a hint of trouble.)**\n>\n> *\"We'll be back before the rain,\" Uncle Raj promised, tugging the oars.* **(Dialogue, new line for the speaker.)**\n>\n> *But halfway to the reef, the wind changed. Waves slapped against the boat. Cold spray stung Anil's face, and he gripped the side so hard that his knuckles turned white.* **(Middle: the problem grows; senses; show, don't tell.)**\n>\n> *Then the oar snapped.* **(Short sentence = climax.)**\n>\n> *Anil remembered the paddle tucked under the seat. Together they rowed, inch by inch, until the boat scraped onto the sand.* **(Problem solved.)**\n>\n> *That night, wrapped in a blanket, Anil grinned. He was still shaking, but he had been brave.* **(Ending: how the character feels.)**\n\nNotice: three clear parts, paragraphs for each change, past tense all the way through, strong verbs (*slapped, stung, gripped, scraped*) and a short sentence at the tensest moment."
      },
      {
        title: "Common mistakes",
        body: "- **No plan:** the story wanders and never ends. Spend five minutes planning.\n- **\"And then… and then…\":** vary how sentences start (*Suddenly, After a while, Without a word*).\n- **Changing tense** halfway through. Stay in the past unless you have a good reason.\n- **\"It was all a dream\"** endings: the reader feels cheated. Let your character solve the problem.\n- **Too many characters** or too much happening for a short story.\n- **One huge paragraph:** start a new paragraph when time, place or speaker changes."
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
      },
      {
        name: "Story openings",
        note: "Start with dialogue, action, a question or a description."
      },
      {
        name: "Climax",
        note: "The most exciting or tense moment of the story."
      },
      {
        name: "Point of view",
        note: "First person (I, we) or third person (he, she, they): choose one and keep it."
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
      },
      {
        q: "Which story opening starts with dialogue?",
        options: [
          "\"Don't open that door!\" shouted Grandma.",
          "It was a hot day.",
          "Have you ever been lost?",
          "Crash! The plate hit the floor."
        ],
        answer: 0,
        why: "It begins with words spoken by a character."
      },
      {
        q: "What is the climax of a story?",
        options: [
          "The first sentence",
          "The most exciting or tense moment",
          "The list of characters",
          "The title"
        ],
        answer: 1,
        why: "The climax is the high point, just before the problem is solved."
      },
      {
        q: "Which is the best ending?",
        options: [
          "The end.",
          "And then I woke up and it was all a dream.",
          "As the boat reached the shore, Ravi smiled; he would never forget that day.",
          "That's it."
        ],
        answer: 2,
        why: "It solves the problem and shows how the character feels."
      },
      {
        q: "Which sentence is written in the first person?",
        options: [
          "She opened the gate slowly.",
          "They opened the gate.",
          "Ravi opened the gate.",
          "I opened the gate slowly."
        ],
        answer: 3,
        why: "First person uses I or we."
      },
      {
        q: "Which detail uses the sense of hearing?",
        options: [
          "The thunder rumbled overhead.",
          "The sky turned purple.",
          "The air smelled of rain.",
          "The ground was wet."
        ],
        answer: 0,
        why: "Rumbling is a sound."
      },
      {
        q: "Why should a story usually stay in one tense?",
        options: [
          "So the story is longer",
          "So the reader is not confused about when things happen",
          "So every sentence rhymes",
          "So there is no dialogue"
        ],
        answer: 1,
        why: "Jumping between tenses confuses the time of events."
      }
    ],
    written: {
      prompt: "Write a story of about 150 to 200 words called “The Lost Key”. Plan it first with a beginning, middle and end.",
      outline: "Clear beginning (characters, setting), middle (problem: the key is lost, search), end (resolution). Paragraphs; varied sentences; at least two strong verbs or sensory details; mostly correct spelling and punctuation; around the word count."
    },
    practice: [
      {
        prompt: "Write three different opening sentences for a story called 'The Big Wave': one with dialogue, one with action and one with description.",
        outline: "Dialogue opening correctly punctuated with speech marks; action opening that starts in the middle of something happening; description opening with at least one sense or simile. 2 marks each."
      },
      {
        prompt: "Write a story of 200–250 words called 'A Day I Will Never Forget'. Include some dialogue and a clear climax.",
        outline: "Clear beginning, middle with a problem, climax and ending; paragraphs; dialogue correctly punctuated with new lines for speakers; consistent tense and point of view; strong verbs and sensory details; varied sentence openings; mostly accurate spelling; around the word count."
      }
    ],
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
      ],
      [
        "Four ways to open a story",
        "Dialogue, action, a question, description."
      ],
      [
        "What is the climax?",
        "The most exciting moment."
      ],
      [
        "Better words than 'said'",
        "Whispered, gasped, called, muttered, shouted."
      ],
      [
        "First or third person: 'We ran home.'",
        "First person."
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
        body: "Good description lets the reader **see, hear, smell, taste and feel** the scene.\n\n*At Port Louis market, the air smelled of ripe pineapples and frying gato piment. Sellers shouted prices over the hum of the crowd, and the floor was slippery under my sandals.*\n\nPlan with a **senses grid**: write two or three details for each sense before you start.\n\nUse **precise nouns and verbs**: not *a bird went*, but *a mynah hopped*.\n\n**A senses grid for a beach at sunset:**\n\n| Sense | Details |\n|---|---|\n| Sight | orange sky, long shadows of the filao trees, a pirogue on the water |\n| Sound | waves hushing on the sand, children laughing, a dog barking far away |\n| Smell | salt, sunscreen, grilled corn from a stall |\n| Touch | warm sand cooling under my feet, a soft breeze |\n| Taste | salty lips, a sweet slice of pineapple |\n\nYou will not use every detail, but the grid gives you plenty to choose from."
      },
      {
        title: "Adjectives, similes and metaphors",
        body: "Choose adjectives that add something new: *the **cracked**, **sun-faded** door*. Two strong adjectives are better than five weak ones.\n\nA **simile** compares using *like* or *as*: *The sea was **as smooth as glass**.*\n\nA **metaphor** says one thing *is* another: *The lagoon **was a sheet of turquoise silk**.*\n\nWhen describing a **person**, mix appearance with character and actions: *Grandpa's hands, rough as tree bark, moved gently as he tied my laces.*\n\n**Strong verbs describe too.** Compare *The sea was rough* with *The sea* ***hurled*** *itself against the rocks.* The verb paints the picture without any adjective at all.\n\n**Using local images** makes your writing fresh and true: *as green as a young sugar-cane field*, *the bus was a sardine tin of hot, tired people*."
      },
      {
        title: "Organising a description",
        body: "A description needs an order, or it becomes a muddled list.\n\n- **Zoom in:** start with the big picture, then move closer. *The market from the street → one busy stall → the seller's hands.*\n- **Move through the space:** left to right, top to bottom, or the path you walk.\n- **Move through time:** dawn → midday → evening at the beach.\n\nGive each paragraph one focus, and start it with a **topic sentence**: *The fish section was the loudest part of the market.*\n\n**Personification** gives human actions to things: *The wind* ***whispered*** *through the casuarina trees. The old bus* ***groaned*** *up the hill.*\n\n**Mood:** choose words that build one feeling. For a calm scene: *gentle, drifting, soft, golden*. For a scary scene: *creaking, shadows, cold, silent*."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Improving a plain sentence.**\n- Plain: *The dog was big.*\n- Better: *The huge, shaggy dog filled the doorway, its tail thumping against the wall.* (precise adjectives + an action that shows size)\n\n**Example 2: A model description of a place (about 110 words).**\n\n> *Port Louis market wakes up early.* **(topic sentence)** *By seven o'clock the air is thick with the smell of ripe pineapples and warm spices.* **(smell)** *Stallholders call out prices, and their voices bounce off the high roof like rubber balls.* **(sound + simile)** *Mountains of red chillies glow under the lights.* **(sight)** *A seller presses a cool slice of melon into my hand; it is sweet and dripping.* **(touch + taste)** *The market is a beating heart, pumping people in and out all morning.* **(metaphor)**\n\n**Example 3: Describing a person.**\n\n> *Grandpa's hands, rough as tree bark, moved gently as he tied my laces. He always hummed old sega songs while he worked.*\n\nThis shows **looks** (rough hands), **character** (gentle, cheerful) and **habits** (humming)."
      },
      {
        title: "Common mistakes",
        body: "- **Listing without detail:** *There were chairs, tables, a fan and a window.* Choose a few things and describe them well.\n- **Too many adjectives:** *the big, huge, large, enormous tree* repeats one idea.\n- **Using only sight.** Add sounds, smells and textures.\n- **Clichés:** *as white as snow* has been used too often. Try something fresh and local: *as white as a fresh coconut*.\n- **Telling a feeling** (*It was scary*) instead of showing it (*Shadows crept across the floor*).\n- **Mixing tenses:** keep a description in one tense, all present or all past."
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
      },
      {
        name: "Personification",
        note: "Giving human actions or feelings to an object: the wind whispered."
      },
      {
        name: "Zoom in",
        note: "Organise a description from the big picture to small details."
      },
      {
        name: "Topic sentence",
        note: "The first sentence of a paragraph that tells the reader its focus."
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
      },
      {
        q: "Which sentence uses personification?",
        options: [
          "The wind was strong.",
          "The wind was like a lion.",
          "The wind whispered through the trees.",
          "The wind blew all night."
        ],
        answer: 2,
        why: "Whispering is a human action given to the wind."
      },
      {
        q: "Which word is the most precise way to describe a colour?",
        options: [
          "nice",
          "colourful",
          "pretty",
          "scarlet"
        ],
        answer: 3,
        why: "Scarlet names an exact shade of red."
      },
      {
        q: "A good way to organise a description of a place is to…",
        options: [
          "move from the big picture to small details",
          "list every object you can think of",
          "use only one sense",
          "write it all in one sentence"
        ],
        answer: 0,
        why: "Zooming in gives the description a clear order."
      },
      {
        q: "Which sentence contains a simile?",
        options: [
          "Her eyes were stars.",
          "Her eyes shone like stars.",
          "Her eyes shone.",
          "Her eyes were brown."
        ],
        answer: 1,
        why: "It compares using 'like'."
      },
      {
        q: "Which sentence describes someone's character, not just their looks?",
        options: [
          "Grandma has grey hair.",
          "Grandma is short.",
          "Grandma always saves the biggest slice for someone else.",
          "Grandma wears glasses."
        ],
        answer: 2,
        why: "It shows that she is generous."
      },
      {
        q: "Which sentence shows a hot day instead of telling it?",
        options: [
          "It was a hot day.",
          "It was very, very hot.",
          "The day was hot and sunny.",
          "Sweat trickled down my neck as the road shimmered."
        ],
        answer: 3,
        why: "The details let the reader feel the heat."
      }
    ],
    written: {
      prompt: "Describe a place in Mauritius you know well (a beach, market, garden or street) in about 120 words. Use at least three senses, one simile and one metaphor.",
      outline: "Clear sense of place; details from at least three senses; one correct simile; one correct metaphor; varied sentences; accurate spelling and punctuation."
    },
    practice: [
      {
        prompt: "Improve each sentence by adding precise words and one detail from the senses: (a) The dog was big. (b) The room was messy. (c) The food was nice.",
        outline: "Each sentence rewritten with precise adjectives or verbs and at least one sensory detail, e.g. (c) 'The steaming bowl of dholl puri smelled of cumin and warm spices.' 2 marks each."
      },
      {
        prompt: "Describe a person you know well (without naming them) in about 150 words. Include their appearance, their character and one habit, and use one simile and one example of 'show, don't tell'.",
        outline: "Organised in paragraphs (looks, character, habit); precise adjectives; one correct simile; character shown through actions; consistent tense; accurate spelling and punctuation; about 150 words."
      }
    ],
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
      ],
      [
        "What is personification?",
        "Giving human actions to things: the wind whispered."
      ],
      [
        "Three ways to organise a description",
        "Zoom in, move through the space, or move through time."
      ],
      [
        "What is a topic sentence?",
        "The first sentence of a paragraph, telling its focus."
      ],
      [
        "Fresher than 'as white as snow'?",
        "As white as a fresh coconut (or another new image)."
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
        body: "A **friendly (informal) letter** goes to someone you know well.\n\n- Your address and the date at the top right\n- Greeting: *Dear Leena,*\n- Opening: ask how they are, or answer their news\n- Paragraphs: one idea each\n- Closing: *See you soon,* / *Love,* then your name\n\nThe tone can be chatty, with contractions (*I'm, can't*).\n\nA **short message or note** gives only what the reader needs: who, what, when, where. *Mum, I've gone to Priya's to do homework. Back by 5 pm. Kavi*\n\n**Ideas for the middle of a friendly letter:** news about school, family or a trip; a question about their life; something funny that happened. End with a line that looks forward: *Write back soon and tell me about your holiday!*"
      },
      {
        title: "Formal letters",
        body: "A **formal letter** goes to someone you do not know, or about an official matter.\n\n- Your address, the date, then the receiver's title and address\n- Greeting: *Dear Sir/Madam,* or *Dear Mrs Ramsamy,*\n- First paragraph: why you are writing\n- Middle paragraphs: details\n- Last paragraph: what you would like to happen\n- Closing: *Yours faithfully,* (Sir/Madam) or *Yours sincerely,* (named person)\n\nUse full forms (*I am*, not *I'm*) and polite words (*I would be grateful if…*).\n\n**Useful formal phrases:**\n- Opening: *I am writing to ask about… / to complain about… / to thank you for…*\n- Giving reasons: *Firstly,… Secondly,… In addition,… Finally,…*\n- Requesting: *I would be grateful if… / Could you please…*\n- Closing: *Thank you for your time. I look forward to hearing from you.*\n\n**Tone check:** read your letter as if you were the person receiving it. Is it polite? Is it clear what you want?"
      },
      {
        title: "Emails and invitations",
        body: "**Emails** follow the same rules of tone as letters, but the layout is simpler:\n- **To:** the address. **Subject:** a few words saying what the email is about: *Science club – change of day*.\n- **Greeting:** *Dear Mr Lim,* (formal) or *Hi Sara,* (friendly).\n- **Short paragraphs** with one idea each.\n- **Sign-off:** *Kind regards,* (formal) or *See you soon,* (friendly), then your name.\n\n**Invitations** must answer the reader's questions:\n\n| Question | Example |\n|---|---|\n| What? | Riya's 12th birthday party |\n| When? | Saturday 14 June, 2 pm to 5 pm |\n| Where? | 12 Rue des Fleurs, Quatre Bornes |\n| Anything to bring? | Swimming things |\n| How to reply? | Please reply to Mum by Wednesday |\n\n**Choosing the tone:** ask *who will read this?* A teacher, a manager or a stranger needs a **formal** tone. A friend or family member can have an **informal** one."
      },
      {
        title: "Worked examples",
        body: "**Example 1: A model formal letter (to a head teacher).**\n\n> 15 Avenue des Palmiers\n> Rose-Hill\n> 3 March 2026\n>\n> The Head Teacher\n> Rose-Hill Primary School\n>\n> Dear Mrs Ramsamy,\n>\n> I am writing to ask whether our class could start a vegetable garden behind the school hall. **(purpose first)**\n>\n> Firstly, the garden would help us learn about plants in our science lessons. Secondly, the vegetables could be shared with the school canteen. **(two reasons, linking words)**\n>\n> I would be grateful if you could let us know whether this is possible. Thank you for considering our request. **(polite request)**\n>\n> Yours sincerely, **(named person → sincerely)**\n>\n> Anya Doorgakant\n\n**Example 2: A friendly letter opening.**\n\n> *Dear Leena,*\n>\n> *Thanks so much for your letter – I loved hearing about your new puppy! Guess what? We went to Le Morne last weekend…*\n\nChatty tone, contractions and an exclamation are fine here, but not in a formal letter."
      },
      {
        title: "Common mistakes",
        body: "- **Wrong ending:** *Dear Sir/Madam* → *Yours faithfully*; *Dear Mrs Ramsamy* → *Yours sincerely*. Only the *Y* has a capital: *Yours sincerely*.\n- **Hiding the purpose.** Say why you are writing in the first paragraph.\n- **Chatty words in a formal letter:** *Hi, gonna, OK, thanks a lot*. Use full, polite forms.\n- **No paragraphs:** one idea per paragraph makes the letter easy to follow.\n- **Missing details** in notes and invitations: check what, when and where.\n- **Forgetting to sign your name** at the end."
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
      },
      {
        name: "Email subject line",
        note: "A few words that tell the reader what the email is about."
      },
      {
        name: "Invitation details",
        note: "What, when, where, anything to bring, and how to reply."
      },
      {
        name: "Formal letter order",
        note: "Purpose, details, request, polite closing."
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
      },
      {
        q: "What should the subject line of an email do?",
        options: [
          "Say briefly what the email is about",
          "Greet the reader",
          "Give your home address",
          "Sign off"
        ],
        answer: 0,
        why: "It tells the reader what to expect before opening the email."
      },
      {
        q: "Which closing suits a letter to your best friend?",
        options: [
          "Yours faithfully,",
          "Lots of love,",
          "Yours sincerely,",
          "Dear Sir,"
        ],
        answer: 1,
        why: "A friendly letter can end warmly and informally."
      },
      {
        q: "Which is the most polite request for a formal letter?",
        options: [
          "Reply now.",
          "Write back, OK?",
          "I would be grateful if you could reply soon.",
          "You must answer me."
        ],
        answer: 2,
        why: "It is polite and uses full forms."
      },
      {
        q: "Where does the date usually go in a letter?",
        options: [
          "At the very bottom",
          "After the greeting",
          "Next to your signature",
          "Under your address"
        ],
        answer: 3,
        why: "The date goes under the writer's address at the top."
      },
      {
        q: "What must an invitation include?",
        options: [
          "What, when and where the event is",
          "Your favourite food",
          "A long story",
          "The weather forecast"
        ],
        answer: 0,
        why: "The guest needs to know what, when and where."
      },
      {
        q: "A letter begins 'Dear Mr Lim'. Which ending is correct?",
        options: [
          "Yours faithfully,",
          "Yours sincerely,",
          "Love,",
          "From me,"
        ],
        answer: 1,
        why: "A named person goes with Yours sincerely."
      }
    ],
    written: {
      prompt: "Write a formal letter to the manager of your local library asking if the library could open on Saturday afternoons. Give two reasons.",
      outline: "Formal layout (addresses, date, Dear Sir/Madam), purpose in paragraph 1, two clear reasons, polite request, Yours faithfully and name; no contractions."
    },
    practice: [
      {
        prompt: "Write a short note (about 40 words) to your neighbour. Your family will be away for the weekend. Ask them to water your plants and say where the key is.",
        outline: "Greeting; who, what, when and where (away for the weekend, water plants, where the key is); polite thanks; your name. Short and clear; correct punctuation."
      },
      {
        prompt: "Write a friendly letter (150–200 words) to a cousin who lives abroad, telling them about a special day at your school, such as sports day or a concert.",
        outline: "Informal layout (address, date, Dear…, closing such as Love or See you soon, name); opening that greets and asks about them; 2–3 paragraphs describing the day with details and feelings; friendly tone; closing paragraph; accurate punctuation and spelling; within the word count."
      }
    ],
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
      ],
      [
        "Five things an invitation needs",
        "What, when, where, what to bring, how to reply."
      ],
      [
        "Formal email sign-off",
        "Kind regards (then your name)."
      ],
      [
        "First paragraph of a formal letter",
        "Says why you are writing."
      ],
      [
        "Which word has a capital: Yours sincerely or Yours Sincerely?",
        "Yours sincerely – only Yours."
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
        body: "Poems are written in **lines** grouped into **stanzas** (verses).\n\n- **Rhyme:** words that end with the same sound (*sea / free*).\n- **Rhythm:** the beat you hear when you read aloud.\n- **Repetition:** repeating a word or line for effect.\n- **Alliteration:** words close together starting with the same sound: *silver sand slipping*.\n- **Onomatopoeia:** words that sound like their meaning: *splash, crackle, buzz*.\n\nAlways **read a poem aloud** at least twice before answering questions about it.\n\n**Reading aloud well:** pause at commas and full stops, not always at the end of a line. Let your voice show the mood: soft and slow for a calm poem, faster and louder for an exciting one.\n\n**Rhythm** comes from the pattern of strong and weak beats. Tap the beat on the table as you read: *TAP, tap, TAP on the IRon ROOF*. A steady rhythm can sound like rain, footsteps or a train.\n\n**Writing your own poem:**\n1. Choose a subject you know well (the rain, the market, your grandmother's kitchen).\n2. Make a senses grid and a few similes.\n3. Write freely first, then shape it into lines and stanzas.\n4. Read it aloud and change words that do not sound right."
      },
      {
        title: "Talking about a poem",
        body: "Use the **What – How – Why** method:\n\n1. **What** is the poem about? (the subject and the mood)\n2. **How** does the poet show it? (a word, image or sound you can quote)\n3. **Why** does it work? (the effect on the reader)\n\n*The poem is about a cyclone. The poet uses onomatopoeia, “the wind went whoosh and roar”, which makes the storm sound loud and frightening.*\n\nThe **mood** is the feeling: calm, joyful, sad, tense, mysterious.\n\n**Useful phrases:** *The poet uses… / This suggests… / This makes the reader feel… / The word \"…\" shows…*"
      },
      {
        title: "Kinds of poems",
        body: "| Kind | What it is like | Example line or pattern |\n|---|---|---|\n| **Haiku** | 3 lines of 5, 7 and 5 syllables, often about nature | *Waves fold on the reef* (5) |\n| **Acrostic** | the first letters of each line spell a word down the page | **S**un… **E**very… **A**lways… |\n| **Limerick** | 5 funny lines, rhyme pattern AABBA | *There once was a crab from Grand Baie…* |\n| **Free verse** | no fixed rhyme or rhythm | sounds like natural speech |\n| **Shape poem** | the words are arranged in the shape of the subject | a poem about a wave written in a curve |\n\n**Rhyme scheme:** give each new end sound a letter. If lines 1 and 3 rhyme, and 2 and 4 rhyme, the pattern is **ABAB**. If only lines 2 and 4 rhyme, it is **ABCB**.\n\n**Imagery** means pictures made with words, often using similes, metaphors and personification."
      },
      {
        title: "Worked examples",
        body: "> **Rain on the Roof**\n>\n> *Tap, tap, tap on the iron roof,*\n> *the rain comes dancing down;*\n> *it drums on every window pane*\n> *and floods the sleepy town.*\n>\n> *The gutters gurgle, gulp and gush,*\n> *the mango leaves hang low,*\n> *and I lie warm beneath my sheet*\n> *and listen to the show.*\n\n**Spotting techniques:**\n- **Onomatopoeia:** *tap, tap, tap*; *gurgle*.\n- **Alliteration:** *gurgle, gulp and gush*.\n- **Personification:** the rain *comes dancing*; the town is *sleepy*.\n- **Rhyme scheme:** *down / town*, *low / show* → **ABCB**.\n\n**Model answer: \"What is the mood of the poem? How does the poet create it?\"**\n\n> *The mood is cosy and calm.* **(What)** *The poet uses the words \"I lie warm beneath my sheet\"* **(How)**, *which makes the reader feel safe indoors while the storm happens outside. The rain is called \"the show\", as if it is entertainment, so it does not feel frightening.* **(Why)**"
      },
      {
        title: "Common mistakes",
        body: "- **Only naming a technique:** *There is alliteration.* Always quote it and say what effect it has.\n- **Retelling the poem** line by line instead of answering the question.\n- **Forcing rhymes** in your own poems so the meaning becomes silly. Free verse is allowed.\n- **Miscounting syllables** in a haiku: clap them out (*la-goon* = 2).\n- **Quoting too much:** pick just the few words that prove your point.\n- **Calling a stanza a paragraph.** In poems, use *line* and *stanza*."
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
      },
      {
        name: "Haiku",
        note: "Three lines of 5, 7 and 5 syllables."
      },
      {
        name: "Rhyme scheme",
        note: "Letters for end sounds: lines 2 and 4 rhyming only = ABCB."
      },
      {
        name: "Personification",
        note: "Giving human actions to non-human things: the rain comes dancing."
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
      },
      {
        q: "How many syllables does a haiku have altogether?",
        options: [
          "14",
          "12 (4, 4, 4)",
          "17 (5, 7, 5)",
          "20"
        ],
        answer: 2,
        why: "5 + 7 + 5 = 17."
      },
      {
        q: "In 'Rain on the Roof', which words are an example of alliteration?",
        options: [
          "iron roof",
          "window pane",
          "sleepy town",
          "gurgle, gulp and gush"
        ],
        answer: 3,
        why: "All three words begin with the g sound."
      },
      {
        q: "In a stanza where only lines 2 and 4 rhyme, what is the rhyme scheme?",
        options: [
          "ABCB",
          "AABB",
          "ABAB",
          "AAAA"
        ],
        answer: 0,
        why: "Lines 1 and 3 have new sounds (A and C); lines 2 and 4 share B."
      },
      {
        q: "In which kind of poem do the first letters of the lines spell a word?",
        options: [
          "haiku",
          "acrostic",
          "limerick",
          "free verse"
        ],
        answer: 1,
        why: "That is what makes an acrostic."
      },
      {
        q: "'The rain comes dancing down' is an example of…",
        options: [
          "alliteration",
          "onomatopoeia",
          "personification",
          "rhyme"
        ],
        answer: 2,
        why: "Dancing is a human action given to the rain."
      },
      {
        q: "What is the best way to use a poem in your answer?",
        options: [
          "Copy out the whole poem",
          "Never use any words from it",
          "Write only the title",
          "Quote a few exact words in quotation marks"
        ],
        answer: 3,
        why: "Short quotations prove your point."
      }
    ],
    written: {
      prompt: "Write a poem of two or three stanzas about the sea or the rain. Use at least one example each of rhyme, alliteration and onomatopoeia. Then write two sentences explaining the mood you wanted.",
      outline: "Poem in stanzas on the topic; at least one rhyme, one alliteration, one onomatopoeia; two sentences naming and explaining the mood."
    },
    practice: [
      {
        prompt: "Write a haiku about the lagoon or the mountains. Show the syllable count at the end of each line.",
        outline: "Three lines with 5, 7 and 5 syllables (counted correctly); on the topic; at least one clear image."
      },
      {
        prompt: "Read 'Rain on the Roof'. Choose two techniques the poet uses. For each one, quote the words, name the technique and explain the effect on the reader (What – How – Why).",
        outline: "Two techniques correctly named (e.g. onomatopoeia 'tap, tap, tap', alliteration 'gurgle, gulp and gush', personification 'comes dancing'); short accurate quotations; an effect explained for each (e.g. we can hear the rain; the rain seems playful, not frightening); full sentences."
      }
    ],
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
      ],
      [
        "Haiku pattern",
        "5, 7, 5 syllables."
      ],
      [
        "Limerick rhyme scheme",
        "AABBA."
      ],
      [
        "What is imagery?",
        "Pictures made with words."
      ],
      [
        "What is an acrostic?",
        "A poem whose first letters spell a word."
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
        body: "**i before e except after c** (when the sound is *ee*): believe, field, receive, ceiling. Watch out for exceptions: *seize, weird*.\n\n**Plurals:**\n- most words add **-s**: books\n- words ending s, x, ch, sh add **-es**: boxes, churches\n- consonant + y → **-ies**: baby → babies; but vowel + y adds -s: day → days\n- many -f/-fe words → **-ves**: leaf → leaves, knife → knives\n- irregular: child → children, mouse → mice, tooth → teeth\n\n**Doubling:** short vowel + one consonant doubles before -ing/-ed: run → running, stop → stopped.\n\n**Silent letters** must be remembered: **k**nife, **w**rite, lam**b**, i**s**land, **h**our, autum**n**.\n\n**Soft c and g:** before *e*, *i* or *y*, **c** usually sounds like *s* (*city, ice*) and **g** often sounds like *j* (*giant, gem*). Before *a*, *o* or *u* they are hard (*cat, go*)."
      },
      {
        title: "Homophones",
        body: "Homophones sound the same but are spelled differently.\n\n- **there** (place) / **their** (belongs to them) / **they're** (they are)\n- **your** (belongs to you) / **you're** (you are)\n- **its** (belongs to it) / **it's** (it is)\n- **to** / **too** (also, or more than enough) / **two** (2)\n- **where** (place) / **wear** (clothes) / **were** (past of are)\n\nTest: if you can say *it is* or *they are* instead, use the apostrophe form.\n\nMore pairs to watch: **hear** (with your ears) / **here** (this place); **whose** (belonging to whom) / **who's** (who is); **piece** (a part: *a piece of pie*) / **peace** (calm); **right** (correct) / **write** (with a pen); **sea** (the ocean) / **see** (with your eyes); **weather** (rain or sun) / **whether** (if).\n\nMake up a sentence that uses both words to help you remember: *I can* ***hear*** *the waves from* ***here***."
      },
      {
        title: "Adding suffixes",
        body: "**Drop the e** before a suffix that starts with a vowel (-ing, -ed, -er, -able):\n- make → making, hope → hoping, use → usable\n\n**Keep the e** before a suffix that starts with a consonant (-ful, -ly, -ment, -less):\n- hope → hopeful, use → useless, care → careful, safe → safely\n\n**Change y to i** when a consonant comes before the y:\n- happy → happily, happiness; carry → carried; but keep y before -ing: carrying\n\n**Double the last letter** of a short word with one short vowel and one consonant:\n- big → biggest, run → runner, stop → stopped, swim → swimming\n\n**Words ending in -o** often add **-es**: potato → potatoes, tomato → tomatoes, hero → heroes (but piano → pianos, photo → photos)."
      },
      {
        title: "Learning tricky words",
        body: "**Look – Say – Cover – Write – Check:** look at the word, say it, cover it, write it from memory, then check. Repeat on three different days.\n\n**Memory tricks (mnemonics):**\n- *necessary*: one **c**ollar and two **s**leeves (1 c, 2 s)\n- *separate*: there is **a rat** in sep**a**r**at**e\n- *because*: **B**ig **E**lephants **C**an **A**lways **U**nderstand **S**mall **E**lephants\n- *friend*: a friend to the **end**\n\n**Break long words into syllables:** Feb-ru-ar-y, Wed-nes-day, li-brar-y.\n\nKeep a **personal spelling list** of words you get wrong, and test yourself each week."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Applying the rules.**\n- shine + ing → **shining** (drop the e)\n- carry + ed → **carried** (consonant + y → i)\n- big + est → **biggest** (short vowel, double the g)\n- hope + ful → **hopeful** (consonant suffix, keep the e)\n\n**Example 2: Proofreading.**\n\n> *Before:* Their going too the libary on wensday becuase they need two books.\n>\n> *After:* **They're** going **to** the **library** on **Wednesday** **because** they need two books.\n\nWhy: *they're* = they are; *to* shows direction; *library* and *Wednesday* have hidden letters; *because* needs **au**; *two* (2) was already correct.\n\n**Example 3: Model answer to the written task (two of the six).**\n> *Your bag is on the bench.* (belonging to you) *You're late for the bus!* (you are)"
      },
      {
        title: "Common mistakes",
        body: "- **Adding -e before -ing:** *makeing, hopeing* ✗ → *making, hoping*.\n- **Forgetting to double:** *runing, stoped* ✗ → *running, stopped*.\n- **Apostrophes in plurals:** *potato's* ✗ → *potatoes*.\n- **Mixing homophones:** *there/their/they're*, *to/too/two*, *where/wear/were*. Use the *it is / they are* test.\n- **Leaving out silent or quiet letters:** *Wensday, libary, Febuary*.\n- **Trusting a spellchecker** to catch homophones: it will not notice *their* used instead of *there*."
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
      },
      {
        name: "Drop the e",
        note: "Before a vowel suffix: make → making. Keep it before a consonant suffix: hopeful."
      },
      {
        name: "Doubling rule",
        note: "Short word, one short vowel, one consonant: double before -ing, -ed, -er, -est (swimming)."
      },
      {
        name: "Mnemonic",
        note: "A memory trick, e.g. necessary has one collar and two sleeves."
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
      },
      {
        q: "Add -ing to 'make'.",
        options: [
          "making",
          "makeing",
          "makking",
          "makin"
        ],
        answer: 0,
        why: "Drop the e before a vowel suffix."
      },
      {
        q: "Which word is spelled correctly?",
        options: [
          "neccessary",
          "necessary",
          "necesary",
          "neccesary"
        ],
        answer: 1,
        why: "One c (collar) and two s (sleeves)."
      },
      {
        q: "What is the plural of 'potato'?",
        options: [
          "potatos",
          "potato's",
          "potatoes",
          "potatoies"
        ],
        answer: 2,
        why: "Potato adds -es."
      },
      {
        q: "Add -ly to 'happy'.",
        options: [
          "happyly",
          "happly",
          "happilly",
          "happily"
        ],
        answer: 3,
        why: "Consonant + y: change y to i, then add -ly."
      },
      {
        q: "Choose the right word: 'I have ___ sisters.'",
        options: [
          "two",
          "to",
          "too",
          "tow"
        ],
        answer: 0,
        why: "Two is the number 2."
      },
      {
        q: "Which word correctly follows the 'drop the e' rule?",
        options: [
          "hopful",
          "hoping",
          "carful",
          "usless"
        ],
        answer: 1,
        why: "Hope + ing drops the e; the others should keep it (hopeful, careful, useless)."
      }
    ],
    written: {
      prompt: "Write six sentences, each using one of these correctly: there, their, they're, your, you're, its.",
      outline: "Six sentences, each homophone used with the right meaning; sentences make sense and are punctuated."
    },
    practice: [
      {
        prompt: "Add the suffix to each word and write the new word: shine + ing, carry + ed, big + est, hope + ful, run + er.",
        outline: "shining, carried, biggest, hopeful, runner. 1 mark each."
      },
      {
        prompt: "Find and correct the eight spelling mistakes: 'On wensday we went to the libary becuase we wanted to borow some books. My freind found two intresting storys about babys animals. Their were lots of other children their.'",
        outline: "Wednesday, library, because, borrow, friend, interesting, stories, baby (or babies') animals / There were … there. Any eight correct corrections (1 mark each); 'two' is correct and should not be changed."
      }
    ],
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
      ],
      [
        "make + ing",
        "Making."
      ],
      [
        "Trick for 'separate'",
        "There is a rat in separate."
      ],
      [
        "Plural of 'tomato'",
        "Tomatoes."
      ],
      [
        "Look – Say – Cover – … ?",
        "Write – Check."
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
        body: "1. **Read the questions first**, then the passage, so you know what to look for.\n2. **Read the passage twice**: once for the gist, once carefully.\n3. Look at the **marks**: a 2-mark question usually needs two points.\n4. **Find the evidence** in the text and use your own words unless asked to quote.\n5. Answer in **full sentences**.\n\n**Question types:** finding facts (*Where did…?*), word meaning (*What does “anxious” mean?*), inference (*How do we know she was nervous?*), and opinion (*Would you like…? Why?*).\n\n**True or false questions:** find the exact sentence in the text before you decide. If the text says *most children*, a statement saying *all children* is false.\n\n**Sequencing questions** ask you to put events in order: number them in the margin of the passage as you read."
      },
      {
        title: "Writing in exam time",
        body: "Spend about **5 minutes planning**:\n\n- Read the task: is it a story, description, letter or report? Who is the audience?\n- Jot down a beginning, middle and end (or your paragraph topics).\n- Pick two or three interesting words and one simile to use.\n\nWhile writing, use **paragraphs**, vary your sentences, and keep to one tense.\n\nSave **5 minutes to check**: capital letters, full stops, spelling of common words, and that every sentence makes sense.\n\n**Choosing the right form:**\n\n| Task | Key features |\n|---|---|\n| Story | beginning, problem, ending; past tense; dialogue |\n| Description | senses, similes, organised by place or time |\n| Formal letter | addresses, date, purpose first, polite, Yours faithfully/sincerely |\n| Friendly letter | chatty, news in paragraphs, warm closing |\n| Report or notice | clear title, facts, short paragraphs or bullet points |\n\n**Use the time well:** in a 30-minute task, try 5 minutes planning, 20 minutes writing, 5 minutes checking."
      },
      {
        title: "Grammar checklist for the exam",
        body: "| Check | Quick rule |\n|---|---|\n| Capital letters | Sentence starts, names, places, days, months, I |\n| End marks | . ? ! on every sentence |\n| Commas | Lists; after an opening phrase or clause; before closing speech marks |\n| Apostrophes | Missing letters (don't) and owners (Ravi's); never plurals |\n| Agreement | Singular subject → singular verb (everyone **is**, each **has**) |\n| Tense | Keep the same tense; learn irregular verbs (went, bought, taught) |\n| Homophones | there/their/they're, your/you're, its/it's, to/too/two |\n| Word choice | Precise verbs and adjectives instead of nice, good, went, said |\n\nBefore the exam, write one sentence of your own for each row."
      },
      {
        title: "Worked examples",
        body: "> *Meena stared at the envelope on the table. Her hands trembled as she picked it up. Inside were her exam results. She took a deep breath, slowly opened it, and then let out a scream that made the cat leap off the sofa. \"I passed!\" she shouted, dancing round the room.*\n\n**1. (Finding, 1 mark) What was inside the envelope?** *Meena's exam results were inside.*\n\n**2. (Inference, 2 marks) How did Meena feel before she opened it? Give evidence.** *She felt nervous, because \"her hands trembled\" and she had to take \"a deep breath\".* (two points for two marks)\n\n**3. (Word, 1 mark) What does \"trembled\" mean?** *It means shook slightly, because she was nervous.*\n\n**4. (Inference, 2 marks) Why did Meena scream?** *She screamed with joy because she had passed. We know this because she shouted \"I passed!\" and was \"dancing round the room\".*\n\n**A 5-minute writing plan for \"The Best Day of My Life\":**\n- *Beginning:* waking up early, the trip to Le Morne beach with my cousins\n- *Middle:* learning to snorkel, seeing a turtle, losing my mask (problem)\n- *End:* a cousin finds the mask; picnic at sunset; feeling proud\n- *Words to use:* shimmering, gasped, as clear as glass"
      },
      {
        title: "Common mistakes",
        body: "- **Not matching the answer to the marks:** one point for a 2-mark question loses a mark.\n- **Copying the passage** when the question says *in your own words*.\n- **Answering from memory** of a different text, or from what you think, without evidence.\n- **Skipping the plan** in writing, so the story has no ending.\n- **Running out of time.** Keep an eye on the clock and leave 5 minutes to check.\n- **Careless slips:** missing capitals, *their/there*, and forgotten full stops are easy marks to lose."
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
      },
      {
        name: "Own words",
        note: "Explain the meaning without copying the text, unless the question asks you to quote."
      },
      {
        name: "Evidence",
        note: "A short quotation from the passage that proves your answer."
      },
      {
        name: "Checking list",
        note: "Capitals, end marks, apostrophes, homophones, tense and agreement."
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
      },
      {
        q: "Which sentence is correct?",
        options: [
          "There dog is bigger than ours.",
          "They're dog is bigger than ours.",
          "Their dog is bigger than ours.",
          "Their dog is more bigger than ours."
        ],
        answer: 2,
        why: "'Their' shows belonging and 'bigger' needs no 'more'."
      },
      {
        q: "'Each of the pupils ___ a book.'",
        options: [
          "have",
          "are having",
          "were",
          "has"
        ],
        answer: 3,
        why: "'Each' is singular, so it takes 'has'."
      },
      {
        q: "What is the best plan for a story?",
        options: [
          "Beginning, middle with a problem, and ending",
          "A list of the characters' names",
          "The last sentence only",
          "A drawing of the title"
        ],
        answer: 0,
        why: "A three-part plan gives the story a clear shape."
      },
      {
        q: "Which word for 'said' best shows that a character is frightened?",
        options: [
          "announced",
          "gasped",
          "laughed",
          "giggled"
        ],
        answer: 1,
        why: "Gasping is a sudden breath, often from fear or shock."
      },
      {
        q: "Which word is a conjunction?",
        options: [
          "quickly",
          "beautiful",
          "although",
          "under"
        ],
        answer: 2,
        why: "'Although' joins a subordinate clause to a main clause."
      },
      {
        q: "A question says 'in your own words'. What should you do?",
        options: [
          "Copy the sentence exactly",
          "Write one word only",
          "Draw a picture",
          "Explain the meaning without copying the text"
        ],
        answer: 3,
        why: "Own words show that you understood."
      }
    ],
    written: {
      prompt: "In 30 minutes, write a story called 'The Lost Key'. Spend 5 minutes on a plan first (write it down), then write about 150–200 words, then check your work.",
      outline: "A written plan; story with a clear beginning, problem and ending; paragraphs; varied sentences and at least one simile; mostly accurate spelling and punctuation."
    },
    practice: [
      {
        prompt: "Correct the mistakes in these sentences: (a) me and my brother goes to school by bus (b) the teacher gived us are homework (c) its raining so we cant play outside",
        outline: "(a) My brother and I go to school by bus. (b) The teacher gave us our homework. (c) It's raining, so we can't play outside. Marks for each corrected error: capitals, I, agreement, irregular past, our, apostrophes, comma, full stops."
      },
      {
        prompt: "Write a formal letter (about 150 words) to your head teacher asking for a reading corner in your classroom. Write your plan first, then the letter, then check it using the grammar checklist.",
        outline: "A written plan; formal layout (addresses, date, greeting, Yours sincerely or faithfully to match); purpose in the first paragraph; two or three reasons in paragraphs; polite request; no contractions; accurate spelling and punctuation; about 150 words."
      }
    ],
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
      ],
      [
        "Answering a 2-mark inference question",
        "Make two points, each with evidence."
      ],
      [
        "'Each' takes has or have?",
        "Has."
      ],
      [
        "Last 5 minutes of the exam?",
        "Check capitals, full stops, spelling and homophones."
      ],
      [
        "What is evidence?",
        "A short quotation that proves your answer."
      ]
    ]
  }
];
