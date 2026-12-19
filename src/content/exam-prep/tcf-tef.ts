import type { HsLesson } from "../homeschool/types";

// TCF Canada and TEF Canada: a 5-week exam course, one lesson per week, for a tutor who
// teaches one 2-hour class a week. Lessons are written for the learner; the tutor's
// class plans (TCF_TEF_GUIDE) are shown only to the tutor on the course content page.
// Exam facts checked in December 2026 against the IRCC equivalency charts and the
// test owners' pages; re-check before each cohort.

const weeks: HsLesson[] = [
  {
    id: "tcf-tef-w1",
    grade: 0,
    title: "Week 1: Know the exam and your level",
    summary: "How TCF Canada and TEF Canada work, the scores you need, and the first two speaking skills: talking about yourself and asking questions.",
    sections: [
      {
        title: "The two exams at a glance",
        body:
          "Both exams test the same four skills. Canada (IRCC) accepts both for immigration, and results are valid for **2 years**.\n\n| Skill | TCF Canada | TEF Canada |\n|---|---|---|\n| Listening | 39 questions, 35 min | 40 questions, 40 min |\n| Reading | 39 questions, 60 min | 40 questions, 60 min |\n| Writing | 3 tasks in 60 min | 2 sections in 60 min |\n| Speaking | 12 min, 3 tasks, face to face | 15 min, 2 sections, recorded |\n| Scores | Listening and reading out of 699; writing and speaking out of 20 | Every skill out of 699 |\n\nListening and reading are multiple choice. A wrong answer costs nothing, so **never leave a blank**.",
      },
      {
        title: "The scores you need",
        body:
          "IRCC turns your scores into an **NCLC level** (1 to 12) for each skill. Most immigration programmes ask for **NCLC 7 in all four skills**. Higher levels earn more points.\n\n| Level | TCF listening | TCF reading | TCF writing | TCF speaking |\n|---|---|---|---|---|\n| NCLC 5 | 369 | 375 | 6 | 6 |\n| NCLC 7 | 458 | 453 | 10 | 10 |\n| NCLC 9 | 523 | 524 | 14 | 14 |\n\n| Level | TEF listening | TEF reading | TEF writing | TEF speaking |\n|---|---|---|---|---|\n| NCLC 5 | 352 | 352 | 330 | 387 |\n| NCLC 7 | 434 | 434 | 428 | 456 |\n| NCLC 9 | 503 | 503 | 512 | 518 |\n\nThese are the lowest scores for each level (TEF: tests taken after 10 December 2023). Your **weakest skill** decides your level, so do not neglect any of them.",
      },
      {
        title: "Talking about yourself: fact, detail, example",
        body:
          "The TCF speaking test opens with questions about you, and both exams reward full answers. Answer every question in **three parts**:\n\n1. **The fact:** *Je suis comptable.*\n2. **A detail:** *Je travaille dans une banque à Port-Louis depuis cinq ans.*\n3. **An example or opinion:** *Par exemple, je prépare les bilans annuels. C'est un travail précis, et j'aime ça.*\n\nPrepare 1-minute answers on five themes: **your work or studies, your family, your home town, your free time, your plans** (why Canada?). Use *depuis* + present tense for something still going on: *J'apprends le français depuis deux ans.*",
      },
      {
        title: "Asking questions",
        body:
          "Both exams have a task where **you** ask the questions (TCF Task 2, TEF Section A). There are three ways to ask, from casual to formal:\n\n| Form | Example |\n|---|---|\n| Intonation | *Vous ouvrez à quelle heure ?* |\n| Est-ce que | *Est-ce que vous ouvrez le dimanche ?* |\n| Inversion | *À quelle heure ouvrez-vous ?* |\n\nExaminers reward **variety**, so use all three. Key question words: *qui, que / qu'est-ce que, quand, où, comment, combien, pourquoi, quel / quelle / quels / quelles*.\n\n**Tu or vous?** Use *vous* with an employee, a stranger or an official. Use *tu* only when the task says you are talking to a friend.",
      },
      {
        title: "This week",
        body:
          "**In class:** a short level check (10 listening and 10 reading questions), a tour of every task, a first 60-word message, and speaking practice in pairs.\n\n**Homework (about 3 hours):**\n- Record 1-minute answers on the five themes about yourself.\n- Learn the question words and write 10 questions, using all three forms.\n- Listen to French news audio for 20 minutes a day.\n- Write down your exam date and your target level for each skill.",
      },
    ],
    facts: [
      { name: "TCF Canada format", note: "Listening 39 questions in 35 min; reading 39 questions in 60 min; writing 3 tasks in 60 min; speaking 12 min face to face, 3 tasks. Listening and reading scored out of 699, writing and speaking out of 20." },
      { name: "TEF Canada format", note: "Listening 40 questions in 40 min; reading 40 questions in 60 min; writing 2 sections in 60 min; speaking 15 min, 2 sections, recorded. Every skill scored out of 699." },
      { name: "Result validity", note: "TCF Canada and TEF Canada results are valid for 2 years for IRCC." },
      { name: "NCLC 7 minimum scores", note: "TCF: listening 458, reading 453, writing 10, speaking 10. TEF (tests after 10 Dec 2023): listening 434, reading 434, writing 428, speaking 456." },
      { name: "NCLC 5 and 9 minimum scores", note: "TCF NCLC 5: listening 369, reading 375, writing 6, speaking 6; NCLC 9: 523, 524, 14, 14. TEF NCLC 5: 352, 352, 330, 387; NCLC 9: 503, 503, 512, 518." },
      { name: "Fact, detail, example", note: "Answer personal questions in three parts: the fact, a detail, and an example or opinion." },
      { name: "Three question forms", note: "Intonation (Vous ouvrez à quelle heure ?), est-ce que (Est-ce que vous ouvrez le dimanche ?), inversion (À quelle heure ouvrez-vous ?). Inversion is the most formal." },
      { name: "Tu and vous", note: "Use vous with strangers, employees and officials; tu only with a friend or family member." },
      { name: "Depuis", note: "Depuis + present tense for an action that started in the past and is still going on: J'habite ici depuis 2019." },
    ],
    quiz: [
      { q: "How long is TCF Canada's speaking test?", options: ["12 minutes", "15 minutes", "20 minutes", "30 minutes"], answer: 0, why: "TCF Canada speaking lasts 12 minutes, in 3 tasks. TEF Canada speaking lasts 15 minutes." },
      { q: "How many writing tasks does TCF Canada have?", options: ["1", "2", "3", "4"], answer: 2, why: "TCF Canada has 3 writing tasks in 60 minutes. TEF Canada has 2 sections." },
      { q: "Which TCF writing score is the minimum for NCLC 7?", options: ["6 out of 20", "10 out of 20", "14 out of 20", "16 out of 20"], answer: 1, why: "10 out of 20 is the lowest TCF writing or speaking score for NCLC 7." },
      { q: "How long are TCF and TEF results valid for immigration?", options: ["6 months", "1 year", "2 years", "5 years"], answer: 2, why: "Results are valid for 2 years." },
      { q: "In a multiple-choice section, you do not know an answer. What should you do?", options: ["Leave it blank", "Guess: a wrong answer costs nothing", "Choose the longest option every time", "Ask the examiner"], answer: 1, why: "Wrong answers lose no marks, so always answer." },
      { q: "Which question uses inversion?", options: ["Vous partez quand ?", "Est-ce que vous partez demain ?", "Quand partez-vous ?", "Vous partez demain ?"], answer: 2, why: "Inversion puts the verb before the subject with a hyphen: partez-vous." },
      { q: "You call a gym to ask about prices. Which form should you use?", options: ["tu", "vous", "either, it does not matter", "on"], answer: 1, why: "Use vous with an employee or anyone you do not know." },
      { q: "Which answer follows the fact, detail, example rule?", options: ["Je suis infirmière.", "Je suis infirmière, voilà.", "Je suis infirmière à l'hôpital de Rose-Belle depuis trois ans. Par exemple, je m'occupe des patients après une opération.", "Infirmière."], answer: 2, why: "It gives the fact, a detail (where, how long) and an example." },
      { q: "Complete: J'apprends le français ___ deux ans.", options: ["pour", "depuis", "il y a", "pendant que"], answer: 1, why: "Depuis + present tense for something still going on." },
      { q: "Your scores are NCLC 8, 7, 9 and 6. Which level is likely to count for most programmes?", options: ["9", "8", "7", "6, your weakest skill"], answer: 3, why: "Most programmes need a minimum in every skill, so the weakest skill decides whether you qualify." },
    ],
    written: {
      prompt: "Write 60 to 80 words in French introducing yourself: your work or studies, your family, where you live, and why you want to move to Canada. Use the fact, detail, example rule at least twice.",
      outline: "60 to 80 words. Covers work or studies, family, home, and reason for Canada. At least two answers have a fact, a detail and an example. Present tense correct; depuis used correctly if used. Simple connectors (et, mais, parce que).",
    },
    practice: [
      {
        prompt: "Write 10 questions in French that you would ask a language school about its evening classes (price, dates, level, teachers, materials, place). Use intonation, est-ce que and inversion at least three times each.",
        outline: "10 relevant questions. At least three of each form. Inversion with hyphen (Combien coûtent-ils ? / Où se trouve l'école ?). Question words correct; quel agrees with the noun. Vous throughout.",
      },
    ],
    cards: [
      ["TCF speaking: how long?", "12 minutes, 3 tasks"],
      ["TEF speaking: how long?", "15 minutes, 2 sections"],
      ["Usual immigration target", "NCLC 7 in all four skills"],
      ["TCF NCLC 7 writing and speaking", "10 out of 20"],
      ["TEF NCLC 7 speaking", "456 out of 699"],
      ["Fact, detail, …", "example (or opinion)"],
      ["Most formal question form", "Inversion: Où habitez-vous ?"],
      ["J'habite ici ___ 2019", "depuis"],
    ],
  },
  {
    id: "tcf-tef-w2",
    grade: 0,
    title: "Week 2: Listening, reading and the short writing task",
    summary: "A fixed method for every multiple-choice question, and plans for TCF Task 1 (a short message) and TEF Section A (continue a news story).",
    sections: [
      {
        title: "A method for every comprehension question",
        body:
          "1. **Read the question and all the options first.** Underline the key word in the question.\n2. **Predict** the kind of answer: a time, a place, a reason, a feeling, an opinion?\n3. **Listen or read for meaning**, not for the same words. An option that repeats words from the recording is often a trap.\n4. **Remove two wrong options**, then choose between the last two.\n5. **Move on.** In listening you hear each recording only once. If you missed it, guess and get ready for the next one.\n\nQuestions get harder as you go, so do not spend long on the early ones.",
      },
      {
        title: "Managing the clock",
        body:
          "| Section | Time per question |\n|---|---|\n| TCF reading (39 in 60 min) | about 1.5 minutes |\n| TEF reading (40 in 60 min) | about 1.5 minutes |\n\nIn reading, spend **less than a minute** on the short early texts so that you have 2 to 3 minutes for the long texts at the end. Check the clock after every 10 questions.",
      },
      {
        title: "TCF Task 1: a short message (60 to 120 words)",
        body:
          "You write a message to a friend, a colleague or a company: to invite, inform, ask or describe. Plan:\n\n1. Greeting that fits the person (*Salut Julie,* / *Madame, Monsieur,*)\n2. Why you are writing\n3. Two or three details: when, where, what to bring, how to get there\n4. A question or a request\n5. Closing (*À bientôt !* / *Cordialement,*)\n\n**Model (about 80 words):**\n\n> Salut Julie,\n>\n> Je t'écris pour t'inviter à fêter mon nouveau travail samedi prochain, à partir de 19 heures. La soirée aura lieu chez moi, au 12 rue des Lilas à Curepipe. J'ai prévu un repas créole et un peu de musique. Est-ce que tu pourrais apporter un dessert ? Si tu viens en voiture, tu peux te garer devant la maison. Peux-tu me confirmer ta présence avant jeudi ? J'ai vraiment hâte de te voir !\n>\n> Bises,\n> Karim",
      },
      {
        title: "TEF Section A: continue a news story (at least 80 words, 25 minutes)",
        body:
          "You read the start of a short news story (*un fait divers*) and write what happened next. Plan:\n\n1. Keep the **same names, place and tense** as the start.\n2. Tell what happened next **in order** (d'abord, ensuite, puis, finalement).\n3. Add **a quote** from a witness: *« Il était très calme », a raconté le chauffeur.*\n4. End with **a result** or what will happen now.\n\n**Start:** *Hier matin, un chien a été retrouvé seul dans un bus de la ligne 12.*\n\n**Model continuation (about 120 words):**\n\n> Le chauffeur, M. Ramsamy, a remarqué l'animal au terminus. « Il était calme, assis sous un siège, comme s'il attendait son arrêt », a-t-il raconté. Il a d'abord appelé la compagnie de bus, puis la police municipale. Comme le chien portait un collier avec un numéro de téléphone, les agents ont pu joindre sa propriétaire en moins d'une heure. Cette dernière, une retraitée du quartier, a expliqué que son chien s'était échappé pendant qu'elle faisait ses courses. Très émue, elle a remercié le chauffeur et lui a offert un gâteau. L'histoire a fait le tour des réseaux sociaux, et la compagnie a annoncé qu'elle rappellerait à ses chauffeurs ce qu'il faut faire quand on trouve un animal.",
      },
      {
        title: "Passé composé or imparfait?",
        body:
          "News stories and experiences mix two past tenses:\n\n| Passé composé | Imparfait |\n|---|---|\n| An event, an action that happened | The background: the scene, a description, a feeling, a habit |\n| *Le chauffeur **a remarqué** le chien.* | *Le chien **était** calme.* |\n| *Elle **a remercié** le chauffeur.* | *Elle **faisait** ses courses.* |\n\nVerbs of movement and reflexive verbs take *être*: *Il **est** parti. Elle **s'est** échappée.* The past participle then agrees with the subject.",
      },
      {
        title: "This week",
        body:
          "**In class:** timed listening and reading drills with the method, and a short writing task in the real time.\n\n**Homework (about 3 hours):**\n- Two more short writing tasks (TCF Task 1 or TEF Section A), timed, submitted for feedback.\n- 20 listening and 20 reading questions, timed.\n- 15 minutes of French news audio a day, with a 3-line summary.",
      },
    ],
    facts: [
      { name: "Comprehension method", note: "Read the question and options first, predict the answer type, listen or read for meaning, remove two wrong options, then choose and move on." },
      { name: "Word traps", note: "An option that repeats the exact words of the recording or text is often wrong; the right answer usually says the same idea in other words." },
      { name: "Reading pace", note: "About 1.5 minutes per question on average; go faster on early short texts to save time for the long ones at the end." },
      { name: "TCF Task 1", note: "A message of 60 to 120 words to invite, inform, ask or describe: greeting, reason, 2 or 3 details, a question or request, closing, in the right register." },
      { name: "TEF Section A", note: "Continue a news story: at least 80 words in 25 minutes. Keep names and tense, tell events in order, add a witness quote, end with a result." },
      { name: "Passé composé and imparfait", note: "Passé composé for events and actions; imparfait for background, description, feelings and habits." },
      { name: "Être in the passé composé", note: "Verbs of movement (aller, venir, partir, arriver, tomber…) and reflexive verbs take être; the past participle agrees with the subject." },
    ],
    quiz: [
      { q: "What should you do before the recording starts?", options: ["Close your eyes", "Read the question and all the options", "Start guessing", "Read the next question"], answer: 1, why: "Reading the question and options first tells you what to listen for." },
      { q: "An option repeats exact words you heard. What does that usually mean?", options: ["It is certainly right", "It may be a trap: check the meaning", "It is the longest option", "You should skip the question"], answer: 1, why: "Right answers often say the same idea in different words." },
      { q: "In the listening test, how many times do you hear each recording?", options: ["Once", "Twice", "Three times", "As many as you like"], answer: 0, why: "Each recording is played once, so guess and move on if you miss one." },
      { q: "About how long can you spend per reading question?", options: ["30 seconds", "1.5 minutes", "3 minutes", "5 minutes"], answer: 1, why: "60 minutes for 39 or 40 questions is about 1.5 minutes each, less for early texts." },
      { q: "What is the word range for TCF Task 1?", options: ["40 to 60", "60 to 120", "120 to 150", "at least 200"], answer: 1, why: "TCF Task 1 is a short message of 60 to 120 words." },
      { q: "What is the minimum length for TEF Section A?", options: ["60 words", "80 words", "150 words", "200 words"], answer: 1, why: "TEF Section A asks for at least 80 words in 25 minutes." },
      { q: "Choose the right tense: Quand je suis arrivé, il ___ (pleuvoir).", options: ["a plu", "pleuvait", "pleut", "pleuvra"], answer: 1, why: "The weather is background, so imparfait: il pleuvait." },
      { q: "Choose the right form: Elle ___ à 8 heures.", options: ["a parti", "est partie", "est parti", "a partie"], answer: 1, why: "Partir takes être, and the participle agrees with elle: est partie." },
      { q: "Which closing suits a message to a company?", options: ["Bises", "À plus !", "Cordialement", "Salut"], answer: 2, why: "Cordialement is the neutral formal closing." },
      { q: "In TEF Section A, what should you keep from the start of the article?", options: ["Nothing", "The names, place and tense", "Only the title", "The word count"], answer: 1, why: "Your continuation must follow on: same people, place and tense." },
    ],
    written: {
      prompt: "TCF Task 1 (60 to 120 words): You are moving to a new flat next month. Write a message to your friend Sophie to ask for help with the move. Say when and where, what she could do, and how you will thank her.",
      outline: "60 to 120 words. Informal register (tu) throughout. Greeting and closing. Says when and where, what help is needed, and a thank-you (meal, gift). Contains a question or request. Future or near future correct (je vais déménager). Connectors used.",
    },
    practice: [
      {
        prompt: "TEF Section A (at least 80 words): Continue this story. « Samedi dernier, un mariage a été interrompu à Grand-Baie quand un orage a éclaté en plein repas. »",
        outline: "At least 80 words. Keeps the place and the past tense. Events in order with connectors. At least one witness quote with correct punctuation. Mix of passé composé (events) and imparfait (background). Ends with a result.",
      },
      {
        prompt: "TCF Task 1 (60 to 120 words): Write to the manager of a sports club to ask about membership: prices, opening hours and classes for beginners.",
        outline: "60 to 120 words. Formal register (vous), Madame, Monsieur and Cordialement. Clear reason for writing. At least three questions using varied forms. Polite request (pourriez-vous / je souhaiterais).",
      },
    ],
    cards: [
      ["First step of the comprehension method", "Read the question and all the options"],
      ["Exact words repeated in an option?", "Often a trap: check the meaning"],
      ["TCF Task 1 length", "60 to 120 words"],
      ["TEF Section A", "Continue a news story: 80+ words, 25 min"],
      ["Passé composé is for…", "events and actions"],
      ["Imparfait is for…", "background, description, feelings, habits"],
      ["Elle (partir) → passé composé", "Elle est partie"],
      ["Formal closing", "Cordialement"],
    ],
  },
  {
    id: "tcf-tef-w3",
    grade: 0,
    title: "Week 3: The long writing tasks",
    summary: "Plans and model answers for TCF Task 2 (an experience), TCF Task 3 (two opposing texts) and TEF Section B (defend your point of view in 200 words).",
    sections: [
      {
        title: "Connectors examiners look for",
        body:
          "| To… | Use |\n|---|---|\n| Order | *D'abord, ensuite, puis, enfin* |\n| Add | *De plus, en outre, par ailleurs* |\n| Contrast | *Cependant, pourtant, en revanche, par contre* |\n| Concede | *Certes… mais…, bien que (+ subjunctive), même si* |\n| Give a cause | *Parce que, car, puisque, grâce à, à cause de* |\n| Give a result | *Donc, c'est pourquoi, par conséquent, ainsi* |\n| Give an opinion | *À mon avis, selon moi, je suis convaincu(e) que, il me semble que* |\n| Conclude | *En conclusion, pour conclure, en somme* |\n\nUse **at least four different connectors** in each long text.",
      },
      {
        title: "TCF Task 2: tell an experience (120 to 150 words)",
        body:
          "Usually an article or blog post about something you lived. Plan: a **title**, when and where, what happened in **3 steps**, how you felt, and what you learned or recommend.\n\n**Model (about 145 words):**\n\n> **Le jour où j'ai essayé le télétravail**\n>\n> L'année dernière, mon entreprise a proposé à tous les employés de travailler de chez eux deux jours par semaine. J'étais d'abord sceptique, car j'aime le contact avec mes collègues. Le premier matin, j'ai installé mon ordinateur sur la table de la cuisine. Au début, tout allait bien : pas d'embouteillages, et j'avais une heure de plus pour dormir ! Pourtant, vers midi, je me sentais un peu seul et j'avais du mal à me concentrer à cause du bruit des voisins. Le lendemain, j'ai changé d'organisation : je me suis créé un vrai bureau dans une petite pièce et j'ai fixé des horaires précis. Aujourd'hui, je suis convaincu que le télétravail est une bonne solution, à condition d'être bien organisé. Je le recommande à tous ceux qui ont de longs trajets !",
      },
      {
        title: "TCF Task 3: two texts, then your view (120 to 180 words)",
        body:
          "You read two short texts that disagree. Write two parts:\n\n1. **Sum up both views (about 40 to 60 words)** in your own words: *Selon le premier document… Le second, en revanche…*\n2. **Give your view (about 80 to 120 words)** with two reasons, an example and a nuance.\n\n**Never copy sentences** from the texts: rephrase.\n\n**Topic:** *Faut-il interdire les téléphones portables à l'école ?*\n\n> Les deux documents s'intéressent à la place du téléphone portable à l'école. Selon le premier, il faudrait l'interdire, car il distrait les élèves et favorise le harcèlement. Le second, en revanche, estime qu'il peut servir d'outil pédagogique et qu'il rassure les parents, qui peuvent joindre leurs enfants à tout moment.\n>\n> Pour ma part, je pense qu'une interdiction totale n'est pas la meilleure solution. D'abord, les jeunes doivent apprendre à utiliser leur téléphone de manière responsable, et l'école est le lieu idéal pour cela. Ensuite, certaines applications permettent de réviser ou de faire des recherches en classe. Cela dit, je comprends les inquiétudes des enseignants : pendant les cours, le téléphone devrait rester éteint, sauf si le professeur en a besoin. En somme, plutôt que d'interdire, il vaut mieux fixer des règles claires et les faire respecter.",
      },
      {
        title: "TEF Section B: defend your view (at least 200 words, 35 minutes)",
        body:
          "You read a statement and write (often a letter to a newspaper) to defend your position. Plan:\n\n1. **Introduction:** restate the question and give your position.\n2. **Three paragraphs:** one argument and one example each.\n3. **One paragraph that answers the other side:** *Certes…, mais…*\n4. **Conclusion:** sum up and end strongly.\n\n**Statement:** *« Les villes devraient interdire les voitures dans leur centre. »*\n\n> Madame, Monsieur,\n>\n> J'ai lu avec intérêt l'article qui propose d'interdire les voitures dans le centre des villes. Je suis tout à fait favorable à cette idée, et je souhaite expliquer pourquoi.\n>\n> Tout d'abord, la circulation automobile est l'une des principales sources de pollution en ville. Dans les rues piétonnes, l'air est plus propre et le bruit diminue nettement, ce qui améliore la santé des habitants.\n>\n> De plus, un centre sans voitures est plus agréable et plus sûr. Les familles peuvent se promener sans danger, et les terrasses de cafés remplacent les places de parking.\n>\n> Enfin, cette mesure profite au commerce local. Les piétons s'arrêtent plus facilement devant les vitrines que les automobilistes.\n>\n> Certes, certains diront que les personnes âgées ou handicapées auront du mal à se déplacer. C'est vrai, mais on peut prévoir des navettes gratuites et des autorisations spéciales pour elles. Les livraisons, quant à elles, pourraient se faire tôt le matin.\n>\n> En conclusion, interdire les voitures dans le centre-ville rendrait nos villes plus saines, plus sûres et plus vivantes. J'espère que notre municipalité aura le courage de franchir ce pas.\n>\n> Veuillez agréer, Madame, Monsieur, mes salutations distinguées.",
      },
      {
        title: "Timing and the last 5 minutes",
        body:
          "**TCF (60 minutes for 3 tasks):** Task 1 about 10 minutes, Task 2 about 20, Task 3 about 25, then 5 minutes to check. Task 3 is worth the most effort.\n\n**TEF (60 minutes):** Section A 25 minutes, Section B 35 minutes. Spend the first 5 minutes of Section B on the plan.\n\n**Check in the last 5 minutes:**\n- Every part of the task done, in the right register?\n- Word count inside the range?\n- Every verb agrees with its subject?\n- Adjectives and past participles agree (feminine, plural)?\n- At least four different connectors?\n- No sentences copied from the documents?",
      },
    ],
    facts: [
      { name: "TCF Task 2", note: "Tell an experience in an article or blog post, 120 to 150 words: title, when and where, 3 steps, feelings, what you learned or recommend." },
      { name: "TCF Task 3", note: "Two opposing texts; 120 to 180 words in two parts: sum up both views (about 40 to 60 words) in your own words, then your view (about 80 to 120 words). Do not copy sentences." },
      { name: "TEF Section B", note: "Defend a point of view, at least 200 words in 35 minutes: introduction with position, three argument paragraphs with examples, a paragraph answering the other side, conclusion." },
      { name: "TCF writing time split", note: "Task 1 about 10 min, Task 2 about 20 min, Task 3 about 25 min, 5 min to check." },
      { name: "Concession", note: "Certes… mais… admits the other side then answers it. Bien que is followed by the subjunctive: bien qu'il soit cher." },
      { name: "Connectors", note: "Use at least four different connectors: order (d'abord, ensuite), add (de plus), contrast (cependant, en revanche), cause (car, puisque), result (donc, par conséquent), conclude (en conclusion)." },
      { name: "Formal letter", note: "Open with Madame, Monsieur, and close with Veuillez agréer, Madame, Monsieur, mes salutations distinguées." },
    ],
    quiz: [
      { q: "What is the word range for TCF Task 3?", options: ["60 to 120", "120 to 150", "120 to 180", "at least 200"], answer: 2, why: "TCF Task 3 asks for 120 to 180 words in two parts." },
      { q: "In TCF Task 3, what must you avoid?", options: ["Giving your opinion", "Copying sentences from the texts", "Using connectors", "Mentioning both texts"], answer: 1, why: "Rephrase the texts in your own words; copied sentences do not count." },
      { q: "What is the minimum length for TEF Section B?", options: ["80 words", "120 words", "150 words", "200 words"], answer: 3, why: "TEF Section B asks for at least 200 words in 35 minutes." },
      { q: "Which connector introduces a contrast?", options: ["De plus", "En revanche", "Donc", "Ensuite"], answer: 1, why: "En revanche means on the other hand." },
      { q: "Which connector gives a result?", options: ["Par conséquent", "Bien que", "Certes", "Puisque"], answer: 0, why: "Par conséquent means as a result." },
      { q: "Complete: Bien qu'il ___ cher, ce projet est utile.", options: ["est", "soit", "était", "sera"], answer: 1, why: "Bien que takes the subjunctive: soit." },
      { q: "How long should you spend on TCF Task 3?", options: ["About 10 minutes", "About 15 minutes", "About 25 minutes", "About 45 minutes"], answer: 2, why: "Task 3 is the longest and hardest; plan about 25 minutes for it." },
      { q: "Which sentence sums up a text in your own words?", options: ["« Le téléphone distrait les élèves. »", "Selon le premier document, le téléphone empêche les élèves de se concentrer.", "Je pense que le téléphone est mauvais.", "Le document dit : le téléphone distrait les élèves."], answer: 1, why: "It names the source and rephrases the idea." },
      { q: "What does Certes… mais… do in an argument?", options: ["Adds a new argument", "Admits the other side, then answers it", "Concludes the text", "Gives an example"], answer: 1, why: "It is a concession: you accept a point, then reply to it." },
      { q: "Which is the right formal closing for a letter?", options: ["Bisous", "À plus", "Veuillez agréer, Madame, Monsieur, mes salutations distinguées.", "Salut et merci"], answer: 2, why: "That is the standard formal closing." },
    ],
    written: {
      prompt: "TCF Task 3 (120 to 180 words). Document 1: « Le travail à domicile améliore la qualité de vie : moins de transport, plus de temps en famille. » Document 2: « Le télétravail isole les salariés et brouille la frontière entre vie privée et vie professionnelle. » Sum up both views, then give your own opinion.",
      outline: "120 to 180 words in two parts. Part 1 (about 40 to 60 words) sums up both documents in own words, naming each (selon le premier, le second). Part 2 (about 80 to 120 words) gives a clear position, two reasons, an example and a nuance. At least four connectors. No copied sentences. Agreement and verb forms correct.",
    },
    practice: [
      {
        prompt: "TEF Section B (at least 200 words): « Les réseaux sociaux font plus de mal que de bien aux jeunes. » Write to a magazine to give and defend your point of view.",
        outline: "At least 200 words. Introduction restates the statement and gives a position. Three argument paragraphs, each with an example. One paragraph that answers the other side (certes… mais…). Conclusion. Formal register. At least four connectors. Correct agreement and tenses.",
      },
      {
        prompt: "TCF Task 2 (120 to 150 words): Write a blog post about a trip that did not go as planned. Say what happened, how you felt and what you learned.",
        outline: "120 to 150 words. A title. When and where. Events in order with passé composé, background in imparfait. Feelings expressed. Ends with a lesson or recommendation. Connectors used.",
      },
    ],
    cards: [
      ["TCF Task 2 length", "120 to 150 words"],
      ["TCF Task 3 length", "120 to 180 words, in two parts"],
      ["TEF Section B length", "At least 200 words, 35 minutes"],
      ["On the other hand", "En revanche / par contre"],
      ["As a result", "Par conséquent / c'est pourquoi"],
      ["Bien que + …", "subjunctive (bien qu'il soit)"],
      ["Admit, then answer", "Certes…, mais…"],
      ["Sum up a text", "Selon le premier document, …"],
    ],
  },
  {
    id: "tcf-tef-w4",
    grade: 0,
    title: "Week 4: The speaking tasks",
    summary: "Plans for the role play where you ask the questions, for giving and defending an opinion, and for convincing someone, plus phrases that buy you time.",
    sections: [
      {
        title: "What each speaking task asks",
        body:
          "| Exam | Task | Time | What you do |\n|---|---|---|---|\n| TCF | Task 1 | 2 min, no preparation | Answer questions about yourself |\n| TCF | Task 2 | 5 min 30, including 2 min preparation | Role play: you ask the examiner questions to get information |\n| TCF | Task 3 | 4 min 30, no preparation | Give and defend your opinion on a question |\n| TEF | Section A | 5 min | Read an advert and ask about 10 questions, as on the phone |\n| TEF | Section B | 10 min | Convince a friend about an offer while they raise objections |\n\nThe examiner wants you to **fill the time**. Silence loses marks; asking the examiner to repeat does not.",
      },
      {
        title: "The role play: TCF Task 2 and TEF Section A",
        body:
          "1. **Greet and say why you are calling:** *Bonjour Madame, j'appelle au sujet de votre annonce pour les cours de cuisine.*\n2. **Ask about** what, when, where, how much, how long, how to sign up, and conditions.\n3. **React to each answer** before the next question: *D'accord. Et est-ce que…?* / *Ah, très bien. Dans ce cas…*\n4. **Sum up:** *Si j'ai bien compris, les cours ont lieu le mardi soir et coûtent 1 500 roupies.*\n5. **Thank and close:** *Merci beaucoup pour ces renseignements. Bonne journée !*\n\n**Example questions:** *Combien coûte une séance ? Est-ce que le matériel est fourni ? À quelle heure commencent les cours ? Faut-il réserver à l'avance ? Y a-t-il une réduction pour les étudiants ? Peut-on payer en plusieurs fois ? Où se trouve exactement votre local ? Combien de personnes y a-t-il par groupe ?*\n\nAim for **8 to 10 questions** and vary the forms.",
      },
      {
        title: "Giving an opinion: TCF Task 3",
        body:
          "Use the same five steps every time:\n\n1. **Position:** *À mon avis, les réseaux sociaux rapprochent les gens, mais seulement en partie.*\n2. **Argument 1 + example:** *D'abord, ils permettent de garder le contact avec la famille à l'étranger. Par exemple, je parle chaque semaine avec mon frère au Canada.*\n3. **Argument 2:** *Ensuite, ils aident à trouver des personnes qui partagent nos passions.*\n4. **Nuance:** *Cela dit, ils peuvent aussi nous isoler si on passe des heures devant l'écran.*\n5. **Conclusion:** *Donc, tout dépend de la façon dont on les utilise.*\n\nIf the examiner disagrees, **answer the objection**: *Je comprends votre point de vue, mais…* Do not repeat the same argument.",
      },
      {
        title: "Convincing someone: TEF Section B",
        body:
          "1. **Present the offer:** *J'ai vu une annonce pour des cours de cuisine du monde, ça te dirait ?*\n2. **Give 3 benefits that suit your friend:** *Tu adores voyager, et là tu découvres un pays par semaine. En plus, c'est le soir, après ton travail. Et c'est l'occasion de rencontrer du monde.*\n3. **Answer each objection with a reason:** *C'est trop cher ? Pas vraiment : ça revient à 375 roupies la séance, moins qu'un repas au restaurant.*\n4. **Propose a next step:** *On s'inscrit ensemble pour la première séance ?*\n\nUse *tu* with a friend. Keep going until the examiner stops you: 10 minutes is long, so have a fourth and fifth benefit ready.",
      },
      {
        title: "Phrases that buy time",
        body:
          "- *C'est une question intéressante…*\n- *Si je comprends bien, vous voulez dire que…*\n- *Comment dire…*\n- *Je n'y avais jamais pensé, mais…*\n- *Pourriez-vous répéter, s'il vous plaît ?*\n- *Je ne suis pas sûr(e) d'avoir bien compris : vous parlez de… ?*\n\nUse them to think, then carry on. Do not use the same one twice in a row.",
      },
      {
        title: "This week",
        body:
          "**In class:** role plays and opinion tasks in pairs, one learner playing the examiner with a card.\n\n**Homework (about 3 hours):**\n- Record one full speaking test at home and send it to your tutor.\n- Do three role plays with a family member or classmate.\n- 20 reading questions, timed.",
      },
    ],
    facts: [
      { name: "TCF speaking tasks", note: "Task 1: guided interview about yourself, 2 min, no preparation. Task 2: role play asking questions, 5 min 30 including 2 min preparation. Task 3: give and defend an opinion, 4 min 30, no preparation." },
      { name: "TEF speaking sections", note: "Section A (5 min): get information about an advert by asking about 10 questions. Section B (10 min): convince a friend about an offer and answer their objections." },
      { name: "Role play plan", note: "Greet and give the reason, ask about what, when, where, how much, how and conditions, react to answers, sum up, thank and close. Aim for 8 to 10 varied questions." },
      { name: "Opinion plan", note: "Position, argument 1 with example, argument 2, nuance (cela dit…), conclusion. Answer objections instead of repeating yourself." },
      { name: "Convince plan", note: "Present the offer, give benefits that suit the person, answer each objection with a reason, propose a next step. Use tu with a friend." },
      { name: "Silence", note: "Silence loses marks; asking the examiner to repeat or rephrase does not." },
    ],
    quiz: [
      { q: "How long is TCF speaking Task 2, including preparation?", options: ["2 minutes", "4 minutes 30", "5 minutes 30", "10 minutes"], answer: 2, why: "Task 2 lasts 5 minutes 30, including 2 minutes of preparation." },
      { q: "Who asks the questions in TCF Task 2 and TEF Section A?", options: ["The examiner", "You, the candidate", "Both equally", "Nobody, you read a text"], answer: 1, why: "In the role play you ask questions to get information." },
      { q: "How many questions should you aim for in the role play?", options: ["2 or 3", "4 or 5", "8 to 10", "20 or more"], answer: 2, why: "8 to 10 varied questions shows range and fills the time." },
      { q: "How long is TEF speaking Section B?", options: ["2 minutes", "5 minutes", "10 minutes", "15 minutes"], answer: 2, why: "Section B lasts 10 minutes." },
      { q: "In TEF Section B, who are you talking to?", options: ["A company manager", "A friend", "A police officer", "A teacher"], answer: 1, why: "You try to convince a friend, so use tu." },
      { q: "The examiner disagrees with you. What should you do?", options: ["Repeat your first argument", "Stop talking", "Answer the objection with a new reason", "Change the subject"], answer: 2, why: "Answering the objection shows you can argue." },
      { q: "Which phrase adds a nuance?", options: ["D'abord", "Cela dit", "Bonjour", "Par exemple"], answer: 1, why: "Cela dit (that said) introduces a nuance." },
      { q: "You did not understand the examiner. What is best?", options: ["Stay silent", "Guess and talk about something else", "Pourriez-vous répéter, s'il vous plaît ?", "Speak English"], answer: 2, why: "Asking to repeat does not lose marks." },
      { q: "Which sentence sums up information in a role play?", options: ["Bonjour, j'appelle pour l'annonce.", "Si j'ai bien compris, les cours ont lieu le mardi soir.", "Combien ça coûte ?", "Au revoir."], answer: 1, why: "Si j'ai bien compris… sums up what you learned." },
      { q: "Which is a good first step in TEF Section B?", options: ["Present the offer to your friend", "Say goodbye", "Ask about the price", "Read the advert aloud word for word"], answer: 0, why: "Start by presenting the offer, then give benefits." },
    ],
    written: {
      prompt: "Prepare a TCF Task 2 role play. Situation: you want to join a gym and you call the front desk. Write the 10 questions you would ask, the sentence you would use to sum up, and your closing sentence.",
      outline: "10 relevant questions (price, hours, classes, coaching, contract, payment, trial, place). Varied forms (intonation, est-ce que, inversion). Vous throughout. A sum-up beginning Si j'ai bien compris. A polite closing.",
    },
    practice: [
      {
        prompt: "Write the plan for a TCF Task 3 answer (5 steps, one or two sentences each): « Pensez-vous qu'il faut apprendre une langue étrangère dès l'école primaire ? »",
        outline: "Clear position; argument 1 with a concrete example; argument 2; a nuance with cela dit or pourtant; a one-sentence conclusion. Opinion phrases and connectors correct.",
      },
      {
        prompt: "TEF Section B: write what you would say to convince a friend to join you on a weekend hiking trip. Give 4 benefits and answer 3 objections: too tiring, too expensive, no time.",
        outline: "Uses tu. Presents the offer. Four benefits suited to the friend. Each objection answered with a reason (certes… mais…). Proposes a next step. Varied connectors.",
      },
    ],
    cards: [
      ["TCF Task 1 (speaking)", "Questions about you, 2 min, no prep"],
      ["TCF Task 2 (speaking)", "Role play, you ask: 5 min 30 incl. 2 min prep"],
      ["TCF Task 3 (speaking)", "Give and defend an opinion, 4 min 30"],
      ["TEF Section A (speaking)", "Ask about an advert, 5 min"],
      ["TEF Section B (speaking)", "Convince a friend, 10 min"],
      ["Sum up in a role play", "Si j'ai bien compris, …"],
      ["Add a nuance", "Cela dit, …"],
      ["Didn't understand?", "Pourriez-vous répéter, s'il vous plaît ?"],
    ],
  },
  {
    id: "tcf-tef-w5",
    grade: 0,
    title: "Week 5: Mock exam and exam day",
    summary: "How the mock exam works, the errors to check for, and a plan for the last days and the exam itself.",
    sections: [
      {
        title: "How the mock works",
        body:
          "- **Before class, at home:** the listening and reading mock, timed, in one sitting, with no pauses. Bring your scores to class.\n- **In class:** the full writing paper in 60 minutes (TCF 3 tasks, or TEF 2 sections), then a speaking test with your tutor.\n- **Within 48 hours:** your tutor returns your marks, a predicted level for each skill, and the three errors to fix first.\n\nTreat it like the real exam: phone away, no dictionary, real timer.",
      },
      {
        title: "Errors that cost the most marks",
        body:
          "| Error | Wrong | Right |\n|---|---|---|\n| Verb not conjugated | *Ils mange* | *Ils mangent* |\n| Wrong auxiliary | *J'ai allé* | *Je suis allé(e)* |\n| No agreement | *Les gens sont content* | *Les gens sont contents* |\n| Wrong gender | *la système* | *le système* |\n| English structure | *Je suis 30 ans* | *J'ai 30 ans* |\n| False friend | *actuellement* for actually | *en fait* |\n| Answer too short | *Oui, j'aime.* | *Oui, j'aime beaucoup, parce que…* |\n\nIf your first language has verbs that do not change form (for example Mauritian Creole), check **every verb ending** in your writing.",
      },
      {
        title: "The last three days",
        body:
          "- No new material. One timed set of listening and reading questions a day.\n- Re-read your corrected texts and the errors your tutor marked.\n- Say the speaking plans aloud: fact, detail, example; the role play steps; the five-step opinion.\n- Sleep well the night before. Tiredness costs more marks than one extra hour of revision gains.",
      },
      {
        title: "On exam day",
        body:
          "- **Bring** the ID you booked with, and arrive early: late candidates may not be let in.\n- **Listening:** each recording plays once. Missed one? Guess and move on at once.\n- **Reading:** watch the clock; leave 2 to 3 minutes for each long text at the end.\n- **Writing:** plan first, count words, keep 5 minutes to check verbs and agreements.\n- **Speaking:** greet the examiner, use the plans, fill the time. Ask them to repeat if needed.",
      },
      {
        title: "After the exam",
        body:
          "Results are valid for **2 years**. For immigration you need the level in **every** skill, so if one skill is short, plan a retake focused on that skill. TCF re-marking requests for writing and speaking were reported as suspended for sessions from 1 September 2026, so do not plan on a re-mark: aim for a margin above your target.",
      },
    ],
    facts: [
      { name: "Mock exam", note: "Listening and reading timed at home in one sitting; writing (60 min) and speaking in class; marks and predicted levels returned within 48 hours." },
      { name: "Common errors", note: "Unconjugated verbs (ils mange), wrong auxiliary (j'ai allé), missing agreement (contents), wrong gender (le système), English structures (j'ai 30 ans), false friends (actuellement = currently)." },
      { name: "Last three days", note: "No new material; one timed set a day; re-read corrected work; practise speaking plans aloud; sleep well." },
      { name: "Exam day", note: "Bring the booking ID, arrive early, guess and move on in listening, watch the clock in reading, plan and check in writing, fill the time in speaking." },
      { name: "Retakes and re-marking", note: "Results valid 2 years. TCF re-marking of writing and speaking was reported suspended for sessions from 1 September 2026; aim above the target." },
    ],
    quiz: [
      { q: "When do you sit the listening and reading mock?", options: ["In class", "At home before the class, timed, in one sitting", "After the real exam", "You skip it"], answer: 1, why: "It is done at home so class time goes on writing and speaking." },
      { q: "Correct this: Ils mange au restaurant.", options: ["Ils manges", "Ils mangent", "Ils mangé", "Ils mangeons"], answer: 1, why: "Ils takes the -ent ending: ils mangent." },
      { q: "Correct this: J'ai allé à Paris.", options: ["Je suis allé à Paris", "J'ai allée à Paris", "J'allé à Paris", "Je allé à Paris"], answer: 0, why: "Aller takes être in the passé composé." },
      { q: "How do you say I am 30 years old?", options: ["Je suis 30 ans", "J'ai 30 ans", "Je fais 30 ans", "J'ai 30 années vieux"], answer: 1, why: "French uses avoir for age." },
      { q: "What does actuellement mean?", options: ["Actually", "Currently", "Finally", "Exactly"], answer: 1, why: "Actuellement is a false friend: it means currently. Actually is en fait." },
      { q: "What should you do in the last three days?", options: ["Learn a new grammar topic", "No new material: timed practice and re-reading corrected work", "Stop studying completely", "Sit three full mocks a day"], answer: 1, why: "Consolidate what you know; new material adds stress, not marks." },
      { q: "You missed a listening recording. What now?", options: ["Ask for it again", "Guess and move on at once", "Leave it blank", "Spend 2 minutes thinking"], answer: 1, why: "Each recording plays once; get ready for the next one." },
      { q: "In writing, how long should you keep for checking?", options: ["No time", "About 5 minutes", "20 minutes", "Half the time"], answer: 1, why: "5 minutes to check verbs, agreements and word counts." },
      { q: "You need NCLC 7. Your scores are 8, 8, 9 and 6. What is the best plan?", options: ["Nothing, the average is above 7", "Retake, focusing on the skill at 6", "Ask for a re-mark", "Change to another exam"], answer: 1, why: "Every skill must reach the level; work on the weakest one." },
      { q: "Correct this: Les gens sont content.", options: ["Les gens sont contente", "Les gens sont contents", "Les gens est contents", "Les gens sont contentes"], answer: 1, why: "Gens is masculine plural, so contents." },
    ],
    written: {
      prompt: "After your mock, write 80 to 100 words in French: which part went best, which went worst, the three errors you will fix first, and your plan for the days before the exam.",
      outline: "80 to 100 words. Names strongest and weakest skill with a reason. Three specific errors (e.g. verb endings, être verbs, agreement). A clear day-by-day or step plan. Future tense or near future correct. Connectors used.",
    },
    practice: [
      {
        prompt: "Correct these sentences and explain each error in one line: 1. Je suis 25 ans. 2. Hier, j'ai allé au marché. 3. Les enfants sont fatigué. 4. Actuellement, je ne suis pas d'accord (meaning actually). 5. Ils prend le bus.",
        outline: "1. J'ai 25 ans: age with avoir. 2. Je suis allé(e): aller takes être. 3. fatigués: plural agreement. 4. En fait: actuellement means currently. 5. Ils prennent: third person plural of prendre.",
      },
    ],
    cards: [
      ["Ils (manger)", "Ils mangent"],
      ["J'ai allé → ?", "Je suis allé(e)"],
      ["I am 30 years old", "J'ai 30 ans"],
      ["Actuellement means…", "currently (actually = en fait)"],
      ["Le or la système?", "le système"],
      ["Last three days before the exam", "No new material: timed practice, re-read corrections"],
      ["Missed a listening item?", "Guess and move on"],
      ["Results are valid for…", "2 years"],
    ],
  },
];

/** A practice bank of exam-style tasks, to set as homework or use in class. */
const bank: HsLesson = {
  id: "tcf-tef-bank",
  grade: 0,
  title: "Exam practice bank: writing tasks",
  summary: "Twenty exam-style writing tasks (TCF Tasks 1 to 3 and TEF Sections A and B), each marked out of 20 with the matching NCLC level.",
  sections: [
    {
      title: "How to use this bank",
      body:
        "Each practice question below is one exam task. Do it **in the real time limit**, by typing it or on paper (then use **Scan handwritten work** and choose the question). Your tutor checks every piece of feedback before you see it.\n\n| Task | Words | Time |\n|---|---|---|\n| TCF Task 1: message | 60 to 120 | about 10 min |\n| TCF Task 2: experience | 120 to 150 | about 20 min |\n| TCF Task 3: two texts + your view | 120 to 180 | about 25 min |\n| TEF Section A: continue a news story | at least 80 | 25 min |\n| TEF Section B: defend your view | at least 200 | 35 min |",
    },
    {
      title: "How your writing is marked",
      body:
        "Your tutor marks each task out of **20**, the scale TCF uses for writing and speaking:\n\n| Criterion | 0 to 1 | 2 to 3 | 4 to 5 |\n|---|---|---|---|\n| Task done | Off topic or far too short | Main points, word count just met | Every part done, right register |\n| Organisation | No plan | Clear order, a few connectors | Clear paragraphs, varied connectors |\n| Vocabulary | Very basic, repeated | Enough for the task | Precise and varied |\n| Grammar | Errors block meaning | Errors, meaning clear | Few errors, some complex sentences |\n\n**About 10 out of 20 is NCLC 7; about 14 is NCLC 9.** This is a teaching guide, not the official grid, but it tells you how far you are from your target.",
    },
    {
      title: "Speaking topics to practise aloud",
      body:
        "Use these for TCF Task 3 or TEF Section B. Speak for 4 minutes with the five-step plan, recording yourself.\n\n- *Le télétravail est-il l'avenir du travail ?*\n- *Faut-il rendre les transports en commun gratuits ?*\n- *Les enfants devraient-ils apprendre à coder à l'école ?*\n- *Vaut-il mieux vivre en ville ou à la campagne ?*\n- *Les réseaux sociaux sont-ils un danger pour la démocratie ?*\n- *Faut-il limiter le nombre de touristes dans les lieux célèbres ?*\n- *Le bénévolat devrait-il être obligatoire pour les jeunes ?*\n- *Peut-on être heureux sans voiture ?*",
    },
  ],
  facts: [
    { name: "Marking out of 20", note: "Task done, organisation, vocabulary, grammar: 0 to 5 each. About 10/20 is NCLC 7 and about 14/20 is NCLC 9 (TCF writing and speaking scale)." },
    { name: "Task lengths", note: "TCF Task 1: 60 to 120 words; Task 2: 120 to 150; Task 3: 120 to 180. TEF Section A: at least 80 words in 25 min; Section B: at least 200 words in 35 min." },
    { name: "Five-step opinion plan", note: "Position, argument 1 with example, argument 2, nuance, conclusion." },
  ],
  quiz: [
    { q: "Which task asks you to sum up two texts that disagree?", options: ["TCF Task 1", "TCF Task 2", "TCF Task 3", "TEF Section A"], answer: 2, why: "TCF Task 3 gives two opposing documents to sum up before your view." },
    { q: "Which task asks you to continue a news story?", options: ["TEF Section A", "TEF Section B", "TCF Task 2", "TCF Task 3"], answer: 0, why: "TEF Section A: continue a fait divers, at least 80 words." },
    { q: "Which task is a short message of 60 to 120 words?", options: ["TCF Task 1", "TCF Task 3", "TEF Section B", "TEF Section A"], answer: 0, why: "TCF Task 1 is the short message." },
    { q: "Which task needs at least 200 words?", options: ["TCF Task 2", "TCF Task 3", "TEF Section A", "TEF Section B"], answer: 3, why: "TEF Section B: defend your view in at least 200 words." },
    { q: "On the marking guide, about which mark matches NCLC 7?", options: ["6 out of 20", "10 out of 20", "16 out of 20", "20 out of 20"], answer: 1, why: "About 10/20 matches NCLC 7." },
    { q: "Your text has good ideas but many verb errors. Which criterion loses marks?", options: ["Task done", "Organisation", "Vocabulary", "Grammar"], answer: 3, why: "Verb and agreement errors count under grammar." },
    { q: "You wrote 95 words for TCF Task 3. What is the problem?", options: ["Nothing", "Too short: Task 3 needs 120 to 180 words", "Too long", "Wrong register"], answer: 1, why: "Task 3 needs 120 to 180 words." },
    { q: "TCF Task 2 asks you to tell…", options: ["an experience", "the end of a news story", "both sides of two texts", "a formal complaint only"], answer: 0, why: "Task 2 is an article or blog post about an experience." },
    { q: "How can you hand in a task you wrote on paper?", options: ["You can't", "Scan it with your phone and choose the question", "Read it aloud in class", "Post it"], answer: 1, why: "Use Scan handwritten work and pick the question it answers." },
    { q: "How long do you have for TEF Section B?", options: ["10 minutes", "25 minutes", "35 minutes", "60 minutes"], answer: 2, why: "Section B lasts 35 minutes." },
  ],
  written: {
    prompt: "TCF Task 1 (60 to 120 words): A colleague is leaving the company. Write a message to your team to invite them to a farewell lunch: say when, where, and ask each person to contribute to a gift.",
    outline: "60 to 120 words. Neutral or friendly register used consistently. Says the reason, date, time and place. Asks for a contribution and gives a way to reply. Greeting and closing.",
  },
  practice: [
    { prompt: "TCF Task 1 (60 to 120 words): You had a party last Saturday and your neighbour complained about the noise. Write to apologise and suggest how to avoid it next time.", outline: "60 to 120 words. Polite register (vous). Apology, explanation, at least one concrete solution, a friendly closing. Conditional or future correct (je ferai attention, nous pourrions)." },
    { prompt: "TCF Task 1 (60 to 120 words): Write to a friend to recommend a restaurant you discovered. Say where it is, what you ate, and why they should go.", outline: "60 to 120 words. Informal (tu). Place, dishes, price or atmosphere, a recommendation. Passé composé for what you ate. Adjectives agree." },
    { prompt: "TCF Task 1 (60 to 120 words): Write to your language school to ask to move to an evening class. Explain why and ask what is possible.", outline: "60 to 120 words. Formal (Madame, Monsieur, Cordialement). Reason, request, at least two questions, polite conditional (pourriez-vous, je souhaiterais)." },
    { prompt: "TCF Task 2 (120 to 150 words): Write a blog post about the best day of your last holiday.", outline: "120 to 150 words. Title. When and where. Events in order (passé composé) with background (imparfait). Feelings. A recommendation or lesson at the end." },
    { prompt: "TCF Task 2 (120 to 150 words): For your company newsletter, write about a person (teacher, manager, colleague) who influenced you.", outline: "120 to 150 words. Who the person is, a concrete memory, what you learned, why it still matters. Past tenses correct. Connectors." },
    { prompt: "TCF Task 2 (120 to 150 words): On a forum about moving house, tell your experience of moving to a new home or city.", outline: "120 to 150 words. When and why you moved, two or three difficulties or surprises, how you adapted, advice for readers." },
    { prompt: "TCF Task 2 (120 to 150 words): Describe a festival or cultural event you attended, for a travel website.", outline: "120 to 150 words. What, where, when; description with imparfait; what you did with passé composé; your opinion and a recommendation." },
    { prompt: "TCF Task 3 (120 to 180 words). Document 1: « Rendre les transports en commun gratuits réduirait les embouteillages et aiderait les familles modestes. » Document 2: « La gratuité coûte cher aux villes et n'attire pas les automobilistes : il vaut mieux améliorer le service. » Sum up both views, then give yours.", outline: "Part 1 (about 40 to 60 words): both views in own words, named (selon le premier…, le second…). Part 2 (about 80 to 120 words): position, two reasons, example, nuance. No copied sentences." },
    { prompt: "TCF Task 3 (120 to 180 words). Document 1: « Les devoirs à la maison aident les enfants à retenir ce qu'ils ont appris. » Document 2: « Les devoirs creusent les inégalités, car tous les parents ne peuvent pas aider. » Sum up both views, then give yours.", outline: "Part 1 sums up both views in own words. Part 2 gives a clear position with two reasons, an example and a nuance. 120 to 180 words. At least four connectors." },
    { prompt: "TCF Task 3 (120 to 180 words). Document 1: « Acheter en ligne fait gagner du temps et de l'argent. » Document 2: « Les achats en ligne font disparaître les petits commerces de quartier. » Sum up both views, then give yours.", outline: "Part 1 sums up both views in own words. Part 2: position, two reasons, example, nuance (cela dit / pourtant). 120 to 180 words." },
    { prompt: "TCF Task 3 (120 to 180 words). Document 1: « La semaine de quatre jours rend les salariés plus heureux et plus efficaces. » Document 2: « Travailler quatre jours, c'est des journées plus longues et plus de stress. » Sum up both views, then give yours.", outline: "Part 1 sums up both views in own words. Part 2: position, two reasons, example, nuance. 120 to 180 words. Correct agreement and verb forms." },
    { prompt: "TEF Section A (at least 80 words): Continue this story. « Mardi soir, un jeune cuisinier de Mahébourg a remporté un concours national avec une recette de sa grand-mère. »", outline: "At least 80 words. Keeps names, place and past tense. Events in order. A quote from the winner or a witness. A result (prize, plans). Passé composé and imparfait used correctly." },
    { prompt: "TEF Section A (at least 80 words): Continue this story. « Hier, une coupure d'électricité a plongé tout le quartier de Rose-Hill dans le noir pendant six heures. »", outline: "At least 80 words. What residents did, a quote, the cause or the company's explanation, the result. Past tenses correct." },
    { prompt: "TEF Section A (at least 80 words): Continue this story. « Ce week-end, un adolescent a rapporté au commissariat un portefeuille contenant 20 000 roupies. »", outline: "At least 80 words. How he found it, a quote, how the owner was found, the owner's reaction, a result. Past tenses correct." },
    { prompt: "TEF Section A (at least 80 words): Continue this story. « Lundi matin, un bus scolaire est tombé en panne au milieu d'un pont, bloquant la circulation pendant deux heures. »", outline: "At least 80 words. What happened next in order, a quote from a driver or parent, how it was solved, a consequence. Past tenses correct." },
    { prompt: "TEF Section B (at least 200 words): « Le télétravail devrait devenir un droit pour tous les salariés. » Give and defend your point of view.", outline: "At least 200 words. Introduction with position. Three argument paragraphs with examples. A paragraph answering the other side (certes… mais…). Conclusion. Formal register. At least four connectors." },
    { prompt: "TEF Section B (at least 200 words): « Les écrans devraient être interdits aux enfants de moins de six ans. » Give and defend your point of view.", outline: "At least 200 words. Clear position, three arguments with examples, answer to the other side, conclusion. Connectors and agreement correct." },
    { prompt: "TEF Section B (at least 200 words): « Avec les traducteurs automatiques, apprendre une langue étrangère ne sert plus à rien. » Give and defend your point of view.", outline: "At least 200 words. Clear position, three arguments with examples (work, culture, travel), answer to the other side, conclusion." },
    { prompt: "TEF Section B (at least 200 words): « Le tourisme fait plus de mal que de bien aux petites îles. » Give and defend your point of view.", outline: "At least 200 words. Position, three arguments with examples (economy, environment, culture), a concession answered, conclusion. Formal register." },
  ],
  cards: [
    ["TCF Task 1", "Message, 60 to 120 words"],
    ["TCF Task 2", "Experience, 120 to 150 words"],
    ["TCF Task 3", "Two texts + your view, 120 to 180 words"],
    ["TEF Section A", "Continue a news story, 80+ words, 25 min"],
    ["TEF Section B", "Defend your view, 200+ words, 35 min"],
    ["About 10/20 =", "NCLC 7"],
    ["About 14/20 =", "NCLC 9"],
    ["Wrote it on paper?", "Scan it and choose the question"],
  ],
};

/** Added to every task's marking notes, so first marking and the tutor use one scale. */
const MARKING =
  " Mark out of 20, as TCF does for writing: task done, organisation, vocabulary, grammar, 0 to 5 each. About 10/20 is NCLC 7 and about 14/20 is NCLC 9. Quote each error with its corrected form.";

const withMarking = (l: HsLesson): HsLesson => ({
  ...l,
  written: { ...l.written, outline: l.written.outline + MARKING },
  practice: l.practice?.map((q) => ({ ...q, outline: q.outline + MARKING })),
});

export const tcfTefLessons: HsLesson[] = [...weeks, bank].map(withMarking);

/**
 * The tutor's class plan for each week: shown only to the tutor on the course content
 * page. Every class follows the same six blocks; only the content changes.
 */
export type GuideEntry = {
  title: string;
  body: string;
  /** The homework the tutor can set in one click after this class: the week's lesson (notes, quiz, writing task) and these tasks. */
  homework?: { lesson: string; tasks: string[] };
};

export const TCF_TEF_GUIDE: GuideEntry[] = [
  {
    title: "How every 2-hour class runs",
    body:
      "| Time | Block | What happens |\n|---|---|---|\n| 0:00 to 0:10 | Warm-up quiz | 10 quick questions on last week's phrases and errors (use the lesson's quiz) |\n| 0:10 to 0:40 | Comprehension drill | 8 to 10 timed exam-style questions, then the strategy of the week |\n| 0:40 to 1:15 | Production focus | Show the model, build the plan together, learners write or prepare in the real time |\n| 1:15 to 1:20 | Break | |\n| 1:20 to 1:50 | Speaking circuit | Pairs, one plays the examiner with a printed card; swap each round; you walk round and note errors |\n| 1:50 to 2:00 | Wrap-up | 3 errors of the day on the board, homework, each learner names one target |\n\n- Time every task with a visible timer at the real exam length.\n- Model for 5 minutes, then hand over: learners should talk most of the class.\n- Correct at the end of a block, not mid-sentence.\n- Online: breakout rooms for pairs, chat for the warm-up quiz.\n- Mixed TCF and TEF class: teach the shared part together and split into tracks for the tasks that differ.\n- If the Week 1 check shows a learner below B1 (under about 4 of 10 in each skill), tell them honestly that 5 weeks will not be enough and suggest a longer course before they book.",
  },
  {
    title: "Week 1 class plan",
    body:
      "**Prepare:** 10 listening + 10 reading questions at mixed levels from an official sample test; printed speaking cards.\n\n| Time | Activity |\n|---|---|\n| 0:00 to 0:10 | Each learner says in French their name, job, why Canada and exam date. Note level by ear. |\n| 0:10 to 0:40 | Level check: 10 listening + 10 reading, timed. Score together; 7+ in each is a good sign for NCLC 7. |\n| 0:40 to 1:15 | Tour of both exams with the tables in the lesson. Learners write a 60-word message in 10 minutes (writing sample). |\n| 1:15 to 1:20 | Break |\n| 1:20 to 1:50 | TCF track: 2-minute interviews on job, family, town, hobbies, plans. TEF track: 6 questions each about an advert. |\n| 1:50 to 2:00 | Each learner writes target levels and exam date. Set homework. |\n\n**After class:** mark each writing sample, note each learner's 3 biggest errors, confirm which exam each will sit.",
    homework: { lesson: "tcf-tef-w1", tasks: ["Record 1-minute answers on the five themes about yourself and send them to your tutor in Messages", "Listen to French news audio for 20 minutes a day"] },
  },
  {
    title: "Week 2 class plan",
    body:
      "| Time | Activity |\n|---|---|\n| 0:00 to 0:10 | Warm-up: Week 1 quiz and question words. |\n| 0:10 to 0:40 | Listening: 10 questions, teach the 5-step method, then 5 more using it. |\n| 0:40 to 1:15 | TCF track: Task 1 message. TEF track: Section A news story. Model, shared plan, 15 minutes timed writing. |\n| 1:15 to 1:20 | Break |\n| 1:20 to 1:50 | Reading: 10 questions in 15 minutes, then a speaking round (interview or advert questions). |\n| 1:50 to 2:00 | Errors of the day; homework: two timed short writing tasks submitted as answers. |\n\n**Teach on the board:** passé composé versus imparfait, and être verbs with agreement.",
    homework: { lesson: "tcf-tef-w2", tasks: ["20 listening and 20 reading questions, timed, from the practice tests your tutor shares in Materials", "15 minutes of French news a day, with a 3-line summary"] },
  },
  {
    title: "Week 3 class plan",
    body:
      "| Time | Activity |\n|---|---|\n| 0:00 to 0:10 | Warm-up: 10 connectors; learners say what each does. |\n| 0:10 to 0:40 | Reading: 10 opinion-text questions (who thinks what, and why). |\n| 0:40 to 1:15 | TCF track: Task 2 model, then Task 3 plan together. TEF track: Section B model and plan together. |\n| 1:15 to 1:20 | Break (TEF track: skip it and start writing at 1:15) |\n| 1:20 to 1:50 | Timed writing: TCF Task 3 in 25 min, or TEF Section B in 35 min. |\n| 1:50 to 2:00 | Swap texts and check with the 6-point self-check. Homework: a full timed writing paper. |\n\n**Watch for:** copying from the documents (TCF Task 3), and TEF texts that stop short of 200 words.",
    homework: { lesson: "tcf-tef-w3", tasks: ["One full writing paper in 60 minutes (TCF 3 tasks or TEF 2 sections), typed or scanned", "Rewrite your weakest text using your tutor's feedback"] },
  },
  {
    title: "Week 4 class plan",
    body:
      "**Prepare:** examiner cards: situation, 5 answers to give, 3 objections to raise. Rotate topics: work, housing, transport, health, environment, technology, education, travel, shopping, family, volunteering, moving abroad.\n\n| Time | Activity |\n|---|---|\n| 0:00 to 0:10 | Warm-up: phrases that buy time. |\n| 0:10 to 0:40 | Listening: 10 questions on longer recordings (interviews, radio). |\n| 0:40 to 1:15 | Role play. TCF Task 2 (2 min prep, then questions) or TEF Section A (advert, about 10 questions). Play the examiner once in front of the class, then pairs. |\n| 1:15 to 1:20 | Break |\n| 1:20 to 1:50 | Opinion. TCF Task 3 (4 min 30) or TEF Section B (convince, partner objects). Swap roles. |\n| 1:50 to 2:00 | Errors of the day; homework: record a full speaking test and send it. |\n\n**Learner freezes?** Give the first words of the plan on a card; build up from 1 minute to 2 to 3.",
    homework: { lesson: "tcf-tef-w4", tasks: ["Record a full speaking test at home and send it to your tutor in Messages", "Sit the listening and reading mock your tutor shares in Materials, timed, in one sitting, before the next class"] },
  },
  {
    title: "Speaking cards to print",
    body:
      "Print one card per pair. The learner playing the examiner reads the situation, gives the answers and raises the objections.\n\n**Role plays (TCF Task 2, TEF Section A): the learner asks, the examiner answers**\n\n| Situation | Examiner's answers |\n|---|---|\n| Joining a gym | 2 000 roupies a month; open 6:00 to 22:00; free first session; 6-month contract; classes: yoga, boxing, cycling |\n| Renting a flat seen in an advert | 2 bedrooms, furnished; 18 000 roupies a month plus electricity; free from 1 March; 2 months' deposit; no pets |\n| Evening French classes | Tuesday and Thursday 18:30 to 20:00; 10 weeks; 12 learners maximum; book included; level test first |\n| Renting a car for a weekend | 3 500 roupies a day; insurance included; licence held 2 years; deliver to the airport for 500 roupies |\n| Volunteering at an animal shelter | Saturday mornings; from age 18; short training; walk dogs, clean, help at adoption days |\n| Cooking class from an advert | World cuisine, one country a week; 1 500 roupies for 4 sessions; ingredients included; Grand-Baie |\n\n**Opinion and persuasion (TCF Task 3, TEF Section B): the examiner raises these objections**\n\n| Topic | Objections to raise |\n|---|---|\n| Remote working for everyone | Isolation; harder to manage teams; not every job can |\n| Free public transport | Who pays?; buses already full; drivers won't switch |\n| Banning cars from city centres | Elderly people; deliveries; shops lose customers |\n| Coding at primary school | Children need basics first; not enough teachers; screen time |\n| Living in the city or the countryside | Jobs are in the city; fewer services in the country; cost of housing |\n| Convince a friend to join a cooking class | Too expensive; no time; I can't cook |\n| Convince a friend to start volunteering | Too tired after work; it changes nothing; I don't know anyone |\n| Convince a friend to go on a hiking weekend | Too tiring; bad weather; I'd rather rest |",
  },
  {
    title: "Week 5 class plan",
    body:
      "**Before class:** learners sit the listening and reading mock at home, timed, in one sitting.\n\n| Time | Activity |\n|---|---|\n| 0:00 to 1:00 | Full writing paper under exam conditions. |\n| 1:00 to 1:05 | Break |\n| 1:05 to 1:45 | Examine each learner individually (TCF 12 min, TEF 15 min) while others self-mark writing and practise in pairs. More than 3 learners: examine half now, the rest in a short extra slot or by recording. |\n| 1:45 to 2:00 | Predicted level per skill; go through the exam-day plan in the lesson. |\n\n**Within 48 hours:** return every script with a mark out of 20 and 3 errors to fix, plus a note on the speaking test. Quick marking guide (out of 20, not the official grid): task done, organisation, vocabulary, grammar, 0 to 5 each; 10 is about NCLC 7, 14 about NCLC 9. Below target in a skill: recommend moving the exam date or extra sessions on that skill.",
    homework: { lesson: "tcf-tef-w5", tasks: ["Follow the last-three-days plan in the Week 5 lesson", "Fix the 3 errors your tutor marked on your mock"] },
  },
];
