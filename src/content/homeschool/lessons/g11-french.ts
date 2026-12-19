import type { HsLesson } from "../types";

// Grade 11 french: the full year, one lesson per unit of the year plan, in order.

export const g11French: HsLesson[] = [
  {
    id: "comprehension-texte",
    grade: 11,
    title: "Compréhension et résumé de texte",
    summary: "Answering comprehension questions and writing a résumé in French for the School Certificate.",
    sections: [
      {
        title: "Répondre aux questions",
        body: "- Lis le texte **deux fois** : une fois pour le sens général, une fois en détail.\n- Repère les **mots-clés** de la question.\n- Réponds avec **tes propres mots** et des **phrases complètes**, sauf si on te demande de **relever** (citer) un mot ou une expression : dans ce cas, mets-le **entre guillemets**.\n- Pour une question de **vocabulaire**, donne un synonyme qui pourrait remplacer le mot dans la phrase.\n\n**Les grandes familles de questions**\n\n| Type | Exemple de consigne | Ce qu'on attend |\n|---|---|---|\n| Repérage | *Relevez deux mots qui montrent la chaleur.* | des citations exactes, entre guillemets |\n| Compréhension | *Pourquoi le narrateur quitte-t-il le village ?* | une réponse rédigée, avec tes mots |\n| Inférence | *Que ressent la mère ? Justifiez.* | une déduction + une preuve tirée du texte |\n| Vocabulaire | *Donnez un synonyme de « vacarme ».* | un mot de même nature (ici un nom) |\n| Langue | *Mettez la phrase au passé composé.* | une transformation correcte |\n\n**L'inférence** consiste à comprendre ce que le texte **ne dit pas directement**. Si l'auteur écrit *« Elle serra la lettre contre elle et ferma les yeux »*, il ne dit pas qu'elle est émue, mais tu peux le **déduire** de ses gestes. Donne toujours l'indice qui te permet de l'affirmer.\n\n**Rédiger une réponse complète** : reprends les mots de la question. Question : *Où se passe la scène ?* Réponse : *La scène se passe sur le marché de Port-Louis, un samedi matin.* Évite de commencer par *Parce que…* sans verbe principal."
      },
      {
        title: "Le résumé",
        body: "Un résumé réduit le texte en gardant **les idées essentielles** et **l'ordre du texte**.\n\n1. Repère l'idée principale de chaque paragraphe.\n2. Supprime les exemples, les répétitions, les détails.\n3. Reformule avec **tes propres mots**, sans citer le texte.\n4. N'ajoute **aucune opinion personnelle**.\n5. Respecte le **nombre de mots** demandé (souvent ± 10 %).\n\nUtilise des connecteurs pour enchaîner les idées : *d'abord, ensuite, en effet, cependant, enfin*.\n\n**Techniques de réduction**\n- **Remplacer une énumération par un mot général** : *les mangues, les litchis et les ananas* → *les fruits tropicaux*.\n- **Nominaliser** : *parce que les prix ont beaucoup augmenté* → *à cause de la hausse des prix*.\n- **Supprimer les exemples et les chiffres de détail**, sauf s'ils sont l'idée même du paragraphe.\n- **Fusionner deux phrases** qui disent presque la même chose.\n\n**Le résumé garde le point de vue de l'auteur** : si l'auteur écrit *je*, on peut garder *je* (on se met à sa place) ; on n'écrit pas *L'auteur dit que…* à chaque phrase.\n\n**Compter les mots** : un mot est un ensemble de lettres entre deux espaces. *L'île* compte pour un mot, *c'est-à-dire* aussi. Indique le total à la fin si la consigne le demande."
      },
      {
        title: "Worked examples",
        body: "**Texte support (extrait original) :**\n\n*« Chaque matin, avant que le soleil ne chauffe les tôles, grand-père descendait jusqu'à la plage de Mahébourg. Il ne pêchait plus depuis longtemps, mais il aimait regarder les pirogues partir. Il connaissait chaque pêcheur par son prénom, devinait leur humeur à leur façon de ramer. Quand une barque rentrait vide, il secouait la tête sans un mot. Aujourd'hui, les jeunes du village préfèrent les hôtels de la côte, où le salaire est régulier. Grand-père ne les blâme pas ; il craint seulement que plus personne ne sache un jour lire la mer. »*\n\n**Question 1 : Relevez une expression qui montre que grand-père connaît bien les pêcheurs.** (1 point)\n✓ *« Il connaissait chaque pêcheur par son prénom »*.\nRemarque : on cite exactement, entre guillemets, sans phrase d'introduction inutile.\n\n**Question 2 : Pourquoi les jeunes ne deviennent-ils plus pêcheurs ? Répondez avec vos propres mots.** (2 points)\n✓ *Les jeunes choisissent de travailler dans le tourisme, car un emploi à l'hôtel leur assure un revenu stable, contrairement à la pêche.*\nRemarque : « salaire régulier » est reformulé (« revenu stable ») ; la réponse est une phrase complète.\n\n**Question 3 : Quel sentiment grand-père éprouve-t-il à la fin ? Justifiez.** (2 points)\n✓ *Il éprouve de l'inquiétude : il « craint seulement que plus personne ne sache un jour lire la mer ».*\nRemarque : un sentiment précis + une preuve citée.\n\n**Question 4 : Donnez un synonyme de « blâme ».** (1 point)\n✓ *reproche* (ou *critique*) : *Grand-père ne leur reproche rien* fonctionne dans le contexte.\n\n**Question 5 : Résumez le passage en 35 mots environ.**\n✓ *Chaque matin, un ancien pêcheur observe les barques de Mahébourg et connaît bien les pêcheurs. Il comprend que les jeunes préfèrent un salaire stable dans les hôtels, mais il redoute la disparition du savoir de la mer.* (37 mots)\nRemarque : ordre du texte respecté, pas d'opinion, propres mots."
      },
      {
        title: "Common mistakes",
        body: "1. **Recopier une phrase entière quand on demande de reformuler.** Le correcteur cherche *tes* mots ; une copie ne rapporte rien.\n2. **Oublier les guillemets** pour *relever*, ou modifier la citation. La citation doit être **exacte**.\n3. **Donner un synonyme de nature différente** : pour un verbe, un verbe ; pour un adjectif féminin pluriel, un adjectif féminin pluriel.\n4. **Ajouter son avis dans le résumé** (*Je trouve que c'est triste*). Le résumé est **objectif**.\n5. **Répondre sans justifier** quand la consigne dit *Justifiez*. Il faut toujours une preuve.\n6. **Changer l'ordre des idées** dans le résumé ou garder les exemples à la place des idées."
      },
      {
        title: "Conseils pour l'examen",
        body: "- Commence par lire **toutes les questions** : elles suivent souvent l'ordre du texte et t'aident à le comprendre.\n- **Le barème** indique la longueur : 1 point = un élément ; 3 points = trois éléments ou une réponse développée.\n- Pour le résumé, écris d'abord une **liste numérotée** des idées essentielles (une par paragraphe), puis rédige.\n- Garde **cinq minutes** pour relire tes réponses : accords, conjugaison, et vérifie que chaque phrase a un verbe.\n- Si tu ne trouves pas un mot exact, propose une **périphrase** claire plutôt que de laisser vide."
      }
    ],
    facts: [
      {
        name: "Relever",
        note: "Citer exactement le texte, entre guillemets."
      },
      {
        name: "Résumé",
        note: "Idées essentielles, ordre du texte, propres mots, sans opinion."
      },
      {
        name: "Nombre de mots",
        note: "Respecter la longueur demandée, souvent à 10 % près."
      },
      {
        name: "Inférence",
        note: "Déduire ce que le texte ne dit pas directement, à partir d'indices précis que l'on cite."
      },
      {
        name: "Justifier",
        note: "Donner une réponse et une preuve tirée du texte (citation entre guillemets)."
      },
      {
        name: "Réduire un texte",
        note: "Remplacer une énumération par un mot général, nominaliser, supprimer les exemples, fusionner les idées proches."
      }
    ],
    quiz: [
      {
        q: "« Relevez une expression » signifie :",
        options: [
          "Expliquer avec tes mots",
          "Citer exactement le texte",
          "Résumer",
          "Traduire"
        ],
        answer: 1,
        why: "Relever = citer entre guillemets."
      },
      {
        q: "Dans un résumé, on garde :",
        options: [
          "les exemples",
          "les idées essentielles",
          "son opinion",
          "les citations"
        ],
        answer: 1,
        why: "Seules les idées essentielles."
      },
      {
        q: "L'ordre des idées dans un résumé :",
        options: [
          "libre",
          "inverse",
          "celui du texte",
          "alphabétique"
        ],
        answer: 2,
        why: "On suit l'ordre du texte."
      },
      {
        q: "Peut-on donner son avis dans un résumé ?",
        options: [
          "Oui",
          "Non",
          "À la fin seulement",
          "Si on est d'accord"
        ],
        answer: 1,
        why: "Le résumé est objectif."
      },
      {
        q: "Quel mot général peut remplacer « les mangues, les litchis et les ananas » dans un résumé ?",
        options: [
          "les fruits",
          "les mangues",
          "les légumes",
          "les arbres"
        ],
        answer: 0,
        why: "Un terme générique remplace une énumération et réduit le texte."
      },
      {
        q: "« Elle serra la lettre contre elle et ferma les yeux. » Que peut-on en déduire ?",
        options: [
          "Elle ne sait pas lire",
          "Elle est émue",
          "Elle a sommeil",
          "Elle est en colère"
        ],
        answer: 1,
        why: "Les gestes montrent une émotion forte : c'est une inférence."
      },
      {
        q: "Quel synonyme convient pour « vacarme » ?",
        options: [
          "crier",
          "silencieux",
          "tapage",
          "bruyant"
        ],
        answer: 2,
        why: "Il faut un nom de même sens : « tapage »."
      },
      {
        q: "La consigne dit : « Justifiez votre réponse. » Que faut-il ajouter ?",
        options: [
          "Son opinion personnelle",
          "Un résumé complet",
          "Une question au lecteur",
          "Une preuve tirée du texte"
        ],
        answer: 3,
        why: "Justifier, c'est appuyer la réponse sur le texte."
      },
      {
        q: "Combien de mots compte « C'est l'île » ?",
        options: [
          "deux",
          "quatre",
          "trois",
          "un"
        ],
        answer: 0,
        why: "« C'est » et « l'île » comptent chacun pour un mot."
      },
      {
        q: "Quelle reformulation nominalise « parce que les prix ont augmenté » ?",
        options: [
          "parce que tout est cher",
          "à cause de la hausse des prix",
          "car les prix montent",
          "les prix ont augmenté"
        ],
        answer: 1,
        why: "La nominalisation transforme le verbe en nom : la hausse."
      }
    ],
    written: {
      prompt: "Résume en 60 mots environ la leçon « Le texte argumentatif » de Grade 9 (structure, opinion, connecteurs), comme si tu l'expliquais à un camarade. Puis donne un synonyme de « essentiel » et de « cependant ».",
      outline: "Résumé ~60 mots : introduction avec position, arguments avec exemples, conclusion; expressions d'opinion; connecteurs (ajout, opposition, conclusion); propres mots. Synonymes : essentiel = principal/fondamental; cependant = pourtant/néanmoins."
    },
    cards: [
      [
        "Quatre règles du résumé",
        "Idées essentielles, ordre du texte, propres mots, pas d'opinion."
      ],
      [
        "Synonyme de cependant",
        "pourtant, néanmoins, toutefois"
      ],
      [
        "Comment répondre à une question ouverte ?",
        "Phrases complètes, avec tes propres mots."
      ],
      [
        "Inférence",
        "Déduire ce qui n'est pas dit, avec un indice du texte."
      ],
      [
        "Technique : énumération dans un résumé",
        "La remplacer par un mot général."
      ],
      [
        "Synonyme de « blâmer »",
        "reprocher, critiquer"
      ],
      [
        "Un sentiment + … ?",
        "Une preuve citée entre guillemets."
      ]
    ],
    practice: [
      {
        prompt: "Lis : « Le marché de Quatre-Bornes s'éveillait. Les marchands criaient leurs prix, les clientes comparaient les tomates, et l'odeur des gâteaux piments flottait dans l'air. » (a) Relevez deux éléments qui font appel à deux sens différents. (b) Donnez un synonyme de « s'éveillait ». (c) Résumez la phrase en dix mots environ.",
        outline: "(a) Ouïe : « Les marchands criaient leurs prix » ; odorat : « l'odeur des gâteaux piments » (accepter la vue : « comparaient les tomates ») [2, guillemets exigés]. (b) s'animait, commençait à s'agiter, se réveillait [1]. (c) Ex. : « Le matin, le marché de Quatre-Bornes s'anime, bruyant et parfumé. » (environ 10 mots, propres mots) [2]. Total 5."
      },
      {
        prompt: "Lis : « Longtemps, Leena avait cru que réussir signifiait partir. Ses cousins étudiaient à Londres ou à Melbourne, et leurs photos souriantes semblaient promettre une vie meilleure. Pourtant, en aidant sa mère à l'école maternelle du quartier, elle découvrit un plaisir qu'elle n'attendait pas : celui de voir un enfant apprendre à lire. Elle comprit alors que l'on peut aussi construire son avenir chez soi. » (a) Qu'est-ce que Leena croyait au début ? Répondez avec vos propres mots. (b) Relevez le connecteur qui marque le changement et précisez sa valeur. (c) Quel sentiment Leena éprouve-t-elle à l'école maternelle ? Justifiez. (d) Expliquez la dernière phrase. (e) Résumez le texte en 30 mots environ.",
        outline: "(a) Elle pensait que, pour avoir une belle vie, il fallait quitter Maurice et aller étudier à l'étranger [2]. (b) « Pourtant » [1] : opposition [1]. (c) Du plaisir / de la joie, une satisfaction inattendue [1] : « un plaisir qu'elle n'attendait pas » [1]. (d) On peut réussir sa vie en restant dans son pays, en y travaillant et en y étant utile [2]. (e) Idées : croyait qu'il fallait partir ; exemple des cousins ; découverte du plaisir d'enseigner ; on peut réussir chez soi ; environ 30 mots, propres mots, sans avis [3]. Total 11."
      }
    ]
  },
  {
    id: "dissertation-g11",
    grade: 11,
    title: "La composition argumentative",
    summary: "Construire une composition argumentative claire : comprendre le sujet, choisir un plan et rédiger des paragraphes solides.",
    sections: [
      {
        title: "Analyser le sujet",
        body: "Avant d'écrire, il faut **comprendre exactement ce que demande le sujet**.\n\n*« Les réseaux sociaux rapprochent-ils vraiment les gens ? »*\n\n1. **Souligne les mots-clés** : *réseaux sociaux*, *rapprochent*, *vraiment*.\n2. **Reformule la question** avec tes mots : *Est-ce que les réseaux sociaux créent de vrais liens entre les personnes ?*\n3. **Repère le type de sujet** :\n   - une **question fermée** (oui / non ?) appelle souvent un plan **dialectique** : pour, contre, puis ton avis nuancé ;\n   - un sujet **« Quels sont les avantages… ? »** appelle un plan **thématique** : plusieurs aspects d'une même idée.\n\n**Cherche des idées** pendant cinq minutes au brouillon : arguments, exemples tirés de la vie à Maurice, de l'actualité, de tes lectures.\n\nLe mot *vraiment* est important : il invite à **nuancer**, pas seulement à dire oui ou non."
      },
      {
        title: "Le plan et l'introduction",
        body: "**Plan dialectique :**\n\n| Partie | Contenu |\n|---|---|\n| Introduction | amorce, sujet reformulé, annonce du plan |\n| Thèse | arguments **pour** (deux paragraphes) |\n| Antithèse | arguments **contre** (deux paragraphes) |\n| Synthèse / conclusion | bilan nuancé et ton avis, ouverture |\n\n**L'introduction** a trois temps :\n- **l'amorce** : une phrase générale qui situe le thème (*Aujourd'hui, presque tous les jeunes Mauriciens possèdent un téléphone connecté.*) ;\n- **la problématique** : la question reformulée ;\n- **l'annonce du plan** : *Nous verrons d'abord… puis… avant de…*\n\n**La conclusion** répond clairement à la question, sans nouvel argument, et peut finir par une **ouverture** : une question plus large liée au sujet.\n\nÉvite *Je vais parler de…* : préfère une formulation plus élégante."
      },
      {
        title: "Le paragraphe argumentatif",
        body: "Chaque paragraphe développe **un seul argument** selon le schéma **AEE** :\n\n- **A**rgument : l'idée, énoncée clairement en début de paragraphe.\n- **E**xplication : pourquoi cette idée est vraie.\n- **E**xemple : un fait précis qui l'illustre.\n\n*Exemple :*\n*Tout d'abord, les réseaux sociaux permettent de garder le contact avec les proches éloignés. En effet, de nombreuses familles mauriciennes ont un parent qui travaille à l'étranger. Grâce aux appels vidéo, une grand-mère de Flacq peut voir grandir ses petits-enfants installés en Australie.*\n\n**Les connecteurs logiques** guident le lecteur :\n- ajout : *de plus, en outre, par ailleurs*\n- opposition : *cependant, pourtant, en revanche*\n- cause : *car, en effet, puisque*\n- conséquence : *donc, ainsi, par conséquent*\n- conclusion : *en définitive, finalement*\n\nVa à la ligne pour chaque nouveau paragraphe."
      },
      {
        title: "Worked examples",
        body: "**Sujet : « Faut-il interdire les téléphones portables au collège ? »**\n\n**1. Analyse rapide (au brouillon)**\n- Mots-clés : *interdire* (mesure forte), *téléphones portables*, *au collège* (pendant les cours ? dans l'enceinte ?).\n- Type : question fermée → **plan dialectique**.\n\n**2. Introduction modèle** (annotée)\n*Aujourd'hui, la plupart des adolescents mauriciens possèdent un téléphone portable, et beaucoup l'emportent chaque jour à l'école.* ← **amorce** : situe le thème.\n*Faut-il pour autant interdire cet objet dans l'enceinte des établissements scolaires ?* ← **problématique** : la question reformulée.\n*Nous verrons d'abord les raisons qui justifient une interdiction, puis les arguments en faveur d'un usage encadré, avant de proposer une position nuancée.* ← **annonce du plan**.\n\n**3. Paragraphe modèle « pour »** (schéma AEE)\n*Tout d'abord, le téléphone nuit à la concentration des élèves.* ← **Argument**\n*En effet, chaque notification détourne l'attention, et il faut plusieurs minutes pour retrouver le fil d'une explication.* ← **Explication**\n*Ainsi, un professeur de mathématiques qui a interdit les téléphones dans sa classe constate souvent que ses élèves participent davantage.* ← **Exemple**\n*Par conséquent, limiter les portables favoriserait la réussite scolaire.* ← **phrase de bilan** (facultative mais appréciée).\n\n**4. Paragraphe modèle « contre »**\n*Cependant, le téléphone peut aussi être un outil d'apprentissage. Grâce à lui, les élèves consultent un dictionnaire en ligne, photographient un schéma du tableau ou révisent avec des applications. Lors d'une sortie au Jardin de Pamplemousses, par exemple, une classe peut identifier les plantes et noter leurs observations. Il serait donc dommage de s'en priver complètement.*\n\n**5. Conclusion modèle**\n*En définitive, une interdiction totale paraît excessive, mais un usage libre nuit au travail. La meilleure solution serait sans doute d'autoriser le téléphone seulement lorsque l'enseignant le demande. Reste à savoir si l'école doit aussi apprendre aux jeunes à maîtriser eux-mêmes leur temps d'écran.* ← bilan, réponse nuancée, **ouverture**."
      },
      {
        title: "Common mistakes",
        body: "1. **Ne pas répondre à la question posée** : raconter ses souvenirs de collège au lieu d'argumenter, c'est le **hors-sujet**.\n2. **Mettre plusieurs arguments dans un même paragraphe** : un paragraphe = **une** idée développée.\n3. **Donner des exemples vagues** (*beaucoup de gens disent que…*). Préfère un fait précis, un lieu, une expérience.\n4. **Annoncer le plan de façon maladroite** (*Je vais parler de… et après je vais parler de…*).\n5. **Ajouter un nouvel argument dans la conclusion** ou finir sans prendre position.\n6. **Abuser de « je »** dans le développement. Garde ton avis pour la synthèse ; ailleurs, préfère *on*, *nous*, ou des tournures impersonnelles (*il est évident que…*)."
      },
      {
        title: "Conseils pour l'examen",
        body: "- **Longueur** : pour environ 350 mots, compte une introduction de 50 mots, quatre paragraphes de 60 à 70 mots, une conclusion de 40 à 50 mots.\n- **Équilibre** : thèse et antithèse doivent avoir à peu près la même longueur.\n- **Les exemples mauriciens** (tourisme, environnement, lagons, transports, vie scolaire) rendent le texte concret ; mais n'invente pas de chiffres.\n- **Vocabulaire soutenu** : *favoriser, nuire à, entraîner, contribuer à, il convient de, force est de constater que*.\n- **Relis** spécialement les connecteurs : un *cependant* doit introduire une vraie opposition.\n- Si le sujet commence par **« Pensez-vous que… »**, ton avis personnel est attendu clairement dans la conclusion."
      }
    ],
    facts: [
      {
        name: "Plan dialectique",
        note: "Thèse (pour), antithèse (contre), synthèse ou conclusion nuancée."
      },
      {
        name: "Introduction",
        note: "Amorce, problématique (question reformulée), annonce du plan."
      },
      {
        name: "Paragraphe AEE",
        note: "Argument, explication, exemple : un seul argument par paragraphe."
      },
      {
        name: "Conclusion",
        note: "Bilan, réponse claire à la question, sans nouvel argument, éventuellement une ouverture."
      },
      {
        name: "Plan thématique",
        note: "Pour un sujet « Quels sont les avantages… ? » : plusieurs aspects d'une même idée, sans partie contre."
      },
      {
        name: "Ouverture",
        note: "Dernière phrase de la conclusion : une question plus large liée au sujet."
      },
      {
        name: "Longueur conseillée",
        note: "Environ 350 mots : introduction 50, quatre paragraphes de 60 à 70, conclusion 40 à 50."
      }
    ],
    quiz: [
      {
        q: "Quel plan convient à « Faut-il interdire les téléphones au collège ? » ?",
        options: [
          "Un plan chronologique",
          "Un plan descriptif",
          "Un plan dialectique",
          "Aucun plan"
        ],
        answer: 2,
        why: "Une question fermée appelle un débat : pour, contre, puis un avis nuancé."
      },
      {
        q: "Que contient une introduction ?",
        options: [
          "Amorce, problématique, annonce du plan",
          "Tous les arguments",
          "La conclusion",
          "Une liste d'exemples"
        ],
        answer: 0,
        why: "Ce sont les trois temps de l'introduction."
      },
      {
        q: "Quel connecteur exprime l'opposition ?",
        options: [
          "de plus",
          "donc",
          "car",
          "cependant"
        ],
        answer: 3,
        why: "« Cependant » introduit une idée contraire."
      },
      {
        q: "Que ne doit-on pas mettre dans la conclusion ?",
        options: [
          "Une réponse à la question",
          "Un nouvel argument",
          "Un bilan",
          "Une ouverture"
        ],
        answer: 1,
        why: "Les arguments sont développés dans le corps du devoir."
      },
      {
        q: "Quel plan convient au sujet « Quels sont les bienfaits du sport pour les jeunes ? » ?",
        options: [
          "Un plan chronologique",
          "Aucun plan",
          "Un plan thématique",
          "Un plan dialectique"
        ],
        answer: 2,
        why: "On ne demande pas de discuter pour et contre, mais d'exposer plusieurs aspects."
      },
      {
        q: "Dans le schéma AEE, que vient après l'argument ?",
        options: [
          "L'exemple",
          "La conclusion",
          "L'ouverture",
          "L'explication"
        ],
        answer: 3,
        why: "Argument, puis explication, puis exemple."
      },
      {
        q: "Quelle phrase est une bonne amorce ?",
        options: [
          "Aujourd'hui, la plupart des adolescents possèdent un téléphone portable.",
          "Je vais parler des téléphones.",
          "Dans ce texte, il y a deux parties.",
          "Mon sujet est très intéressant."
        ],
        answer: 0,
        why: "L'amorce situe le thème de façon générale et élégante."
      },
      {
        q: "Quel connecteur introduit un exemple ?",
        options: [
          "en revanche",
          "par exemple",
          "cependant",
          "donc"
        ],
        answer: 1,
        why: "« Par exemple » annonce une illustration."
      },
      {
        q: "Quelle erreur rend une composition hors sujet ?",
        options: [
          "Employer des connecteurs",
          "Donner un exemple mauricien",
          "Ne pas répondre à la question posée",
          "Faire des paragraphes"
        ],
        answer: 2,
        why: "Un texte qui ne traite pas la consigne perd l'essentiel des points."
      },
      {
        q: "Quelle expression appartient au registre soutenu ?",
        options: [
          "en gros",
          "du coup",
          "c'est trop bien",
          "force est de constater que"
        ],
        answer: 3,
        why: "C'est une tournure soignée, adaptée à la composition."
      }
    ],
    written: {
      prompt: "Sujet : « Le tourisme est-il une chance pour Maurice ? » Rédige l'introduction complète et deux paragraphes argumentatifs (un pour, un contre), soit environ 200 mots.",
      outline: "Introduction avec amorce, problématique reformulée et annonce du plan. Paragraphe « pour » (emplois, devises, valorisation du patrimoine) et paragraphe « contre » (pression sur les plages et les lagons, consommation d'eau, hausse des prix), chacun selon le schéma argument–explication–exemple. Connecteurs variés, registre soutenu, accords corrects."
    },
    cards: [
      [
        "Trois temps de l'introduction",
        "Amorce, problématique, annonce du plan."
      ],
      [
        "Schéma du paragraphe",
        "Argument, explication, exemple."
      ],
      [
        "Deux connecteurs de conséquence",
        "Donc, par conséquent (ainsi)."
      ],
      [
        "Plan dialectique : trois parties",
        "Thèse, antithèse, synthèse."
      ],
      [
        "Plan thématique : quand ?",
        "Pour un sujet qui demande d'exposer des aspects (avantages, causes…)."
      ],
      [
        "Ouverture",
        "Question plus large qui termine la conclusion."
      ],
      [
        "Quatre verbes soutenus",
        "Favoriser, nuire à, entraîner, contribuer à."
      ]
    ],
    practice: [
      {
        prompt: "Sujet : « Faut-il obliger les élèves à porter l'uniforme ? » Rédige seulement l'introduction (amorce, problématique, annonce du plan), en 50 à 60 mots.",
        outline: "Amorce générale et pertinente (uniforme répandu à Maurice) [1] ; problématique reformulée sous forme de question [1] ; annonce d'un plan dialectique (avantages, inconvénients, avis) sans « je vais parler » [1] ; langue correcte et longueur respectée [1]. Total 4."
      },
      {
        prompt: "Sujet : « Les jeunes Mauriciens devraient-ils apprendre un métier manuel en plus de leurs études ? » Rédige une composition complète d'environ 350 mots avec un plan dialectique.",
        outline: "Introduction complète (amorce, problématique, annonce) [3] ; thèse : deux paragraphes AEE (ex. autonomie, emploi, valorisation des métiers, pénurie d'artisans) [4] ; antithèse : deux paragraphes AEE (charge de travail, choix personnel, priorité aux études) [4] ; conclusion nuancée avec avis et ouverture [2] ; connecteurs variés et registre soutenu [2] ; langue (accords, conjugaison) [3] ; longueur [1]. Total 19."
      }
    ]
  },
  {
    id: "expression-g11",
    grade: 11,
    title: "Améliorer l'expression écrite",
    summary: "Écrire avec plus de précision et de variété : verbes précis, répétitions évitées, phrases variées et tournures correctes.",
    sections: [
      {
        title: "Des mots plus précis",
        body: "Les verbes **faire, dire, avoir, mettre, il y a** sont utiles mais vagues. Les remplacer rend le texte plus riche.\n\n| Au lieu de | Préfère |\n|---|---|\n| *faire un gâteau* | **préparer** un gâteau |\n| *faire une maison* | **construire** une maison |\n| *dire son avis* | **exprimer** son avis |\n| *avoir un prix* | **obtenir, remporter** un prix |\n| *mettre une photo sur Internet* | **publier** une photo |\n| *Il y a beaucoup de touristes à Grand-Baie.* | *Les touristes **affluent** à Grand-Baie.* |\n\n**Les adjectifs aussi** : au lieu de *très beau*, essaie *magnifique, splendide, ravissant* ; au lieu de *très grand*, *immense, gigantesque, vaste*.\n\nAttention : un mot rare mal employé fait perdre plus de points qu'un mot simple bien choisi. Vérifie toujours le **sens exact**."
      },
      {
        title: "Éviter les répétitions et varier les phrases",
        body: "**Pour éviter de répéter un nom**, utilise :\n- un **pronom** : *Leena a acheté un livre. **Elle l'**a lu en une nuit.*\n- un **synonyme** ou une **périphrase** : *Maurice* → *l'île*, *l'île Maurice*, *ce petit pays de l'océan Indien*.\n\n**Varie la longueur et la construction des phrases** :\n- commence par un complément : ***Au lever du soleil**, les pêcheurs partent en mer.*\n- utilise un participe : ***Épuisé**, Jean s'assit sur le sable.*\n- relie deux idées par un pronom relatif : *Voici le roman **dont** tu m'as parlé.*\n- glisse une phrase courte après plusieurs longues pour créer un effet : *Puis, plus rien.*\n\n**Attention aux tournures fautives fréquentes :**\n- ✗ *Je me rappelle **de** cette journée.* ✓ *Je me rappelle cette journée* (ou *je me souviens **de** cette journée*).\n- ✗ *Malgré **qu'il** pleuve* ✓ ***Bien qu'il** pleuve*\n- ✗ *Il a **commencé à travailler depuis** deux ans.* ✓ *Il travaille **depuis** deux ans.*\n- Évite les **anglicismes** (*réaliser* au sens de *se rendre compte*) et les mots créoles dans un texte en français standard."
      },
      {
        title: "Le registre et la ponctuation",
        body: "**Les trois registres de langue**\n\n| Registre | Exemple | Où l'employer |\n|---|---|---|\n| **familier** | *J'ai pas capté, c'est trop nul.* | jamais à l'écrit d'examen (sauf dans un dialogue pour caractériser un personnage) |\n| **courant** | *Je n'ai pas compris, c'est décevant.* | lettres, récits, réponses de compréhension |\n| **soutenu** | *Je n'en ai pas saisi le sens ; c'est fort regrettable.* | composition argumentative, lettre officielle |\n\n**Marques du registre familier à éviter** : la négation sans *ne* (*j'ai pas*), *ça* à la place de *cela*, *on* pour *nous* dans un texte soutenu, les mots *truc, super, trop* (au sens de *très*), les abréviations.\n\n**La ponctuation au service du sens**\n- Le **point-virgule** sépare deux idées liées : *Le vent tomba ; la mer redevint calme.*\n- Les **deux-points** annoncent une explication ou une énumération : *Il n'avait qu'un souhait : revoir son île.*\n- La **virgule** se place après un complément en début de phrase (*Le soir, …*) et entre les éléments d'une énumération ; **jamais entre le sujet et le verbe**.\n- Les **points de suspension** marquent une hésitation ; à utiliser rarement.\n\n**Les phrases trop longues** : si une phrase dépasse trois lignes, coupe-la. Une idée par phrase, puis des connecteurs pour les relier.\n\n**Les figures de style simples** donnent du relief :\n- **comparaison** : *La lagune brillait comme un miroir.*\n- **métaphore** : *La ville est une fourmilière.*\n- **personnification** : *Le volcan endormi veille sur Curepipe.*\n- **gradation** : *Il marcha, courut, vola vers elle.*"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : enrichir un paragraphe**\n\n*Texte de départ :* « Il y a un arbre dans la cour de l'école. Il est très grand. Il y a des oiseaux dedans. Ils font du bruit le matin. »\n\n*Version améliorée :* « **Au milieu de** la cour de l'école **se dresse** un banian **immense**. **Dès l'aube**, des dizaines d'oiseaux **s'y rassemblent** et **remplissent** l'air de leurs **pépiements**. »\n\n*Ce qui a changé :*\n- les deux *il y a* sont remplacés par des verbes précis (**se dresse**, **s'y rassemblent**) ;\n- *très grand* devient **immense** ; *un arbre* devient **un banian** (nom précis) ;\n- *font du bruit* devient **remplissent l'air de leurs pépiements** ;\n- un complément en tête (**Dès l'aube**) varie la construction ;\n- quatre phrases courtes deviennent deux phrases bien liées.\n\n**Exemple 2 : passer du familier au soutenu**\n\n*Familier :* « Franchement, les gens jettent leurs trucs partout sur la plage, c'est trop dégoûtant. »\n*Soutenu :* « **Force est de constater que** de nombreux visiteurs **abandonnent leurs déchets** sur les plages, ce qui est **profondément regrettable**. »\n\n**Exemple 3 : corriger les tournures fautives**\n- ✗ *Je vous écris par rapport à l'annonce.* ✓ *Je vous écris **au sujet de** l'annonce.*\n- ✗ *Il faut que tu fais attention.* ✓ *Il faut que tu **fasses** attention.* (subjonctif)\n- ✗ *Les élèves, ont terminé leur travail.* ✓ *Les élèves ont terminé leur travail.* (pas de virgule entre sujet et verbe)"
      },
      {
        title: "Common mistakes",
        body: "1. **Employer un mot « savant » au mauvais sens** : *un événement **conséquent*** (au sens d'important) est critiqué ; préfère *important*, *considérable*.\n2. **Les pléonasmes** : *monter en haut, descendre en bas, prévoir à l'avance, au jour d'aujourd'hui*. Supprime le mot inutile.\n3. **Les anglicismes** : *réaliser* (se rendre compte), *supporter une équipe* (soutenir), *définitivement* (certainement).\n4. **Mélanger les registres** dans un même texte : une phrase familière dans une lettre officielle choque le lecteur.\n5. **La virgule entre le sujet et le verbe.**\n6. **Répéter le même connecteur** (*et puis… et puis…*) : varie (*ensuite, par la suite, alors, enfin*)."
      },
      {
        title: "Conseils pour l'examen",
        body: "- Garde une **liste personnelle** de 20 verbes précis et 20 adjectifs forts, et réutilise-les dans chaque entraînement.\n- À la relecture, **chasse les *il y a* et les *très*** : remplace-les quand tu peux.\n- Une **figure de style** bien placée dans l'introduction d'un récit ou d'une description impressionne plus que dix mots rares.\n- **Lis à voix basse** une phrase qui te semble lourde : si tu manques de souffle, coupe-la.\n- Mieux vaut un texte **simple et correct** qu'un texte compliqué et fautif."
      }
    ],
    facts: [
      {
        name: "Verbes précis",
        note: "Remplacer faire, dire, avoir, mettre, il y a par un verbe plus exact : préparer, exprimer, obtenir, publier."
      },
      {
        name: "Reprises",
        note: "Éviter les répétitions par un pronom, un synonyme ou une périphrase."
      },
      {
        name: "Se rappeler / se souvenir",
        note: "On se rappelle quelque chose ; on se souvient de quelque chose."
      },
      {
        name: "Bien que",
        note: "Bien que + subjonctif ; « malgré que » est à éviter."
      },
      {
        name: "Registres de langue",
        note: "Familier (à éviter à l'écrit), courant (lettres, récits), soutenu (composition, lettre officielle)."
      },
      {
        name: "Pléonasme",
        note: "Répétition inutile d'une idée : monter en haut, prévoir à l'avance."
      },
      {
        name: "Virgule",
        note: "Jamais entre le sujet et son verbe ; après un complément placé en tête de phrase."
      }
    ],
    quiz: [
      {
        q: "Quel verbe remplace le mieux « faire » dans « faire un pont » ?",
        options: [
          "dire",
          "construire",
          "avoir",
          "mettre"
        ],
        answer: 1,
        why: "On construit un pont."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Je me rappelle de mon enfance.",
          "Je me souviens mon enfance.",
          "Je me rappelle à mon enfance.",
          "Je me souviens de mon enfance."
        ],
        answer: 3,
        why: "Se souvenir de quelque chose ; se rappeler quelque chose."
      },
      {
        q: "Quelle périphrase peut remplacer « Maurice » ?",
        options: [
          "l'île de l'océan Indien",
          "le continent africain",
          "la grande ville",
          "le pays européen"
        ],
        answer: 0,
        why: "Maurice est une île de l'océan Indien."
      },
      {
        q: "Quelle phrase commence par un participe ?",
        options: [
          "Les élèves, ce matin, chantaient.",
          "Ce matin, les élèves chantaient.",
          "Fatigués, les élèves rentrèrent chez eux.",
          "Les élèves rentrèrent chez eux."
        ],
        answer: 2,
        why: "« Fatigués » est un participe passé placé en tête de phrase."
      },
      {
        q: "Quelle phrase appartient au registre soutenu ?",
        options: [
          "Je n'en ai pas saisi le sens.",
          "J'ai pas capté.",
          "C'est trop nul.",
          "Ça m'a saoulé."
        ],
        answer: 0,
        why: "Vocabulaire choisi et négation complète."
      },
      {
        q: "Quelle expression est un pléonasme ?",
        options: [
          "prévoir un voyage",
          "monter en haut",
          "monter l'escalier",
          "descendre lentement"
        ],
        answer: 1,
        why: "« Monter » contient déjà l'idée « en haut »."
      },
      {
        q: "Quelle figure de style trouve-t-on dans « La lagune brillait comme un miroir » ?",
        options: [
          "une gradation",
          "une personnification",
          "une comparaison",
          "une métaphore"
        ],
        answer: 2,
        why: "L'outil « comme » signale la comparaison."
      },
      {
        q: "Quelle phrase est correctement ponctuée ?",
        options: [
          "Les pêcheurs, rentrent au port le soir.",
          "Le soir les pêcheurs, rentrent au port.",
          "Les pêcheurs rentrent, au port le soir.",
          "Le soir, les pêcheurs rentrent au port."
        ],
        answer: 3,
        why: "Virgule après le complément en tête, jamais entre sujet et verbe."
      },
      {
        q: "Par quoi remplacer « Je vous écris par rapport à l'annonce » ?",
        options: [
          "Je vous écris au sujet de l'annonce.",
          "Je vous écris vers l'annonce.",
          "Je vous écris pour rapport l'annonce.",
          "Je vous écris de l'annonce."
        ],
        answer: 0,
        why: "« Au sujet de » est la tournure correcte."
      },
      {
        q: "Quel mot remplace le mieux « il y a » dans « Il y a un temple sur la colline » ?",
        options: [
          "dit",
          "se dresse",
          "fait",
          "met"
        ],
        answer: 1,
        why: "« Sur la colline se dresse un temple » est plus précis."
      }
    ],
    written: {
      prompt: "Réécris ce paragraphe en améliorant l'expression (au moins six changements) : « Il y a beaucoup de gens au marché de Port-Louis. Les gens font leurs courses. Il y a des marchands qui disent les prix très fort. Il y a des fruits très beaux. Je fais une photo des fruits. C'était très bien. »",
      outline: "Remplacement des « il y a » (les clients se pressent, les étals débordent), des verbes vagues (crient/annoncent les prix, je prends une photo / je photographie), des adjectifs (magnifiques, colorés), suppression des répétitions de « gens » (clients, foule, ils), phrases variées (complément en tête, relative), conclusion plus précise (c'était un spectacle animé). Temps cohérents et orthographe correcte."
    },
    cards: [
      [
        "Plus précis que « dire son opinion »",
        "Exprimer son opinion."
      ],
      [
        "Trois façons d'éviter une répétition",
        "Pronom, synonyme, périphrase."
      ],
      [
        "Correction : « malgré qu'il pleuve »",
        "Bien qu'il pleuve."
      ],
      [
        "Trois registres",
        "Familier, courant, soutenu."
      ],
      [
        "Pléonasme : exemple",
        "Monter en haut (dire : monter)."
      ],
      [
        "Comparaison ou métaphore ?",
        "Comparaison avec un outil (comme) ; métaphore sans outil."
      ],
      [
        "« Réaliser » au sens de comprendre",
        "Anglicisme : dire « se rendre compte »."
      ]
    ],
    practice: [
      {
        prompt: "Corrige et améliore ces trois phrases : (a) « Il y a un bateau qui est très beau dans le port. » (b) « J'ai pas fini mes devoirs. » (c) « Les touristes, visitent le musée. »",
        outline: "(a) Un bateau magnifique / splendide est amarré dans le port (suppression de « il y a… qui » et de « très beau ») [2]. (b) Je n'ai pas fini mes devoirs (négation complète) [1]. (c) Les touristes visitent le musée (pas de virgule entre sujet et verbe) [1]. Total 4."
      },
      {
        prompt: "Réécris ce paragraphe dans un registre soutenu, en l'enrichissant (environ 100 mots) : « Les jeunes sont trop sur leur téléphone. Ils font plus de sport. Ils dorment pas assez. Les parents disent rien. C'est pas bien. Il y a des solutions mais personne fait rien. » Puis explique trois de tes changements.",
        outline: "Registre soutenu sans familiarités (négations complètes, pas de « trop » au sens de « très ») [3] ; vocabulaire précis (dépendance aux écrans, sédentarité, sommeil, autorité parentale) [3] ; phrases variées et liées par des connecteurs [2] ; sens conservé et correction de la langue [2] ; trois changements expliqués clairement [3]. Total 13."
      }
    ]
  },
  {
    id: "grammaire-g11",
    grade: 11,
    title: "Grammaire pour l'examen",
    summary: "Réviser les points de grammaire qui coûtent le plus de points : homophones, accords, futur et conditionnel, phrases hypothétiques et pronoms relatifs.",
    sections: [
      {
        title: "Les homophones grammaticaux",
        body: "Pour choisir, **remplace** le mot par un autre :\n\n| Homophones | Test |\n|---|---|\n| **a** / à | *a* = avait : *Il **a** (avait) faim. Il va **à** Curepipe.* |\n| **et** / est | *est* = était : *Le ciel **est** (était) bleu **et** calme.* |\n| **ou** / où | *ou* = ou bien ; *où* = lieu ou temps : *Tu viens **ou** pas ? La ville **où** je vis.* |\n| **son** / sont | *sont* = étaient : *Ils **sont** partis avec **son** frère.* |\n| **ces** / ses | *ses* = les siens : *Zoé range **ses** livres. **Ces** livres-là sont à moi.* |\n| **leur** / leurs | *leur* devant un verbe ne prend jamais de -s : *Je **leur** donne **leurs** cahiers.* |\n| **quel(le)** / qu'elle | *qu'elle* = qu'il : ***Quelle** belle plage ! Je pense **qu'elle** viendra.* |\n| **-é** / -er | remplace par *vendre / vendu* : *Il va **mangé**r* → *il va vendre* → **manger** |"
      },
      {
        title: "Futur, conditionnel et hypothèses",
        body: "**Futur** (avec je) : **-rai** — *je partirai*.\n**Conditionnel** (avec je) : **-rais** — *je partirais*.\n\nTest : remplace *je* par *nous*. *Nous partirons* (futur) ou *nous partirions* (conditionnel) ?\n\n**La phrase hypothétique avec « si » :**\n\n| Si + … | Verbe principal | Sens |\n|---|---|---|\n| présent | futur | possible : *Si tu révises, tu **réussiras**.* |\n| imparfait | conditionnel présent | peu probable : *Si j'**avais** le temps, je **voyagerais**.* |\n| plus-que-parfait | conditionnel passé | irréel du passé : *Si tu **avais révisé**, tu **aurais réussi**.* |\n\n**Jamais de conditionnel ni de futur juste après « si »** : ✗ *Si j'aurais…* ✓ *Si j'avais…*\n\n**Les pronoms relatifs :**\n- **qui** (sujet) : *l'élève **qui** parle*\n- **que** (COD) : *le livre **que** je lis*\n- **dont** (remplace « de » + nom) : *le film **dont** je parle* (parler **de**)\n- **où** (lieu ou temps) : *le jour **où** il est arrivé*"
      },
      {
        title: "Les accords à vérifier",
        body: "**Adjectif :** il s'accorde avec le nom : *des plages **blanches**, des lagons **turquoise*** (les couleurs venant de noms, comme *turquoise, orange, marron*, restent invariables).\n\n**Participe passé :**\n- avec **être** : accord avec le sujet : *Elles sont **arrivées**.*\n- avec **avoir** : accord avec le COD **placé avant** : *Les mangues que nous avons **achetées**.* Mais : *Nous avons **acheté** des mangues.*\n\n**Verbe et sujet :** cherche le vrai sujet, même éloigné : *Les enfants du quartier **jouent**.* *C'est moi qui **suis** en retard.*\n\n**Tout :** *tout le jour, toute la nuit, tous les élèves, toutes les filles.*\n\n**Méthode de relecture :** relis une fois pour **les verbes** (sujet, temps), une fois pour **les accords** (noms, adjectifs, participes), une fois pour **les homophones**.\n\nCes trois passages prennent cinq minutes et peuvent faire gagner plusieurs points."
      },
      {
        title: "Le subjonctif et la concordance des temps",
        body: "**Formation du subjonctif présent** : radical de la 3e personne du pluriel du présent + *-e, -es, -e, -ions, -iez, -ent*.\n*Ils finissent* → *que je finisse* ; *ils prennent* → *que je prenne*.\n\n**Irréguliers à connaître** : *que je sois, que j'aie, que je fasse, que je puisse, que je sache, que j'aille, que je veuille*.\n\n**On emploie le subjonctif après :**\n- la **nécessité, la volonté** : *il faut que, je veux que, il est essentiel que* ;\n- les **sentiments** : *je suis content que, je crains que, je regrette que* ;\n- le **doute** : *je doute que, je ne pense pas que* ;\n- certaines **conjonctions** : *bien que, pour que, avant que, afin que, sans que, à condition que*.\n\n**Mais l'indicatif après** : *je pense que, je crois que, il est certain que, il est évident que, après que, parce que, pendant que*.\n*Je pense qu'il **viendra**.* / *Je ne pense pas qu'il **vienne**.*\n\n**La concordance des temps au discours indirect**\n\n| Discours direct | Discours indirect (verbe introducteur au passé) |\n|---|---|\n| présent : *« Je suis prêt. »* | imparfait : *Il dit qu'il **était** prêt.* |\n| passé composé : *« J'ai fini. »* | plus-que-parfait : *Il dit qu'il **avait fini**.* |\n| futur : *« Je viendrai. »* | conditionnel : *Il dit qu'il **viendrait**.* |\n\nN'oublie pas de changer aussi les **pronoms** et les **indications de temps** : *demain* → *le lendemain*, *hier* → *la veille*, *ici* → *là*.\n\n**Accord du verbe avec « on »** : 3e personne du singulier (*on **est***), mais l'adjectif peut s'accorder au sens : *On est **partis** ensemble* (accepté quand *on* = *nous*)."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : corriger et justifier** — *« Si tu viendrais demain, on irait à la plage. »*\n- ✗ *viendrais* → ✓ ***venais*** : après *si* d'hypothèse, jamais de conditionnel ; *si* + imparfait → conditionnel présent (*irait*, correct).\n\n**Exemple 2 : participe passé** — *« Les lettres que j'ai reçu sont arrivées hier. »*\n- *reçu* → ***reçues*** : le COD *que* (= les lettres, féminin pluriel) est placé **avant** l'auxiliaire *avoir*.\n- *arrivées* est correct : auxiliaire *être*, accord avec le sujet *les lettres*.\n\n**Exemple 3 : choisir le mode** — *« Bien qu'il (être) fatigué, il continue. »* / *« Je pense qu'il (avoir) raison. »*\n- ***soit*** : *bien que* + subjonctif.\n- ***a*** : *je pense que* + indicatif (certitude).\n\n**Exemple 4 : discours indirect** — *Zoé a dit : « Je partirai demain avec mon frère. »*\n- → *Zoé a dit **qu'elle partirait le lendemain avec son frère**.*\n- futur → conditionnel ; *je* → *elle* ; *mon* → *son* ; *demain* → *le lendemain*.\n\n**Exemple 5 : homophones** — *« Ces enfants on perdu leurs ballon ou ? »*\n- *on* → ***ont*** (= avaient) ; *leurs ballon* → ***leur ballon*** (un seul ballon commun) ou *leurs ballons* ; *ou* → ***où*** (lieu). Phrase correcte : *« Où ces enfants ont-ils perdu leur ballon ? »*"
      },
      {
        title: "Common mistakes",
        body: "1. **Le conditionnel après « si »** : ✗ *si j'aurais* → ✓ *si j'avais*.\n2. **L'indicatif après « bien que » ou « il faut que »** : ✗ *bien qu'il est* → ✓ *bien qu'il soit*.\n3. **Le subjonctif après « après que »** : la règle demande l'**indicatif** (*après qu'il est parti*).\n4. **Accorder le participe avec avoir sans COD placé avant** : ✗ *Elle a mangée* → ✓ *Elle a mangé*.\n5. **« Leur » pronom avec un -s** : ✗ *je leurs parle* → ✓ *je leur parle*.\n6. **Confondre « -ai » (futur) et « -ais » (conditionnel)** à la 1re personne : fais le test avec *nous*."
      },
      {
        title: "Conseils pour l'examen",
        body: "- Dans un exercice de correction, **nomme la règle** en quelques mots : *« COD placé avant »*, *« si + imparfait »*. La justification est souvent notée.\n- En composition, relis en **trois passages** (verbes, accords, homophones) : la grammaire compte dans la note de langue.\n- Apprends par cœur **six phrases modèles** (une par règle difficile) ; en cas de doute, compare ta phrase à la phrase modèle.\n- Pour le subjonctif, si tu hésites, remplace par un verbe du 3e groupe : *qu'il **fasse*** / *qu'il **fait*** : la différence s'entend."
      }
    ],
    facts: [
      {
        name: "Si + imparfait",
        note: "Si + imparfait entraîne le conditionnel présent : si j'avais…, je ferais…"
      },
      {
        name: "Futur ou conditionnel",
        note: "Je partirai (futur) / je partirais (conditionnel) : remplacer je par nous pour vérifier."
      },
      {
        name: "Dont",
        note: "Remplace un complément introduit par « de » : le film dont je parle."
      },
      {
        name: "Participe passé avec avoir",
        note: "Accord avec le COD seulement s'il est placé avant le verbe."
      },
      {
        name: "Leur",
        note: "Pronom devant un verbe : toujours invariable (je leur parle)."
      },
      {
        name: "Subjonctif",
        note: "Après il faut que, vouloir que, bien que, pour que, avant que, afin que ; indicatif après je pense que, il est certain que, après que."
      },
      {
        name: "Concordance au discours indirect",
        note: "Verbe introducteur au passé : présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel."
      },
      {
        name: "Indications de temps au discours indirect",
        note: "demain → le lendemain ; hier → la veille ; aujourd'hui → ce jour-là."
      }
    ],
    quiz: [
      {
        q: "Complète : « Si j'___ de l'argent, j'achèterais un vélo. »",
        options: [
          "aurais",
          "aurai",
          "aurions",
          "avais"
        ],
        answer: 3,
        why: "Si + imparfait, puis conditionnel."
      },
      {
        q: "Complète : « C'est le livre ___ Zoé m'a parlé. »",
        options: [
          "que",
          "dont",
          "qui",
          "où"
        ],
        answer: 1,
        why: "On parle de quelque chose : dont."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Les fleurs que nous avons cueilli sont belles.",
          "Nous avons cueillies des fleurs.",
          "Les fleurs que nous avons cueillies sont belles.",
          "Les fleurs que nous avons cueillis sont belles."
        ],
        answer: 2,
        why: "Le COD « que » (les fleurs, féminin pluriel) est placé avant : cueillies."
      },
      {
        q: "Complète : « Le professeur ___ a rendu leurs cahiers. »",
        options: [
          "leur",
          "leurs",
          "leurent",
          "l'eurs"
        ],
        answer: 0,
        why: "Devant un verbe, « leur » est un pronom invariable."
      },
      {
        q: "Complète : « Il faut que tu ___ tes devoirs. »",
        options: [
          "feras",
          "ferais",
          "fasses",
          "fais"
        ],
        answer: 2,
        why: "« Il faut que » est suivi du subjonctif."
      },
      {
        q: "Complète : « Je pense qu'il ___ demain. »",
        options: [
          "vienne",
          "viendrait",
          "vint",
          "viendra"
        ],
        answer: 3,
        why: "« Je pense que » exprime une certitude : indicatif."
      },
      {
        q: "Discours indirect : Il a dit : « J'ai fini. » →",
        options: [
          "Il a dit qu'il avait fini.",
          "Il a dit qu'il a fini.",
          "Il a dit qu'il finira.",
          "Il a dit qu'il finisse."
        ],
        answer: 0,
        why: "Passé composé → plus-que-parfait après un verbe introducteur au passé."
      },
      {
        q: "Quelle forme est correcte ?",
        options: [
          "Elles ont mangée des mangues.",
          "Elles ont mangé des mangues.",
          "Elles ont mangées des mangues.",
          "Elles ont mangés des mangues."
        ],
        answer: 1,
        why: "Le COD est placé après le verbe : pas d'accord."
      },
      {
        q: "Complète : « Bien qu'il ___ tard, nous continuons. »",
        options: [
          "sera",
          "serait",
          "soit",
          "est"
        ],
        answer: 2,
        why: "« Bien que » exige le subjonctif."
      },
      {
        q: "« Hier » devient, au discours indirect passé :",
        options: [
          "le lendemain",
          "demain",
          "ce jour",
          "la veille"
        ],
        answer: 3,
        why: "Hier → la veille."
      }
    ],
    written: {
      prompt: "Corrige les erreurs de ce texte et explique chaque correction : « Si j'aurais su, je serait venu plus tôt. Les cadeaux que nous avons acheté sont sur la table, a côté de ses fleurs que tu aime. Ils leurs plaisent beaucoup. »",
      outline: "« Si j'avais su » (pas de conditionnel après si), « je serais venu » (conditionnel passé, 1re personne -s), « achetés » (COD les cadeaux placé avant), « à côté » (préposition), « ces fleurs » (démonstratif) — accepter « ses » si le sens possessif est justifié —, « que tu aimes » (2e personne), « Ils leur plaisent » (pronom invariable). Chaque correction justifiée par la règle."
    },
    cards: [
      [
        "Si + plus-que-parfait →",
        "Conditionnel passé : si j'avais su, je serais venu."
      ],
      [
        "Test pour « a » ou « à »",
        "Remplacer par « avait »."
      ],
      [
        "Test futur ou conditionnel",
        "Remplacer « je » par « nous »."
      ],
      [
        "Pronom relatif pour un lieu ou un moment",
        "Où."
      ],
      [
        "Subjonctif de « faire », que je…",
        "Que je fasse."
      ],
      [
        "Mode après « bien que »",
        "Subjonctif."
      ],
      [
        "Mode après « après que »",
        "Indicatif."
      ],
      [
        "Futur → ? au discours indirect passé",
        "Conditionnel : il dit qu'il viendrait."
      ],
      [
        "Demain → ? au discours indirect passé",
        "Le lendemain."
      ]
    ],
    practice: [
      {
        prompt: "Conjugue le verbe entre parenthèses : (a) Si nous (partir) tôt, nous éviterons les embouteillages. (b) Si j'(être) riche, je voyagerais. (c) Il faut que vous (prendre) le bus. (d) Je crois qu'elle (avoir) raison.",
        outline: "(a) partons (si + présent → futur) [1]. (b) étais (si + imparfait → conditionnel) [1]. (c) preniez (subjonctif après il faut que) [1]. (d) a (indicatif après je crois que) [1]. Total 4."
      },
      {
        prompt: "(a) Transpose au discours indirect, en commençant par « Le directeur a annoncé que… » : « Les élèves partiront demain pour Rodrigues ; ils ont préparé leur voyage depuis un mois et je suis fier d'eux. » (b) Corrige ce passage et justifie chaque correction : « Bien que la pluie tombe depuis hier, les pêcheurs on décidé de sortir. Les filets qu'ils ont réparé sont prêt. Si le vent se lèverait, ils rentreraient. Je leurs ai dit de faire attention. »",
        outline: "(a) Le directeur a annoncé que les élèves partiraient le lendemain pour Rodrigues ; qu'ils avaient préparé leur voyage depuis un mois et qu'il était fier d'eux [5 : partiraient, le lendemain, avaient préparé, il, était]. (b) « tombe » correct (subjonctif après bien que) — accepter sans changement ; « ont décidé » (avaient) [1] ; « réparés » (COD « que » = les filets, placé avant) [1] ; « prêts » (accord adjectif avec filets) [1] ; « Si le vent se levait » (pas de conditionnel après si) [1] ; « leur » (pronom invariable) [1] ; justification de chaque correction [2]. Total 12."
      }
    ]
  },
  {
    id: "lettre-g11",
    grade: 11,
    title: "La lettre et le courriel formels",
    summary: "Écrire une lettre de réclamation ou de demande et un courriel formel, avec la bonne présentation et un ton poli mais ferme.",
    sections: [
      {
        title: "La lettre de réclamation",
        body: "En Grade 10, tu as appris la présentation de la lettre formelle. La **lettre de réclamation** sert à signaler un problème et à demander une solution.\n\n**Plan en quatre paragraphes :**\n1. **Le contexte** : *Le 3 mars, je me suis procuré un ventilateur dans votre magasin de Rose-Hill (facture n° 2048).*\n2. **Le problème**, décrit avec précision et calme : *Dès la première utilisation, l'appareil s'est arrêté.*\n3. **La demande** : *Je vous serais reconnaissant(e) de bien vouloir procéder à son échange ou à son remboursement.*\n4. **La conclusion** : *Je reste à votre disposition pour tout renseignement complémentaire.*\n\n**Le ton** : **ferme mais poli**. Pas d'insultes, pas de points d'exclamation à répétition. Des faits, des dates, une demande claire.\n\n**Formule finale :** *Dans l'attente d'une réponse rapide, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.*"
      },
      {
        title: "Le courriel formel",
        body: "Le **courriel formel** suit les mêmes règles de politesse, avec une présentation plus courte.\n\n| Élément | Exemple |\n|---|---|\n| Objet | *Demande d'informations sur le stage d'été* |\n| Formule d'appel | *Madame, Monsieur,* ou *Madame Ramdin,* |\n| Introduction | *Je me permets de vous contacter au sujet de…* |\n| Corps | un ou deux paragraphes courts |\n| Formule de fin | *Je vous remercie par avance de votre réponse.* |\n| Salutation | *Cordialement,* ou *Veuillez agréer mes salutations distinguées.* |\n| Signature | prénom, nom, et éventuellement numéro de téléphone |\n\n**Pas d'adresse ni de date en haut** : la messagerie les ajoute.\n\n**Erreurs à éviter :**\n- un **objet** vide ou vague (*Bonjour*, *Question*) ;\n- *Salut* ou *Coucou* ;\n- les abréviations de SMS (*stp, mrc, dc*) ;\n- les émojis ;\n- une adresse électronique fantaisiste pour une demande sérieuse."
      },
      {
        title: "La présentation et les autres lettres formelles",
        body: "**Rappel de la mise en page d'une lettre formelle**\n\n| Place | Élément |\n|---|---|\n| En haut à gauche | tes nom, prénom, adresse (ex. *12, rue des Flamboyants, Vacoas*) |\n| En dessous, à droite | nom et adresse du destinataire (*Service clientèle, Librairie…*) |\n| À droite | lieu et date : *Vacoas, le 14 mars 2026* |\n| À gauche | **Objet** : *Réclamation – commande n° 315* |\n| | **Formule d'appel** : *Madame, Monsieur,* (jamais *Cher Monsieur* à un inconnu) |\n| | corps de la lettre en paragraphes |\n| | **formule de politesse** |\n| En bas à droite | signature, puis prénom et nom |\n\n**D'autres lettres formelles fréquentes à l'examen**\n\n1. **La lettre de demande** (stage, renseignements, autorisation) : présente-toi, explique ta demande et ses raisons, précise ce que tu attends, remercie.\n   *Je souhaiterais effectuer un stage d'observation de deux semaines au sein de votre hôtel pendant les vacances de décembre.*\n2. **La lettre au courrier des lecteurs** (à un journal) : expose un problème de société et propose des solutions ; c'est une **argumentation** en format lettre.\n   *Je me permets de réagir à votre article sur la propreté de nos plages.*\n3. **La lettre de candidature** : poste visé, qualités, expériences, disponibilité.\n4. **La lettre d'excuse** : reconnais la faute, explique sans te justifier à l'excès, propose une réparation.\n\n**Formules de politesse selon le destinataire**\n- À une personne inconnue ou officielle : *Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.*\n- À un directeur ou un ministre : *… l'expression de ma haute considération* (ou *de mes sentiments respectueux*).\n- La formule de politesse **reprend exactement la formule d'appel** (*Madame, Monsieur*).\n\n**Le vouvoiement** est obligatoire du début à la fin."
      },
      {
        title: "Worked examples",
        body: "**Sujet : Le bus scolaire qui dessert ton quartier arrive souvent en retard. Écris au directeur de la compagnie de transport.**\n\n*Exemple de lettre (corps, environ 160 mots) avec annotations :*\n\n**Objet : Retards répétés du bus de la ligne Curepipe – Floréal** ← objet précis\n\nMonsieur le Directeur, ← formule d'appel adaptée\n\n*Élève en Grade 11 au collège de Floréal, j'emprunte chaque matin le bus de 6 h 45 à l'arrêt de la rue Royale.* ← **contexte** : qui écrit, quel service\n\n*Depuis le début du mois de février, ce bus arrive régulièrement avec vingt à trente minutes de retard. Le 12 février, il n'est même pas passé. Plusieurs élèves, dont moi-même, ont ainsi manqué le début des cours et un devoir surveillé.* ← **problème** : faits, dates, conséquences ; aucun reproche agressif\n\n*Je vous serais donc reconnaissant de bien vouloir vérifier les horaires de cette ligne et, si possible, de prévoir un véhicule supplémentaire aux heures de pointe.* ← **demande** au conditionnel de politesse\n\n*Je vous remercie par avance de l'attention que vous porterez à ma demande et reste à votre disposition pour tout renseignement complémentaire.* ← **conclusion**\n\n*Je vous prie d'agréer, Monsieur le Directeur, l'expression de mes salutations distinguées.* ← politesse qui reprend l'appel\n\n**Variante courriel :** même contenu, mais sans adresses ni date en haut, une ligne *Objet* très précise et *Cordialement* à la fin."
      },
      {
        title: "Common mistakes",
        body: "1. **Le ton agressif ou ironique** (*C'est une honte ! Vous vous moquez de nous !*) : il fait perdre des points et n'obtient rien.\n2. **Mélanger tu et vous**, ou commencer par *Bonjour*. Dans une lettre formelle : *Madame, Monsieur,*.\n3. **Oublier l'objet** ou en écrire un trop vague.\n4. **Une formule de politesse incomplète** : ✗ *Salutations.* ✓ *Je vous prie d'agréer…*\n5. **Raconter sa vie** au lieu d'aller aux faits : chaque paragraphe a un rôle précis.\n6. **Ne pas formuler de demande claire** : le destinataire doit savoir exactement quoi faire."
      },
      {
        title: "Conseils pour l'examen",
        body: "- Lis la consigne pour repérer **qui écrit**, **à qui**, **pourquoi** et **la longueur** ; souligne chaque élément.\n- Invente des **détails précis et crédibles** (date, numéro de commande, lieu) : ils rendent la lettre convaincante.\n- Prépare au brouillon les **quatre idées des paragraphes**, puis rédige directement.\n- Garde un **registre courant ou soutenu** ; évite les tournures orales (*du coup, en fait*).\n- Vérifie à la fin : appel et politesse identiques ; vouvoiement ; signature ; nombre de mots."
      }
    ],
    facts: [
      {
        name: "Plan de la réclamation",
        note: "Contexte (date, achat), problème précis, demande claire, conclusion polie."
      },
      {
        name: "Ton de la réclamation",
        note: "Ferme mais poli : des faits et une demande, jamais d'insultes."
      },
      {
        name: "Objet du courriel",
        note: "Une ligne précise qui résume la demande."
      },
      {
        name: "Cordialement",
        note: "Salutation courante et polie à la fin d'un courriel formel."
      },
      {
        name: "Mise en page de la lettre formelle",
        note: "Expéditeur en haut à gauche, destinataire à droite, lieu et date, objet, formule d'appel, corps, formule de politesse, signature."
      },
      {
        name: "Formule de politesse",
        note: "Elle reprend la formule d'appel : « Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées. »"
      },
      {
        name: "Lettre de demande",
        note: "Se présenter, exposer la demande et ses raisons, préciser ce qu'on attend, remercier."
      }
    ],
    quiz: [
      {
        q: "Que doit-on écrire dans le premier paragraphe d'une réclamation ?",
        options: [
          "Le contexte : date, lieu, achat",
          "Les insultes au vendeur",
          "La formule de politesse",
          "Une blague pour détendre"
        ],
        answer: 0,
        why: "Le lecteur doit d'abord savoir de quoi il s'agit."
      },
      {
        q: "Quel objet convient à un courriel formel ?",
        options: [
          "Bonjour",
          "Question",
          "Demande de remboursement – commande n° 315",
          "Urgent !!!"
        ],
        answer: 2,
        why: "Un objet précis résume la demande."
      },
      {
        q: "Quelle phrase a le bon ton pour une réclamation ?",
        options: [
          "Vous êtes des voleurs !",
          "Je vous serais reconnaissant de bien vouloir remplacer l'appareil.",
          "Donnez-moi mon argent tout de suite.",
          "C'est nul, je suis fâché."
        ],
        answer: 1,
        why: "La demande est ferme mais polie, au conditionnel."
      },
      {
        q: "Que met-on en haut d'un courriel formel ?",
        options: [
          "L'adresse postale de l'expéditeur",
          "La date et le lieu",
          "Une illustration",
          "Rien de tout cela : la messagerie les gère"
        ],
        answer: 3,
        why: "Le courriel n'a pas besoin d'adresse postale ni de date."
      },
      {
        q: "Quelle formule d'appel convient pour écrire à une entreprise sans connaître le destinataire ?",
        options: [
          "Madame, Monsieur,",
          "Cher ami,",
          "Bonjour à tous,",
          "Salut,"
        ],
        answer: 0,
        why: "C'est la formule neutre et polie de la lettre formelle."
      },
      {
        q: "Où place-t-on le lieu et la date dans une lettre formelle ?",
        options: [
          "On ne les met jamais",
          "À droite, au-dessus de l'objet",
          "Sous la signature",
          "Dans la formule de politesse"
        ],
        answer: 1,
        why: "Lieu et date se placent à droite, avant l'objet."
      },
      {
        q: "Quelle phrase exprime une demande polie ?",
        options: [
          "Il faut m'envoyer la brochure tout de suite.",
          "Vous devez m'envoyer la brochure.",
          "Je vous serais reconnaissant de bien vouloir m'envoyer la brochure.",
          "Envoyez-moi la brochure."
        ],
        answer: 2,
        why: "Le conditionnel et « bien vouloir » marquent la politesse."
      },
      {
        q: "Dans une lettre au courrier des lecteurs, on :",
        options: [
          "réclame un remboursement",
          "demande un stage",
          "s'excuse d'un retard",
          "expose un problème et propose des solutions"
        ],
        answer: 3,
        why: "C'est une argumentation adressée à un journal."
      },
      {
        q: "Quelle phrase a un ton inadapté pour une réclamation ?",
        options: [
          "Vous vous moquez de vos clients !",
          "Je vous prie de bien vouloir examiner ma demande.",
          "Je reste à votre disposition.",
          "Je vous remercie par avance."
        ],
        answer: 0,
        why: "L'agressivité est à proscrire."
      },
      {
        q: "Quel élément NE figure PAS en haut d'un courriel formel ?",
        options: [
          "Le corps du message",
          "L'adresse postale de l'expéditeur",
          "L'objet",
          "La formule d'appel"
        ],
        answer: 1,
        why: "La messagerie gère les adresses et la date."
      }
    ],
    written: {
      prompt: "Tu as commandé en ligne un dictionnaire pour l'examen. Il est arrivé avec trois semaines de retard et des pages déchirées. Écris un courriel formel (150 mots) au service clientèle de la librairie pour te plaindre et demander une solution.",
      outline: "Objet précis (numéro de commande) ; formule d'appel formelle ; contexte (date de commande, livraison tardive) ; problème décrit précisément (retard, pages déchirées) ; demande claire (échange ou remboursement) ; ton ferme et poli, vouvoiement ; formule de fin et salutation correctes ; signature ; environ 150 mots, sans abréviations."
    },
    cards: [
      [
        "Quatre parties de la réclamation",
        "Contexte, problème, demande, conclusion."
      ],
      [
        "Salutation courte pour un courriel formel",
        "Cordialement,"
      ],
      [
        "Demande polie au conditionnel",
        "Je vous serais reconnaissant(e) de bien vouloir…"
      ],
      [
        "Place de l'objet",
        "À gauche, avant la formule d'appel."
      ],
      [
        "Formule à un directeur",
        "… l'expression de ma haute considération (ou de mes sentiments respectueux)."
      ],
      [
        "Lettre au courrier des lecteurs",
        "Un problème de société, des arguments, des solutions."
      ],
      [
        "Règle d'or de la formule de politesse",
        "Reprendre exactement la formule d'appel."
      ]
    ],
    practice: [
      {
        prompt: "Écris seulement l'objet, la formule d'appel, la première phrase et la formule de politesse d'une lettre au directeur d'un hôtel de Flic-en-Flac pour demander un stage d'observation.",
        outline: "Objet précis (Demande de stage d'observation – décembre 2026) [1] ; « Monsieur le Directeur, » ou « Madame, Monsieur, » [1] ; première phrase qui présente l'élève et la demande, vouvoiement [1] ; formule de politesse complète reprenant l'appel [1]. Total 4."
      },
      {
        prompt: "Tu as lu dans un journal un article affirmant que les jeunes Mauriciens ne s'intéressent pas à l'environnement. Écris une lettre au courrier des lecteurs (environ 200 mots) pour réagir, en donnant des exemples et en proposant deux actions.",
        outline: "Mise en page et formules correctes (appel, politesse, signature) [3] ; introduction qui cite l'article et annonce la position [2] ; au moins deux arguments développés avec exemples précis (clubs écologiques, nettoyage de plages, recyclage) [4] ; deux propositions d'actions concrètes [2] ; ton courtois et registre soutenu [2] ; langue correcte [3] ; longueur [1]. Total 17."
      }
    ]
  },
  {
    id: "recit-g11",
    grade: 11,
    title: "La composition narrative",
    summary: "Écrire un récit bien construit : schéma narratif, temps du passé, point de vue et dialogue correctement présenté.",
    sections: [
      {
        title: "Le schéma narratif",
        body: "Un récit réussi suit en général cinq étapes :\n\n1. **Situation initiale** : qui, où, quand ? Un monde stable. *Ce samedi-là, Kavi pêchait tranquillement au bout du ponton de Blue Bay.*\n2. **Élément perturbateur** : un événement change tout. *Soudain, un cri retentit derrière les rochers.*\n3. **Péripéties** : les actions et les obstacles.\n4. **Dénouement** : le problème se résout (ou non).\n5. **Situation finale** : le nouvel équilibre, souvent avec une réflexion.\n\n**Conseils :**\n- Un **seul problème central** suffit en 350 à 450 mots ; trop d'événements donnent un récit superficiel.\n- Commence au cœur de l'action ou par un détail frappant.\n- Prévois la **fin avant d'écrire**.\n- Évite la fin *« … et je me suis réveillé : ce n'était qu'un rêve »*.\n- Respecte le **sujet** : s'il impose une phrase de départ ou une fin, utilise-la telle quelle."
      },
      {
        title: "Temps et point de vue",
        body: "**Les temps du récit au passé :**\n- **passé simple** pour les actions principales, ponctuelles : *Il **ouvrit** la porte.*\n- **imparfait** pour le décor, les descriptions, les habitudes : *Il **pleuvait** et le vent **soufflait**.*\n- **plus-que-parfait** pour un retour en arrière : *Il **avait oublié** sa clé.*\n\nOn peut aussi raconter au **passé composé** (récit à la première personne, plus familier), mais **sans mélanger** passé simple et passé composé.\n\n**Le point de vue :**\n- **interne** (*je*) : on voit par les yeux du personnage, on connaît ses pensées ;\n- **externe** : on ne voit que les actions, comme une caméra ;\n- **omniscient** : le narrateur sait tout de tous les personnages.\n\nChoisis-en un et garde-le.\n\n**Rendre vivant :** les cinq sens, des verbes précis, et la description des **émotions par les gestes** : au lieu de *Il avait peur*, *Ses mains tremblaient sur le guidon.*"
      },
      {
        title: "Le dialogue",
        body: "Le dialogue anime le récit, mais il doit rester **court** et **utile** (faire avancer l'action ou révéler un personnage).\n\n**Présentation :**\n- On ouvre les **guillemets « »** au début du dialogue.\n- Chaque changement de personne qui parle : **retour à la ligne et tiret (—)**.\n- On ferme les guillemets à la fin du dialogue.\n- Les **verbes de parole** varient : *murmura, s'écria, répliqua, demanda, insista*.\n- Après une proposition incise, on fait l'**inversion du sujet** : *« Viens vite, **dit-elle**. »*\n\n*Exemple :*\n\n« Tu as entendu ? murmura Mila.\n— Oui, répondit Jean. Ça venait de la plage.\n— Allons voir ! »\n\nUn récit **entièrement en dialogue** perd des points : équilibre-le avec la narration et la description."
      },
      {
        title: "Décrire et créer une atmosphère",
        body: "**La description** s'insère dans le récit pour faire **voir** et **ressentir**. Elle se fait à l'**imparfait**.\n\n**Organiser une description** : choisis un ordre et garde-le.\n- **de loin à près** : *Au loin, le Morne se découpait sur le ciel ; plus près, les vagues…*\n- **de haut en bas**, ou **de gauche à droite** ;\n- **selon le regard** du personnage qui arrive.\n\n**Les cinq sens** : *la vue* (couleurs, lumières), *l'ouïe* (bruits), *l'odorat* (odeurs du marché, de la pluie sur la terre chaude), *le toucher* (sable brûlant), *le goût*.\n\n**Créer une atmosphère** : choisis les mots selon l'effet voulu.\n\n| Atmosphère | Mots utiles |\n|---|---|\n| inquiétante | *ombre, silence pesant, craquement, glacé, sinistre, frissonner* |\n| joyeuse | *éclatant, rires, animé, chaleureux, pétiller* |\n| mélancolique | *gris, lent, désert, s'éteindre, soupirer* |\n\n**Le rythme** : des phrases **courtes** accélèrent l'action (*Il courut. La porte claqua. Plus rien.*) ; des phrases **longues** ralentissent pour décrire.\n\n**Les connecteurs temporels** varient la progression : *soudain, aussitôt, au même instant, peu après, tandis que, finalement*.\n\n**Passé simple : rappel des formes difficiles**\n- 1er groupe : *il marcha, ils marchèrent*\n- 2e groupe : *il finit, ils finirent*\n- *il fut, il eut, il fit, il vint, il prit, il vit, il dut, il put, il sut, il mit, il dit*."
      },
      {
        title: "Worked examples",
        body: "**Sujet : écris le début d'un récit qui commence par « Le bus s'arrêta brusquement au milieu de la route de Chamarel. »**\n\n*Début modèle (environ 150 mots) :*\n\n*Le bus s'arrêta brusquement au milieu de la route de Chamarel. Les sacs tombèrent des porte-bagages et une vieille dame poussa un cri.* ← phrase imposée reprise **telle quelle** ; passé simple pour les actions\n\n*Dehors, le brouillard **enveloppait** les fougères et l'on ne **distinguait** plus le bord du ravin. Une odeur d'essence **flottait** dans l'air humide.* ← imparfait pour le décor ; vue et odorat ; atmosphère inquiétante\n\n*Le chauffeur **descendit**, **fit** le tour du véhicule, puis **revint** vers nous, le visage grave.* ← succession d'actions au passé simple\n\n*« Le moteur est mort, annonça-t-il. Personne ne bouge. »* ← dialogue bref ; incise inversée\n\n*Je **sentis** la main de mon petit frère se crisper dans la mienne. Au loin, un grondement **montait** de la vallée.* ← point de vue interne ; émotion montrée par un geste ; élément qui relance l'action\n\n**Pourquoi ce début fonctionne :**\n- la phrase imposée est utilisée exactement ;\n- l'élément perturbateur arrive dès la première ligne ;\n- passé simple (actions) et imparfait (décor) sont bien distingués ;\n- les sens et le rythme créent une tension ;\n- le dialogue est court et fait avancer l'histoire.\n\n**Fin modèle possible** : *Quand le bus redémarra enfin, une heure plus tard, mon frère dormait sur mon épaule. Je compris ce jour-là que le courage, parfois, consiste simplement à rester calme pour un autre.* ← situation finale + réflexion."
      },
      {
        title: "Common mistakes",
        body: "1. **Mélanger passé simple et passé composé** dans la narration : choisis un système et garde-le.\n2. **Changer de point de vue** en cours de route (*je* au début, *il* à la fin).\n3. **Accumuler les péripéties** sans les développer : un seul problème, bien raconté, vaut mieux.\n4. **Une fin bâclée** ou la fin « ce n'était qu'un rêve ».\n5. **Un dialogue mal présenté** : guillemets oubliés, pas de tiret au changement de personne, incise sans inversion (✗ *« Viens », elle dit*).\n6. **Des formes fautives du passé simple** : ✗ *il prena, il venit, ils marchairent* ✓ *il prit, il vint, ils marchèrent*."
      },
      {
        title: "Conseils pour l'examen",
        body: "- Fais au brouillon le **schéma narratif en cinq lignes** avant d'écrire.\n- Répartis les mots : environ 15 % pour la situation initiale, 60 % pour les péripéties, 25 % pour le dénouement et la fin.\n- Place **au moins une description courte** et **un passage de dialogue**, si la consigne le permet.\n- **Montre, ne dis pas** : les émotions passent par les gestes, les sensations, les paroles.\n- Relis spécialement les **terminaisons du passé simple** et les accords des participes."
      }
    ],
    facts: [
      {
        name: "Schéma narratif",
        note: "Situation initiale, élément perturbateur, péripéties, dénouement, situation finale."
      },
      {
        name: "Passé simple et imparfait",
        note: "Passé simple pour les actions principales ; imparfait pour le décor et les descriptions."
      },
      {
        name: "Point de vue",
        note: "Interne, externe ou omniscient : le garder du début à la fin."
      },
      {
        name: "Présentation du dialogue",
        note: "Guillemets au début et à la fin, tiret à chaque changement d'interlocuteur, inversion dans l'incise."
      },
      {
        name: "Description",
        note: "À l'imparfait ; un ordre clair (de loin à près, de haut en bas) ; les cinq sens."
      },
      {
        name: "Rythme du récit",
        note: "Phrases courtes pour accélérer l'action ; phrases longues pour décrire et ralentir."
      },
      {
        name: "Passé simple irrégulier",
        note: "il fut, il eut, il fit, il vint, il prit, il vit, il dut, il put, il sut, il mit, il dit."
      }
    ],
    quiz: [
      {
        q: "Quel temps utilise-t-on pour décrire le décor dans un récit au passé ?",
        options: [
          "Le passé simple",
          "Le futur",
          "L'imparfait",
          "Le conditionnel"
        ],
        answer: 2,
        why: "L'imparfait sert au décor et aux descriptions."
      },
      {
        q: "Comment s'appelle l'événement qui rompt l'équilibre du début ?",
        options: [
          "L'élément perturbateur",
          "La situation finale",
          "Le dénouement",
          "Le décor"
        ],
        answer: 0,
        why: "C'est l'élément perturbateur qui lance l'histoire."
      },
      {
        q: "Quelle incise est correcte ?",
        options: [
          "« Viens, elle dit. »",
          "« Viens, elle a dit. »",
          "« Viens, que elle dit. »",
          "« Viens, dit-elle. »"
        ],
        answer: 3,
        why: "L'incise demande l'inversion du sujet."
      },
      {
        q: "Quelle phrase montre la peur par un geste ?",
        options: [
          "Il avait très peur.",
          "Ses mains tremblaient sur le guidon.",
          "La peur était grande.",
          "Il était effrayé et apeuré."
        ],
        answer: 1,
        why: "Le geste fait ressentir l'émotion sans la nommer."
      },
      {
        q: "Quelle est la forme correcte du passé simple de « prendre » à la 3e personne du singulier ?",
        options: [
          "il prenit",
          "il prenda",
          "il prit",
          "il prena"
        ],
        answer: 2,
        why: "Prendre fait « il prit »."
      },
      {
        q: "Quel temps emploie-t-on pour un retour en arrière dans un récit au passé ?",
        options: [
          "le présent",
          "le futur",
          "le passé simple",
          "le plus-que-parfait"
        ],
        answer: 3,
        why: "Le plus-que-parfait marque une action antérieure."
      },
      {
        q: "Quel effet produisent des phrases très courtes ?",
        options: [
          "Elles accélèrent l'action",
          "Elles ralentissent le récit",
          "Elles décrivent le décor",
          "Elles introduisent un dialogue"
        ],
        answer: 0,
        why: "Le rythme rapide crée la tension."
      },
      {
        q: "Quel mot convient pour une atmosphère inquiétante ?",
        options: [
          "pétillant",
          "sinistre",
          "éclatant",
          "chaleureux"
        ],
        answer: 1,
        why: "« Sinistre » suggère la menace."
      },
      {
        q: "Passé simple de « marcher » à la 3e personne du pluriel :",
        options: [
          "ils marcha",
          "ils marchirent",
          "ils marchèrent",
          "ils marchairent"
        ],
        answer: 2,
        why: "1er groupe : -èrent."
      },
      {
        q: "Quel point de vue permet de connaître les pensées de tous les personnages ?",
        options: [
          "interne",
          "externe",
          "aucun",
          "omniscient"
        ],
        answer: 3,
        why: "Le narrateur omniscient sait tout."
      }
    ],
    written: {
      prompt: "Écris un récit d'environ 350 mots qui commence par : « Le bus s'arrêta brusquement au milieu de la route de Chamarel. » Utilise le passé simple et l'imparfait, et inclus un court dialogue.",
      outline: "Phrase de départ reprise telle quelle ; schéma narratif complet avec un problème central ; passé simple pour les actions, imparfait pour le décor, sans mélange avec le passé composé ; point de vue constant ; dialogue bref et bien présenté (guillemets, tirets, incises inversées) ; descriptions sensorielles ; fin préparée ; environ 350 mots ; orthographe soignée."
    },
    cards: [
      [
        "Cinq étapes du schéma narratif",
        "Situation initiale, élément perturbateur, péripéties, dénouement, situation finale."
      ],
      [
        "Changement de personne dans un dialogue",
        "Retour à la ligne + tiret."
      ],
      [
        "Retour en arrière dans un récit au passé",
        "Plus-que-parfait."
      ],
      [
        "Ordre d'une description",
        "De loin à près, de haut en bas, ou selon le regard du personnage."
      ],
      [
        "Passé simple de « venir », il…",
        "Il vint."
      ],
      [
        "Montrer la peur sans la nommer",
        "Par un geste : ses mains tremblaient."
      ],
      [
        "Effet des phrases courtes",
        "Accélèrent l'action, créent la tension."
      ]
    ],
    practice: [
      {
        prompt: "Mets ce passage au passé (passé simple et imparfait) : « Il fait nuit. Le vent souffle. Soudain, Ravi entend un bruit. Il prend sa lampe et sort. »",
        outline: "fait → faisait ; souffle → soufflait (décor, imparfait) [2] ; entend → entendit ; prend → prit ; sort → sortit (actions, passé simple) [3]. Total 5."
      },
      {
        prompt: "Écris un récit d'environ 350 mots qui se termine par : « … et depuis ce jour, je ne suis plus jamais retourné seul au bord du lagon. » Utilise le passé simple et l'imparfait, une description qui crée une atmosphère, et un court dialogue.",
        outline: "Fin imposée reprise exactement [2] ; schéma narratif complet avec un problème central cohérent avec la fin [4] ; passé simple/imparfait bien employés, sans mélange [3] ; description sensorielle et atmosphère [2] ; dialogue bref et bien présenté [2] ; point de vue constant [1] ; langue correcte [3] ; longueur [1]. Total 18."
      }
    ]
  },
  {
    id: "lexique-g11",
    grade: 11,
    title: "Le vocabulaire des thèmes d'examen",
    summary: "Le vocabulaire utile pour écrire sur les grands thèmes des sujets : environnement, technologie, jeunesse, éducation, santé et tourisme.",
    sections: [
      {
        title: "Environnement et tourisme",
        body: "**L'environnement :**\n\n| Mot | Exemple |\n|---|---|\n| la **pollution**, polluer | *La pollution des lagons menace les coraux.* |\n| le **réchauffement climatique** | *Il provoque la montée du niveau de la mer.* |\n| les **déchets**, le **recyclage** | *Trier ses déchets facilite le recyclage.* |\n| la **biodiversité** | *Maurice protège sa biodiversité unique.* |\n| une **espèce menacée** | *Le pigeon des mares est une espèce menacée.* |\n| **durable** | *un développement durable* |\n| **sensibiliser** | *sensibiliser les jeunes à l'écologie* |\n\n**Le tourisme :**\n- *un secteur clé de l'économie, les devises, un complexe hôtelier, l'écotourisme, le patrimoine, la surfréquentation*\n- *Le tourisme **génère** des emplois mais **exerce une pression** sur les ressources.*\n\nApprends des **familles de mots** : *pollution, polluer, polluant, pollueur* ; cela permet d'éviter les répétitions."
      },
      {
        title: "Technologie, jeunesse, éducation et santé",
        body: "**La technologie :** *les réseaux sociaux, la dépendance aux écrans, le harcèlement en ligne, la vie privée, l'information / la désinformation, le numérique, un outil, être connecté*.\n\n**La jeunesse et la société :** *l'adolescence, la pression des pairs, le conflit des générations, l'autonomie, le bénévolat, l'engagement, les valeurs, la solidarité*.\n\n**L'éducation :** *la réussite scolaire, l'échec, la motivation, l'apprentissage, l'orientation, une formation, un diplôme, l'égalité des chances*.\n\n**La santé :** *une alimentation équilibrée, la sédentarité, l'obésité, le diabète, l'activité physique, la prévention, le bien-être, le stress*.\n\n**Des expressions pour argumenter :**\n- *Il est indéniable que…* (+ indicatif)\n- *Il est essentiel que…* (+ subjonctif)\n- *Cela a des répercussions sur…*\n- *Ce phénomène touche particulièrement…*\n- *On ne peut nier que…*\n\n**Méthode :** pour chaque thème, prépare une fiche avec **15 mots**, **3 expressions** et **2 exemples** tirés de la vie à Maurice."
      },
      {
        title: "Formation des mots et expressions utiles",
        body: "**Les préfixes** changent le sens :\n- *in-, im-, il-, ir-, dé-, mal-* (contraire) : *possible → **im**possible ; légal → **il**légal ; boiser → **dé**boiser ; honnête → **mal**honnête* ;\n- *re-* (de nouveau) : *planter → **re**planter* ;\n- *sur-, sous-* (excès, manque) : ***sur**pêche, **sur**fréquentation, **sous**-alimentation*.\n\n**Les suffixes** changent la nature du mot :\n- verbe → nom : *-tion, -ment, -age* : *protéger → la protection ; développer → le développement ; recycler → le recyclage* ;\n- adjectif → nom : *-té, -ité, -esse* : *propre → la propreté ; rare → la rareté ; riche → la richesse* ;\n- nom → adjectif : *-al, -ique, -eux* : *environnement → environnemental ; économie → économique*.\n\n**Le vocabulaire de la cause et de la conséquence** (indispensable pour argumenter) :\n- cause : *être dû à, provenir de, résulter de, en raison de, à cause de, grâce à* (cause positive) ;\n- conséquence : *entraîner, provoquer, causer, engendrer, avoir pour effet de, contribuer à*.\n\n*La surpêche **entraîne** la disparition de certaines espèces. Cette disparition **est due à** une demande croissante.*\n\n**Exprimer un problème et une solution**\n- *Ce phénomène **prend de l'ampleur**.* — *Il **suscite** de vives inquiétudes.*\n- *Il **conviendrait de** mettre en place…* — *Les autorités **pourraient** encourager…* — *Une **campagne de sensibilisation** permettrait de…*\n\n**Mots du thème « Maurice et le monde »** : *la mondialisation, la diaspora, le multiculturalisme, le vivre-ensemble, l'identité, le patrimoine culturel, les traditions, la diversité*."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : paragraphe argumentatif annoté (thème environnement)**\n\n*Il est indéniable que **la pollution des lagons** constitue une menace sérieuse pour Maurice.* ← argument + expression d'opinion (indicatif)\n*En effet, les **déchets plastiques** et les **eaux usées** **provoquent** la dégradation des **récifs coralliens**, qui protègent les côtes de l'érosion.* ← explication ; vocabulaire de la conséquence\n*Ainsi, sur certaines plages, les **coraux blanchis** ont remplacé les couleurs vives d'autrefois, ce qui **nuit** également au **tourisme**.* ← exemple\n*Il est donc essentiel que chacun **trie** ses déchets et que les autorités **renforcent** les contrôles.* ← solution ; subjonctif après « il est essentiel que »\n\n**Exemple 2 : enrichir avec des familles de mots**\n- *protéger* → *la protection, protecteur, protégé*\n- *consommer* → *la consommation, le consommateur, la surconsommation*\n- *Il faut protéger les coraux. La protection des coraux est une priorité, car ils sont protecteurs des côtes.* (trois mots de la même famille sans répétition lourde)\n\n**Exemple 3 : remplacer un mot vague**\n- *Les écrans **font** des problèmes chez les jeunes.* → *Les écrans **engendrent** / **entraînent** des troubles du sommeil chez les jeunes.*\n- *C'est **une chose importante**.* → *C'est **un enjeu majeur**.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Utiliser « grâce à » pour une cause négative** : ✗ *grâce à la pollution* → ✓ *à cause de / en raison de la pollution*.\n2. **Le mode après les expressions** : *il est essentiel que* + subjonctif (*que chacun **trie***) ; *il est indéniable que* + indicatif (✗ *qu'il soit trop tard* → ✓ *qu'il est trop tard*).\n3. **Confondre des mots proches** : *l'environnement* (milieu) / *l'écologie* (science, mouvement) ; *éminent* / *imminent* ; *conjecture* / *conjoncture*.\n4. **Placer des mots « appris » sans lien avec l'idée** : le vocabulaire doit servir l'argument.\n5. **Les fautes d'orthographe sur les mots du thème** : *environnement* (deux *n* au milieu), *développement* (un *l*, deux *p*), *réchauffement*.\n6. **Abuser des mêmes expressions** (*il est indéniable que* à chaque paragraphe)."
      },
      {
        title: "Conseils pour l'examen",
        body: "- Prépare **une fiche par thème** (environnement, tourisme, technologie, jeunesse, éducation, santé, Maurice et le monde) avec mots, expressions, exemples.\n- Apprends les mots **en phrase**, pas isolés : tu sauras les employer correctement.\n- Tous les deux jours, **écris trois phrases** avec des mots d'une fiche, puis vérifie l'orthographe.\n- Dans la composition, vise **un mot précis par phrase** plutôt qu'une accumulation de mots rares.\n- Varie les **expressions d'opinion** : *il me semble que, j'estime que, à mon sens, selon moi*."
      }
    ],
    facts: [
      {
        name: "Famille de mots",
        note: "Mots formés sur le même radical (pollution, polluer, polluant) : utile pour varier l'expression."
      },
      {
        name: "Développement durable",
        note: "Développement qui répond aux besoins actuels sans compromettre ceux des générations futures."
      },
      {
        name: "Il est indéniable que",
        note: "Expression d'argumentation suivie de l'indicatif."
      },
      {
        name: "Il est essentiel que",
        note: "Expression de nécessité suivie du subjonctif."
      },
      {
        name: "Préfixes du contraire",
        note: "in-, im-, il-, ir-, dé-, mal- : impossible, illégal, déboiser, malhonnête."
      },
      {
        name: "Verbes de conséquence",
        note: "entraîner, provoquer, causer, engendrer, contribuer à."
      },
      {
        name: "Grâce à / à cause de",
        note: "Grâce à introduit une cause positive ; à cause de ou en raison de, une cause négative ou neutre."
      }
    ],
    quiz: [
      {
        q: "Quel mot désigne le manque d'activité physique ?",
        options: [
          "L'obésité",
          "La sédentarité",
          "La prévention",
          "Le bien-être"
        ],
        answer: 1,
        why: "La sédentarité est le fait de bouger trop peu."
      },
      {
        q: "Quel mot appartient à la même famille que « pollution » ?",
        options: [
          "politesse",
          "population",
          "polir",
          "polluant"
        ],
        answer: 3,
        why: "« Polluant » est formé sur le même radical."
      },
      {
        q: "Complète : « Il est essentiel que chacun ___ ses déchets. »",
        options: [
          "trie",
          "trier",
          "trient",
          "triera"
        ],
        answer: 0,
        why: "« Il est essentiel que » est suivi du subjonctif : trie."
      },
      {
        q: "Que signifie « sensibiliser les jeunes à l'écologie » ?",
        options: [
          "Les rendre malades",
          "Les punir",
          "Leur faire prendre conscience de l'écologie",
          "Les empêcher de voyager"
        ],
        answer: 2,
        why: "Sensibiliser, c'est faire prendre conscience."
      },
      {
        q: "Quel est le nom formé sur « protéger » ?",
        options: [
          "la protection",
          "le protègement",
          "la protégeance",
          "le protégé"
        ],
        answer: 0,
        why: "Suffixe -tion : protéger → la protection."
      },
      {
        q: "Quel préfixe forme le contraire de « légal » ?",
        options: [
          "re-",
          "il-",
          "in-",
          "dé-"
        ],
        answer: 1,
        why: "Devant l, in- devient il- : illégal."
      },
      {
        q: "Complète : « La disparition des coraux est ___ à la pollution. »",
        options: [
          "causée",
          "entraînée",
          "due",
          "grâce"
        ],
        answer: 2,
        why: "« Être dû à » exprime la cause."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Grâce à la pollution, les poissons disparaissent.",
          "Grâce de la pollution, les poissons disparaissent.",
          "À cause la pollution, les poissons disparaissent.",
          "À cause de la pollution, les poissons disparaissent."
        ],
        answer: 3,
        why: "Cause négative : « à cause de »."
      },
      {
        q: "Quel mot désigne une pêche excessive ?",
        options: [
          "la surpêche",
          "la sous-pêche",
          "la dépêche",
          "la repêche"
        ],
        answer: 0,
        why: "Le préfixe sur- marque l'excès."
      },
      {
        q: "Quel verbe signifie « avoir pour conséquence » ?",
        options: [
          "être dû à",
          "entraîner",
          "provenir de",
          "résulter de"
        ],
        answer: 1,
        why: "Les trois autres expriment la cause."
      }
    ],
    written: {
      prompt: "Rédige un paragraphe argumentatif de 120 mots sur le sujet : « Les jeunes Mauriciens passent trop de temps devant les écrans. » Utilise au moins huit mots ou expressions de la leçon et souligne-les.",
      outline: "Paragraphe structuré (argument, explication, exemple) ; au moins huit mots du lexique bien employés et soulignés (dépendance aux écrans, sédentarité, réseaux sociaux, bien-être, il est indéniable que…) ; mode correct après les expressions (indicatif ou subjonctif) ; exemple concret ; environ 120 mots."
    },
    cards: [
      [
        "Trois mots du thème de la santé",
        "Sédentarité, prévention, alimentation équilibrée."
      ],
      [
        "Mode après « il est indéniable que »",
        "Indicatif."
      ],
      [
        "Mode après « il est essentiel que »",
        "Subjonctif."
      ],
      [
        "Contenu d'une fiche thème",
        "15 mots, 3 expressions, 2 exemples."
      ],
      [
        "Suffixes verbe → nom",
        "-tion, -ment, -age : protection, développement, recyclage."
      ],
      [
        "Grâce à ou à cause de ?",
        "Grâce à : cause positive ; à cause de : cause négative."
      ],
      [
        "Quatre verbes de conséquence",
        "Entraîner, provoquer, engendrer, contribuer à."
      ],
      [
        "Orthographe : environnement",
        "Deux n au milieu : environ-nement."
      ]
    ],
    practice: [
      {
        prompt: "Donne le nom formé sur chaque mot et emploie-le dans une phrase : (a) recycler ; (b) propre ; (c) polluer ; (d) développer.",
        outline: "(a) le recyclage [1] ; (b) la propreté [1] ; (c) la pollution [1] ; (d) le développement [1] ; une phrase correcte et pertinente pour chacun [2, retirer 1 par phrase fautive]. Total 6."
      },
      {
        prompt: "Rédige un paragraphe argumentatif de 150 mots sur le sujet : « Le tourisme protège-t-il ou menace-t-il l'environnement à Maurice ? » Emploie au moins deux verbes de conséquence, deux mots formés avec un préfixe et une expression suivie du subjonctif. Souligne-les.",
        outline: "Paragraphe structuré (argument, explication, exemple, bilan) [4] ; deux verbes de conséquence bien employés [2] ; deux mots préfixés corrects (surfréquentation, déboisement, irresponsable…) [2] ; expression + subjonctif correct [2] ; vocabulaire du thème précis [2] ; langue correcte [2] ; longueur [1]. Total 15."
      }
    ]
  },
  {
    id: "traduction",
    grade: 11,
    title: "Exprimer la même idée autrement",
    summary: "Reformuler une phrase ou une idée sans en changer le sens : synonymes, changement de construction, nominalisation et voix passive.",
    sections: [
      {
        title: "Pourquoi reformuler ?",
        body: "La reformulation est utile partout dans l'examen :\n- dans les questions de **compréhension** (*Expliquez avec vos propres mots*) ;\n- dans le **résumé**, où il ne faut pas recopier le texte ;\n- dans la **composition**, pour éviter les répétitions.\n\n**Règle d'or :** le **sens** doit rester **exactement** le même ; seule la **forme** change.\n\n**Quatre outils :**\n1. **Les synonymes** : *commencer* → *débuter, entamer* ; *important* → *essentiel, capital*.\n2. **Les antonymes avec négation** : *Il est **riche*** → *Il n'est **pas pauvre*** (attention : le sens peut être un peu plus faible).\n3. **Le changement de construction** : *Bien qu'il soit fatigué, il travaille* → *Malgré sa fatigue, il travaille.*\n4. **La nominalisation** : transformer un verbe ou un adjectif en nom.\n\nUn synonyme doit convenir au **contexte** : *un **grand** homme* (célèbre) n'est pas *un homme **grand*** (de haute taille)."
      },
      {
        title: "Nominalisation et voix passive",
        body: "**La nominalisation** rend le style plus concis, utile dans le résumé :\n\n| Phrase verbale | Groupe nominal |\n|---|---|\n| *Les prix augmentent.* | *l'**augmentation** des prix* |\n| *On a construit le métro.* | *la **construction** du métro* |\n| *Les plages sont propres.* | *la **propreté** des plages* |\n| *Les élèves réussissent.* | *la **réussite** des élèves* |\n\n*Parce que les prix augmentent, les familles dépensent moins* → ***En raison de l'augmentation des prix**, les familles dépensent moins.*\n\n**La voix passive** change le point de départ de la phrase :\n- Active : *Les bénévoles **ont nettoyé** la plage.*\n- Passive : *La plage **a été nettoyée** par les bénévoles.*\n\nLe temps de l'auxiliaire *être* reprend celui du verbe actif, et le participe s'accorde avec le nouveau sujet.\n\n**Cause, conséquence, but** peuvent aussi s'exprimer de plusieurs façons : *Il est absent **car** il est malade* → ***À cause de** sa maladie, il est absent* → *Il est malade ; **c'est pourquoi** il est absent.*"
      },
      {
        title: "Reformuler pour le résumé et la compréhension",
        body: "**Cinq autres procédés de reformulation**\n\n1. **Passer de la phrase complexe à la phrase simple** (et inversement) :\n   *Quand le soleil se couche, les pêcheurs rentrent.* → *Au coucher du soleil, les pêcheurs rentrent.*\n2. **Changer la classe grammaticale d'un mot** : *Il parle **rapidement*** → *Il parle **avec rapidité*** ; *Elle est **courageuse*** → *Elle fait preuve de **courage***.\n3. **Exprimer le but de plusieurs façons** : *pour que + subjonctif, afin de + infinitif, dans le but de, en vue de + nom*.\n   *Il travaille **pour réussir*** → *Il travaille **en vue de sa réussite***.\n4. **Exprimer l'opposition de plusieurs façons** : *mais, cependant, pourtant, bien que + subjonctif, malgré + nom, alors que, même si + indicatif*.\n   *Il est riche **mais** il vit simplement* → ***Malgré sa richesse**, il vit simplement* → ***Même s'il est riche**, il vit simplement.*\n5. **Remplacer une proposition par un participe ou un gérondif** :\n   *Comme il était fatigué, il s'assit* → ***Fatigué**, il s'assit.*\n   *Pendant qu'il marchait, il chantait* → ***En marchant**, il chantait.*\n\n**Expliquer avec ses propres mots une expression imagée** : il faut donner le **sens**, pas répéter l'image.\n*« Il a le cœur sur la main »* → *Il est très généreux.*\n*« Les anciens vivaient au rythme de la canne »* → *Autrefois, la vie des gens dépendait des saisons de culture et de récolte de la canne à sucre.*\n\n**Le registre** peut aussi changer, si la consigne le demande : *Il a pété les plombs* (familier) → *Il s'est mis en colère* (courant) → *Il a perdu son sang-froid* (soutenu)."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : trois reformulations d'une même phrase**\n*« Les touristes sont nombreux ; les plages sont donc moins propres. »*\n- Nominalisation : ***L'affluence des touristes** entraîne une baisse de la propreté des plages.*\n- Cause : ***En raison du nombre élevé de touristes**, les plages sont moins propres.*\n- Passif : ***Les plages sont salies** par des touristes nombreux.* (sens légèrement modifié : à éviter si la consigne exige le sens exact ; préfère les deux premières).\n\n**Exemple 2 : expliquer avec ses propres mots**\n*Texte : « Le vieux pêcheur restait de marbre devant la tempête. »*\n- ✗ *Il restait de marbre.* (recopie)\n- ✓ *Il ne montrait aucune émotion, il restait parfaitement calme face au mauvais temps.*\n\n**Exemple 3 : voix passive avec différents temps**\n- Présent : *Le maire inaugure la bibliothèque* → *La bibliothèque **est inaugurée** par le maire.*\n- Futur : *Le maire inaugurera…* → *La bibliothèque **sera inaugurée**…*\n- Imparfait : *Le maire inaugurait…* → *La bibliothèque **était inaugurée**…*\n- Plus-que-parfait : *Le maire avait inauguré…* → *La bibliothèque **avait été inaugurée**…*\n\n**Exemple 4 : opposition**\n*« Il pleuvait, mais le match a eu lieu. »*\n- ***Bien qu'il pleuve**, le match a eu lieu.* ✓ (bien que + subjonctif)\n- ***Malgré la pluie**, le match a eu lieu.* ✓ (malgré + nom, la plus simple)\n- ***Même s'il pleuvait**, le match a eu lieu.* ✓"
      },
      {
        title: "Common mistakes",
        body: "1. **Changer le sens** en reformulant : *Il n'est pas pauvre* n'a pas tout à fait le même sens que *Il est riche*.\n2. **Garder le mot clé du texte** dans une question « avec vos propres mots ».\n3. **Oublier l'accord du participe au passif** : ✗ *La plage a été nettoyé* → ✓ *nettoyée*.\n4. **Mettre « malgré » devant un verbe conjugué** : ✗ *malgré qu'il pleut* → ✓ *malgré la pluie* ou *bien qu'il pleuve*.\n5. **Choisir un synonyme hors contexte** : *un **grand** homme* ≠ *un homme **grand***.\n6. **Faire une nominalisation incorrecte** : ✗ *la réussissance* → ✓ *la réussite* ; vérifie le mot dans le dictionnaire pendant les révisions."
      },
      {
        title: "Conseils pour l'examen",
        body: "- Pour chaque phrase à reformuler, essaie **deux procédés différents** (nominalisation, changement de connecteur, passif…) et garde celui qui conserve **exactement** le sens.\n- Dans le résumé, la **nominalisation** est ton meilleur outil pour gagner des mots.\n- Relis ta reformulation en te demandant : *Un lecteur qui n'a pas le texte comprendrait-il la même chose ?*\n- Constitue une **liste de couples** : *parce que → en raison de* ; *pour que → afin de* ; *bien que → malgré* ; *quand → lors de*."
      }
    ],
    facts: [
      {
        name: "Reformuler",
        note: "Changer la forme d'une phrase en gardant exactement le même sens."
      },
      {
        name: "Nominalisation",
        note: "Transformer un verbe ou un adjectif en nom : augmenter → l'augmentation."
      },
      {
        name: "Voix passive",
        note: "Le COD devient sujet ; être au temps du verbe actif + participe accordé ; complément d'agent avec « par »."
      },
      {
        name: "Synonyme en contexte",
        note: "Un synonyme doit convenir au sens du mot dans la phrase précise."
      },
      {
        name: "Exprimer l'opposition",
        note: "mais, cependant, pourtant, bien que + subjonctif, malgré + nom, même si + indicatif, alors que."
      },
      {
        name: "Exprimer le but",
        note: "pour que / afin que + subjonctif ; pour / afin de + infinitif ; en vue de + nom."
      },
      {
        name: "Gérondif",
        note: "en + participe présent : en marchant ; il remplace une proposition de temps ou de manière."
      }
    ],
    quiz: [
      {
        q: "Quelle est la nominalisation de « construire » ?",
        options: [
          "constructeur",
          "constructif",
          "construit",
          "construction"
        ],
        answer: 3,
        why: "« Construction » est le nom d'action formé sur « construire »."
      },
      {
        q: "Mettez à la voix passive : « Les élèves ont planté des arbres. »",
        options: [
          "Des arbres plantent les élèves.",
          "Des arbres ont été plantés par les élèves.",
          "Des arbres sont plantés les élèves.",
          "Les élèves ont été plantés par des arbres."
        ],
        answer: 1,
        why: "Le COD devient sujet, « ont » devient « ont été », le participe s'accorde."
      },
      {
        q: "Quelle phrase a le même sens que « Bien qu'il pleuve, nous sortons » ?",
        options: [
          "Parce qu'il pleut, nous sortons.",
          "Il pleut, donc nous restons.",
          "Malgré la pluie, nous sortons.",
          "S'il pleut, nous sortirons."
        ],
        answer: 2,
        why: "« Malgré » exprime la même concession que « bien que »."
      },
      {
        q: "Quel synonyme convient dans « un problème important » ?",
        options: [
          "majeur",
          "lourd en kilos",
          "grand de taille",
          "nombreux"
        ],
        answer: 0,
        why: "« Majeur » garde le sens de « grave, essentiel »."
      },
      {
        q: "Quelle phrase reformule « Comme il était fatigué, il s'assit » ?",
        options: [
          "Bien qu'il soit fatigué, il s'assit.",
          "Il était fatigué malgré il s'assit.",
          "Fatigué, il s'assit.",
          "Il s'assit pour être fatigué."
        ],
        answer: 2,
        why: "Le participe « fatigué » remplace la proposition de cause."
      },
      {
        q: "Que signifie « avoir le cœur sur la main » ?",
        options: [
          "être malade du cœur",
          "être amoureux",
          "être très fort",
          "être très généreux"
        ],
        answer: 3,
        why: "C'est une expression imagée qui veut dire généreux."
      },
      {
        q: "Passif au futur de « Le maire inaugurera le pont » :",
        options: [
          "Le pont sera inauguré par le maire.",
          "Le pont est inauguré par le maire.",
          "Le pont a inauguré le maire.",
          "Le pont serait inauguré du maire."
        ],
        answer: 0,
        why: "Être au futur (sera) + participe accordé."
      },
      {
        q: "Quelle construction suit « malgré » ?",
        options: [
          "un infinitif passé uniquement",
          "un nom",
          "un verbe au subjonctif",
          "un verbe à l'indicatif"
        ],
        answer: 1,
        why: "Malgré + nom : malgré la pluie."
      },
      {
        q: "Quelle phrase exprime le but ?",
        options: [
          "Il économise, donc il est riche.",
          "Il économise bien qu'il gagne peu.",
          "Il économise afin d'acheter un vélo.",
          "Il économise car il est prudent."
        ],
        answer: 2,
        why: "« Afin de » + infinitif exprime le but."
      },
      {
        q: "« En marchant, il chantait » contient :",
        options: [
          "un subjonctif",
          "une voix passive",
          "une nominalisation",
          "un gérondif"
        ],
        answer: 3,
        why: "En + participe présent = gérondif."
      }
    ],
    written: {
      prompt: "Reformule chaque phrase de deux façons différentes, sans changer le sens : (a) « Comme la route était inondée, le bus est arrivé en retard. » (b) « Les habitants ont rénové le marché de Mahébourg. » (c) « Il faut que les jeunes lisent davantage. »",
      outline: "(a) En raison de l'inondation de la route, le bus est arrivé en retard ; La route était inondée, c'est pourquoi le bus est arrivé en retard. (b) Le marché de Mahébourg a été rénové par les habitants ; La rénovation du marché de Mahébourg est l'œuvre des habitants. (c) Les jeunes doivent lire davantage ; Il est nécessaire / essentiel que les jeunes lisent plus. Sens conservé, constructions variées, accords corrects."
    },
    cards: [
      [
        "Nominalisation de « réussir »",
        "La réussite."
      ],
      [
        "« Bien que » → avec un nom",
        "Malgré + nom (malgré la pluie)."
      ],
      [
        "Passif de « Ravi lave la voiture »",
        "La voiture est lavée par Ravi."
      ],
      [
        "Parce que → (avec un nom)",
        "En raison de / à cause de."
      ],
      [
        "Pour que → (avec un infinitif)",
        "Afin de / pour."
      ],
      [
        "Gérondif",
        "En + participe présent (en lisant)."
      ],
      [
        "Passif au plus-que-parfait",
        "avait été + participe : la plage avait été nettoyée."
      ]
    ],
    practice: [
      {
        prompt: "Reformule chaque phrase en employant le mot entre parenthèses : (a) Il est absent parce qu'il est malade. (en raison de) (b) Bien qu'il fasse chaud, ils jouent au football. (malgré) (c) Elle révise pour réussir son examen. (en vue de)",
        outline: "(a) Il est absent en raison de sa maladie [1]. (b) Malgré la chaleur, ils jouent au football [1]. (c) Elle révise en vue de la réussite de son examen / de son examen [1]. Sens conservé et phrases correctes [1]. Total 4."
      },
      {
        prompt: "Lis : « Autrefois, les familles de Chamarel vivaient au rythme des saisons ; quand la pluie tardait, tout le village s'inquiétait. Aujourd'hui, bien que l'agriculture reste importante, beaucoup de jeunes travaillent dans le tourisme parce que les emplois y sont plus nombreux. » (a) Expliquez avec vos propres mots « vivaient au rythme des saisons ». (b) Reformulez la deuxième phrase en employant une nominalisation et « malgré ». (c) Expliquez pourquoi la proposition « tout le village s'inquiétait » ne peut pas être mise à la voix passive. (d) Résumez le passage en 25 mots environ.",
        outline: "(a) Leur vie dépendait du temps et des périodes de culture et de récolte [2]. (b) Ex. : Aujourd'hui, malgré l'importance de l'agriculture, beaucoup de jeunes travaillent dans le tourisme en raison du nombre plus élevé d'emplois [3 : malgré + nom, nominalisation, sens conservé]. (c) Le verbe « s'inquiéter » est pronominal et n'a pas de COD : il ne peut pas se mettre au passif [2]. (d) Idées : autrefois vie liée aux saisons et à la pluie ; aujourd'hui agriculture encore importante, mais jeunes attirés par les emplois du tourisme ; propres mots ; environ 25 mots [3]. Total 10."
      }
    ]
  },
  {
    id: "oral-g11",
    grade: 11,
    title: "Préparer l'oral",
    summary: "Préparer et présenter un exposé clair en français, et répondre avec aisance aux questions.",
    sections: [
      {
        title: "Préparer un exposé",
        body: "Savoir s'exprimer à l'oral est utile en classe, lors d'entretiens et dans toute épreuve orale prévue par ton établissement.\n\n**Étapes de préparation :**\n1. **Choisis un sujet** que tu connais et qui t'intéresse : un lieu de Maurice, une fête, un problème de société, un livre.\n2. **Fais un plan** simple : introduction, deux ou trois parties, conclusion.\n3. **Écris des notes**, pas un texte complet : des mots-clés sur une fiche. Lire un texte mot à mot rend l'exposé monotone.\n4. **Prépare des transitions** : *Je vais d'abord présenter…, ensuite…, enfin…* ; *Passons maintenant à…*\n5. **Répète à voix haute** devant un parent ou un miroir, avec un chronomètre.\n\n**L'introduction** présente le sujet et annonce le plan.\n**La conclusion** résume et peut finir par une question ou une ouverture.\n\nPrévois **deux ou trois exemples précis** : un chiffre, une anecdote, un lieu."
      },
      {
        title: "Parler clairement",
        body: "**La voix :** parle **assez fort**, **lentement**, et fais des **pauses** entre les idées.\n\n**La prononciation :**\n- les **liaisons** obligatoires : *les‿enfants, un‿ami, nous‿avons, très‿important* ;\n- les voyelles nasales : *vin, vent, vont* ;\n- la différence entre *u* et *ou* : *vu / vous, rue / roue*.\n\n**Le langage :**\n- registre **courant ou soutenu** : pas de mots créoles, pas d'anglicismes ;\n- évite les tics : *euh, en fait, genre, du coup* ;\n- utilise des phrases complètes.\n\n**L'attitude :** regarde ton auditoire, tiens-toi droit, garde tes fiches en main sans les cacher devant ton visage.\n\n**Répondre aux questions :**\n- écoute la question jusqu'au bout ;\n- si tu n'as pas compris : *Pourriez-vous reformuler la question, s'il vous plaît ?*\n- pour gagner un instant : *C'est une question intéressante…*\n- justifie ta réponse : *Je pense que… parce que…*"
      },
      {
        title: "La discussion et l'entretien",
        body: "Après un exposé, ou lors d'une épreuve orale, l'examinateur engage souvent une **discussion**. On évalue alors ta capacité à **comprendre**, **répondre avec précision** et **défendre une opinion** poliment.\n\n**Exprimer son opinion**\n- *À mon avis, … / Selon moi, … / Je suis convaincu(e) que…*\n- *Il me semble que… / J'ai l'impression que…* (opinion plus prudente)\n\n**Nuancer**\n- *Certes, …, mais… / Dans une certaine mesure… / Cela dépend de…*\n- *C'est vrai en partie ; cependant…*\n\n**Être d'accord ou pas, poliment**\n- *Je partage tout à fait votre point de vue.*\n- *Je comprends votre point de vue, mais je ne suis pas tout à fait d'accord, car…*\n- ✗ *Non, c'est faux.* (trop brutal)\n\n**Donner un exemple**\n- *Par exemple, … / Prenons le cas de… / Je pense notamment à…*\n\n**Gagner du temps sans « euh »**\n- *Voyons… / C'est une bonne question ; je dirais que…*\n\n**Décrire une image ou un document** (si l'épreuve en propose un)\n1. **Présenter** : *Il s'agit d'une photographie qui représente…*\n2. **Décrire** du général au particulier : *Au premier plan… ; à l'arrière-plan… ; à gauche…*\n3. **Interpréter** : *Cette image montre sans doute que…*\n4. **Réagir** : *Personnellement, cette image me fait penser à…*\n\n**Le registre** : on vouvoie l'examinateur et on évite toute familiarité. Une réponse **développée** (deux ou trois phrases avec une justification) vaut mieux qu'un simple *oui* ou *non*."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : fiche d'exposé modèle — « Le Cavadee » (ou toute autre fête)**\n\n*Introduction (à dire presque mot pour mot) :*\n*« Bonjour. Je vais vous présenter une fête que j'apprécie particulièrement. Je parlerai d'abord de son origine, puis de son déroulement, avant d'expliquer ce qu'elle représente pour moi. »*\n\n*Plan en mots-clés (sur la fiche) :*\n1. Origine : tradition tamoule – communauté – dévotion\n2. Déroulement : jeûne – procession – kavadi décoré – chants – temple\n3. Sens : foi, discipline, partage – souvenir personnel (procession vue avec ma famille)\n\n*Conclusion :*\n*« Pour conclure, cette fête montre la richesse des traditions qui cohabitent à Maurice. Elle me fait penser que le respect des croyances des autres est essentiel au vivre-ensemble. »*\n\nRemarque : choisis une fête que tu connais bien ; n'invente pas de détails dont tu n'es pas sûr.\n\n**Exemple 2 : répondre à une question de discussion**\n*Question : « Pensez-vous que les fêtes traditionnelles intéressent encore les jeunes ? »*\n- Réponse faible : *« Oui. »*\n- Réponse modèle : *« Je pense que oui, dans une large mesure. Beaucoup de jeunes participent aux préparatifs avec leur famille. Certes, certains préfèrent les loisirs modernes, mais ces fêtes restent des moments de partage importants. »* ← opinion + justification + nuance.\n\n**Exemple 3 : corriger la prononciation et le langage**\n- ✗ *« Les‿haricots »* → ✓ *les / haricots* (h aspiré : pas de liaison).\n- ✗ *« Du coup, genre, c'est trop bien. »* → ✓ *« C'est donc une expérience vraiment enrichissante. »*"
      },
      {
        title: "Common mistakes",
        body: "1. **Lire sa fiche** sans lever les yeux : le public décroche.\n2. **Parler trop vite** à cause du stress : respire et fais des pauses entre les parties.\n3. **Répondre par un seul mot** aux questions : développe toujours avec une raison ou un exemple.\n4. **Faire des liaisons interdites** : après *et* (*et / il*), devant un **h aspiré** (*les / héros*), après un nom singulier.\n5. **Utiliser des mots créoles ou anglais** faute de mieux : prépare le vocabulaire du sujet à l'avance.\n6. **Dépasser le temps** : chronomètre-toi pendant les répétitions."
      },
      {
        title: "Conseils pour l'examen",
        body: "- Prépare **trois sujets** d'exposé à l'avance (un lieu, une fête, un problème de société) : tu pourras t'adapter.\n- Note sur ta fiche **trois mots de liaison** (*d'abord, ensuite, enfin*) pour structurer ton discours.\n- Entraîne-toi à **résumer ton exposé en une phrase** : c'est la meilleure preuve que ton plan est clair.\n- Pendant la discussion, si tu ne connais pas la réponse, dis-le honnêtement et propose une hypothèse : *« Je ne suis pas certain, mais je suppose que… »*\n- Termine poliment : *« Je vous remercie de votre attention. »*"
      }
    ],
    facts: [
      {
        name: "Fiches de notes",
        note: "Des mots-clés, pas un texte entier, pour parler naturellement."
      },
      {
        name: "Liaisons obligatoires",
        note: "Après un déterminant ou un pronom devant une voyelle : les‿enfants, nous‿avons."
      },
      {
        name: "Plan de l'exposé",
        note: "Introduction avec annonce du plan, deux ou trois parties, conclusion."
      },
      {
        name: "Demander de reformuler",
        note: "« Pourriez-vous reformuler la question, s'il vous plaît ? »"
      },
      {
        name: "Nuancer",
        note: "Certes…, mais… ; dans une certaine mesure ; cela dépend de…"
      },
      {
        name: "Décrire une image",
        note: "Présenter, décrire (premier plan, arrière-plan), interpréter, réagir."
      },
      {
        name: "Liaisons interdites",
        note: "Après « et », devant un h aspiré (les / héros), après un nom singulier."
      }
    ],
    quiz: [
      {
        q: "Que faut-il écrire sur ses fiches pour un exposé ?",
        options: [
          "Des mots-clés",
          "Le texte complet",
          "Rien",
          "Des dessins seulement"
        ],
        answer: 0,
        why: "Les mots-clés permettent de parler naturellement."
      },
      {
        q: "Où la liaison est-elle obligatoire ?",
        options: [
          "et‿après",
          "Jean‿est",
          "les‿enfants",
          "un enfant‿heureux"
        ],
        answer: 2,
        why: "Liaison obligatoire entre le déterminant et le nom."
      },
      {
        q: "Tu n'as pas compris la question. Que dis-tu ?",
        options: [
          "Quoi ?",
          "Pourriez-vous reformuler la question, s'il vous plaît ?",
          "Je sais pas.",
          "On passe ?"
        ],
        answer: 1,
        why: "C'est une demande polie et adaptée."
      },
      {
        q: "Quel tic de langage faut-il éviter ?",
        options: [
          "d'abord",
          "ensuite",
          "en conclusion",
          "du coup"
        ],
        answer: 3,
        why: "« Du coup » répété est un tic familier ; les autres sont des connecteurs utiles."
      },
      {
        q: "Quelle expression permet de nuancer son opinion ?",
        options: [
          "Certes…, mais…",
          "Non, c'est faux.",
          "Euh…",
          "Du coup…"
        ],
        answer: 0,
        why: "« Certes…, mais… » reconnaît une idée puis la limite."
      },
      {
        q: "Où la liaison est-elle interdite ?",
        options: [
          "un‿enfant",
          "les / héros",
          "les‿amis",
          "nous‿avons"
        ],
        answer: 1,
        why: "« Héros » commence par un h aspiré."
      },
      {
        q: "Comment exprimer poliment son désaccord ?",
        options: [
          "N'importe quoi.",
          "Ce n'est pas vrai du tout.",
          "Je comprends votre point de vue, mais je ne suis pas tout à fait d'accord.",
          "Vous avez tort."
        ],
        answer: 2,
        why: "On reconnaît l'avis de l'autre avant de s'opposer."
      },
      {
        q: "Pour décrire une image, on commence par :",
        options: [
          "donner son avis",
          "interpréter les couleurs",
          "conclure",
          "présenter le document"
        ],
        answer: 3,
        why: "On présente, puis on décrit, interprète et réagit."
      },
      {
        q: "Quelle réponse à une question de discussion est la meilleure ?",
        options: [
          "Une opinion, une justification et un exemple",
          "Oui",
          "Je ne sais pas",
          "Une longue lecture de la fiche"
        ],
        answer: 0,
        why: "Une réponse développée montre la maîtrise de la langue."
      },
      {
        q: "Comment terminer poliment un exposé ?",
        options: [
          "Bon, ben…",
          "Je vous remercie de votre attention.",
          "Voilà, c'est fini.",
          "C'est tout."
        ],
        answer: 1,
        why: "Une formule de clôture polie et soignée."
      }
    ],
    written: {
      prompt: "Prépare la fiche d'un exposé de trois minutes sur le sujet : « Une fête mauricienne que j'aime ». Écris : l'introduction complète (trois ou quatre phrases), le plan en mots-clés avec deux exemples précis, et la conclusion complète. Puis présente l'exposé à un parent.",
      outline: "Introduction qui présente la fête et annonce le plan ; plan en deux ou trois parties en mots-clés (origine, déroulement, ce que la fête représente) avec deux exemples précis ; conclusion qui résume et ouvre ; registre courant ou soutenu. À l'oral : voix claire, débit posé, liaisons, regard vers l'auditoire, environ trois minutes."
    },
    cards: [
      [
        "Trois conseils pour la voix",
        "Assez fort, lentement, avec des pauses."
      ],
      [
        "Transition orale",
        "Passons maintenant à…"
      ],
      [
        "Contenu de l'introduction orale",
        "Présenter le sujet et annoncer le plan."
      ],
      [
        "Exprimer son opinion",
        "À mon avis… / Selon moi… / Je suis convaincu(e) que…"
      ],
      [
        "Quatre étapes pour décrire une image",
        "Présenter, décrire, interpréter, réagir."
      ],
      [
        "Liaison devant h aspiré ?",
        "Non : les / héros, les / haricots."
      ],
      [
        "Formule de clôture",
        "Je vous remercie de votre attention."
      ]
    ],
    practice: [
      {
        prompt: "Réponds en trois phrases (opinion, justification, exemple) à la question : « Faut-il apprendre plusieurs langues à l'école ? »",
        outline: "Opinion clairement exprimée avec une formule adaptée [1] ; justification logique (ouverture, emploi, tourisme, communication) [1] ; exemple précis lié à Maurice [1] ; langue correcte, registre courant ou soutenu [1]. Total 4."
      },
      {
        prompt: "Prépare puis présente à un parent un exposé de quatre minutes sur le sujet : « Un lieu de Maurice que je recommanderais à un visiteur ». Écris : l'introduction complète, le plan en mots-clés (trois parties, deux exemples précis), la conclusion complète, et trois questions que l'examinateur pourrait te poser, avec tes réponses développées.",
        outline: "Introduction qui présente le sujet et annonce le plan [2] ; plan en trois parties logiques en mots-clés [3] ; deux exemples précis et exacts [2] ; conclusion qui résume et ouvre [2] ; trois questions pertinentes avec réponses développées (opinion + justification) [3] ; à l'oral : voix, débit, regard, liaisons, durée [3]. Total 15."
      }
    ]
  },
  {
    id: "epreuve1",
    grade: 11,
    title: "Entraînement : épreuve 1",
    summary: "S'entraîner à l'épreuve d'expression écrite : choisir le sujet, gérer le temps, rédiger et se relire selon les critères de notation.",
    sections: [
      {
        title: "Ce que l'on évalue",
        body: "L'épreuve 1 porte en général sur l'**expression écrite** : une composition (argumentative ou narrative) et/ou une lettre. Vérifie le format exact dans le programme en vigueur.\n\n**Ce que le correcteur regarde :**\n\n| Critère | Questions qu'il se pose |\n|---|---|\n| Respect du sujet | Le texte répond-il exactement à la consigne ? |\n| Organisation | Introduction, paragraphes, conclusion ? Connecteurs ? |\n| Idées | Sont-elles développées, illustrées, pertinentes ? |\n| Langue | Grammaire, orthographe, conjugaison correctes ? |\n| Vocabulaire | Précis, varié, adapté au registre ? |\n| Longueur | Le nombre de mots demandé est-il respecté ? |\n\nUn texte **hors sujet** perd beaucoup de points, même s'il est bien écrit. Un texte intéressant mais **plein de fautes** aussi."
      },
      {
        title: "Gérer son temps",
        body: "**Exemple de répartition pour une composition d'une heure :**\n\n| Étape | Durée |\n|---|---|\n| Lire les sujets, choisir, souligner les mots-clés | 5 min |\n| Chercher les idées et faire le plan au brouillon | 10 min |\n| Rédiger directement au propre | 35 min |\n| Relire (verbes, accords, homophones) | 10 min |\n\nAdapte les durées au temps réel de l'épreuve, mais garde ces proportions.\n\n**Pas de brouillon complet** : seulement le plan, l'introduction et la conclusion si tu veux. Recopier tout un texte prend trop de temps.\n\n**Compter les mots :** compte les mots de trois lignes, fais la moyenne et multiplie par le nombre de lignes.\n\n**Présentation :** écriture lisible, paragraphes nets (retrait ou ligne sautée), ratures propres d'un seul trait."
      },
      {
        title: "S'entraîner à la maison",
        body: "**Chaque semaine du dernier trimestre :** une composition complète, en temps limité, sans dictionnaire ni téléphone.\n\n**Grille simple pour le parent (note chaque critère sur 5) :**\n1. Respect du sujet\n2. Plan et paragraphes\n3. Idées et exemples\n4. Correction de la langue\n5. Richesse du vocabulaire\n\n**Après la correction :**\n- relève les **trois erreurs les plus fréquentes** et note-les dans un carnet ;\n- réécris **un paragraphe** en corrigeant tout ;\n- fixe **un objectif** pour la semaine suivante (*varier les connecteurs*, *accorder les participes*).\n\n**Alterne les types de sujets :** une semaine un sujet argumentatif, la suivante un récit, puis une lettre. Le jour de l'examen, aucun type ne doit te surprendre.\n\nGarde toutes les copies dans un dossier : tu verras tes progrès."
      },
      {
        title: "Choisir son sujet et faire son plan",
        body: "**Bien choisir parmi les sujets proposés**\nNe choisis pas le sujet qui te « plaît » au premier regard, mais celui pour lequel tu as :\n- **des idées** (au moins quatre arguments ou une histoire avec un vrai problème) ;\n- **des exemples** précis ;\n- **le vocabulaire** nécessaire.\n\n**Test rapide (2 minutes)** : pour chacun des deux sujets qui t'attirent, écris trois idées en mots-clés. Garde celui où les idées viennent le plus facilement.\n\n**Les types de sujets et leur plan**\n\n| Type de sujet | Plan conseillé |\n|---|---|\n| Question fermée (*Faut-il… ? Est-ce que… ?*) | dialectique : pour / contre / avis |\n| Sujet d'explication (*Quelles sont les causes… ?*) | thématique : causes, conséquences, solutions |\n| Récit imposé (phrase de début ou de fin) | schéma narratif en cinq étapes |\n| Lettre (formelle ou amicale) | mise en page + paragraphes selon le but |\n| Description ou portrait | ordre de description + impressions |\n\n**Le plan au brouillon** tient sur une demi-page :\n- l'**introduction** rédigée (facultatif) ;\n- chaque **paragraphe** en une ligne : idée + exemple ;\n- la **conclusion** en une ligne.\n\n**Respecter la longueur** : un texte nettement trop court ne montre pas assez de compétences ; un texte beaucoup trop long fait plus de fautes et peut perdre en clarté."
      },
      {
        title: "Worked examples",
        body: "**Sujet : « Certains pensent que les jeunes devraient faire un service bénévole obligatoire avant d'entrer à l'université. Qu'en pensez-vous ? »**\n\n**Brouillon modèle (10 minutes)**\n- *Mots-clés* : bénévole (non payé), obligatoire, avant l'université, *qu'en pensez-vous* → mon avis attendu.\n- *Type* : question d'opinion → plan dialectique.\n- *Intro* : amorce (engagement des jeunes) / problématique / annonce.\n- *§1 pour* : solidarité – aider les autres (ex. associations d'aide aux personnes âgées).\n- *§2 pour* : maturité, expérience utile pour le CV.\n- *§3 contre* : obligation ≠ engagement sincère ; liberté de choix.\n- *§4 contre* : retard dans les études ; familles modestes.\n- *Conclusion* : service encouragé et reconnu, mais pas obligatoire ; ouverture : rôle de l'école dans l'engagement citoyen.\n\n**Paragraphe rédigé modèle (§3)**\n*Néanmoins, rendre le bénévolat obligatoire risque d'en changer la nature. En effet, un engagement imposé n'a plus la même valeur qu'un geste choisi : certains jeunes accompliraient leur service sans motivation, simplement pour obtenir une attestation. On peut ainsi imaginer un élève qui ferait ses heures dans une association sans jamais s'y intéresser. Une telle obligation pourrait donc produire l'effet inverse de celui recherché.*\n\n**Grille de correction appliquée (par le parent, sur 5 chacun)**\n- Sujet : 5/5 (répond exactement à la question)\n- Plan : 4/5 (paragraphes clairs ; transition à améliorer)\n- Idées : 4/5 (exemples parfois généraux)\n- Langue : 3/5 (accords du participe à revoir)\n- Vocabulaire : 4/5\n→ Objectif de la semaine suivante : **accorder les participes passés**."
      },
      {
        title: "Common mistakes",
        body: "1. **Commencer à rédiger sans plan** : le texte tourne en rond et la conclusion se répète.\n2. **Passer trop de temps sur le brouillon** et devoir bâcler la fin.\n3. **Changer de sujet en cours de route** : il est trop tard après 15 minutes.\n4. **Oublier la relecture** : les fautes faciles (accords, homophones) coûtent cher.\n5. **Écrire illisiblement ou sans paragraphes visibles** : le correcteur ne voit pas ta structure.\n6. **Recopier mot pour mot la consigne** en introduction : reformule-la."
      },
      {
        title: "Conseils pour l'examen",
        body: "- **Note l'heure de fin** de chaque étape en haut de ton brouillon (ex. plan fini à 9 h 15, rédaction finie à 9 h 50).\n- Si le temps manque, écris **une conclusion courte** plutôt que pas de conclusion.\n- Garde une **liste de connecteurs** en tête et vérifie que chaque paragraphe commence par l'un d'eux.\n- **Relis avec un crayon** : souligne mentalement chaque verbe et vérifie son sujet.\n- Après l'épreuve, ne recompte pas tes fautes : concentre-toi sur l'épreuve suivante."
      }
    ],
    facts: [
      {
        name: "Critères de notation",
        note: "Respect du sujet, organisation, idées, langue, vocabulaire, longueur."
      },
      {
        name: "Hors sujet",
        note: "Un texte qui ne répond pas à la consigne perd beaucoup de points, même bien écrit."
      },
      {
        name: "Répartition du temps",
        note: "Environ 25 % pour choisir et planifier, 60 % pour rédiger, 15 % pour relire."
      },
      {
        name: "Un objectif à la fois",
        note: "Après chaque entraînement, fixer une seule priorité d'amélioration."
      },
      {
        name: "Choisir son sujet",
        note: "Prendre le sujet pour lequel on a le plus d'idées, d'exemples et de vocabulaire, pas seulement celui qui plaît."
      },
      {
        name: "Plan selon le sujet",
        note: "Question fermée : dialectique ; explication : thématique ; récit : schéma narratif."
      },
      {
        name: "Brouillon efficace",
        note: "Une demi-page : chaque paragraphe en une ligne (idée + exemple)."
      }
    ],
    quiz: [
      {
        q: "Que faut-il faire en premier pendant l'épreuve ?",
        options: [
          "Rédiger tout de suite",
          "Recopier le sujet",
          "Lire les sujets et souligner les mots-clés",
          "Compter les mots"
        ],
        answer: 2,
        why: "Bien comprendre le sujet évite le hors-sujet."
      },
      {
        q: "Pourquoi éviter un brouillon complet ?",
        options: [
          "Recopier prend trop de temps",
          "C'est interdit",
          "Le correcteur le note",
          "Cela fait trop de papier"
        ],
        answer: 0,
        why: "Il vaut mieux garder du temps pour rédiger et relire."
      },
      {
        q: "Un élève écrit un très beau texte qui ne répond pas au sujet. Que se passe-t-il ?",
        options: [
          "Il a la note maximale",
          "On ne regarde que l'orthographe",
          "On lui donne des points bonus",
          "Il perd beaucoup de points"
        ],
        answer: 3,
        why: "Le respect du sujet est un critère essentiel."
      },
      {
        q: "Comment estimer rapidement le nombre de mots ?",
        options: [
          "Compter les paragraphes",
          "Moyenne de mots par ligne × nombre de lignes",
          "Compter les pages",
          "Deviner"
        ],
        answer: 1,
        why: "C'est une méthode rapide et assez précise."
      },
      {
        q: "Quel plan convient au sujet « Quelles sont les causes de l'obésité chez les jeunes ? » ?",
        options: [
          "Un schéma narratif",
          "Une lettre",
          "Un plan thématique",
          "Un plan dialectique"
        ],
        answer: 2,
        why: "On explique des causes : plan thématique."
      },
      {
        q: "Comment choisir entre deux sujets ?",
        options: [
          "Prendre toujours le premier",
          "Choisir le plus court",
          "Choisir au hasard",
          "Écrire trois idées pour chacun et garder le plus riche"
        ],
        answer: 3,
        why: "Le test rapide montre où l'on a le plus d'idées."
      },
      {
        q: "Que faire si le temps manque à la fin ?",
        options: [
          "Écrire une conclusion courte",
          "Ne pas conclure",
          "Recopier l'introduction",
          "Changer de sujet"
        ],
        answer: 0,
        why: "Une conclusion brève vaut mieux qu'un texte sans fin."
      },
      {
        q: "Combien de temps environ consacrer à la relecture sur une heure ?",
        options: [
          "Aucun",
          "10 minutes",
          "1 minute",
          "30 minutes"
        ],
        answer: 1,
        why: "Environ 15 % du temps."
      },
      {
        q: "« Qu'en pensez-vous ? » indique que :",
        options: [
          "il ne faut pas conclure",
          "il faut écrire une lettre",
          "ton avis personnel est attendu",
          "il faut raconter une histoire"
        ],
        answer: 2,
        why: "La question demande une prise de position."
      },
      {
        q: "Quelle est l'erreur la plus grave pour la note ?",
        options: [
          "Une rature propre",
          "Un connecteur répété",
          "Une phrase courte",
          "Le hors-sujet"
        ],
        answer: 3,
        why: "Un texte hors sujet perd l'essentiel des points."
      }
    ],
    written: {
      prompt: "Composition en temps limité (60 minutes) : « Certains pensent que les jeunes devraient faire un service bénévole obligatoire avant d'entrer à l'université. Qu'en pensez-vous ? » Rédige environ 350 mots. Note l'heure à la fin de chaque étape.",
      outline: "Introduction (amorce, problématique, annonce du plan) ; arguments pour (solidarité, expérience, maturité) et contre (liberté de choix, retard des études, travail non rémunéré) développés avec exemples ; conclusion nuancée avec avis personnel ; connecteurs variés ; registre soutenu ; environ 350 mots ; relecture visible. Le parent note les durées et les trois erreurs les plus fréquentes."
    },
    cards: [
      [
        "Six critères de l'épreuve 1",
        "Sujet, organisation, idées, langue, vocabulaire, longueur."
      ],
      [
        "Que faire après chaque entraînement ?",
        "Relever trois erreurs, réécrire un paragraphe, fixer un objectif."
      ],
      [
        "Comment barrer une erreur ?",
        "D'un seul trait, proprement."
      ],
      [
        "Test pour choisir un sujet",
        "Trois idées en 2 minutes pour chaque sujet ; garder le plus riche."
      ],
      [
        "Plan d'un sujet « causes »",
        "Thématique : causes, conséquences, solutions."
      ],
      [
        "Brouillon en combien de place ?",
        "Une demi-page."
      ],
      [
        "Si le temps manque",
        "Une conclusion courte, jamais rien."
      ]
    ],
    practice: [
      {
        prompt: "Pour le sujet « Faut-il développer davantage les transports en commun à Maurice ? », écris le plan détaillé au brouillon : type de sujet, quatre paragraphes en une ligne (idée + exemple) et une conclusion en une ligne.",
        outline: "Type identifié (question fermée, plan dialectique) [1] ; deux idées pour avec exemples (embouteillages, pollution, Metro Express) [2] ; deux idées contre ou limites (coût, couverture des villages, habitudes) [2] ; conclusion nuancée en une ligne [1]. Total 6."
      },
      {
        prompt: "Composition en temps limité (60 minutes) : « Les jeunes d'aujourd'hui lisent-ils moins que leurs parents ? » Rédige environ 350 mots, en notant l'heure à la fin de chaque étape. Puis, avec un parent, applique la grille sur 25 (cinq critères sur 5) et fixe un objectif.",
        outline: "Grille : respect du sujet [5] ; plan et paragraphes (introduction complète, paragraphes AEE, conclusion avec avis) [5] ; idées et exemples précis [5] ; correction de la langue [5] ; richesse du vocabulaire [5]. Le parent vérifie aussi les heures notées et l'objectif fixé. Total 25."
      }
    ]
  },
  {
    id: "epreuve2",
    grade: 11,
    title: "Entraînement : épreuve 2",
    summary: "S'entraîner à l'épreuve de lecture et de langue : questions de compréhension, vocabulaire, résumé et exercices de grammaire sur un texte.",
    sections: [
      {
        title: "Les types de questions",
        body: "L'épreuve 2 porte en général sur un **texte** : compréhension, vocabulaire, résumé et langue. Vérifie le format exact dans le programme en vigueur.\n\n| Consigne | Ce qu'il faut faire |\n|---|---|\n| *Relevez* | citer **exactement** les mots du texte, entre guillemets |\n| *Expliquez avec vos propres mots* | reformuler, sans recopier |\n| *Justifiez votre réponse* | donner une réponse **et** une preuve tirée du texte |\n| *Donnez un synonyme* | un mot de **même nature** qui convient dans la phrase |\n| *Quel est le ton du texte ?* | un adjectif précis (ironique, nostalgique, inquiet) + une justification |\n| *Résumez* | idées essentielles, ordre du texte, propres mots, nombre de mots |\n\n**Le barème** indique la longueur attendue : une question sur 1 point demande une réponse brève ; sur 3 points, une réponse développée."
      },
      {
        title: "Méthode pour bien répondre",
        body: "1. **Lis le texte une première fois** pour le sens général : qui, quoi, où, quel thème ?\n2. **Lis toutes les questions**, puis relis le texte en soulignant les passages utiles.\n3. **Réponds par des phrases complètes** qui reprennent la question : *Le narrateur est inquiet car…*\n4. **Respecte les lignes** indiquées par la question.\n\n**Les synonymes :** même nature grammaticale. Pour *un paysage **somptueux***, il faut un adjectif masculin singulier : *magnifique, splendide*. *La splendeur* (un nom) ne convient pas.\n\n**Les questions de langue** (transformation, temps, accords) : applique la règle de la leçon de grammaire, puis **relis la phrase obtenue** pour vérifier qu'elle a du sens.\n\n**Erreur fréquente :** recopier tout un paragraphe pour être sûr d'avoir la réponse. Le correcteur attend une **sélection** précise."
      },
      {
        title: "Une routine d'entraînement",
        body: "**Chaque semaine :**\n1. Choisis un texte de 400 à 600 mots : un extrait de roman, un article de journal, une chronique.\n2. Un parent prépare **huit questions** de types variés, avec un barème.\n3. Réponds en **45 minutes**, sans dictionnaire.\n4. Corrige avec une liste des réponses acceptables.\n\n**Suis tes résultats par type de question :**\n\n| Semaine | Relever | Propres mots | Vocabulaire | Langue | Résumé |\n|---|---|---|---|---|---|\n| 1 | 3/3 | 2/4 | 2/4 | 3/5 | 5/8 |\n\nCe tableau montre où travailler.\n\n**Lis chaque jour** un peu de français écrit (journal, roman, magazine) : la compréhension et le vocabulaire progressent ensemble."
      },
      {
        title: "Les questions sur l'écriture du texte",
        body: "Certaines questions portent sur **la manière dont le texte est écrit**. Voici les plus fréquentes.\n\n**Le type de texte**\n| Type | Repères |\n|---|---|\n| narratif | raconte, temps du passé, personnages, actions |\n| descriptif | imparfait, adjectifs, indications de lieu |\n| argumentatif | thèse, arguments, connecteurs logiques |\n| explicatif | informe, définitions, présent de vérité générale |\n\n**Le ton** (avec un adjectif précis) : *humoristique, ironique, nostalgique, lyrique, dramatique, polémique, didactique, inquiet, enthousiaste*. Justifie toujours par des **mots du texte**.\n\n**Le narrateur et le point de vue** : *Le récit est à la 1re personne, le narrateur est un personnage ; on connaît ses pensées : point de vue interne.*\n\n**Les procédés d'écriture** : nomme le procédé, cite-le, puis donne son **effet**.\n- *comparaison / métaphore* → rend l'image plus frappante ;\n- *énumération* → montre l'abondance ;\n- *opposition* (*autrefois / aujourd'hui*) → souligne un changement ;\n- *question rhétorique* → fait réfléchir le lecteur ;\n- *répétition* → insiste.\n\n**Méthode en trois temps (PCE)** pour toute question d'analyse :\n1. **P**rocédé ou idée : *L'auteur utilise une comparaison…*\n2. **C**itation : *« la ville grouillait comme une fourmilière »*\n3. **E**ffet : *… qui souligne l'agitation et le grand nombre de passants.*\n\n**Les questions de langue fréquentes** : changer le temps ou la personne, passer au discours indirect, mettre à la voix passive, relier deux phrases par un connecteur, donner la nature ou la fonction d'un mot."
      },
      {
        title: "Worked examples",
        body: "**Texte (extrait original) :**\n*« Le cyclone était passé dans la nuit. Au matin, le village ressemblait à un champ de bataille : toits arrachés, arbres couchés, poteaux brisés. Pourtant, dès sept heures, les voisins étaient déjà dehors, scie à la main, riant de leur propre fatigue. Qui aurait cru que tant de désordre pouvait faire naître autant de solidarité ? »*\n\n**(a) Relevez l'énumération et dites son effet.** (2 points)\n✓ *« toits arrachés, arbres couchés, poteaux brisés »* : elle insiste sur l'**ampleur des dégâts**.\n\n**(b) Quel connecteur marque un changement dans le texte ? Quelle est sa valeur ?** (2 points)\n✓ *« Pourtant »* : il exprime l'**opposition** entre les destructions et la réaction positive des habitants.\n\n**(c) Identifiez la figure de style dans la deuxième phrase.** (1 point)\n✓ Une **comparaison** : *« ressemblait à un champ de bataille »*.\n\n**(d) Quel est le ton de la dernière phrase ? Justifiez.** (2 points)\n✓ Un ton **admiratif / optimiste** : la question rhétorique *« Qui aurait cru… »* souligne avec émerveillement la *« solidarité »* née de la catastrophe.\n\n**(e) Mettez la phrase « les voisins étaient déjà dehors » au présent.** (1 point)\n✓ *Les voisins sont déjà dehors.*\n\n**(f) Donnez un synonyme de « brisés ».** (1 point)\n✓ *cassés* (même nature : participe/adjectif masculin pluriel).\n\n**(g) Expliquez avec vos propres mots la dernière phrase.** (2 points)\n✓ *Le narrateur s'étonne que la catastrophe ait rapproché les habitants et les ait poussés à s'entraider.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Nommer un procédé sans donner son effet** : « Il y a une métaphore » ne rapporte qu'une partie des points.\n2. **Donner un ton vague** (*le ton est bien, le ton est triste*) sans justification.\n3. **Répondre à la question suivante** dans la mauvaise case, ou mélanger deux questions.\n4. **Transformer une phrase sans relire** : la phrase transformée doit être correcte et garder son sens.\n5. **Citer trop long** : une citation de deux lignes quand on demande « un mot ».\n6. **Laisser des questions sans réponse** : une réponse partielle rapporte souvent un point."
      },
      {
        title: "Conseils pour l'examen",
        body: "- **Gère le temps par points** : si l'épreuve dure 1 h 30 pour 50 points, compte environ 1 minute 30 par point, en gardant du temps pour le résumé.\n- Commence par les questions que tu maîtrises le mieux, mais **numérote clairement** tes réponses.\n- Pour chaque question d'analyse, applique **PCE** (procédé, citation, effet).\n- Garde **10 minutes** pour relire l'orthographe de tes réponses : elle peut compter dans la note."
      }
    ],
    facts: [
      {
        name: "Relever",
        note: "Citer exactement le texte, entre guillemets, sans le modifier."
      },
      {
        name: "Justifier",
        note: "Donner une réponse et une preuve (citation ou référence) tirée du texte."
      },
      {
        name: "Synonyme",
        note: "Un mot de même nature grammaticale qui garde le sens dans la phrase."
      },
      {
        name: "Barème",
        note: "Le nombre de points indique la longueur et le détail attendus."
      },
      {
        name: "Méthode PCE",
        note: "Procédé (ou idée), citation entre guillemets, effet sur le lecteur."
      },
      {
        name: "Question rhétorique",
        note: "Question qui n'attend pas de réponse et sert à faire réfléchir ou à insister."
      },
      {
        name: "Énumération",
        note: "Suite de mots ou de groupes de même nature ; elle montre l'abondance ou l'ampleur."
      }
    ],
    quiz: [
      {
        q: "Que signifie « Justifiez votre réponse » ?",
        options: [
          "Répondre en un mot",
          "Donner une réponse et une preuve tirée du texte",
          "Résumer le texte",
          "Recopier tout le paragraphe"
        ],
        answer: 1,
        why: "La justification s'appuie sur le texte."
      },
      {
        q: "Quel synonyme convient dans « un paysage somptueux » ?",
        options: [
          "la splendeur",
          "splendidement",
          "splendir",
          "splendide"
        ],
        answer: 3,
        why: "Il faut un adjectif, comme « somptueux »."
      },
      {
        q: "Une question vaut 1 point. Quelle réponse est attendue ?",
        options: [
          "Une réponse brève et précise",
          "Une page entière",
          "Un résumé du texte",
          "Aucune réponse"
        ],
        answer: 0,
        why: "Le barème indique une réponse courte."
      },
      {
        q: "Quel adjectif décrit le ton d'un texte qui regrette le passé avec tendresse ?",
        options: [
          "ironique",
          "humoristique",
          "nostalgique",
          "agressif"
        ],
        answer: 2,
        why: "La nostalgie est le regret tendre du passé."
      },
      {
        q: "« Qui aurait cru que… ? » est :",
        options: [
          "une question rhétorique",
          "une comparaison",
          "une énumération",
          "une métaphore"
        ],
        answer: 0,
        why: "C'est une question qui n'attend pas de réponse."
      },
      {
        q: "Que veut dire PCE ?",
        options: [
          "Présent, conditionnel, extrait",
          "Procédé, citation, effet",
          "Plan, conclusion, exemple",
          "Phrase, connecteur, exemple"
        ],
        answer: 1,
        why: "Méthode pour répondre aux questions d'analyse."
      },
      {
        q: "« toits arrachés, arbres couchés, poteaux brisés » est :",
        options: [
          "un dialogue",
          "une gradation descendante",
          "une énumération",
          "une question rhétorique"
        ],
        answer: 2,
        why: "Une suite de groupes nominaux de même nature."
      },
      {
        q: "Un texte qui informe avec des définitions au présent est :",
        options: [
          "narratif",
          "descriptif",
          "poétique",
          "explicatif"
        ],
        answer: 3,
        why: "Le texte explicatif transmet des connaissances."
      },
      {
        q: "Quel ton correspond à un texte qui se moque en disant le contraire de ce qu'il pense ?",
        options: [
          "ironique",
          "lyrique",
          "didactique",
          "nostalgique"
        ],
        answer: 0,
        why: "L'ironie dit le contraire pour critiquer."
      },
      {
        q: "Quelle réponse sur le ton est complète ?",
        options: [
          "C'est un texte.",
          "Le ton est nostalgique : « autrefois », « les anciens soupirent ».",
          "Le ton est bien.",
          "Nostalgique."
        ],
        answer: 1,
        why: "Un adjectif précis + des preuves citées."
      }
    ],
    written: {
      prompt: "Lis : « Autrefois, le village s'endormait au chant des grenouilles. Aujourd'hui, le grondement incessant des camions a remplacé cette douce musique, et les anciens soupirent en évoquant leur jeunesse. » (a) Relevez une expression qui montre le bruit. (b) Quel est le ton de ce passage ? Justifiez. (c) Donnez un synonyme de « incessant ». (d) Mettez la première phrase au présent.",
      outline: "(a) « le grondement incessant des camions ». (b) Ton nostalgique : opposition « autrefois / aujourd'hui », « douce musique », « les anciens soupirent en évoquant leur jeunesse ». (c) continuel, permanent, ininterrompu. (d) « Le village s'endort au chant des grenouilles » (accepter sans « autrefois » ou avec une adaptation cohérente)."
    },
    cards: [
      [
        "Relever = ?",
        "Citer exactement, entre guillemets."
      ],
      [
        "Règle du synonyme",
        "Même nature grammaticale, même sens dans la phrase."
      ],
      [
        "Comment répondre à une question ouverte ?",
        "Phrase complète qui reprend la question."
      ],
      [
        "PCE",
        "Procédé, citation, effet."
      ],
      [
        "Ton ironique",
        "On dit le contraire de ce qu'on pense, pour critiquer ou amuser."
      ],
      [
        "Effet d'une énumération",
        "Montre l'abondance ou l'ampleur."
      ],
      [
        "Effet d'une opposition autrefois / aujourd'hui",
        "Souligne un changement."
      ]
    ],
    practice: [
      {
        prompt: "Lis : « La plage était déserte. Seul un chien errait le long des vagues, comme un gardien oublié. » (a) Relevez la comparaison et donnez son effet. (b) Mettez la première phrase au futur. (c) Donnez un synonyme de « déserte ».",
        outline: "(a) « comme un gardien oublié » [1] ; effet : solitude, mélancolie, le chien semble veiller sur la plage abandonnée [1]. (b) La plage sera déserte [1]. (c) vide, inoccupée, abandonnée [1]. Total 4."
      },
      {
        prompt: "Lis : « On nous promettait des villes intelligentes et des voitures volantes. Nous avons eu des embouteillages intelligents : ils savent exactement à quelle heure vous êtes pressé. Chaque matin, sur l'autoroute, des milliers de conducteurs contemplent, résignés, l'horizon de feux rouges. Faudra-t-il attendre encore longtemps une vraie politique des transports ? » (a) Quel est le type de ce texte ? Justifiez. (b) Quel est le ton de la deuxième phrase ? Justifiez avec la méthode PCE. (c) Relevez une question rhétorique et expliquez son rôle. (d) Donnez la nature et un synonyme de « résignés ». (e) Mettez la première phrase à la voix passive. (f) Résumez l'idée du texte en une phrase.",
        outline: "(a) Argumentatif / polémique : l'auteur critique la situation et réclame une politique [2]. (b) Ironique [1] : « embouteillages intelligents… ils savent exactement à quelle heure vous êtes pressé » [1] ; effet : se moque en reprenant l'expression « intelligent » pour critiquer les bouchons [1]. (c) « Faudra-t-il attendre encore longtemps… ? » [1] ; elle pousse le lecteur à réfléchir / dénonce l'attente [1]. (d) Adjectif (participe employé comme adjectif) [1] ; synonyme : fatalistes, abattus, soumis [1]. (e) Des villes intelligentes et des voitures volantes nous étaient promises (être à l'imparfait + participe accordé au féminin pluriel ; « on » disparaît) [2]. (f) L'auteur dénonce avec ironie les embouteillages quotidiens et réclame une vraie politique des transports [2]. Total 13."
      }
    ]
  },
  {
    id: "revision-g11-french",
    grade: 11,
    title: "Révision SC",
    summary: "Un plan de révision pour les dernières semaines avant le School Certificate : fiches, entraînement en temps limité et préparation du jour de l'examen.",
    sections: [
      {
        title: "Faire le point",
        body: "**Classe chaque compétence** en vert (maîtrisée), orange (fragile) ou rouge (à revoir) :\n\n| Compétence | Leçons à revoir |\n|---|---|\n| Composition argumentative | plan dialectique, paragraphe AEE, connecteurs |\n| Récit | schéma narratif, passé simple / imparfait, dialogue |\n| Lettre et courriel | présentation, formules, registre |\n| Compréhension et résumé | relever, propres mots, résumé |\n| Grammaire | homophones, accords, si + imparfait, subjonctif, relatifs |\n| Vocabulaire | fiches thèmes, synonymes, reformulation |\n\nConsacre la plupart du temps aux compétences **orange et rouges**, mais entretiens les vertes par de petits exercices.\n\n**Le carnet d'erreurs :** relis-le chaque semaine. Si une même erreur revient trois fois, fais-en une fiche avec la règle et trois exemples corrects."
      },
      {
        title: "Les fiches de révision",
        body: "**Une bonne fiche tient sur une seule page** et se relit en deux minutes.\n\n**Exemples de fiches à préparer :**\n1. **Les formules de la lettre** : appel, introduction, demande, politesse.\n2. **Les connecteurs** classés : ajout, opposition, cause, conséquence, conclusion.\n3. **Les temps** : passé simple des verbes irréguliers (*il fit, il vint, il prit, il eut, il fut*).\n4. **Les modes** : expressions suivies du subjonctif (*il faut que, bien que, pour que*) ou de l'indicatif (*je pense que, il est certain que*).\n5. **Les homophones** avec leurs tests.\n6. **Le lexique** : une fiche par thème.\n\n**Mémoriser activement :** cache la fiche, récite, puis vérifie. Demande à un parent de t'interroger au hasard. Relire passivement est beaucoup moins efficace."
      },
      {
        title: "La dernière semaine et le jour J",
        body: "**Cinq jours avant :** un sujet complet de chaque épreuve, en temps réel ; correction et relecture du carnet d'erreurs.\n\n**Deux jours avant :** révisions légères : fiches, plans de sujets (sans rédiger en entier). Vérifie l'horaire et le lieu des épreuves.\n\n**La veille :** prépare stylos (et de rechange), crayon, règle, montre si elle est autorisée, carte d'identité ou de candidat. Couche-toi tôt.\n\n**Pendant l'épreuve :**\n- lis toutes les consignes et tous les sujets ;\n- note l'heure de fin prévue pour chaque partie ;\n- réponds à toutes les questions : une réponse tentée peut rapporter des points, une case vide jamais ;\n- garde dix minutes pour relire : verbes, accords, homophones.\n\nReste calme : tu as préparé chaque type d'exercice pendant l'année."
      },
      {
        title: "Un planning de révision sur six semaines",
        body: "**Organise tes dernières semaines** : chaque semaine combine **un type d'écrit**, **un point de langue** et **un entraînement chronométré**.\n\n| Semaine | Écrit | Langue | Entraînement |\n|---|---|---|---|\n| 1 | composition argumentative | homophones, accords | une composition en temps limité |\n| 2 | récit | passé simple, imparfait, dialogue | un récit en temps limité |\n| 3 | lettre et courriel | conditionnel de politesse | une lettre + une compréhension |\n| 4 | compréhension et résumé | reformulation, nominalisation | une épreuve 2 complète |\n| 5 | composition au choix | subjonctif, si + imparfait | une épreuve 1 complète |\n| 6 | révisions légères | carnet d'erreurs, fiches | sujets complets les jours 1 et 3 seulement |\n\n**Une séance type (1 h 15)**\n1. **10 min** : relire et réciter deux fiches (mémorisation active).\n2. **15 min** : exercices de langue sur le point de la semaine.\n3. **40 min** : un entraînement écrit chronométré.\n4. **10 min** : correction rapide et mise à jour du carnet d'erreurs.\n\n**Les sujets qui reviennent souvent** (préparer idées + vocabulaire) : environnement et pollution des lagons, tourisme, technologie et réseaux sociaux, éducation et réussite, santé et sport, la famille et les générations, la vie à Maurice (traditions, fêtes, diversité).\n\n**Lire chaque jour** quinze minutes en français (journal, roman, article) reste le meilleur moyen d'enrichir ton vocabulaire et ton orthographe.\n\n**Prends soin de toi** : sommeil régulier, pauses, activité physique. Une révision efficace dépend aussi de ta forme."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : une fiche de révision modèle — « Les phrases avec si »**\n\n| Si + … | Verbe principal | Exemple |\n|---|---|---|\n| présent | futur | *Si tu révises, tu réussiras.* |\n| imparfait | conditionnel présent | *Si j'avais le temps, je lirais davantage.* |\n| plus-que-parfait | conditionnel passé | *Si nous étions partis plus tôt, nous aurions évité les bouchons.* |\n\n**Piège** : jamais de futur ni de conditionnel après *si*. ✗ *Si j'aurais…*\n\n**Exemple 2 : la fiche « connecteurs » (cinq catégories)**\n- **Ajout** : *de plus, en outre*\n- **Opposition** : *cependant, en revanche*\n- **Cause** : *car, en effet*\n- **Conséquence** : *donc, par conséquent*\n- **Conclusion** : *en définitive, en somme*\n\n**Exemple 3 : utiliser le carnet d'erreurs**\nErreurs notées sur trois entraînements :\n1. *les filles que j'ai vu* (×3) → règle : COD placé avant → *vues*.\n2. *si j'aurais* (×1).\n3. *malgré que* (×2).\n→ Fiche à faire immédiatement pour l'erreur n° 1 (trois répétitions) ; surveiller les autres.\n\n**Exemple 4 : une auto-évaluation « feu tricolore »**\n- Vert : lettre formelle, connecteurs.\n- Orange : résumé (souvent trop long), passé simple irrégulier.\n- Rouge : accord du participe avec *avoir*.\n→ Cette semaine : 3 séances courtes sur le rouge, 2 sur l'orange, 1 révision rapide du vert."
      },
      {
        title: "Common mistakes",
        body: "1. **Réviser seulement ce qu'on aime** : les points rouges ne s'améliorent pas tout seuls.\n2. **Relire passivement** ses cahiers au lieu de se tester.\n3. **Faire des sujets sans les corriger** : sans correction, on répète les mêmes erreurs.\n4. **Tout réviser la veille** : la fatigue fait perdre plus de points qu'elle n'en fait gagner.\n5. **Négliger l'écriture et la présentation** : un correcteur doit pouvoir te lire facilement.\n6. **Oublier de vérifier le format de l'épreuve** (durée, nombre de mots, types d'exercices)."
      },
      {
        title: "Conseils pour l'examen",
        body: "- La veille, relis **seulement** tes fiches et ton carnet d'erreurs, puis repose-toi.\n- Le jour même, lis **toutes** les consignes avant d'écrire et **note les heures** de fin prévues.\n- Applique les méthodes travaillées toute l'année : **AEE** pour argumenter, **schéma narratif** pour raconter, **PCE** pour analyser.\n- Garde **dix minutes** de relecture : verbes, accords, homophones.\n- Si un sujet te déstabilise, respire, relis-le et cherche **trois idées** : elles viennent souvent ensuite."
      }
    ],
    facts: [
      {
        name: "Feu tricolore",
        note: "Classer les compétences en vert, orange, rouge pour cibler les révisions."
      },
      {
        name: "Mémorisation active",
        note: "Cacher la fiche, réciter, vérifier : plus efficace que relire."
      },
      {
        name: "Passé simple irrégulier",
        note: "il fit (faire), il vint (venir), il prit (prendre), il eut (avoir), il fut (être)."
      },
      {
        name: "Relecture finale",
        note: "Trois passages : verbes, accords, homophones."
      },
      {
        name: "Séance de révision type",
        note: "Fiches (10 min), langue (15 min), entraînement chronométré (40 min), correction et carnet d'erreurs (10 min)."
      },
      {
        name: "Thèmes fréquents",
        note: "Environnement, tourisme, technologie, éducation, santé, famille, vie à Maurice."
      },
      {
        name: "Méthodes clés",
        note: "AEE pour argumenter, schéma narratif pour raconter, PCE pour analyser un texte."
      }
    ],
    quiz: [
      {
        q: "Quel est le passé simple de « venir » à la 3e personne du singulier ?",
        options: [
          "il venit",
          "il venait",
          "il viendra",
          "il vint"
        ],
        answer: 3,
        why: "Venir : il vint."
      },
      {
        q: "Quelle méthode de révision est la plus efficace ?",
        options: [
          "Relire ses cahiers sans s'arrêter",
          "Cacher la fiche, réciter, puis vérifier",
          "Surligner tout le manuel",
          "Réviser toute la nuit la veille"
        ],
        answer: 1,
        why: "La mémorisation active fixe mieux les connaissances."
      },
      {
        q: "Quelle expression est suivie du subjonctif ?",
        options: [
          "je pense que",
          "il est certain que",
          "pour que",
          "parce que"
        ],
        answer: 2,
        why: "« Pour que » exprime le but et demande le subjonctif."
      },
      {
        q: "Que faire deux jours avant l'épreuve ?",
        options: [
          "Des révisions légères et vérifier l'horaire",
          "Rédiger cinq compositions complètes",
          "Apprendre une nouvelle leçon",
          "Ne rien préparer du tout"
        ],
        answer: 0,
        why: "Il faut rester en forme et bien organisé."
      },
      {
        q: "Complète : « Si nous étions partis plus tôt, nous ___ les bouchons. »",
        options: [
          "évitions",
          "avions évité",
          "aurions évité",
          "éviterons"
        ],
        answer: 2,
        why: "Si + plus-que-parfait → conditionnel passé."
      },
      {
        q: "Quel connecteur exprime la conséquence ?",
        options: [
          "en revanche",
          "car",
          "de plus",
          "par conséquent"
        ],
        answer: 3,
        why: "« Par conséquent » introduit un résultat."
      },
      {
        q: "Une erreur revient trois fois dans ton carnet. Que fais-tu ?",
        options: [
          "Une fiche avec la règle et trois exemples corrects",
          "Rien",
          "Je l'efface",
          "Je relis tout le manuel"
        ],
        answer: 0,
        why: "Une erreur répétée mérite une fiche ciblée."
      },
      {
        q: "Que faire la veille de l'épreuve ?",
        options: [
          "Veiller très tard",
          "Relire ses fiches et se reposer",
          "Faire trois sujets complets",
          "Apprendre un nouveau chapitre"
        ],
        answer: 1,
        why: "La veille sert à consolider et à se reposer."
      },
      {
        q: "Quelle méthode utiliser pour une question d'analyse de texte ?",
        options: [
          "Le schéma narratif",
          "Le feu tricolore",
          "PCE",
          "AEE"
        ],
        answer: 2,
        why: "Procédé, citation, effet."
      },
      {
        q: "Combien de temps lire en français chaque jour, selon la leçon ?",
        options: [
          "Deux heures",
          "Une minute",
          "Jamais pendant les révisions",
          "Quinze minutes"
        ],
        answer: 3,
        why: "Un peu chaque jour enrichit le vocabulaire et l'orthographe."
      }
    ],
    written: {
      prompt: "Prépare trois fiches de révision d'une page chacune : (1) les formules de la lettre formelle et du courriel ; (2) les connecteurs logiques classés en cinq catégories, avec deux exemples chacun ; (3) les trois types de phrases hypothétiques avec « si », avec un exemple chacun.",
      outline: "(1) Formule d'appel, introduction (je me permets de…), demande au conditionnel, conclusion, formule de politesse complète, « Cordialement » pour le courriel. (2) Ajout, opposition, cause, conséquence, conclusion, avec deux connecteurs corrects chacun. (3) Si + présent → futur ; si + imparfait → conditionnel présent ; si + plus-que-parfait → conditionnel passé, avec exemples corrects. Fiches claires et lisibles."
    },
    cards: [
      [
        "Passé simple de « faire », il…",
        "Il fit."
      ],
      [
        "Trois passages de relecture",
        "Verbes, accords, homophones."
      ],
      [
        "Que faire d'une erreur répétée trois fois ?",
        "Une fiche avec la règle et trois exemples corrects."
      ],
      [
        "Si + plus-que-parfait →",
        "Conditionnel passé."
      ],
      [
        "Une séance de révision (4 étapes)",
        "Fiches, langue, entraînement chronométré, correction."
      ],
      [
        "AEE / PCE",
        "AEE : argumenter ; PCE : analyser un texte."
      ],
      [
        "Carnet d'erreurs",
        "Noter chaque erreur ; fiche si elle revient trois fois."
      ]
    ],
    practice: [
      {
        prompt: "Classe ces compétences en vert, orange ou rouge pour toi, puis écris un planning d'une semaine (une ligne par jour) qui donne la priorité aux compétences rouges : lettre formelle, résumé, passé simple, accords du participe, connecteurs.",
        outline: "Classement honnête des cinq compétences [1] ; planning de sept jours, une ligne par jour [1] ; priorité visible aux compétences rouges (plus de séances) [1] ; au moins un entraînement chronométré et un moment de correction [1]. Total 4."
      },
      {
        prompt: "Prépare une épreuve blanche complète : (a) rédige le plan détaillé d'une composition sur « Les réseaux sociaux rendent-ils les jeunes plus solitaires ? » ; (b) écris l'introduction et la conclusion complètes ; (c) corrige ces phrases en justifiant : « Si j'aurais su, je serait venu. Malgré qu'il pleut, les enfants on joué. Les photos que j'ai pris sont belle. »",
        outline: "(a) Plan dialectique : deux arguments pour (isolement, comparaison, temps d'écran) et deux contre (lien avec les proches éloignés, communautés d'intérêt) avec exemples ; conclusion nuancée [4]. (b) Introduction : amorce, problématique, annonce du plan [3] ; conclusion : bilan, avis, ouverture [2]. (c) Si j'avais su (pas de conditionnel après si) [1] ; je serais venu (conditionnel passé, 1re personne) [1] ; Bien qu'il pleuve (bien que + subjonctif, pas « malgré que ») [1] ; ont joué (= avaient) [1] ; prises (COD que = les photos, placé avant) [1] ; belles (accord) [1]. Total 15."
      }
    ]
  }
];
