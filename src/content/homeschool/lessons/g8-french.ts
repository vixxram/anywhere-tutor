import type { HsLesson } from "../types";

// Grade 8 french: the full year, one lesson per unit of the year plan, in order.

export const g8French: HsLesson[] = [
  {
    id: "imparfait",
    grade: 8,
    title: "L'imparfait et le passé composé dans un récit",
    summary: "Forming the imperfect, and when to use it alongside the passé composé.",
    sections: [
      {
        title: "Former l'imparfait",
        body: "Prends le radical de **nous** au présent, enlève **-ons**, ajoute : **-ais, -ais, -ait, -ions, -iez, -aient**.\n\n- nous parl-ons → je parl**ais**\n- nous finiss-ons → tu finiss**ais**\n- nous fais-ons → il fais**ait**\n\nSeule exception : **être** → j'étais, tu étais, il était, nous étions, vous étiez, ils étaient."
      },
      {
        title: "Quel temps choisir ?",
        body: "- **Imparfait** : description, décor, habitude, action en cours. *Il faisait beau. Les enfants jouaient sur la plage.*\n- **Passé composé** : action ponctuelle, terminée, qui fait avancer l'histoire. *Soudain, un gros nuage est arrivé.*\n\nAstuce : l'imparfait est le **décor**, le passé composé est l'**événement**.\n\n*Je* ***lisais*** *(action en cours) quand le téléphone* ***a sonné*** *(événement).*"
      }
    ],
    facts: [
      {
        name: "Terminaisons de l'imparfait",
        note: "-ais, -ais, -ait, -ions, -iez, -aient."
      },
      {
        name: "Imparfait",
        note: "Description, habitude, action en cours dans le passé."
      },
      {
        name: "Passé composé",
        note: "Action terminée et ponctuelle qui fait avancer le récit."
      }
    ],
    quiz: [
      {
        q: "Quand j'étais petit, je ___ (jouer) au cerf-volant.",
        options: [
          "ai joué",
          "jouais",
          "joue",
          "jouerai"
        ],
        answer: 1,
        why: "Une habitude dans le passé : imparfait."
      },
      {
        q: "Nous ___ (manger) quand il ___ (arriver).",
        options: [
          "mangions / est arrivé",
          "avons mangé / arrivait",
          "mangeons / arrive",
          "mangions / arrivait"
        ],
        answer: 0,
        why: "Action en cours (imparfait) interrompue par un événement (passé composé)."
      },
      {
        q: "L'imparfait de « être » avec nous :",
        options: [
          "nous êtions",
          "nous étions",
          "nous sommions",
          "nous étais"
        ],
        answer: 1,
        why: "Nous étions."
      },
      {
        q: "Pour décrire le temps qu'il faisait, on utilise :",
        options: [
          "le passé composé",
          "l'imparfait",
          "le futur",
          "l'impératif"
        ],
        answer: 1,
        why: "La description se met à l'imparfait."
      }
    ],
    written: {
      prompt: "Écris le début d'une histoire (100 mots) : « C'était un samedi matin à Grand-Baie... ». Décris le décor à l'imparfait, puis raconte un événement inattendu au passé composé.",
      outline: "Décor à l'imparfait (temps, lieu, personnages, actions en cours); événement au passé composé; choix des temps justifié; conjugaisons correctes."
    },
    cards: [
      [
        "Radical de l'imparfait",
        "Le radical de nous au présent (sans -ons)."
      ],
      [
        "Imparfait ou passé composé : « Soudain, il ___ »",
        "Passé composé (événement)."
      ],
      [
        "je / ils à l'imparfait de finir",
        "je finissais / ils finissaient"
      ]
    ]
  },
  {
    id: "plus-que-parfait",
    grade: 8,
    title: "Le plus-que-parfait",
    summary: "Former le plus-que-parfait et l'employer pour raconter une action passée qui s'est produite avant une autre action passée.",
    sections: [
      {
        title: "La formation",
        body: "Le **plus-que-parfait** est un temps **composé**. On le forme avec :\n\n**auxiliaire *avoir* ou *être* à l'imparfait + participe passé**\n\n| | finir (avec *avoir*) | partir (avec *être*) |\n|---|---|---|\n| je / j' | **avais** fini | **étais** parti(e) |\n| tu | **avais** fini | **étais** parti(e) |\n| il, elle, on | **avait** fini | **était** parti(e) |\n| nous | **avions** fini | **étions** parti(e)s |\n| vous | **aviez** fini | **étiez** parti(e)(s) |\n| ils, elles | **avaient** fini | **étaient** parti(e)s |\n\n**Le choix de l'auxiliaire** est le même qu'au passé composé :\n\n- *être* avec les verbes de mouvement ou de changement d'état (*aller, venir, arriver, partir, naître, mourir, rester, tomber…*) et les verbes pronominaux (*se lever*) ;\n- *avoir* avec tous les autres.\n\nAvec *être*, le participe passé **s'accorde avec le sujet** : *Elles **étaient arrivées**.*"
      },
      {
        title: "L'emploi : l'antériorité",
        body: "Le plus-que-parfait exprime une action **accomplie avant** une autre action passée (au passé composé, au passé simple ou à l'imparfait).\n\n*Quand Leena est arrivée à la gare, le métro **était** déjà **parti**.*\n\n→ D'abord le métro part (plus-que-parfait), ensuite Leena arrive (passé composé).\n\n**Ligne du temps**\n\n| plus avant | passé | présent |\n|---|---|---|\n| *le métro était parti* | *Leena est arrivée* | *maintenant* |\n\n**Autres exemples**\n\n- *Kavi a retrouvé le livre qu'il **avait perdu**.*\n- *Nous étions fatigués parce que nous **avions marché** toute la journée.*\n- *Elle m'a dit qu'elle **avait** déjà **vu** ce film.* (discours rapporté)\n\n**Mots utiles** : *déjà, avant, la veille, auparavant, parce que*.\n\n*Help: the pluperfect (had + past participle) shows an action that happened before another past action.*"
      }
    ],
    facts: [
      {
        name: "Formation du plus-que-parfait",
        note: "Auxiliaire avoir ou être à l'imparfait + participe passé : j'avais mangé, il était venu."
      },
      {
        name: "Emploi",
        note: "Action passée accomplie avant une autre action passée (antériorité)."
      },
      {
        name: "Auxiliaire être",
        note: "Verbes de mouvement ou de changement d'état et verbes pronominaux ; le participe s'accorde avec le sujet."
      },
      {
        name: "Imparfait d'avoir",
        note: "avais, avais, avait, avions, aviez, avaient."
      }
    ],
    quiz: [
      {
        q: "Complète au plus-que-parfait : Nous ___ (manger) avant le match.",
        options: [
          "avons mangé",
          "avions mangé",
          "mangions",
          "aurons mangé"
        ],
        answer: 1,
        why: "Plus-que-parfait = imparfait de avoir (avions) + participe passé (mangé)."
      },
      {
        q: "Complète : Quand je suis arrivé, elles ___ (partir).",
        options: [
          "étaient parties",
          "avaient parti",
          "sont parties",
          "étaient parti"
        ],
        answer: 0,
        why: "Partir se conjugue avec être et le participe s'accorde avec « elles »."
      },
      {
        q: "Dans « Il a retrouvé la clé qu'il avait perdue », quelle action a eu lieu en premier ?",
        options: [
          "Il a retrouvé la clé.",
          "Les deux en même temps.",
          "On ne peut pas savoir.",
          "Il avait perdu la clé."
        ],
        answer: 3,
        why: "Le plus-que-parfait marque l'action la plus ancienne."
      },
      {
        q: "Quelle forme est au plus-que-parfait ?",
        options: [
          "tu finissais",
          "tu as fini",
          "tu avais fini",
          "tu finiras"
        ],
        answer: 2,
        why: "Avais (imparfait de avoir) + fini (participe passé)."
      }
    ],
    written: {
      prompt: "Raconte en 6 à 8 phrases une journée où tout est allé de travers. Utilise au moins quatre verbes au plus-que-parfait pour expliquer ce qui s'était passé avant (par exemple : « Nous avons raté le bus parce que nous avions oublié de régler le réveil »).",
      outline: "6 à 8 phrases cohérentes au passé ; au moins quatre plus-que-parfaits corrects (bon auxiliaire à l'imparfait + participe, accord avec être) ; chaque plus-que-parfait exprime bien une action antérieure ; emploi de passé composé ou imparfait pour le récit principal ; orthographe soignée."
    },
    cards: [
      [
        "Formation du plus-que-parfait ?",
        "Avoir ou être à l'imparfait + participe passé."
      ],
      [
        "« Nous » + partir au plus-que-parfait ?",
        "Nous étions parti(e)s."
      ],
      [
        "À quoi sert le plus-que-parfait ?",
        "À dire qu'une action passée a eu lieu avant une autre action passée."
      ]
    ]
  },
  {
    id: "accord-avoir",
    grade: 8,
    title: "L'accord du participe passé avec avoir",
    summary: "Savoir quand le participe passé employé avec avoir s'accorde : seulement avec le COD placé avant le verbe.",
    sections: [
      {
        title: "La règle",
        body: "Avec l'auxiliaire **être**, le participe passé s'accorde avec le **sujet** : *Elles sont venu**es**.*\n\nAvec l'auxiliaire **avoir**, le participe passé **ne s'accorde jamais avec le sujet**.\n\n- *Mila **a mangé** une mangue.* (pas d'accord)\n- *Les filles **ont chanté**.* (pas d'accord)\n\n**Mais** il s'accorde avec le **complément d'objet direct (COD)** quand celui-ci est **placé avant** le verbe.\n\n- *Nous avons acheté **des fleurs**.* → COD après : pas d'accord.\n- *Les fleurs **que** nous avons achet**ées** sont belles.* → COD *que* (= les fleurs) avant : accord au féminin pluriel.\n\n**Trouver le COD** : pose la question **qui ?** ou **quoi ?** après le verbe. *Nous avons acheté quoi ? → des fleurs.*"
      },
      {
        title: "Les trois cas où le COD est placé avant",
        body: "Le COD se place avant le verbe dans trois situations principales :\n\n| Cas | Exemple | Accord |\n|---|---|---|\n| **Pronom personnel** *le, la, l', les, me, te, nous, vous* | *Ces lettres, Ravi **les** a écrit**es**.* | féminin pluriel |\n| **Pronom relatif *que*** | *La robe **que** Zoé a choisi**e** est rouge.* | féminin singulier |\n| **Question avec *quel(s), quelle(s)*** | ***Quelles** îles as-tu visité**es** ?* | féminin pluriel |\n\n**Méthode en 3 étapes**\n\n1. L'auxiliaire est-il *avoir* ? \n2. Y a-t-il un COD ? (qui ? quoi ?)\n3. Est-il placé **avant** le verbe ? Si oui, accorde avec lui.\n\n**Attention** : *en* ne provoque pas d'accord. *Des mangues ? Nous **en** avons mang**é**.*\n\n**Astuce** : pour entendre l'accord, utilise un verbe comme *prendre* ou *faire* : *la photo que tu as pri**se*** (on entend le *-se*)."
      }
    ],
    facts: [
      {
        name: "Accord avec être",
        note: "Le participe passé s'accorde avec le sujet : elles sont parties."
      },
      {
        name: "Accord avec avoir",
        note: "Pas d'accord avec le sujet ; accord avec le COD seulement s'il est placé avant le verbe."
      },
      {
        name: "COD placé avant",
        note: "Pronom personnel (le, la, les…), pronom relatif que, ou question avec quel(le)(s)."
      },
      {
        name: "Pronom en",
        note: "Le pronom en ne provoque pas l'accord : des fruits, nous en avons acheté."
      }
    ],
    quiz: [
      {
        q: "Complète : Les chansons que nous avons ___ étaient belles.",
        options: [
          "chanté",
          "chantés",
          "chantée",
          "chantées"
        ],
        answer: 3,
        why: "Le COD « que » (les chansons, féminin pluriel) est placé avant."
      },
      {
        q: "Complète : Ma sœur a ___ deux gâteaux.",
        options: [
          "préparé",
          "préparée",
          "préparés",
          "préparées"
        ],
        answer: 0,
        why: "Le COD « deux gâteaux » est placé après le verbe : pas d'accord."
      },
      {
        q: "Complète : Cette lettre, Leena l'a ___ hier.",
        options: [
          "écrit",
          "écrite",
          "écrits",
          "écrites"
        ],
        answer: 1,
        why: "« l' » remplace « cette lettre » (féminin singulier) et est placé avant."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Les filles ont dansées.",
          "Quels livres as-tu lu ?",
          "Quels films as-tu vus ?",
          "Des oranges ? Nous en avons mangées."
        ],
        answer: 2,
        why: "« Quels films » est le COD placé avant : accord au masculin pluriel ; « en » ne provoque pas d'accord."
      }
    ],
    written: {
      prompt: "Écris un court paragraphe (6 à 8 phrases) sur une sortie au marché de Port-Louis. Utilise au moins trois participes passés avec avoir qui s'accordent (COD placé avant) et deux qui ne s'accordent pas. Souligne-les et justifie chaque accord.",
      outline: "Paragraphe cohérent ; au moins trois accords corrects avec COD avant (le/la/les, que, quel) ; au moins deux participes sans accord avec COD après ou absent ; justifications exactes (nommer le COD et sa place) ; pas d'accord avec le sujet après avoir."
    },
    cards: [
      [
        "Avec avoir, le participe s'accorde avec… ?",
        "Le COD, seulement s'il est placé avant le verbe."
      ],
      [
        "Comment trouver le COD ?",
        "Poser la question qui ? ou quoi ? après le verbe."
      ],
      [
        "« Des pommes ? Il en a mangé » : accord ?",
        "Non, le pronom en ne provoque pas d'accord."
      ]
    ]
  },
  {
    id: "narration-g8",
    grade: 8,
    title: "Écrire un récit au passé",
    summary: "Construire un récit structuré en cinq étapes et choisir les bons temps du passé pour l'action et la description.",
    sections: [
      {
        title: "Le schéma narratif",
        body: "Un récit suit souvent **cinq étapes** :\n\n| Étape | Rôle | Exemple |\n|---|---|---|\n| 1. **Situation initiale** | présenter les personnages, le lieu, le moment | *Ce samedi-là, Jean pêchait tranquillement dans le lagon de Blue Bay.* |\n| 2. **Élément perturbateur** | un événement change tout | *Soudain, sa ligne se tendit violemment.* |\n| 3. **Péripéties** | les actions et les obstacles | *Il tira, glissa, faillit tomber à l'eau…* |\n| 4. **Dénouement** | le problème se résout | *Enfin, un énorme poisson apparut.* |\n| 5. **Situation finale** | le nouvel équilibre | *Le soir, toute la famille partagea le repas.* |\n\n**Connecteurs de temps** : *ce jour-là, soudain, tout à coup, alors, ensuite, pendant ce temps, finalement, enfin*.\n\nChaque étape forme en général **un paragraphe**."
      },
      {
        title: "Les temps du récit",
        body: "Dans un récit au passé, on combine les temps :\n\n- **Imparfait** : le décor, les descriptions, les habitudes, les actions en cours. *Il **faisait** chaud ; les vagues **frappaient** les rochers.*\n- **Passé simple** (récit écrit) ou **passé composé** (récit plus personnel) : les actions **ponctuelles** qui font avancer l'histoire. *Soudain, un cri **retentit**.* / *Soudain, nous **avons entendu** un cri.*\n- **Plus-que-parfait** : ce qui s'était passé **avant**. *Il **avait oublié** son téléphone.*\n\n**Rappel du passé simple (3e personne)**\n\n| -er | -ir / -re | être / avoir / faire |\n|---|---|---|\n| il chant**a**, ils chant**èrent** | il fin**it**, ils fin**irent** ; il pr**it** | il **fut**, il **eut**, il **fit** |\n\n**Rendre le récit vivant** : des dialogues (avec tirets et guillemets), des détails des cinq sens, des phrases de longueur variée, des émotions montrées par les gestes.\n\n**Ne mélange pas** passé simple et passé composé dans le même récit."
      }
    ],
    facts: [
      {
        name: "Schéma narratif",
        note: "Situation initiale, élément perturbateur, péripéties, dénouement, situation finale."
      },
      {
        name: "Imparfait dans le récit",
        note: "Décor, description, habitudes, actions en cours (arrière-plan)."
      },
      {
        name: "Passé simple / passé composé",
        note: "Actions ponctuelles qui font avancer l'histoire (premier plan) ; ne pas mélanger les deux."
      },
      {
        name: "Connecteurs de temps",
        note: "Soudain, alors, ensuite, pendant ce temps, finalement, enfin."
      }
    ],
    quiz: [
      {
        q: "Quelle étape vient juste après la situation initiale ?",
        options: [
          "Le dénouement",
          "L'élément perturbateur",
          "La situation finale",
          "Les péripéties"
        ],
        answer: 1,
        why: "L'élément perturbateur rompt l'équilibre du début."
      },
      {
        q: "Quel temps utilise-t-on pour décrire le décor ?",
        options: [
          "Le passé simple",
          "Le futur",
          "L'imparfait",
          "Le présent de l'impératif"
        ],
        answer: 2,
        why: "L'imparfait sert à l'arrière-plan et aux descriptions."
      },
      {
        q: "Quelle est la forme correcte du passé simple ? « Soudain, la porte ___ (s'ouvrir). »",
        options: [
          "s'ouvrit",
          "s'ouvrait",
          "s'ouvra",
          "s'est ouvert"
        ],
        answer: 0,
        why: "Ouvrir se conjugue comme un verbe en -ir au passé simple : elle s'ouvrit."
      },
      {
        q: "Quel connecteur annonce un événement brusque ?",
        options: [
          "Finalement",
          "D'habitude",
          "Pendant ce temps",
          "Tout à coup"
        ],
        answer: 3,
        why: "« Tout à coup » introduit une action soudaine."
      }
    ],
    written: {
      prompt: "Écris un récit de 180 à 220 mots qui commence par : « Ce matin-là, le ciel au-dessus de Mahébourg était étrangement calme… ». Respecte les cinq étapes du schéma narratif et emploie l'imparfait et le passé simple (ou le passé composé).",
      outline: "Les cinq étapes repérables, en paragraphes ; imparfait pour le décor et passé simple (ou passé composé, sans mélange) pour les actions ; au moins un plus-que-parfait bienvenu ; connecteurs de temps ; détails sensoriels et/ou dialogue ponctué correctement ; 180 à 220 mots ; orthographe et accords soignés."
    },
    cards: [
      [
        "Les cinq étapes du récit ?",
        "Situation initiale, élément perturbateur, péripéties, dénouement, situation finale."
      ],
      [
        "Imparfait ou passé simple pour une action soudaine ?",
        "Le passé simple (ou le passé composé)."
      ],
      [
        "Passé simple de faire et être (il) ?",
        "Il fit, il fut."
      ]
    ]
  },
  {
    id: "conditionnel",
    grade: 8,
    title: "Le conditionnel présent",
    summary: "Former le conditionnel présent et l'utiliser pour exprimer un souhait, une demande polie, une hypothèse ou un conseil.",
    sections: [
      {
        title: "La formation",
        body: "Le **conditionnel présent** se forme avec :\n\n**radical du futur + terminaisons de l'imparfait** (*-ais, -ais, -ait, -ions, -iez, -aient*)\n\n| | aimer | finir | prendre |\n|---|---|---|---|\n| je | aimer**ais** | finir**ais** | prendr**ais** |\n| tu | aimer**ais** | finir**ais** | prendr**ais** |\n| il, elle, on | aimer**ait** | finir**ait** | prendr**ait** |\n| nous | aimer**ions** | finir**ions** | prendr**ions** |\n| vous | aimer**iez** | finir**iez** | prendr**iez** |\n| ils, elles | aimer**aient** | finir**aient** | prendr**aient** |\n\n**Radicaux irréguliers** (les mêmes qu'au futur) :\n\n| être | avoir | aller | faire | pouvoir | vouloir | venir | voir | devoir |\n|---|---|---|---|---|---|---|---|---|\n| ser- | aur- | ir- | fer- | pourr- | voudr- | viendr- | verr- | devr- |\n\n**Futur ou conditionnel ?** *tu chanter**as*** (futur) / *tu chanter**ais*** (conditionnel) ; *nous chanter**ons*** / *nous chanter**ions***."
      },
      {
        title: "Les emplois",
        body: "| Emploi | Exemple |\n|---|---|\n| **Demande polie** | ***Pourriez**-vous m'aider, s'il vous plaît ?* |\n| **Souhait, désir** | *J'**aimerais** visiter Rodrigues.* |\n| **Conseil** | *Tu **devrais** te reposer.* |\n| **Information incertaine** | *Le cyclone **arriverait** demain.* (on n'en est pas sûr) |\n| **Hypothèse** | *Si j'avais le temps, j'**irais** à la plage.* |\n\n**La phrase avec *si***\n\n**Si + imparfait → conditionnel présent**\n\n*Si Ravi **gagnait** le concours, il **achèterait** un vélo.*\n\n**Attention** : jamais de conditionnel après *si* ! ✗ *Si j'aurais…* ✓ *Si j'avais…*\n\nComparez :\n- *S'il pleut, nous **resterons** à la maison.* (si + présent → futur : c'est probable)\n- *S'il pleuvait, nous **resterions** à la maison.* (si + imparfait → conditionnel : c'est une supposition)\n\n*Help: the conditional means 'would': j'aimerais = I would like.*"
      }
    ],
    facts: [
      {
        name: "Formation du conditionnel",
        note: "Radical du futur + terminaisons de l'imparfait : -ais, -ais, -ait, -ions, -iez, -aient."
      },
      {
        name: "Si + imparfait",
        note: "Si + imparfait, conditionnel présent : Si j'étais riche, je voyagerais."
      },
      {
        name: "Pas de conditionnel après si",
        note: "On ne dit jamais « si j'aurais »."
      },
      {
        name: "Emplois",
        note: "Politesse, souhait, conseil, information incertaine, hypothèse."
      }
    ],
    quiz: [
      {
        q: "Conjugue au conditionnel : nous (vouloir)",
        options: [
          "nous voulions",
          "nous voudrons",
          "nous voudrions",
          "nous voulrions"
        ],
        answer: 2,
        why: "Radical du futur voudr- + terminaison -ions."
      },
      {
        q: "Complète : Si j'avais un bateau, je ___ (pêcher) tous les jours.",
        options: [
          "pêcherai",
          "pêcherais",
          "pêchais",
          "pêcherait"
        ],
        answer: 1,
        why: "Si + imparfait entraîne le conditionnel : je pêcherais."
      },
      {
        q: "Quelle phrase est une demande polie ?",
        options: [
          "Pourrais-tu fermer la fenêtre ?",
          "Ferme la fenêtre !",
          "Tu fermes la fenêtre.",
          "Tu fermeras la fenêtre."
        ],
        answer: 0,
        why: "Le conditionnel « pourrais » adoucit la demande."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Si elle serait là, elle rirait.",
          "Si elle était là, elle rira.",
          "Si elle sera là, elle rirait.",
          "Si elle était là, elle rirait."
        ],
        answer: 3,
        why: "Si + imparfait (était), puis conditionnel (rirait)."
      }
    ],
    written: {
      prompt: "« Si tu étais ministre de l'Environnement à Maurice pendant une semaine, que ferais-tu ? » Réponds en 8 à 10 phrases en utilisant au moins six verbes au conditionnel présent et deux phrases avec « si + imparfait ».",
      outline: "Réponse cohérente et en lien avec l'environnement à Maurice (plages, plastique, lagons, transport) ; au moins six conditionnels correctement formés, dont des radicaux irréguliers ; deux phrases correctes si + imparfait → conditionnel ; aucun conditionnel après si ; 8 à 10 phrases ; orthographe soignée."
    },
    cards: [
      [
        "Terminaisons du conditionnel ?",
        "-ais, -ais, -ait, -ions, -iez, -aient."
      ],
      [
        "Conditionnel de faire (je) ?",
        "Je ferais."
      ],
      [
        "Si + imparfait → ?",
        "Conditionnel présent."
      ],
      [
        "Futur ou conditionnel : « je viendrais » ?",
        "Conditionnel (on entend « tu viendrais »)."
      ]
    ]
  },
  {
    id: "lettre-formelle-g8",
    grade: 8,
    title: "La lettre de demande",
    summary: "Rédiger une lettre formelle pour demander un renseignement ou une autorisation, avec la bonne présentation et les formules de politesse.",
    sections: [
      {
        title: "La présentation",
        body: "Une **lettre formelle** s'adresse à une personne qu'on ne connaît pas ou à une institution.\n\n**Mise en page**\n\n1. **Expéditeur** (en haut à gauche) : nom, prénom, adresse\n2. **Destinataire** (à droite, plus bas) : *Monsieur le Directeur, Collège…*\n3. **Lieu et date** : *Rose-Hill, le 5 mai 2026*\n4. **Objet** : *Objet : demande d'autorisation pour une sortie scolaire*\n5. **Formule d'appel** : *Madame,* / *Monsieur,* / *Madame la Directrice,*\n6. **Corps de la lettre** : trois paragraphes\n7. **Formule de politesse** finale\n8. **Signature**\n\n**Attention** : on n'écrit jamais *Cher Monsieur* à un inconnu dans une lettre officielle ; on écrit simplement *Monsieur,*."
      },
      {
        title: "Le contenu et les formules",
        body: "**Plan en trois paragraphes**\n\n1. **Qui je suis et pourquoi j'écris** : *Élève de 8e année au collège…, je me permets de vous écrire afin de…*\n2. **Les détails de la demande** : quoi, quand, où, combien, pourquoi c'est utile. *Notre classe souhaiterait visiter le Jardin de Pamplemousses le vendredi 12 juin. Le transport coûterait 150 roupies par élève.*\n3. **Remerciements et attente d'une réponse** : *Je vous remercie par avance de l'attention que vous porterez à ma demande.*\n\n**Formules de politesse finales**\n\n- *Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées.*\n- *Veuillez agréer, Monsieur, mes sincères salutations.*\n\n**Le ton** : on **vouvoie** toujours, on utilise le **conditionnel de politesse** (*je souhaiterais, pourriez-vous*), on évite les abréviations et le langage familier.\n\n| Familier | Soutenu |\n|---|---|\n| *Je veux savoir…* | *Je souhaiterais savoir…* |\n| *Répondez vite.* | *Dans l'attente de votre réponse…* |"
      }
    ],
    facts: [
      {
        name: "Objet",
        note: "Ligne qui résume la raison de la lettre : Objet : demande de…"
      },
      {
        name: "Formule d'appel",
        note: "Madame, / Monsieur, / Madame la Directrice, : jamais « Cher » à un inconnu."
      },
      {
        name: "Formule de politesse finale",
        note: "Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées."
      },
      {
        name: "Conditionnel de politesse",
        note: "Je souhaiterais, je voudrais, pourriez-vous : rend la demande polie."
      }
    ],
    quiz: [
      {
        q: "Quelle formule d'appel convient à une lettre au directeur d'un hôtel ?",
        options: [
          "Salut,",
          "Cher ami,",
          "Monsieur le Directeur,",
          "Coucou,"
        ],
        answer: 2,
        why: "On utilise le titre, sans « cher », dans une lettre officielle."
      },
      {
        q: "Où se trouve la ligne « Objet » ?",
        options: [
          "Avant la formule d'appel",
          "Après la signature",
          "Dans la formule finale",
          "Dans l'adresse"
        ],
        answer: 0,
        why: "L'objet se place avant « Madame, » ou « Monsieur, »."
      },
      {
        q: "Quelle phrase est la plus polie ?",
        options: [
          "Je veux une réponse.",
          "Envoyez-moi les infos.",
          "Tu peux m'aider ?",
          "Pourriez-vous m'indiquer les horaires ?"
        ],
        answer: 3,
        why: "Vouvoiement et conditionnel de politesse."
      },
      {
        q: "Que contient le dernier paragraphe d'une lettre de demande ?",
        options: [
          "La description de la famille",
          "Les remerciements et l'attente d'une réponse",
          "L'adresse de l'expéditeur",
          "La date"
        ],
        answer: 1,
        why: "On remercie et on annonce qu'on attend une réponse avant la formule finale."
      }
    ],
    written: {
      prompt: "Écris une lettre (150 à 180 mots) au responsable du Parc national des Gorges de la Rivière Noire pour demander des renseignements sur une visite guidée pour ta classe (dates possibles, prix, durée, consignes de sécurité).",
      outline: "Présentation complète : expéditeur, destinataire, lieu et date, objet, formule d'appel, signature ; trois paragraphes (présentation et but, détails des questions, remerciements) ; vouvoiement et conditionnel de politesse ; formule de politesse finale correcte ; pas de langage familier ; 150 à 180 mots."
    },
    cards: [
      [
        "Formule d'appel pour un inconnu ?",
        "Madame, ou Monsieur, (sans « cher »)."
      ],
      [
        "Une formule de politesse finale ?",
        "Je vous prie d'agréer, Monsieur, l'expression de mes salutations distinguées."
      ],
      [
        "« Je veux » en langage soutenu ?",
        "Je souhaiterais / je voudrais."
      ]
    ]
  },
  {
    id: "comprehension-g8",
    grade: 8,
    title: "Comprendre un article",
    summary: "Lire un article de presse avec méthode : repérer ses éléments, distinguer faits et opinions, et répondre aux questions avec ses propres mots.",
    sections: [
      {
        title: "Les éléments d'un article",
        body: "Un **article de presse** informe le lecteur sur un fait d'actualité.\n\n| Élément | Rôle |\n|---|---|\n| **Titre** | attirer l'attention, résumer en quelques mots |\n| **Chapeau** | court paragraphe en gras sous le titre qui résume l'essentiel |\n| **Intertitres** | découper l'article en parties |\n| **Corps** | développer les informations |\n| **Source / signature** | dire qui a écrit l'article et quand |\n\n**La règle des 5 W (QQOQCP)** : un bon début d'article répond à :\n\n**Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ?**\n\n*Samedi dernier (quand), 200 bénévoles (qui) ont nettoyé (quoi) la plage de Flic en Flac (où) en ramassant les déchets à la main (comment) pour protéger les tortues marines (pourquoi).*"
      },
      {
        title: "Faits, opinions et réponses",
        body: "**Fait ou opinion ?**\n\n- Un **fait** peut être vérifié : *La course a réuni 3 000 participants.*\n- Une **opinion** est un avis personnel : *C'était la plus belle course de l'année.*\n\nIndices d'opinion : *je pense, selon moi, il semble, malheureusement, magnifique, scandaleux*.\n\n**Répondre aux questions de compréhension**\n\n1. Lis d'abord **les questions**, puis le texte.\n2. **Souligne** les passages utiles.\n3. Réponds par une **phrase complète** qui reprend la question.\n4. **Justifie** avec une courte citation entre guillemets quand on le demande.\n5. « **Avec tes propres mots** » : n'en recopie pas des phrases entières ; reformule.\n\n**Exemple** : *Pourquoi les bénévoles ont-ils nettoyé la plage ?* → *Ils ont nettoyé la plage pour protéger les tortues marines, comme l'indique l'article : « pour protéger les tortues ».*\n\n**Calculs dans un article** : *Sur 200 bénévoles, 50 étaient des élèves* → 50 ÷ 200 = **25 %**."
      }
    ],
    facts: [
      {
        name: "Chapeau",
        note: "Court paragraphe sous le titre qui résume l'essentiel de l'article."
      },
      {
        name: "QQOQCP",
        note: "Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ? : les questions auxquelles répond un article."
      },
      {
        name: "Fait",
        note: "Information vérifiable."
      },
      {
        name: "Opinion",
        note: "Avis personnel, souvent signalé par je pense, selon moi ou des adjectifs appréciatifs."
      }
    ],
    quiz: [
      {
        q: "Comment s'appelle le court résumé placé sous le titre ?",
        options: [
          "Le chapeau",
          "L'intertitre",
          "La légende",
          "La signature"
        ],
        answer: 0,
        why: "Le chapeau résume l'essentiel de l'article."
      },
      {
        q: "Quelle phrase exprime une opinion ?",
        options: [
          "Le pont mesure 300 mètres.",
          "Les travaux ont commencé en mars.",
          "Ce pont est une magnifique réussite.",
          "Le pont relie deux villages."
        ],
        answer: 2,
        why: "« Magnifique réussite » est un jugement personnel."
      },
      {
        q: "Sur 80 élèves interrogés, 20 vont à l'école à pied. Quel pourcentage ?",
        options: [
          "20 %",
          "40 %",
          "16 %",
          "25 %"
        ],
        answer: 3,
        why: "20 ÷ 80 = 0,25, soit 25 %."
      },
      {
        q: "Que veut dire « répondre avec tes propres mots » ?",
        options: [
          "Recopier la phrase du texte",
          "Reformuler sans recopier",
          "Répondre par oui ou non",
          "Donner ton opinion"
        ],
        answer: 1,
        why: "Il faut montrer que tu as compris en reformulant."
      }
    ],
    written: {
      prompt: "Lis : « Mardi, le Metro Express a transporté un nombre record de 60 000 passagers. Selon la direction, cette hausse s'explique par la fermeture d'une route à Rose-Hill. Pour beaucoup d'usagers, le métro est désormais indispensable. » 1) Relève deux faits et une opinion. 2) Réponds à la question « Pourquoi le nombre de passagers a-t-il augmenté ? » avec tes propres mots.",
      outline: "1) Faits : le métro a transporté 60 000 passagers mardi ; une route a été fermée à Rose-Hill (ou : c'est un record). Opinion : le métro est « indispensable » pour beaucoup d'usagers. 2) Réponse en phrase complète, reformulée : beaucoup de gens ont pris le métro car une route de Rose-Hill était fermée, d'après la direction."
    },
    cards: [
      [
        "QQOQCP ?",
        "Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ?"
      ],
      [
        "Fait ou opinion : « C'est scandaleux » ?",
        "Une opinion."
      ],
      [
        "Rôle du chapeau ?",
        "Résumer l'essentiel de l'article sous le titre."
      ]
    ]
  },
  {
    id: "relatifs",
    grade: 8,
    title: "Les pronoms relatifs qui, que, dont, où",
    summary: "Choisir le bon pronom relatif selon sa fonction pour relier deux phrases et éviter les répétitions.",
    sections: [
      {
        title: "Le rôle du pronom relatif",
        body: "Un **pronom relatif** remplace un nom (son **antécédent**) et introduit une **proposition subordonnée relative**. Il permet de **relier deux phrases** sans répéter le nom.\n\n*Nous avons un ami. **Cet ami** habite à Grand Baie.*\n→ *Nous avons un ami **qui** habite à Grand Baie.*\n\nL'**antécédent** ici est *ami*.\n\n| Pronom | Fonction | Exemple |\n|---|---|---|\n| **qui** | **sujet** du verbe qui suit | *Le garçon **qui** chante est mon frère.* |\n| **que (qu')** | **COD** du verbe qui suit | *Le livre **que** je lis est passionnant.* |\n| **dont** | remplace un complément introduit par **de** | *Le film **dont** je parle est mauricien.* (parler **de** ce film) |\n| **où** | **lieu** ou **temps** | *La ville **où** je suis né. Le jour **où** il a plu.* |"
      },
      {
        title: "Choisir le bon pronom",
        body: "**Méthode** : reconstruis la phrase de départ et regarde la fonction du nom remplacé.\n\n- *La maison ___ nous habitons est ancienne.* → *Nous habitons **dans** la maison* (lieu) → **où**.\n- *L'élève ___ j'admire le courage.* → *J'admire le courage **de** l'élève* → **dont**.\n- *La chanson ___ Mila préfère.* → *Mila préfère **la chanson*** (COD) → **que**.\n- *Le bus ___ arrive.* → ***Le bus** arrive* (sujet) → **qui**.\n\n**Astuces**\n\n- Après **qui**, on trouve souvent directement un **verbe** : *qui chante, qui arrive*.\n- Après **que**, on trouve un **sujet** puis un verbe : *que **je** lis, que **Mila** préfère*.\n- **Que** devient **qu'** devant une voyelle ; **qui** ne s'élide jamais.\n- Verbes construits avec *de* : *parler de, avoir besoin de, avoir peur de, se souvenir de, être fier de* → **dont**.\n\n**Rappel** : avec *que*, le participe passé avec *avoir* s'accorde : *Les photos **que** Mila a pris**es**.*"
      }
    ],
    facts: [
      {
        name: "Antécédent",
        note: "Le nom que remplace le pronom relatif."
      },
      {
        name: "Qui",
        note: "Pronom relatif sujet : le chien qui aboie."
      },
      {
        name: "Que",
        note: "Pronom relatif COD : le gâteau que je mange ; qu' devant une voyelle."
      },
      {
        name: "Dont",
        note: "Remplace un complément introduit par de : l'outil dont nous avons besoin."
      },
      {
        name: "Où",
        note: "Complément de lieu ou de temps : l'île où je vis, l'année où il est né."
      }
    ],
    quiz: [
      {
        q: "Complète : Voici la plage ___ nous avons pique-niqué.",
        options: [
          "qui",
          "que",
          "dont",
          "où"
        ],
        answer: 3,
        why: "On a pique-niqué sur la plage : c'est un lieu."
      },
      {
        q: "Complète : C'est un outil ___ nous avons besoin.",
        options: [
          "dont",
          "que",
          "qui",
          "où"
        ],
        answer: 0,
        why: "On dit avoir besoin de quelque chose : dont."
      },
      {
        q: "Complète : Le gâteau ___ Priya a préparé est délicieux.",
        options: [
          "qui",
          "que",
          "dont",
          "où"
        ],
        answer: 1,
        why: "Priya a préparé le gâteau : COD, donc que."
      },
      {
        q: "Complète : La fille ___ parle avec Jean est ma cousine.",
        options: [
          "que",
          "dont",
          "qui",
          "où"
        ],
        answer: 2,
        why: "La fille parle : c'est le sujet du verbe, donc qui."
      }
    ],
    written: {
      prompt: "Relie chaque paire de phrases avec un pronom relatif, puis écris trois phrases personnelles utilisant dont et où. a) Nous avons visité un musée. Ce musée se trouve à Mahébourg. b) Voici le cadeau. Kavi a acheté ce cadeau pour Zoé. c) Je connais un pêcheur. Leena t'a parlé de ce pêcheur. d) Je me souviens du jour du cyclone. Ce jour-là, j'étais chez ma grand-mère.",
      outline: "a) Nous avons visité un musée qui se trouve à Mahébourg. b) Voici le cadeau que Kavi a acheté pour Zoé. c) Je connais un pêcheur dont Leena t'a parlé. d) Je me souviens du jour du cyclone où j'étais chez ma grand-mère. Puis trois phrases personnelles correctes avec dont (verbe + de) et où (lieu ou temps)."
    },
    cards: [
      [
        "Qui ou que : « le bus ___ arrive » ?",
        "Qui (sujet du verbe arrive)."
      ],
      [
        "Quand utilise-t-on dont ?",
        "Pour remplacer un complément introduit par de."
      ],
      [
        "Deux emplois de où ?",
        "Le lieu et le temps."
      ]
    ]
  },
  {
    id: "description-g8",
    grade: 8,
    title: "La description et le portrait",
    summary: "Décrire un lieu ou faire le portrait d'une personne de façon organisée et vivante, avec un vocabulaire précis et des images.",
    sections: [
      {
        title: "Décrire un lieu",
        body: "Une bonne **description** permet au lecteur de **voir** le lieu. Elle suit un **ordre** :\n\n- **de loin à près** ou **de près à loin** ;\n- **de haut en bas** ;\n- **de gauche à droite**.\n\n**Organisateurs spatiaux** : *au premier plan, à l'arrière-plan, au loin, à gauche, au centre, au-dessus, en contrebas, tout autour*.\n\n**Les cinq sens**\n\n| Sens | Exemple |\n|---|---|\n| la vue | *les eaux turquoise du lagon* |\n| l'ouïe | *le cri des martins, le ressac* |\n| l'odorat | *l'odeur sucrée de la canne coupée* |\n| le goût | *le sel sur les lèvres* |\n| le toucher | *le sable brûlant sous les pieds* |\n\n**Temps** : on décrit au **présent** ou à l'**imparfait** dans un récit au passé.\n\n**Enrichir** : des adjectifs précis (*vert émeraude* plutôt que *vert*), des comparaisons (*la montagne, **comme** une sentinelle*), des métaphores."
      },
      {
        title: "Faire un portrait",
        body: "Le **portrait** décrit une personne. Il comprend deux parties :\n\n**Le portrait physique**\n- silhouette, taille, âge\n- visage : yeux, cheveux, expression\n- vêtements, gestes, démarche\n\n**Le portrait moral**\n- caractère, qualités, défauts\n- habitudes, goûts\n- façon de parler, de se comporter\n\n**Montrer plutôt que dire** : au lieu de *Grand-père est gentil*, écris *Grand-père glisse toujours un bonbon tamarin dans la poche des enfants*. Le geste montre la gentillesse.\n\n**Exemple de portrait**\n\n*Madame Ramdin est une petite femme aux cheveux argentés, toujours vêtue d'un sari aux couleurs vives. Ses yeux noirs pétillent derrière de fines lunettes. Patiente et drôle, elle ne hausse jamais la voix, même quand ses élèves bavardent.*\n\n**Vocabulaire du caractère** : *généreux, timide, têtu, curieux, serviable, rêveur, autoritaire, bienveillant*."
      }
    ],
    facts: [
      {
        name: "Organisateurs spatiaux",
        note: "Au premier plan, à l'arrière-plan, au loin, à gauche, au centre : ils organisent une description."
      },
      {
        name: "Portrait physique",
        note: "Apparence : taille, visage, vêtements, gestes."
      },
      {
        name: "Portrait moral",
        note: "Caractère, qualités, défauts, habitudes."
      },
      {
        name: "Comparaison",
        note: "Rapprochement avec un outil (comme, tel, pareil à) : la mer comme un miroir."
      }
    ],
    quiz: [
      {
        q: "Quel mot est un organisateur spatial ?",
        options: [
          "Ensuite",
          "Au loin",
          "Parce que",
          "Hier"
        ],
        answer: 1,
        why: "« Au loin » situe dans l'espace ; les autres expriment le temps ou la cause."
      },
      {
        q: "Quelle phrase fait partie d'un portrait moral ?",
        options: [
          "Elle porte une robe bleue.",
          "Il mesure 1,80 m.",
          "Elle a les cheveux bouclés.",
          "Il est curieux et toujours prêt à aider."
        ],
        answer: 3,
        why: "Elle décrit le caractère, pas l'apparence."
      },
      {
        q: "« Le sable brûlant sous les pieds » fait appel à quel sens ?",
        options: [
          "Le toucher",
          "L'ouïe",
          "Le goût",
          "La vue"
        ],
        answer: 0,
        why: "On sent la chaleur avec la peau."
      },
      {
        q: "Quelle phrase contient une comparaison ?",
        options: [
          "La montagne est haute.",
          "Le Morne domine la côte.",
          "Le lagon brille comme un miroir.",
          "Il fait chaud."
        ],
        answer: 2,
        why: "L'outil « comme » rapproche le lagon et un miroir."
      }
    ],
    written: {
      prompt: "Fais le portrait (150 à 180 mots) d'une personne âgée de ton entourage ou imaginaire. Décris-la physiquement puis moralement, et utilise au moins deux comparaisons et un geste qui « montre » son caractère.",
      outline: "Deux parties claires (physique puis moral) ; vocabulaire précis et varié ; au moins deux comparaisons correctes ; au moins un geste ou une habitude qui révèle le caractère ; temps cohérents (présent ou imparfait) ; accords des adjectifs ; 150 à 180 mots."
    },
    cards: [
      [
        "Trois ordres possibles pour décrire un lieu ?",
        "De loin à près, de haut en bas, de gauche à droite."
      ],
      [
        "Portrait moral = ?",
        "Le caractère, les qualités, les défauts."
      ],
      [
        "Montrer plutôt que dire, c'est… ?",
        "Révéler un trait de caractère par un geste ou une action."
      ]
    ]
  },
  {
    id: "theatre-g8",
    grade: 8,
    title: "Lire une scène de théâtre",
    summary: "Reconnaître la présentation d'un texte de théâtre, comprendre le rôle des didascalies et analyser les échanges entre personnages.",
    sections: [
      {
        title: "Le texte de théâtre",
        body: "Une pièce de théâtre est écrite pour être **jouée** devant un public.\n\n| Élément | Définition |\n|---|---|\n| **Acte / scène** | grandes et petites parties de la pièce ; une nouvelle scène commence souvent quand un personnage entre ou sort |\n| **Réplique** | ce que dit un personnage, précédé de son nom |\n| **Didascalie** | indication en *italique* pour la mise en scène : gestes, ton, décor |\n| **Tirade** | longue réplique |\n| **Monologue** | personnage seul en scène qui parle |\n| **Aparté** | réplique que seul le public est censé entendre |\n| **Dialogue** | échange de répliques entre plusieurs personnages |\n\n**Exemple**\n\n*ZOÉ, entrant en courant. —* Maman ! Le cyclone arrive !\n*LA MÈRE, calmement. —* Ferme les volets et apporte les bougies.\n\nLes didascalies *en courant* et *calmement* opposent la panique de Zoé au calme de sa mère."
      },
      {
        title: "Le comique et l'analyse",
        body: "Les auteurs de comédie, comme **Molière**, utilisent plusieurs **formes de comique** :\n\n| Comique | Exemple |\n|---|---|\n| **de gestes** | chutes, coups de bâton, grimaces |\n| **de mots** | jeux de mots, répétitions, accents |\n| **de situation** | quiproquo (malentendu), personnage caché |\n| **de caractère** | un défaut exagéré : l'avarice, la vantardise |\n\n**Analyser une scène** : pose-toi ces questions.\n\n1. **Qui** parle, à qui, et où ?\n2. Quel est **l'enjeu** de la scène (ce que chaque personnage veut) ?\n3. Comment évolue la **relation** (accord, conflit) ?\n4. Que nous apprennent les **didascalies** ?\n5. Quel **effet** sur le spectateur : rire, suspense, émotion ?\n\n**Le rythme** : des répliques courtes et rapides (stichomythie) traduisent une dispute ou une tension ; une tirade ralentit le rythme et développe une idée."
      }
    ],
    facts: [
      {
        name: "Didascalie",
        note: "Indication de mise en scène en italique : gestes, ton, décor, entrées et sorties."
      },
      {
        name: "Réplique",
        note: "Ce que dit un personnage, précédé de son nom."
      },
      {
        name: "Aparté",
        note: "Réplique que seul le public est censé entendre."
      },
      {
        name: "Quiproquo",
        note: "Malentendu où un personnage prend une chose ou une personne pour une autre."
      },
      {
        name: "Formes de comique",
        note: "Gestes, mots, situation, caractère."
      }
    ],
    quiz: [
      {
        q: "Comment appelle-t-on une indication de mise en scène en italique ?",
        options: [
          "Une réplique",
          "Une tirade",
          "Une didascalie",
          "Un acte"
        ],
        answer: 2,
        why: "La didascalie guide les acteurs et le metteur en scène."
      },
      {
        q: "Un personnage prend son voisin pour un voleur. C'est…",
        options: [
          "un monologue",
          "un quiproquo",
          "une didascalie",
          "un aparté"
        ],
        answer: 1,
        why: "Un quiproquo est un malentendu sur une personne ou une chose."
      },
      {
        q: "Un personnage exagérément avare fait rire grâce au comique…",
        options: [
          "de caractère",
          "de gestes",
          "de mots",
          "de situation"
        ],
        answer: 0,
        why: "Le défaut exagéré relève du comique de caractère."
      },
      {
        q: "Un personnage seul sur scène qui parle à voix haute fait…",
        options: [
          "un dialogue",
          "un aparté",
          "une stichomythie",
          "un monologue"
        ],
        answer: 3,
        why: "Le monologue est prononcé par un personnage seul."
      }
    ],
    written: {
      prompt: "Écris une courte scène comique (12 à 16 répliques) entre Kavi et sa grand-mère, qui ne se comprennent pas à cause d'un quiproquo sur un mot. Utilise au moins cinq didascalies et un aparté.",
      outline: "Présentation théâtrale correcte : noms en majuscules, répliques, didascalies en italique ou entre parenthèses ; au moins cinq didascalies utiles (gestes, ton) ; un aparté signalé ; quiproquo clair puis résolu ; effet comique ; 12 à 16 répliques ; langue correcte."
    },
    cards: [
      [
        "Didascalie = ?",
        "Indication de mise en scène, en italique."
      ],
      [
        "Les quatre formes de comique ?",
        "Gestes, mots, situation, caractère."
      ],
      [
        "Aparté = ?",
        "Réplique que seul le public est censé entendre."
      ]
    ]
  },
  {
    id: "expression-orale-g8",
    grade: 8,
    title: "S'exprimer à l'oral",
    summary: "Préparer et présenter un court exposé oral clair et structuré, et participer à une discussion en respectant les autres.",
    sections: [
      {
        title: "Préparer un exposé",
        body: "Un **exposé** est une présentation orale sur un sujet.\n\n**Les étapes**\n\n1. **Chercher** des informations fiables et noter les sources.\n2. **Organiser** : introduction, deux ou trois parties, conclusion.\n3. **Préparer des fiches** avec des **mots-clés**, pas un texte entier.\n4. **S'entraîner** à voix haute, en se chronométrant.\n\n**Plan type** (3 minutes) : *Le dodo*\n\n| Partie | Contenu | Durée |\n|---|---|---|\n| Introduction | présenter le sujet et annoncer le plan | 30 s |\n| Partie 1 | description de l'oiseau | 1 min |\n| Partie 2 | sa disparition au XVIIe siècle | 1 min |\n| Conclusion | résumé et ouverture : protéger les espèces menacées | 30 s |\n\n**Phrases utiles** : *Je vais vous présenter… / Dans un premier temps… / Ensuite… / Pour conclure… / Avez-vous des questions ?*"
      },
      {
        title: "Bien parler et bien écouter",
        body: "**La voix et le corps**\n\n- Parler **fort** et **lentement**, en articulant.\n- Regarder **le public**, pas seulement ses fiches.\n- Se tenir droit, éviter de se balancer.\n- Faire des **pauses** après les idées importantes.\n- Éviter les tics : *euh, genre, en fait*.\n\n**Le registre** : à l'oral formel, on utilise le **registre courant** ou **soutenu**.\n\n| Familier | Courant |\n|---|---|\n| *C'est trop bien.* | *C'est très intéressant.* |\n| *Les mecs* | *Les garçons, les personnes* |\n| *J'sais pas.* | *Je ne sais pas.* |\n\n**Participer à une discussion**\n\n- Lever la main et attendre son tour.\n- Écouter jusqu'au bout sans couper la parole.\n- Exprimer son accord ou son désaccord poliment : *Je suis d'accord avec Leena parce que… / Je ne partage pas cet avis, car…*\n- Justifier avec un **argument** et un **exemple**."
      }
    ],
    facts: [
      {
        name: "Plan d'un exposé",
        note: "Introduction (sujet et plan), deux ou trois parties, conclusion (résumé et ouverture)."
      },
      {
        name: "Fiches",
        note: "Notes avec des mots-clés, pas des phrases à lire."
      },
      {
        name: "Registre courant",
        note: "Langue correcte de tous les jours, adaptée à un exposé ; on évite le familier."
      },
      {
        name: "Exprimer un désaccord poliment",
        note: "Je ne partage pas cet avis, car… / Je comprends, mais…"
      }
    ],
    quiz: [
      {
        q: "Que doit contenir une fiche d'exposé ?",
        options: [
          "Le texte complet à lire",
          "Des mots-clés",
          "Rien du tout",
          "Des dessins seulement"
        ],
        answer: 1,
        why: "Les mots-clés aident à parler sans lire."
      },
      {
        q: "Quelle phrase est en registre courant ?",
        options: [
          "J'sais pas trop.",
          "C'est grave nul.",
          "Je ne suis pas d'accord avec cette idée.",
          "Ouais, carrément."
        ],
        answer: 2,
        why: "Phrase complète, négation correcte, sans mot familier."
      },
      {
        q: "Que fait-on dans l'introduction d'un exposé ?",
        options: [
          "On répond aux questions.",
          "On remercie le public et on part.",
          "On donne tous les détails.",
          "On présente le sujet et on annonce le plan."
        ],
        answer: 3,
        why: "L'introduction présente le sujet et le plan."
      },
      {
        q: "Pour un exposé de 4 minutes avec introduction et conclusion de 30 s chacune et deux parties égales, combien dure chaque partie ?",
        options: [
          "1 min 30 s",
          "2 min",
          "1 min",
          "45 s"
        ],
        answer: 0,
        why: "4 min − 1 min = 3 min ; 3 ÷ 2 = 1 min 30 s."
      }
    ],
    written: {
      prompt: "Prépare le plan détaillé et les fiches d'un exposé de 3 minutes intitulé « Un lieu de Maurice que je recommande ». Indique les parties, leur durée, les mots-clés de chaque fiche et les phrases d'introduction et de conclusion que tu diras.",
      outline: "Plan complet : introduction (sujet + annonce du plan), deux ou trois parties logiques (situation, ce qu'on y voit/fait, pourquoi le recommander), conclusion avec ouverture ; durées totalisant 3 minutes ; fiches en mots-clés et non en phrases ; phrases d'introduction et de conclusion en registre courant ; informations exactes sur le lieu choisi."
    },
    cards: [
      [
        "Trois conseils pour la voix ?",
        "Parler fort, lentement et en articulant ; faire des pauses."
      ],
      [
        "« J'sais pas » en registre courant ?",
        "Je ne sais pas."
      ],
      [
        "Comment exprimer un désaccord poliment ?",
        "« Je ne partage pas cet avis, car… »"
      ]
    ]
  },
  {
    id: "revision-g8-french",
    grade: 8,
    title: "Révision de l'année",
    summary: "Revoir les temps du passé, le conditionnel, les accords, les pronoms relatifs et les principaux types d'écrits de la 8e année.",
    sections: [
      {
        title: "Grammaire et conjugaison",
        body: "**Les temps**\n\n| Temps | Formation | Exemple |\n|---|---|---|\n| Imparfait | radical de *nous* + -ais, -ais, -ait, -ions, -iez, -aient | *nous finiss-ons → je finissais* |\n| Passé composé | avoir/être au présent + participe passé | *elle est partie* |\n| Plus-que-parfait | avoir/être à l'imparfait + participe passé | *elle était partie* |\n| Conditionnel présent | radical du futur + terminaisons de l'imparfait | *je partirais* |\n\n**Les accords du participe passé**\n\n- avec **être** : accord avec le sujet → *Les filles sont arrivées.*\n- avec **avoir** : accord avec le COD placé avant → *Les mangues que nous avons cueillies.*\n\n**Les pronoms relatifs** : *qui* (sujet), *que* (COD), *dont* (complément avec *de*), *où* (lieu, temps).\n\n**Si + imparfait → conditionnel** : *Si j'avais le temps, je lirais davantage.*"
      },
      {
        title: "Lecture et écriture",
        body: "**Les types d'écrits de l'année**\n\n| Écrit | À retenir |\n|---|---|\n| **Récit** | schéma narratif en 5 étapes ; imparfait + passé simple ou passé composé |\n| **Description / portrait** | ordre, organisateurs spatiaux, cinq sens, physique et moral |\n| **Lettre de demande** | objet, *Madame, / Monsieur,*, vouvoiement, formule de politesse |\n| **Article** | titre, chapeau, QQOQCP, faits et opinions |\n| **Théâtre** | répliques, didascalies, formes de comique |\n| **Oral** | plan, fiches, registre courant |\n\n**Méthode pour toute rédaction**\n\n1. Lis bien le sujet : **qui écrit, à qui, pour quoi, quelle forme ?**\n2. Fais un **plan** au brouillon (5 minutes).\n3. Rédige en **paragraphes**, avec des **connecteurs**.\n4. **Relis** (5 minutes) : accords sujet-verbe, participes passés, adjectifs, ponctuation.\n\n**Erreurs fréquentes** : *a / à*, *et / est*, *ou / où*, *ces / ses*, *si j'aurais* (✗) → *si j'avais* (✓)."
      }
    ],
    facts: [
      {
        name: "Plus-que-parfait",
        note: "Avoir/être à l'imparfait + participe passé : action antérieure à une autre action passée."
      },
      {
        name: "Conditionnel présent",
        note: "Radical du futur + -ais, -ais, -ait, -ions, -iez, -aient."
      },
      {
        name: "Accord avec avoir",
        note: "Avec le COD seulement s'il est placé avant le verbe."
      },
      {
        name: "Pronoms relatifs",
        note: "Qui (sujet), que (COD), dont (de + nom), où (lieu, temps)."
      },
      {
        name: "Ou / où",
        note: "Ou = ou bien (choix) ; où = lieu ou temps."
      }
    ],
    quiz: [
      {
        q: "Quel temps est « nous avions fini » ?",
        options: [
          "Passé composé",
          "Imparfait",
          "Conditionnel",
          "Plus-que-parfait"
        ],
        answer: 3,
        why: "Avoir à l'imparfait + participe passé."
      },
      {
        q: "Complète : Les photos que Ravi a ___ sont floues.",
        options: [
          "prises",
          "pris",
          "prise",
          "prit"
        ],
        answer: 0,
        why: "COD « que » (les photos, féminin pluriel) placé avant : prises."
      },
      {
        q: "Complète : C'est la ville ___ je suis né.",
        options: [
          "que",
          "dont",
          "où",
          "qui"
        ],
        answer: 2,
        why: "Il s'agit d'un lieu : où."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Si j'aurais su, je serais venu.",
          "Si je savais, je viendrais.",
          "Si je saurais, je viendrais.",
          "Si je savais, je viendrai."
        ],
        answer: 1,
        why: "Si + imparfait, puis conditionnel présent."
      }
    ],
    written: {
      prompt: "Écris un récit de 200 à 250 mots : « Le jour où nous avons découvert un secret ». Utilise l'imparfait, le passé composé ou le passé simple, au moins deux plus-que-parfaits, une phrase au conditionnel, deux pronoms relatifs différents et un court portrait d'un personnage.",
      outline: "Récit structuré selon le schéma narratif ; temps du passé bien employés et cohérents ; au moins deux plus-que-parfaits corrects ; un conditionnel correct ; deux pronoms relatifs différents bien choisis ; un portrait (physique et/ou moral) ; accords des participes passés ; ponctuation du dialogue ; 200 à 250 mots."
    },
    cards: [
      [
        "Plus-que-parfait de venir (elle) ?",
        "Elle était venue."
      ],
      [
        "Conditionnel d'avoir (nous) ?",
        "Nous aurions."
      ],
      [
        "Qui / que / dont / où : « le stylo ___ tu as besoin » ?",
        "Dont."
      ],
      [
        "Quatre questions avant de rédiger ?",
        "Qui écrit, à qui, pour quoi, quelle forme ?"
      ]
    ]
  }
];
