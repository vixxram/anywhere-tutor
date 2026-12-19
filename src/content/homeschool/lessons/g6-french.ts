import type { HsLesson } from "../types";

// Grade 6 french: the full year, one lesson per unit of the year plan, in order.

export const g6French: HsLesson[] = [
  {
    id: "noms-determinants",
    grade: 6,
    title: "Les noms et les déterminants",
    summary: "Reconnaître le nom commun et le nom propre, et choisir le bon déterminant : le, la, les, un, une, des, mon, ce…",
    sections: [
      {
        title: "Nom commun et nom propre",
        body: "Le **nom** désigne une personne, un animal, une chose ou une idée.\n\n- **Nom commun** : *une maison, un dodo, la joie*\n- **Nom propre** : il commence par une **majuscule** : *Maurice, Port-Louis, Leena*\n\nUn nom a un **genre** (masculin ou féminin) et un **nombre** (singulier ou pluriel).\n\n*le bateau* (masculin singulier), *les îles* (féminin pluriel)\n\n*Help: a noun names a person, animal, thing or idea. Proper nouns take a capital letter.*"
      },
      {
        title: "Les déterminants",
        body: "Le **déterminant** se place devant le nom et s'accorde avec lui.\n\n| Sorte | Masculin | Féminin | Pluriel |\n|---|---|---|---|\n| Article défini | le, l' | la, l' | les |\n| Article indéfini | un | une | des |\n| Possessif | mon, ton, son | ma, ta, sa | mes, tes, ses |\n| Démonstratif | ce, cet | cette | ces |\n\n- Devant une voyelle : **l'**arbre, **cet** oiseau, **mon** amie.\n- *Du* et *de la* expriment une quantité : *Je mange **du** pain et **de la** confiture.*"
      }
    ],
    facts: [
      {
        name: "Nom propre",
        note: "Commence par une majuscule : Maurice, Leena."
      },
      {
        name: "Déterminant",
        note: "Mot placé devant le nom, qui s'accorde avec lui : le, une, mes, cette."
      },
      {
        name: "Cet",
        note: "Démonstratif masculin devant une voyelle ou un h muet : cet arbre, cet hôtel."
      }
    ],
    quiz: [
      {
        q: "Quel est le nom propre ?",
        options: [
          "Curepipe",
          "ville",
          "montagne",
          "école"
        ],
        answer: 0,
        why: "Curepipe est le nom d'une ville précise : il prend une majuscule."
      },
      {
        q: "Complète : ___ oiseau chante.",
        options: [
          "Ce",
          "Cet",
          "Cette",
          "Ces"
        ],
        answer: 1,
        why: "Oiseau est masculin et commence par une voyelle : cet."
      },
      {
        q: "Complète : J'ai perdu ___ clés.",
        options: [
          "mon",
          "ma",
          "mes",
          "ton"
        ],
        answer: 2,
        why: "Clés est pluriel : mes."
      },
      {
        q: "Quel est le genre de « la plage » ?",
        options: [
          "masculin",
          "pluriel",
          "on ne sait pas",
          "féminin"
        ],
        answer: 3,
        why: "Le déterminant « la » montre que plage est féminin."
      }
    ],
    written: {
      prompt: "Écris cinq phrases sur ta famille ou ta maison. Souligne les noms et entoure les déterminants. Utilise au moins un possessif (mon, ma, mes) et un démonstratif (ce, cette, ces).",
      outline: "Cinq phrases correctes ; noms soulignés et déterminants entourés correctement ; au moins un possessif et un démonstratif bien accordés."
    },
    cards: [
      [
        "Le féminin de « ce » ?",
        "Cette."
      ],
      [
        "Article indéfini pluriel ?",
        "Des."
      ],
      [
        "« mon » ou « ma » amie ?",
        "Mon amie (devant une voyelle)."
      ]
    ]
  },
  {
    id: "present-tense",
    grade: 6,
    title: "Le présent des verbes du premier groupe",
    summary: "How to conjugate regular -er verbs in the present tense, and the key irregular verbs être and avoir.",
    sections: [
      {
        title: "Les verbes en -er",
        body: "Most French verbs end in **-er** (verbes du premier groupe): *parler, jouer, manger, chanter*.\n\nTake off **-er** and add the endings:\n\n| | parler |\n|---|---|\n| je | parl**e** |\n| tu | parl**es** |\n| il / elle / on | parl**e** |\n| nous | parl**ons** |\n| vous | parl**ez** |\n| ils / elles | parl**ent** |\n\nNote: *manger* keeps an **e** with nous: *nous mangeons*."
      },
      {
        title: "Être et avoir",
        body: "Two very important irregular verbs:\n\n| | être (to be) | avoir (to have) |\n|---|---|---|\n| je / j' | suis | ai |\n| tu | es | as |\n| il / elle | est | a |\n| nous | sommes | avons |\n| vous | êtes | avez |\n| ils / elles | sont | ont |\n\n*Je suis à l'école. Nous avons un chien.*"
      }
    ],
    facts: [
      {
        name: "Terminaisons -er au présent",
        note: "-e, -es, -e, -ons, -ez, -ent."
      },
      {
        name: "Être",
        note: "je suis, tu es, il est, nous sommes, vous êtes, ils sont."
      },
      {
        name: "Avoir",
        note: "j'ai, tu as, il a, nous avons, vous avez, ils ont."
      }
    ],
    quiz: [
      {
        q: "Nous ___ (jouer) au football.",
        options: [
          "jouons",
          "jouez",
          "jouent",
          "joue"
        ],
        answer: 0,
        why: "Avec nous, la terminaison est -ons."
      },
      {
        q: "Elles ___ (être) contentes.",
        options: [
          "est",
          "sommes",
          "sont",
          "êtes"
        ],
        answer: 2,
        why: "Être avec elles : sont."
      },
      {
        q: "Tu ___ (avoir) un vélo.",
        options: [
          "as",
          "a",
          "ai",
          "avez"
        ],
        answer: 0,
        why: "Avoir avec tu : as."
      },
      {
        q: "Vous ___ (chanter) très bien.",
        options: [
          "chantons",
          "chantez",
          "chantent",
          "chantes"
        ],
        answer: 1,
        why: "Avec vous, la terminaison est -ez."
      }
    ],
    written: {
      prompt: "Écris cinq phrases sur ta famille au présent. Utilise au moins trois verbes en -er différents, et les verbes être et avoir.",
      outline: "Cinq phrases correctes au présent; au moins trois verbes en -er bien conjugués; être et avoir utilisés correctement; majuscules et points."
    },
    cards: [
      [
        "Terminaisons des verbes en -er au présent",
        "-e, -es, -e, -ons, -ez, -ent"
      ],
      [
        "Être : nous / vous / ils",
        "nous sommes, vous êtes, ils sont"
      ],
      [
        "Avoir : je / il / ils",
        "j'ai, il a, ils ont"
      ]
    ]
  },
  {
    id: "present-irreguliers",
    grade: 6,
    title: "Le présent des verbes être, avoir, aller, faire",
    summary: "Conjuguer au présent les quatre verbes les plus utiles, qui ne suivent pas les règles habituelles.",
    sections: [
      {
        title: "Être et avoir",
        body: "| | être | avoir |\n|---|---|---|\n| je / j' | suis | ai |\n| tu | es | as |\n| il, elle, on | est | a |\n| nous | sommes | avons |\n| vous | êtes | avez |\n| ils, elles | sont | ont |\n\n- *Je **suis** à l'école.* *Nous **sommes** mauriciens.*\n- *Tu **as** un vélo.* *Ils **ont** faim.*\n\nAttention : **a** (verbe avoir) ≠ **à** (préposition). *Il **a** un chien **à** la maison.*"
      },
      {
        title: "Aller et faire",
        body: "| | aller | faire |\n|---|---|---|\n| je | vais | fais |\n| tu | vas | fais |\n| il, elle, on | va | fait |\n| nous | allons | faisons |\n| vous | allez | faites |\n| ils, elles | vont | font |\n\n- *Je **vais** à la plage.* *Ils **vont** au marché.*\n- *Nous **faisons** nos devoirs.* *Vous **faites** du sport.*\n\n**Astuce :** *vous faites*, *vous êtes* et *vous dites* ne finissent pas en *-ez*."
      }
    ],
    facts: [
      {
        name: "Être au présent",
        note: "suis, es, est, sommes, êtes, sont."
      },
      {
        name: "Avoir au présent",
        note: "ai, as, a, avons, avez, ont."
      },
      {
        name: "Aller au présent",
        note: "vais, vas, va, allons, allez, vont."
      }
    ],
    quiz: [
      {
        q: "Nous ___ en vacances.",
        options: [
          "sommes",
          "sont",
          "êtes",
          "avons"
        ],
        answer: 0,
        why: "Être avec nous : sommes."
      },
      {
        q: "Elles ___ au cinéma.",
        options: [
          "va",
          "vont",
          "allons",
          "allez"
        ],
        answer: 1,
        why: "Aller avec elles : vont."
      },
      {
        q: "Vous ___ un gâteau.",
        options: [
          "faisez",
          "fait",
          "faites",
          "font"
        ],
        answer: 2,
        why: "Faire avec vous : faites (forme irrégulière)."
      },
      {
        q: "Choisis : Il ___ dix ans.",
        options: [
          "à",
          "est",
          "as",
          "a"
        ],
        answer: 3,
        why: "Le verbe avoir : il a dix ans."
      }
    ],
    written: {
      prompt: "Raconte en six phrases au présent ce que ta famille fait le dimanche. Utilise être, avoir, aller et faire au moins une fois chacun.",
      outline: "Six phrases au présent ; les quatre verbes bien conjugués avec le bon sujet ; ponctuation et majuscules correctes."
    },
    cards: [
      [
        "Je ___ (aller)",
        "Je vais."
      ],
      [
        "Ils ___ (faire)",
        "Ils font."
      ],
      [
        "« a » ou « à » : Il ___ faim.",
        "a (verbe avoir)."
      ]
    ]
  },
  {
    id: "accord-adjectif",
    grade: 6,
    title: "Le genre, le nombre et l'accord de l'adjectif",
    summary: "Masculine and feminine, singular and plural nouns, and how adjectives agree with them.",
    sections: [
      {
        title: "Masculin, féminin, singulier, pluriel",
        body: "Every French noun is **masculin** (*le, un*) or **féminin** (*la, une*): *le livre, la table*.\n\nTo make most nouns **plural**, add **-s**: *un chat → des chats*. Nouns ending in **-eau** take **-x**: *un bateau → des bateaux*. Most nouns ending in **-al** become **-aux**: *un cheval → des chevaux*."
      },
      {
        title: "L'accord de l'adjectif",
        body: "An adjective **agrees** with its noun:\n\n- feminine: add **-e**: *un petit garçon → une petite fille*\n- plural: add **-s**: *des petits garçons, des petites filles*\n\nSome change more: *beau → belle, blanc → blanche, heureux → heureuse, gentil → gentille*.\n\nAdjectives that already end in **-e** do not change in the feminine: *un élève* ***calme***, *une élève* ***calme***."
      }
    ],
    facts: [
      {
        name: "Féminin de l'adjectif",
        note: "En général, on ajoute -e : grand → grande."
      },
      {
        name: "Pluriel",
        note: "En général, on ajoute -s ; -eau → -eaux ; -al → -aux."
      },
      {
        name: "Adjectifs en -e",
        note: "Ne changent pas au féminin : calme, rapide."
      }
    ],
    quiz: [
      {
        q: "une maison ___ (grand)",
        options: [
          "grand",
          "grande",
          "grands",
          "grandes"
        ],
        answer: 1,
        why: "Maison est féminin singulier : grande."
      },
      {
        q: "Le pluriel de « un oiseau » est :",
        options: [
          "des oiseaus",
          "des oiseaux",
          "des oiseau",
          "des oiseauxs"
        ],
        answer: 1,
        why: "Les noms en -eau prennent -x."
      },
      {
        q: "des fleurs ___ (blanc)",
        options: [
          "blancs",
          "blanches",
          "blanc",
          "blanche"
        ],
        answer: 1,
        why: "Fleurs est féminin pluriel ; blanc devient blanche, puis blanches."
      },
      {
        q: "Le féminin de « heureux » est :",
        options: [
          "heureuxe",
          "heureuse",
          "heureusse",
          "heureux"
        ],
        answer: 1,
        why: "-eux devient -euse."
      }
    ],
    written: {
      prompt: "Décris ta maison ou ton quartier en cinq phrases. Utilise au moins six adjectifs bien accordés (masculin, féminin, singulier, pluriel).",
      outline: "Cinq phrases; au moins six adjectifs; accords en genre et en nombre corrects; déterminants corrects (le/la/les, un/une/des)."
    },
    cards: [
      [
        "beau au féminin",
        "belle"
      ],
      [
        "un cheval au pluriel",
        "des chevaux"
      ],
      [
        "Comment accorde-t-on un adjectif au féminin pluriel ?",
        "On ajoute -es : petites."
      ]
    ]
  },
  {
    id: "la-phrase",
    grade: 6,
    title: "Les types de phrases et la ponctuation",
    summary: "Declarative, interrogative, exclamative and imperative sentences, and the negative form.",
    sections: [
      {
        title: "Quatre types de phrases",
        body: "- **Déclarative** : elle donne une information. *Il pleut à Curepipe.*\n- **Interrogative** : elle pose une question. *Est-ce que tu viens ?*\n- **Exclamative** : elle exprime une émotion. *Quelle belle plage !*\n- **Impérative** : elle donne un ordre ou un conseil. *Ferme la porte.*\n\nEn français, on met une **espace** avant ? ! et : ."
      },
      {
        title: "La forme négative",
        body: "Pour mettre une phrase à la forme négative, on entoure le verbe avec **ne ... pas** : *Je mange → Je* ***ne*** *mange* ***pas****.*\n\nDevant une voyelle, *ne* devient **n'** : *Il* ***n'****aime* ***pas*** *le poisson.*\n\nAutres négations : **ne ... jamais** (never), **ne ... plus** (no longer), **ne ... rien** (nothing)."
      }
    ],
    facts: [
      {
        name: "Phrase interrogative",
        note: "Pose une question et se termine par un point d'interrogation."
      },
      {
        name: "Forme négative",
        note: "ne ... pas autour du verbe ; n' devant une voyelle."
      },
      {
        name: "Phrase impérative",
        note: "Donne un ordre ou un conseil : Écoute bien."
      }
    ],
    quiz: [
      {
        q: "« Range ta chambre. » est une phrase :",
        options: [
          "déclarative",
          "interrogative",
          "exclamative",
          "impérative"
        ],
        answer: 3,
        why: "Elle donne un ordre."
      },
      {
        q: "La forme négative de « Elle aime le riz » est :",
        options: [
          "Elle aime pas le riz.",
          "Elle n'aime pas le riz.",
          "Elle ne aime pas le riz.",
          "Elle aime ne pas le riz."
        ],
        answer: 1,
        why: "ne devient n' devant aime, et pas se place après le verbe."
      },
      {
        q: "Quelle phrase est exclamative ?",
        options: [
          "Il fait beau.",
          "Fait-il beau ?",
          "Comme il fait beau !",
          "Regarde le ciel."
        ],
        answer: 2,
        why: "Elle exprime une émotion et se termine par !"
      },
      {
        q: "« Je ne mange jamais de piment » veut dire :",
        options: [
          "I always eat chilli",
          "I never eat chilli",
          "I no longer eat chilli",
          "I eat nothing"
        ],
        answer: 1,
        why: "ne ... jamais = never."
      }
    ],
    written: {
      prompt: "Écris quatre phrases sur le thème de la plage : une déclarative, une interrogative, une exclamative et une impérative. Puis mets la phrase déclarative à la forme négative.",
      outline: "Quatre types corrects avec la bonne ponctuation; forme négative correcte (ne/n' ... pas autour du verbe)."
    },
    cards: [
      [
        "Les quatre types de phrases",
        "déclarative, interrogative, exclamative, impérative"
      ],
      [
        "ne ... plus",
        "no longer / not any more"
      ],
      [
        "Négation devant une voyelle",
        "n' : Il n'est pas là."
      ]
    ]
  },
  {
    id: "futur-simple",
    grade: 6,
    title: "Le futur simple",
    summary: "Parler de ce qui va se passer plus tard avec le futur simple, et reconnaître ses terminaisons.",
    sections: [
      {
        title: "Former le futur simple",
        body: "Pour la plupart des verbes, on garde l'**infinitif** et on ajoute les terminaisons : **-ai, -as, -a, -ons, -ez, -ont**.\n\n| | chanter | finir |\n|---|---|---|\n| je | chanter**ai** | finir**ai** |\n| tu | chanter**as** | finir**as** |\n| il/elle | chanter**a** | finir**a** |\n| nous | chanter**ons** | finir**ons** |\n| vous | chanter**ez** | finir**ez** |\n| ils/elles | chanter**ont** | finir**ont** |\n\nLes verbes en **-re** perdent le *e* : prendre → je **prendr**ai."
      },
      {
        title: "Les verbes irréguliers",
        body: "Certains verbes changent de radical, mais les terminaisons restent les mêmes :\n\n- être → je **ser**ai\n- avoir → j'**aur**ai\n- aller → j'**ir**ai\n- faire → je **fer**ai\n- venir → je **viendr**ai\n- voir → je **verr**ai\n- pouvoir → je **pourr**ai\n\n*Demain, nous **irons** à Grand Baie et nous **ferons** du snorkeling.*\n\nOn trouve souvent le futur avec : *demain, la semaine prochaine, plus tard, dans deux ans*."
      }
    ],
    facts: [
      {
        name: "Terminaisons du futur",
        note: "-ai, -as, -a, -ons, -ez, -ont, ajoutées à l'infinitif."
      },
      {
        name: "Être et avoir au futur",
        note: "je serai ; j'aurai."
      },
      {
        name: "Aller et faire au futur",
        note: "j'irai ; je ferai."
      }
    ],
    quiz: [
      {
        q: "Demain, tu ___ (jouer) au football.",
        options: [
          "joueras",
          "joues",
          "jouerais",
          "jouais"
        ],
        answer: 0,
        why: "Infinitif jouer + -as."
      },
      {
        q: "Nous ___ (aller) à Rodrigues.",
        options: [
          "allerons",
          "irons",
          "allons",
          "irez"
        ],
        answer: 1,
        why: "Aller a le radical ir- au futur : nous irons."
      },
      {
        q: "Ils ___ (être) contents.",
        options: [
          "sont",
          "étaient",
          "seront",
          "êteront"
        ],
        answer: 2,
        why: "Être au futur : ils seront."
      },
      {
        q: "Quel mot annonce le futur ?",
        options: [
          "hier",
          "autrefois",
          "avant-hier",
          "demain"
        ],
        answer: 3,
        why: "Demain parle d'un moment à venir."
      }
    ],
    written: {
      prompt: "Imagine ta vie dans vingt ans. Écris un paragraphe de six à huit phrases au futur simple. Utilise au moins trois verbes irréguliers (être, avoir, aller, faire, pouvoir…).",
      outline: "Paragraphe cohérent au futur simple ; terminaisons correctes ; au moins trois verbes irréguliers bien formés ; ponctuation correcte."
    },
    cards: [
      [
        "Je ___ (avoir) au futur",
        "J'aurai."
      ],
      [
        "Vous ___ (faire) au futur",
        "Vous ferez."
      ],
      [
        "Terminaison de « nous » au futur ?",
        "-ons."
      ]
    ]
  },
  {
    id: "comprehension-g6",
    grade: 6,
    title: "Lire et comprendre un texte",
    summary: "Une méthode simple pour lire un texte, trouver les informations et répondre avec des phrases complètes.",
    sections: [
      {
        title: "Avant et pendant la lecture",
        body: "1. Lis le **titre** et regarde l'image : de quoi parle le texte ?\n2. Lis les **questions** pour savoir quoi chercher.\n3. Lis le texte **une première fois** pour comprendre l'histoire.\n4. Relis en **soulignant** les passages utiles.\n\nPose-toi les questions : **Qui ? Quoi ? Où ? Quand ? Pourquoi ?**\n\nSi un mot est difficile, regarde les mots autour : le **contexte** aide à deviner le sens."
      },
      {
        title: "Bien répondre",
        body: "- Réponds par une **phrase complète** qui reprend la question.\n  *Où habite Mila ? → Mila habite à Mahébourg.*\n- Pour les questions *Pourquoi ?*, commence par **parce que** ou **car**.\n- Quand on te demande de **relever**, recopie les mots exacts du texte entre guillemets.\n- Pour une question d'**opinion**, donne ton avis et une raison : *Je pense que… parce que…*\n\nRelis toujours ta réponse : a-t-elle une majuscule et un point ?"
      }
    ],
    facts: [
      {
        name: "Questions clés",
        note: "Qui ? Quoi ? Où ? Quand ? Pourquoi ?"
      },
      {
        name: "Relever",
        note: "Recopier les mots exacts du texte, entre guillemets."
      },
      {
        name: "Phrase complète",
        note: "Reprendre les mots de la question dans la réponse."
      }
    ],
    quiz: [
      {
        q: "Que fais-tu en premier ?",
        options: [
          "Je lis le titre et les questions",
          "J'écris les réponses",
          "Je compte les lignes",
          "Je dessine"
        ],
        answer: 0,
        why: "Cela t'aide à savoir quoi chercher."
      },
      {
        q: "Une question « Pourquoi ? » se répond avec…",
        options: [
          "Oui.",
          "parce que…",
          "Hier.",
          "À Port-Louis."
        ],
        answer: 1,
        why: "On explique une raison avec parce que ou car."
      },
      {
        q: "« Relève une phrase qui montre que Léo a peur. » Tu dois…",
        options: [
          "inventer une phrase",
          "dessiner Léo",
          "recopier une phrase du texte",
          "résumer le texte"
        ],
        answer: 2,
        why: "Relever veut dire recopier exactement."
      },
      {
        q: "Quelle réponse est une phrase complète ?",
        options: [
          "À la plage.",
          "plage",
          "Oui",
          "Les enfants jouent à la plage."
        ],
        answer: 3,
        why: "Elle a un sujet, un verbe et reprend la question."
      }
    ],
    written: {
      prompt: "Lis un court texte (un conte ou un article d'un journal pour enfants) avec ton parent. Écris cinq questions (Qui ? Quoi ? Où ? Quand ? Pourquoi ?) puis réponds-y avec des phrases complètes.",
      outline: "Cinq questions variées sur le texte ; cinq réponses en phrases complètes, justes par rapport au texte ; « parce que » pour la question Pourquoi."
    },
    cards: [
      [
        "Que veut dire « relever » ?",
        "Recopier les mots exacts du texte."
      ],
      [
        "Comment répondre à « Pourquoi ? »",
        "Parce que… / car…"
      ],
      [
        "À quoi sert le contexte ?",
        "À deviner le sens d'un mot difficile."
      ]
    ]
  },
  {
    id: "vocabulaire-g6",
    grade: 6,
    title: "Le vocabulaire : synonymes, contraires, familles de mots",
    summary: "Enrichir son vocabulaire avec les synonymes, les contraires, les préfixes et les familles de mots.",
    sections: [
      {
        title: "Synonymes et contraires",
        body: "Les **synonymes** ont un sens proche : *content, heureux, joyeux*.\n\nLes **contraires** (antonymes) ont un sens opposé : *chaud / froid*, *monter / descendre*, *rapide / lent*.\n\nOn forme souvent un contraire avec un **préfixe** :\n\n- **in-, im-, il-, ir-** : *possible → **im**possible, lisible → **il**lisible*\n- **dé-, dés-** : *faire → **dé**faire, obéir → **dés**obéir*\n- **mal-** : *heureux → **mal**heureux*"
      },
      {
        title: "Les familles de mots",
        body: "Une **famille de mots** regroupe des mots formés à partir du même **radical**.\n\n*terre* → *terrain, terrestre, enterrer, atterrir, souterrain*\n\nOn ajoute :\n\n- un **préfixe** au début : *re*faire, *pré*venir\n- un **suffixe** à la fin : chant*eur*, gentil*lesse*, rapide*ment*\n\nConnaître la famille aide à **écrire** un mot : *grand* → *grandeur* (on entend le *d*)."
      }
    ],
    facts: [
      {
        name: "Synonyme",
        note: "Mot de sens proche : beau / joli."
      },
      {
        name: "Contraire",
        note: "Mot de sens opposé : grand / petit ; possible / impossible."
      },
      {
        name: "Famille de mots",
        note: "Mots qui ont le même radical : dent, dentiste, dentifrice."
      }
    ],
    quiz: [
      {
        q: "Un synonyme de « rapide » ?",
        options: [
          "vite",
          "lent",
          "petit",
          "calme"
        ],
        answer: 0,
        why: "Vite et rapide ont un sens proche."
      },
      {
        q: "Le contraire de « patient » ?",
        options: [
          "dépatient",
          "impatient",
          "malpatient",
          "inpatient"
        ],
        answer: 1,
        why: "Devant p, in- devient im- : impatient."
      },
      {
        q: "Quel mot n'est PAS de la famille de « mer » ?",
        options: [
          "marin",
          "maritime",
          "mère",
          "amerrir"
        ],
        answer: 2,
        why: "Mère (la maman) n'a pas le même sens ni la même origine."
      },
      {
        q: "Quel suffixe forme un adverbe ?",
        options: [
          "-eur",
          "-ette",
          "-age",
          "-ment"
        ],
        answer: 3,
        why: "Doucement, rapidement : -ment forme des adverbes."
      }
    ],
    written: {
      prompt: "Choisis deux mots (par exemple « fleur » et « jour »). Pour chacun, écris quatre mots de sa famille et utilise-en deux dans une phrase.",
      outline: "Deux familles correctes de quatre mots chacune ; quatre phrases correctes utilisant ces mots ; orthographe soignée."
    },
    cards: [
      [
        "Contraire de « lisible » ?",
        "Illisible."
      ],
      [
        "Deux mots de la famille de « dent »",
        "Dentiste, dentifrice, dentaire."
      ],
      [
        "Synonyme de « heureux »",
        "Content, joyeux."
      ]
    ]
  },
  {
    id: "lecture-ecriture",
    grade: 6,
    title: "Écrire une lettre ou un message",
    summary: "How to write a short informal letter or email in French: greeting, paragraphs, closing.",
    sections: [
      {
        title: "La lettre amicale",
        body: "Une lettre à un ami ou à un membre de la famille contient :\n\n1. **Le lieu et la date** en haut à droite : *Rose-Hill, le 12 mars*\n2. **La formule d'appel** : *Cher Paul,* / *Chère Anaïs,*\n3. **Le corps** : des paragraphes courts. Donne des nouvelles, pose des questions.\n4. **La formule finale** : *À bientôt,* / *Grosses bises,* / *Amitiés,*\n5. **La signature**."
      },
      {
        title: "Des phrases utiles",
        body: "- *J'espère que tu vas bien.*\n- *Je t'écris pour te raconter ...*\n- *Le week-end dernier, je suis allé(e) à ...*\n- *Et toi, qu'est-ce que tu fais ?*\n- *J'ai hâte de te voir.*\n\nAttention : *cher* (masculin) et *chère* (féminin)."
      }
    ],
    facts: [
      {
        name: "Formule d'appel",
        note: "Cher (masculin) / Chère (féminin) + prénom + virgule."
      },
      {
        name: "Formule finale",
        note: "À bientôt, Amitiés, Grosses bises, puis la signature."
      },
      {
        name: "Lieu et date",
        note: "En haut à droite : Rose-Hill, le 12 mars."
      }
    ],
    quiz: [
      {
        q: "Comment commence une lettre à ta cousine Marie ?",
        options: [
          "Cher Marie,",
          "Chère Marie,",
          "Bonjour Monsieur,",
          "Salut le monde"
        ],
        answer: 1,
        why: "Marie est une fille : Chère."
      },
      {
        q: "Où écrit-on la date ?",
        options: [
          "En bas à gauche",
          "En haut à droite",
          "Au milieu",
          "Après la signature"
        ],
        answer: 1,
        why: "Le lieu et la date vont en haut à droite."
      },
      {
        q: "Quelle est une formule finale ?",
        options: [
          "Cher Paul,",
          "J'espère que tu vas bien.",
          "À bientôt,",
          "Le 12 mars"
        ],
        answer: 2,
        why: "À bientôt termine la lettre."
      },
      {
        q: "« J'ai hâte de te voir » veut dire :",
        options: [
          "I can't wait to see you",
          "I saw you",
          "I hate to see you",
          "I will not see you"
        ],
        answer: 0,
        why: "Avoir hâte = to look forward to / can't wait."
      }
    ],
    written: {
      prompt: "Écris une lettre de 80 à 100 mots à un(e) ami(e) pour lui raconter tes dernières vacances à Maurice.",
      outline: "Lieu et date; formule d'appel correcte (cher/chère); deux paragraphes au moins; questions à l'ami(e); formule finale et signature; temps des verbes globalement corrects."
    },
    cards: [
      [
        "Les 5 parties d'une lettre amicale",
        "Lieu et date, formule d'appel, corps, formule finale, signature."
      ],
      [
        "Chère ou cher pour un garçon ?",
        "Cher."
      ],
      [
        "Une phrase pour finir une lettre",
        "J'ai hâte de te voir. À bientôt !"
      ]
    ]
  },
  {
    id: "recit-g6",
    grade: 6,
    title: "Raconter une histoire",
    summary: "Construire un récit en cinq étapes et utiliser les mots de liaison pour enchaîner les actions.",
    sections: [
      {
        title: "Le schéma du récit",
        body: "Une histoire suit souvent **cinq étapes** :\n\n1. **Situation initiale** : qui ? où ? quand ? *Un matin, Zoé se promenait au Jardin de Pamplemousses.*\n2. **Élément déclencheur** : un problème arrive. *Soudain, elle entendit un cri.*\n3. **Péripéties** : les actions pour résoudre le problème.\n4. **Dénouement** : le problème est réglé.\n5. **Situation finale** : comment tout se termine.\n\nPrépare ton plan avec une phrase pour chaque étape avant d'écrire."
      },
      {
        title: "Les mots pour enchaîner",
        body: "Les **connecteurs de temps** guident le lecteur :\n\n- Début : *Il était une fois, Un jour, Ce matin-là*\n- Suite : *Ensuite, Puis, Après, Pendant ce temps*\n- Surprise : *Soudain, Tout à coup, Brusquement*\n- Fin : *Enfin, Finalement, Depuis ce jour*\n\nAjoute des **paroles** entre guillemets pour faire vivre les personnages :\n\n« Viens vite ! » cria Zoé.\n\nGarde le **même temps** tout au long du récit (souvent le passé ou le présent)."
      }
    ],
    facts: [
      {
        name: "Schéma du récit",
        note: "Situation initiale, élément déclencheur, péripéties, dénouement, situation finale."
      },
      {
        name: "Connecteurs de temps",
        note: "Un jour, ensuite, soudain, enfin…"
      },
      {
        name: "Dialogue",
        note: "Les paroles se mettent entre guillemets « »."
      }
    ],
    quiz: [
      {
        q: "Quelle étape pose le problème ?",
        options: [
          "L'élément déclencheur",
          "La situation initiale",
          "La situation finale",
          "Le titre"
        ],
        answer: 0,
        why: "L'élément déclencheur lance l'histoire."
      },
      {
        q: "Quel connecteur marque une surprise ?",
        options: [
          "Enfin",
          "Soudain",
          "Ensuite",
          "Un jour"
        ],
        answer: 1,
        why: "Soudain montre qu'un événement inattendu arrive."
      },
      {
        q: "Les paroles d'un personnage s'écrivent…",
        options: [
          "en majuscules",
          "entre parenthèses",
          "entre guillemets",
          "à la fin du texte"
        ],
        answer: 2,
        why: "On utilise les guillemets « »."
      },
      {
        q: "« Depuis ce jour, Zoé n'a plus jamais eu peur. » C'est…",
        options: [
          "la situation initiale",
          "une péripétie",
          "l'élément déclencheur",
          "la situation finale"
        ],
        answer: 3,
        why: "Elle montre comment l'histoire se termine."
      }
    ],
    written: {
      prompt: "Écris une histoire de 120 à 150 mots intitulée « La tortue perdue ». Suis les cinq étapes du récit et utilise au moins quatre connecteurs de temps et une phrase de dialogue.",
      outline: "Cinq étapes reconnaissables ; au moins quatre connecteurs ; un dialogue entre guillemets ; temps cohérent ; orthographe et ponctuation globalement correctes."
    },
    cards: [
      [
        "Les 5 étapes du récit ?",
        "Situation initiale, élément déclencheur, péripéties, dénouement, situation finale."
      ],
      [
        "Un connecteur de fin ?",
        "Enfin, finalement."
      ],
      [
        "Les guillemets français ?",
        "« … »"
      ]
    ]
  },
  {
    id: "homophones",
    grade: 6,
    title: "Les homophones : a/à, et/est, son/sont, on/ont",
    summary: "Ne plus confondre les mots qui se prononcent pareil, grâce à une astuce de remplacement pour chacun.",
    sections: [
      {
        title: "a/à et et/est",
        body: "**a / à**\n- **a** = verbe avoir. On peut dire **avait** : *Il **a** (avait) un vélo.*\n- **à** = préposition. On ne peut pas dire avait : *Il va **à** l'école.*\n\n**et / est**\n- **et** = mot de liaison. On peut dire **et puis** : *Du riz **et** des grains.*\n- **est** = verbe être. On peut dire **était** : *Le ciel **est** (était) bleu.*"
      },
      {
        title: "son/sont et on/ont",
        body: "**son / sont**\n- **son** = possessif. On peut dire **mon** : *Il range **son** (mon) cartable.*\n- **sont** = verbe être. On peut dire **étaient** : *Ils **sont** (étaient) prêts.*\n\n**on / ont**\n- **on** = pronom sujet. On peut dire **il** : ***On** (il) joue dehors.*\n- **ont** = verbe avoir. On peut dire **avaient** : *Ils **ont** (avaient) faim.*\n\n**Méthode :** remplace le mot par l'astuce. Si la phrase a toujours du sens, tu as trouvé !"
      }
    ],
    facts: [
      {
        name: "a / à",
        note: "a = avait (avoir) ; à = préposition."
      },
      {
        name: "et / est",
        note: "et = et puis ; est = était (être)."
      },
      {
        name: "on / ont",
        note: "on = il ; ont = avaient (avoir)."
      }
    ],
    quiz: [
      {
        q: "Elle ___ partie ___ la plage.",
        options: [
          "est / à",
          "et / a",
          "est / a",
          "et / à"
        ],
        answer: 0,
        why: "Est = était ; à est une préposition."
      },
      {
        q: "Les enfants ___ contents.",
        options: [
          "son",
          "sont",
          "s'ont",
          "ont"
        ],
        answer: 1,
        why: "On peut dire « étaient » : sont."
      },
      {
        q: "___ va au marché demain.",
        options: [
          "Ont",
          "Ond",
          "On",
          "Onts"
        ],
        answer: 2,
        why: "On peut dire « il va » : on."
      },
      {
        q: "Mila ___ un chat ___ un chien.",
        options: [
          "à / est",
          "a / est",
          "à / et",
          "a / et"
        ],
        answer: 3,
        why: "A = avait ; et = et puis."
      }
    ],
    written: {
      prompt: "Écris huit phrases : deux avec a/à, deux avec et/est, deux avec son/sont, deux avec on/ont. Après chaque phrase, écris l'astuce de remplacement que tu as utilisée.",
      outline: "Huit phrases correctes ; chaque homophone bien choisi ; l'astuce (avait, et puis, était, mon, étaient, il, avaient) notée."
    },
    cards: [
      [
        "Astuce pour « sont » ?",
        "Remplacer par « étaient »."
      ],
      [
        "Astuce pour « on » ?",
        "Remplacer par « il »."
      ],
      [
        "Astuce pour « a » ?",
        "Remplacer par « avait »."
      ]
    ]
  },
  {
    id: "psac-revision-french",
    grade: 6,
    title: "Révision PSAC",
    summary: "Réviser la grammaire, la conjugaison et l'écriture de l'année, avec une méthode pour l'examen.",
    sections: [
      {
        title: "Ce qu'il faut savoir",
        body: "**Grammaire :** nom, déterminant, adjectif (accord en genre et en nombre), types de phrases.\n\n**Conjugaison :** présent (1er groupe, être, avoir, aller, faire), futur simple.\n\n**Orthographe :** homophones a/à, et/est, son/sont, on/ont ; pluriel des noms (*-s*, *-x* : des bateaux, des jeux).\n\n**Écriture :** récit en cinq étapes, lettre ou message.\n\nFais une **fiche** par thème avec une règle et deux exemples."
      },
      {
        title: "Le jour de l'examen",
        body: "- Lis chaque consigne **deux fois** et souligne le verbe d'action : *conjugue, souligne, complète, écris*.\n- Commence par ce que tu sais faire.\n- Pour l'écriture : **plan** (5 minutes), rédaction, **relecture** (5 minutes).\n- En relisant, vérifie : les majuscules, les points, les accords (*les grandes maisons*), les terminaisons des verbes.\n\nUne astuce de relecture : lis ton texte **phrase par phrase** en te demandant « Qui fait l'action ? » pour vérifier l'accord du verbe."
      }
    ],
    facts: [
      {
        name: "Accord de l'adjectif",
        note: "Il s'accorde en genre et en nombre avec le nom : des fleurs rouges."
      },
      {
        name: "Pluriel en -x",
        note: "Les noms en -eau, -au, -eu prennent souvent un x : des bateaux, des jeux."
      },
      {
        name: "Relecture",
        note: "Vérifier majuscules, points, accords et terminaisons."
      }
    ],
    quiz: [
      {
        q: "Accorde : des chemises ___ (blanc)",
        options: [
          "blanches",
          "blanc",
          "blancs",
          "blanche"
        ],
        answer: 0,
        why: "Chemises est féminin pluriel : blanches."
      },
      {
        q: "Le pluriel de « un gâteau » ?",
        options: [
          "des gâteaus",
          "des gâteaux",
          "des gâteau",
          "des gâteauxs"
        ],
        answer: 1,
        why: "Les noms en -eau prennent un x."
      },
      {
        q: "Demain, je ___ (finir) mon livre.",
        options: [
          "finis",
          "finissais",
          "finirai",
          "finirais"
        ],
        answer: 2,
        why: "Futur simple : finir + ai."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Ils on gagné.",
          "Il sont parti.",
          "Elle à faim.",
          "Ils ont gagné."
        ],
        answer: 3,
        why: "Ont = avaient (verbe avoir)."
      }
    ],
    written: {
      prompt: "En 30 minutes : écris un message de 80 à 100 mots à ton cousin pour l'inviter à ton anniversaire. Donne la date, le lieu, l'heure et ce que vous ferez (au futur). Relis-toi avec la liste de vérification.",
      outline: "Formule d'appel et de fin ; date, lieu, heure ; activités au futur simple correctement conjugué ; accords et homophones justes ; ponctuation."
    },
    cards: [
      [
        "Pluriel de « un jeu » ?",
        "Des jeux."
      ],
      [
        "Que vérifier en relisant ?",
        "Majuscules, points, accords, terminaisons."
      ],
      [
        "Combien de temps pour le plan ?",
        "Environ 5 minutes."
      ]
    ]
  }
];
