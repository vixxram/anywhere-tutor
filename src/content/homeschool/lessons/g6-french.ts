import type { HsLesson } from "../types";

// Grade 6 French: the units of the year plan not already in grade-6.ts.
// Lessons are written in French, with short English help where it supports a young learner.

export const g6French: HsLesson[] = [
  {
    id: "noms-determinants",
    grade: 6,
    title: "Les noms et les déterminants",
    summary: "Reconnaître le nom commun et le nom propre, et choisir le bon déterminant : le, la, les, un, une, des, mon, ce…",
    sections: [
      {
        title: "Nom commun et nom propre",
        body: "Le **nom** désigne une personne, un animal, une chose ou une idée.\n\n- **Nom commun** : *une maison, un dodo, la joie*\n- **Nom propre** : il commence par une **majuscule** : *Maurice, Port-Louis, Leena*\n\nUn nom a un **genre** (masculin ou féminin) et un **nombre** (singulier ou pluriel).\n\n*le bateau* (masculin singulier), *les îles* (féminin pluriel)\n\n*Help: a noun names a person, animal, thing or idea. Proper nouns take a capital letter.*",
      },
      {
        title: "Les déterminants",
        body: "Le **déterminant** se place devant le nom et s'accorde avec lui.\n\n| Sorte | Masculin | Féminin | Pluriel |\n|---|---|---|---|\n| Article défini | le, l' | la, l' | les |\n| Article indéfini | un | une | des |\n| Possessif | mon, ton, son | ma, ta, sa | mes, tes, ses |\n| Démonstratif | ce, cet | cette | ces |\n\n- Devant une voyelle : **l'**arbre, **cet** oiseau, **mon** amie.\n- *Du* et *de la* expriment une quantité : *Je mange **du** pain et **de la** confiture.*",
      },
    ],
    facts: [
      { name: "Nom propre", note: "Commence par une majuscule : Maurice, Leena." },
      { name: "Déterminant", note: "Mot placé devant le nom, qui s'accorde avec lui : le, une, mes, cette." },
      { name: "Cet", note: "Démonstratif masculin devant une voyelle ou un h muet : cet arbre, cet hôtel." },
    ],
    quiz: [
      { q: "Quel est le nom propre ?", options: ["Curepipe", "ville", "montagne", "école"], answer: 0, why: "Curepipe est le nom d'une ville précise : il prend une majuscule." },
      { q: "Complète : ___ oiseau chante.", options: ["Ce", "Cet", "Cette", "Ces"], answer: 1, why: "Oiseau est masculin et commence par une voyelle : cet." },
      { q: "Complète : J'ai perdu ___ clés.", options: ["mon", "ma", "mes", "ton"], answer: 2, why: "Clés est pluriel : mes." },
      { q: "Quel est le genre de « la plage » ?", options: ["masculin", "pluriel", "on ne sait pas", "féminin"], answer: 3, why: "Le déterminant « la » montre que plage est féminin." },
    ],
    written: {
      prompt: "Écris cinq phrases sur ta famille ou ta maison. Souligne les noms et entoure les déterminants. Utilise au moins un possessif (mon, ma, mes) et un démonstratif (ce, cette, ces).",
      outline: "Cinq phrases correctes ; noms soulignés et déterminants entourés correctement ; au moins un possessif et un démonstratif bien accordés.",
    },
    cards: [
      ["Le féminin de « ce » ?", "Cette."],
      ["Article indéfini pluriel ?", "Des."],
      ["« mon » ou « ma » amie ?", "Mon amie (devant une voyelle)."],
    ],
  },
  {
    id: "present-irreguliers",
    grade: 6,
    title: "Le présent des verbes être, avoir, aller, faire",
    summary: "Conjuguer au présent les quatre verbes les plus utiles, qui ne suivent pas les règles habituelles.",
    sections: [
      {
        title: "Être et avoir",
        body: "| | être | avoir |\n|---|---|---|\n| je / j' | suis | ai |\n| tu | es | as |\n| il, elle, on | est | a |\n| nous | sommes | avons |\n| vous | êtes | avez |\n| ils, elles | sont | ont |\n\n- *Je **suis** à l'école.* *Nous **sommes** mauriciens.*\n- *Tu **as** un vélo.* *Ils **ont** faim.*\n\nAttention : **a** (verbe avoir) ≠ **à** (préposition). *Il **a** un chien **à** la maison.*",
      },
      {
        title: "Aller et faire",
        body: "| | aller | faire |\n|---|---|---|\n| je | vais | fais |\n| tu | vas | fais |\n| il, elle, on | va | fait |\n| nous | allons | faisons |\n| vous | allez | faites |\n| ils, elles | vont | font |\n\n- *Je **vais** à la plage.* *Ils **vont** au marché.*\n- *Nous **faisons** nos devoirs.* *Vous **faites** du sport.*\n\n**Astuce :** *vous faites*, *vous êtes* et *vous dites* ne finissent pas en *-ez*.",
      },
    ],
    facts: [
      { name: "Être au présent", note: "suis, es, est, sommes, êtes, sont." },
      { name: "Avoir au présent", note: "ai, as, a, avons, avez, ont." },
      { name: "Aller au présent", note: "vais, vas, va, allons, allez, vont." },
    ],
    quiz: [
      { q: "Nous ___ en vacances.", options: ["sommes", "sont", "êtes", "avons"], answer: 0, why: "Être avec nous : sommes." },
      { q: "Elles ___ au cinéma.", options: ["va", "vont", "allons", "allez"], answer: 1, why: "Aller avec elles : vont." },
      { q: "Vous ___ un gâteau.", options: ["faisez", "fait", "faites", "font"], answer: 2, why: "Faire avec vous : faites (forme irrégulière)." },
      { q: "Choisis : Il ___ dix ans.", options: ["à", "est", "as", "a"], answer: 3, why: "Le verbe avoir : il a dix ans." },
    ],
    written: {
      prompt: "Raconte en six phrases au présent ce que ta famille fait le dimanche. Utilise être, avoir, aller et faire au moins une fois chacun.",
      outline: "Six phrases au présent ; les quatre verbes bien conjugués avec le bon sujet ; ponctuation et majuscules correctes.",
    },
    cards: [
      ["Je ___ (aller)", "Je vais."],
      ["Ils ___ (faire)", "Ils font."],
      ["« a » ou « à » : Il ___ faim.", "a (verbe avoir)."],
    ],
  },
  {
    id: "futur-simple",
    grade: 6,
    title: "Le futur simple",
    summary: "Parler de ce qui va se passer plus tard avec le futur simple, et reconnaître ses terminaisons.",
    sections: [
      {
        title: "Former le futur simple",
        body: "Pour la plupart des verbes, on garde l'**infinitif** et on ajoute les terminaisons : **-ai, -as, -a, -ons, -ez, -ont**.\n\n| | chanter | finir |\n|---|---|---|\n| je | chanter**ai** | finir**ai** |\n| tu | chanter**as** | finir**as** |\n| il/elle | chanter**a** | finir**a** |\n| nous | chanter**ons** | finir**ons** |\n| vous | chanter**ez** | finir**ez** |\n| ils/elles | chanter**ont** | finir**ont** |\n\nLes verbes en **-re** perdent le *e* : prendre → je **prendr**ai.",
      },
      {
        title: "Les verbes irréguliers",
        body: "Certains verbes changent de radical, mais les terminaisons restent les mêmes :\n\n- être → je **ser**ai\n- avoir → j'**aur**ai\n- aller → j'**ir**ai\n- faire → je **fer**ai\n- venir → je **viendr**ai\n- voir → je **verr**ai\n- pouvoir → je **pourr**ai\n\n*Demain, nous **irons** à Grand Baie et nous **ferons** du snorkeling.*\n\nOn trouve souvent le futur avec : *demain, la semaine prochaine, plus tard, dans deux ans*.",
      },
    ],
    facts: [
      { name: "Terminaisons du futur", note: "-ai, -as, -a, -ons, -ez, -ont, ajoutées à l'infinitif." },
      { name: "Être et avoir au futur", note: "je serai ; j'aurai." },
      { name: "Aller et faire au futur", note: "j'irai ; je ferai." },
    ],
    quiz: [
      { q: "Demain, tu ___ (jouer) au football.", options: ["joueras", "joues", "jouerais", "jouais"], answer: 0, why: "Infinitif jouer + -as." },
      { q: "Nous ___ (aller) à Rodrigues.", options: ["allerons", "irons", "allons", "irez"], answer: 1, why: "Aller a le radical ir- au futur : nous irons." },
      { q: "Ils ___ (être) contents.", options: ["sont", "étaient", "seront", "êteront"], answer: 2, why: "Être au futur : ils seront." },
      { q: "Quel mot annonce le futur ?", options: ["hier", "autrefois", "avant-hier", "demain"], answer: 3, why: "Demain parle d'un moment à venir." },
    ],
    written: {
      prompt: "Imagine ta vie dans vingt ans. Écris un paragraphe de six à huit phrases au futur simple. Utilise au moins trois verbes irréguliers (être, avoir, aller, faire, pouvoir…).",
      outline: "Paragraphe cohérent au futur simple ; terminaisons correctes ; au moins trois verbes irréguliers bien formés ; ponctuation correcte.",
    },
    cards: [
      ["Je ___ (avoir) au futur", "J'aurai."],
      ["Vous ___ (faire) au futur", "Vous ferez."],
      ["Terminaison de « nous » au futur ?", "-ons."],
    ],
  },
  {
    id: "comprehension-g6",
    grade: 6,
    title: "Lire et comprendre un texte",
    summary: "Une méthode simple pour lire un texte, trouver les informations et répondre avec des phrases complètes.",
    sections: [
      {
        title: "Avant et pendant la lecture",
        body: "1. Lis le **titre** et regarde l'image : de quoi parle le texte ?\n2. Lis les **questions** pour savoir quoi chercher.\n3. Lis le texte **une première fois** pour comprendre l'histoire.\n4. Relis en **soulignant** les passages utiles.\n\nPose-toi les questions : **Qui ? Quoi ? Où ? Quand ? Pourquoi ?**\n\nSi un mot est difficile, regarde les mots autour : le **contexte** aide à deviner le sens.",
      },
      {
        title: "Bien répondre",
        body: "- Réponds par une **phrase complète** qui reprend la question.\n  *Où habite Mila ? → Mila habite à Mahébourg.*\n- Pour les questions *Pourquoi ?*, commence par **parce que** ou **car**.\n- Quand on te demande de **relever**, recopie les mots exacts du texte entre guillemets.\n- Pour une question d'**opinion**, donne ton avis et une raison : *Je pense que… parce que…*\n\nRelis toujours ta réponse : a-t-elle une majuscule et un point ?",
      },
    ],
    facts: [
      { name: "Questions clés", note: "Qui ? Quoi ? Où ? Quand ? Pourquoi ?" },
      { name: "Relever", note: "Recopier les mots exacts du texte, entre guillemets." },
      { name: "Phrase complète", note: "Reprendre les mots de la question dans la réponse." },
    ],
    quiz: [
      { q: "Que fais-tu en premier ?", options: ["Je lis le titre et les questions", "J'écris les réponses", "Je compte les lignes", "Je dessine"], answer: 0, why: "Cela t'aide à savoir quoi chercher." },
      { q: "Une question « Pourquoi ? » se répond avec…", options: ["Oui.", "parce que…", "Hier.", "À Port-Louis."], answer: 1, why: "On explique une raison avec parce que ou car." },
      { q: "« Relève une phrase qui montre que Léo a peur. » Tu dois…", options: ["inventer une phrase", "dessiner Léo", "recopier une phrase du texte", "résumer le texte"], answer: 2, why: "Relever veut dire recopier exactement." },
      { q: "Quelle réponse est une phrase complète ?", options: ["À la plage.", "plage", "Oui", "Les enfants jouent à la plage."], answer: 3, why: "Elle a un sujet, un verbe et reprend la question." },
    ],
    written: {
      prompt: "Lis un court texte (un conte ou un article d'un journal pour enfants) avec ton parent. Écris cinq questions (Qui ? Quoi ? Où ? Quand ? Pourquoi ?) puis réponds-y avec des phrases complètes.",
      outline: "Cinq questions variées sur le texte ; cinq réponses en phrases complètes, justes par rapport au texte ; « parce que » pour la question Pourquoi.",
    },
    cards: [
      ["Que veut dire « relever » ?", "Recopier les mots exacts du texte."],
      ["Comment répondre à « Pourquoi ? »", "Parce que… / car…"],
      ["À quoi sert le contexte ?", "À deviner le sens d'un mot difficile."],
    ],
  },
  {
    id: "vocabulaire-g6",
    grade: 6,
    title: "Le vocabulaire : synonymes, contraires, familles de mots",
    summary: "Enrichir son vocabulaire avec les synonymes, les contraires, les préfixes et les familles de mots.",
    sections: [
      {
        title: "Synonymes et contraires",
        body: "Les **synonymes** ont un sens proche : *content, heureux, joyeux*.\n\nLes **contraires** (antonymes) ont un sens opposé : *chaud / froid*, *monter / descendre*, *rapide / lent*.\n\nOn forme souvent un contraire avec un **préfixe** :\n\n- **in-, im-, il-, ir-** : *possible → **im**possible, lisible → **il**lisible*\n- **dé-, dés-** : *faire → **dé**faire, obéir → **dés**obéir*\n- **mal-** : *heureux → **mal**heureux*",
      },
      {
        title: "Les familles de mots",
        body: "Une **famille de mots** regroupe des mots formés à partir du même **radical**.\n\n*terre* → *terrain, terrestre, enterrer, atterrir, souterrain*\n\nOn ajoute :\n\n- un **préfixe** au début : *re*faire, *pré*venir\n- un **suffixe** à la fin : chant*eur*, gentil*lesse*, rapide*ment*\n\nConnaître la famille aide à **écrire** un mot : *grand* → *grandeur* (on entend le *d*).",
      },
    ],
    facts: [
      { name: "Synonyme", note: "Mot de sens proche : beau / joli." },
      { name: "Contraire", note: "Mot de sens opposé : grand / petit ; possible / impossible." },
      { name: "Famille de mots", note: "Mots qui ont le même radical : dent, dentiste, dentifrice." },
    ],
    quiz: [
      { q: "Un synonyme de « rapide » ?", options: ["vite", "lent", "petit", "calme"], answer: 0, why: "Vite et rapide ont un sens proche." },
      { q: "Le contraire de « patient » ?", options: ["dépatient", "impatient", "malpatient", "inpatient"], answer: 1, why: "Devant p, in- devient im- : impatient." },
      { q: "Quel mot n'est PAS de la famille de « mer » ?", options: ["marin", "maritime", "mère", "amerrir"], answer: 2, why: "Mère (la maman) n'a pas le même sens ni la même origine." },
      { q: "Quel suffixe forme un adverbe ?", options: ["-eur", "-ette", "-age", "-ment"], answer: 3, why: "Doucement, rapidement : -ment forme des adverbes." },
    ],
    written: {
      prompt: "Choisis deux mots (par exemple « fleur » et « jour »). Pour chacun, écris quatre mots de sa famille et utilise-en deux dans une phrase.",
      outline: "Deux familles correctes de quatre mots chacune ; quatre phrases correctes utilisant ces mots ; orthographe soignée.",
    },
    cards: [
      ["Contraire de « lisible » ?", "Illisible."],
      ["Deux mots de la famille de « dent »", "Dentiste, dentifrice, dentaire."],
      ["Synonyme de « heureux »", "Content, joyeux."],
    ],
  },
  {
    id: "recit-g6",
    grade: 6,
    title: "Raconter une histoire",
    summary: "Construire un récit en cinq étapes et utiliser les mots de liaison pour enchaîner les actions.",
    sections: [
      {
        title: "Le schéma du récit",
        body: "Une histoire suit souvent **cinq étapes** :\n\n1. **Situation initiale** : qui ? où ? quand ? *Un matin, Zoé se promenait au Jardin de Pamplemousses.*\n2. **Élément déclencheur** : un problème arrive. *Soudain, elle entendit un cri.*\n3. **Péripéties** : les actions pour résoudre le problème.\n4. **Dénouement** : le problème est réglé.\n5. **Situation finale** : comment tout se termine.\n\nPrépare ton plan avec une phrase pour chaque étape avant d'écrire.",
      },
      {
        title: "Les mots pour enchaîner",
        body: "Les **connecteurs de temps** guident le lecteur :\n\n- Début : *Il était une fois, Un jour, Ce matin-là*\n- Suite : *Ensuite, Puis, Après, Pendant ce temps*\n- Surprise : *Soudain, Tout à coup, Brusquement*\n- Fin : *Enfin, Finalement, Depuis ce jour*\n\nAjoute des **paroles** entre guillemets pour faire vivre les personnages :\n\n« Viens vite ! » cria Zoé.\n\nGarde le **même temps** tout au long du récit (souvent le passé ou le présent).",
      },
    ],
    facts: [
      { name: "Schéma du récit", note: "Situation initiale, élément déclencheur, péripéties, dénouement, situation finale." },
      { name: "Connecteurs de temps", note: "Un jour, ensuite, soudain, enfin…" },
      { name: "Dialogue", note: "Les paroles se mettent entre guillemets « »." },
    ],
    quiz: [
      { q: "Quelle étape pose le problème ?", options: ["L'élément déclencheur", "La situation initiale", "La situation finale", "Le titre"], answer: 0, why: "L'élément déclencheur lance l'histoire." },
      { q: "Quel connecteur marque une surprise ?", options: ["Enfin", "Soudain", "Ensuite", "Un jour"], answer: 1, why: "Soudain montre qu'un événement inattendu arrive." },
      { q: "Les paroles d'un personnage s'écrivent…", options: ["en majuscules", "entre parenthèses", "entre guillemets", "à la fin du texte"], answer: 2, why: "On utilise les guillemets « »." },
      { q: "« Depuis ce jour, Zoé n'a plus jamais eu peur. » C'est…", options: ["la situation initiale", "une péripétie", "l'élément déclencheur", "la situation finale"], answer: 3, why: "Elle montre comment l'histoire se termine." },
    ],
    written: {
      prompt: "Écris une histoire de 120 à 150 mots intitulée « La tortue perdue ». Suis les cinq étapes du récit et utilise au moins quatre connecteurs de temps et une phrase de dialogue.",
      outline: "Cinq étapes reconnaissables ; au moins quatre connecteurs ; un dialogue entre guillemets ; temps cohérent ; orthographe et ponctuation globalement correctes.",
    },
    cards: [
      ["Les 5 étapes du récit ?", "Situation initiale, élément déclencheur, péripéties, dénouement, situation finale."],
      ["Un connecteur de fin ?", "Enfin, finalement."],
      ["Les guillemets français ?", "« … »"],
    ],
  },
  {
    id: "homophones",
    grade: 6,
    title: "Les homophones : a/à, et/est, son/sont, on/ont",
    summary: "Ne plus confondre les mots qui se prononcent pareil, grâce à une astuce de remplacement pour chacun.",
    sections: [
      {
        title: "a/à et et/est",
        body: "**a / à**\n- **a** = verbe avoir. On peut dire **avait** : *Il **a** (avait) un vélo.*\n- **à** = préposition. On ne peut pas dire avait : *Il va **à** l'école.*\n\n**et / est**\n- **et** = mot de liaison. On peut dire **et puis** : *Du riz **et** des grains.*\n- **est** = verbe être. On peut dire **était** : *Le ciel **est** (était) bleu.*",
      },
      {
        title: "son/sont et on/ont",
        body: "**son / sont**\n- **son** = possessif. On peut dire **mon** : *Il range **son** (mon) cartable.*\n- **sont** = verbe être. On peut dire **étaient** : *Ils **sont** (étaient) prêts.*\n\n**on / ont**\n- **on** = pronom sujet. On peut dire **il** : ***On** (il) joue dehors.*\n- **ont** = verbe avoir. On peut dire **avaient** : *Ils **ont** (avaient) faim.*\n\n**Méthode :** remplace le mot par l'astuce. Si la phrase a toujours du sens, tu as trouvé !",
      },
    ],
    facts: [
      { name: "a / à", note: "a = avait (avoir) ; à = préposition." },
      { name: "et / est", note: "et = et puis ; est = était (être)." },
      { name: "on / ont", note: "on = il ; ont = avaient (avoir)." },
    ],
    quiz: [
      { q: "Elle ___ partie ___ la plage.", options: ["est / à", "et / a", "est / a", "et / à"], answer: 0, why: "Est = était ; à est une préposition." },
      { q: "Les enfants ___ contents.", options: ["son", "sont", "s'ont", "ont"], answer: 1, why: "On peut dire « étaient » : sont." },
      { q: "___ va au marché demain.", options: ["Ont", "Ond", "On", "Onts"], answer: 2, why: "On peut dire « il va » : on." },
      { q: "Mila ___ un chat ___ un chien.", options: ["à / est", "a / est", "à / et", "a / et"], answer: 3, why: "A = avait ; et = et puis." },
    ],
    written: {
      prompt: "Écris huit phrases : deux avec a/à, deux avec et/est, deux avec son/sont, deux avec on/ont. Après chaque phrase, écris l'astuce de remplacement que tu as utilisée.",
      outline: "Huit phrases correctes ; chaque homophone bien choisi ; l'astuce (avait, et puis, était, mon, étaient, il, avaient) notée.",
    },
    cards: [
      ["Astuce pour « sont » ?", "Remplacer par « étaient »."],
      ["Astuce pour « on » ?", "Remplacer par « il »."],
      ["Astuce pour « a » ?", "Remplacer par « avait »."],
    ],
  },
  {
    id: "psac-revision-french",
    grade: 6,
    title: "Révision PSAC",
    summary: "Réviser la grammaire, la conjugaison et l'écriture de l'année, avec une méthode pour l'examen.",
    sections: [
      {
        title: "Ce qu'il faut savoir",
        body: "**Grammaire :** nom, déterminant, adjectif (accord en genre et en nombre), types de phrases.\n\n**Conjugaison :** présent (1er groupe, être, avoir, aller, faire), futur simple.\n\n**Orthographe :** homophones a/à, et/est, son/sont, on/ont ; pluriel des noms (*-s*, *-x* : des bateaux, des jeux).\n\n**Écriture :** récit en cinq étapes, lettre ou message.\n\nFais une **fiche** par thème avec une règle et deux exemples.",
      },
      {
        title: "Le jour de l'examen",
        body: "- Lis chaque consigne **deux fois** et souligne le verbe d'action : *conjugue, souligne, complète, écris*.\n- Commence par ce que tu sais faire.\n- Pour l'écriture : **plan** (5 minutes), rédaction, **relecture** (5 minutes).\n- En relisant, vérifie : les majuscules, les points, les accords (*les grandes maisons*), les terminaisons des verbes.\n\nUne astuce de relecture : lis ton texte **phrase par phrase** en te demandant « Qui fait l'action ? » pour vérifier l'accord du verbe.",
      },
    ],
    facts: [
      { name: "Accord de l'adjectif", note: "Il s'accorde en genre et en nombre avec le nom : des fleurs rouges." },
      { name: "Pluriel en -x", note: "Les noms en -eau, -au, -eu prennent souvent un x : des bateaux, des jeux." },
      { name: "Relecture", note: "Vérifier majuscules, points, accords et terminaisons." },
    ],
    quiz: [
      { q: "Accorde : des chemises ___ (blanc)", options: ["blanches", "blanc", "blancs", "blanche"], answer: 0, why: "Chemises est féminin pluriel : blanches." },
      { q: "Le pluriel de « un gâteau » ?", options: ["des gâteaus", "des gâteaux", "des gâteau", "des gâteauxs"], answer: 1, why: "Les noms en -eau prennent un x." },
      { q: "Demain, je ___ (finir) mon livre.", options: ["finis", "finissais", "finirai", "finirais"], answer: 2, why: "Futur simple : finir + ai." },
      { q: "Quelle phrase est correcte ?", options: ["Ils on gagné.", "Il sont parti.", "Elle à faim.", "Ils ont gagné."], answer: 3, why: "Ont = avaient (verbe avoir)." },
    ],
    written: {
      prompt: "En 30 minutes : écris un message de 80 à 100 mots à ton cousin pour l'inviter à ton anniversaire. Donne la date, le lieu, l'heure et ce que vous ferez (au futur). Relis-toi avec la liste de vérification.",
      outline: "Formule d'appel et de fin ; date, lieu, heure ; activités au futur simple correctement conjugué ; accords et homophones justes ; ponctuation.",
    },
    cards: [
      ["Pluriel de « un jeu » ?", "Des jeux."],
      ["Que vérifier en relisant ?", "Majuscules, points, accords, terminaisons."],
      ["Combien de temps pour le plan ?", "Environ 5 minutes."],
    ],
  },
];
