// Speaking practice: words, how it is scored, and ready-made tasks. Data, so a French version can follow.

export const SPEAK_LANGS = { "en-GB": "English", "fr-FR": "French", "es-ES": "Spanish", "de-DE": "German", "it-IT": "Italian", "zh-CN": "Mandarin", "hi-IN": "Hindi" } as Record<string, string>;
export const MAX_SPEAK_SECONDS = 15 * 60;
export const ATTEMPTS_A_DAY = 10;
export const KEEP_DAYS = 180;

/** Each one is scored 0 to 5 by the tutor, so the total is out of 25. */
export const CRITERIA = [
  { id: "task", label: "Doing the task", help: "Answers what was asked, with enough detail" },
  { id: "fluency", label: "Flow", help: "Keeps going, links ideas, few long stops" },
  { id: "vocabulary", label: "Vocabulary", help: "Range and choice of words" },
  { id: "grammar", label: "Grammar", help: "Correct and varied sentences" },
  { id: "pronunciation", label: "Pronunciation", help: "Easy to understand, by ear" },
] as const;
export type CriterionId = (typeof CRITERIA)[number]["id"];
export type SpeakScores = Record<CriterionId, number>;
export const BANDS = ["Not shown yet", "Just starting", "Partly there", "Good enough", "Strong", "Excellent"];

export const SPEAK_TEXT = {
  title: "Speaking practice",
  intro: "Read the task, prepare, then record your answer. Your tutor listens and sends your score.",
  none: "Your tutor has not set a speaking task yet.",
  prepare: "Start preparing",
  skipPrep: "I'm ready, record now",
  prepTime: "Preparation time",
  record: "Record",
  recording: "Recording",
  stop: "Stop",
  again: "Record again",
  send: "Send to my tutor",
  sending: (n: number) => `Sending ${n}%`,
  sent: "Sent. Your tutor will listen and send your score.",
  listen: "Listen to yourself first. You can record again as often as you like before you send.",
  tips: "Tips",
  blocked: "The microphone is blocked. Allow it for this site in your browser, then try again.",
  noRecord: "This browser cannot record. Try Chrome, Edge, Safari or Firefox.",
  tooShort: "That was very short. Record at least 5 seconds.",
  write: "Also write down what I say",
  writeHelp: "Uses your browser's own speech service, which may send the sound to its maker (Google, Apple or Microsoft). You then see your words and your speed at once.",
  results: "At once, from your recording",
  time: "Time spoken",
  timeOf: (max: string) => `of ${max}`,
  words: "Words",
  pace: "Words a minute",
  paceGood: "Good, clear speed",
  paceSlow: "A little slow. Practise until it flows.",
  paceFast: "Quite fast. Slow down so every word is heard.",
  repeated: "Used often",
  fillers: "Filler words",
  youSaid: "What was heard",
  attempts: "Your recordings",
  waiting: "With your tutor",
  score: "Your score",
  feedback: "Your tutor's feedback",
  remove: "Delete",
  removeAsk: "Delete this recording for good?",
  limit: "You have sent 10 recordings today. Come back tomorrow.",
  kept: "Recordings are deleted after 180 days. Your score and feedback stay.",
  gone: "This recording has been deleted.",
};

export const TUTOR_SPEAK = {
  title: "Speaking",
  intro: "Set a speaking task. Learners record their answer, you listen and send a score.",
  toMark: "To listen to",
  nothing: "Nothing to listen to now.",
  tasks: "Your tasks",
  add: "New task",
  ready: "Ready-made tasks",
  readyHelp: "Add any of these to your course. You can change them after.",
  lang: "Language",
  prep: "Time to prepare (seconds)",
  speak: "Longest answer (seconds)",
  prompt: "The task",
  tips: "Tips for the learner (optional)",
  hide: "Hide",
  show: "Show",
  remove: "Delete",
  removeAsk: "Delete this task and every recording made for it?",
  draft: "First draft of the score and feedback for you to check, made from what was written down. Pronunciation is yours to judge by ear.",
  drafting: "The first draft is being prepared.",
  noTranscript: "No written version of this recording, so there is no first draft. Listen and score it yourself.",
  prepareDraft: "Prepare a first draft",
  release: "Send score and feedback",
  released: "Sent to the learner.",
  feedback: "Feedback for the learner",
  transcript: "What was heard (may have mistakes)",
};

type ReadyTask = { id: string; title: string; prompt: string; tips: string; prep: number; speak: number };
export const READY_SETS: { id: string; name: string; language: string; tasks: ReadyTask[] }[] = [
  {
    id: "tcf", name: "TCF Canada (French)", language: "fr-FR", tasks: [
      { id: "tcf1a", title: "Tâche 1 : votre travail", prompt: "Présentez-vous et parlez de votre travail ou de vos études. Que faites-vous ? Depuis quand ? Qu'est-ce que vous aimez le plus ?", tips: "For each point give the fact, a detail and an example.", prep: 0, speak: 120 },
      { id: "tcf1b", title: "Tâche 1 : votre ville", prompt: "Parlez de l'endroit où vous habitez. Comment est votre quartier ? Qu'est-ce qu'on peut y faire ? Voulez-vous y rester ?", tips: "Use il y a, on peut, près de, depuis.", prep: 0, speak: 120 },
      { id: "tcf1c", title: "Tâche 1 : votre projet au Canada", prompt: "Expliquez pourquoi vous voulez vivre au Canada, dans quelle ville, et ce que vous avez déjà préparé.", tips: "Talk about past steps (j'ai déjà...) and plans (je vais..., j'aimerais...).", prep: 0, speak: 120 },
      { id: "tcf2a", title: "Tâche 2 : louer un appartement", prompt: "Vous cherchez un appartement. L'examinateur est l'agent immobilier. Posez-lui toutes les questions utiles : loyer, charges, transports, quartier, date d'entrée, règles.", tips: "Ask at least 10 questions. Mix est-ce que, inversion and quel / quelle.", prep: 120, speak: 210 },
      { id: "tcf2b", title: "Tâche 2 : un club de sport", prompt: "Vous voulez vous inscrire dans un club de sport. Posez des questions à l'employé sur les horaires, les prix, les cours, le matériel et la période d'essai.", tips: "Greet first, use vous, and thank the person at the end.", prep: 120, speak: 210 },
      { id: "tcf2c", title: "Tâche 2 : organiser une fête", prompt: "Un ami a organisé une grande fête l'an dernier. Vous préparez la vôtre. Posez-lui des questions sur le lieu, le budget, les invités, la musique et les problèmes rencontrés.", tips: "This is a friend, so use tu.", prep: 120, speak: 210 },
      { id: "tcf3a", title: "Tâche 3 : le télétravail", prompt: "« Travailler à la maison est mieux que travailler au bureau. » Êtes-vous d'accord ? Donnez votre opinion avec des arguments et des exemples.", tips: "Opinion, two arguments with examples, one point against, conclusion.", prep: 0, speak: 270 },
      { id: "tcf3b", title: "Tâche 3 : les écrans et les enfants", prompt: "Faut-il interdire les téléphones aux enfants de moins de 12 ans ? Défendez votre point de vue.", tips: "Link ideas with d'abord, de plus, cependant, donc.", prep: 0, speak: 270 },
      { id: "tcf3c", title: "Tâche 3 : la voiture en ville", prompt: "Certaines villes interdisent les voitures dans leur centre. Qu'en pensez-vous ?", tips: "Think of health, shops, older people and buses.", prep: 0, speak: 270 },
    ],
  },
  {
    id: "tef", name: "TEF Canada (French)", language: "fr-FR", tasks: [
      { id: "tefa1", title: "Section A : cours de cuisine", prompt: "Vous lisez cette annonce : « Cours de cuisine du monde, tous niveaux, le samedi. Petits groupes. Appelez-nous ! » Téléphonez et posez une dizaine de questions pour avoir toutes les informations.", tips: "Price, level, place, length, equipment, how to pay, cancelling.", prep: 60, speak: 300 },
      { id: "tefa2", title: "Section A : bénévoles pour un festival", prompt: "Vous lisez cette annonce : « Le festival de musique cherche des bénévoles pour juillet. Repas offerts. » Téléphonez pour vous renseigner.", tips: "Ask about tasks, hours, age, training, transport and clothes.", prep: 60, speak: 300 },
      { id: "tefa3", title: "Section A : voiture d'occasion", prompt: "Vous lisez cette annonce : « À vendre, petite voiture, bon état, prix à discuter. » Appelez le vendeur et posez vos questions.", tips: "Age, distance, repairs, papers, price, a time to see it.", prep: 60, speak: 300 },
      { id: "tefb1", title: "Section B : convaincre un ami de courir", prompt: "Vous participez à une course pour une association. Convainquez un ami de s'inscrire avec vous. Il n'aime pas le sport et dit qu'il n'a pas le temps.", tips: "Answer his objections before he makes them: je comprends, mais...", prep: 60, speak: 420 },
      { id: "tefb2", title: "Section B : partir en vacances sans voiture", prompt: "Convainquez une amie de partir en vacances en train et à vélo. Elle pense que c'est fatigant et cher.", tips: "Give prices, comfort and one funny example.", prep: 60, speak: 420 },
    ],
  },
  {
    id: "english", name: "English for exams, work and travel", language: "en-GB", tasks: [
      { id: "en1", title: "Talk about yourself", prompt: "Where do you live, what do you do, and what do you enjoy in your free time? Give a reason or an example for each answer.", tips: "Do not learn a speech by heart. Speak as if to a new colleague.", prep: 30, speak: 120 },
      { id: "en2", title: "A person who helped you", prompt: "Describe a person who has helped you. Say who they are, how you met, what they did, and why it mattered to you.", tips: "Make four quick notes, one for each point. Aim for two minutes.", prep: 60, speak: 120 },
      { id: "en3", title: "A place you would go back to", prompt: "Describe a place you have visited and would like to see again. Say where it is, when you went, what you did there, and why you would return.", tips: "Use the past for the visit and would for the return.", prep: 60, speak: 120 },
      { id: "en4", title: "Something you learned to do", prompt: "Describe a skill that took you a long time to learn. Say what it is, why you started, what was difficult, and how you feel about it now.", tips: "Show the order: at first, after a while, in the end.", prep: 60, speak: 120 },
      { id: "en5", title: "Should school uniforms stay?", prompt: "Some people want to end school uniforms. Do you agree? Give two reasons, answer one argument from the other side, and finish with your view.", tips: "On the one hand, however, for example, that is why.", prep: 60, speak: 180 },
      { id: "en6", title: "Visitors and the island", prompt: "Does tourism do more good or more harm to a small island? Explain both sides, then give your own opinion.", tips: "Think of jobs, beaches, water, prices and culture.", prep: 60, speak: 180 },
      { id: "en7", title: "Technology at work", prompt: "How has technology changed the way people work in the last twenty years? What could change next?", tips: "Compare then and now. Use used to, whereas, is likely to.", prep: 30, speak: 180 },
      { id: "en8", title: "A phone call to a hotel", prompt: "You booked a room but your flight has changed. Call the hotel: say who you are, explain the problem, ask to change the dates, and ask about the cost.", tips: "Be polite: could you, would it be possible, I was wondering if.", prep: 30, speak: 120 },
    ],
  },
  {
    id: "interview", name: "Job and university interviews (English)", language: "en-GB", tasks: [
      { id: "iv1", title: "Tell me about yourself", prompt: "It is the first question of your interview. In 90 seconds, say who you are, what you have done, and why you are here.", tips: "Present, past, future. Leave out your family and hobbies unless they help.", prep: 60, speak: 120 },
      { id: "iv2", title: "A problem you solved", prompt: "Tell the panel about a difficult problem you solved. What was the situation, what did you have to do, what did you do, and what was the result?", tips: "Say I, not we. Give one number in the result.", prep: 60, speak: 150 },
      { id: "iv3", title: "A mistake you made", prompt: "Tell us about a mistake you made at work or school, and what you changed afterwards.", tips: "Choose a real one, keep it short, and spend most time on what you learned.", prep: 60, speak: 120 },
      { id: "iv4", title: "Why this course or job?", prompt: "Why do you want this course or this job, and why should we choose you rather than someone else?", tips: "Name two things about them and match each with something you have done.", prep: 60, speak: 120 },
      { id: "iv5", title: "Explain a hard idea simply", prompt: "Choose one idea from your subject or job. Explain it to someone who knows nothing about it.", tips: "Start with an everyday comparison. No special words without a meaning.", prep: 90, speak: 150 },
    ],
  },
  {
    id: "school-fr", name: "French at school", language: "fr-FR", tasks: [
      { id: "sf1", title: "Ma famille", prompt: "Présente ta famille. Comment s'appellent-ils ? Comment sont-ils ? Qu'est-ce que vous faites ensemble ?", tips: "Watch mon, ma, mes and adjectives: il est grand, elle est grande.", prep: 60, speak: 90 },
      { id: "sf2", title: "Le week-end dernier", prompt: "Raconte ce que tu as fait le week-end dernier, du samedi matin au dimanche soir.", tips: "Passé composé: j'ai mangé, je suis allé(e). Use d'abord, ensuite, enfin.", prep: 60, speak: 120 },
      { id: "sf3", title: "Mon école", prompt: "Décris ton école et une journée normale. Quelle matière préfères-tu et pourquoi ?", tips: "Give the time: à huit heures. Give a reason: parce que.", prep: 60, speak: 120 },
      { id: "sf4", title: "Protéger la plage", prompt: "Que peut-on faire pour garder nos plages propres ? Donne trois idées et explique-les.", tips: "On peut, il faut, on devrait + infinitive.", prep: 90, speak: 150 },
      { id: "sf5", title: "Un livre ou un film", prompt: "Parle d'un livre ou d'un film que tu as aimé. Raconte l'histoire sans dire la fin, puis donne ton avis.", tips: "Tell the story in the present. Finish with je le recommande parce que.", prep: 90, speak: 150 },
    ],
  },
  {
    id: "school-en", name: "English at school", language: "en-GB", tasks: [
      { id: "se1", title: "Show and tell", prompt: "Choose something near you. Say what it is, where it came from, and why you like it.", tips: "Look up, speak clearly, and use full sentences.", prep: 30, speak: 90 },
      { id: "se2", title: "My day as an animal", prompt: "You wake up as an animal. Which one? Tell the story of your day.", tips: "A beginning, a problem, and an ending.", prep: 60, speak: 120 },
      { id: "se3", title: "Should homework be banned?", prompt: "Give a short speech for or against homework. Use three reasons and a strong last line.", tips: "Firstly, secondly, finally. Pause after each reason.", prep: 120, speak: 150 },
      { id: "se4", title: "Read a poem in your own words", prompt: "Choose a poem or story you studied. Say what happens, how it makes you feel, and quote one line you like.", tips: "Explain why the writer chose that line's words.", prep: 90, speak: 150 },
    ],
  },
];
