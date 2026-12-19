import type { HsStage } from "./types";

// Grades 7 to 9, lower secondary, ages 12 to 15. Leads to the National Certificate of
// Education (NCE) at the end of Grade 9.

export const lowerSecondary: HsStage = {
  id: "lower-secondary",
  name: "Lower secondary",
  ages: "12–15",
  grades: [7, 8, 9],
  milestone: "National Certificate of Education (NCE) at the end of Grade 9",
  intro: "The first three years of secondary school: algebra and geometry, confident writing in English and French, the building blocks of science, and how the Earth and our economy work.",
  subjects: [
    {
      id: "maths",
      lessons: [
        {
          id: "algebra-basics",
          grade: 7,
          title: "Algebra: expressions and simplifying",
          summary: "Using letters for numbers, collecting like terms, substituting values and expanding brackets.",
          sections: [
            {
              title: "Letters for numbers",
              body: "In algebra a letter stands for a number we do not know or that can change.\n\n- 3x means 3 × x\n- x² means x × x\n- a/2 means a ÷ 2\n\nAn **expression** is a group of terms, like 4x + 3y − 2. **Like terms** have the same letters and powers: 4x and 7x are like terms; 4x and 4y are not.\n\n**Simplify** by collecting like terms: 5a + 3b − 2a + b = **3a + 4b**.",
            },
            {
              title: "Substituting and expanding",
              body: "**Substitute** means put a number in place of a letter. If x = 4: 3x + 5 = 3 × 4 + 5 = **17**.\n\nRemember the order of operations (**BODMAS**: Brackets, Orders, Division and Multiplication, Addition and Subtraction).\n\n**Expanding brackets**: multiply every term inside by the term outside.\n\n- 3(x + 4) = 3x + 12\n- 2(5y − 1) = 10y − 2\n- −(a − 3) = −a + 3",
            },
          ],
          facts: [
            { name: "Like terms", note: "Terms with exactly the same letters and powers, e.g. 4x and −2x." },
            { name: "BODMAS", note: "Brackets, Orders, Division/Multiplication, Addition/Subtraction." },
            { name: "Expanding", note: "Multiply each term inside the bracket by the term outside: a(b + c) = ab + ac." },
          ],
          quiz: [
            { q: "Simplify 6x + 2y − 4x + 5y", options: ["2x + 7y", "10x + 7y", "2x + 3y", "9xy"], answer: 0, why: "6x − 4x = 2x and 2y + 5y = 7y." },
            { q: "If a = 3, what is 4a − 5?", options: ["7", "17", "−1", "12"], answer: 0, why: "4 × 3 − 5 = 12 − 5 = 7." },
            { q: "Expand 5(2x − 3)", options: ["10x − 3", "10x − 15", "7x − 8", "10x + 15"], answer: 1, why: "5 × 2x = 10x and 5 × −3 = −15." },
            { q: "Which pair are like terms?", options: ["3x and 3y", "x² and x", "5ab and −2ab", "4 and 4x"], answer: 2, why: "Both have exactly ab." },
          ],
          written: {
            prompt: "A rectangle has length (2x + 3) cm and width x cm. Write and simplify an expression for its perimeter. Then find the perimeter when x = 5.",
            outline: "Perimeter = 2(2x + 3) + 2x = 4x + 6 + 2x = 6x + 6. When x = 5: 6 × 5 + 6 = 36 cm. Working and units shown.",
          },
          cards: [
            ["What are like terms?", "Terms with the same letters and powers."],
            ["Expand 4(x + 2)", "4x + 8"],
            ["What does x² mean?", "x × x"],
          ],
        },
        {
          id: "linear-equations",
          grade: 8,
          title: "Solving linear equations",
          summary: "Balancing both sides to solve equations, including unknowns on both sides and brackets.",
          sections: [
            {
              title: "Keep it balanced",
              body: "An **equation** says two things are equal. To solve it, find the value of the letter. Whatever you do to one side, **do the same to the other**.\n\n**Example:** 3x + 5 = 20\n- Subtract 5 from both sides: 3x = 15\n- Divide both sides by 3: **x = 5**\n- Check: 3 × 5 + 5 = 20 ✓",
            },
            {
              title: "Harder equations",
              body: "**Unknowns on both sides:** 5x − 4 = 2x + 11\n- Subtract 2x: 3x − 4 = 11\n- Add 4: 3x = 15\n- **x = 5**\n\n**With brackets:** 2(x + 3) = 18\n- Expand: 2x + 6 = 18\n- 2x = 12, **x = 6**\n\n**Word problems:** turn the words into an equation. *I think of a number, double it and add 7. The answer is 31.* 2n + 7 = 31, so 2n = 24 and **n = 12**.",
            },
          ],
          facts: [
            { name: "Balancing", note: "Do the same operation to both sides of an equation." },
            { name: "Inverse operations", note: "Undo + with −, × with ÷, and the other way round." },
            { name: "Check", note: "Substitute the answer back into the original equation." },
          ],
          quiz: [
            { q: "Solve x − 7 = 12", options: ["5", "19", "−5", "84"], answer: 1, why: "Add 7 to both sides: x = 19." },
            { q: "Solve 4x = 28", options: ["24", "32", "7", "112"], answer: 2, why: "Divide both sides by 4." },
            { q: "Solve 2x + 9 = 3", options: ["−3", "3", "6", "−6"], answer: 0, why: "2x = −6, so x = −3." },
            { q: "Solve 3(x − 2) = 15", options: ["3", "5", "7", "17/3"], answer: 2, why: "3x − 6 = 15, 3x = 21, x = 7." },
          ],
          written: {
            prompt: "Aisha is 3 years older than her brother. The sum of their ages is 25. Write an equation and solve it to find both ages.",
            outline: "Let brother = b. b + (b + 3) = 25 → 2b + 3 = 25 → 2b = 22 → b = 11. Aisha is 14. Equation stated, steps shown, both ages given and checked.",
          },
          cards: [
            ["Golden rule of equations", "Do the same to both sides."],
            ["Solve 5x = 35", "x = 7"],
            ["How do you check a solution?", "Substitute it back into the equation."],
          ],
        },
        {
          id: "ratio-proportion",
          grade: 7,
          title: "Ratio and proportion",
          summary: "Simplifying ratios, sharing in a ratio, and direct proportion with the unitary method.",
          sections: [
            {
              title: "Ratio",
              body: "A **ratio** compares quantities. If a class has 12 boys and 18 girls, the ratio of boys to girls is 12 : 18, which simplifies (÷6) to **2 : 3**.\n\n**Sharing in a ratio:** Share Rs 500 between Ali and Bea in the ratio 2 : 3.\n- Total parts: 2 + 3 = 5\n- One part: 500 ÷ 5 = Rs 100\n- Ali gets 2 × 100 = **Rs 200**, Bea gets 3 × 100 = **Rs 300**.",
            },
            {
              title: "Direct proportion",
              body: "Two quantities are in **direct proportion** when one doubles, the other doubles.\n\n**Unitary method:** find the value of **one**, then multiply.\n\n*5 pens cost Rs 75. How much do 8 pens cost?*\n- 1 pen: 75 ÷ 5 = Rs 15\n- 8 pens: 8 × 15 = **Rs 120**\n\nRecipes, maps and currency exchange all use proportion.",
            },
          ],
          facts: [
            { name: "Simplifying a ratio", note: "Divide all parts by their highest common factor." },
            { name: "Sharing in a ratio", note: "Add the parts, find one part, multiply." },
            { name: "Unitary method", note: "Find the value of one, then multiply." },
          ],
          quiz: [
            { q: "Simplify 15 : 25", options: ["3 : 5", "5 : 3", "1 : 2", "15 : 5"], answer: 0, why: "Divide both by 5." },
            { q: "Share 60 in the ratio 1 : 2", options: ["20 and 40", "30 and 30", "10 and 50", "15 and 45"], answer: 0, why: "3 parts, 20 each: 20 and 40." },
            { q: "3 mangoes cost Rs 45. What do 7 cost?", options: ["Rs 90", "Rs 105", "Rs 115", "Rs 135"], answer: 1, why: "One costs Rs 15; 7 × 15 = 105." },
            { q: "A recipe for 4 people uses 200 g of rice. For 6 people use:", options: ["250 g", "300 g", "400 g", "600 g"], answer: 1, why: "50 g per person × 6 = 300 g." },
          ],
          written: {
            prompt: "To make 12 gâteaux piments you need 150 g of split peas. How much do you need for 30 gâteaux piments? Show your method.",
            outline: "One gâteau: 150 ÷ 12 = 12.5 g. 30 × 12.5 = 375 g. Or scale factor 30/12 = 2.5, 150 × 2.5 = 375 g. Method and units shown.",
          },
          cards: [
            ["Share Rs 100 in ratio 3 : 2", "Rs 60 and Rs 40."],
            ["What is the unitary method?", "Find the value of one, then multiply."],
            ["Direct proportion means ...", "When one quantity doubles, so does the other."],
          ],
        },
        {
          id: "pythagoras",
          grade: 9,
          title: "Angles, triangles and Pythagoras' theorem",
          summary: "Angle facts, angles in polygons, and finding missing sides in right-angled triangles.",
          sections: [
            {
              title: "Angle facts",
              body: "- Angles on a **straight line** add up to **180°**.\n- Angles **around a point** add up to **360°**.\n- **Vertically opposite** angles are equal.\n- Angles in a **triangle** add up to **180°**; in a **quadrilateral**, **360°**.\n- With **parallel lines**, alternate angles are equal (Z shape) and corresponding angles are equal (F shape).\n\nSum of interior angles of a polygon with n sides: **(n − 2) × 180°**.",
            },
            {
              title: "Pythagoras' theorem",
              body: "In a **right-angled triangle**, the longest side (opposite the right angle) is the **hypotenuse**, c.\n\n**a² + b² = c²**\n\n**Finding the hypotenuse:** a = 6, b = 8. c² = 36 + 64 = 100, so **c = 10**.\n\n**Finding a shorter side:** c = 13, a = 5. b² = 169 − 25 = 144, so **b = 12**.\n\nAlways check: the hypotenuse must be the longest side.",
            },
          ],
          facts: [
            { name: "Angles in a triangle", note: "Add up to 180°." },
            { name: "Interior angles of a polygon", note: "(n − 2) × 180°." },
            { name: "Pythagoras' theorem", note: "In a right-angled triangle, a² + b² = c², where c is the hypotenuse." },
          ],
          quiz: [
            { q: "Two angles of a triangle are 50° and 70°. The third is:", options: ["50°", "60°", "70°", "80°"], answer: 1, why: "180 − 50 − 70 = 60." },
            { q: "Sum of interior angles of a hexagon (6 sides):", options: ["360°", "540°", "720°", "1080°"], answer: 2, why: "(6 − 2) × 180 = 720°." },
            { q: "Right-angled triangle with sides 3 and 4. Hypotenuse?", options: ["5", "7", "12", "25"], answer: 0, why: "9 + 16 = 25, √25 = 5." },
            { q: "Hypotenuse 10, one side 6. Other side?", options: ["4", "8", "16", "64"], answer: 1, why: "100 − 36 = 64, √64 = 8." },
          ],
          written: {
            prompt: "A 5 m ladder leans against a wall. Its foot is 1.4 m from the wall. How high up the wall does it reach? Give your answer to 1 decimal place and show your working.",
            outline: "Hypotenuse 5, base 1.4. h² = 25 − 1.96 = 23.04. h = 4.8 m. Pythagoras stated, working shown, units.",
          },
          cards: [
            ["Pythagoras' theorem", "a² + b² = c² (c is the hypotenuse)."],
            ["Angles on a straight line", "Add up to 180°."],
            ["Interior angles of a quadrilateral", "360°."],
          ],
        },
      ],
    },
    {
      id: "english",
      lessons: [
        {
          id: "tenses",
          grade: 7,
          title: "Verb tenses: past, present and future",
          summary: "Simple, continuous and perfect tenses, and keeping tenses consistent in writing.",
          sections: [
            {
              title: "The main tenses",
              body: "| | Simple | Continuous | Perfect |\n|---|---|---|---|\n| Present | I walk | I am walking | I have walked |\n| Past | I walked | I was walking | I had walked |\n| Future | I will walk | I will be walking | I will have walked |\n\n- **Simple**: habits and facts. *The sun rises in the east.*\n- **Continuous**: actions in progress. *She was reading when the phone rang.*\n- **Perfect**: actions completed before another time. *By noon, we had finished.*",
            },
            {
              title: "Irregular verbs and consistency",
              body: "Many common verbs are **irregular** in the past: go → went → gone; see → saw → seen; write → wrote → written; take → took → taken; begin → began → begun.\n\nKeep your **tense consistent**. If a story starts in the past, stay in the past unless there is a reason to change.\n\n✗ *He opened the door and sees a dog.*\n✓ *He opened the door and saw a dog.*",
            },
          ],
          facts: [
            { name: "Present perfect", note: "have/has + past participle: I have eaten." },
            { name: "Past continuous", note: "was/were + -ing: They were playing." },
            { name: "Tense consistency", note: "Do not switch tense without a reason." },
          ],
          quiz: [
            { q: "Which is the past continuous?", options: ["I ate", "I was eating", "I have eaten", "I eat"], answer: 1, why: "was + -ing." },
            { q: "Past tense of “begin”:", options: ["begun", "beginned", "began", "begin"], answer: 2, why: "begin → began → begun." },
            { q: "Choose the correct sentence:", options: ["She has went home.", "She has gone home.", "She have gone home.", "She gone home."], answer: 1, why: "has + past participle gone." },
            { q: "“By 2030, I will have finished school” is:", options: ["future perfect", "past simple", "present continuous", "future simple"], answer: 0, why: "will have + past participle." },
          ],
          written: {
            prompt: "Write a paragraph (about 100 words) about what you did last weekend, what you are doing now, and what you will do next holiday. Use at least five different tenses correctly.",
            outline: "Paragraph uses past simple, past continuous or perfect, present continuous, future forms correctly; irregular verbs correct; tenses consistent within each part.",
          },
          cards: [
            ["Present perfect of “see” with she", "She has seen."],
            ["go → ? → ?", "go, went, gone."],
            ["When do we use the continuous?", "For actions in progress."],
          ],
        },
        {
          id: "active-passive",
          grade: 8,
          title: "Active and passive voice; reported speech",
          summary: "Turning active sentences into the passive, and direct speech into reported speech.",
          sections: [
            {
              title: "Active and passive",
              body: "**Active**: the subject does the action. *The cat chased the mouse.*\n**Passive**: the subject receives the action. *The mouse* ***was chased*** *by the cat.*\n\nForm the passive with **be + past participle**:\n- *They built the bridge in 2010.* → *The bridge* ***was built*** *in 2010.*\n- *Someone has stolen my bike.* → *My bike* ***has been stolen***.\n\nThe passive is useful when the doer is unknown or less important, and in scientific writing.",
            },
            {
              title: "Reported speech",
              body: "**Direct**: *\"I am tired,\" said Ravi.*\n**Reported**: *Ravi said (that) he* ***was*** *tired.*\n\nWhen the reporting verb is in the past, move tenses **one step back**: am → was, will → would, have done → had done.\n\nChange pronouns and time words: *today → that day, tomorrow → the next day, here → there*.\n\nQuestions: *\"Where do you live?\" she asked.* → *She asked where I lived.*",
            },
          ],
          facts: [
            { name: "Passive voice", note: "be + past participle: The letter was written." },
            { name: "Backshift", note: "In reported speech after a past verb: present → past, will → would." },
            { name: "Time words", note: "today → that day; tomorrow → the next day." },
          ],
          quiz: [
            { q: "Passive of “The chef cooked the meal”:", options: ["The meal cooked the chef.", "The meal was cooked by the chef.", "The meal is cooking.", "The chef was cooked."], answer: 1, why: "be (was) + past participle (cooked)." },
            { q: "Reported: “I will help you,” said Mia.", options: ["Mia said she will help me.", "Mia said she would help me.", "Mia said I would help you.", "Mia says she helped."], answer: 1, why: "will → would; I → she; you → me." },
            { q: "Which sentence is passive?", options: ["The storm damaged the roof.", "The roof was damaged by the storm.", "The roof is old.", "The storm is coming."], answer: 1, why: "was damaged = be + past participle." },
            { q: "In reported speech, “tomorrow” usually becomes:", options: ["yesterday", "the next day", "today", "tonight"], answer: 1, why: "Time words move with the shift." },
          ],
          written: {
            prompt: "Rewrite this short news report in the passive where suitable: “Fishermen found a turtle on the beach at Flic en Flac. Volunteers took it to a rescue centre. Vets will release it next week.” Then report this sentence: “We are proud of the volunteers,” said the mayor.",
            outline: "A turtle was found on the beach at Flic en Flac (by fishermen). It was taken to a rescue centre (by volunteers). It will be released next week (by vets). The mayor said (that) they were proud of the volunteers.",
          },
          cards: [
            ["Form of the passive", "be + past participle."],
            ["“I am happy,” she said → ?", "She said she was happy."],
            ["When is the passive useful?", "When the doer is unknown or less important."],
          ],
        },
        {
          id: "persuasive-writing",
          grade: 8,
          title: "Persuasive and argumentative writing",
          summary: "Structuring an argument, using persuasive techniques, and writing a balanced conclusion.",
          sections: [
            {
              title: "Structure",
              body: "1. **Introduction**: state the issue and your opinion clearly.\n2. **Body paragraphs**: one main point each. Use **PEE**: **P**oint, **E**vidence or example, **E**xplanation.\n3. **Counter-argument**: show you know the other side, then answer it.\n4. **Conclusion**: sum up and end with a strong final thought or call to action.\n\nLink ideas with connectives: *firstly, furthermore, however, on the other hand, therefore, in conclusion*.",
            },
            {
              title: "Persuasive techniques",
              body: "Remember **AFOREST**:\n- **A**lliteration: *safe, simple, sensible*\n- **F**acts: *Plastic takes hundreds of years to break down.*\n- **O**pinions presented as strong statements\n- **R**hetorical questions: *Do we want our beaches buried in rubbish?*\n- **E**motive language: *heartbreaking, shocking*\n- **S**tatistics (only real ones)\n- **T**riples (rule of three): *cleaner, healthier, happier*\n\nKeep a polite, confident tone. Never invent facts or statistics.",
            },
          ],
          facts: [
            { name: "PEE paragraph", note: "Point, Evidence, Explanation." },
            { name: "Counter-argument", note: "Present the other side, then explain why your view is stronger." },
            { name: "Rhetorical question", note: "A question asked for effect, not for an answer." },
          ],
          quiz: [
            { q: "What does PEE stand for?", options: ["Plan, Edit, End", "Point, Evidence, Explanation", "Persuade, Explain, Entertain", "Paragraph, Essay, Ending"], answer: 1, why: "Point, Evidence, Explanation." },
            { q: "Which is a rhetorical question?", options: ["What time is it?", "Can we really ignore our dying reefs?", "Where is the bus?", "How old are you?"], answer: 1, why: "Asked for effect, not for an answer." },
            { q: "Which connective introduces a contrast?", options: ["Furthermore", "However", "Firstly", "Therefore"], answer: 1, why: "However introduces the other side." },
            { q: "“Cleaner, greener, safer” is an example of:", options: ["a rhetorical question", "the rule of three", "a statistic", "passive voice"], answer: 1, why: "Three items for effect." },
          ],
          written: {
            prompt: "Write a persuasive article (250 words) for a school magazine: “Single-use plastic bags should be completely banned in Mauritius.” You may agree or disagree.",
            outline: "Clear opinion in introduction; at least two PEE paragraphs; a counter-argument answered; at least three persuasive techniques; connectives; conclusion with call to action; no invented statistics; mostly accurate grammar.",
          },
          cards: [
            ["AFOREST", "Alliteration, Facts, Opinions, Rhetorical questions, Emotive language, Statistics, Triples."],
            ["Purpose of a conclusion", "Sum up and end with a strong final thought or call to action."],
            ["Three connectives for adding ideas", "Furthermore, moreover, in addition."],
          ],
        },
        {
          id: "poetry",
          grade: 9,
          title: "Reading poetry: imagery and sound",
          summary: "Simile, metaphor, personification, rhyme, rhythm and how to write about a poem.",
          sections: [
            {
              title: "Imagery",
              body: "- **Simile**: compares using *like* or *as*. *The sea was as smooth as glass.*\n- **Metaphor**: says one thing *is* another. *The classroom was a zoo.*\n- **Personification**: gives human qualities to things. *The wind whispered through the cane fields.*\n- **Hyperbole**: deliberate exaggeration. *I've told you a million times.*\n\nAsk: what picture does it create, and what feeling does it give?",
            },
            {
              title: "Sound and writing about a poem",
              body: "- **Rhyme**: words that end with the same sound.\n- **Rhythm**: the beat of the lines.\n- **Alliteration**: repeated first sounds. *Silver sand and swaying sails.*\n- **Onomatopoeia**: words that sound like their meaning. *buzz, crash, splash*.\n\nTo write about a poem use **PEA**: make a **Point**, give **Evidence** (a short quotation), **Analyse** the effect of particular words.\n\n*The poet makes the storm frightening: “the sky cracked open”. The verb “cracked” suggests violence and sudden danger.*",
            },
          ],
          facts: [
            { name: "Simile", note: "A comparison using like or as." },
            { name: "Metaphor", note: "Saying one thing is another." },
            { name: "Personification", note: "Giving human qualities to non-human things." },
          ],
          quiz: [
            { q: "“Her smile was sunshine” is a:", options: ["simile", "metaphor", "personification", "onomatopoeia"], answer: 1, why: "It says her smile is sunshine, without like or as." },
            { q: "“The old house groaned in the wind” is:", options: ["personification", "simile", "rhyme", "alliteration"], answer: 0, why: "A house cannot really groan." },
            { q: "Which is onomatopoeia?", options: ["beautiful", "sizzle", "slowly", "ocean"], answer: 1, why: "Sizzle sounds like its meaning." },
            { q: "“As brave as a lion” is a:", options: ["metaphor", "simile", "hyperbole", "rhyme"], answer: 1, why: "Uses as ... as." },
          ],
          written: {
            prompt: "Write an eight-line poem about a cyclone or a day at the beach. Use at least one simile, one metaphor and one example of personification. Then write two sentences explaining the effect of one of them.",
            outline: "Eight lines on topic; simile, metaphor and personification correctly used; explanation identifies the device, quotes it, and explains the picture or feeling created.",
          },
          cards: [
            ["Simile or metaphor: “as quiet as a mouse”", "Simile."],
            ["What is alliteration?", "Repeating the first sound in nearby words."],
            ["PEA when writing about poetry", "Point, Evidence, Analysis."],
          ],
        },
      ],
    },
    {
      id: "french",
      lessons: [
        {
          id: "passe-compose",
          grade: 7,
          title: "Le passé composé",
          summary: "Forming the perfect tense with avoir and être, past participles and agreement.",
          sections: [
            {
              title: "Avec avoir",
              body: "Le passé composé = **auxiliaire au présent + participe passé**.\n\nLa plupart des verbes utilisent **avoir** : *J'****ai mangé****. Nous* ***avons fini****.*\n\nParticipes passés :\n- verbes en -er → **-é** : parler → parlé\n- verbes en -ir (2e groupe) → **-i** : finir → fini\n- irréguliers : avoir → eu, être → été, faire → fait, prendre → pris, voir → vu, lire → lu, écrire → écrit, mettre → mis",
            },
            {
              title: "Avec être",
              body: "Les verbes de **mouvement** et les verbes **pronominaux** utilisent **être** : aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, devenir ; *se lever, se laver*...\n\nAvec être, le participe passé **s'accorde avec le sujet** :\n- *Il est allé* / *Elle est allé****e***\n- *Ils sont parti****s*** / *Elles sont parti****es***\n- *Elle s'est levé****e*** *tôt.*",
            },
          ],
          facts: [
            { name: "Passé composé", note: "Auxiliaire (avoir ou être) au présent + participe passé." },
            { name: "Verbes avec être", note: "Verbes de mouvement (aller, venir, partir...) et verbes pronominaux." },
            { name: "Accord avec être", note: "Le participe s'accorde avec le sujet : elles sont arrivées." },
          ],
          quiz: [
            { q: "Hier, nous ___ (finir) nos devoirs.", options: ["avons fini", "sommes finis", "avons finé", "finissons"], answer: 0, why: "Finir prend avoir ; participe fini." },
            { q: "Elle ___ (aller) au marché.", options: ["a allé", "est allé", "est allée", "a allée"], answer: 2, why: "Aller prend être ; accord au féminin." },
            { q: "Le participe passé de « prendre » est :", options: ["prendu", "pris", "prené", "prit"], answer: 1, why: "Prendre → pris." },
            { q: "Ils ___ (se lever) à six heures.", options: ["ont levé", "se sont levés", "sont levé", "se ont levés"], answer: 1, why: "Verbe pronominal : être, accord au masculin pluriel." },
          ],
          written: {
            prompt: "Raconte ta dernière sortie en famille en 80 mots au passé composé. Utilise au moins trois verbes avec avoir et trois verbes avec être.",
            outline: "Récit au passé composé; trois verbes avec avoir et trois avec être correctement conjugués; accords du participe avec être; participes irréguliers corrects.",
          },
          cards: [
            ["Participe passé de faire, voir, lire", "fait, vu, lu"],
            ["Auxiliaire de partir, arriver, tomber", "être"],
            ["Elles ___ (venir)", "Elles sont venues."],
          ],
        },
        {
          id: "imparfait",
          grade: 8,
          title: "L'imparfait et le passé composé dans un récit",
          summary: "Forming the imperfect, and when to use it alongside the passé composé.",
          sections: [
            {
              title: "Former l'imparfait",
              body: "Prends le radical de **nous** au présent, enlève **-ons**, ajoute : **-ais, -ais, -ait, -ions, -iez, -aient**.\n\n- nous parl-ons → je parl**ais**\n- nous finiss-ons → tu finiss**ais**\n- nous fais-ons → il fais**ait**\n\nSeule exception : **être** → j'étais, tu étais, il était, nous étions, vous étiez, ils étaient.",
            },
            {
              title: "Quel temps choisir ?",
              body: "- **Imparfait** : description, décor, habitude, action en cours. *Il faisait beau. Les enfants jouaient sur la plage.*\n- **Passé composé** : action ponctuelle, terminée, qui fait avancer l'histoire. *Soudain, un gros nuage est arrivé.*\n\nAstuce : l'imparfait est le **décor**, le passé composé est l'**événement**.\n\n*Je* ***lisais*** *(action en cours) quand le téléphone* ***a sonné*** *(événement).*",
            },
          ],
          facts: [
            { name: "Terminaisons de l'imparfait", note: "-ais, -ais, -ait, -ions, -iez, -aient." },
            { name: "Imparfait", note: "Description, habitude, action en cours dans le passé." },
            { name: "Passé composé", note: "Action terminée et ponctuelle qui fait avancer le récit." },
          ],
          quiz: [
            { q: "Quand j'étais petit, je ___ (jouer) au cerf-volant.", options: ["ai joué", "jouais", "joue", "jouerai"], answer: 1, why: "Une habitude dans le passé : imparfait." },
            { q: "Nous ___ (manger) quand il ___ (arriver).", options: ["mangions / est arrivé", "avons mangé / arrivait", "mangeons / arrive", "mangions / arrivait"], answer: 0, why: "Action en cours (imparfait) interrompue par un événement (passé composé)." },
            { q: "L'imparfait de « être » avec nous :", options: ["nous êtions", "nous étions", "nous sommions", "nous étais"], answer: 1, why: "Nous étions." },
            { q: "Pour décrire le temps qu'il faisait, on utilise :", options: ["le passé composé", "l'imparfait", "le futur", "l'impératif"], answer: 1, why: "La description se met à l'imparfait." },
          ],
          written: {
            prompt: "Écris le début d'une histoire (100 mots) : « C'était un samedi matin à Grand-Baie... ». Décris le décor à l'imparfait, puis raconte un événement inattendu au passé composé.",
            outline: "Décor à l'imparfait (temps, lieu, personnages, actions en cours); événement au passé composé; choix des temps justifié; conjugaisons correctes.",
          },
          cards: [
            ["Radical de l'imparfait", "Le radical de nous au présent (sans -ons)."],
            ["Imparfait ou passé composé : « Soudain, il ___ »", "Passé composé (événement)."],
            ["je / ils à l'imparfait de finir", "je finissais / ils finissaient"],
          ],
        },
        {
          id: "pronoms",
          grade: 9,
          title: "Les pronoms compléments",
          summary: "Direct and indirect object pronouns, y and en, and where they go in the sentence.",
          sections: [
            {
              title: "COD et COI",
              body: "Les pronoms remplacent un nom pour éviter les répétitions.\n\n- **COD** (complément d'objet direct, sans préposition) : **le, la, l', les**. *Je vois* ***Marie*** *→ Je* ***la*** *vois.*\n- **COI** (avec à) : **lui, leur**. *Je parle* ***à mon frère*** *→ Je* ***lui*** *parle.*\n- **me, te, nous, vous** peuvent être COD ou COI.\n\nLe pronom se place **avant le verbe** : *Je ne* ***le*** *mange pas.* Au passé composé, avant l'auxiliaire : *Je* ***l'****ai vu.*",
            },
            {
              title: "Y et en",
              body: "- **y** remplace un lieu ou *à + chose* : *Tu vas* ***à Port-Louis*** *? Oui, j'****y*** *vais.*\n- **en** remplace *de + nom* ou une quantité : *Tu veux* ***du thé*** *? Oui, j'****en*** *veux. Tu as des frères ? J'****en*** *ai deux.*\n\nÀ l'impératif affirmatif, le pronom se place **après** le verbe avec un trait d'union : *Mange-****le*** *! Vas-****y*** *!*",
            },
          ],
          facts: [
            { name: "Pronoms COD", note: "le, la, l', les (me, te, nous, vous)." },
            { name: "Pronoms COI", note: "lui, leur (me, te, nous, vous)." },
            { name: "y et en", note: "y = à + lieu/chose ; en = de + nom ou quantité." },
          ],
          quiz: [
            { q: "Je donne le livre à Paul → Je ___ donne le livre.", options: ["le", "lui", "leur", "y"], answer: 1, why: "À Paul = COI singulier : lui." },
            { q: "Tu manges des fruits ? Oui, j'___ mange.", options: ["y", "les", "en", "lui"], answer: 2, why: "Des fruits = de + nom : en." },
            { q: "Elle a vu ses amies → Elle ___ a vues.", options: ["les", "leur", "lui", "en"], answer: 0, why: "COD pluriel : les." },
            { q: "Tu vas au marché ? Oui, j'___ vais.", options: ["en", "y", "le", "lui"], answer: 1, why: "Un lieu : y." },
          ],
          written: {
            prompt: "Réponds à ces questions en remplaçant les mots soulignés par un pronom : 1) Tu as fini tes devoirs ? 2) Tu téléphones à ta grand-mère ? 3) Tu vas à la plage dimanche ? 4) Tu veux du riz ? 5) Tu as écrit la lettre ? Puis écris deux phrases à l'impératif avec un pronom.",
            outline: "1) Oui, je les ai finis. 2) Oui, je lui téléphone. 3) Oui, j'y vais. 4) Oui, j'en veux. 5) Oui, je l'ai écrite. Impératif : pronom après le verbe avec trait d'union (Fais-le ! Vas-y !).",
          },
          cards: [
            ["Je parle à mes parents → ?", "Je leur parle."],
            ["Place du pronom au passé composé", "Avant l'auxiliaire : Je l'ai vu."],
            ["Quand utilise-t-on « en » ?", "Pour remplacer de + nom ou une quantité."],
          ],
        },
        {
          id: "argumenter",
          grade: 9,
          title: "Le texte argumentatif",
          summary: "How to present an opinion in French with arguments, examples and connectors.",
          sections: [
            {
              title: "La structure",
              body: "1. **Introduction** : présente le sujet et ta position.\n2. **Développement** : deux ou trois **arguments**, chacun dans un paragraphe, avec un **exemple**.\n3. **Conclusion** : résume et ouvre sur une idée nouvelle.\n\nExprimer son opinion : *Je pense que..., À mon avis..., Il me semble que..., Je suis convaincu(e) que...*",
            },
            {
              title: "Les connecteurs logiques",
              body: "- **Ajouter** : d'abord, ensuite, de plus, en outre, enfin\n- **Opposer** : mais, cependant, pourtant, en revanche, au contraire\n- **Expliquer** : car, parce que, en effet\n- **Conclure** : donc, ainsi, en conclusion, pour conclure\n- **Illustrer** : par exemple, notamment, comme\n\n*Le sport est essentiel* ***car*** *il garde le corps en forme.* ***Par exemple****, nager régulièrement renforce le cœur.* ***Cependant****, il faut éviter les excès.*",
            },
          ],
          facts: [
            { name: "Structure argumentative", note: "Introduction, arguments avec exemples, conclusion." },
            { name: "Connecteurs d'opposition", note: "mais, cependant, pourtant, en revanche." },
            { name: "Exprimer son opinion", note: "Je pense que, à mon avis, il me semble que." },
          ],
          quiz: [
            { q: "Quel connecteur exprime une opposition ?", options: ["de plus", "cependant", "donc", "par exemple"], answer: 1, why: "Cependant oppose deux idées." },
            { q: "« En effet » sert à :", options: ["conclure", "expliquer", "ajouter", "illustrer"], answer: 1, why: "En effet introduit une explication." },
            { q: "Où donne-t-on sa position ?", options: ["Seulement à la fin", "Dès l'introduction", "Jamais", "Dans les exemples"], answer: 1, why: "L'introduction présente le sujet et la position." },
            { q: "Quel connecteur sert à conclure ?", options: ["ensuite", "pourtant", "ainsi", "car"], answer: 2, why: "Ainsi peut introduire une conclusion." },
          ],
          written: {
            prompt: "« Les élèves devraient-ils avoir un téléphone portable à l'école ? » Écris un texte argumentatif de 150 mots en donnant ton avis avec deux arguments et des exemples.",
            outline: "Introduction avec position claire; deux arguments en paragraphes avec exemples; au moins quatre connecteurs variés; conclusion; langue globalement correcte.",
          },
          cards: [
            ["Trois connecteurs pour ajouter", "de plus, en outre, ensuite"],
            ["Trois façons de donner son avis", "Je pense que, à mon avis, il me semble que"],
            ["Rôle de la conclusion", "Résumer et ouvrir sur une idée nouvelle."],
          ],
        },
      ],
    },
    {
      id: "science",
      lessons: [
        {
          id: "cells",
          grade: 7,
          title: "Cells: the building blocks of life",
          summary: "Plant and animal cells, their parts, specialised cells, and using a microscope.",
          sections: [
            {
              title: "Animal and plant cells",
              body: "All living things are made of **cells**.\n\nBoth animal and plant cells have:\n- **Nucleus**: controls the cell and contains genetic information (DNA).\n- **Cytoplasm**: jelly where chemical reactions happen.\n- **Cell membrane**: controls what goes in and out.\n- **Mitochondria**: where respiration releases energy.\n\nPlant cells also have:\n- **Cell wall** (cellulose): gives support and shape.\n- **Chloroplasts**: contain chlorophyll for photosynthesis.\n- A large **vacuole** filled with cell sap.",
            },
            {
              title: "Specialised cells and organisation",
              body: "Cells are adapted for their jobs:\n- **Red blood cells** have no nucleus and carry oxygen.\n- **Nerve cells** are long, to carry messages.\n- **Root hair cells** have a large surface area to absorb water.\n\nLevels of organisation: **cell → tissue → organ → organ system → organism**. Example: muscle cells → muscle tissue → heart → circulatory system → human.\n\nA **microscope** magnifies cells. Magnification = eyepiece lens × objective lens (e.g. 10 × 40 = 400 times).",
            },
          ],
          facts: [
            { name: "Nucleus", note: "Controls the cell; contains DNA." },
            { name: "Only in plant cells", note: "Cell wall, chloroplasts, large permanent vacuole." },
            { name: "Organisation", note: "Cell → tissue → organ → organ system → organism." },
          ],
          quiz: [
            { q: "Which part is found only in plant cells?", options: ["Nucleus", "Cell membrane", "Chloroplast", "Cytoplasm"], answer: 2, why: "Chloroplasts are for photosynthesis, in plant cells." },
            { q: "Where does respiration release energy?", options: ["Mitochondria", "Cell wall", "Vacuole", "Nucleus"], answer: 0, why: "Mitochondria carry out respiration." },
            { q: "Eyepiece 10×, objective 10×. Magnification?", options: ["20×", "100×", "1000×", "10×"], answer: 1, why: "10 × 10 = 100." },
            { q: "A group of similar cells working together is a:", options: ["tissue", "organ", "system", "organism"], answer: 0, why: "Similar cells form a tissue." },
          ],
          written: {
            prompt: "Compare an animal cell and a plant cell. Name three parts they share and three parts only plant cells have, and give the job of each plant-only part.",
            outline: "Shared: nucleus, cytoplasm, cell membrane (and mitochondria). Plant only: cell wall (support), chloroplasts (photosynthesis), large vacuole (stores sap, keeps cell firm).",
          },
          cards: [
            ["Job of the cell membrane", "Controls what enters and leaves the cell."],
            ["Why do red blood cells have no nucleus?", "More room to carry oxygen."],
            ["What is an organ?", "A group of tissues working together, e.g. the heart."],
          ],
        },
        {
          id: "acids-bases",
          grade: 8,
          title: "Acids, alkalis and neutralisation",
          summary: "The pH scale, indicators, everyday acids and alkalis, and what happens when they react.",
          sections: [
            {
              title: "The pH scale",
              body: "The **pH scale** runs from **0 to 14**.\n- **pH below 7: acid** (lemon juice pH 2, vinegar pH 3)\n- **pH 7: neutral** (pure water)\n- **pH above 7: alkali** (soap pH 9–10, bleach pH 12)\n\n**Indicators** change colour to show pH. **Litmus** turns red in acid and blue in alkali. **Universal indicator** shows a range of colours: red (strong acid), green (neutral), purple (strong alkali).\n\nStrong acids and alkalis are **corrosive**: wear goggles.",
            },
            {
              title: "Neutralisation",
              body: "When an acid reacts with an alkali, they cancel out: **neutralisation**.\n\n**acid + alkali → salt + water**\n\nhydrochloric acid + sodium hydroxide → sodium chloride + water\n\nEveryday uses:\n- **Indigestion tablets** (alkali) neutralise extra stomach acid.\n- Farmers add **lime** to acidic soil.\n- **Toothpaste** is slightly alkaline to neutralise acid made by bacteria on teeth.\n- Bee stings are acidic: rub with a mild alkali such as baking soda.",
            },
          ],
          facts: [
            { name: "pH scale", note: "0–6 acid, 7 neutral, 8–14 alkali." },
            { name: "Neutralisation", note: "Acid + alkali → salt + water." },
            { name: "Litmus", note: "Red in acid, blue in alkali." },
          ],
          quiz: [
            { q: "A solution has pH 3. It is:", options: ["neutral", "an acid", "an alkali", "water"], answer: 1, why: "Below 7 is acidic." },
            { q: "What are the products of neutralisation?", options: ["Salt and water", "Acid and gas", "Oxygen", "Sugar and water"], answer: 0, why: "Acid + alkali → salt + water." },
            { q: "Universal indicator turns green in:", options: ["strong acid", "neutral solution", "strong alkali", "vinegar"], answer: 1, why: "Green shows pH 7." },
            { q: "Why do farmers add lime to soil?", options: ["To make it acidic", "To neutralise acidic soil", "To add water", "To kill insects"], answer: 1, why: "Lime is a base that neutralises acid." },
          ],
          written: {
            prompt: "Explain how an indigestion tablet works. Use the words acid, alkali, neutralisation and pH in your answer.",
            outline: "Stomach makes hydrochloric acid; too much causes indigestion; tablet contains an alkali/base; it neutralises the acid forming salt and water; pH rises towards 7.",
          },
          cards: [
            ["pH of pure water", "7 (neutral)."],
            ["Acid + alkali →", "Salt + water."],
            ["Colour of litmus in alkali", "Blue."],
          ],
        },
        {
          id: "forces",
          grade: 8,
          title: "Forces and motion",
          summary: "Types of forces, balanced and unbalanced forces, speed, and friction.",
          sections: [
            {
              title: "What forces do",
              body: "A **force** is a push or a pull, measured in **newtons (N)**. Forces can change an object's **speed**, **direction** or **shape**.\n\nTypes of force: **gravity** (weight), **friction**, **air resistance** (drag), **upthrust** (in water), **magnetic**, **tension**.\n\n**Weight = mass × gravitational field strength**. On Earth, g ≈ 10 N/kg, so a 50 kg person weighs about **500 N**. Mass (kg) stays the same everywhere; weight changes on the Moon.",
            },
            {
              title: "Balanced forces and speed",
              body: "- **Balanced forces** (equal and opposite): the object stays still or keeps moving at the **same speed**.\n- **Unbalanced forces**: the object **speeds up, slows down or changes direction**.\n\n**Speed = distance ÷ time**. A bus travelling 60 km in 1.5 hours has speed 60 ÷ 1.5 = **40 km/h**.\n\n**Friction** acts against motion. It is useful (brakes, shoe grip) but also wastes energy as heat. Lubricants such as oil reduce it.",
            },
          ],
          facts: [
            { name: "Unit of force", note: "The newton (N)." },
            { name: "Weight", note: "Weight = mass × g; g ≈ 10 N/kg on Earth." },
            { name: "Speed", note: "Speed = distance ÷ time." },
          ],
          quiz: [
            { q: "What is the unit of force?", options: ["kilogram", "newton", "metre", "joule"], answer: 1, why: "Forces are measured in newtons." },
            { q: "A car goes 120 km in 2 hours. Speed?", options: ["240 km/h", "60 km/h", "122 km/h", "30 km/h"], answer: 1, why: "120 ÷ 2 = 60 km/h." },
            { q: "If the forces on a moving car are balanced, the car:", options: ["stops at once", "speeds up", "moves at a steady speed", "turns"], answer: 2, why: "Balanced forces: no change in motion." },
            { q: "A 40 kg child's weight on Earth is about:", options: ["4 N", "40 N", "400 N", "4000 N"], answer: 2, why: "40 × 10 = 400 N." },
          ],
          written: {
            prompt: "A cyclist rides 18 km to Curepipe in 45 minutes. Calculate the average speed in km/h. Then explain, using balanced and unbalanced forces, what happens when she stops pedalling on a flat road.",
            outline: "45 min = 0.75 h; 18 ÷ 0.75 = 24 km/h. When she stops pedalling, friction and air resistance are unbalanced (no driving force), so she slows down and eventually stops.",
          },
          cards: [
            ["Mass vs weight", "Mass is the amount of matter (kg); weight is the force of gravity on it (N)."],
            ["Effect of unbalanced forces", "Speeding up, slowing down or changing direction."],
            ["One useful and one unwanted effect of friction", "Useful: brakes grip. Unwanted: wears parts and wastes energy as heat."],
          ],
        },
        {
          id: "energy",
          grade: 9,
          title: "Energy: stores, transfers and resources",
          summary: "Energy stores and transfers, conservation of energy, efficiency and renewable energy in Mauritius.",
          sections: [
            {
              title: "Stores and transfers",
              body: "Energy is measured in **joules (J)**. It is held in **stores**: kinetic (moving), gravitational potential (height), chemical (food, fuel, batteries), elastic, thermal, nuclear.\n\nEnergy is **transferred** by heating, by forces doing work, by electricity, and by light and sound.\n\n**Conservation of energy:** energy cannot be created or destroyed, only transferred. Some energy is always wasted, usually as heat.\n\n**Efficiency = useful energy out ÷ total energy in × 100%**. A bulb that turns 20 J of every 100 J into light is 20% efficient.",
            },
            {
              title: "Energy resources",
              body: "**Non-renewable**: coal, oil, natural gas. They will run out and release carbon dioxide, which adds to climate change.\n\n**Renewable**: solar, wind, hydro, biomass, waves. Mauritius uses **bagasse** (the fibre left after crushing sugar cane) as biomass in power stations, as well as **solar farms**, **wind farms** and **hydroelectric** stations. Much of its electricity still comes from imported coal and oil, and the country aims to increase its share of renewable energy.\n\nSaving energy at home: switch off lights, use LED bulbs, use a solar water heater.",
            },
          ],
          facts: [
            { name: "Conservation of energy", note: "Energy cannot be created or destroyed, only transferred." },
            { name: "Efficiency", note: "Useful energy out ÷ total energy in × 100%." },
            { name: "Bagasse", note: "Sugar cane fibre burned to make electricity in Mauritius: a renewable biomass fuel." },
          ],
          quiz: [
            { q: "What is the unit of energy?", options: ["watt", "newton", "joule", "volt"], answer: 2, why: "Energy is measured in joules." },
            { q: "A motor uses 200 J and gives 150 J of useful energy. Efficiency?", options: ["50%", "75%", "133%", "25%"], answer: 1, why: "150 ÷ 200 × 100 = 75%." },
            { q: "Which is renewable?", options: ["Coal", "Oil", "Bagasse", "Natural gas"], answer: 2, why: "Bagasse comes from sugar cane, which can be grown again." },
            { q: "A ball held high has energy in its:", options: ["kinetic store", "gravitational potential store", "nuclear store", "elastic store"], answer: 1, why: "Height gives gravitational potential energy." },
          ],
          written: {
            prompt: "Should Mauritius use more renewable energy? Give two advantages and two disadvantages of renewable sources for the island, and your conclusion.",
            outline: "Advantages: no fuel imports, less carbon dioxide, plenty of sun/wind, bagasse from sugar industry. Disadvantages: weather-dependent, land use, cost of setup, storage, cyclone risk to wind turbines. Reasoned conclusion.",
          },
          cards: [
            ["Name four energy stores", "Kinetic, gravitational potential, chemical, thermal (also elastic, nuclear)."],
            ["What is bagasse?", "Sugar cane fibre, burned to make electricity."],
            ["Formula for efficiency", "Useful energy out ÷ total energy in × 100%."],
          ],
        },
      ],
    },
    {
      id: "history_geo",
      lessons: [
        {
          id: "weather-cyclones",
          grade: 7,
          title: "Weather, climate and cyclones",
          summary: "The difference between weather and climate, how tropical cyclones form, and the Mauritian warning system.",
          sections: [
            {
              title: "Weather and climate",
              body: "**Weather** is the condition of the air on a given day: temperature, rain, wind, cloud. **Climate** is the average weather over at least 30 years.\n\nWeather is measured with instruments: **thermometer** (temperature), **rain gauge** (rainfall), **barometer** (air pressure), **anemometer** (wind speed), **wind vane** (wind direction). In Mauritius, the **Mauritius Meteorological Services** at Vacoas forecasts the weather.",
            },
            {
              title: "Tropical cyclones",
              body: "A **tropical cyclone** is a huge spinning storm of very low pressure. It forms over **warm oceans (above about 26.5 °C)** in summer. Warm, moist air rises, cools and forms tall clouds; more air rushes in and the Earth's rotation makes it spin. In the southern hemisphere cyclones spin **clockwise**. The calm centre is the **eye**.\n\nMauritius uses **cyclone warning classes I to IV**. Class III and IV mean very dangerous winds are expected soon or are already happening: stay indoors. **Preparation**: store water, food, torches and batteries; secure loose objects; follow official bulletins.",
            },
          ],
          facts: [
            { name: "Weather vs climate", note: "Weather is day to day; climate is the average over about 30 years." },
            { name: "Cyclone formation", note: "Over warm oceans above about 26.5 °C; spins clockwise in the southern hemisphere." },
            { name: "Cyclone warnings in Mauritius", note: "Classes I to IV, issued by the Mauritius Meteorological Services." },
          ],
          quiz: [
            { q: "Which instrument measures air pressure?", options: ["Thermometer", "Barometer", "Rain gauge", "Anemometer"], answer: 1, why: "A barometer measures air pressure." },
            { q: "Cyclones form over:", options: ["cold oceans", "deserts", "warm oceans", "mountains"], answer: 2, why: "They need warm ocean water." },
            { q: "The calm centre of a cyclone is the:", options: ["eye", "wall", "tail", "core"], answer: 0, why: "The eye is calm and clear." },
            { q: "Climate is the average weather over about:", options: ["1 week", "1 year", "30 years", "1000 years"], answer: 2, why: "Climate uses long-term averages." },
          ],
          written: {
            prompt: "Write a family cyclone plan for Mauritius: what to prepare before the season, what to do at each stage of warning, and after the cyclone.",
            outline: "Before: supplies (water, food, torch, batteries, medicine, radio), secure objects, check drains. During warnings: follow bulletins, stay indoors at class III/IV, keep away from windows. After: wait for all-clear, avoid fallen lines and flooded areas.",
          },
          cards: [
            ["What does an anemometer measure?", "Wind speed."],
            ["Direction of cyclone spin in the southern hemisphere", "Clockwise."],
            ["Highest cyclone warning class in Mauritius", "Class IV."],
          ],
        },
        {
          id: "plate-tectonics",
          grade: 8,
          title: "Volcanoes, earthquakes and plate tectonics",
          summary: "The structure of the Earth, plate boundaries, and how Mauritius was formed by volcanic activity.",
          sections: [
            {
              title: "Inside the Earth",
              body: "The Earth has layers: the thin **crust**, the hot **mantle**, the liquid **outer core** and solid **inner core**.\n\nThe crust is broken into **tectonic plates** that move a few centimetres a year, carried by **convection currents** in the mantle.\n\nAt plate boundaries:\n- **Destructive** (plates meet): one plate sinks; volcanoes and strong earthquakes.\n- **Constructive** (plates move apart): magma rises; new crust forms.\n- **Conservative** (plates slide past): earthquakes, no volcanoes.",
            },
            {
              title: "How Mauritius formed",
              body: "Mauritius is a **volcanic island**, about **8 million years old**. It formed over a **hotspot**, a place where hot magma rises through the middle of a plate. Volcanic eruptions built the island up from the sea floor. Réunion lies over the hotspot today, so it is younger and still has an active volcano, **Piton de la Fournaise**.\n\nVolcanic features in Mauritius: craters such as **Trou aux Cerfs** in Curepipe and **Grand Bassin**, and fertile volcanic soils.",
            },
          ],
          facts: [
            { name: "Layers of the Earth", note: "Crust, mantle, outer core (liquid), inner core (solid)." },
            { name: "Hotspot", note: "A place where magma rises through the middle of a plate, building volcanic islands like Mauritius." },
            { name: "Constructive boundary", note: "Plates move apart and new crust forms." },
          ],
          quiz: [
            { q: "Which layer is liquid?", options: ["Crust", "Inner core", "Outer core", "None"], answer: 2, why: "The outer core is liquid." },
            { q: "How was Mauritius formed?", options: ["By a meteorite", "By volcanic activity over a hotspot", "By coral only", "It broke off Africa"], answer: 1, why: "Volcanoes over a hotspot built it." },
            { q: "Which island has an active volcano today?", options: ["Mauritius", "Réunion", "Rodrigues", "Agaléga"], answer: 1, why: "Piton de la Fournaise on Réunion is active." },
            { q: "What moves the tectonic plates?", options: ["Wind", "Convection currents in the mantle", "Tides", "Earthquakes"], answer: 1, why: "Convection in the mantle drags the plates." },
          ],
          written: {
            prompt: "Explain how Trou aux Cerfs is evidence that Mauritius is a volcanic island, and describe how the island was formed.",
            outline: "Trou aux Cerfs is a dormant/extinct volcanic crater; Mauritius formed ~8 million years ago over a hotspot; magma rose through the plate; repeated eruptions built the island above sea level; fertile volcanic soils.",
          },
          cards: [
            ["What is a hotspot?", "A place where magma rises through the middle of a plate."],
            ["Name a volcanic crater in Mauritius", "Trou aux Cerfs (also Grand Bassin)."],
            ["Three types of plate boundary", "Destructive, constructive, conservative."],
          ],
        },
        {
          id: "population",
          grade: 9,
          title: "Population and settlement",
          summary: "Population density, birth and death rates, migration, and how Mauritian towns grew.",
          sections: [
            {
              title: "Population",
              body: "**Population density = number of people ÷ area**. Mauritius has about 1.26 million people on about 1,865 km², a density of roughly **680 people per km²**, one of the highest in the world.\n\n- **Birth rate**: births per 1,000 people per year.\n- **Death rate**: deaths per 1,000 people per year.\n- **Natural increase** = birth rate − death rate.\n\nMauritius has a **low birth rate** and an **ageing population**: more older people and fewer children than in the past.",
            },
            {
              title: "Migration and settlement",
              body: "**Migration** is moving from one place to another. **Push factors** make people leave (lack of jobs); **pull factors** attract them (jobs, schools, hospitals).\n\nMauritian settlement grew around **Port Louis** (the port) and along the **central plateau** towns: Beau Bassin-Rose Hill, Quatre Bornes, Vacoas-Phoenix and Curepipe, which have cooler air and good roads. Villages grew near **sugar estates**. Today **urbanisation** is spreading, with new **smart cities** and business parks.",
            },
          ],
          facts: [
            { name: "Population density", note: "Number of people ÷ area (people per km²)." },
            { name: "Natural increase", note: "Birth rate minus death rate." },
            { name: "Push and pull factors", note: "Push: reasons to leave. Pull: reasons to move to a place." },
          ],
          quiz: [
            { q: "Population density is:", options: ["people × area", "people ÷ area", "area ÷ people", "births − deaths"], answer: 1, why: "Number of people divided by area." },
            { q: "Birth rate 12, death rate 8 (per 1000). Natural increase?", options: ["20", "4", "1.5", "96"], answer: 1, why: "12 − 8 = 4 per 1,000." },
            { q: "Which is a pull factor?", options: ["War", "Good jobs", "Drought", "Unemployment"], answer: 1, why: "Jobs attract people." },
            { q: "An ageing population has:", options: ["more young children", "a growing share of older people", "no old people", "high birth rate"], answer: 1, why: "The proportion of older people rises." },
          ],
          written: {
            prompt: "Mauritius has an ageing population. Explain what this means, give two reasons why it is happening, and two challenges it creates for the country.",
            outline: "Meaning: growing share of older people. Reasons: lower birth rate, longer life expectancy (better health care). Challenges: pension costs, health care demand, fewer workers; possible solutions optional.",
          },
          cards: [
            ["Population of Mauritius (approx.)", "About 1.26 million."],
            ["Define migration", "Moving from one place to live in another."],
            ["What is urbanisation?", "A growing share of people living in towns and cities."],
          ],
        },
        {
          id: "economy",
          grade: 9,
          title: "The Mauritian economy: from sugar to services",
          summary: "How the economy changed since independence: sugar, textiles, tourism, financial services and ICT.",
          sections: [
            {
              title: "Economic sectors",
              body: "- **Primary**: taking natural resources: farming (sugar cane, tea, vegetables), fishing.\n- **Secondary**: making things: textile factories, sugar mills, food processing.\n- **Tertiary**: services: tourism, banking, transport, education, health.\n- **Quaternary**: knowledge: ICT, research, business process outsourcing.\n\nAt independence (1968) Mauritius depended mostly on **sugar**. Today the **tertiary sector** is by far the largest part of the economy.",
            },
            {
              title: "How the economy changed",
              body: "1. **1970s–80s**: the **Export Processing Zone (EPZ)** brought textile and clothing factories, creating many jobs.\n2. **Tourism** grew around beach hotels; visitors come mainly from Europe, Réunion, India and South Africa.\n3. **Financial services** and offshore business grew from the 1990s.\n4. **ICT and BPO** (call centres, software) from the 2000s, at places like **Ebène Cybercity**.\n5. **Ocean economy**: fishing, seafood processing and port services.\n\nThis **diversification** made the economy less dependent on one product.",
            },
          ],
          facts: [
            { name: "Tertiary sector", note: "Services such as tourism, banking and education; the largest sector in Mauritius today." },
            { name: "Export Processing Zone", note: "Set up in the 1970s; brought textile factories and jobs." },
            { name: "Diversification", note: "Developing several industries so the economy does not depend on one product." },
          ],
          quiz: [
            { q: "Sugar cane farming is in which sector?", options: ["Primary", "Secondary", "Tertiary", "Quaternary"], answer: 0, why: "Farming takes natural resources." },
            { q: "What did the EPZ bring to Mauritius?", options: ["Oil wells", "Textile factories", "Gold mines", "Car factories"], answer: 1, why: "Textile and clothing factories." },
            { q: "Ebène Cybercity is linked to:", options: ["fishing", "ICT and business services", "sugar milling", "tea farming"], answer: 1, why: "It is an ICT and business hub." },
            { q: "Diversification means:", options: ["relying on one product", "developing several industries", "closing factories", "exporting only sugar"], answer: 1, why: "Spreading the economy across several sectors." },
          ],
          written: {
            prompt: "Explain why it was important for Mauritius to diversify its economy after independence. Use at least two examples of new industries.",
            outline: "Dependence on sugar was risky (price changes, cyclones, trade deals ending); diversification created jobs and stability; examples: EPZ textiles, tourism, financial services, ICT/BPO, ocean economy.",
          },
          cards: [
            ["Four economic sectors", "Primary, secondary, tertiary, quaternary."],
            ["Main export at independence", "Sugar."],
            ["Give two tertiary industries in Mauritius", "Tourism and financial services."],
          ],
        },
      ],
    },
  ],
};
