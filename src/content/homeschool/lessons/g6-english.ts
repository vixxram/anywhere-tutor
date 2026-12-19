import type { HsLesson } from "../types";

// Grade 6 English: the units of the year plan not already in grade-6.ts.

export const g6English: HsLesson[] = [
  {
    id: "sentences",
    grade: 6,
    title: "Sentences: simple, compound and complex",
    summary: "What makes a complete sentence, and how to join ideas with conjunctions to make writing flow.",
    sections: [
      {
        title: "Simple and compound sentences",
        body: "A **sentence** has a **subject** (who or what) and a **verb** (the action or state), and makes complete sense.\n\n- **Simple sentence:** one main clause. *The cyclone passed in the night.*\n- **Compound sentence:** two main clauses joined by **and, but, or, so**. *The wind howled, **but** our house stayed safe.*\n\nEach clause in a compound sentence could stand alone as a sentence.\n\nA **fragment** is not a sentence: *Because the road was flooded.* It needs another clause.",
      },
      {
        title: "Complex sentences",
        body: "A **complex sentence** has a main clause and a **subordinate clause** that cannot stand alone. Subordinate clauses often start with **because, when, although, if, after, while, since, until**.\n\n- *We stayed indoors **because the warning was class 3**.*\n- ***Although it was raining**, the match went on.*\n\nWhen the subordinate clause comes first, put a **comma** after it.\n\n**Why it matters:** mixing short and long sentences makes your writing more interesting. A short sentence after long ones adds punch. *Then the lights went out.*",
      },
    ],
    facts: [
      { name: "Sentence", note: "Has a subject and a verb and makes complete sense." },
      { name: "Compound sentence", note: "Two main clauses joined by and, but, or, so." },
      { name: "Complex sentence", note: "A main clause plus a subordinate clause (because, when, although, if…)." },
    ],
    quiz: [
      { q: "Which is a complete sentence?", options: ["After the storm.", "The children played on the beach.", "Running down the hill.", "Because it was late."], answer: 1, why: "It has a subject (the children) and a verb (played) and makes sense alone." },
      { q: "Which word joins two main clauses in a compound sentence?", options: ["because", "although", "but", "when"], answer: 2, why: "And, but, or and so join main clauses; the others start subordinate clauses." },
      { q: "Find the subordinate clause: 'When the bell rang, we ran outside.'", options: ["we ran outside", "When the bell rang", "the bell", "ran outside"], answer: 1, why: "'When the bell rang' cannot stand alone." },
      { q: "Where does the comma go? 'If you finish early you may read.'", options: ["After 'If'", "After 'early'", "After 'may'", "No comma needed"], answer: 1, why: "Put a comma after a subordinate clause that comes first: 'If you finish early, you may read.'" },
    ],
    written: {
      prompt: "Write a short paragraph (5–6 sentences) about a rainy day. Use at least one simple, one compound and one complex sentence, and underline each type.",
      outline: "Paragraph on topic; one simple sentence; one compound with and/but/or/so; one complex with a subordinating conjunction and correct comma if it comes first; sentences correctly punctuated.",
    },
    cards: [
      ["Two parts every sentence needs?", "A subject and a verb."],
      ["Four joining words for compound sentences?", "And, but, or, so."],
      ["Example of a subordinating conjunction?", "Because, when, although, if, after, while…"],
    ],
  },
  {
    id: "vocabulary",
    grade: 6,
    title: "Building vocabulary: synonyms, antonyms and word families",
    summary: "Choosing better words, finding opposites, and using prefixes and suffixes to understand new words.",
    sections: [
      {
        title: "Synonyms and antonyms",
        body: "**Synonyms** are words with similar meanings: *big, large, huge, enormous*. They help you avoid repeating the same word and choose the most exact one.\n\n*The wave was **big*** → *The wave was **enormous***.\n\n**Antonyms** are opposites: *ancient – modern*, *generous – mean*, *arrive – depart*.\n\nTip: synonyms are rarely identical. *Thin*, *slim* and *skinny* all mean not fat, but *slim* sounds positive and *skinny* can sound unkind.",
      },
      {
        title: "Prefixes, suffixes and word families",
        body: "A **prefix** goes at the start and changes the meaning:\n\n- **un-**, **dis-**, **im-**, **in-** mean *not*: unhappy, disagree, impossible, incorrect\n- **re-** means *again*: rewrite\n- **pre-** means *before*: preview\n\nA **suffix** goes at the end and often changes the word class:\n\n- **-ful**, **-less**: hopeful, hopeless (adjectives)\n- **-ness**, **-ment**: kindness, enjoyment (nouns)\n- **-ly**: quickly (adverb)\n\nA **word family** shares a root: *act, actor, action, active, react*. Knowing the root helps you guess new words.",
      },
    ],
    facts: [
      { name: "Synonym", note: "A word with a similar meaning." },
      { name: "Antonym", note: "A word with the opposite meaning." },
      { name: "Prefix and suffix", note: "A prefix is added at the start, a suffix at the end, to make new words." },
    ],
    quiz: [
      { q: "Which is a synonym of 'tiny'?", options: ["huge", "minute", "wide", "tall"], answer: 1, why: "Minute (my-NEWT) means very small." },
      { q: "What is the antonym of 'generous'?", options: ["kind", "selfish", "rich", "happy"], answer: 1, why: "Generous means happy to give; selfish is the opposite." },
      { q: "Which prefix makes 'possible' mean 'not possible'?", options: ["un-", "dis-", "im-", "re-"], answer: 2, why: "Impossible." },
      { q: "Which word is a noun made with a suffix?", options: ["careful", "happiness", "quickly", "unkind"], answer: 1, why: "Happy + -ness = happiness, a noun." },
    ],
    written: {
      prompt: "Rewrite these sentences using better words for the underlined ones: 'It was a nice day. We went to a nice beach and ate nice food. Then we walked a lot and felt tired.'",
      outline: "Replaces each 'nice' with a precise synonym (sunny/beautiful, sandy/quiet, delicious), improves 'a lot' (for hours/miles) and 'tired' (exhausted, worn out). Sentences still make sense.",
    },
    cards: [
      ["Synonym of 'angry'?", "Furious, cross, annoyed."],
      ["Meaning of the prefix 're-'?", "Again."],
      ["Make an adverb from 'careful'", "Carefully."],
    ],
  },
  {
    id: "tenses-g6",
    grade: 6,
    title: "Verb tenses and subject–verb agreement",
    summary: "Using past, present and future tenses correctly and making the verb agree with its subject.",
    sections: [
      {
        title: "The main tenses",
        body: "| Tense | Example |\n|---|---|\n| Simple present | She **walks** to school. |\n| Present continuous | She **is walking** to school. |\n| Simple past | She **walked** to school. |\n| Past continuous | She **was walking** to school. |\n| Present perfect | She **has walked** to school. |\n| Future | She **will walk** to school. |\n\n**Irregular past forms** must be learned: go → went, see → saw, take → took, write → wrote, buy → bought, eat → ate.\n\nKeep the **same tense** through a story unless the time really changes.",
      },
      {
        title: "Subject–verb agreement",
        body: "A singular subject takes a singular verb; a plural subject takes a plural verb.\n\n- *The dog **barks**.* / *The dogs **bark**.*\n- *My brother **is** late.* / *My brothers **are** late.*\n\n**Tricky cases:**\n- *Everyone, each, nobody* are singular: *Everyone **is** here.*\n- Ignore the words between subject and verb: *The box of mangoes **is** heavy* (the box is heavy).\n- Two subjects joined by *and* are plural: *Ravi and Mia **are** friends.*",
      },
    ],
    facts: [
      { name: "Simple past", note: "A finished action: walked, went, saw." },
      { name: "Present perfect", note: "Has/have + past participle: has eaten, have gone." },
      { name: "Agreement", note: "Singular subject, singular verb; plural subject, plural verb." },
    ],
    quiz: [
      { q: "Choose the past tense: 'Yesterday we ___ to Grand Baie.'", options: ["go", "goes", "went", "going"], answer: 2, why: "Go is irregular; its past tense is went." },
      { q: "Which is correct?", options: ["The children was happy.", "The children were happy.", "The children is happy.", "The children be happy."], answer: 1, why: "Children is plural, so 'were'." },
      { q: "'Everyone ___ invited.'", options: ["are", "were", "is", "be"], answer: 2, why: "Everyone is singular." },
      { q: "Which sentence is in the present perfect?", options: ["I ate lunch.", "I have eaten lunch.", "I will eat lunch.", "I am eating lunch."], answer: 1, why: "Have + past participle (eaten)." },
    ],
    written: {
      prompt: "Correct the verbs in this paragraph: 'Last Sunday my family go to the market. My mother buy vegetables and my sisters looks at the clothes. Everyone were happy.'",
      outline: "went; bought; look; was. All four errors corrected; past tense kept consistent.",
    },
    cards: [
      ["Past tense of 'take'?", "Took."],
      ["Is 'each' singular or plural?", "Singular."],
      ["Present continuous of 'read' (he)?", "He is reading."],
    ],
  },
  {
    id: "descriptive-writing",
    grade: 6,
    title: "Describing people and places",
    summary: "Painting pictures with words using the senses, precise adjectives and comparisons.",
    sections: [
      {
        title: "Using the five senses",
        body: "Good description lets the reader **see, hear, smell, taste and feel** the scene.\n\n*At Port Louis market, the air smelled of ripe pineapples and frying gato piment. Sellers shouted prices over the hum of the crowd, and the floor was slippery under my sandals.*\n\nPlan with a **senses grid**: write two or three details for each sense before you start.\n\nUse **precise nouns and verbs**: not *a bird went*, but *a mynah hopped*.",
      },
      {
        title: "Adjectives, similes and metaphors",
        body: "Choose adjectives that add something new: *the **cracked**, **sun-faded** door*. Two strong adjectives are better than five weak ones.\n\nA **simile** compares using *like* or *as*: *The sea was **as smooth as glass**.*\n\nA **metaphor** says one thing *is* another: *The lagoon **was a sheet of turquoise silk**.*\n\nWhen describing a **person**, mix appearance with character and actions: *Grandpa's hands, rough as tree bark, moved gently as he tied my laces.*",
      },
    ],
    facts: [
      { name: "Senses", note: "Sight, sound, smell, taste, touch: use several in a description." },
      { name: "Simile", note: "A comparison using like or as." },
      { name: "Metaphor", note: "Says one thing is another, without like or as." },
    ],
    quiz: [
      { q: "Which is a simile?", options: ["The moon was a lantern.", "The moon shone brightly.", "The moon was like a silver coin.", "The moon rose."], answer: 2, why: "It compares using 'like'." },
      { q: "Which sentence uses the sense of smell?", options: ["The waves crashed.", "The bread was golden.", "The kitchen smelled of cinnamon.", "The sand was hot."], answer: 2, why: "Smelled of cinnamon." },
      { q: "Which verb is most precise?", options: ["went", "moved", "dashed", "got"], answer: 2, why: "'Dashed' shows exactly how someone moved." },
      { q: "'Her voice was music' is…", options: ["a simile", "a metaphor", "an antonym", "a question"], answer: 1, why: "It says her voice is music, without like or as." },
    ],
    written: {
      prompt: "Describe a place in Mauritius you know well (a beach, market, garden or street) in about 120 words. Use at least three senses, one simile and one metaphor.",
      outline: "Clear sense of place; details from at least three senses; one correct simile; one correct metaphor; varied sentences; accurate spelling and punctuation.",
    },
    cards: [
      ["Simile or metaphor: 'as brave as a lion'?", "Simile."],
      ["Why use the senses?", "So the reader can imagine being there."],
      ["Better than 'said'?", "Whispered, shouted, muttered, explained…"],
    ],
  },
  {
    id: "letters-g6",
    grade: 6,
    title: "Writing letters and messages",
    summary: "The layout and tone of friendly and formal letters, emails and short notes.",
    sections: [
      {
        title: "Friendly letters and messages",
        body: "A **friendly (informal) letter** goes to someone you know well.\n\n- Your address and the date at the top right\n- Greeting: *Dear Leena,*\n- Opening: ask how they are, or answer their news\n- Paragraphs: one idea each\n- Closing: *See you soon,* / *Love,* then your name\n\nThe tone can be chatty, with contractions (*I'm, can't*).\n\nA **short message or note** gives only what the reader needs: who, what, when, where. *Mum, I've gone to Priya's to do homework. Back by 5 pm. Kavi*",
      },
      {
        title: "Formal letters",
        body: "A **formal letter** goes to someone you do not know, or about an official matter.\n\n- Your address, the date, then the receiver's title and address\n- Greeting: *Dear Sir/Madam,* or *Dear Mrs Ramsamy,*\n- First paragraph: why you are writing\n- Middle paragraphs: details\n- Last paragraph: what you would like to happen\n- Closing: *Yours faithfully,* (Sir/Madam) or *Yours sincerely,* (named person)\n\nUse full forms (*I am*, not *I'm*) and polite words (*I would be grateful if…*).",
      },
    ],
    facts: [
      { name: "Yours faithfully", note: "Ends a formal letter that began Dear Sir/Madam." },
      { name: "Yours sincerely", note: "Ends a formal letter to a named person." },
      { name: "Informal tone", note: "Chatty, may use contractions; formal tone is polite and uses full forms." },
    ],
    quiz: [
      { q: "A letter begins 'Dear Sir/Madam'. How should it end?", options: ["Love,", "Yours faithfully,", "See you,", "Yours sincerely,"], answer: 1, why: "Dear Sir/Madam goes with Yours faithfully." },
      { q: "Which belongs in a formal letter?", options: ["Hiya!", "I'm writing to say…", "I am writing to complain about…", "Cheers,"], answer: 2, why: "Formal letters use full forms and a clear purpose." },
      { q: "What should the first paragraph of a formal letter do?", options: ["Say goodbye", "Explain why you are writing", "Tell a joke", "List your hobbies"], answer: 1, why: "State the purpose first." },
      { q: "Which detail is LEAST needed in a short note?", options: ["Where you are", "When you will be back", "Your favourite colour", "Who it is from"], answer: 2, why: "A note gives only what the reader needs." },
    ],
    written: {
      prompt: "Write a formal letter to the manager of your local library asking if the library could open on Saturday afternoons. Give two reasons.",
      outline: "Formal layout (addresses, date, Dear Sir/Madam), purpose in paragraph 1, two clear reasons, polite request, Yours faithfully and name; no contractions.",
    },
    cards: [
      ["'Dear Mrs Patel' ends with…", "Yours sincerely."],
      ["Contractions in formal letters?", "Avoid them: write I am, not I'm."],
      ["Four things a short note gives?", "Who, what, when, where."],
    ],
  },
  {
    id: "poems-g6",
    grade: 6,
    title: "Enjoying poems",
    summary: "Reading poems aloud, spotting rhyme, rhythm and imagery, and saying how a poem makes you feel.",
    sections: [
      {
        title: "How poems work",
        body: "Poems are written in **lines** grouped into **stanzas** (verses).\n\n- **Rhyme:** words that end with the same sound (*sea / free*).\n- **Rhythm:** the beat you hear when you read aloud.\n- **Repetition:** repeating a word or line for effect.\n- **Alliteration:** words close together starting with the same sound: *silver sand slipping*.\n- **Onomatopoeia:** words that sound like their meaning: *splash, crackle, buzz*.\n\nAlways **read a poem aloud** at least twice before answering questions about it.",
      },
      {
        title: "Talking about a poem",
        body: "Use the **What – How – Why** method:\n\n1. **What** is the poem about? (the subject and the mood)\n2. **How** does the poet show it? (a word, image or sound you can quote)\n3. **Why** does it work? (the effect on the reader)\n\n*The poem is about a cyclone. The poet uses onomatopoeia, “the wind went whoosh and roar”, which makes the storm sound loud and frightening.*\n\nThe **mood** is the feeling: calm, joyful, sad, tense, mysterious.",
      },
    ],
    facts: [
      { name: "Stanza", note: "A group of lines in a poem, like a paragraph." },
      { name: "Alliteration", note: "Nearby words that start with the same sound." },
      { name: "Onomatopoeia", note: "A word that sounds like what it means: splash, buzz." },
    ],
    quiz: [
      { q: "Which is an example of alliteration?", options: ["The sun set.", "Busy bees buzzed by.", "It went bang.", "The sky was blue."], answer: 1, why: "Busy, bees, buzzed and by all begin with b." },
      { q: "Which word is onomatopoeia?", options: ["happy", "sizzle", "mountain", "slowly"], answer: 1, why: "Sizzle sounds like the noise it describes." },
      { q: "What is a group of lines in a poem called?", options: ["A chapter", "A stanza", "A paragraph", "A rhyme"], answer: 1, why: "Poems are organised into stanzas." },
      { q: "The 'mood' of a poem is…", options: ["its title", "the number of lines", "the feeling it creates", "the poet's name"], answer: 2, why: "Mood is the feeling or atmosphere." },
    ],
    written: {
      prompt: "Write a poem of two or three stanzas about the sea or the rain. Use at least one example each of rhyme, alliteration and onomatopoeia. Then write two sentences explaining the mood you wanted.",
      outline: "Poem in stanzas on the topic; at least one rhyme, one alliteration, one onomatopoeia; two sentences naming and explaining the mood.",
    },
    cards: [
      ["What – How – Why stands for…", "What it's about, how the poet shows it, why it works."],
      ["Example of onomatopoeia?", "Splash, crash, hiss, buzz."],
      ["Mood words?", "Calm, joyful, sad, tense, mysterious."],
    ],
  },
  {
    id: "spelling-rules",
    grade: 6,
    title: "Spelling rules and common mistakes",
    summary: "Useful spelling patterns, plurals and the homophones that catch everyone out.",
    sections: [
      {
        title: "Patterns and plurals",
        body: "**i before e except after c** (when the sound is *ee*): believe, field, receive, ceiling. Watch out for exceptions: *seize, weird*.\n\n**Plurals:**\n- most words add **-s**: books\n- words ending s, x, ch, sh add **-es**: boxes, churches\n- consonant + y → **-ies**: baby → babies; but vowel + y adds -s: day → days\n- many -f/-fe words → **-ves**: leaf → leaves, knife → knives\n- irregular: child → children, mouse → mice, tooth → teeth\n\n**Doubling:** short vowel + one consonant doubles before -ing/-ed: run → running, stop → stopped.",
      },
      {
        title: "Homophones",
        body: "Homophones sound the same but are spelled differently.\n\n- **there** (place) / **their** (belongs to them) / **they're** (they are)\n- **your** (belongs to you) / **you're** (you are)\n- **its** (belongs to it) / **it's** (it is)\n- **to** / **too** (also, or more than enough) / **two** (2)\n- **where** (place) / **wear** (clothes) / **were** (past of are)\n\nTest: if you can say *it is* or *they are* instead, use the apostrophe form.",
      },
    ],
    facts: [
      { name: "Consonant + y plural", note: "Change y to i and add -es: city → cities." },
      { name: "Its / it's", note: "Its = belonging to it; it's = it is." },
      { name: "There / their / they're", note: "Place / belonging to them / they are." },
    ],
    quiz: [
      { q: "What is the plural of 'lady'?", options: ["ladys", "ladies", "ladyes", "ladis"], answer: 1, why: "Consonant + y → ies." },
      { q: "Choose: '___ going to the beach.'", options: ["Their", "There", "They're", "Thier"], answer: 2, why: "They're = they are." },
      { q: "Which is spelled correctly?", options: ["recieve", "receive", "receeve", "receve"], answer: 1, why: "After c, e comes before i." },
      { q: "Choose: 'The cat licked ___ paw.'", options: ["it's", "its", "its'", "it is"], answer: 1, why: "Its = belonging to it." },
    ],
    written: {
      prompt: "Write six sentences, each using one of these correctly: there, their, they're, your, you're, its.",
      outline: "Six sentences, each homophone used with the right meaning; sentences make sense and are punctuated.",
    },
    cards: [
      ["Plural of 'knife'?", "Knives."],
      ["you're = ?", "You are."],
      ["Spell the -ing form of 'swim'", "Swimming."],
    ],
  },
  {
    id: "psac-revision-english",
    grade: 6,
    title: "PSAC revision: reading and writing",
    summary: "How to answer comprehension questions well and plan a strong piece of writing in exam time.",
    sections: [
      {
        title: "Comprehension in the exam",
        body: "1. **Read the questions first**, then the passage, so you know what to look for.\n2. **Read the passage twice**: once for the gist, once carefully.\n3. Look at the **marks**: a 2-mark question usually needs two points.\n4. **Find the evidence** in the text and use your own words unless asked to quote.\n5. Answer in **full sentences**.\n\n**Question types:** finding facts (*Where did…?*), word meaning (*What does “anxious” mean?*), inference (*How do we know she was nervous?*), and opinion (*Would you like…? Why?*).",
      },
      {
        title: "Writing in exam time",
        body: "Spend about **5 minutes planning**:\n\n- Read the task: is it a story, description, letter or report? Who is the audience?\n- Jot down a beginning, middle and end (or your paragraph topics).\n- Pick two or three interesting words and one simile to use.\n\nWhile writing, use **paragraphs**, vary your sentences, and keep to one tense.\n\nSave **5 minutes to check**: capital letters, full stops, spelling of common words, and that every sentence makes sense.",
      },
    ],
    facts: [
      { name: "Marks guide answers", note: "A 2-mark question usually needs two points." },
      { name: "Inference", note: "Working out what is meant but not stated, using clues in the text." },
      { name: "Plan, write, check", note: "About 5 minutes planning and 5 minutes checking." },
    ],
    quiz: [
      { q: "What should you do before reading the passage?", options: ["Write the answers", "Read the questions", "Count the words", "Check spelling"], answer: 1, why: "Then you know what to look for." },
      { q: "'How do we know Tom was scared?' is a… question", options: ["fact-finding", "inference", "spelling", "opinion"], answer: 1, why: "You must work it out from clues such as his actions." },
      { q: "A question is worth 3 marks. How many points should you make?", options: ["1", "2", "3", "6"], answer: 2, why: "Usually one point per mark." },
      { q: "What is the best use of the last 5 minutes?", options: ["Start a new story", "Check punctuation and spelling", "Draw a picture", "Rewrite the title"], answer: 1, why: "Checking catches easy mistakes." },
    ],
    written: {
      prompt: "In 30 minutes, write a story called 'The Lost Key'. Spend 5 minutes on a plan first (write it down), then write about 150–200 words, then check your work.",
      outline: "A written plan; story with a clear beginning, problem and ending; paragraphs; varied sentences and at least one simile; mostly accurate spelling and punctuation.",
    },
    cards: [
      ["Read the questions or the passage first?", "The questions."],
      ["What is inference?", "Working out what is meant from clues."],
      ["Three steps for exam writing?", "Plan, write, check."],
    ],
  },
];
