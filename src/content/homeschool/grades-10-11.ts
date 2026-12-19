import type { HsStage } from "./types";

// Grades 10 and 11, upper secondary, ages 15 to 17. Leads to the School Certificate
// (Cambridge O Level).

export const upperSecondary: HsStage = {
  id: "upper-secondary",
  name: "School Certificate (O Level)",
  ages: "15–17",
  grades: [10, 11],
  milestone: "School Certificate (Cambridge O Level) at the end of Grade 11",
  intro: "Two years towards the School Certificate: exam-level mathematics, the three sciences studied separately, and English and French writing for the Cambridge papers.",
  subjects: [
    {
      id: "maths",
      lessons: [
        {
          id: "quadratics",
          grade: 10,
          title: "Quadratic equations",
          summary: "Factorising, the quadratic formula, and solving problems that lead to quadratics.",
          sections: [
            {
              title: "Solving by factorising",
              body: "A **quadratic equation** has the form **ax² + bx + c = 0**.\n\nTo factorise x² + bx + c, find two numbers that **multiply to c** and **add to b**.\n\nx² + 5x + 6 = 0 → (x + 2)(x + 3) = 0 → **x = −2 or x = −3**\n\nIf a product is zero, one of the factors must be zero. Always set the equation **equal to zero first**.\n\nDifference of two squares: x² − 9 = (x − 3)(x + 3), so x = ±3.",
            },
            {
              title: "The quadratic formula",
              body: "When it will not factorise, use:\n\n**x = (−b ± √(b² − 4ac)) ÷ 2a**\n\nSolve 2x² − 3x − 4 = 0: a = 2, b = −3, c = −4.\n- b² − 4ac = 9 + 32 = 41\n- x = (3 ± √41) ÷ 4\n- **x ≈ 2.35 or x ≈ −0.85** (2 d.p.)\n\nThe **discriminant** b² − 4ac tells you how many solutions: positive → two, zero → one, negative → none (no real roots).",
            },
          ],
          facts: [
            { name: "Quadratic formula", note: "x = (−b ± √(b² − 4ac)) ÷ 2a." },
            { name: "Discriminant", note: "b² − 4ac: positive two roots, zero one root, negative no real roots." },
            { name: "Factorising x² + bx + c", note: "Find two numbers that multiply to c and add to b." },
          ],
          quiz: [
            { q: "Solve x² − 7x + 12 = 0", options: ["x = 3 or 4", "x = −3 or −4", "x = 2 or 6", "x = 1 or 12"], answer: 0, why: "(x − 3)(x − 4) = 0." },
            { q: "Factorise x² − 25", options: ["(x − 5)²", "(x − 5)(x + 5)", "(x + 25)(x − 1)", "x(x − 25)"], answer: 1, why: "Difference of two squares." },
            { q: "The discriminant of x² + 2x + 5 is:", options: ["−16", "24", "16", "−4"], answer: 0, why: "4 − 20 = −16, so no real roots." },
            { q: "Solve x² = 3x", options: ["x = 3", "x = 0 or 3", "x = ±3", "x = 0"], answer: 1, why: "x² − 3x = 0 → x(x − 3) = 0." },
          ],
          written: {
            prompt: "A rectangular garden is 3 m longer than it is wide. Its area is 40 m². Form a quadratic equation, solve it, and find the dimensions of the garden.",
            outline: "Width x, length x + 3. x(x + 3) = 40 → x² + 3x − 40 = 0 → (x + 8)(x − 5) = 0 → x = 5 (reject −8). Garden 5 m by 8 m. Rejection of negative root explained.",
          },
          cards: [
            ["Quadratic formula", "x = (−b ± √(b² − 4ac)) / 2a"],
            ["Discriminant negative means ...", "No real roots."],
            ["First step before factorising", "Rearrange so the equation equals zero."],
          ],
        },
        {
          id: "trigonometry",
          grade: 10,
          title: "Trigonometry in right-angled triangles",
          summary: "Sine, cosine and tangent, finding sides and angles, and angles of elevation.",
          sections: [
            {
              title: "SOH CAH TOA",
              body: "Label the sides from the angle θ: **hypotenuse** (longest), **opposite** (facing θ), **adjacent** (next to θ).\n\n- **sin θ = Opposite ÷ Hypotenuse**\n- **cos θ = Adjacent ÷ Hypotenuse**\n- **tan θ = Opposite ÷ Adjacent**\n\n**Finding a side:** θ = 35°, hypotenuse = 12 cm, find the opposite. sin 35° = O ÷ 12, so O = 12 × sin 35° ≈ **6.88 cm**.\n\n**Finding an angle:** opposite = 5, adjacent = 8. tan θ = 5/8, θ = tan⁻¹(0.625) ≈ **32.0°**.",
            },
            {
              title: "Elevation and depression",
              body: "The **angle of elevation** is measured **up** from the horizontal; the **angle of depression** is measured **down** from the horizontal.\n\n*From 50 m away, the angle of elevation of the top of a tower is 28°. Height = 50 × tan 28° ≈ 26.6 m.*\n\nAlways draw a diagram, mark the right angle, and make sure your calculator is in **degrees** mode.",
            },
          ],
          facts: [
            { name: "SOH CAH TOA", note: "sin = O/H, cos = A/H, tan = O/A." },
            { name: "Finding an angle", note: "Use the inverse function: sin⁻¹, cos⁻¹ or tan⁻¹." },
            { name: "Angle of elevation", note: "Measured upwards from the horizontal." },
          ],
          quiz: [
            { q: "Which ratio uses opposite and adjacent?", options: ["sin", "cos", "tan", "none"], answer: 2, why: "tan = opposite ÷ adjacent." },
            { q: "Hypotenuse 10, angle 30°. Opposite side?", options: ["5", "8.66", "17.3", "20"], answer: 0, why: "10 × sin 30° = 10 × 0.5 = 5." },
            { q: "cos θ = 0.5. θ = ?", options: ["30°", "45°", "60°", "90°"], answer: 2, why: "cos 60° = 0.5." },
            { q: "The angle of depression is measured:", options: ["up from horizontal", "down from horizontal", "from vertical", "from the ground up"], answer: 1, why: "Depression looks down from the horizontal." },
          ],
          written: {
            prompt: "A ladder 6 m long rests against a wall, making an angle of 72° with the ground. How high up the wall does it reach, and how far is its foot from the wall? Give answers to 2 decimal places.",
            outline: "Height = 6 sin 72° ≈ 5.71 m. Distance = 6 cos 72° ≈ 1.85 m. Diagram/labels, correct ratios, rounding and units.",
          },
          cards: [
            ["sin θ =", "Opposite ÷ Hypotenuse"],
            ["tan 45° =", "1"],
            ["Calculator mode for these questions", "Degrees."],
          ],
        },
        {
          id: "probability",
          grade: 11,
          title: "Probability",
          summary: "Probability scale, combined events, tree diagrams and expected frequency.",
          sections: [
            {
              title: "Single events",
              body: "**Probability = number of favourable outcomes ÷ total number of outcomes**, on a scale from **0** (impossible) to **1** (certain).\n\nA bag has 3 red and 5 blue counters. P(red) = **3/8**. P(not red) = 1 − 3/8 = **5/8**.\n\n**Expected frequency = probability × number of trials**. Roll a fair die 120 times: expect 120 × 1/6 = **20** sixes.\n\n**Relative frequency** (experimental probability) = number of times it happened ÷ number of trials.",
            },
            {
              title: "Combined events",
              body: "For **independent** events, **multiply**: P(A and B) = P(A) × P(B).\nFor **mutually exclusive** events, **add**: P(A or B) = P(A) + P(B).\n\n**Tree diagrams**: multiply **along** the branches, add **between** outcomes.\n\nTwo coins: P(two heads) = ½ × ½ = **¼**. P(one head and one tail) = ½ × ½ + ½ × ½ = **½**.\n\n**Without replacement**, the second probability changes: from 3 red and 5 blue, P(red then red) = 3/8 × 2/7 = **6/56 = 3/28**.",
            },
          ],
          facts: [
            { name: "Probability", note: "Favourable outcomes ÷ total outcomes, from 0 to 1." },
            { name: "Independent events", note: "P(A and B) = P(A) × P(B)." },
            { name: "Expected frequency", note: "Probability × number of trials." },
          ],
          quiz: [
            { q: "P(rain) = 0.3. P(no rain) = ?", options: ["0.3", "0.7", "1.3", "0"], answer: 1, why: "1 − 0.3 = 0.7." },
            { q: "Probability of rolling a 4 on a fair die:", options: ["1/4", "1/6", "4/6", "1/2"], answer: 1, why: "One favourable outcome out of six." },
            { q: "P(two sixes with two dice):", options: ["1/6", "2/6", "1/36", "1/12"], answer: 2, why: "1/6 × 1/6." },
            { q: "P(event) = 0.2, 50 trials. Expected number?", options: ["2", "10", "25", "0.2"], answer: 1, why: "0.2 × 50 = 10." },
          ],
          written: {
            prompt: "A box has 4 green and 6 yellow balls. Two are taken out without replacement. Draw a tree diagram and find the probability that both are the same colour.",
            outline: "First: G 4/10, Y 6/10. Second given G: G 3/9, Y 6/9; given Y: G 4/9, Y 5/9. P(GG) = 12/90, P(YY) = 30/90. Same colour = 42/90 = 7/15.",
          },
          cards: [
            ["Tree diagrams: along or between?", "Multiply along, add between."],
            ["P(not A) =", "1 − P(A)"],
            ["Relative frequency", "Times it happened ÷ number of trials."],
          ],
        },
      ],
    },
    {
      id: "english",
      lessons: [
        {
          id: "summary",
          grade: 10,
          title: "Summary writing",
          summary: "Finding the relevant points in a passage and writing them concisely in your own words.",
          sections: [
            {
              title: "Finding the points",
              body: "1. Read the **question** carefully: what exactly must you summarise? (e.g. *the advantages of living on an island*)\n2. Read the passage and **underline only relevant points**.\n3. Ignore examples, repetition, quotations and figures of speech unless the question needs them.\n4. Make a **numbered list** of points in note form.\n\nThe exam usually has a **word limit**: count carefully and never go over.",
            },
            {
              title: "Writing it up",
              body: "- Write in **continuous prose** (paragraph form), not a list, unless told otherwise.\n- Use **your own words** as far as possible; key technical words may stay.\n- **Combine** points with connectives: *also, moreover, whereas, as a result*.\n- **Generalise**: replace a list with one word. *Mangoes, lychees and pineapples* → *tropical fruit*.\n- Do not add your own opinions or information that is not in the passage.\n\nCheck: every point included, own words, within the word limit, accurate grammar.",
            },
          ],
          facts: [
            { name: "Relevant points only", note: "Summarise exactly what the question asks; ignore examples and repetition." },
            { name: "Own words", note: "Paraphrase; keep only essential technical words." },
            { name: "Word limit", note: "Never exceed it; count your words." },
          ],
          quiz: [
            { q: "What should a summary leave out?", options: ["Main points", "Examples and repetition", "The topic", "Key facts"], answer: 1, why: "Examples and repetition are not main points." },
            { q: "Generalise “cars, buses and lorries”:", options: ["roads", "vehicles", "drivers", "transport workers"], answer: 1, why: "One word for the whole list." },
            { q: "Should you add your opinion to a summary?", options: ["Yes, at the end", "No", "Only if you agree", "Yes, in brackets"], answer: 1, why: "A summary only reports the passage." },
            { q: "The first step in summary writing is:", options: ["Start writing", "Read the question carefully", "Count words", "Write the conclusion"], answer: 1, why: "The question tells you which points matter." },
          ],
          written: {
            prompt: "In no more than 80 words, summarise the advantages AND disadvantages of tourism for Mauritius, using what you know from your Geography lessons. Write in continuous prose and your own words.",
            outline: "Advantages: jobs, foreign income, infrastructure, demand for local products/crafts. Disadvantages: pressure on beaches/reefs, water and energy use, seasonal/low-paid jobs, rising prices/land use. Continuous prose, ≤80 words, balanced.",
          },
          cards: [
            ["How do you keep a summary short?", "Leave out examples, combine points, generalise lists."],
            ["Format of a summary answer", "Continuous prose, unless told otherwise."],
            ["Generalise “football, tennis and swimming”", "Sports."],
          ],
        },
        {
          id: "directed-writing",
          grade: 11,
          title: "Directed and discursive writing",
          summary: "Writing for a given audience and purpose: letters, reports, speeches and balanced essays.",
          sections: [
            {
              title: "Audience, purpose, form",
              body: "Before writing, decide:\n- **Audience**: who is reading? (headteacher, friend, newspaper readers)\n- **Purpose**: inform, persuade, argue, describe, advise?\n- **Form**: letter, report, speech, article, email.\n\n**Formal letter**: your address, date, recipient's address, *Dear Sir/Madam*, clear paragraphs, *Yours faithfully* (name unknown) or *Yours sincerely* (name known).\n\n**Report**: title, headings, an introduction, findings, recommendations, neutral tone.\n\n**Speech**: greet the audience, use direct address (*you*), rhetorical questions, a memorable ending.",
            },
            {
              title: "The discursive essay",
              body: "A **discursive** essay looks at **both sides** before reaching a conclusion.\n\n1. **Introduction**: explain the issue and why it matters.\n2. **Arguments for** (two paragraphs, each with evidence).\n3. **Arguments against** (two paragraphs).\n4. **Conclusion**: weigh the arguments and give your reasoned view.\n\nUse a formal tone, avoid slang, vary sentence openings, and link paragraphs: *On the other hand, Admittedly, Nevertheless, Taking everything into account*.",
            },
          ],
          facts: [
            { name: "Yours faithfully / sincerely", note: "Faithfully when you don't know the name (Dear Sir/Madam); sincerely when you do." },
            { name: "Discursive essay", note: "Presents both sides before a reasoned conclusion." },
            { name: "Audience and purpose", note: "Decide who you write for and why before choosing tone and form." },
          ],
          quiz: [
            { q: "A letter starting “Dear Sir” should end:", options: ["Yours sincerely", "Yours faithfully", "Love from", "Cheers"], answer: 1, why: "Name unknown: Yours faithfully." },
            { q: "A discursive essay:", options: ["argues one side only", "presents both sides then concludes", "tells a story", "describes a place"], answer: 1, why: "It discusses both sides." },
            { q: "Which form uses headings?", options: ["Speech", "Report", "Story", "Diary"], answer: 1, why: "Reports use headings." },
            { q: "Which phrase introduces a counter-point?", options: ["Furthermore", "On the other hand", "In addition", "Firstly"], answer: 1, why: "It signals the other side." },
          ],
          written: {
            prompt: "“Homework should be abolished for secondary school students.” Write a discursive essay of 350 to 450 words.",
            outline: "Introduction framing the issue; at least two arguments for and two against with examples; formal tone; varied linking; reasoned conclusion; accurate grammar, punctuation and paragraphing; within word range.",
          },
          cards: [
            ["Three questions before writing", "Audience? Purpose? Form?"],
            ["Features of a speech", "Greeting, direct address, rhetorical questions, memorable ending."],
            ["Structure of a discursive essay", "Intro, arguments for, arguments against, reasoned conclusion."],
          ],
        },
        {
          id: "language-analysis",
          grade: 11,
          title: "Analysing a writer's use of language",
          summary: "How to explain the effect of words and images in a passage, as Cambridge papers ask.",
          sections: [
            {
              title: "What examiners want",
              body: "Questions like *“Explain how the writer creates a sense of danger”* need you to:\n\n1. **Select** short, precise quotations (a word or phrase, not whole sentences).\n2. **Identify** the technique if there is one (metaphor, verb choice, contrast, sentence length).\n3. **Explain the effect**: what it suggests, what picture it creates, how it makes the reader feel.\n\nFocus on **connotations**: the ideas and feelings a word carries beyond its dictionary meaning. *“The waves* ***clawed*** *at the boat”*: *clawed* suggests a wild animal attacking, making the sea seem alive and vicious.",
            },
            {
              title: "Building a strong answer",
              body: "- Zoom in on **single words**: why *crept* and not *walked*?\n- Comment on **sentence structure**: short sentences build tension; lists can suggest chaos or abundance.\n- Avoid vague comments like *“it makes the reader want to read on”* or *“it creates a picture in your mind”* without saying **what** picture.\n- Link back to the question every time.\n\n*The writer describes the market as “a* ***boiling*** *pot of colour and noise”. The metaphor suggests the market is hot, crowded and bubbling with energy, conveying how overwhelming it feels.*",
            },
          ],
          facts: [
            { name: "Connotation", note: "The ideas and feelings a word suggests beyond its literal meaning." },
            { name: "Short quotations", note: "Quote the key word or phrase, not whole sentences." },
            { name: "Effect", note: "Say what the language suggests and how the reader is meant to feel." },
          ],
          quiz: [
            { q: "Which comment is strongest?", options: ["It is a good word.", "It makes you want to read on.", "“Crept” suggests secrecy and fear, as if the character dreads being heard.", "It is a verb."], answer: 2, why: "It explains the precise effect." },
            { q: "Short sentences often:", options: ["slow the reader down calmly", "build tension or shock", "show boredom", "have no effect"], answer: 1, why: "They create pace and tension." },
            { q: "What is a connotation?", options: ["A dictionary definition", "The feelings and ideas a word suggests", "A spelling rule", "A type of sentence"], answer: 1, why: "Connotations go beyond the literal meaning." },
            { q: "How long should a quotation usually be?", options: ["A whole paragraph", "A few key words", "Two sentences", "None needed"], answer: 1, why: "Short, precise quotations." },
          ],
          written: {
            prompt: "Write your own paragraph (about 100 words) describing a busy bus station in Port Louis. Then choose two phrases from your paragraph and explain the effect of the words you chose, as an examiner would want.",
            outline: "Vivid descriptive paragraph with deliberate word choices; two analyses each quoting a short phrase, naming a technique where relevant, and explaining connotations and effect on the reader.",
          },
          cards: [
            ["Three steps in a language answer", "Select a quotation, identify the technique, explain the effect."],
            ["Connotations of “clawed”", "An attacking animal: wild, violent, dangerous."],
            ["Effect of a list", "Can suggest abundance, chaos or overwhelming detail."],
          ],
        },
      ],
    },
    {
      id: "french",
      lessons: [
        {
          id: "subjonctif",
          grade: 10,
          title: "Le subjonctif présent",
          summary: "How to form the present subjunctive and when French requires it.",
          sections: [
            {
              title: "Former le subjonctif",
              body: "Prends le radical de **ils** au présent, enlève **-ent**, ajoute : **-e, -es, -e, -ions, -iez, -ent**.\n\n- ils parl-ent → que je parl**e**\n- ils finiss-ent → que tu finiss**es**\n- ils prenn-ent → qu'il prenn**e** (mais que nous pren**ions**)\n\nIrréguliers à connaître : **être** (que je sois, que nous soyons), **avoir** (que j'aie, qu'il ait), **faire** (que je fasse), **aller** (que j'aille, que nous allions), **pouvoir** (que je puisse), **savoir** (que je sache), **vouloir** (que je veuille).",
            },
            {
              title: "Quand l'utiliser",
              body: "Le subjonctif s'emploie après des expressions de :\n- **volonté** : *Je veux que tu* ***viennes****.*\n- **obligation** : *Il faut que nous* ***partions****.*\n- **sentiment** : *Je suis content qu'il* ***soit*** *là.*\n- **doute** : *Je doute qu'elle* ***puisse*** *venir.*\n- certaines conjonctions : *bien que, pour que, avant que, à condition que*.\n\nAttention : après *penser que* et *croire que* à la forme affirmative, on utilise l'**indicatif** : *Je pense qu'il* ***vient****.*",
            },
          ],
          facts: [
            { name: "Formation du subjonctif", note: "Radical de ils au présent + -e, -es, -e, -ions, -iez, -ent." },
            { name: "Il faut que", note: "Toujours suivi du subjonctif." },
            { name: "Penser que / croire que", note: "Indicatif à l'affirmatif, subjonctif à la forme négative ou interrogative." },
          ],
          quiz: [
            { q: "Il faut que tu ___ (faire) tes devoirs.", options: ["fais", "fasses", "feras", "faisais"], answer: 1, why: "Il faut que + subjonctif : fasses." },
            { q: "Je veux que vous ___ (être) à l'heure.", options: ["êtes", "soyez", "serez", "étiez"], answer: 1, why: "Être au subjonctif : soyez." },
            { q: "Bien qu'il ___ (pleuvoir), nous sortons.", options: ["pleut", "pleuve", "pleuvra", "pleuvait"], answer: 1, why: "Bien que + subjonctif." },
            { q: "Je pense qu'elle ___ raison.", options: ["ait", "a", "aie", "aura eu"], answer: 1, why: "Penser que à l'affirmatif : indicatif." },
          ],
          written: {
            prompt: "Écris un paragraphe de 100 mots de conseils à un ami qui prépare ses examens. Utilise au moins cinq verbes au subjonctif après des expressions différentes (il faut que, je souhaite que, pour que, bien que, avant que...).",
            outline: "Cinq subjonctifs corrects après cinq déclencheurs variés; formes irrégulières correctes; texte cohérent sur le thème.",
          },
          cards: [
            ["Subjonctif de aller : que je / que nous", "que j'aille / que nous allions"],
            ["Trois conjonctions + subjonctif", "bien que, pour que, avant que"],
            ["« Je crois que » à l'affirmatif + ?", "Indicatif."],
          ],
        },
        {
          id: "lettre-formelle",
          grade: 10,
          title: "La lettre formelle",
          summary: "Writing a formal letter in French: layout, set phrases and register.",
          sections: [
            {
              title: "La présentation",
              body: "- **En haut à gauche** : tes nom et adresse.\n- **À droite** : le nom et l'adresse du destinataire, puis le lieu et la date (*Port-Louis, le 5 juin 2027*).\n- **Objet** : le sujet de la lettre (*Objet : demande de stage*).\n- **Formule d'appel** : *Madame, Monsieur,*\n- **Corps** : introduction (pourquoi tu écris), développement, conclusion.\n- **Formule de politesse** puis signature.",
            },
            {
              title: "Les formules utiles",
              body: "- Commencer : *Je me permets de vous écrire afin de... / Suite à votre annonce parue dans...*\n- Demander : *Je vous serais reconnaissant(e) de bien vouloir...*\n- Conclure : *Dans l'attente de votre réponse,*\n- Formule de politesse : *je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.*\n\nRegistre **soutenu** : vouvoiement, pas d'abréviations, phrases complètes, conditionnel de politesse (*je souhaiterais, pourriez-vous*).",
            },
          ],
          facts: [
            { name: "Formule d'appel", note: "Madame, Monsieur, (si le nom est inconnu)." },
            { name: "Formule de politesse", note: "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées." },
            { name: "Registre soutenu", note: "Vouvoiement, conditionnel de politesse, pas d'abréviations." },
          ],
          quiz: [
            { q: "Comment commence une lettre au directeur d'un hôtel ?", options: ["Salut,", "Cher ami,", "Madame, Monsieur,", "Coucou,"], answer: 2, why: "Formule d'appel formelle." },
            { q: "« Je souhaiterais » est un exemple de :", options: ["futur", "conditionnel de politesse", "passé composé", "impératif"], answer: 1, why: "Le conditionnel adoucit la demande." },
            { q: "Où écrit-on l'objet ?", options: ["Après la signature", "Avant la formule d'appel", "Dans la conclusion", "Nulle part"], answer: 1, why: "L'objet précède Madame, Monsieur." },
            { q: "Dans une lettre formelle, on utilise :", options: ["tu", "vous", "on", "toi"], answer: 1, why: "Le vouvoiement est de rigueur." },
          ],
          written: {
            prompt: "Écris une lettre formelle (150 mots) au responsable d'un hôtel de Belle Mare pour demander un stage d'été à la réception.",
            outline: "Présentation complète (adresses, lieu/date, objet); Madame, Monsieur; introduction avec la raison; qualités et disponibilités; demande polie au conditionnel; formule de politesse correcte; vouvoiement constant.",
          },
          cards: [
            ["Formule pour conclure avant la politesse", "Dans l'attente de votre réponse,"],
            ["Où mettre le lieu et la date ?", "À droite, sous l'adresse du destinataire."],
            ["Une phrase pour commencer", "Je me permets de vous écrire afin de..."],
          ],
        },
        {
          id: "comprehension-texte",
          grade: 11,
          title: "Compréhension et résumé de texte",
          summary: "Answering comprehension questions and writing a résumé in French for the School Certificate.",
          sections: [
            {
              title: "Répondre aux questions",
              body: "- Lis le texte **deux fois** : une fois pour le sens général, une fois en détail.\n- Repère les **mots-clés** de la question.\n- Réponds avec **tes propres mots** et des **phrases complètes**, sauf si on te demande de **relever** (citer) un mot ou une expression : dans ce cas, mets-le **entre guillemets**.\n- Pour une question de **vocabulaire**, donne un synonyme qui pourrait remplacer le mot dans la phrase.",
            },
            {
              title: "Le résumé",
              body: "Un résumé réduit le texte en gardant **les idées essentielles** et **l'ordre du texte**.\n\n1. Repère l'idée principale de chaque paragraphe.\n2. Supprime les exemples, les répétitions, les détails.\n3. Reformule avec **tes propres mots**, sans citer le texte.\n4. N'ajoute **aucune opinion personnelle**.\n5. Respecte le **nombre de mots** demandé (souvent ± 10 %).\n\nUtilise des connecteurs pour enchaîner les idées : *d'abord, ensuite, en effet, cependant, enfin*.",
            },
          ],
          facts: [
            { name: "Relever", note: "Citer exactement le texte, entre guillemets." },
            { name: "Résumé", note: "Idées essentielles, ordre du texte, propres mots, sans opinion." },
            { name: "Nombre de mots", note: "Respecter la longueur demandée, souvent à 10 % près." },
          ],
          quiz: [
            { q: "« Relevez une expression » signifie :", options: ["Expliquer avec tes mots", "Citer exactement le texte", "Résumer", "Traduire"], answer: 1, why: "Relever = citer entre guillemets." },
            { q: "Dans un résumé, on garde :", options: ["les exemples", "les idées essentielles", "son opinion", "les citations"], answer: 1, why: "Seules les idées essentielles." },
            { q: "L'ordre des idées dans un résumé :", options: ["libre", "inverse", "celui du texte", "alphabétique"], answer: 2, why: "On suit l'ordre du texte." },
            { q: "Peut-on donner son avis dans un résumé ?", options: ["Oui", "Non", "À la fin seulement", "Si on est d'accord"], answer: 1, why: "Le résumé est objectif." },
          ],
          written: {
            prompt: "Résume en 60 mots environ la leçon « Le texte argumentatif » de Grade 9 (structure, opinion, connecteurs), comme si tu l'expliquais à un camarade. Puis donne un synonyme de « essentiel » et de « cependant ».",
            outline: "Résumé ~60 mots : introduction avec position, arguments avec exemples, conclusion; expressions d'opinion; connecteurs (ajout, opposition, conclusion); propres mots. Synonymes : essentiel = principal/fondamental; cependant = pourtant/néanmoins.",
          },
          cards: [
            ["Quatre règles du résumé", "Idées essentielles, ordre du texte, propres mots, pas d'opinion."],
            ["Synonyme de cependant", "pourtant, néanmoins, toutefois"],
            ["Comment répondre à une question ouverte ?", "Phrases complètes, avec tes propres mots."],
          ],
        },
      ],
    },
    {
      id: "physics",
      lessons: [
        {
          id: "motion",
          grade: 10,
          title: "Motion and Newton's laws",
          summary: "Speed, velocity and acceleration, motion graphs, and Newton's three laws.",
          sections: [
            {
              title: "Describing motion",
              body: "- **Speed** = distance ÷ time (scalar).\n- **Velocity** = speed in a given direction (vector).\n- **Acceleration** = change in velocity ÷ time: **a = (v − u) ÷ t**, in **m/s²**.\n\n**Distance–time graph**: the gradient is the **speed**; a flat line means stationary.\n**Speed–time graph**: the gradient is the **acceleration**; the **area under** the line is the **distance travelled**.\n\nA car going from 0 to 20 m/s in 5 s has a = 20 ÷ 5 = **4 m/s²**.",
            },
            {
              title: "Newton's laws",
              body: "1. **First law**: an object stays at rest or moves at constant velocity unless a **resultant force** acts on it.\n2. **Second law**: **F = m × a**. A resultant force of 1,200 N on a 800 kg car gives a = 1.5 m/s².\n3. **Third law**: when A pushes on B, B pushes back on A with an **equal and opposite** force.\n\n**Weight** W = m × g (g ≈ 10 N/kg). **Terminal velocity**: a falling object speeds up until air resistance equals its weight, then falls at constant speed.",
            },
          ],
          facts: [
            { name: "Acceleration", note: "a = (v − u) ÷ t, measured in m/s²." },
            { name: "Newton's second law", note: "F = m × a." },
            { name: "Speed–time graph", note: "Gradient = acceleration; area under graph = distance." },
          ],
          quiz: [
            { q: "Units of acceleration:", options: ["m/s", "m/s²", "N", "kg"], answer: 1, why: "Metres per second per second." },
            { q: "Force needed to accelerate 50 kg at 2 m/s²:", options: ["25 N", "52 N", "100 N", "48 N"], answer: 2, why: "F = 50 × 2 = 100 N." },
            { q: "On a distance–time graph, a horizontal line means:", options: ["constant speed", "accelerating", "stationary", "decelerating"], answer: 2, why: "Distance is not changing." },
            { q: "At terminal velocity:", options: ["weight > air resistance", "air resistance = weight", "acceleration is maximum", "the object stops"], answer: 1, why: "Forces balance, so no acceleration." },
          ],
          written: {
            prompt: "A bus accelerates uniformly from rest to 15 m/s in 10 s, travels at 15 m/s for 20 s, then decelerates uniformly to rest in 5 s. Sketch the speed–time graph and calculate (a) the first acceleration, (b) the total distance travelled.",
            outline: "(a) 15 ÷ 10 = 1.5 m/s². (b) Areas: ½×10×15 = 75 m; 20×15 = 300 m; ½×5×15 = 37.5 m; total 412.5 m. Correct graph shape.",
          },
          cards: [
            ["Newton's third law", "Every action has an equal and opposite reaction force."],
            ["Area under a speed–time graph", "Distance travelled."],
            ["Velocity vs speed", "Velocity includes direction."],
          ],
        },
        {
          id: "electricity",
          grade: 10,
          title: "Current, voltage and resistance",
          summary: "Ohm's law, series and parallel circuits, electrical power and energy cost.",
          sections: [
            {
              title: "Ohm's law and circuits",
              body: "- **Current (I)**: flow of charge, in **amperes (A)**, measured with an **ammeter** in series.\n- **Voltage (V)**: energy per unit charge, in **volts (V)**, measured with a **voltmeter** in parallel.\n- **Resistance (R)**: opposition to current, in **ohms (Ω)**.\n\n**V = I × R**\n\n**Series**: same current everywhere; voltages add up; total R = R₁ + R₂.\n**Parallel**: same voltage across each branch; currents add up; total resistance is **less** than the smallest branch: 1/R = 1/R₁ + 1/R₂.",
            },
            {
              title: "Power and energy",
              body: "**Power P = V × I** (watts, W). Also P = I²R.\n\n**Energy E = P × t**. Electricity companies charge per **kilowatt-hour (kWh)**: 1 kW used for 1 hour.\n\nA 2 kW kettle used for 0.25 h uses 0.5 kWh. At Rs 6 per kWh, that costs **Rs 3**.\n\n**Safety**: the **fuse** melts if the current is too large; the **earth wire** protects against shocks from metal cases; **circuit breakers** switch off automatically.",
            },
          ],
          facts: [
            { name: "Ohm's law", note: "V = I × R." },
            { name: "Electrical power", note: "P = V × I, in watts." },
            { name: "Kilowatt-hour", note: "Energy used by 1 kW for 1 hour; the unit on electricity bills." },
          ],
          quiz: [
            { q: "A 12 V supply drives 3 A. Resistance?", options: ["36 Ω", "4 Ω", "0.25 Ω", "15 Ω"], answer: 1, why: "R = V ÷ I = 12 ÷ 3." },
            { q: "How is an ammeter connected?", options: ["In parallel", "In series", "Across the cell", "It is not connected"], answer: 1, why: "Ammeters go in series." },
            { q: "Two 6 Ω resistors in series give:", options: ["3 Ω", "6 Ω", "12 Ω", "36 Ω"], answer: 2, why: "Series resistances add." },
            { q: "Power of a 230 V device drawing 2 A:", options: ["115 W", "232 W", "460 W", "4.6 W"], answer: 2, why: "P = 230 × 2." },
          ],
          written: {
            prompt: "A 1.5 kW iron is used for 2 hours every week. Electricity costs Rs 6.50 per kWh. Calculate the energy used per week and the cost over 4 weeks. Then explain why the iron has an earth wire.",
            outline: "1.5 × 2 = 3 kWh/week; 4 weeks = 12 kWh; 12 × 6.50 = Rs 78. Earth wire: if a live wire touches the metal case, current flows to earth, the fuse blows, preventing electric shock.",
          },
          cards: [
            ["Unit of resistance", "Ohm (Ω)."],
            ["Parallel circuits: what is the same in each branch?", "The voltage."],
            ["Energy cost formula", "kWh used × price per kWh."],
          ],
        },
        {
          id: "waves",
          grade: 11,
          title: "Waves, light and sound",
          summary: "Wave properties, the wave equation, reflection, refraction and the electromagnetic spectrum.",
          sections: [
            {
              title: "Wave basics",
              body: "Waves transfer **energy** without transferring matter.\n- **Transverse**: vibrations at right angles to the direction of travel (light, water waves).\n- **Longitudinal**: vibrations along the direction of travel (sound).\n\n**Amplitude**: maximum displacement. **Wavelength (λ)**: distance between two crests. **Frequency (f)**: waves per second, in **hertz (Hz)**.\n\n**Wave speed v = f × λ**. A wave of 50 Hz and wavelength 4 m has speed **200 m/s**.",
            },
            {
              title: "Light, sound and the spectrum",
              body: "**Reflection**: angle of incidence = angle of reflection.\n**Refraction**: light changes speed and bends when it enters a new material, towards the normal when entering a denser one (air → glass).\n\n**Sound** needs a medium; it cannot travel through a vacuum. It travels at about **340 m/s** in air, faster in water and solids. Humans hear about **20 Hz to 20,000 Hz**.\n\n**Electromagnetic spectrum** (long to short wavelength): radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. All travel at **3 × 10⁸ m/s** in a vacuum.",
            },
          ],
          facts: [
            { name: "Wave equation", note: "v = f × λ." },
            { name: "Speed of light in a vacuum", note: "3 × 10⁸ m/s." },
            { name: "Electromagnetic spectrum order", note: "Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma." },
          ],
          quiz: [
            { q: "Sound waves are:", options: ["transverse", "longitudinal", "electromagnetic", "not waves"], answer: 1, why: "Sound vibrates along its direction of travel." },
            { q: "f = 200 Hz, λ = 1.7 m. Speed?", options: ["117.6 m/s", "201.7 m/s", "340 m/s", "34 m/s"], answer: 2, why: "200 × 1.7 = 340 m/s." },
            { q: "Which has the shortest wavelength?", options: ["Radio", "Infrared", "Ultraviolet", "Gamma rays"], answer: 3, why: "Gamma rays are at the short end." },
            { q: "Light entering glass from air bends:", options: ["away from the normal", "towards the normal", "not at all", "back out"], answer: 1, why: "It slows down in the denser medium." },
          ],
          written: {
            prompt: "During a storm you see lightning and hear thunder 3 seconds later. Explain why there is a delay and calculate how far away the storm is (speed of sound 340 m/s).",
            outline: "Light travels much faster (3 × 10⁸ m/s) so arrives almost instantly; sound is slower; distance = 340 × 3 = 1020 m ≈ 1 km.",
          },
          cards: [
            ["Unit of frequency", "Hertz (Hz)."],
            ["Can sound travel through a vacuum?", "No, it needs a medium."],
            ["Law of reflection", "Angle of incidence = angle of reflection."],
          ],
        },
      ],
    },
    {
      id: "chemistry",
      lessons: [
        {
          id: "atomic-structure",
          grade: 10,
          title: "Atoms and the Periodic Table",
          summary: "Protons, neutrons and electrons, electron shells, isotopes and the arrangement of the Periodic Table.",
          sections: [
            {
              title: "Inside the atom",
              body: "| Particle | Charge | Relative mass | Where |\n|---|---|---|---|\n| Proton | +1 | 1 | nucleus |\n| Neutron | 0 | 1 | nucleus |\n| Electron | −1 | 1/1840 | shells |\n\n- **Atomic (proton) number**: number of protons.\n- **Mass (nucleon) number**: protons + neutrons.\n- Atoms are neutral: electrons = protons.\n\n**Isotopes** have the same number of protons but different numbers of neutrons, e.g. carbon-12 and carbon-14.\n\nElectrons fill shells: **2, 8, 8**. Sodium (11 electrons) is **2.8.1**.",
            },
            {
              title: "The Periodic Table",
              body: "Elements are arranged in order of **atomic number**.\n- **Groups** (columns): same number of outer electrons, so similar reactions. Group 1 metals have 1 outer electron.\n- **Periods** (rows): same number of shells.\n\n- **Group 1** (alkali metals): soft, very reactive with water; reactivity **increases** down the group.\n- **Group 7** (halogens): reactivity **decreases** down the group.\n- **Group 0/8** (noble gases): full outer shell, unreactive.\n\nMetals are on the left, non-metals on the right.",
            },
          ],
          facts: [
            { name: "Atomic number", note: "Number of protons in the nucleus." },
            { name: "Isotopes", note: "Same number of protons, different numbers of neutrons." },
            { name: "Groups", note: "Elements in a group have the same number of outer-shell electrons." },
          ],
          quiz: [
            { q: "An atom has 17 protons and 18 neutrons. Mass number?", options: ["17", "18", "35", "1"], answer: 2, why: "17 + 18 = 35." },
            { q: "Electron arrangement of magnesium (12):", options: ["2.8.2", "2.10", "8.2.2", "2.2.8"], answer: 0, why: "2 + 8 + 2." },
            { q: "Which group contains the noble gases?", options: ["Group 1", "Group 2", "Group 7", "Group 0"], answer: 3, why: "Group 0 (or 8) has full outer shells." },
            { q: "Reactivity of Group 1 metals going down the group:", options: ["decreases", "increases", "stays the same", "stops"], answer: 1, why: "The outer electron is lost more easily." },
          ],
          written: {
            prompt: "Chlorine has two isotopes, chlorine-35 and chlorine-37. Explain what isotopes are, state the number of protons, neutrons and electrons in each, and give the electron arrangement of chlorine.",
            outline: "Isotopes: same protons, different neutrons. Cl-35: 17 p, 18 n, 17 e. Cl-37: 17 p, 20 n, 17 e. Arrangement 2.8.7.",
          },
          cards: [
            ["Charge of a neutron", "0 (neutral)."],
            ["What do elements in the same group share?", "The same number of outer electrons."],
            ["Electron arrangement of sodium", "2.8.1"],
          ],
        },
        {
          id: "bonding",
          grade: 10,
          title: "Chemical bonding",
          summary: "Ionic, covalent and metallic bonding and how bonding explains properties.",
          sections: [
            {
              title: "Ionic and covalent bonds",
              body: "Atoms bond to get a **full outer shell**.\n\n**Ionic bonding** (metal + non-metal): electrons are **transferred**. Sodium loses one electron to become Na⁺; chlorine gains one to become Cl⁻. Opposite ions attract strongly in a **giant lattice**. Ionic compounds have **high melting points** and conduct electricity **when molten or dissolved**, not when solid.\n\n**Covalent bonding** (non-metal + non-metal): electrons are **shared** in pairs. Water H₂O, methane CH₄, oxygen O₂ (a double bond). Simple molecules have **low melting points** and do not conduct.",
            },
            {
              title: "Giant structures and metals",
              body: "**Giant covalent** structures have very high melting points:\n- **Diamond**: each carbon bonded to 4 others; very hard; does not conduct.\n- **Graphite**: layers of carbon that slide; soft; **conducts** because of free electrons.\n\n**Metallic bonding**: positive metal ions in a **sea of delocalised electrons**. This makes metals good **conductors** of heat and electricity, and **malleable** (layers can slide).",
            },
          ],
          facts: [
            { name: "Ionic bonding", note: "Transfer of electrons between a metal and a non-metal, forming ions." },
            { name: "Covalent bonding", note: "Sharing of electron pairs between non-metals." },
            { name: "Metallic bonding", note: "Positive ions in a sea of delocalised electrons." },
          ],
          quiz: [
            { q: "Sodium chloride has which bonding?", options: ["Covalent", "Ionic", "Metallic", "None"], answer: 1, why: "Metal + non-metal: ionic." },
            { q: "Why does graphite conduct electricity?", options: ["It has ions", "It has delocalised electrons", "It is a metal", "It is wet"], answer: 1, why: "Each carbon has one free electron." },
            { q: "Ionic compounds conduct when:", options: ["solid", "molten or dissolved", "never", "cold"], answer: 1, why: "Ions must be free to move." },
            { q: "How many covalent bonds does carbon form in diamond?", options: ["1", "2", "3", "4"], answer: 3, why: "Each carbon bonds to four others." },
          ],
          written: {
            prompt: "Explain, in terms of structure and bonding, why salt (sodium chloride) has a high melting point but water has a low one.",
            outline: "NaCl: giant ionic lattice; strong electrostatic attraction between Na⁺ and Cl⁻ in all directions; lots of energy to break. Water: simple covalent molecules; weak forces between molecules; little energy needed to separate them (covalent bonds inside not broken).",
          },
          cards: [
            ["Ion formed by magnesium", "Mg²⁺"],
            ["Why are metals malleable?", "Layers of ions can slide over each other."],
            ["Diamond vs graphite: which conducts?", "Graphite."],
          ],
        },
        {
          id: "moles",
          grade: 11,
          title: "The mole and calculations",
          summary: "Relative formula mass, moles, balanced equations and reacting masses.",
          sections: [
            {
              title: "Moles",
              body: "**Relative formula mass (Mr)**: add the relative atomic masses (Ar). H₂O: 2 × 1 + 16 = **18**. CO₂: 12 + 2 × 16 = **44**.\n\nOne **mole** of a substance has a mass equal to its Mr in grams, and contains **6.02 × 10²³** particles (Avogadro's number).\n\n**moles = mass ÷ Mr**\n\n22 g of CO₂ is 22 ÷ 44 = **0.5 mol**.\n\nFor gases at room temperature and pressure, **1 mole occupies 24 dm³**.",
            },
            {
              title: "Reacting masses",
              body: "A balanced equation gives the **mole ratio**.\n\n**2Mg + O₂ → 2MgO**\n\nHow much MgO forms from 12 g of Mg? (Ar Mg = 24, O = 16)\n1. Moles of Mg: 12 ÷ 24 = 0.5 mol\n2. Ratio Mg : MgO = 2 : 2 = 1 : 1, so 0.5 mol MgO\n3. Mass: 0.5 × 40 = **20 g**\n\n**Percentage yield** = actual yield ÷ theoretical yield × 100%.",
            },
          ],
          facts: [
            { name: "Moles", note: "moles = mass ÷ Mr." },
            { name: "Avogadro's number", note: "6.02 × 10²³ particles in one mole." },
            { name: "Molar gas volume", note: "24 dm³ per mole at room temperature and pressure." },
          ],
          quiz: [
            { q: "Mr of NaOH (Na 23, O 16, H 1):", options: ["40", "39", "24", "41"], answer: 0, why: "23 + 16 + 1 = 40." },
            { q: "Moles in 36 g of water (Mr 18):", options: ["0.5", "2", "18", "648"], answer: 1, why: "36 ÷ 18 = 2." },
            { q: "Volume of 0.25 mol of gas at RTP:", options: ["6 dm³", "24 dm³", "96 dm³", "0.25 dm³"], answer: 0, why: "0.25 × 24 = 6." },
            { q: "Expected 50 g, obtained 40 g. Percentage yield?", options: ["40%", "80%", "125%", "90%"], answer: 1, why: "40 ÷ 50 × 100." },
          ],
          written: {
            prompt: "Calcium carbonate decomposes on heating: CaCO₃ → CaO + CO₂. What mass of calcium oxide is made from 25 g of calcium carbonate, and what volume of CO₂ is given off at RTP? (Ca 40, C 12, O 16)",
            outline: "Mr CaCO₃ = 100; 25 ÷ 100 = 0.25 mol. 1:1:1 ratio. CaO Mr 56: 0.25 × 56 = 14 g. CO₂ 0.25 × 24 = 6 dm³.",
          },
          cards: [
            ["Mr of CO₂", "44"],
            ["Mass from moles", "mass = moles × Mr"],
            ["Avogadro's number", "6.02 × 10²³"],
          ],
        },
      ],
    },
    {
      id: "biology",
      lessons: [
        {
          id: "enzymes-nutrition",
          grade: 10,
          title: "Enzymes and human nutrition",
          summary: "How enzymes work, factors affecting them, and their role in digestion.",
          sections: [
            {
              title: "Enzymes",
              body: "**Enzymes** are **biological catalysts**: proteins that speed up reactions without being used up.\n\nEach enzyme has an **active site** with a specific shape that fits its **substrate** (the **lock and key** model).\n\n- **Temperature**: activity rises to an **optimum** (about **37 °C** in humans); above it the enzyme **denatures**: the active site changes shape and no longer fits.\n- **pH**: each enzyme has an optimum pH. Pepsin in the stomach works best at about **pH 2**; most others near pH 7.",
            },
            {
              title: "Digestive enzymes",
              body: "| Enzyme | Breaks down | Into | Made in |\n|---|---|---|---|\n| Amylase | starch | maltose (sugars) | salivary glands, pancreas |\n| Protease (e.g. pepsin) | proteins | amino acids | stomach, pancreas |\n| Lipase | fats | fatty acids + glycerol | pancreas |\n\n**Bile**, made in the liver and stored in the gall bladder, **emulsifies** fats into small droplets (more surface area for lipase) and neutralises stomach acid.\n\nThe **small intestine** has **villi** that give a huge surface area for **absorption**.",
            },
          ],
          facts: [
            { name: "Enzyme", note: "A protein that acts as a biological catalyst." },
            { name: "Denaturation", note: "High temperature or wrong pH changes the active site so the substrate no longer fits." },
            { name: "Bile", note: "Emulsifies fats and neutralises stomach acid; made in the liver." },
          ],
          quiz: [
            { q: "Amylase breaks down:", options: ["proteins", "fats", "starch", "DNA"], answer: 2, why: "Amylase digests starch." },
            { q: "Optimum temperature of most human enzymes:", options: ["0 °C", "20 °C", "37 °C", "100 °C"], answer: 2, why: "Body temperature." },
            { q: "What happens to an enzyme at 70 °C?", options: ["Works faster", "Denatures", "Becomes a substrate", "Nothing"], answer: 1, why: "The active site changes shape." },
            { q: "What increases surface area for absorption in the small intestine?", options: ["Villi", "Bile", "Teeth", "Acid"], answer: 0, why: "Villi are finger-like projections." },
          ],
          written: {
            prompt: "Describe an experiment to find the effect of temperature on the enzyme amylase, and explain the results you would expect using the lock-and-key model.",
            outline: "Starch + amylase at different temperatures (water baths); sample at intervals with iodine (blue-black → orange-brown when starch gone); time how long. Expect fastest near 37 °C; slower when cold (less kinetic energy, fewer collisions); stops when hot (denatured active site).",
          },
          cards: [
            ["Products of fat digestion", "Fatty acids and glycerol."],
            ["Optimum pH of pepsin", "About pH 2."],
            ["Lock-and-key model", "The substrate fits the enzyme's active site like a key in a lock."],
          ],
        },
        {
          id: "photosynthesis-respiration",
          grade: 10,
          title: "Photosynthesis and respiration",
          summary: "The equations, limiting factors, and aerobic and anaerobic respiration.",
          sections: [
            {
              title: "Photosynthesis",
              body: "**carbon dioxide + water → glucose + oxygen** (light energy, chlorophyll)\n\n**6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂**\n\nIt happens in **chloroplasts**, mainly in the **palisade cells** of the leaf. Leaves are adapted: broad and thin, many chloroplasts, **stomata** for gas exchange.\n\n**Limiting factors**: light intensity, carbon dioxide concentration and temperature. The rate is limited by whichever is in shortest supply.\n\nTest a leaf for starch with **iodine**: blue-black means starch is present.",
            },
            {
              title: "Respiration",
              body: "Respiration releases energy from glucose in **every living cell**, all the time.\n\n**Aerobic** (with oxygen), in mitochondria:\n**glucose + oxygen → carbon dioxide + water** (+ lots of energy)\n\n**Anaerobic** (without oxygen):\n- In **muscles**: glucose → **lactic acid** (+ a little energy). This causes an **oxygen debt**.\n- In **yeast**: glucose → **ethanol + carbon dioxide** (fermentation), used in baking and brewing.\n\nPhotosynthesis stores energy; respiration releases it.",
            },
          ],
          facts: [
            { name: "Photosynthesis equation", note: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light, chlorophyll)." },
            { name: "Aerobic respiration", note: "Glucose + oxygen → carbon dioxide + water, releasing energy." },
            { name: "Anaerobic respiration in muscles", note: "Glucose → lactic acid, releasing less energy." },
          ],
          quiz: [
            { q: "Where does photosynthesis happen?", options: ["Mitochondria", "Chloroplasts", "Nucleus", "Vacuole"], answer: 1, why: "Chloroplasts contain chlorophyll." },
            { q: "Products of aerobic respiration:", options: ["Glucose and oxygen", "Carbon dioxide and water", "Lactic acid", "Ethanol"], answer: 1, why: "Glucose + oxygen → CO₂ + water." },
            { q: "Yeast fermentation produces:", options: ["lactic acid", "ethanol and CO₂", "oxygen", "starch"], answer: 1, why: "Used in bread and brewing." },
            { q: "Which is NOT a limiting factor of photosynthesis?", options: ["Light", "CO₂", "Temperature", "Oxygen"], answer: 3, why: "Oxygen is a product, not a limiting factor." },
          ],
          written: {
            prompt: "A farmer in Mauritius grows tomatoes in a greenhouse. Suggest three ways to increase the rate of photosynthesis and explain why each works. Mention limiting factors.",
            outline: "Extra lighting/longer light (light intensity); burn paraffin or add CO₂ (CO₂ concentration); heating to optimum (enzymes in photosynthesis); explain limiting factor idea and diminishing return when another factor limits.",
          },
          cards: [
            ["Test for starch", "Iodine turns blue-black."],
            ["What is oxygen debt?", "Oxygen needed after exercise to break down lactic acid."],
            ["Where does aerobic respiration happen?", "In the mitochondria."],
          ],
        },
        {
          id: "inheritance",
          grade: 11,
          title: "Inheritance and genetics",
          summary: "DNA, genes and alleles, dominant and recessive, and genetic crosses with Punnett squares.",
          sections: [
            {
              title: "Genes and alleles",
              body: "**DNA** carries the genetic code. A **gene** is a section of DNA that codes for a protein. Genes are on **chromosomes**; human body cells have **46 chromosomes (23 pairs)**; sex cells (gametes) have 23.\n\n**Alleles** are different versions of a gene.\n- **Dominant** allele (capital letter, e.g. B): shows even if only one copy.\n- **Recessive** allele (small letter, b): shows only with two copies.\n- **Homozygous**: two same alleles (BB or bb). **Heterozygous**: different (Bb).\n- **Genotype**: the alleles; **phenotype**: the visible feature.",
            },
            {
              title: "Genetic crosses",
              body: "Use a **Punnett square**. Two heterozygous parents, Bb × Bb (B = brown eyes, b = blue):\n\n| | B | b |\n|---|---|---|\n| **B** | BB | Bb |\n| **b** | Bb | bb |\n\nRatio **3 brown : 1 blue**. Probability of blue = **1/4 (25%)**.\n\n**Sex determination**: females XX, males XY. Each child has a **50%** chance of being a boy or a girl.\n\n**Variation** comes from genes, the environment, or both.",
            },
          ],
          facts: [
            { name: "Allele", note: "A different version of the same gene." },
            { name: "Dominant and recessive", note: "Dominant shows with one copy; recessive needs two copies." },
            { name: "Human chromosomes", note: "46 in body cells (23 pairs); 23 in gametes." },
          ],
          quiz: [
            { q: "An organism with genotype Tt is:", options: ["homozygous dominant", "heterozygous", "homozygous recessive", "a gamete"], answer: 1, why: "Two different alleles." },
            { q: "Bb × bb. Probability of bb?", options: ["0%", "25%", "50%", "100%"], answer: 2, why: "Half the offspring are bb." },
            { q: "How many chromosomes in a human sperm cell?", options: ["46", "23", "92", "22"], answer: 1, why: "Gametes have half: 23." },
            { q: "Phenotype means:", options: ["the alleles", "the visible characteristic", "the DNA code", "the chromosome number"], answer: 1, why: "Phenotype is what you see." },
          ],
          written: {
            prompt: "In pea plants, tall (T) is dominant to short (t). A heterozygous tall plant is crossed with a short plant. Draw a Punnett square and give the expected ratio of tall to short offspring. Explain your answer using the words genotype, phenotype, dominant and recessive.",
            outline: "Tt × tt. Offspring: Tt, Tt, tt, tt. Ratio 1 tall : 1 short (50%). Tall phenotype needs at least one dominant T; short needs two recessive t. Terms used correctly.",
          },
          cards: [
            ["Genotype vs phenotype", "Genotype: alleles. Phenotype: visible feature."],
            ["Sex chromosomes of a male", "XY."],
            ["Ratio from Aa × Aa", "3 dominant : 1 recessive."],
          ],
        },
      ],
    },
  ],
};
