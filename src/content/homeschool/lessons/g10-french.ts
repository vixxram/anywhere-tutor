import type { HsLesson } from "../types";

// Grade 10 french: the full year, one lesson per unit of the year plan, in order.

export const g10French: HsLesson[] = [
  {
    id: "temps-recit-g10",
    grade: 10,
    title: "Les temps du récit",
    summary: "Employer le passé simple, l'imparfait et le plus-que-parfait pour raconter une histoire au passé.",
    sections: [
      {
        title: "Former le passé simple",
        body: "Le **passé simple** est le temps du récit écrit. On l'emploie surtout à la **3e personne**.\n\n| | -er (parler) | -ir / -re (finir, prendre) | en -u (courir) |\n|---|---|---|---|\n| il, elle | parl**a** | fin**it**, pr**it** | cour**ut** |\n| ils, elles | parl**èrent** | fin**irent**, pr**irent** | cour**urent** |\n\nToutes les personnes de *parler* : je parlai, tu parlas, il parla, nous parlâmes, vous parlâtes, ils parlèrent.\n\n**Verbes irréguliers à connaître :**\n- être → il **fut**, ils **furent**\n- avoir → il **eut**, ils **eurent**\n- faire → il **fit**, ils **firent**\n- venir → il **vint**, ils **vinrent**\n- voir → il **vit**, ils **virent**\n\nAttention : *il parla* (passé simple) ≠ *il parlait* (imparfait)."
      },
      {
        title: "Imparfait ou passé simple ?",
        body: "Les deux temps travaillent **ensemble** dans un récit.\n\n| Imparfait | Passé simple |\n|---|---|\n| le **décor**, l'arrière-plan | les **actions principales** |\n| les descriptions, les sentiments | les événements soudains, achevés |\n| les **habitudes** (*chaque matin…*) | une suite d'actions (*il se leva, ouvrit…*) |\n| une action **en cours** | l'action qui **interrompt** |\n\n**Exemple :** *Le soleil **se couchait** sur le lagon de Mahébourg. Les pêcheurs **rentraient** lentement. Soudain, un cri **retentit**. Ravi **se retourna** et **aperçut** une barque en difficulté.*\n\n- *se couchait*, *rentraient* : le décor (imparfait)\n- *retentit*, *se retourna*, *aperçut* : les événements (passé simple)\n\nAstuce : des mots comme **soudain**, **tout à coup**, **un jour** annoncent souvent le passé simple."
      },
      {
        title: "Le plus-que-parfait",
        body: "Le **plus-que-parfait** exprime une action **antérieure** à une autre action passée.\n\n**Formation :** auxiliaire *avoir* ou *être* à l'**imparfait** + **participe passé**.\n- *j'avais mangé*, *elle était partie*, *nous avions fini*\n\n**Exemple :** *Quand Leena **arriva** à la gare, le train **était** déjà **parti**.* Le départ du train a eu lieu **avant** l'arrivée de Leena.\n\n**Résumé des valeurs :**\n\n| Temps | Rôle |\n|---|---|\n| passé simple | action de premier plan |\n| imparfait | arrière-plan, description, habitude |\n| plus-que-parfait | action antérieure (retour en arrière) |\n\nDans une composition, choisis **soit** le passé simple **soit** le passé composé comme temps principal, et garde-le jusqu'à la fin."
      }
    ],
    facts: [
      {
        name: "Passé simple",
        note: "Temps des actions principales et achevées du récit écrit : il parla, il finit, il fut, il eut."
      },
      {
        name: "Imparfait",
        note: "Décor, description, habitude, action en cours : il faisait beau, elle marchait."
      },
      {
        name: "Plus-que-parfait",
        note: "Auxiliaire à l'imparfait + participe passé ; action antérieure à une autre action passée."
      },
      {
        name: "Terminaisons en -er au passé simple",
        note: "je parlai, tu parlas, il parla, nous parlâmes, vous parlâtes, ils parlèrent."
      }
    ],
    quiz: [
      {
        q: "Quel est le passé simple de « ils font » ?",
        options: [
          "ils faisaient",
          "ils firent",
          "ils ont fait",
          "ils feront"
        ],
        answer: 1,
        why: "Faire au passé simple : il fit, ils firent."
      },
      {
        q: "« Il pleuvait quand Zoé ___ la maison. » Choisis la bonne forme.",
        options: [
          "quittait",
          "avait quitté",
          "quitta",
          "quitte"
        ],
        answer: 2,
        why: "L'action soudaine qui interrompt le décor est au passé simple."
      },
      {
        q: "Quel temps exprime une habitude dans le passé ?",
        options: [
          "le passé simple",
          "le futur",
          "le plus-que-parfait",
          "l'imparfait"
        ],
        answer: 3,
        why: "L'imparfait exprime l'habitude : chaque soir, il lisait."
      },
      {
        q: "« Quand nous arrivâmes, la fête ___ déjà ___. »",
        options: [
          "avait / commencé",
          "a / commencé",
          "aura / commencé",
          "commença / —"
        ],
        answer: 0,
        why: "La fête a commencé avant l'arrivée : plus-que-parfait."
      }
    ],
    written: {
      prompt: "Récris ce texte au passé en employant correctement l'imparfait, le passé simple et le plus-que-parfait : « Il fait nuit. Jean marche le long de la plage. Il a oublié sa lampe chez lui. Soudain, il entend un bruit. Il s'arrête et regarde autour de lui. »",
      outline: "Il faisait nuit (imparfait, décor). Jean marchait le long de la plage (imparfait, action en cours). Il avait oublié sa lampe chez lui (plus-que-parfait, antériorité). Soudain, il entendit un bruit (passé simple). Il s'arrêta et regarda autour de lui (passé simple, suite d'actions). Un point par verbe correct."
    },
    cards: [
      [
        "Passé simple de « être » (il)",
        "Il fut."
      ],
      [
        "Temps du décor dans un récit",
        "L'imparfait."
      ],
      [
        "Formation du plus-que-parfait",
        "Avoir/être à l'imparfait + participe passé."
      ],
      [
        "Passé simple de « venir » (ils)",
        "Ils vinrent."
      ]
    ]
  },
  {
    id: "subjonctif",
    grade: 10,
    title: "Le subjonctif présent",
    summary: "How to form the present subjunctive and when French requires it.",
    sections: [
      {
        title: "Former le subjonctif",
        body: "Prends le radical de **ils** au présent, enlève **-ent**, ajoute : **-e, -es, -e, -ions, -iez, -ent**.\n\n- ils parl-ent → que je parl**e**\n- ils finiss-ent → que tu finiss**es**\n- ils prenn-ent → qu'il prenn**e** (mais que nous pren**ions**)\n\nIrréguliers à connaître : **être** (que je sois, que nous soyons), **avoir** (que j'aie, qu'il ait), **faire** (que je fasse), **aller** (que j'aille, que nous allions), **pouvoir** (que je puisse), **savoir** (que je sache), **vouloir** (que je veuille)."
      },
      {
        title: "Quand l'utiliser",
        body: "Le subjonctif s'emploie après des expressions de :\n- **volonté** : *Je veux que tu* ***viennes****.*\n- **obligation** : *Il faut que nous* ***partions****.*\n- **sentiment** : *Je suis content qu'il* ***soit*** *là.*\n- **doute** : *Je doute qu'elle* ***puisse*** *venir.*\n- certaines conjonctions : *bien que, pour que, avant que, à condition que*.\n\nAttention : après *penser que* et *croire que* à la forme affirmative, on utilise l'**indicatif** : *Je pense qu'il* ***vient****.*"
      }
    ],
    facts: [
      {
        name: "Formation du subjonctif",
        note: "Radical de ils au présent + -e, -es, -e, -ions, -iez, -ent."
      },
      {
        name: "Il faut que",
        note: "Toujours suivi du subjonctif."
      },
      {
        name: "Penser que / croire que",
        note: "Indicatif à l'affirmatif, subjonctif à la forme négative ou interrogative."
      }
    ],
    quiz: [
      {
        q: "Il faut que tu ___ (faire) tes devoirs.",
        options: [
          "fais",
          "fasses",
          "feras",
          "faisais"
        ],
        answer: 1,
        why: "Il faut que + subjonctif : fasses."
      },
      {
        q: "Je veux que vous ___ (être) à l'heure.",
        options: [
          "êtes",
          "soyez",
          "serez",
          "étiez"
        ],
        answer: 1,
        why: "Être au subjonctif : soyez."
      },
      {
        q: "Bien qu'il ___ (pleuvoir), nous sortons.",
        options: [
          "pleut",
          "pleuve",
          "pleuvra",
          "pleuvait"
        ],
        answer: 1,
        why: "Bien que + subjonctif."
      },
      {
        q: "Je pense qu'elle ___ raison.",
        options: [
          "ait",
          "a",
          "aie",
          "aura eu"
        ],
        answer: 1,
        why: "Penser que à l'affirmatif : indicatif."
      }
    ],
    written: {
      prompt: "Écris un paragraphe de 100 mots de conseils à un ami qui prépare ses examens. Utilise au moins cinq verbes au subjonctif après des expressions différentes (il faut que, je souhaite que, pour que, bien que, avant que...).",
      outline: "Cinq subjonctifs corrects après cinq déclencheurs variés; formes irrégulières correctes; texte cohérent sur le thème."
    },
    cards: [
      [
        "Subjonctif de aller : que je / que nous",
        "que j'aille / que nous allions"
      ],
      [
        "Trois conjonctions + subjonctif",
        "bien que, pour que, avant que"
      ],
      [
        "« Je crois que » à l'affirmatif + ?",
        "Indicatif."
      ]
    ]
  },
  {
    id: "lettre-formelle",
    grade: 10,
    title: "La lettre formelle",
    summary: "Writing a formal letter in French: layout, set phrases and register.",
    sections: [
      {
        title: "La présentation",
        body: "- **En haut à gauche** : tes nom et adresse.\n- **À droite** : le nom et l'adresse du destinataire, puis le lieu et la date (*Port-Louis, le 5 juin 2027*).\n- **Objet** : le sujet de la lettre (*Objet : demande de stage*).\n- **Formule d'appel** : *Madame, Monsieur,*\n- **Corps** : introduction (pourquoi tu écris), développement, conclusion.\n- **Formule de politesse** puis signature."
      },
      {
        title: "Les formules utiles",
        body: "- Commencer : *Je me permets de vous écrire afin de... / Suite à votre annonce parue dans...*\n- Demander : *Je vous serais reconnaissant(e) de bien vouloir...*\n- Conclure : *Dans l'attente de votre réponse,*\n- Formule de politesse : *je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.*\n\nRegistre **soutenu** : vouvoiement, pas d'abréviations, phrases complètes, conditionnel de politesse (*je souhaiterais, pourriez-vous*)."
      }
    ],
    facts: [
      {
        name: "Formule d'appel",
        note: "Madame, Monsieur, (si le nom est inconnu)."
      },
      {
        name: "Formule de politesse",
        note: "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées."
      },
      {
        name: "Registre soutenu",
        note: "Vouvoiement, conditionnel de politesse, pas d'abréviations."
      }
    ],
    quiz: [
      {
        q: "Comment commence une lettre au directeur d'un hôtel ?",
        options: [
          "Salut,",
          "Cher ami,",
          "Madame, Monsieur,",
          "Coucou,"
        ],
        answer: 2,
        why: "Formule d'appel formelle."
      },
      {
        q: "« Je souhaiterais » est un exemple de :",
        options: [
          "futur",
          "conditionnel de politesse",
          "passé composé",
          "impératif"
        ],
        answer: 1,
        why: "Le conditionnel adoucit la demande."
      },
      {
        q: "Où écrit-on l'objet ?",
        options: [
          "Après la signature",
          "Avant la formule d'appel",
          "Dans la conclusion",
          "Nulle part"
        ],
        answer: 1,
        why: "L'objet précède Madame, Monsieur."
      },
      {
        q: "Dans une lettre formelle, on utilise :",
        options: [
          "tu",
          "vous",
          "on",
          "toi"
        ],
        answer: 1,
        why: "Le vouvoiement est de rigueur."
      }
    ],
    written: {
      prompt: "Écris une lettre formelle (150 mots) au responsable d'un hôtel de Belle Mare pour demander un stage d'été à la réception.",
      outline: "Présentation complète (adresses, lieu/date, objet); Madame, Monsieur; introduction avec la raison; qualités et disponibilités; demande polie au conditionnel; formule de politesse correcte; vouvoiement constant."
    },
    cards: [
      [
        "Formule pour conclure avant la politesse",
        "Dans l'attente de votre réponse,"
      ],
      [
        "Où mettre le lieu et la date ?",
        "À droite, sous l'adresse du destinataire."
      ],
      [
        "Une phrase pour commencer",
        "Je me permets de vous écrire afin de..."
      ]
    ]
  },
  {
    id: "vocabulaire-g10",
    grade: 10,
    title: "Enrichir son vocabulaire",
    summary: "Utiliser des synonymes précis, les familles de mots et les bons registres de langue pour écrire avec plus de justesse.",
    sections: [
      {
        title: "Synonymes et verbes précis",
        body: "Évite les **verbes passe-partout** : *faire, dire, avoir, mettre, voir, il y a*.\n\n| Au lieu de… | Écris plutôt… |\n|---|---|\n| faire un gâteau | **préparer** un gâteau |\n| faire un voyage | **effectuer** un voyage |\n| dire un secret | **confier** un secret |\n| dire son avis | **exprimer** son avis |\n| avoir un prix | **remporter** un prix |\n| mettre un manteau | **enfiler** un manteau |\n| voir un film | **regarder** un film |\n| il y a des arbres | des arbres **bordent** la route |\n\nLes **synonymes** ont un sens proche mais pas toujours identique : *regarder* (volontairement), *apercevoir* (rapidement, de loin), *contempler* (longuement, avec admiration).\n\nUn **antonyme** a le sens contraire : *généreux* / *avare*."
      },
      {
        title: "Familles de mots et registres",
        body: "Une **famille de mots** regroupe les mots formés sur le même **radical** :\n*terre* → terrain, terrestre, enterrer, atterrir, territoire.\n\n**Préfixes et suffixes utiles :**\n- **in-, im-, dé-** (contraire) : *possible → impossible ; faire → défaire*\n- **re-** (de nouveau) : *relire*\n- **-able** (qui peut être) : *lavable*\n- **-ment** (adverbe) : *rapide → rapidement*\n\n**Les registres de langue :**\n\n| Familier | Courant | Soutenu |\n|---|---|---|\n| bosser | travailler | œuvrer |\n| une bagnole | une voiture | une automobile |\n| avoir la trouille | avoir peur | être effrayé |\n\nDans une composition, une lettre formelle ou un discours, emploie le registre **courant** ou **soutenu**. Le registre familier n'est acceptable que dans un dialogue, pour faire parler un personnage."
      }
    ],
    facts: [
      {
        name: "Verbes passe-partout",
        note: "Faire, dire, avoir, mettre, voir, il y a : à remplacer par un verbe précis."
      },
      {
        name: "Famille de mots",
        note: "Mots formés sur le même radical : terre, terrain, atterrir."
      },
      {
        name: "Registres de langue",
        note: "Familier, courant, soutenu ; à l'écrit scolaire, courant ou soutenu."
      },
      {
        name: "Préfixes de contraire",
        note: "in-, im-, il-, ir-, dé-, dés- : impossible, illisible, défaire."
      }
    ],
    quiz: [
      {
        q: "Quel verbe remplace le mieux « dire » dans « dire un secret à une amie » ?",
        options: [
          "parler",
          "crier",
          "confier",
          "écrire"
        ],
        answer: 2,
        why: "On confie un secret : le verbe est précis et juste."
      },
      {
        q: "Quel mot n'appartient PAS à la famille de « terre » ?",
        options: [
          "terrain",
          "atterrir",
          "territoire",
          "terrible"
        ],
        answer: 3,
        why: "« Terrible » vient de « terreur », pas de « terre »."
      },
      {
        q: "Quel est le registre de « une bagnole » ?",
        options: [
          "familier",
          "courant",
          "soutenu",
          "technique"
        ],
        answer: 0,
        why: "« Bagnole » est un mot familier pour « voiture »."
      },
      {
        q: "Quel est l'antonyme de « généreux » ?",
        options: [
          "gentil",
          "avare",
          "riche",
          "honnête"
        ],
        answer: 1,
        why: "Avare signifie qui ne veut pas donner : le contraire de généreux."
      }
    ],
    written: {
      prompt: "Améliore ce paragraphe en remplaçant les verbes passe-partout et les mots familiers par des termes précis et d'un registre courant : « Samedi, on a fait une balade à Chamarel. Il y avait plein d'arbres. On a vu une super cascade. Mon frère avait la trouille de s'approcher. Après, on a mis nos affaires dans la bagnole et on est rentrés. »",
      outline: "Remplacements précis et justes, par exemple : effectué une promenade / nous nous sommes promenés ; de nombreux arbres bordaient le chemin ; nous avons admiré une magnifique cascade ; mon frère avait peur / était effrayé ; nous avons rangé nos affaires dans la voiture ; « on » remplacé par « nous ». Registre courant ou soutenu tenu partout ; orthographe et accords corrects."
    },
    cards: [
      [
        "Verbe précis pour « mettre un manteau »",
        "Enfiler un manteau."
      ],
      [
        "Registre de « avoir la trouille »",
        "Familier (courant : avoir peur)."
      ],
      [
        "Préfixe « re- »",
        "De nouveau : relire, refaire."
      ]
    ]
  },
  {
    id: "comprehension-g10",
    grade: 10,
    title: "Comprendre un texte littéraire",
    summary: "Identifier le narrateur, le point de vue et les champs lexicaux, et justifier ses réponses par des citations.",
    sections: [
      {
        title: "Narrateur et point de vue",
        body: "Le **narrateur** est celui qui raconte (ce n'est pas forcément l'auteur).\n\n- Narrateur **personnage** : il raconte à la 1re personne (*je*).\n- Narrateur **extérieur** : il raconte à la 3e personne (*il, elle*).\n\nLe **point de vue** (ou focalisation) indique ce que le lecteur sait :\n\n| Point de vue | Ce que l'on sait |\n|---|---|\n| **interne** | ce que voit et pense **un** personnage |\n| **externe** | seulement ce qu'un témoin verrait, sans les pensées |\n| **omniscient** | tout : pensées de tous, passé, avenir |\n\n**Exemple :** *Mila ne savait pas pourquoi son cœur battait si fort. Le vieux pêcheur, lui, savait déjà que la tempête approchait.* → point de vue **omniscient** : on connaît les pensées de deux personnages."
      },
      {
        title: "Champs lexicaux et réponses justifiées",
        body: "Un **champ lexical** est un ensemble de mots qui se rapportent au **même thème**.\n\n*La mer grondait, les vagues se brisaient, le vent hurlait, l'écume giflait les rochers.* → champ lexical de la **violence** (et de la tempête). Il crée une atmosphère **menaçante**.\n\n**Répondre à une question de compréhension :**\n1. Lis la question deux fois et repère le **mot clé** (*pourquoi*, *relevez*, *justifiez*).\n2. Réponds par une **phrase complète**.\n3. **Justifie** avec une citation courte entre guillemets.\n4. Explique en quoi la citation prouve ta réponse.\n\n**Exemple :** *Le personnage est inquiet. En effet, il « regarde sans cesse vers la porte », ce qui montre qu'il attend quelque chose avec angoisse.*\n\nQuand on te demande de répondre « avec tes propres mots », reformule : ne recopie pas le texte."
      }
    ],
    facts: [
      {
        name: "Narrateur",
        note: "Celui qui raconte : personnage (je) ou extérieur (il, elle)."
      },
      {
        name: "Points de vue",
        note: "Interne (un personnage), externe (témoin), omniscient (tout savoir)."
      },
      {
        name: "Champ lexical",
        note: "Ensemble de mots liés au même thème ; il crée une atmosphère."
      },
      {
        name: "Réponse justifiée",
        note: "Phrase complète + citation courte entre guillemets + explication."
      }
    ],
    quiz: [
      {
        q: "« Je descendis vers le port sans me retourner. » Quel est le narrateur ?",
        options: [
          "Un narrateur extérieur",
          "L'éditeur",
          "Un narrateur personnage",
          "Aucun narrateur"
        ],
        answer: 2,
        why: "Le récit est à la 1re personne : le narrateur est un personnage."
      },
      {
        q: "Dans quel point de vue le lecteur connaît-il les pensées de tous les personnages ?",
        options: [
          "externe",
          "interne",
          "neutre",
          "omniscient"
        ],
        answer: 3,
        why: "Le narrateur omniscient sait tout de tous les personnages."
      },
      {
        q: "« sourire, rire, joie, fête, danser » forment le champ lexical de :",
        options: [
          "la gaieté",
          "la tristesse",
          "la peur",
          "la nature"
        ],
        answer: 0,
        why: "Tous ces mots expriment le bonheur et la gaieté."
      },
      {
        q: "Qu'est-ce qui rend une réponse de compréhension complète ?",
        options: [
          "Une citation seule",
          "Une phrase complète, une citation et une explication",
          "Un seul mot",
          "Recopier tout le paragraphe"
        ],
        answer: 1,
        why: "Il faut répondre, prouver par le texte puis expliquer."
      }
    ],
    written: {
      prompt: "Lis cet extrait : « Kavi avançait dans la forêt sombre. Les branches craquaient sous ses pas, une chouette poussa un cri lugubre, et l'ombre des arbres semblait se refermer sur lui. Il serra plus fort la lanterne. » (a) Quel est le point de vue ? Justifie. (b) Relève le champ lexical dominant et dis quelle atmosphère il crée. (c) Que ressent Kavi ? Justifie avec une citation.",
      outline: "(a) Point de vue interne (ou narrateur extérieur qui suit Kavi) : on perçoit la forêt à travers ses sensations, « semblait se refermer sur lui ». (b) Champ lexical de l'obscurité / de la peur : sombre, ombre, lugubre, craquaient ; atmosphère inquiétante, menaçante. (c) Kavi a peur : « il serra plus fort la lanterne », geste qui montre qu'il cherche à se rassurer. Réponses en phrases complètes avec citations."
    },
    cards: [
      [
        "Point de vue interne",
        "On voit et pense avec un seul personnage."
      ],
      [
        "Champ lexical",
        "Mots liés au même thème."
      ],
      [
        "Structure d'une réponse justifiée",
        "Réponse + citation + explication."
      ]
    ]
  },
  {
    id: "essai-g10",
    grade: 10,
    title: "La composition : le récit et la description",
    summary: "Construire un récit captivant et une description vivante, avec un plan clair et une langue riche.",
    sections: [
      {
        title: "Le récit",
        body: "Un bon récit suit le **schéma narratif** :\n\n1. **Situation initiale** : qui ? où ? quand ? (à l'imparfait)\n2. **Élément perturbateur** : un événement change tout (*Soudain…*)\n3. **Péripéties** : les actions et obstacles\n4. **Dénouement** : le problème se résout\n5. **Situation finale** : ce qui a changé\n\n**Conseils :**\n- Peu de personnages, une durée courte, un seul événement principal.\n- Commence de façon accrocheuse : par une action ou un dialogue.\n- Montre les émotions par les gestes : *Ses mains tremblaient* plutôt que *il avait peur*.\n- Ponctue bien le dialogue : guillemets « », tirets pour les changements d'interlocuteur, verbes de parole variés (*murmura, s'écria, répliqua*).\n- Garde le même temps principal (passé simple ou passé composé) du début à la fin."
      },
      {
        title: "La description",
        body: "La **description** fait **voir** et **ressentir** un lieu, une personne ou un moment.\n\n**Les cinq sens :**\n- la vue : *les toits rouges, la montagne bleutée*\n- l'ouïe : *le chant des martins, le bruit des vagues*\n- l'odorat : *l'odeur du pain chaud, des épices*\n- le toucher : *le sable brûlant sous les pieds*\n- le goût : *le sel sur les lèvres*\n\n**Organiser la description :**\n- du **plus large** au **plus précis** (le marché → un étal → les mains du vendeur)\n- avec des **indicateurs de lieu** : *au premier plan, à gauche, au loin, au-dessus*\n\n**Enrichir :** adjectifs précis, **comparaisons** (*comme*), **métaphores**, **personnifications** (*le vent chantait dans les filaos*).\n\nLa description se fait surtout à l'**imparfait** dans un récit au passé."
      },
      {
        title: "Planifier et se relire",
        body: "**Avant d'écrire (5 à 10 minutes) :**\n- Souligne les mots clés du sujet.\n- Note une ligne par partie du plan.\n- Choisis une première phrase forte et une fin.\n\n**Paragraphes :** un paragraphe par étape ; va à la ligne à chaque changement de lieu, de moment ou d'interlocuteur.\n\n**Relecture (5 minutes) :**\n- accords sujet-verbe et adjectifs\n- participes passés\n- temps cohérents\n- ponctuation et majuscules\n- longueur demandée respectée\n\n**Exemple d'ouverture :** *« Ne regarde surtout pas en bas ! » cria Zoé. Mais il était trop tard : Ravi avait déjà vu le vide sous la passerelle.*"
      }
    ],
    facts: [
      {
        name: "Schéma narratif",
        note: "Situation initiale, élément perturbateur, péripéties, dénouement, situation finale."
      },
      {
        name: "Description",
        note: "Faire voir et ressentir avec les cinq sens, du général au particulier, surtout à l'imparfait."
      },
      {
        name: "Dialogue",
        note: "Guillemets « », tiret à chaque changement d'interlocuteur, verbes de parole variés."
      },
      {
        name: "Montrer plutôt que dire",
        note: "Exprimer les émotions par des gestes et des sensations."
      }
    ],
    quiz: [
      {
        q: "Quelle étape vient juste après la situation initiale ?",
        options: [
          "Le dénouement",
          "Les péripéties",
          "La situation finale",
          "L'élément perturbateur"
        ],
        answer: 3,
        why: "L'élément perturbateur rompt l'équilibre de départ."
      },
      {
        q: "Quelle phrase « montre » l'émotion au lieu de la nommer ?",
        options: [
          "Ses jambes se mirent à trembler.",
          "Il avait très peur.",
          "La peur était grande.",
          "Il était effrayé."
        ],
        answer: 0,
        why: "Le geste fait comprendre la peur sans la nommer."
      },
      {
        q: "« Le vent chantait dans les filaos » est :",
        options: [
          "une comparaison",
          "une personnification",
          "une énumération",
          "un dialogue"
        ],
        answer: 1,
        why: "Le vent reçoit une action humaine : chanter."
      },
      {
        q: "À quel temps écrit-on surtout la description dans un récit au passé ?",
        options: [
          "le passé simple",
          "le futur",
          "l'imparfait",
          "le conditionnel"
        ],
        answer: 2,
        why: "L'imparfait est le temps du décor et de la description."
      }
    ],
    written: {
      prompt: "Sujet : « Ce jour-là, la mer était différente. » Écris un récit (250 à 350 mots) qui contient au moins un paragraphe de description et un court dialogue.",
      outline: "Schéma narratif complet et cohérent ; ouverture accrocheuse ; paragraphe descriptif avec au moins trois sens et des images (comparaison, personnification) ; dialogue bien ponctué avec verbes de parole variés ; temps du récit cohérents (imparfait / passé simple ou passé composé) ; paragraphes ; vocabulaire précis ; accords et orthographe corrects."
    },
    cards: [
      [
        "Les 5 étapes du schéma narratif",
        "Situation initiale, élément perturbateur, péripéties, dénouement, situation finale."
      ],
      [
        "Indicateurs de lieu",
        "Au premier plan, à gauche, au loin, au-dessus…"
      ],
      [
        "Verbes de parole variés",
        "Murmurer, s'écrier, répliquer, demander…"
      ]
    ]
  },
  {
    id: "participes-g10",
    grade: 10,
    title: "Les accords du participe passé",
    summary: "Accorder correctement le participe passé avec être, avec avoir, et dans les verbes pronominaux.",
    sections: [
      {
        title: "Avec être et employé seul",
        body: "**Participe passé employé seul** (comme un adjectif) : il s'accorde avec le **nom** qu'il qualifie.\n- *des fenêtres **ouvertes***, *une lettre **écrite** à la main*\n\n**Avec l'auxiliaire être** : il s'accorde en **genre et en nombre avec le sujet**.\n- *Leena est **partie**.*\n- *Les touristes sont **arrivés** à Grand-Baie.*\n- *Mila et Zoé sont **venues** hier.*\n\nVerbes conjugués avec *être* : aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, tomber, rester, retourner, devenir… et tous les verbes à la **voix passive** :\n- *La route a été **réparée**.* *Les récoltes ont été **détruites** par le cyclone.*\n\n**Astuce :** pose la question *qui est-ce qui ?* pour trouver le sujet, puis accorde."
      },
      {
        title: "Avec avoir",
        body: "Avec **avoir**, le participe passé **ne s'accorde pas avec le sujet**.\n- *Elles ont **mangé**.* (pas d'accord)\n\nIl s'accorde avec le **COD** seulement si le COD est placé **avant** le verbe.\n\n| Phrase | COD | Place | Accord |\n|---|---|---|---|\n| Nous avons acheté **des mangues**. | des mangues | après | non : *acheté* |\n| **Les mangues** que nous avons achet**ées** | que (= les mangues) | avant | oui : *-ées* |\n| Nous **les** avons mang**ées**. | les (= les mangues) | avant | oui |\n\n**Méthode :**\n1. Auxiliaire *avoir* ? → cherche le COD (*avoir quoi ?*).\n2. Pas de COD, ou COD après → **pas d'accord**.\n3. COD avant (*que, le, la, les, l', me, te, nous, vous*) → accord avec ce COD.\n\n*La lettre que Ravi a écri**te***. *Ces photos, tu les as pri**ses** ?*"
      },
      {
        title: "Les verbes pronominaux",
        body: "Les verbes **pronominaux** (*se laver, se promener, s'écrire*) utilisent l'auxiliaire *être* aux temps composés.\n\n**Règle générale :** le participe s'accorde avec le **sujet**.\n- *Elle s'est **promenée** sur la plage.*\n- *Ils se sont **levés** tôt.*\n\n**Exceptions importantes :**\n- Si le verbe a un **COD placé après**, pas d'accord : *Elle s'est lav**é** les mains.* (COD : les mains, placé après)\n- Si *se* est un **complément indirect** (on dit *parler **à** quelqu'un*), pas d'accord : *Elles se sont **parlé**.* *Ils se sont **téléphoné**.*\n\n**Comparer :**\n- *Elle s'est lav**ée**.* (elle a lavé qui ? *se* = elle-même, COD avant → accord)\n- *Elle s'est lav**é** les cheveux.* (COD *les cheveux* après → pas d'accord)"
      }
    ],
    facts: [
      {
        name: "Avec être",
        note: "Le participe s'accorde avec le sujet : elles sont parties."
      },
      {
        name: "Avec avoir",
        note: "Pas d'accord avec le sujet ; accord avec le COD s'il est placé avant : les fleurs que nous avons cueillies."
      },
      {
        name: "Employé seul",
        note: "S'accorde avec le nom comme un adjectif : des portes fermées."
      },
      {
        name: "Pronominaux",
        note: "Accord avec le sujet en général ; pas d'accord si un COD suit ou si se est complément indirect (ils se sont parlé)."
      }
    ],
    quiz: [
      {
        q: "Complète : « Les filles sont ___ à la plage. »",
        options: [
          "allé",
          "allées",
          "allés",
          "aller"
        ],
        answer: 1,
        why: "Avec être, accord avec le sujet féminin pluriel : allées."
      },
      {
        q: "Complète : « Les gâteaux que Priya a ___ étaient délicieux. »",
        options: [
          "préparé",
          "préparée",
          "préparés",
          "préparées"
        ],
        answer: 2,
        why: "COD « que » (= les gâteaux, masc. pl.) placé avant : préparés."
      },
      {
        q: "Complète : « Elles ont ___ toute la journée. »",
        options: [
          "travaillées",
          "travaillés",
          "travaillée",
          "travaillé"
        ],
        answer: 3,
        why: "Avec avoir et sans COD placé avant : pas d'accord."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Elle s'est coupé le doigt.",
          "Elle s'est coupée le doigt.",
          "Elle s'est coupés le doigt.",
          "Elle s'est coupées le doigt."
        ],
        answer: 0,
        why: "Le COD « le doigt » est placé après : pas d'accord."
      }
    ],
    written: {
      prompt: "Accorde les participes passés entre parenthèses et justifie chaque accord : (a) La maison que nous avons (visiter) était ancienne. (b) Mes cousines sont (arriver) de Rodrigues. (c) Ils ont (acheter) des billets pour le concert. (d) Elles se sont (téléphoner) hier soir. (e) Ces chansons, nous les avons (écouter) cent fois.",
      outline: "(a) visitée : avoir, COD « que » = la maison, placé avant. (b) arrivées : être, accord avec le sujet féminin pluriel. (c) acheté : avoir, COD « des billets » placé après. (d) téléphoné : téléphoner à quelqu'un, « se » est complément indirect. (e) écoutées : COD « les » = ces chansons, placé avant. Un point par accord correct et justifié."
    },
    cards: [
      [
        "Accord avec être",
        "Avec le sujet."
      ],
      [
        "Accord avec avoir",
        "Avec le COD seulement s'il est placé avant."
      ],
      [
        "« Ils se sont parlé » : pourquoi pas d'accord ?",
        "Parler à quelqu'un : se est complément indirect."
      ],
      [
        "« Les lettres que tu as ___ (écrire) »",
        "Écrites."
      ]
    ]
  },
  {
    id: "argumentation-g10",
    grade: 10,
    title: "La dissertation argumentative",
    summary: "Défendre une thèse avec des arguments organisés, des exemples et des connecteurs logiques.",
    sections: [
      {
        title: "Thèse, arguments, exemples",
        body: "Un texte **argumentatif** cherche à **convaincre** le lecteur.\n\n- **Thèse** : l'opinion défendue. *Il faut limiter l'usage du téléphone portable chez les adolescents.*\n- **Argument** : une raison qui soutient la thèse. *Le téléphone réduit le temps de sommeil.*\n- **Exemple** : un fait concret qui illustre l'argument. *Beaucoup d'élèves regardent leur écran tard le soir et arrivent fatigués en classe.*\n\n**Un paragraphe argumentatif :**\n1. Annonce l'**argument** (phrase claire).\n2. **Explique**-le.\n3. Donne un **exemple** précis.\n4. **Conclus** en revenant à la thèse.\n\nL'**antithèse** est l'opinion opposée. Pour être convaincant, il faut la reconnaître puis la **réfuter** : *Certes, le téléphone permet de joindre sa famille. Cependant, un usage limité suffit pour cela.*"
      },
      {
        title: "Plan et connecteurs",
        body: "**Deux plans courants :**\n\n| Plan | Quand l'utiliser |\n|---|---|\n| **Plan thématique** : 3 arguments pour la thèse | *Montrez que…*, *Pourquoi faut-il… ?* |\n| **Plan dialectique** : thèse, antithèse, synthèse | *Pensez-vous que… ?*, *Discutez.* |\n\n**Introduction :** amener le sujet, poser la question, annoncer le plan.\n**Conclusion :** répondre clairement à la question, puis **ouvrir** sur une réflexion plus large.\n\n**Connecteurs logiques :**\n- ajouter : *de plus, en outre, par ailleurs*\n- opposer : *mais, cependant, pourtant, en revanche*\n- concéder : *certes… mais, bien que* (+ subjonctif)\n- expliquer : *car, en effet, puisque*\n- conclure : *donc, ainsi, en conclusion*\n\n**Exemple :** *Certes, le tourisme apporte des emplois à l'île Maurice ; cependant, il doit respecter les lagons qui le rendent possible.*"
      }
    ],
    facts: [
      {
        name: "Thèse",
        note: "L'opinion que l'on défend ; l'antithèse est l'opinion opposée."
      },
      {
        name: "Paragraphe argumentatif",
        note: "Argument, explication, exemple, retour à la thèse."
      },
      {
        name: "Plan dialectique",
        note: "Thèse, antithèse, synthèse : pour les sujets qui demandent de discuter."
      },
      {
        name: "Concession",
        note: "Certes… mais / bien que + subjonctif : reconnaître l'autre avis avant de le réfuter."
      }
    ],
    quiz: [
      {
        q: "Quel connecteur exprime l'opposition ?",
        options: [
          "de plus",
          "car",
          "donc",
          "cependant"
        ],
        answer: 3,
        why: "« Cependant » introduit une idée qui s'oppose à la précédente."
      },
      {
        q: "Qu'est-ce qu'un exemple dans un texte argumentatif ?",
        options: [
          "Un fait concret qui illustre un argument",
          "L'opinion défendue",
          "La conclusion",
          "Une question au lecteur"
        ],
        answer: 0,
        why: "L'exemple rend l'argument concret et crédible."
      },
      {
        q: "Quel plan convient au sujet « Pensez-vous que l'école devrait commencer plus tard ? »",
        options: [
          "Un plan chronologique",
          "Un plan dialectique",
          "Un schéma narratif",
          "Une description"
        ],
        answer: 1,
        why: "La question invite à peser le pour et le contre."
      },
      {
        q: "Complète : « Bien qu'il ___ tard, nous continuons. »",
        options: [
          "est",
          "était",
          "soit",
          "sera"
        ],
        answer: 2,
        why: "« Bien que » est suivi du subjonctif : soit."
      }
    ],
    written: {
      prompt: "Sujet : « Faut-il interdire les sacs en plastique à usage unique ? » Rédige l'introduction et deux paragraphes argumentatifs complets (environ 250 mots).",
      outline: "Introduction : amorce sur la pollution, question posée, annonce du plan. Deux paragraphes : chacun avec argument clair, explication, exemple concret (déchets sur les plages, tortues ou poissons, alternatives réutilisables), retour à la thèse. Au moins une concession réfutée (certes… cependant). Connecteurs variés ; registre courant ou soutenu ; langue correcte."
    },
    cards: [
      [
        "Thèse / antithèse",
        "Opinion défendue / opinion opposée."
      ],
      [
        "Structure d'un paragraphe argumentatif",
        "Argument, explication, exemple, retour à la thèse."
      ],
      [
        "Connecteurs de concession",
        "Certes… mais ; bien que (+ subjonctif)."
      ]
    ]
  },
  {
    id: "concordance",
    grade: 10,
    title: "La concordance des temps",
    summary: "Choisir le temps du verbe de la subordonnée selon le temps du verbe principal, et réussir les phrases avec « si ».",
    sections: [
      {
        title: "Principale au présent ou au passé",
        body: "Le temps de la **subordonnée** dépend du temps de la **principale** et du rapport de temps (avant, en même temps, après).\n\n| Rapport | Principale au **présent** | Principale au **passé** |\n|---|---|---|\n| simultanéité | *Il dit qu'il **travaille**.* | *Il a dit qu'il **travaillait**.* |\n| antériorité | *Il dit qu'il **a travaillé**.* | *Il a dit qu'il **avait travaillé**.* |\n| postériorité | *Il dit qu'il **travaillera**.* | *Il a dit qu'il **travaillerait**.* |\n\n**À retenir :** quand la principale passe au passé,\n- présent → **imparfait**\n- passé composé → **plus-que-parfait**\n- futur → **conditionnel présent**\n\nC'est très utile au **discours indirect** : *Kavi annonce : « Je viendrai demain. »* → *Kavi a annoncé qu'il **viendrait** le lendemain.* (Les indicateurs de temps changent aussi : demain → le lendemain, hier → la veille.)"
      },
      {
        title: "Les phrases avec « si »",
        body: "Après **si** (condition), on n'emploie **jamais** le futur ni le conditionnel.\n\n| Si + … | Principale | Sens |\n|---|---|---|\n| **présent** | futur | condition réalisable |\n| **imparfait** | conditionnel présent | hypothèse, imaginaire |\n| **plus-que-parfait** | conditionnel passé | regret, passé irréel |\n\n- *S'il **pleut**, nous **resterons** à la maison.*\n- *Si j'**avais** un bateau, je **ferais** le tour de l'île.*\n- *Si tu **avais révisé**, tu **aurais réussi**.*\n\n❌ *Si j'aurais su…* ✅ *Si j'avais su…*\n\n**Conditionnel présent :** radical du futur + terminaisons de l'imparfait : *je ferais, nous serions, ils auraient*.\n**Conditionnel passé :** *avoir/être* au conditionnel + participe passé : *j'aurais fini, elle serait venue*."
      }
    ],
    facts: [
      {
        name: "Principale au passé",
        note: "Présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel."
      },
      {
        name: "Si + présent",
        note: "Principale au futur : s'il fait beau, nous irons à la plage."
      },
      {
        name: "Si + imparfait",
        note: "Principale au conditionnel présent : si j'étais riche, je voyagerais."
      },
      {
        name: "Si + plus-que-parfait",
        note: "Principale au conditionnel passé : si tu étais venu, tu aurais vu le spectacle."
      }
    ],
    quiz: [
      {
        q: "« Elle a dit qu'elle ___ le lendemain. » (venir)",
        options: [
          "viendra",
          "vient",
          "viendrait",
          "viendrais"
        ],
        answer: 2,
        why: "Futur dans le passé → conditionnel présent, 3e personne : viendrait."
      },
      {
        q: "« Si j'___ le temps, je t'aiderais. » (avoir)",
        options: [
          "aurais",
          "aurai",
          "eus",
          "avais"
        ],
        answer: 3,
        why: "Si + imparfait, principale au conditionnel présent."
      },
      {
        q: "« Si tu avais écouté, tu ___. » (comprendre)",
        options: [
          "aurais compris",
          "comprendras",
          "comprenais",
          "comprends"
        ],
        answer: 0,
        why: "Si + plus-que-parfait → conditionnel passé."
      },
      {
        q: "Discours indirect : « Je suis fatigué », dit Jean. → Jean a dit qu'il…",
        options: [
          "est fatigué",
          "était fatigué",
          "sera fatigué",
          "serait fatigué hier"
        ],
        answer: 1,
        why: "Principale au passé : présent → imparfait."
      }
    ],
    written: {
      prompt: "(a) Mets au discours indirect en commençant par « Leena et Ravi ont expliqué que… » : « Nous avons perdu nos billets. Nous prendrons le bus demain. Nous sommes inquiets. » (b) Complète : « Si nous ___ (partir) plus tôt, nous ___ (ne pas manquer) le train. » (c) Écris deux phrases avec « si » : une hypothèse sur le présent et une condition réalisable.",
      outline: "(a) Leena et Ravi ont expliqué qu'ils avaient perdu leurs billets (plus-que-parfait), qu'ils prendraient le bus le lendemain (conditionnel, demain → le lendemain) et qu'ils étaient inquiets (imparfait). (b) Si nous étions partis plus tôt, nous n'aurions pas manqué le train. (c) Ex. : Si j'étais ministre, je planterais des arbres (si + imparfait, conditionnel) ; S'il fait beau samedi, nous irons au Morne (si + présent, futur)."
    },
    cards: [
      [
        "Futur → ? quand la principale est au passé",
        "Conditionnel présent."
      ],
      [
        "Si + imparfait →",
        "Conditionnel présent."
      ],
      [
        "« Si j'aurais su » : correct ?",
        "Non : si j'avais su."
      ],
      [
        "« demain » au discours indirect passé",
        "Le lendemain."
      ]
    ]
  },
  {
    id: "article-g10",
    grade: 10,
    title: "Écrire un article ou un discours",
    summary: "Respecter la présentation et le ton d'un article de presse ou d'un discours adressé à un public.",
    sections: [
      {
        title: "L'article",
        body: "Un **article** est écrit pour un journal, un magazine scolaire ou un site.\n\n**Présentation :**\n- un **titre** court et accrocheur : *Nos plages méritent mieux !*\n- un **chapeau** (facultatif) : une ou deux phrases en gras qui résument l'essentiel\n- des **paragraphes** avec, si besoin, des **intertitres**\n- la **signature** de l'auteur\n\n**Le premier paragraphe** répond aux questions essentielles : **qui ? quoi ? où ? quand ? pourquoi ?**\n\n*Samedi dernier, une quarantaine d'élèves du collège ont nettoyé la plage de Flic en Flac pour sensibiliser le public à la pollution.*\n\n**Le ton :** informatif (on rapporte des faits) ou argumentatif (on donne son avis). On peut citer des témoins entre guillemets : *« Nous avons rempli trente sacs », raconte Zoé.*"
      },
      {
        title: "Le discours",
        body: "Un **discours** est écrit pour être **prononcé** devant un public.\n\n**Caractéristiques :**\n- une **adresse au public** au début : *Monsieur le Recteur, chers professeurs, chers camarades,*\n- des **pronoms** qui impliquent l'auditoire : *nous, vous*\n- des **questions oratoires** : *Pouvons-nous rester indifférents ?*\n- des **répétitions** et des **énumérations** pour marquer les esprits\n- des **connecteurs** clairs pour aider à suivre : *d'abord, ensuite, enfin*\n- une **conclusion** qui appelle à agir, puis des **remerciements** : *Je vous remercie de votre attention.*\n\n**Article ou discours ?**\n\n| Article | Discours |\n|---|---|\n| lu | écouté |\n| titre, chapeau, signature | adresse au public, remerciements |\n| souvent 3e personne | *nous*, *vous* |\n\nLis bien la consigne : elle précise le **destinataire**, le **but** et souvent les **points à traiter**."
      }
    ],
    facts: [
      {
        name: "Article",
        note: "Titre, chapeau, paragraphes, signature ; le début répond à qui, quoi, où, quand, pourquoi."
      },
      {
        name: "Discours",
        note: "Adresse au public, nous/vous, questions oratoires, appel à agir, remerciements."
      },
      {
        name: "Chapeau",
        note: "Courte introduction en gras sous le titre d'un article, qui résume l'essentiel."
      },
      {
        name: "Consigne",
        note: "Identifier le destinataire, le but et les points à traiter avant d'écrire."
      }
    ],
    quiz: [
      {
        q: "Qu'est-ce que le « chapeau » d'un article ?",
        options: [
          "La signature",
          "Une courte introduction qui résume l'essentiel",
          "Le dernier paragraphe",
          "Une photo"
        ],
        answer: 1,
        why: "Le chapeau, sous le titre, résume l'information principale."
      },
      {
        q: "Quelle phrase convient au début d'un discours ?",
        options: [
          "Par Leena, envoyée spéciale",
          "Titre : Le sport à l'école",
          "Chers camarades, chers professeurs,",
          "Fin de l'article"
        ],
        answer: 2,
        why: "Le discours commence par une adresse au public."
      },
      {
        q: "À quelles questions répond le premier paragraphe d'un article ?",
        options: [
          "Combien ? Lequel ?",
          "Aucune question",
          "Seulement pourquoi ?",
          "Qui ? Quoi ? Où ? Quand ? Pourquoi ?"
        ],
        answer: 3,
        why: "Le lecteur doit connaître l'essentiel dès le début."
      },
      {
        q: "« Pouvons-nous rester indifférents ? » est :",
        options: [
          "une question oratoire",
          "une énumération",
          "un chapeau",
          "un titre"
        ],
        answer: 0,
        why: "On n'attend pas de réponse : la question sert à convaincre."
      }
    ],
    written: {
      prompt: "Ton école organise une journée sans voitures pour réduire la pollution. Écris le discours que tu prononceras devant les élèves pour les encourager à venir à pied, à vélo ou en transport en commun (250 à 300 mots).",
      outline: "Adresse au public ; présentation du projet ; deux ou trois arguments (santé, air plus pur, moins d'embouteillages) avec exemples ; procédés oratoires (questions, nous/vous, énumération, répétition) ; connecteurs d'organisation ; appel à agir ; remerciements ; registre courant ou soutenu ; langue correcte."
    },
    cards: [
      [
        "Fin d'un discours",
        "Appel à agir, puis remerciements."
      ],
      [
        "Éléments de présentation d'un article",
        "Titre, chapeau, paragraphes, signature."
      ],
      [
        "Question oratoire",
        "Question qui n'attend pas de réponse et sert à convaincre."
      ]
    ]
  },
  {
    id: "style-g10",
    grade: 10,
    title: "Les figures de style",
    summary: "Reconnaître les principales figures de style et expliquer l'effet qu'elles produisent sur le lecteur.",
    sections: [
      {
        title: "Figures d'analogie et d'insistance",
        body: "**Figures d'analogie** (elles rapprochent deux réalités) :\n- **Comparaison** : avec un outil (*comme, tel, pareil à, semblable à*). *La mer brillait comme un miroir.*\n- **Métaphore** : rapprochement **sans** outil. *La mer était un miroir.*\n- **Personnification** : une chose agit comme une personne. *La montagne veillait sur le village.*\n\n**Figures d'insistance :**\n- **Hyperbole** : exagération. *Je te le répète pour la millième fois !*\n- **Anaphore** : répétition d'un mot en début de phrase ou de vers. ***Nous*** *voulons de l'air pur.* ***Nous*** *voulons des plages propres.*\n- **Énumération** : liste de mots. *Le marché offrait des mangues, des letchis, des ananas, des bananes.*\n- **Gradation** : énumération qui monte en intensité. *Il marcha, courut, vola vers elle.*"
      },
      {
        title: "Figures d'opposition et d'atténuation",
        body: "**Figures d'opposition :**\n- **Antithèse** : deux idées opposées rapprochées. *Il fait chaud dehors, mais son cœur est glacé.*\n- **Oxymore** : deux mots contradictoires **côte à côte**. *Une obscure clarté*, *un silence assourdissant*.\n\n**Figures d'atténuation :**\n- **Litote** : dire moins pour suggérer plus. *Ce n'est pas mauvais* (= c'est très bon).\n- **Euphémisme** : adoucir une réalité pénible. *Il nous a quittés* (= il est mort).\n\n**Expliquer l'effet** (c'est là que sont les points) :\n1. **Nomme** la figure.\n2. **Cite** l'exemple.\n3. **Explique** l'effet : que fait-elle ressentir ou comprendre ?\n\n*Dans « la montagne veillait sur le village », la personnification présente la montagne comme une protectrice : elle donne une impression de sécurité et de calme.*"
      }
    ],
    facts: [
      {
        name: "Comparaison / métaphore",
        note: "Comparaison avec un outil (comme) ; métaphore sans outil."
      },
      {
        name: "Hyperbole",
        note: "Exagération pour insister : mourir de faim, mille fois."
      },
      {
        name: "Antithèse / oxymore",
        note: "Antithèse : idées opposées dans la phrase ; oxymore : deux mots contraires côte à côte."
      },
      {
        name: "Litote / euphémisme",
        note: "Litote : dire moins pour suggérer plus ; euphémisme : adoucir une réalité dure."
      },
      {
        name: "Anaphore",
        note: "Répétition d'un même mot au début de plusieurs phrases ou vers."
      }
    ],
    quiz: [
      {
        q: "« Un silence assourdissant » est :",
        options: [
          "une comparaison",
          "une hyperbole",
          "une litote",
          "un oxymore"
        ],
        answer: 3,
        why: "Deux mots contradictoires sont placés côte à côte."
      },
      {
        q: "« Ses yeux étaient deux étoiles » est :",
        options: [
          "une métaphore",
          "une comparaison",
          "une anaphore",
          "un euphémisme"
        ],
        answer: 0,
        why: "Le rapprochement se fait sans outil de comparaison."
      },
      {
        q: "« Ce n'est pas bête, ton idée ! » (= ton idée est excellente) est :",
        options: [
          "une hyperbole",
          "une litote",
          "une antithèse",
          "une personnification"
        ],
        answer: 1,
        why: "On dit moins pour faire entendre plus."
      },
      {
        q: "« Nous avons attendu des siècles devant ta porte ! » est :",
        options: [
          "un euphémisme",
          "un oxymore",
          "une hyperbole",
          "une comparaison"
        ],
        answer: 2,
        why: "C'est une exagération pour insister sur la longue attente."
      }
    ],
    written: {
      prompt: "Identifie la figure de style dans chaque phrase et explique son effet : (a) « Le cyclone hurlait sa colère sur l'île. » (b) « La plage était blanche comme un désert de sel. » (c) « Il est parti pour un monde meilleur. » (d) « Vivre libre ou mourir. » Puis écris deux phrases de ton invention : une métaphore et une anaphore.",
      outline: "(a) Personnification (et métaphore de la colère) : le cyclone devient une force vivante et menaçante. (b) Comparaison (« comme ») : souligne la blancheur éclatante et le vide du lieu. (c) Euphémisme : adoucit l'annonce de la mort. (d) Antithèse : oppose vivre et mourir pour souligner la force du choix. Deux phrases inventées correctes. Chaque réponse nomme la figure, cite et explique l'effet."
    },
    cards: [
      [
        "Comparaison vs métaphore",
        "Avec outil (comme) / sans outil."
      ],
      [
        "Oxymore",
        "Deux mots contraires côte à côte : une obscure clarté."
      ],
      [
        "Euphémisme",
        "Adoucir une réalité pénible : il nous a quittés."
      ],
      [
        "Anaphore",
        "Répétition d'un mot en tête de phrase ou de vers."
      ]
    ]
  },
  {
    id: "revision-g10-french",
    grade: 10,
    title: "Révision de l'année",
    summary: "Revoir les points de grammaire, de lecture et d'écriture de l'année avec des listes de contrôle et des exercices variés.",
    sections: [
      {
        title: "Grammaire : l'essentiel",
        body: "**Les temps du récit :** imparfait (décor), passé simple (actions), plus-que-parfait (antériorité).\n\n**Le subjonctif** après *il faut que, bien que, pour que, avant que* et les verbes de volonté ou de sentiment : *Il faut que tu **sois** prêt.*\n\n**Les accords du participe passé :**\n- avec *être* : avec le sujet ;\n- avec *avoir* : avec le COD placé avant ;\n- pronominaux : avec le sujet, sauf COD après ou *se* complément indirect.\n\n**La concordance des temps :** principale au passé → imparfait, plus-que-parfait, conditionnel.\n\n**Les phrases avec si :** si + présent → futur ; si + imparfait → conditionnel présent ; si + plus-que-parfait → conditionnel passé.\n\n**Erreurs fréquentes :** *si j'aurais* (→ si j'avais) ; *les fleurs que tu as cueilli* (→ cueillies) ; *il faut que tu fais* (→ fasses)."
      },
      {
        title: "Lecture et écriture : listes de contrôle",
        body: "**Compréhension :**\n- phrase complète + citation courte + explication ;\n- narrateur, point de vue, champ lexical ;\n- figure de style : nommer, citer, expliquer l'effet.\n\n**Écriture :**\n\n| Type de texte | À ne pas oublier |\n|---|---|\n| Récit | schéma narratif, temps cohérents, dialogue ponctué |\n| Description | cinq sens, images, imparfait |\n| Argumentation | thèse, arguments + exemples, concession, connecteurs |\n| Lettre formelle | formule d'appel, formule de politesse, vouvoiement |\n| Article | titre, chapeau, qui/quoi/où/quand/pourquoi |\n| Discours | adresse au public, nous/vous, appel à agir, remerciements |\n\n**Méthode de révision :** chaque semaine, un exercice de grammaire, une lecture avec questions et une courte rédaction chronométrée. Note tes erreurs fréquentes dans un carnet et vérifie-les en premier lors de la relecture."
      }
    ],
    facts: [
      {
        name: "Temps du récit",
        note: "Imparfait (décor), passé simple (actions), plus-que-parfait (antériorité)."
      },
      {
        name: "Subjonctif",
        note: "Après il faut que, bien que, pour que, avant que, et les verbes de volonté ou de sentiment."
      },
      {
        name: "Phrases avec si",
        note: "Si + présent/futur ; si + imparfait/conditionnel présent ; si + plus-que-parfait/conditionnel passé."
      },
      {
        name: "Accord avec avoir",
        note: "Avec le COD seulement s'il est placé avant le verbe."
      }
    ],
    quiz: [
      {
        q: "Complète : « Il faut que vous ___ vos devoirs. » (finir)",
        options: [
          "finissez",
          "finirez",
          "finissiez",
          "finiriez"
        ],
        answer: 2,
        why: "Après « il faut que », subjonctif : que vous finissiez."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Si j'aurais su, je serais venu.",
          "Si je saurais, je viendrais.",
          "Si j'avais su, je viendrai.",
          "Si j'avais su, je serais venu."
        ],
        answer: 3,
        why: "Si + plus-que-parfait, puis conditionnel passé."
      },
      {
        q: "Complète : « Les mangues que tu as ___ sont mûres. » (cueillir)",
        options: [
          "cueillies",
          "cueilli",
          "cueillis",
          "cueillie"
        ],
        answer: 0,
        why: "COD « que » (= les mangues, fém. pl.) placé avant : cueillies."
      },
      {
        q: "Quel élément est propre à la lettre formelle ?",
        options: [
          "Un chapeau",
          "Une formule de politesse finale",
          "Un dialogue",
          "Un schéma narratif"
        ],
        answer: 1,
        why: "La lettre formelle se termine par une formule de politesse."
      }
    ],
    written: {
      prompt: "Corrige les erreurs de ce texte et justifie chaque correction : « Hier, mes amies sont allé au marché. Les légumes qu'elles ont acheté étaient frais. Bien qu'il faisait chaud, elles sont restées longtemps. Si elles auraient eu plus d'argent, elles auraient acheté des fruits. »",
      outline: "« sont allées » : être, accord avec le sujet féminin pluriel. « qu'elles ont achetés » : COD « que » (= les légumes, masc. pl.) placé avant. « Bien qu'il fît / fasse chaud » : bien que + subjonctif (accepter « fasse », forme courante). « Si elles avaient eu » : pas de conditionnel après si. Un point par erreur corrigée et justifiée."
    },
    cards: [
      [
        "Bien que + ?",
        "Subjonctif."
      ],
      [
        "Si + plus-que-parfait →",
        "Conditionnel passé."
      ],
      [
        "Accord avec être",
        "Avec le sujet."
      ],
      [
        "Trois éléments d'une réponse de compréhension",
        "Phrase complète, citation, explication."
      ]
    ]
  }
];
