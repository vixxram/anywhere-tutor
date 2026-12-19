import type { HsLesson } from "../types";

// Grade 7 french: the full year, one lesson per unit of the year plan, in order.

export const g7French: HsLesson[] = [
  {
    id: "present-g7",
    grade: 7,
    title: "Le présent : les trois groupes",
    summary: "Classer les verbes en trois groupes et conjuguer au présent les verbes réguliers et les irréguliers les plus courants.",
    sections: [
      {
        title: "Le 1er et le 2e groupe",
        body: "Les verbes se rangent en **trois groupes** selon leur infinitif.\n\n**1er groupe : verbes en -er** (sauf *aller*). Terminaisons : **-e, -es, -e, -ons, -ez, -ent**.\n\n**2e groupe : verbes en -ir** qui font **-issons** avec *nous*. Terminaisons : **-is, -is, -it, -issons, -issez, -issent**.\n\n| | chanter (1er) | finir (2e) |\n|---|---|---|\n| je | chante | finis |\n| tu | chantes | finis |\n| il, elle, on | chante | finit |\n| nous | chantons | finissons |\n| vous | chantez | finissez |\n| ils, elles | chantent | finissent |\n\n**Attention à l'orthographe :**\n- *manger* → nous **mangeons** (on garde le *e* pour le son « je »)\n- *commencer* → nous **commençons** (cédille)\n- *appeler* → j'**appelle** ; *acheter* → j'**achète**\n\n**Astuce :** *-ent* ne se prononce pas : *ils chantent* se dit comme *il chante*."
      },
      {
        title: "Le 3e groupe",
        body: "Le **3e groupe** réunit tous les autres verbes : *aller*, les verbes en *-ir* sans *-issons* (*partir, venir*), en **-re** (*prendre, faire*) et en **-oir** (*voir, pouvoir, vouloir*).\n\n| | partir | prendre | pouvoir | vouloir |\n|---|---|---|---|---|\n| je | pars | prends | peux | veux |\n| tu | pars | prends | peux | veux |\n| il, elle | part | prend | peut | veut |\n| nous | partons | prenons | pouvons | voulons |\n| vous | partez | prenez | pouvez | voulez |\n| ils, elles | partent | prennent | peuvent | veulent |\n\n**Repères pour le 3e groupe :**\n- Souvent **-s, -s, -t** au singulier : *je pars, tu vois, il dort*.\n- Les verbes en *-dre* gardent le **d** : *il prend, il répond*.\n- *Venir* : je viens, nous venons, ils **viennent**.\n\nExemples : *Le matin, Kavi **prend** le métro. Nous **voulons** aller à Grand-Baie. Ils **finissent** leurs devoirs avant le dîner.*"
      }
    ],
    facts: [
      {
        name: "1er groupe",
        note: "Verbes en -er (sauf aller) : -e, -es, -e, -ons, -ez, -ent."
      },
      {
        name: "2e groupe",
        note: "Verbes en -ir avec nous -issons : -is, -is, -it, -issons, -issez, -issent."
      },
      {
        name: "3e groupe",
        note: "Tous les autres verbes (aller, partir, prendre, voir, pouvoir…), souvent -s, -s, -t au singulier."
      },
      {
        name: "Manger, commencer",
        note: "Nous mangeons (avec e), nous commençons (avec ç)."
      }
    ],
    quiz: [
      {
        q: "À quel groupe appartient le verbe « grandir » (nous grandissons) ?",
        options: [
          "1er groupe",
          "2e groupe",
          "3e groupe",
          "aucun groupe"
        ],
        answer: 1,
        why: "C'est un verbe en -ir qui fait -issons avec nous : 2e groupe."
      },
      {
        q: "Nous ___ (manger) des samoussas.",
        options: [
          "mangons",
          "mangeont",
          "mangeons",
          "mangeez"
        ],
        answer: 2,
        why: "On garde le e devant -ons pour garder le son « je » : mangeons."
      },
      {
        q: "Ils ___ (prendre) le bus.",
        options: [
          "prennent",
          "prendent",
          "prenent",
          "prends"
        ],
        answer: 0,
        why: "Prendre au présent : ils prennent, avec deux n."
      },
      {
        q: "Tu ___ (pouvoir) venir demain ?",
        options: [
          "peut",
          "pouves",
          "pouvez",
          "peux"
        ],
        answer: 3,
        why: "Pouvoir avec tu : tu peux."
      }
    ],
    written: {
      prompt: "Décris ta journée habituelle d'école en 80 à 100 mots, au présent. Utilise au moins deux verbes du 1er groupe, deux du 2e groupe et trois du 3e groupe. Souligne les verbes.",
      outline: "Texte au présent, cohérent et dans l'ordre de la journée. Au moins deux verbes en -er, deux verbes comme finir (choisir, réussir, grandir…) et trois verbes du 3e groupe (prendre, partir, faire, aller, voir…), tous bien conjugués. Verbes soulignés. Orthographe et ponctuation soignées."
    },
    cards: [
      [
        "Finir avec nous ?",
        "Nous finissons."
      ],
      [
        "Vouloir avec ils ?",
        "Ils veulent."
      ],
      [
        "Commencer avec nous ?",
        "Nous commençons (avec ç)."
      ],
      [
        "Aller est de quel groupe ?",
        "Du 3e groupe."
      ]
    ]
  },
  {
    id: "passe-compose",
    grade: 7,
    title: "Le passé composé",
    summary: "Forming the perfect tense with avoir and être, past participles and agreement.",
    sections: [
      {
        title: "Avec avoir",
        body: "Le passé composé = **auxiliaire au présent + participe passé**.\n\nLa plupart des verbes utilisent **avoir** : *J'****ai mangé****. Nous* ***avons fini****.*\n\nParticipes passés :\n- verbes en -er → **-é** : parler → parlé\n- verbes en -ir (2e groupe) → **-i** : finir → fini\n- irréguliers : avoir → eu, être → été, faire → fait, prendre → pris, voir → vu, lire → lu, écrire → écrit, mettre → mis"
      },
      {
        title: "Avec être",
        body: "Les verbes de **mouvement** et les verbes **pronominaux** utilisent **être** : aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, devenir ; *se lever, se laver*...\n\nAvec être, le participe passé **s'accorde avec le sujet** :\n- *Il est allé* / *Elle est allé****e***\n- *Ils sont parti****s*** / *Elles sont parti****es***\n- *Elle s'est levé****e*** *tôt.*"
      }
    ],
    facts: [
      {
        name: "Passé composé",
        note: "Auxiliaire (avoir ou être) au présent + participe passé."
      },
      {
        name: "Verbes avec être",
        note: "Verbes de mouvement (aller, venir, partir...) et verbes pronominaux."
      },
      {
        name: "Accord avec être",
        note: "Le participe s'accorde avec le sujet : elles sont arrivées."
      }
    ],
    quiz: [
      {
        q: "Hier, nous ___ (finir) nos devoirs.",
        options: [
          "avons fini",
          "sommes finis",
          "avons finé",
          "finissons"
        ],
        answer: 0,
        why: "Finir prend avoir ; participe fini."
      },
      {
        q: "Elle ___ (aller) au marché.",
        options: [
          "a allé",
          "est allé",
          "est allée",
          "a allée"
        ],
        answer: 2,
        why: "Aller prend être ; accord au féminin."
      },
      {
        q: "Le participe passé de « prendre » est :",
        options: [
          "prendu",
          "pris",
          "prené",
          "prit"
        ],
        answer: 1,
        why: "Prendre → pris."
      },
      {
        q: "Ils ___ (se lever) à six heures.",
        options: [
          "ont levé",
          "se sont levés",
          "sont levé",
          "se ont levés"
        ],
        answer: 1,
        why: "Verbe pronominal : être, accord au masculin pluriel."
      }
    ],
    written: {
      prompt: "Raconte ta dernière sortie en famille en 80 mots au passé composé. Utilise au moins trois verbes avec avoir et trois verbes avec être.",
      outline: "Récit au passé composé; trois verbes avec avoir et trois avec être correctement conjugués; accords du participe avec être; participes irréguliers corrects."
    },
    cards: [
      [
        "Participe passé de faire, voir, lire",
        "fait, vu, lu"
      ],
      [
        "Auxiliaire de partir, arriver, tomber",
        "être"
      ],
      [
        "Elles ___ (venir)",
        "Elles sont venues."
      ]
    ]
  },
  {
    id: "accords-g7",
    grade: 7,
    title: "L'accord du participe passé avec être",
    summary: "Accorder le participe passé employé avec l'auxiliaire être en genre et en nombre avec le sujet.",
    sections: [
      {
        title: "La règle et les verbes concernés",
        body: "Avec l'auxiliaire **être**, le participe passé **s'accorde avec le sujet** comme un adjectif :\n\n| Sujet | Terminaison | Exemple |\n|---|---|---|\n| masculin singulier | – | Ravi est arrivé. |\n| féminin singulier | **-e** | Priya est arrivé**e**. |\n| masculin pluriel | **-s** | Les garçons sont arrivé**s**. |\n| féminin pluriel | **-es** | Les filles sont arrivé**es**. |\n\n**Verbes qui se conjuguent avec être au passé composé :**\n*aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, passer (par), devenir, revenir* et tous les **verbes pronominaux** (*se lever, se promener*).\n\n**Pour trouver l'accord, pose la question :** *Qui est-ce qui est parti ?* → *Les touristes* (féminin ou masculin pluriel ?) → accorde.\n\nAvec l'auxiliaire **avoir**, le participe ne s'accorde **pas** avec le sujet : *Elles **ont mangé**.*"
      },
      {
        title: "Les cas qui piègent",
        body: "**1. Un sujet masculin et un sujet féminin** → masculin pluriel :\n*Léo et Mila sont partis.*\n\n**2. « Nous » et « vous »** : regarde **qui** parle.\n- Deux filles : *Nous sommes allé**es** à la plage.*\n- Un groupe mixte : *Vous êtes venu**s** tôt.*\n- La politesse à une seule dame : *Madame, vous êtes arrivé**e**.*\n\n**3. « On »** au sens de *nous* : l'accord est possible. *Zoé et moi, on est rentré**es** tard.*\n\n**4. La voix passive** utilise aussi être, donc on accorde :\n*La maison **est construite** en pierre. Les champs **sont inondés**.*\n\n**5. Le participe se termine en -s ou -t au masculin** : *il est mort → elle est morte* ; *il s'est assis → elle s'est assise*.\n\n**Astuce :** si tu ne sais pas si le participe finit par *-i*, *-is* ou *-it*, mets-le au féminin : *partie* → *parti* ; *assise* → *assis*."
      }
    ],
    facts: [
      {
        name: "Accord avec être",
        note: "Le participe passé s'accorde en genre et en nombre avec le sujet : elles sont venues."
      },
      {
        name: "Accord avec avoir",
        note: "Le participe passé ne s'accorde pas avec le sujet : elles ont chanté."
      },
      {
        name: "Sujets mixtes",
        note: "Masculin et féminin ensemble donnent un accord au masculin pluriel : Léo et Mila sont partis."
      },
      {
        name: "Voix passive",
        note: "Être + participe passé, accordé avec le sujet : la route est fermée."
      }
    ],
    quiz: [
      {
        q: "Les filles sont ___ (tomber).",
        options: [
          "tombé",
          "tombés",
          "tombée",
          "tombées"
        ],
        answer: 3,
        why: "Avec être, accord avec « les filles » : féminin pluriel, -es."
      },
      {
        q: "Jean et Leena sont ___ (rentrer) à midi.",
        options: [
          "rentrés",
          "rentrées",
          "rentré",
          "rentrée"
        ],
        answer: 0,
        why: "Un garçon et une fille : masculin pluriel."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Elles ont mangées.",
          "Elles ont mangé.",
          "Elles sont mangé.",
          "Elles ont mangés."
        ],
        answer: 1,
        why: "Avec avoir, pas d'accord avec le sujet."
      },
      {
        q: "Les bateaux ___ (réparer) par les pêcheurs.",
        options: [
          "sont réparé",
          "ont réparés",
          "sont réparés",
          "est réparées"
        ],
        answer: 2,
        why: "Voix passive : être + participe accordé au masculin pluriel."
      }
    ],
    written: {
      prompt: "Récris ce texte en remplaçant « Kavi » par « Priya et Leena » et fais tous les accords : « Kavi est parti tôt. Il est monté dans le bus, puis il est descendu à Port-Louis. Il s'est promené au marché et il est resté une heure. Il a acheté des fruits. »",
      outline: "« Priya et Leena sont parties tôt. Elles sont montées dans le bus, puis elles sont descendues à Port-Louis. Elles se sont promenées au marché et elles sont restées une heure. Elles ont acheté des fruits. » Points : pronom elles, auxiliaire sont, cinq participes au féminin pluriel (-es), « ont acheté » sans accord."
    },
    cards: [
      [
        "Avec être, le participe s'accorde avec… ?",
        "Le sujet."
      ],
      [
        "Elle (naître) en 2013 ?",
        "Elle est née en 2013."
      ],
      [
        "Mila et Kavi (venir) ?",
        "Mila et Kavi sont venus."
      ]
    ]
  },
  {
    id: "description-g7",
    grade: 7,
    title: "Décrire une personne ou un lieu",
    summary: "Organiser une description, choisir des adjectifs précis et utiliser des comparaisons pour faire voir au lecteur.",
    sections: [
      {
        title: "Le portrait",
        body: "Faire le **portrait** d'une personne, c'est décrire :\n- **le physique** : taille, visage, cheveux, yeux, vêtements ;\n- **le caractère** : qualités et défauts ;\n- **les habitudes** : ce qu'elle fait, ce qu'elle dit.\n\n**Va du général au détail :** d'abord la silhouette, puis le visage, puis un détail marquant.\n\n*Ma grand-mère est petite et un peu voûtée. Son visage rond est plein de rides fines, et ses yeux noirs pétillent quand elle rit. Elle porte toujours un sari aux couleurs vives. Elle est patiente, mais elle ne supporte pas le gaspillage.*\n\n**Adjectifs utiles :**\n| Physique | Caractère |\n|---|---|\n| élancé, trapu, frisé, bronzé | généreux, timide, têtu, bavard |\n\n**Accord de l'adjectif** : *un garçon **sportif** / une fille **sportive** / des yeux **verts***.\n\nPour montrer le caractère, donne une **action** : *Elle partage toujours son goûter* montre la générosité."
      },
      {
        title: "Décrire un lieu",
        body: "Pour décrire un **lieu**, guide le regard du lecteur avec des **indicateurs de lieu** :\n*au premier plan, au fond, à gauche, à droite, au-dessus, devant, derrière, au loin, tout autour*.\n\n**Fais appel aux cinq sens :**\n- la vue : *l'eau turquoise du lagon* ;\n- l'ouïe : *le cri des martins* ;\n- l'odorat : *l'odeur des gâteaux-piments* ;\n- le toucher : *le sable brûlant sous les pieds* ;\n- le goût : *le sel sur les lèvres*.\n\n**Les figures de style :**\n- **comparaison** avec *comme*, *tel que*, *pareil à* : *La mer est lisse **comme** un miroir.*\n- **métaphore** sans outil de comparaison : *Le lagon est un miroir.*\n\n**Exemple :** *Au premier plan, des barques colorées dorment sur le sable. Plus loin, le lagon brille comme un miroir. Au fond, la montagne veille sur le village.*\n\nUtilise le **présent** ou l'**imparfait** pour décrire."
      }
    ],
    facts: [
      {
        name: "Portrait",
        note: "Description d'une personne : physique, caractère et habitudes."
      },
      {
        name: "Indicateurs de lieu",
        note: "Mots qui organisent l'espace : au premier plan, au fond, à gauche, au loin."
      },
      {
        name: "Comparaison",
        note: "Rapproche deux éléments avec un outil (comme, tel que) : lisse comme un miroir."
      },
      {
        name: "Métaphore",
        note: "Rapproche deux éléments sans outil de comparaison : le lagon est un miroir."
      }
    ],
    quiz: [
      {
        q: "Quel adjectif décrit le caractère ?",
        options: [
          "frisé",
          "généreux",
          "grand",
          "bronzé"
        ],
        answer: 1,
        why: "Généreux parle de la personnalité ; les autres décrivent le physique."
      },
      {
        q: "« Ses cheveux sont noirs comme la nuit » est :",
        options: [
          "une métaphore",
          "une question",
          "une comparaison",
          "un dialogue"
        ],
        answer: 2,
        why: "L'outil « comme » montre une comparaison."
      },
      {
        q: "Quel mot est un indicateur de lieu ?",
        options: [
          "au loin",
          "soudain",
          "ensuite",
          "hier"
        ],
        answer: 0,
        why: "« Au loin » situe dans l'espace ; les autres indiquent le temps."
      },
      {
        q: "Accorde : une fille ___ (sportif).",
        options: [
          "sportif",
          "sportifs",
          "sportifes",
          "sportive"
        ],
        answer: 3,
        why: "Les adjectifs en -if font -ive au féminin."
      }
    ],
    written: {
      prompt: "Décris en 100 à 120 mots un lieu que tu aimes à Maurice (une plage, un marché, un jardin). Utilise au moins quatre indicateurs de lieu, trois sens différents et une comparaison.",
      outline: "Description organisée dans l'espace avec au moins quatre indicateurs de lieu. Trois sens au moins. Une comparaison correcte avec un outil. Adjectifs précis et bien accordés. Présent ou imparfait utilisés de façon cohérente. Pas de récit d'événements."
    },
    cards: [
      [
        "Trois parties d'un portrait ?",
        "Physique, caractère, habitudes."
      ],
      [
        "Comparaison ou métaphore : « la lune est une lanterne » ?",
        "Métaphore (pas de « comme »)."
      ],
      [
        "Féminin de « doux » ?",
        "Douce."
      ]
    ]
  },
  {
    id: "futur-g7",
    grade: 7,
    title: "Le futur simple et le futur proche",
    summary: "Former le futur simple et le futur proche, et choisir le bon futur selon le moment de l'action.",
    sections: [
      {
        title: "Le futur simple",
        body: "Le **futur simple** = **infinitif + terminaisons**. On entend toujours un **r** avant la terminaison, donc le verbe finit par **-rai, -ras, -ra, -rons, -rez, -ront**.\n\n| | parler | finir | prendre |\n|---|---|---|---|\n| je | parlerai | finirai | prendrai |\n| tu | parleras | finiras | prendras |\n| il, elle | parlera | finira | prendra |\n| nous | parlerons | finirons | prendrons |\n| vous | parlerez | finirez | prendrez |\n| ils, elles | parleront | finiront | prendront |\n\nLes verbes en **-re** perdent le **e** final : *prendre → je prendrai*.\n\n**Radicaux irréguliers à retenir :**\n| être → **ser-** | avoir → **aur-** | aller → **ir-** | faire → **fer-** |\n|---|---|---|---|\n| venir → **viendr-** | voir → **verr-** | pouvoir → **pourr-** | vouloir → **voudr-** |\n\n*Demain, il **fera** beau. Nous **irons** à la plage. Ils **viendront** avec nous.*\n\nOn entend toujours le son **r** avant la terminaison."
      },
      {
        title: "Le futur proche et le choix du temps",
        body: "Le **futur proche** = **aller au présent + infinitif**.\n\n*Je **vais partir**. Tu **vas voir**. Nous **allons manger**. Ils **vont arriver**.*\n\n**Quand utiliser chaque futur ?**\n\n| Futur proche | Futur simple |\n|---|---|\n| action **très proche** ou déjà décidée | action **plus lointaine** ou moins certaine |\n| *Attention, le verre **va tomber** !* | *Un jour, je **visiterai** le Canada.* |\n| langage courant, à l'oral | récits, prévisions, promesses |\n\n**Exemples :**\n- *Regarde ces nuages : il **va pleuvoir**.* (tout de suite)\n- *Selon la météo, il **pleuvra** dimanche.* (prévision)\n\n**À la forme négative**, la négation entoure *aller* : *Je **ne vais pas** sortir.*\n\n**Attention :** *je mangerai* (futur) ≠ *je mangerais* (conditionnel). Au futur, *je* finit par **-rai**."
      }
    ],
    facts: [
      {
        name: "Futur simple",
        note: "Infinitif (ou radical irrégulier) + terminaisons ; le verbe finit toujours par -rai, -ras, -ra, -rons, -rez, -ront."
      },
      {
        name: "Radicaux irréguliers",
        note: "être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, voir → verr-, pouvoir → pourr-."
      },
      {
        name: "Futur proche",
        note: "Aller au présent + infinitif : je vais partir."
      },
      {
        name: "Choix du futur",
        note: "Futur proche pour une action imminente ; futur simple pour une action plus lointaine ou une prévision."
      }
    ],
    quiz: [
      {
        q: "Nous ___ (aller) à Rodrigues l'an prochain.",
        options: [
          "allerons",
          "irons",
          "irions",
          "allons aller"
        ],
        answer: 1,
        why: "Aller a le radical ir- au futur simple : nous irons."
      },
      {
        q: "Quelle phrase est au futur proche ?",
        options: [
          "Nous allons téléphoner à Zoé.",
          "Nous téléphonerons à Zoé.",
          "Nous avons téléphoné à Zoé.",
          "Nous téléphonions à Zoé."
        ],
        answer: 0,
        why: "Aller au présent (allons) + infinitif (téléphoner)."
      },
      {
        q: "Ils ___ (faire) leurs devoirs ce soir.",
        options: [
          "faireront",
          "fairont",
          "feraient",
          "feront"
        ],
        answer: 3,
        why: "Faire a le radical fer- : ils feront."
      },
      {
        q: "Tu ___ (voir) la mer depuis l'hôtel.",
        options: [
          "voiras",
          "voirras",
          "verras",
          "vois"
        ],
        answer: 2,
        why: "Voir a le radical verr- : tu verras."
      }
    ],
    written: {
      prompt: "Écris un petit texte de 80 à 100 mots intitulé « Mes projets ». Dans un premier paragraphe, raconte ce que tu vas faire ce week-end (futur proche). Dans un second, imagine ta vie dans quinze ans (futur simple). Utilise au moins trois verbes irréguliers au futur simple.",
      outline: "Deux paragraphes. Le premier au futur proche (aller au présent + infinitif), au moins trois verbes. Le second au futur simple, avec au moins trois radicaux irréguliers corrects (serai, aurai, irai, ferai, pourrai…). Terminaisons justes, notamment -rai avec je. Texte cohérent."
    },
    cards: [
      [
        "Futur simple de « être » avec je ?",
        "Je serai."
      ],
      [
        "Comment forme-t-on le futur proche ?",
        "Aller au présent + infinitif."
      ],
      [
        "Futur simple de « venir » avec nous ?",
        "Nous viendrons."
      ],
      [
        "Terminaisons du futur simple ?",
        "-rai, -ras, -ra, -rons, -rez, -ront (on entend toujours le r)."
      ]
    ]
  },
  {
    id: "comprehension-g7",
    grade: 7,
    title: "Comprendre un texte narratif",
    summary: "Repérer le narrateur, les personnages, le cadre et les étapes d'un récit, et justifier ses réponses avec le texte.",
    sections: [
      {
        title: "Les éléments du récit",
        body: "Un **texte narratif** raconte une histoire. Pour le comprendre, repère :\n\n| Élément | Questions |\n|---|---|\n| **Cadre** | Où ? Quand ? |\n| **Personnages** | Qui ? Qui est le personnage principal ? |\n| **Narrateur** | Qui raconte ? |\n| **Schéma narratif** | Que se passe-t-il ? Dans quel ordre ? |\n\n**Le narrateur :**\n- **interne** : il participe à l'histoire et dit **je** ;\n- **externe** : il ne participe pas et dit **il / elle**.\n\n**Le schéma narratif** a cinq étapes :\n1. **Situation initiale** : tout est calme.\n2. **Élément perturbateur** : un problème arrive (*soudain, un jour…*).\n3. **Péripéties** : les actions pour résoudre le problème.\n4. **Élément de résolution** : le problème est réglé.\n5. **Situation finale** : le nouvel équilibre.\n\nLes **temps** aussi aident : l'**imparfait** pour le décor, le **passé simple** ou le **passé composé** pour les actions."
      },
      {
        title: "Lire et justifier",
        body: "Lis cet extrait :\n\n> *Ce matin-là, Mila marchait le long du lagon de Blue Bay. Le ciel était clair et la mer, calme. Soudain, elle aperçut une petite tortue prise dans un vieux filet. Mila ôta ses sandales, entra dans l'eau et, avec précaution, défit les mailles une à une. Libérée, la tortue glissa vers le large.*\n\n**Analyse :**\n- **Cadre** : le lagon de Blue Bay, un matin.\n- **Narrateur** : externe (*elle*).\n- **Élément perturbateur** : *Soudain, elle aperçut une petite tortue prise dans un vieux filet.*\n- **Qualités de Mila** : courageuse et attentive (*avec précaution*).\n\n**Bien répondre à une question :**\n1. Fais une **phrase complète** qui reprend la question.\n2. **Justifie** avec une citation entre guillemets : *Mila est prudente, car elle défait les mailles « avec précaution ».*\n3. Pour une question d'**inférence**, explique l'indice : ce que le texte ne dit pas mais laisse comprendre."
      }
    ],
    facts: [
      {
        name: "Narrateur interne ou externe",
        note: "Interne : il participe et dit je. Externe : il ne participe pas et dit il ou elle."
      },
      {
        name: "Schéma narratif",
        note: "Situation initiale, élément perturbateur, péripéties, résolution, situation finale."
      },
      {
        name: "Cadre",
        note: "Le lieu et le moment où se passe l'histoire."
      },
      {
        name: "Justifier",
        note: "Appuyer sa réponse sur une citation du texte entre guillemets."
      }
    ],
    quiz: [
      {
        q: "Dans l'extrait, quel est l'élément perturbateur ?",
        options: [
          "Mila marche le long du lagon.",
          "Le ciel est clair.",
          "Mila voit une tortue prise dans un filet.",
          "La tortue glisse vers le large."
        ],
        answer: 2,
        why: "C'est le problème qui rompt le calme, introduit par « soudain »."
      },
      {
        q: "Un narrateur qui dit « je » et vit l'histoire est :",
        options: [
          "interne",
          "externe",
          "absent",
          "le lecteur"
        ],
        answer: 0,
        why: "Il participe à l'histoire : c'est un narrateur interne."
      },
      {
        q: "Quelle étape vient juste après les péripéties ?",
        options: [
          "La situation initiale",
          "L'élément perturbateur",
          "La situation finale",
          "L'élément de résolution"
        ],
        answer: 3,
        why: "Les péripéties mènent à la résolution, puis à la situation finale."
      },
      {
        q: "Comment justifier une réponse ?",
        options: [
          "Recopier tout le texte",
          "Citer quelques mots du texte entre guillemets",
          "Répondre par oui ou non",
          "Donner son avis seulement"
        ],
        answer: 1,
        why: "Une courte citation prouve la réponse."
      }
    ],
    written: {
      prompt: "Relis l'extrait sur Mila. (a) Indique le cadre du récit. (b) Quel type de narrateur raconte l'histoire ? Justifie. (c) Donne deux qualités de Mila et justifie chacune avec une citation. (d) Imagine en deux phrases la situation finale.",
      outline: "(a) Le lagon de Blue Bay, un matin. (b) Narrateur externe : il utilise « elle » et ne participe pas. (c) Par exemple attentive (« elle aperçut une petite tortue »), prudente ou douce (« avec précaution »), courageuse ou généreuse (« entra dans l'eau »). (d) Deux phrases cohérentes au passé, par exemple Mila regarde la tortue s'éloigner et se sent fière. Phrases complètes, citations entre guillemets."
    },
    cards: [
      [
        "Cinq étapes du schéma narratif ?",
        "Situation initiale, élément perturbateur, péripéties, résolution, situation finale."
      ],
      [
        "Narrateur qui dit « il » sans participer ?",
        "Narrateur externe."
      ],
      [
        "Temps du décor dans un récit au passé ?",
        "L'imparfait."
      ]
    ]
  },
  {
    id: "lettre-amicale",
    grade: 7,
    title: "La lettre amicale",
    summary: "Écrire une lettre ou un courriel à un proche avec la bonne présentation et un ton chaleureux.",
    sections: [
      {
        title: "La présentation",
        body: "La **lettre amicale** s'adresse à quelqu'un qu'on connaît bien : un ami, un cousin, une grand-mère.\n\n**Les parties de la lettre :**\n1. **Lieu et date** en haut à droite : *Curepipe, le 12 mars 2026*\n2. **Formule d'appel** : *Chère Zoé,* / *Cher Jean,* / *Salut Kavi !*\n3. **Introduction** : demander des nouvelles, remercier pour la dernière lettre.\n4. **Développement** : raconter ses nouvelles, un paragraphe par sujet.\n5. **Conclusion** : parler de la prochaine rencontre, demander une réponse.\n6. **Formule finale** : *Grosses bises,* / *Amitiés,* / *À bientôt,*\n7. **Signature** : le prénom.\n\n**Attention à l'accord** : *Cher* (masculin) / *Chère* (féminin) / *Chers amis* / *Chères cousines*.\n\n**Le courriel** : pas de lieu ni de date à écrire, mais un **objet** clair (*Mes vacances à Mahébourg*). On garde la formule d'appel et la formule finale.\n\nOn peut ajouter un **P.-S.** (post-scriptum) après la signature pour une idée oubliée."
      },
      {
        title: "Le ton et le contenu",
        body: "Le **registre** est **familier ou courant**, chaleureux, mais la langue reste correcte.\n\n**Pour rendre la lettre vivante :**\n- **Tutoyer** le destinataire : *Comment vas-tu ?*\n- Poser des **questions** : *Et toi, tu as commencé le foot ?*\n- Exprimer ses **sentiments** : *Je suis tellement contente d'avoir reçu ta lettre !*\n- Utiliser des **exclamations**, sans exagérer.\n\n| Registre soutenu (lettre formelle) | Registre courant (lettre amicale) |\n|---|---|\n| Madame, Monsieur, | Chère Leena, |\n| Je vous prie d'agréer… | Je t'embrasse fort, |\n| Je vous informe que… | Devine ce qui m'est arrivé ! |\n\n**Les temps :** le **passé composé** pour raconter ce qui s'est passé, le **présent** pour la situation actuelle, le **futur** pour les projets.\n\n**Réponds à toutes les consignes** : si le sujet demande de raconter, de décrire et d'inviter, écris un paragraphe pour chaque point."
      }
    ],
    facts: [
      {
        name: "Parties de la lettre amicale",
        note: "Lieu et date, formule d'appel, introduction, développement, conclusion, formule finale, signature."
      },
      {
        name: "Formule d'appel",
        note: "Cher (masculin), Chère (féminin), suivie du prénom et d'une virgule."
      },
      {
        name: "Courriel",
        note: "Pas de lieu ni de date à écrire, mais un objet clair."
      },
      {
        name: "Registre",
        note: "Courant ou familier et chaleureux, avec le tutoiement ; pas de langage SMS."
      }
    ],
    quiz: [
      {
        q: "Quelle formule d'appel est correcte pour écrire à Priya ?",
        options: [
          "Cher Priya,",
          "Chère Priya,",
          "Chers Priya,",
          "Madame Priya,"
        ],
        answer: 1,
        why: "Priya est une fille : Chère, au féminin."
      },
      {
        q: "Où écrit-on le lieu et la date ?",
        options: [
          "À la fin",
          "Après la signature",
          "Dans l'objet",
          "En haut à droite"
        ],
        answer: 3,
        why: "Dans une lettre, le lieu et la date se placent en haut à droite."
      },
      {
        q: "Quelle formule finale convient à une lettre amicale ?",
        options: [
          "Grosses bises,",
          "Veuillez agréer mes salutations distinguées,",
          "Je vous prie de croire…",
          "Madame, Monsieur,"
        ],
        answer: 0,
        why: "C'est une formule chaleureuse et familière."
      },
      {
        q: "Qu'est-ce qu'un courriel a de particulier ?",
        options: [
          "Une signature",
          "Des paragraphes",
          "Un objet",
          "Une formule d'appel"
        ],
        answer: 2,
        why: "Le courriel a un objet qui annonce son sujet."
      }
    ],
    written: {
      prompt: "Tu viens de passer une journée au Jardin de Pamplemousses avec ta classe. Écris une lettre amicale de 120 à 150 mots à ton cousin Jean qui habite en France : raconte ta sortie, décris ce qui t'a le plus plu et invite-le à venir la prochaine fois.",
      outline: "Présentation complète : lieu et date, « Cher Jean, », formule finale et signature. Introduction qui demande des nouvelles. Un paragraphe pour le récit (passé composé), un pour la description, un pour l'invitation (futur). Ton chaleureux, tutoiement, questions. Orthographe et accords soignés."
    },
    cards: [
      [
        "Formule d'appel pour une cousine ?",
        "Chère + prénom."
      ],
      [
        "Que signifie P.-S. ?",
        "Post-scriptum : une idée ajoutée après la signature."
      ],
      [
        "Temps pour raconter la sortie ?",
        "Le passé composé."
      ]
    ]
  },
  {
    id: "negation",
    grade: 7,
    title: "La phrase négative et interrogative",
    summary: "Construire des phrases négatives avec ne… pas, jamais, plus, rien, personne, et poser des questions de trois façons.",
    sections: [
      {
        title: "La phrase négative",
        body: "La **négation** a **deux parties** qui encadrent le verbe conjugué : **ne … pas**.\n\n*Je mange. → Je **ne** mange **pas**.*\n\nDevant une voyelle ou un *h* muet, **ne** devient **n'** : *Il **n'**aime **pas** le piment.*\n\n**D'autres négations :**\n\n| Négation | Sens | Exemple |\n|---|---|---|\n| ne … jamais | à aucun moment | Elle ne ment jamais. |\n| ne … plus | c'est fini | Il ne pleut plus. |\n| ne … rien | aucune chose | Je ne vois rien. |\n| ne … personne | aucune personne | Nous ne connaissons personne. |\n\n**Au passé composé**, la négation entoure l'**auxiliaire** : *Nous **n'**avons **pas** fini.* *Elle **n'**est **jamais** allée à Rodrigues.*\n\n**Avec un infinitif**, les deux parties se placent ensemble devant : *Il est important de **ne pas** courir.*\n\n**Attention à l'oral :** on entend souvent *J'sais pas*, mais à l'écrit, le **ne** est obligatoire."
      },
      {
        title: "La phrase interrogative",
        body: "Il existe **trois façons** de poser une question **totale** (réponse oui ou non) :\n\n| Registre | Construction | Exemple |\n|---|---|---|\n| familier | intonation seule | Tu viens ? |\n| courant | **est-ce que** | Est-ce que tu viens ? |\n| soutenu | **inversion** sujet-verbe | Viens-tu ? |\n\n**L'inversion :** on relie le verbe et le pronom par un **trait d'union**. Si le verbe finit par une voyelle, on ajoute **-t-** : *Parle-**t**-il créole ?* *A-**t**-elle fini ?*\n\n**Questions partielles** avec un **mot interrogatif** : *qui, que, quoi, où, quand, comment, pourquoi, combien, quel(le)(s)*.\n- *Où habites-tu ?* / *Où est-ce que tu habites ?*\n- *Quelle heure est-il ?*\n\n**Répondre à une question négative :** on dit **si** pour contredire. *Tu n'as pas faim ? – **Si**, je meurs de faim !*\n\nN'oublie jamais le **point d'interrogation** à la fin."
      }
    ],
    facts: [
      {
        name: "Négation",
        note: "Deux mots qui encadrent le verbe conjugué : ne … pas, jamais, plus, rien, personne."
      },
      {
        name: "Négation au passé composé",
        note: "Elle encadre l'auxiliaire : nous n'avons pas vu."
      },
      {
        name: "Trois questions",
        note: "Intonation (familier), est-ce que (courant), inversion sujet-verbe (soutenu)."
      },
      {
        name: "Le -t- euphonique",
        note: "Dans l'inversion, on ajoute -t- entre un verbe finissant par une voyelle et il, elle, on : a-t-il ?"
      }
    ],
    quiz: [
      {
        q: "Mets à la forme négative : « Nous avons compris. »",
        options: [
          "Nous n'avons pas compris.",
          "Nous avons pas compris.",
          "Nous n'avons compris pas.",
          "Nous ne pas avons compris."
        ],
        answer: 0,
        why: "Au passé composé, ne … pas encadre l'auxiliaire, et ne devient n' devant avons."
      },
      {
        q: "« Il ne voit ___ » signifie qu'il ne voit aucune chose.",
        options: [
          "personne",
          "jamais",
          "plus",
          "rien"
        ],
        answer: 3,
        why: "Ne … rien veut dire aucune chose."
      },
      {
        q: "Quelle question utilise l'inversion ?",
        options: [
          "Tu aimes le foot ?",
          "Est-ce que tu aimes le foot ?",
          "Aimes-tu le foot ?",
          "Tu aimes le foot."
        ],
        answer: 2,
        why: "Le verbe passe avant le pronom, avec un trait d'union."
      },
      {
        q: "Complète : « ___ -t-elle un vélo ? »",
        options: [
          "Avoir",
          "A",
          "As",
          "Ont"
        ],
        answer: 1,
        why: "Avoir avec elle : a ; on ajoute -t- : A-t-elle un vélo ?"
      }
    ],
    written: {
      prompt: "(a) Mets ces phrases à la forme négative avec la négation indiquée : « Ravi va au cinéma » (jamais) ; « Nous avons vu quelqu'un » (personne) ; « Elle mange encore » (plus). (b) Pose la question « Vous habitez à Quatre-Bornes » de trois façons différentes.",
      outline: "(a) Ravi ne va jamais au cinéma. Nous n'avons vu personne. Elle ne mange plus. (personne se place après le participe). (b) Vous habitez à Quatre-Bornes ? / Est-ce que vous habitez à Quatre-Bornes ? / Habitez-vous à Quatre-Bornes ? Point d'interrogation à chaque fois, trait d'union pour l'inversion."
    },
    cards: [
      [
        "Contraire de « toujours » ?",
        "Ne … jamais."
      ],
      [
        "Comment répondre « oui » à une question négative ?",
        "Si."
      ],
      [
        "Inversion de « il a » ?",
        "A-t-il ?"
      ],
      [
        "Place de la négation avec un infinitif ?",
        "Ne pas devant l'infinitif : ne pas toucher."
      ]
    ]
  },
  {
    id: "adverbes",
    grade: 7,
    title: "Les adverbes et les mots de liaison",
    summary: "Former et placer les adverbes en -ment, et utiliser les mots de liaison pour organiser un texte.",
    sections: [
      {
        title: "Les adverbes",
        body: "L'**adverbe** est un mot **invariable** qui modifie le sens d'un verbe, d'un adjectif ou d'un autre adverbe.\n\n| Sorte | Exemples |\n|---|---|\n| manière | vite, bien, mal, doucement |\n| temps | hier, demain, souvent, toujours |\n| lieu | ici, là, partout, loin |\n| quantité | très, trop, beaucoup, peu |\n\n**Former un adverbe en -ment :**\n- On part de l'adjectif **au féminin** : *lent → lente → lent**ement*** ; *doux → douce → douce**ment***.\n- Si l'adjectif finit par une voyelle au masculin, on part du masculin : *vrai → vrai**ment*** ; *poli → poli**ment***.\n- Adjectifs en **-ant** → **-amment** : *courant → cour**amment***.\n- Adjectifs en **-ent** → **-emment** : *prudent → prud**emment*** (prononcé « -amment »).\n\n**Place :** après le verbe conjugué (*Il parle **lentement***), mais au passé composé, les adverbes courts se placent souvent entre l'auxiliaire et le participe (*Il a **bien** dormi*)."
      },
      {
        title: "Les mots de liaison",
        body: "Les **mots de liaison** (ou connecteurs) relient les idées et les phrases. Ils rendent un texte clair.\n\n| Rôle | Mots de liaison |\n|---|---|\n| **temps** (récit) | d'abord, ensuite, puis, soudain, enfin, finalement |\n| **addition** | et, de plus, en outre, aussi |\n| **opposition** | mais, cependant, pourtant, par contre |\n| **cause** | car, parce que, puisque |\n| **conséquence** | donc, alors, c'est pourquoi |\n| **conclusion** | en conclusion, bref, pour finir |\n\n**Dans un récit :** *D'abord, nous avons pris le bus. Ensuite, nous avons marché jusqu'à la cascade. Soudain, il a commencé à pleuvoir. Finalement, nous sommes rentrés trempés.*\n\n**Dans une explication :** *Les tortues sont menacées **car** les plastiques polluent la mer. **C'est pourquoi** il faut nettoyer les plages.*\n\n**Attention :** *car* et *parce que* donnent une cause ; *donc* donne une conséquence. Ne les confonds pas."
      }
    ],
    facts: [
      {
        name: "Adverbe",
        note: "Mot invariable qui modifie un verbe, un adjectif ou un autre adverbe."
      },
      {
        name: "Adverbe en -ment",
        note: "Adjectif au féminin + -ment (lentement), sauf adjectifs en voyelle (vraiment), -ant → -amment, -ent → -emment."
      },
      {
        name: "Mots de liaison",
        note: "Mots qui relient les idées : d'abord, ensuite, mais, car, donc, enfin."
      },
      {
        name: "Cause et conséquence",
        note: "Car et parce que introduisent une cause ; donc et c'est pourquoi une conséquence."
      }
    ],
    quiz: [
      {
        q: "Quel est l'adverbe formé sur « doux » ?",
        options: [
          "douxment",
          "doucement",
          "doucment",
          "douxement"
        ],
        answer: 1,
        why: "On part du féminin douce + -ment : doucement."
      },
      {
        q: "Quel est l'adverbe formé sur « prudent » ?",
        options: [
          "prudemment",
          "prudentement",
          "prudamment",
          "prudement"
        ],
        answer: 0,
        why: "Les adjectifs en -ent donnent -emment : prudemment."
      },
      {
        q: "Quel mot de liaison exprime une opposition ?",
        options: [
          "donc",
          "ensuite",
          "car",
          "cependant"
        ],
        answer: 3,
        why: "Cependant introduit une idée contraire."
      },
      {
        q: "« Il pleuvait, ___ nous sommes restés à la maison. »",
        options: [
          "car",
          "parce que",
          "donc",
          "d'abord"
        ],
        answer: 2,
        why: "Rester à la maison est la conséquence de la pluie : donc."
      }
    ],
    written: {
      prompt: "Raconte en 80 à 100 mots une sortie en famille au Morne ou à Chamarel. Utilise au moins quatre mots de liaison de temps, un mot de liaison de cause, un de conséquence et trois adverbes en -ment. Souligne-les.",
      outline: "Récit au passé cohérent. Au moins quatre connecteurs de temps (d'abord, ensuite, soudain, enfin…), un de cause (car, parce que), un de conséquence (donc, alors), trois adverbes en -ment bien formés (lentement, rapidement, heureusement…). Mots soulignés. Orthographe correcte."
    },
    cards: [
      [
        "Adverbe de « vrai » ?",
        "Vraiment."
      ],
      [
        "Adverbe de « courant » ?",
        "Couramment."
      ],
      [
        "Car : cause ou conséquence ?",
        "Cause."
      ]
    ]
  },
  {
    id: "poesie-g7",
    grade: 7,
    title: "Lire un poème",
    summary: "Reconnaître les vers, les strophes, les rimes et les images d'un poème, et dire ce qu'il fait ressentir.",
    sections: [
      {
        title: "La forme du poème",
        body: "Un **poème** est écrit en **vers** (les lignes) regroupés en **strophes**.\n\n**Compter les syllabes :** on compte les syllabes prononcées. Le *e* muet compte devant une consonne, mais pas en fin de vers ni devant une voyelle.\n- Un vers de 8 syllabes est un **octosyllabe**.\n- Un vers de 12 syllabes est un **alexandrin**.\n\n**Les rimes** (sons identiques à la fin des vers) :\n\n| Disposition | Schéma |\n|---|---|\n| rimes **plates** (suivies) | AABB |\n| rimes **croisées** | ABAB |\n| rimes **embrassées** | ABBA |\n\n**Un poème original :**\n\n> *Sur le lagon, le jour se lève, (A)*\n> *la mer s'étire en bâillant, (B)*\n> *le vent fredonne un air de rêve, (A)*\n> *et les barques dorment en souriant. (B)*\n\nLes rimes sont **croisées** : *lève / rêve* (A), *bâillant / souriant* (B)."
      },
      {
        title: "Les images et le sens",
        body: "Le poète crée des **images** avec des **figures de style** :\n- **Comparaison** : avec un outil (*comme, tel, pareil à*) : *la lune, comme une lanterne*.\n- **Métaphore** : sans outil : *la lune, lanterne du ciel*.\n- **Personnification** : une chose agit comme une personne : *la mer s'étire en bâillant*, *les barques dorment*.\n- **Répétition** : un mot revient pour insister.\n\n**Dans le poème ci-dessus**, la mer, le vent et les barques sont **personnifiés** : ils s'étirent, fredonnent, dorment. Le paysage semble se réveiller doucement. L'**atmosphère** est **calme et paisible**.\n\n**Comment parler d'un poème :**\n1. De quoi parle-t-il ? (le **thème** : le matin au bord de la mer)\n2. Quelle forme ? (strophes, rimes)\n3. Quelles images ? Cite-les.\n4. Quelle impression produisent-elles ? (*Le poète donne vie au paysage…*)\n\nLis toujours le poème **à voix haute** : le rythme et les sons font partie du sens."
      }
    ],
    facts: [
      {
        name: "Vers et strophe",
        note: "Le vers est une ligne du poème ; la strophe est un groupe de vers."
      },
      {
        name: "Rimes",
        note: "Plates AABB, croisées ABAB, embrassées ABBA."
      },
      {
        name: "Alexandrin",
        note: "Vers de douze syllabes."
      },
      {
        name: "Personnification",
        note: "Figure qui fait agir une chose ou un animal comme une personne."
      }
    ],
    quiz: [
      {
        q: "Un groupe de vers s'appelle :",
        options: [
          "un paragraphe",
          "une rime",
          "une strophe",
          "un chapitre"
        ],
        answer: 2,
        why: "Dans un poème, les vers sont regroupés en strophes."
      },
      {
        q: "Des rimes ABBA sont :",
        options: [
          "plates",
          "croisées",
          "suivies",
          "embrassées"
        ],
        answer: 3,
        why: "Les rimes B sont entourées par les rimes A : elles sont embrassées."
      },
      {
        q: "« Le vent fredonne un air de rêve » est :",
        options: [
          "une personnification",
          "une comparaison",
          "une rime plate",
          "une question"
        ],
        answer: 0,
        why: "Le vent chante comme une personne."
      },
      {
        q: "Combien de syllabes compte un alexandrin ?",
        options: [
          "8",
          "12",
          "10",
          "14"
        ],
        answer: 1,
        why: "L'alexandrin est un vers de douze syllabes."
      }
    ],
    written: {
      prompt: "Écris un poème de deux strophes de quatre vers sur la pluie ou sur un marché mauricien. Utilise des rimes croisées ou plates, une comparaison et une personnification. Ensuite, explique en deux phrases l'atmosphère que tu as voulu créer.",
      outline: "Deux strophes de quatre vers. Schéma de rimes régulier (ABAB ou AABB). Une comparaison avec un outil et une personnification bien visibles. Vocabulaire précis lié au thème. Explication qui nomme l'atmosphère (joyeuse, calme, animée…) et la relie à des mots du poème."
    },
    cards: [
      [
        "Rimes AABB ?",
        "Rimes plates (ou suivies)."
      ],
      [
        "Octosyllabe ?",
        "Vers de huit syllabes."
      ],
      [
        "Comparaison ou métaphore : « ses yeux sont des étoiles » ?",
        "Métaphore."
      ]
    ]
  },
  {
    id: "dialogue-g7",
    grade: 7,
    title: "Écrire un dialogue",
    summary: "Présenter et ponctuer un dialogue, varier les verbes de parole et faire avancer l'histoire par les paroles.",
    sections: [
      {
        title: "La présentation du dialogue",
        body: "Dans un récit, un **dialogue** rapporte les paroles des personnages au **discours direct**.\n\n**Les règles de présentation :**\n1. Les **deux-points** ( : ) annoncent les paroles.\n2. Les **guillemets** « » ouvrent et ferment le dialogue.\n3. Le **tiret** ( – ) marque chaque **changement de personnage**, en début de ligne.\n4. Chaque réplique commence par une **majuscule**.\n\n**Exemple :**\n\n> *Jean regarda le ciel et dit :*\n> *« On rentre ? Il va pleuvoir.*\n> *– Pas encore, répondit Zoé. Je veux finir mon château de sable.*\n> *– Comme tu veux, mais je t'aurai prévenue ! »*\n\n**L'incise** : quand le verbe de parole est placé **au milieu** ou **à la fin** de la réplique, le sujet est **inversé** et l'incise est entourée de virgules : *« Pas encore, **répondit Zoé**. »*\n\nOn ne met pas de nouveau guillemet à chaque réplique : seulement au début et à la fin du dialogue."
      },
      {
        title: "Un dialogue vivant",
        body: "**Varie les verbes de parole** pour montrer le ton et les sentiments :\n\n| Sentiment | Verbes |\n|---|---|\n| neutre | dire, répondre, demander, ajouter |\n| colère | crier, hurler, s'emporter |\n| voix basse | chuchoter, murmurer |\n| surprise, joie | s'écrier, s'exclamer |\n| hésitation | bredouiller, hésiter |\n\n**Un bon dialogue a un rôle :** il fait avancer l'action, montre le caractère des personnages ou crée du suspense. Évite les échanges vides (*« Bonjour. – Bonjour. – Ça va ? – Ça va. »*).\n\n**Ajoute des gestes et des expressions** entre les répliques : *Leena haussa les épaules.* *Kavi sourit timidement.*\n\n**Discours direct ou indirect ?**\n- Direct : *Ravi dit : « Je suis fatigué. »*\n- Indirect (sans guillemets) : *Ravi dit **qu'il est** fatigué.*\n\n**Les temps :** dans un récit au passé, les verbes de parole sont au **passé simple** (*dit, répondit, demanda*), mais les paroles gardent le temps où elles sont dites."
      }
    ],
    facts: [
      {
        name: "Ponctuation du dialogue",
        note: "Deux-points, guillemets au début et à la fin, tiret à chaque changement de personnage."
      },
      {
        name: "Incise",
        note: "Proposition avec le verbe de parole, placée dans ou après la réplique, avec sujet inversé : « Oui, dit-elle. »"
      },
      {
        name: "Verbes de parole",
        note: "Dire, répondre, demander, chuchoter, s'écrier… ils montrent le ton."
      },
      {
        name: "Discours indirect",
        note: "Les paroles sont rapportées sans guillemets, dans une subordonnée : il dit qu'il a faim."
      }
    ],
    quiz: [
      {
        q: "Quel signe marque un changement de personnage dans un dialogue ?",
        options: [
          "Le tiret",
          "Les deux-points",
          "Le point-virgule",
          "Les parenthèses"
        ],
        answer: 0,
        why: "Le tiret en début de ligne indique qu'un autre personnage parle."
      },
      {
        q: "Quelle incise est correcte ?",
        options: [
          "« Viens ici, Mila dit. »",
          "« Viens ici, dit Mila. »",
          "« Viens ici. Dit Mila. »",
          "« Viens ici dit, Mila. »"
        ],
        answer: 1,
        why: "Dans l'incise, le sujet est inversé et séparé par une virgule : dit Mila."
      },
      {
        q: "Quel verbe de parole montre qu'on parle tout bas ?",
        options: [
          "hurler",
          "s'exclamer",
          "chuchoter",
          "répondre"
        ],
        answer: 2,
        why: "Chuchoter, c'est parler à voix très basse."
      },
      {
        q: "Quelle phrase est au discours indirect ?",
        options: [
          "Zoé dit : « Je suis prête. »",
          "« Je suis prête », dit Zoé.",
          "– Je suis prête !",
          "Zoé dit qu'elle est prête."
        ],
        answer: 3,
        why: "Pas de guillemets, et les paroles sont dans une subordonnée introduite par que."
      }
    ],
    written: {
      prompt: "Écris un dialogue de huit à dix répliques entre Priya et son grand frère, qui ne sont pas d'accord sur le programme du dimanche. Respecte la présentation (deux-points, guillemets, tirets), utilise au moins quatre verbes de parole différents et ajoute deux gestes entre les répliques.",
      outline: "Phrase d'introduction suivie de deux-points. Guillemets au début et à la fin seulement ; tiret à chaque changement de personnage. Au moins quatre verbes de parole variés, avec incises correctes (sujet inversé). Deux gestes ou expressions insérés. Le dialogue montre le désaccord et aboutit à une décision. Majuscules et ponctuation correctes."
    },
    cards: [
      [
        "Que marque le tiret ?",
        "Un changement de personnage qui parle."
      ],
      [
        "Incise correcte : « D'accord, ___ Ravi. »",
        "« D'accord, répondit Ravi. »"
      ],
      [
        "Un verbe de parole pour la colère ?",
        "Crier, hurler, s'emporter."
      ]
    ]
  },
  {
    id: "revision-g7-french",
    grade: 7,
    title: "Révision de l'année",
    summary: "Revoir la conjugaison, les accords, la phrase et les écrits de l'année de Grade 7.",
    sections: [
      {
        title: "Conjugaison et grammaire",
        body: "**Les temps de l'année :**\n\n| Temps | Formation | Exemple |\n|---|---|---|\n| Présent | radical + terminaisons du groupe | nous finissons, ils prennent |\n| Passé composé | avoir / être + participe passé | elle est partie, nous avons fini |\n| Futur simple | infinitif + terminaisons en -rai, -ras, -ra… | je serai, nous irons |\n| Futur proche | aller + infinitif | ils vont arriver |\n\n**Les accords :**\n- Avec **être**, le participe s'accorde avec le sujet : *Les filles sont arrivé**es**.*\n- Avec **avoir**, pas d'accord avec le sujet : *Elles ont mangé.*\n- L'adjectif s'accorde avec le nom : *des plages **blanches***.\n\n**La phrase :**\n- Négation : *Nous **n'**avons **jamais** vu la neige.*\n- Question : *Tu viens ? / Est-ce que tu viens ? / Viens-tu ?*\n- Adverbes : *prudent → prudemment*, *lent → lentement*.\n\n**Méthode :** pour accorder, pose toujours la question *Qui est-ce qui … ?* pour trouver le sujet."
      },
      {
        title: "Lecture et écriture",
        body: "**Lire un texte :**\n- Repère le **cadre**, les **personnages**, le **narrateur** (interne : *je* ; externe : *il/elle*).\n- Retrouve le **schéma narratif** : situation initiale, élément perturbateur, péripéties, résolution, situation finale.\n- **Justifie** toujours avec une citation entre guillemets.\n\n**Lire un poème :** vers, strophes, rimes (plates, croisées, embrassées), images (comparaison, métaphore, personnification).\n\n**Écrire :**\n\n| Type d'écrit | À ne pas oublier |\n|---|---|\n| Description | indicateurs de lieu, cinq sens, comparaison |\n| Lettre amicale | lieu et date, Cher / Chère, formule finale, signature |\n| Dialogue | deux-points, guillemets, tirets, verbes de parole |\n| Récit | schéma narratif, mots de liaison, temps du passé |\n\n**Le jour de l'examen :**\n1. Lis la consigne deux fois et souligne les mots importants.\n2. Fais un **plan rapide** au brouillon.\n3. Écris en paragraphes.\n4. Garde **cinq minutes** pour te relire : accords, terminaisons des verbes, ponctuation."
      }
    ],
    facts: [
      {
        name: "Passé composé",
        note: "Avoir ou être au présent + participe passé ; accord avec le sujet seulement avec être."
      },
      {
        name: "Futur simple",
        note: "Verbe terminé par -rai, -ras, -ra, -rons, -rez, -ront ; radicaux irréguliers ser-, aur-, ir-, fer-."
      },
      {
        name: "Négation",
        note: "Ne … pas, jamais, plus, rien, personne autour du verbe conjugué ou de l'auxiliaire."
      },
      {
        name: "Schéma narratif",
        note: "Situation initiale, élément perturbateur, péripéties, résolution, situation finale."
      }
    ],
    quiz: [
      {
        q: "Elles ___ (venir) hier soir.",
        options: [
          "ont venu",
          "sont venu",
          "sont venues",
          "sont venus"
        ],
        answer: 2,
        why: "Venir se conjugue avec être ; accord au féminin pluriel."
      },
      {
        q: "Demain, nous ___ (avoir) un contrôle.",
        options: [
          "aurons",
          "avrons",
          "avons",
          "aurions"
        ],
        answer: 0,
        why: "Avoir a le radical aur- au futur simple : nous aurons."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Nous avons pas fini.",
          "Nous n'avons fini pas.",
          "Nous pas avons fini.",
          "Nous n'avons pas fini."
        ],
        answer: 3,
        why: "Ne … pas encadre l'auxiliaire, et ne devient n' devant une voyelle."
      },
      {
        q: "Dans un dialogue, que place-t-on au début de chaque nouvelle réplique ?",
        options: [
          "Un point-virgule",
          "Un tiret",
          "Des deux-points",
          "Une virgule"
        ],
        answer: 1,
        why: "Le tiret marque le changement de personnage."
      }
    ],
    written: {
      prompt: "Corrige les huit erreurs de ce texte et récris-le : « Samedi dernier, Leena et sa sœur sont allé à la plage. La mer était tres calme. Elles ont nagées dans le lagon. Ensuite, elles ont mangé des glace. Dimanche prochain, elles vont retourné à la plage et elles prendrons leur cousin avec elles. Est-ce que tu veux venir. Leena ne a pas peur de l'eau. »",
      outline: "« Samedi dernier, Leena et sa sœur sont allées à la plage. La mer était très calme. Elles ont nagé dans le lagon. Ensuite, elles ont mangé des glaces. Dimanche prochain, elles vont retourner à la plage et elles prendront leur cousin avec elles. Est-ce que tu veux venir ? Leena n'a pas peur de l'eau. » Erreurs : (1) allées (accord avec être), (2) très (accent), (3) nagé (pas d'accord avec avoir), (4) glaces, (5) retourner (infinitif après aller), (6) prendront, (7) point d'interrogation, (8) n'a. Un point par erreur corrigée."
    },
    cards: [
      [
        "Futur simple de « faire » avec je ?",
        "Je ferai."
      ],
      [
        "Accord : avoir ou être ?",
        "Avec être, accord avec le sujet ; avec avoir, pas avec le sujet."
      ],
      [
        "Rimes ABAB ?",
        "Rimes croisées."
      ],
      [
        "Narrateur qui dit « je » ?",
        "Narrateur interne."
      ]
    ]
  }
];
