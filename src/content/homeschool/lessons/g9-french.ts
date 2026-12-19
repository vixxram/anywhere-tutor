import type { HsLesson } from "../types";

// Grade 9 french: the full year, one lesson per unit of the year plan, in order.

export const g9French: HsLesson[] = [
  {
    id: "pronoms",
    grade: 9,
    title: "Les pronoms compléments",
    summary: "Direct and indirect object pronouns, y and en, and where they go in the sentence.",
    sections: [
      {
        title: "COD et COI",
        body: "Les pronoms remplacent un nom pour éviter les répétitions.\n\n- **COD** (complément d'objet direct, sans préposition) : **le, la, l', les**. *Je vois* ***Marie*** *→ Je* ***la*** *vois.*\n- **COI** (avec à) : **lui, leur**. *Je parle* ***à mon frère*** *→ Je* ***lui*** *parle.*\n- **me, te, nous, vous** peuvent être COD ou COI.\n\nLe pronom se place **avant le verbe** : *Je ne* ***le*** *mange pas.* Au passé composé, avant l'auxiliaire : *Je* ***l'****ai vu.*"
      },
      {
        title: "Y et en",
        body: "- **y** remplace un lieu ou *à + chose* : *Tu vas* ***à Port-Louis*** *? Oui, j'****y*** *vais.*\n- **en** remplace *de + nom* ou une quantité : *Tu veux* ***du thé*** *? Oui, j'****en*** *veux. Tu as des frères ? J'****en*** *ai deux.*\n\nÀ l'impératif affirmatif, le pronom se place **après** le verbe avec un trait d'union : *Mange-****le*** *! Vas-****y*** *!*"
      }
    ],
    facts: [
      {
        name: "Pronoms COD",
        note: "le, la, l', les (me, te, nous, vous)."
      },
      {
        name: "Pronoms COI",
        note: "lui, leur (me, te, nous, vous)."
      },
      {
        name: "y et en",
        note: "y = à + lieu/chose ; en = de + nom ou quantité."
      }
    ],
    quiz: [
      {
        q: "Je donne le livre à Paul → Je ___ donne le livre.",
        options: [
          "le",
          "lui",
          "leur",
          "y"
        ],
        answer: 1,
        why: "À Paul = COI singulier : lui."
      },
      {
        q: "Tu manges des fruits ? Oui, j'___ mange.",
        options: [
          "y",
          "les",
          "en",
          "lui"
        ],
        answer: 2,
        why: "Des fruits = de + nom : en."
      },
      {
        q: "Elle a vu ses amies → Elle ___ a vues.",
        options: [
          "les",
          "leur",
          "lui",
          "en"
        ],
        answer: 0,
        why: "COD pluriel : les."
      },
      {
        q: "Tu vas au marché ? Oui, j'___ vais.",
        options: [
          "en",
          "y",
          "le",
          "lui"
        ],
        answer: 1,
        why: "Un lieu : y."
      }
    ],
    written: {
      prompt: "Réponds à ces questions en remplaçant les mots soulignés par un pronom : 1) Tu as fini tes devoirs ? 2) Tu téléphones à ta grand-mère ? 3) Tu vas à la plage dimanche ? 4) Tu veux du riz ? 5) Tu as écrit la lettre ? Puis écris deux phrases à l'impératif avec un pronom.",
      outline: "1) Oui, je les ai finis. 2) Oui, je lui téléphone. 3) Oui, j'y vais. 4) Oui, j'en veux. 5) Oui, je l'ai écrite. Impératif : pronom après le verbe avec trait d'union (Fais-le ! Vas-y !)."
    },
    cards: [
      [
        "Je parle à mes parents → ?",
        "Je leur parle."
      ],
      [
        "Place du pronom au passé composé",
        "Avant l'auxiliaire : Je l'ai vu."
      ],
      [
        "Quand utilise-t-on « en » ?",
        "Pour remplacer de + nom ou une quantité."
      ]
    ]
  },
  {
    id: "subjonctif-intro",
    grade: 9,
    title: "Découvrir le subjonctif",
    summary: "Former le subjonctif présent et savoir l'employer après les verbes de volonté, de sentiment et certaines conjonctions.",
    sections: [
      {
        title: "Former le subjonctif présent",
        body: "Le **subjonctif** est le mode de ce qui est **souhaité, ordonné, craint ou possible** : l'action n'est pas présentée comme un fait certain.\n\n**Formation des verbes réguliers** : on part du radical de la 3e personne du pluriel du présent (*ils finissent* → *finiss-*) et on ajoute **-e, -es, -e, -ions, -iez, -ent**.\n\n| | parler | finir | prendre |\n|---|---|---|---|\n| que je | parle | finisse | prenne |\n| que tu | parles | finisses | prennes |\n| qu'il / elle | parle | finisse | prenne |\n| que nous | parlions | finissions | prenions |\n| que vous | parliez | finissiez | preniez |\n| qu'ils / elles | parlent | finissent | prennent |\n\n**Verbes irréguliers à connaître par cœur** :\n\n- être : *que je sois, que nous soyons*\n- avoir : *que j'aie, qu'il ait, que nous ayons*\n- aller : *que j'aille, que nous allions*\n- faire : *que je fasse* ; pouvoir : *que je puisse* ; savoir : *que je sache* ; vouloir : *que je veuille*"
      },
      {
        title: "Quand employer le subjonctif ?",
        body: "On emploie le subjonctif dans une proposition introduite par **que** après :\n\n- un verbe de **volonté** ou d'**obligation** : *Je veux que tu **viennes**. Il faut que nous **partions**.*\n- un verbe de **sentiment** : *Je suis content que Leena **soit** là. Nous avons peur qu'il **pleuve**.*\n- un verbe de **doute** : *Je doute qu'il **puisse** venir.*\n- certaines **conjonctions** : *bien que, pour que, avant que, afin que, à condition que, sans que*.\n  *Ravi révise **pour qu'**il **réussisse** son examen.*\n\n**Attention** : après *espérer* et *penser* à la forme affirmative, on emploie l'**indicatif** : *J'espère qu'il **viendra**. Je pense qu'elle **a** raison.*\n\n**Astuce** : pour vérifier si un verbe est au subjonctif, remplace-le par *faire* : *Il faut que tu fasses…* → on entend le subjonctif."
      }
    ],
    facts: [
      {
        name: "Subjonctif",
        note: "Mode de ce qui est voulu, souhaité, craint ou douteux ; toujours introduit par « que »."
      },
      {
        name: "Terminaisons",
        note: "-e, -es, -e, -ions, -iez, -ent, ajoutées au radical de « ils » au présent."
      },
      {
        name: "Déclencheurs",
        note: "Il faut que, vouloir que, avoir peur que, douter que, bien que, pour que, avant que."
      },
      {
        name: "Exception",
        note: "Après « espérer que » et « penser que » (affirmatifs), on emploie l'indicatif."
      }
    ],
    quiz: [
      {
        q: "Complète : Il faut que tu ___ tes devoirs.",
        options: [
          "fais",
          "fasses",
          "feras",
          "faisais"
        ],
        answer: 1,
        why: "« Il faut que » exige le subjonctif : que tu fasses."
      },
      {
        q: "Complète : J'espère qu'il ___ beau demain.",
        options: [
          "fera",
          "fasse",
          "fit",
          "faisant"
        ],
        answer: 0,
        why: "Après « espérer que » à l'affirmatif, on emploie l'indicatif."
      },
      {
        q: "Quel est le subjonctif de « être » à « nous » ?",
        options: [
          "que nous sommes",
          "que nous serons",
          "que nous soyons",
          "que nous étions"
        ],
        answer: 2,
        why: "Être est irrégulier : que nous soyons."
      },
      {
        q: "Quelle conjonction est suivie du subjonctif ?",
        options: [
          "parce que",
          "pendant que",
          "après que",
          "bien que"
        ],
        answer: 3,
        why: "« Bien que » exprime la concession et se construit avec le subjonctif."
      }
    ],
    written: {
      prompt: "Ta classe prépare une sortie au Jardin de Pamplemousses. Écris six consignes que le professeur donne aux élèves en commençant par « Il faut que… », « Je veux que… » ou « Je souhaite que… ». Utilise au moins trois verbes irréguliers (être, avoir, aller, faire, pouvoir).",
      outline: "Six phrases correctes avec une expression de volonté ou d'obligation + que + subjonctif ; au moins trois verbes irréguliers bien conjugués (soyez, ayez, alliez, fassiez, puissiez) ; accords sujet-verbe justes ; consignes adaptées au contexte de la sortie."
    },
    cards: [
      [
        "Subjonctif de « avoir », il ?",
        "Qu'il ait."
      ],
      [
        "Subjonctif de « aller », je ?",
        "Que j'aille."
      ],
      [
        "Il faut que + … ?",
        "Subjonctif."
      ],
      [
        "J'espère que + … ?",
        "Indicatif."
      ]
    ]
  },
  {
    id: "discours-rapporte",
    grade: 9,
    title: "Le discours direct et indirect",
    summary: "Rapporter les paroles de quelqu'un en passant du discours direct au discours indirect sans erreur de temps, de pronoms ni de repères.",
    sections: [
      {
        title: "Le discours direct",
        body: "Au **discours direct**, on rapporte les paroles **telles qu'elles ont été prononcées**.\n\n- On utilise les **deux-points** et les **guillemets** (ou des tirets dans un dialogue).\n- Un **verbe de parole** introduit ou suit les paroles : *dire, répondre, demander, s'écrier, murmurer, affirmer*.\n- Quand le verbe est après les paroles, le sujet est **inversé** : *« J'arrive », **dit Zoé**.*\n\n*Kavi a demandé : « Est-ce que tu viens à la plage demain ? »*\n\nLe discours direct rend un récit **vivant** ; varier les verbes de parole montre le ton du personnage (*chuchoter, protester, hurler*)."
      },
      {
        title: "Le discours indirect",
        body: "Au **discours indirect**, les paroles sont **intégrées** dans le récit, dans une proposition subordonnée. Il n'y a plus de guillemets.\n\n**Ce qui change** :\n\n1. **Les pronoms et possessifs** : *je* → *il/elle* ; *mon* → *son*.\n2. **Le mot de liaison** : affirmation → **que** ; question fermée → **si** ; question ouverte → **où, quand, comment, pourquoi** ; *qu'est-ce que* → **ce que**.\n3. **Les temps**, si le verbe introducteur est au passé :\n\n| Direct | Indirect |\n|---|---|\n| présent | imparfait |\n| passé composé | plus-que-parfait |\n| futur | conditionnel présent |\n\n4. **Les repères** : *aujourd'hui* → *ce jour-là* ; *demain* → *le lendemain* ; *hier* → *la veille* ; *ici* → *là*.\n\n**Exemple** : *Kavi a demandé : « Est-ce que tu viens à la plage demain ? »* → *Kavi a demandé **si** je **venais** à la plage **le lendemain**.*"
      }
    ],
    facts: [
      {
        name: "Discours direct",
        note: "Paroles citées telles quelles, avec deux-points et guillemets."
      },
      {
        name: "Discours indirect",
        note: "Paroles intégrées dans une subordonnée introduite par que, si, où, ce que…, sans guillemets."
      },
      {
        name: "Concordance des temps",
        note: "Verbe introducteur au passé : présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel."
      },
      {
        name: "Repères de temps",
        note: "Demain → le lendemain ; hier → la veille ; aujourd'hui → ce jour-là."
      }
    ],
    quiz: [
      {
        q: "Mila a dit : « Je suis fatiguée. » Au discours indirect :",
        options: [
          "Mila a dit qu'elle est fatiguée.",
          "Mila a dit que je suis fatiguée.",
          "Mila a dit qu'elle était fatiguée.",
          "Mila a dit si elle était fatiguée."
        ],
        answer: 2,
        why: "Je → elle, et le présent devient imparfait après un verbe au passé."
      },
      {
        q: "Pour rapporter une question fermée (réponse oui/non), on utilise :",
        options: [
          "si",
          "que",
          "ce que",
          "quoi"
        ],
        answer: 0,
        why: "Une question fermée devient « si » au discours indirect."
      },
      {
        q: "« demain » devient au discours indirect :",
        options: [
          "la veille",
          "le lendemain",
          "ce jour-là",
          "hier"
        ],
        answer: 1,
        why: "Le jour d'après, vu du passé, est « le lendemain »."
      },
      {
        q: "Jean a dit : « Je partirai. » →",
        options: [
          "Jean a dit qu'il partira.",
          "Jean a dit qu'il partait.",
          "Jean a dit qu'il était parti.",
          "Jean a dit qu'il partirait."
        ],
        answer: 3,
        why: "Le futur devient conditionnel présent après un verbe au passé."
      }
    ],
    written: {
      prompt: "Transforme ce dialogue au discours indirect, en commençant chaque phrase par un verbe de parole au passé.\n\nPriya a dit : « Je vais à Grand-Baie aujourd'hui. »\nSa mère a demandé : « Avec qui pars-tu ? »\nPriya a répondu : « Mes amies m'ont invitée et nous rentrerons demain. »",
      outline: "Priya a dit qu'elle allait à Grand-Baie ce jour-là. Sa mère lui a demandé avec qui elle partait. Priya a répondu que ses amies l'avaient invitée et qu'elles rentreraient le lendemain. Points : pronoms et possessifs (je → elle, mes → ses), mots de liaison (que, avec qui), temps (imparfait, plus-que-parfait, conditionnel), repères (ce jour-là, le lendemain), pas de guillemets."
    },
    cards: [
      [
        "Discours indirect : « qu'est-ce que » devient… ?",
        "Ce que."
      ],
      [
        "Passé composé au direct → … à l'indirect ?",
        "Plus-que-parfait."
      ],
      [
        "« hier » au discours indirect ?",
        "La veille."
      ]
    ]
  },
  {
    id: "resume-g9",
    grade: 9,
    title: "Résumer un texte",
    summary: "Réduire un texte au quart ou au tiers de sa longueur en gardant ses idées essentielles, dans l'ordre et avec ses propres mots.",
    sections: [
      {
        title: "Les règles du résumé",
        body: "**Résumer**, c'est réduire un texte en gardant **l'essentiel** de son sens.\n\nUn bon résumé :\n\n- respecte **l'ordre des idées** du texte ;\n- garde le **point de vue** de l'auteur (on ne donne pas son avis) ;\n- n'ajoute **aucune idée nouvelle** ;\n- est écrit avec **ses propres mots** (on évite de recopier des phrases entières) ;\n- respecte le **nombre de mots** demandé (souvent avec une marge de 10 %).\n\nOn **supprime** : les exemples secondaires, les répétitions, les anecdotes, les chiffres de détail.\nOn **garde** : la thèse, les arguments principaux, la conclusion, et les **liens logiques** entre eux.\n\n**Calcul** : un texte de 400 mots à résumer au quart donne **100 mots**, donc entre 90 et 110 mots."
      },
      {
        title: "La méthode en quatre étapes",
        body: "1. **Lire** le texte deux fois. Trouver le thème et l'idée principale.\n2. **Repérer** les paragraphes et souligner, dans chacun, l'idée clé. Entourer les connecteurs (*mais, donc, en effet*).\n3. **Reformuler** chaque idée clé en une phrase courte avec ses mots. On remplace une énumération par un mot général : *les tortues, les dauphins et les poissons-perroquets* → *la faune marine*.\n4. **Rédiger** un texte suivi avec des connecteurs, puis **compter** les mots.\n\n**Exemple** :\n*Texte* : « Chaque week-end, des centaines de familles se rendent à la plage de Flic en Flac. Elles y laissent souvent bouteilles, sacs et emballages, qui finissent dans le lagon et menacent les coraux. »\n*Résumé* : *Les visiteurs nombreux du week-end polluent la plage, ce qui menace le lagon.*"
      }
    ],
    facts: [
      {
        name: "Résumé",
        note: "Texte réduit qui garde l'essentiel, dans l'ordre, sans avis personnel ni idée nouvelle."
      },
      {
        name: "Longueur",
        note: "Respecter le nombre de mots demandé, à environ 10 % près."
      },
      {
        name: "Généralisation",
        note: "Remplacer une liste par un mot englobant : pommes, mangues, litchis → fruits."
      },
      {
        name: "Énonciation",
        note: "Garder le point de vue de l'auteur ; ne pas écrire « l'auteur dit que »."
      }
    ],
    quiz: [
      {
        q: "Un texte de 360 mots doit être résumé au tiers. Combien de mots environ ?",
        options: [
          "90",
          "120",
          "180",
          "240"
        ],
        answer: 1,
        why: "360 ÷ 3 = 120 mots."
      },
      {
        q: "Dans un résumé, on peut :",
        options: [
          "donner son opinion",
          "ajouter un exemple",
          "changer l'ordre des idées",
          "reformuler avec ses mots"
        ],
        answer: 3,
        why: "Le résumé reformule ; il ne juge pas et ne modifie ni l'ordre ni le contenu."
      },
      {
        q: "« Les letchis, les mangues et les ananas » peut devenir :",
        options: [
          "les fruits",
          "les légumes",
          "les produits",
          "les arbres"
        ],
        answer: 0,
        why: "Le mot général qui couvre les trois est « fruits »."
      },
      {
        q: "Que supprime-t-on en priorité ?",
        options: [
          "la thèse",
          "la conclusion",
          "les exemples secondaires",
          "les connecteurs logiques"
        ],
        answer: 2,
        why: "Les exemples de détail ne sont pas essentiels au sens."
      }
    ],
    written: {
      prompt: "Résume en 60 mots environ (entre 54 et 66) le texte suivant :\n\n« Le Metro Express a changé les habitudes de nombreux Mauriciens. Autrefois, il fallait parfois plus d'une heure pour aller de Curepipe à Port-Louis aux heures de pointe, coincé dans les embouteillages. Aujourd'hui, le tram relie les villes du plateau à la capitale de façon régulière. Il est électrique, ce qui réduit la pollution de l'air. Cependant, certains habitants regrettent les travaux qui ont duré longtemps et les commerces gênés pendant le chantier. Malgré ces difficultés, beaucoup pensent que ce moyen de transport moderne est une chance pour l'avenir de l'île. »",
      outline: "Idées dans l'ordre : 1) le Metro Express a changé les déplacements ; 2) avant : trajets longs à cause des embouteillages ; 3) aujourd'hui : liaison régulière entre le plateau et la capitale ; 4) il est électrique, donc moins polluant ; 5) inconvénients : longs travaux, commerces gênés ; 6) conclusion : globalement une chance pour l'avenir. Reformulation personnelle, connecteurs (cependant, malgré), pas d'avis personnel, 54 à 66 mots, nombre de mots indiqué."
    },
    cards: [
      [
        "Trois choses interdites dans un résumé ?",
        "Donner son avis, ajouter une idée, changer l'ordre."
      ],
      [
        "Résumer au quart un texte de 500 mots ?",
        "Environ 125 mots."
      ],
      [
        "Que garder absolument ?",
        "L'idée principale, les arguments essentiels et les liens logiques."
      ]
    ]
  },
  {
    id: "argumenter",
    grade: 9,
    title: "Le texte argumentatif",
    summary: "How to present an opinion in French with arguments, examples and connectors.",
    sections: [
      {
        title: "La structure",
        body: "1. **Introduction** : présente le sujet et ta position.\n2. **Développement** : deux ou trois **arguments**, chacun dans un paragraphe, avec un **exemple**.\n3. **Conclusion** : résume et ouvre sur une idée nouvelle.\n\nExprimer son opinion : *Je pense que..., À mon avis..., Il me semble que..., Je suis convaincu(e) que...*"
      },
      {
        title: "Les connecteurs logiques",
        body: "- **Ajouter** : d'abord, ensuite, de plus, en outre, enfin\n- **Opposer** : mais, cependant, pourtant, en revanche, au contraire\n- **Expliquer** : car, parce que, en effet\n- **Conclure** : donc, ainsi, en conclusion, pour conclure\n- **Illustrer** : par exemple, notamment, comme\n\n*Le sport est essentiel* ***car*** *il garde le corps en forme.* ***Par exemple****, nager régulièrement renforce le cœur.* ***Cependant****, il faut éviter les excès.*"
      }
    ],
    facts: [
      {
        name: "Structure argumentative",
        note: "Introduction, arguments avec exemples, conclusion."
      },
      {
        name: "Connecteurs d'opposition",
        note: "mais, cependant, pourtant, en revanche."
      },
      {
        name: "Exprimer son opinion",
        note: "Je pense que, à mon avis, il me semble que."
      }
    ],
    quiz: [
      {
        q: "Quel connecteur exprime une opposition ?",
        options: [
          "de plus",
          "cependant",
          "donc",
          "par exemple"
        ],
        answer: 1,
        why: "Cependant oppose deux idées."
      },
      {
        q: "« En effet » sert à :",
        options: [
          "conclure",
          "expliquer",
          "ajouter",
          "illustrer"
        ],
        answer: 1,
        why: "En effet introduit une explication."
      },
      {
        q: "Où donne-t-on sa position ?",
        options: [
          "Seulement à la fin",
          "Dès l'introduction",
          "Jamais",
          "Dans les exemples"
        ],
        answer: 1,
        why: "L'introduction présente le sujet et la position."
      },
      {
        q: "Quel connecteur sert à conclure ?",
        options: [
          "ensuite",
          "pourtant",
          "ainsi",
          "car"
        ],
        answer: 2,
        why: "Ainsi peut introduire une conclusion."
      }
    ],
    written: {
      prompt: "« Les élèves devraient-ils avoir un téléphone portable à l'école ? » Écris un texte argumentatif de 150 mots en donnant ton avis avec deux arguments et des exemples.",
      outline: "Introduction avec position claire; deux arguments en paragraphes avec exemples; au moins quatre connecteurs variés; conclusion; langue globalement correcte."
    },
    cards: [
      [
        "Trois connecteurs pour ajouter",
        "de plus, en outre, ensuite"
      ],
      [
        "Trois façons de donner son avis",
        "Je pense que, à mon avis, il me semble que"
      ],
      [
        "Rôle de la conclusion",
        "Résumer et ouvrir sur une idée nouvelle."
      ]
    ]
  },
  {
    id: "connecteurs",
    grade: 9,
    title: "Les connecteurs logiques",
    summary: "Choisir le bon connecteur pour exprimer la cause, la conséquence, l'opposition, l'addition et le but dans un texte organisé.",
    sections: [
      {
        title: "Les grandes relations logiques",
        body: "Les **connecteurs logiques** (ou mots de liaison) relient les idées et montrent leur **relation**.\n\n| Relation | Connecteurs |\n|---|---|\n| **Addition** | et, de plus, en outre, par ailleurs, également |\n| **Cause** | car, parce que, puisque, en effet, grâce à, à cause de |\n| **Conséquence** | donc, ainsi, c'est pourquoi, par conséquent, si bien que |\n| **Opposition / concession** | mais, cependant, pourtant, toutefois, en revanche, bien que, malgré |\n| **But** | pour, afin de, pour que, afin que |\n| **Illustration** | par exemple, notamment, ainsi |\n| **Conclusion** | enfin, en conclusion, en somme, finalement |\n\n**Attention** : *grâce à* introduit une cause **positive**, *à cause de* une cause **négative** :\n*Grâce au tram, Leena arrive à l'heure. À cause des pluies, la route est inondée.*"
      },
      {
        title: "Bien les utiliser",
        body: "- **Cause ou conséquence ?** *Il a plu, **donc** le match est annulé* (conséquence). *Le match est annulé **car** il a plu* (cause). La même idée change de sens selon le connecteur.\n- **Construction** : *malgré* + nom (*malgré la pluie*) ; *bien que* + subjonctif (*bien qu'il pleuve*) ; *afin de* + infinitif ; *afin que* + subjonctif.\n- **Ponctuation** : *cependant, en effet, par conséquent* en début de phrase sont suivis d'une **virgule**.\n- **Variété** : ne pas répéter *et* ou *mais* ; dans une rédaction, chaque paragraphe commence souvent par un connecteur d'organisation : *d'abord, ensuite, de plus, enfin*.\n\n**Exemple de paragraphe** :\n*Le tourisme est essentiel pour Maurice. **En effet**, il fait vivre des milliers de familles. **Cependant**, il peut abîmer les lagons. **C'est pourquoi** il faut le gérer avec soin.*"
      }
    ],
    facts: [
      {
        name: "Cause",
        note: "car, parce que, puisque, en effet, grâce à (positif), à cause de (négatif)."
      },
      {
        name: "Conséquence",
        note: "donc, ainsi, c'est pourquoi, par conséquent, si bien que."
      },
      {
        name: "Opposition",
        note: "mais, cependant, pourtant, toutefois, en revanche ; malgré + nom ; bien que + subjonctif."
      },
      {
        name: "But",
        note: "pour / afin de + infinitif ; pour que / afin que + subjonctif."
      }
    ],
    quiz: [
      {
        q: "« Il fait chaud, ___ nous allons nous baigner. »",
        options: [
          "car",
          "donc",
          "pourtant",
          "bien que"
        ],
        answer: 1,
        why: "Aller se baigner est la conséquence de la chaleur."
      },
      {
        q: "Quel connecteur exprime l'opposition ?",
        options: [
          "en effet",
          "ainsi",
          "par exemple",
          "toutefois"
        ],
        answer: 3,
        why: "« Toutefois » marque une opposition ou une restriction."
      },
      {
        q: "« ___ la pluie, la fête a eu lieu. »",
        options: [
          "Malgré",
          "Bien que",
          "Parce que",
          "Afin de"
        ],
        answer: 0,
        why: "« Malgré » se construit avec un nom : malgré la pluie."
      },
      {
        q: "« Zoé travaille ___ réussir. » Le connecteur de but est :",
        options: [
          "car",
          "donc",
          "afin de",
          "pourtant"
        ],
        answer: 2,
        why: "« Afin de » + infinitif exprime le but."
      }
    ],
    written: {
      prompt: "Écris un paragraphe argumenté de 100 à 120 mots sur le sujet : « Faut-il interdire les téléphones portables au collège ? ». Utilise au moins six connecteurs différents, dont un de cause, un de conséquence, un d'opposition et un de conclusion. Souligne-les.",
      outline: "Paragraphe cohérent avec une opinion claire ; au moins six connecteurs différents, soulignés et bien employés (ex. en effet, car, donc, c'est pourquoi, cependant, enfin) ; constructions correctes (malgré + nom, bien que + subjonctif) ; virgules après les connecteurs en tête de phrase ; 100 à 120 mots ; orthographe soignée."
    },
    cards: [
      [
        "Grâce à ou à cause de : cause négative ?",
        "À cause de."
      ],
      [
        "Bien que + … ?",
        "Subjonctif."
      ],
      [
        "Trois connecteurs de conséquence ?",
        "Donc, ainsi, par conséquent (aussi : c'est pourquoi)."
      ]
    ]
  },
  {
    id: "comprehension-g9",
    grade: 9,
    title: "Expliquer un texte",
    summary: "Répondre à des questions de compréhension en citant le texte, en analysant les procédés d'écriture et en justifiant chaque réponse.",
    sections: [
      {
        title: "Comprendre avant d'analyser",
        body: "Avant de répondre aux questions, on identifie la **situation** du texte :\n\n- **Qui** parle ? (narrateur interne ou externe, auteur, personnage)\n- **De quoi** parle-t-on ? (thème)\n- **Quel type** de texte ? narratif, descriptif, argumentatif, explicatif\n- **Quel ton** ? comique, ironique, lyrique, tragique, polémique\n\n**Trois niveaux de questions** :\n\n1. **Repérer** : l'information est écrite dans le texte. *Où se passe la scène ?*\n2. **Déduire** : il faut lire entre les lignes. *Que ressent le personnage ?*\n3. **Interpréter** : donner un sens et un avis justifié. *Pourquoi l'auteur termine-t-il ainsi ?*\n\nPour les questions de vocabulaire, on s'aide du **contexte** et de la **formation du mot** (préfixe, radical, suffixe) : *im-prévis-ible* = qu'on ne peut pas prévoir."
      },
      {
        title: "Justifier : la méthode affirmer, citer, expliquer",
        body: "Une bonne réponse suit trois temps (**A-C-E**) :\n\n1. **Affirmer** : une phrase complète qui répond.\n2. **Citer** : une courte citation entre guillemets, avec la ligne si possible.\n3. **Expliquer** : montrer comment la citation prouve l'idée, en nommant le **procédé**.\n\n**Procédés fréquents** :\n\n| Procédé | Exemple | Effet |\n|---|---|---|\n| Comparaison | *la mer brillait comme un miroir* | rend l'image visible |\n| Métaphore | *un océan de cannes* | idée d'immensité |\n| Énumération | *cris, rires, klaxons, musique* | abondance, agitation |\n| Hyperbole | *mille fois* | exagération |\n| Champ lexical | *tempête, rafale, gronder* | crée une atmosphère |\n\n**Exemple** : *Le narrateur a peur* (A) : *« mes mains tremblaient »* (C, l. 4). *Ce détail physique traduit son angoisse* (E)."
      }
    ],
    facts: [
      {
        name: "A-C-E",
        note: "Affirmer, Citer (entre guillemets), Expliquer en nommant le procédé."
      },
      {
        name: "Comparaison",
        note: "Rapproche deux éléments avec un outil : comme, tel, pareil à, ressembler à."
      },
      {
        name: "Métaphore",
        note: "Comparaison sans outil : « un océan de cannes »."
      },
      {
        name: "Champ lexical",
        note: "Ensemble de mots liés à un même thème, qui crée une atmosphère."
      }
    ],
    quiz: [
      {
        q: "« Ses yeux étaient deux étoiles » est :",
        options: [
          "une comparaison",
          "une métaphore",
          "une énumération",
          "une hyperbole"
        ],
        answer: 1,
        why: "Il n'y a pas d'outil de comparaison : c'est une métaphore."
      },
      {
        q: "Dans une réponse justifiée, la citation se met :",
        options: [
          "entre guillemets",
          "en majuscules",
          "entre parenthèses seulement",
          "à la fin du devoir"
        ],
        answer: 0,
        why: "On cite les mots exacts du texte entre guillemets."
      },
      {
        q: "« Vent, éclairs, tonnerre, pluie battante » appartiennent au champ lexical :",
        options: [
          "de la mer",
          "de la fête",
          "du jardin",
          "de la tempête"
        ],
        answer: 3,
        why: "Tous ces mots évoquent la tempête."
      },
      {
        q: "« Nous avons attendu mille ans » est :",
        options: [
          "une comparaison",
          "une litote",
          "une hyperbole",
          "une personnification"
        ],
        answer: 2,
        why: "C'est une exagération volontaire : une hyperbole."
      }
    ],
    written: {
      prompt: "Lis cet extrait puis réponds : « Le cyclone arriva dans la nuit. Le vent hurlait contre les tôles, les filaos pliaient comme des roseaux, et la pluie frappait les vitres de mille poings furieux. Blottie contre sa grand-mère, Mila n'osait plus respirer. »\n1) Relève le champ lexical dominant. 2) Identifie une comparaison et une personnification, et explique leur effet. 3) Que ressent Mila ? Justifie avec la méthode A-C-E.",
      outline: "1) Champ lexical de la tempête / du cyclone : cyclone, vent, hurlait, pluie, frappait. 2) Comparaison : « pliaient comme des roseaux » (montre la force du vent) ; personnification : « le vent hurlait » ou « la pluie frappait… de mille poings furieux » (rend la tempête menaçante, presque vivante) ; « mille » est aussi une hyperbole. 3) Mila a peur (A) : « blottie contre sa grand-mère », « n'osait plus respirer » (C) ; elle cherche protection et reste immobile, signe de sa terreur (E)."
    },
    cards: [
      [
        "Comparaison ou métaphore : « fort comme un lion » ?",
        "Comparaison (outil « comme »)."
      ],
      [
        "Que signifie A-C-E ?",
        "Affirmer, citer, expliquer."
      ],
      [
        "Qu'est-ce qu'une personnification ?",
        "Donner des traits humains à une chose ou un animal."
      ]
    ]
  },
  {
    id: "lettre-g9",
    grade: 9,
    title: "La lettre formelle et la lettre de réclamation",
    summary: "Rédiger une lettre formelle bien présentée et une lettre de réclamation polie, précise et efficace.",
    sections: [
      {
        title: "La présentation d'une lettre formelle",
        body: "Une **lettre formelle** s'adresse à une personne qu'on ne connaît pas ou à une institution. Elle respecte une **mise en page** précise :\n\n1. **Expéditeur** (en haut à gauche) : nom, adresse.\n2. **Destinataire** (à droite, plus bas) : nom ou fonction, organisme, adresse.\n3. **Lieu et date** : *Rose-Hill, le 12 mars 2026*.\n4. **Objet** : le sujet en quelques mots : *Objet : réclamation pour un colis abîmé*.\n5. **Formule d'appel** : *Madame, Monsieur,*\n6. **Corps** de la lettre en paragraphes.\n7. **Formule de politesse** : *Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.*\n8. **Signature** et nom.\n\nOn **vouvoie** toujours le destinataire, on évite le langage familier et les abréviations."
      },
      {
        title: "La lettre de réclamation",
        body: "La **réclamation** sert à se plaindre d'un problème et à demander une **solution**. Elle reste **ferme mais polie**.\n\n**Plan en trois paragraphes** :\n\n1. **Les faits** : quoi, quand, où, avec des précisions vérifiables (date, numéro de commande, prix). *Le 2 mars, je me suis procuré dans votre magasin de Quatre-Bornes un ventilateur à Rs 3 500 (facture n° 2041).*\n2. **Le problème** et ses conséquences : *Dès la première utilisation, l'appareil a cessé de fonctionner.*\n3. **La demande** précise : remboursement, échange, réparation, avec un délai raisonnable. *Je vous serais reconnaissant(e) de bien vouloir me rembourser dans un délai de quinze jours.*\n\n**Outils utiles** : le **conditionnel de politesse** (*je souhaiterais, pourriez-vous*), les connecteurs (*or, de plus, par conséquent*), et des **pièces jointes** mentionnées (*copie de la facture*).\n\n**À éviter** : les menaces, l'ironie, les points d'exclamation en série."
      }
    ],
    facts: [
      {
        name: "Objet",
        note: "Ligne qui annonce le sujet de la lettre en quelques mots."
      },
      {
        name: "Formule d'appel",
        note: "« Madame, Monsieur, » quand on ne connaît pas le nom du destinataire."
      },
      {
        name: "Formule de politesse",
        note: "« Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées. »"
      },
      {
        name: "Plan de réclamation",
        note: "1) les faits précis ; 2) le problème et ses conséquences ; 3) la demande et le délai."
      }
    ],
    quiz: [
      {
        q: "Où place-t-on l'adresse de l'expéditeur ?",
        options: [
          "En bas à droite",
          "Après la signature",
          "En haut à gauche",
          "Dans l'objet"
        ],
        answer: 2,
        why: "Les coordonnées de l'expéditeur figurent en haut à gauche."
      },
      {
        q: "Quelle formule convient à une lettre formelle ?",
        options: [
          "Salut !",
          "Madame, Monsieur,",
          "Cher copain,",
          "Coucou,"
        ],
        answer: 1,
        why: "C'est la formule d'appel neutre et polie."
      },
      {
        q: "Quel temps rend une demande plus polie ?",
        options: [
          "l'impératif",
          "le passé simple",
          "le futur",
          "le conditionnel"
        ],
        answer: 3,
        why: "« Je souhaiterais », « pourriez-vous » adoucissent la demande."
      },
      {
        q: "Dans une réclamation, le dernier paragraphe présente :",
        options: [
          "la demande précise",
          "le récit des faits",
          "une menace",
          "une blague"
        ],
        answer: 0,
        why: "On finit par ce que l'on attend : remboursement, échange, délai."
      }
    ],
    written: {
      prompt: "Tu as commandé en ligne une paire de chaussures de sport à Rs 2 800. Tu as reçu une pointure différente et le colis est arrivé avec dix jours de retard. Écris une lettre de réclamation (150 à 180 mots) au service client du magasin, à Port-Louis.",
      outline: "Mise en page complète (expéditeur, destinataire, lieu et date, objet, formule d'appel, formule de politesse, signature). Paragraphe 1 : faits précis (date de commande, article, prix Rs 2 800, numéro de commande). Paragraphe 2 : problèmes (mauvaise pointure, retard de dix jours) et conséquences. Paragraphe 3 : demande claire (échange ou remboursement) avec délai, mention de pièces jointes. Ton ferme et poli, vouvoiement, conditionnel de politesse, 150 à 180 mots."
    },
    cards: [
      [
        "Quatre éléments en haut d'une lettre formelle ?",
        "Expéditeur, destinataire, lieu et date, objet."
      ],
      [
        "Plan d'une réclamation ?",
        "Faits, problème, demande."
      ],
      [
        "Ton d'une réclamation ?",
        "Ferme mais poli."
      ]
    ]
  },
  {
    id: "nouvelle-g9",
    grade: 9,
    title: "Lire une nouvelle",
    summary: "Reconnaître les caractéristiques de la nouvelle, analyser son schéma narratif et sa chute, et étudier le point de vue du narrateur.",
    sections: [
      {
        title: "Qu'est-ce qu'une nouvelle ?",
        body: "La **nouvelle** est un **récit court**, qu'on peut lire d'une traite. Elle se distingue du roman par :\n\n- **peu de personnages** et souvent un seul lieu ;\n- une **action resserrée**, parfois un seul événement ;\n- une **chute** : une fin rapide et souvent **surprenante** qui éclaire tout le texte.\n\n**Genres de nouvelles** : réaliste (la vie quotidienne), fantastique (un événement étrange qu'on ne sait pas expliquer), policière, de science-fiction.\n\n**Le schéma narratif** organise l'histoire :\n\n1. **Situation initiale** : personnages, lieu, époque.\n2. **Élément perturbateur** : ce qui déclenche l'action.\n3. **Péripéties** : les actions et obstacles.\n4. **Élément de résolution**.\n5. **Situation finale** (dans la nouvelle, souvent la chute)."
      },
      {
        title: "Le narrateur et le point de vue",
        body: "Le **narrateur** est celui qui raconte ; ce n'est pas forcément l'auteur.\n\n- **Narrateur interne** : il est un personnage et dit **je**. Le lecteur ne sait que ce que ce personnage sait.\n- **Narrateur externe** : il raconte à la **3e personne**.\n\n**Les points de vue** (ou focalisations) :\n\n| Point de vue | Ce que sait le lecteur |\n|---|---|\n| **Omniscient** | tout : pensées de tous les personnages, passé, avenir |\n| **Interne** | ce que voit et pense un seul personnage |\n| **Externe** | seulement ce qu'un témoin verrait, sans les pensées |\n\nLe point de vue interne crée le **suspense** : on découvre la chute en même temps que le personnage.\n\n**Les temps du récit** : le **passé simple** pour les actions de premier plan (*il ouvrit la porte*), l'**imparfait** pour le décor et les habitudes (*la pluie tombait*)."
      }
    ],
    facts: [
      {
        name: "Nouvelle",
        note: "Récit court, peu de personnages, action resserrée, souvent une chute surprenante."
      },
      {
        name: "Schéma narratif",
        note: "Situation initiale, élément perturbateur, péripéties, résolution, situation finale."
      },
      {
        name: "Chute",
        note: "Fin brève et inattendue qui oblige à relire l'histoire autrement."
      },
      {
        name: "Points de vue",
        note: "Omniscient (tout), interne (un personnage), externe (un témoin)."
      }
    ],
    quiz: [
      {
        q: "Ce qui déclenche l'action s'appelle :",
        options: [
          "la situation initiale",
          "l'élément perturbateur",
          "la chute",
          "la péripétie finale"
        ],
        answer: 1,
        why: "L'élément perturbateur rompt l'équilibre de départ."
      },
      {
        q: "Un narrateur qui connaît les pensées de tous les personnages adopte le point de vue :",
        options: [
          "interne",
          "externe",
          "omniscient",
          "dramatique"
        ],
        answer: 2,
        why: "Le narrateur omniscient sait tout."
      },
      {
        q: "Quel temps sert au décor dans un récit au passé ?",
        options: [
          "l'imparfait",
          "le passé simple",
          "le futur",
          "le subjonctif"
        ],
        answer: 0,
        why: "L'imparfait décrit le décor et les actions qui durent."
      },
      {
        q: "La fin surprenante d'une nouvelle s'appelle :",
        options: [
          "l'incipit",
          "le dénouement heureux",
          "l'épilogue",
          "la chute"
        ],
        answer: 3,
        why: "La chute est typique de la nouvelle."
      }
    ],
    written: {
      prompt: "Écris le début d'une nouvelle réaliste (environ 150 mots) qui se passe au marché de Port-Louis, avec un narrateur interne. Ton texte doit contenir la situation initiale et l'élément perturbateur. Puis, en deux phrases, imagine la chute de ton histoire.",
      outline: "Narrateur interne cohérent (je) ; situation initiale claire (qui, où, quand) avec description du marché ; élément perturbateur net introduit par un connecteur (soudain, un jour, mais) ; passé simple pour les actions et imparfait pour le décor, bien employés ; environ 150 mots ; chute en deux phrases surprenante mais logique."
    },
    cards: [
      [
        "Narrateur qui dit « je » ?",
        "Narrateur interne."
      ],
      [
        "Passé simple ou imparfait pour une action soudaine ?",
        "Passé simple."
      ],
      [
        "Deux différences entre nouvelle et roman ?",
        "Plus courte ; peu de personnages ; souvent une chute."
      ]
    ]
  },
  {
    id: "poesie-g9",
    grade: 9,
    title: "La poésie : images et sonorités",
    summary: "Analyser un poème : vers, strophes, rimes, rythme, sonorités et images poétiques, pour expliquer ce qu'il fait ressentir.",
    sections: [
      {
        title: "La forme du poème",
        body: "- Un **vers** est une ligne de poème ; une **strophe** est un groupe de vers (quatrain = 4 vers, tercet = 3).\n- On compte les **syllabes** d'un vers : 12 syllabes = **alexandrin**, 10 = décasyllabe, 8 = octosyllabe. Le **e muet** se prononce devant une consonne, pas devant une voyelle ni en fin de vers.\n- **Disposition des rimes** :\n\n| Nom | Schéma |\n|---|---|\n| Rimes plates (suivies) | AABB |\n| Rimes croisées | ABAB |\n| Rimes embrassées | ABBA |\n\n- Le **sonnet** : deux quatrains et deux tercets (14 vers).\n- Le **vers libre** n'a ni rime ni nombre fixe de syllabes ; le rythme vient de la longueur des lignes et des retours à la ligne.\n\n**Exemple de décompte** : *Le / so / leil / se / cou / che / sur / le / la / gon / tout / bleu* = **12 syllabes**, un alexandrin. Le e de « couche » se prononce car il est suivi d'une consonne (« sur »)."
      },
      {
        title: "Images et sonorités",
        body: "**Les images** :\n\n- **Comparaison** (avec un outil) : *la mer, comme un drap de soie*.\n- **Métaphore** (sans outil) : *la mer, drap de soie*.\n- **Personnification** : *les vagues chantent*.\n\n**Les sonorités** :\n\n- **Allitération** : répétition d'une **consonne** : *Pour qui sont ces serpents qui sifflent sur vos têtes ?* (son [s] : le sifflement).\n- **Assonance** : répétition d'une **voyelle** : *Tout m'afflige et me nuit et conspire à me nuire* (son [i] : la plainte).\n- **Anaphore** : répétition d'un mot en début de vers, qui insiste.\n- **Enjambement** : la phrase continue sur le vers suivant, ce qui crée un effet de mouvement.\n\n**Pour analyser** : repérer le procédé, le nommer, puis dire l'**effet** (une impression de douceur, de violence, de mélancolie…). Un procédé sans effet expliqué ne rapporte pas de point."
      }
    ],
    facts: [
      {
        name: "Alexandrin",
        note: "Vers de 12 syllabes."
      },
      {
        name: "Rimes",
        note: "Plates AABB, croisées ABAB, embrassées ABBA."
      },
      {
        name: "Allitération / assonance",
        note: "Répétition d'un son consonne / d'un son voyelle."
      },
      {
        name: "Sonnet",
        note: "14 vers : deux quatrains puis deux tercets."
      }
    ],
    quiz: [
      {
        q: "Un vers de 12 syllabes s'appelle :",
        options: [
          "un octosyllabe",
          "un décasyllabe",
          "un sonnet",
          "un alexandrin"
        ],
        answer: 3,
        why: "L'alexandrin compte 12 syllabes."
      },
      {
        q: "Le schéma ABBA correspond aux rimes :",
        options: [
          "embrassées",
          "croisées",
          "plates",
          "libres"
        ],
        answer: 0,
        why: "Les rimes B sont « embrassées » par les rimes A."
      },
      {
        q: "« Les vagues chantent » est :",
        options: [
          "une comparaison",
          "une personnification",
          "une allitération",
          "une anaphore"
        ],
        answer: 1,
        why: "Les vagues reçoivent une action humaine."
      },
      {
        q: "La répétition du son [r] dans un vers est :",
        options: [
          "une assonance",
          "une rime",
          "une allitération",
          "un enjambement"
        ],
        answer: 2,
        why: "[r] est une consonne : allitération."
      }
    ],
    written: {
      prompt: "Écris un poème de deux quatrains sur la mer à Maurice, en rimes croisées (ABAB). Utilise au moins une comparaison, une personnification et une allitération. Ensuite, explique en trois phrases l'effet de chacun de ces procédés dans ton poème.",
      outline: "Deux strophes de quatre vers ; rimes croisées respectées (ABAB CDCD) ; une comparaison avec outil, une personnification et une allitération identifiables ; trois phrases d'explication qui nomment le procédé, citent le vers et donnent un effet précis (calme, mouvement, bruit des vagues…) ; vocabulaire riche, orthographe correcte."
    },
    cards: [
      [
        "Combien de vers dans un quatrain ?",
        "Quatre."
      ],
      [
        "Assonance ?",
        "Répétition d'un son voyelle."
      ],
      [
        "Enjambement ?",
        "La phrase déborde sur le vers suivant."
      ]
    ]
  },
  {
    id: "orthographe-g9",
    grade: 9,
    title: "Orthographe grammaticale : les pièges",
    summary: "Éviter les erreurs les plus fréquentes : participes passés, terminaisons en -é / -er / -ait, homophones grammaticaux et accords difficiles.",
    sections: [
      {
        title: "Les participes passés",
        body: "**Avec être** : le participe s'accorde avec le **sujet**.\n*Les filles sont **parties** tôt.*\n\n**Avec avoir** : il ne s'accorde **pas avec le sujet**. Il s'accorde avec le **COD seulement si le COD est placé avant** le verbe.\n\n- *Leena a **mangé** les mangues.* (COD après : pas d'accord)\n- *Les mangues qu'elle a **mangées** étaient sucrées.* (COD « que » = les mangues, placé avant : accord féminin pluriel)\n- *Ces lettres, tu **les** as **écrites** hier.*\n\n**Verbes pronominaux** (*se laver, se souvenir*) : en général, accord avec le sujet : *Elles se sont **souvenues** de la fête.*\n\n**-é ou -er ?** Remplace par un verbe du 3e groupe (*vendre / vendu*) :\n*Il veut mang**er*** → *il veut vendre* → infinitif **-er**.\n*Il a mang**é*** → *il a vendu* → participe **-é**."
      },
      {
        title: "Les homophones grammaticaux",
        body: "| Homophones | Astuce |\n|---|---|\n| **a / à** | *a* = verbe avoir (→ *avait*) |\n| **et / est** | *est* = verbe être (→ *était*) |\n| **son / sont** | *sont* → *étaient* |\n| **on / ont** | *ont* → *avaient* ; *on* → *il* |\n| **ce / se** | *se* devant un verbe pronominal ; *ce* devant un nom ou *ce qui* |\n| **ces / ses** | *ses* = les siens ; *ces* = ceux-là |\n| **leur / leurs** | devant un verbe : *leur* invariable ; devant un nom pluriel : *leurs* |\n| **quel(le) / qu'elle** | *qu'elle* → *qu'il* |\n\n**Autres pièges** :\n\n- **tout** : *tous les jours, toutes les filles* ; adverbe invariable devant un adjectif masculin : *ils sont **tout** contents*.\n- **Adjectifs de couleur** : s'accordent sauf s'ils viennent d'un nom (*des robes **orange***) ou sont composés (*des yeux **bleu clair***).\n- **Sujet inversé** : *Où sont passés les enfants ?* : le sujet est *les enfants*."
      }
    ],
    facts: [
      {
        name: "Participe avec être",
        note: "S'accorde avec le sujet."
      },
      {
        name: "Participe avec avoir",
        note: "S'accorde avec le COD seulement s'il est placé avant le verbe."
      },
      {
        name: "-é ou -er",
        note: "Remplacer par « vendre/vendu » : infinitif si « vendre », participe si « vendu »."
      },
      {
        name: "Leur / leurs",
        note: "Leur devant un verbe est invariable ; leurs devant un nom pluriel."
      }
    ],
    quiz: [
      {
        q: "Complète : Les mangues que nous avons ___ étaient mûres.",
        options: [
          "acheté",
          "achetés",
          "achetées",
          "acheter"
        ],
        answer: 2,
        why: "COD « que » (les mangues) placé avant avoir : féminin pluriel."
      },
      {
        q: "Complète : Nous ___ avons donné leurs cahiers.",
        options: [
          "leur",
          "leurs",
          "leurent",
          "l'heure"
        ],
        answer: 0,
        why: "Devant un verbe, « leur » est un pronom invariable."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Ils ont décidé de mangé.",
          "Il faut partir maintenant.",
          "Elle a parler fort.",
          "Nous avons regarder la mer."
        ],
        answer: 1,
        why: "Après « il faut », on met l'infinitif « partir » ; les autres confondent -é et -er."
      },
      {
        q: "Complète : Ravi ___ sa sœur sont au marché.",
        options: [
          "est",
          "es",
          "ait",
          "et"
        ],
        answer: 3,
        why: "On ne peut pas dire « était » : c'est la conjonction « et »."
      }
    ],
    written: {
      prompt: "Recopie et corrige ce texte, qui contient dix erreurs, puis explique trois de tes corrections avec la règle.\n\n« Hier, mes cousines sont arrivé de Rodrigues. Elles nous on apporté des piments qu'elles avait cultivé. Ma mère leurs a dit merci et elle a commencer a préparé le repas. Ses amis et ses voisins était tous invité. »",
      outline: "Corrections : arrivées (être, accord avec le sujet) ; ont (avaient) ; avaient (sujet elles) ; cultivés (COD « qu' » = les piments placé avant avoir) ; leur (devant un verbe) ; commencé (participe, a vendu) ; à (préposition, ne remplace pas par avait) ; préparer (infinitif après « à » : à vendre) ; étaient (sujet pluriel : ses amis et ses voisins) ; invités (attribut avec être, accord avec le sujet masculin pluriel). Trois explications justes avec la règle."
    },
    cards: [
      [
        "Astuce a / à ?",
        "Remplacer par « avait » : si ça marche, c'est le verbe « a »."
      ],
      [
        "Accord du participe avec avoir ?",
        "Avec le COD placé avant, sinon invariable."
      ],
      [
        "« Des robes orange » : pourquoi pas de s ?",
        "Orange vient d'un nom (le fruit) : invariable."
      ]
    ]
  },
  {
    id: "revision-g9-french",
    grade: 9,
    title: "Révision de fin de cycle",
    summary: "Revoir les savoirs clés du cycle (grammaire, conjugaison, lecture et écriture) et s'entraîner à gérer son temps à l'examen.",
    sections: [
      {
        title: "Ce qu'il faut maîtriser",
        body: "**Grammaire** :\n\n- natures (nom, verbe, adjectif, adverbe, pronom, préposition, conjonction) et fonctions (sujet, COD, COI, complément circonstanciel, attribut) ;\n- la phrase complexe : propositions **juxtaposées, coordonnées, subordonnées** (relative, conjonctive, circonstancielle) ;\n- les **pronoms compléments** et leur place ; les **connecteurs logiques**.\n\n**Conjugaison** : présent, imparfait, passé simple, futur, conditionnel, passé composé, plus-que-parfait, **subjonctif présent**, impératif.\n\n**Écriture** : récit, description, **texte argumentatif** (thèse, arguments, exemples, connecteurs), **lettre formelle**, **résumé**.\n\n**Lecture** : types de textes, narrateur et point de vue, figures de style (comparaison, métaphore, personnification, hyperbole, anaphore), méthode **A-C-E**."
      },
      {
        title: "Réussir l'épreuve",
        body: "**Gérer son temps** : pour une épreuve de 2 heures (120 minutes), un découpage possible :\n\n| Partie | Temps |\n|---|---|\n| Lire le sujet et le texte | 15 min |\n| Questions de compréhension | 35 min |\n| Grammaire et vocabulaire | 20 min |\n| Rédaction (brouillon + copie) | 40 min |\n| Relecture | 10 min |\n\n**Conseils** :\n\n- Lis **toutes** les consignes et souligne les verbes d'action (*relève, justifie, explique*).\n- Réponds par des **phrases complètes**.\n- Pour la rédaction, fais un **plan** au brouillon ; respecte le nombre de mots.\n- **Relis** en trois passages : le sens, les accords (sujet-verbe, participes, adjectifs), les homophones.\n\n**Planning de révision** : réviser un peu chaque jour, avec des fiches et des exercices, vaut mieux que tout la veille."
      }
    ],
    facts: [
      {
        name: "Fonctions principales",
        note: "Sujet, COD, COI, complément circonstanciel, attribut du sujet."
      },
      {
        name: "Phrase complexe",
        note: "Propositions juxtaposées (virgule), coordonnées (mais, ou, et, donc, or, ni, car), subordonnées."
      },
      {
        name: "Texte argumentatif",
        note: "Une thèse, des arguments, des exemples, liés par des connecteurs."
      },
      {
        name: "Relecture",
        note: "Trois passages : sens, accords, homophones."
      }
    ],
    quiz: [
      {
        q: "Dans « Priya offre un livre à son frère », « à son frère » est :",
        options: [
          "COD",
          "sujet",
          "COI",
          "attribut"
        ],
        answer: 2,
        why: "Il répond à « à qui ? » : complément d'objet indirect."
      },
      {
        q: "Quelle forme est au subjonctif ?",
        options: [
          "qu'il vienne",
          "il viendra",
          "il venait",
          "il vint"
        ],
        answer: 0,
        why: "« qu'il vienne » est le subjonctif présent de venir."
      },
      {
        q: "« L'homme qui parle est mon oncle » contient une subordonnée :",
        options: [
          "conjonctive",
          "relative",
          "circonstancielle",
          "juxtaposée"
        ],
        answer: 1,
        why: "Elle commence par le pronom relatif « qui »."
      },
      {
        q: "Pour une épreuve de 120 minutes avec 40 minutes de rédaction, quelle part du temps représente la rédaction ?",
        options: [
          "un quart",
          "la moitié",
          "deux tiers",
          "un tiers"
        ],
        answer: 3,
        why: "40 ÷ 120 = 1/3."
      }
    ],
    written: {
      prompt: "Sujet de rédaction (200 mots) : « Selon toi, faut-il que chaque élève de Maurice apprenne à nager à l'école ? » Donne ton opinion et défends-la avec deux arguments illustrés chacun par un exemple. Emploie au moins un subjonctif et quatre connecteurs logiques.",
      outline: "Introduction avec la question et la thèse ; deux paragraphes d'arguments (ex. sécurité au bord de la mer et des rivières, santé et sport, accès aux loisirs du lagon), chacun avec un exemple précis ; conclusion qui reprend la thèse ; au moins un subjonctif correct (il faut que chaque élève sache nager…) ; au moins quatre connecteurs variés ; environ 200 mots ; langue correcte."
    },
    cards: [
      [
        "Les sept conjonctions de coordination ?",
        "Mais, ou, et, donc, or, ni, car."
      ],
      [
        "COD ou COI : « Il parle à Jean » ?",
        "COI."
      ],
      [
        "Trois passages de relecture ?",
        "Le sens, les accords, les homophones."
      ]
    ]
  }
];
