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
      },
      {
        title: "Les verbes irréguliers essentiels",
        body: "Ces quatre verbes sont les plus utilisés en français. Il faut les connaître par cœur.\n\n| | **être** | **avoir** | **aller** | **faire** |\n|---|---|---|---|---|\n| je / j' | suis | ai | vais | fais |\n| tu | es | as | vas | fais |\n| il / elle / on | est | a | va | fait |\n| nous | sommes | avons | allons | faisons |\n| vous | êtes | avez | allez | faites |\n| ils / elles | sont | ont | vont | font |\n\n**Autres verbes du 3e groupe très courants**\n- **venir** : je viens, nous venons, ils viennent\n- **dire** : je dis, nous disons, vous **dites**, ils disent\n- **mettre** : je mets, nous mettons, ils mettent\n- **voir** : je vois, nous voyons, ils voient\n- **devoir** : je dois, nous devons, ils doivent\n\n**Astuce** : au présent, avec **je** et **tu**, la terminaison est souvent **-s** (je finis, tu prends), sauf pour les verbes en -er (je chante) et quelques verbes comme *pouvoir, vouloir* (je peux, je veux)."
      },
      {
        title: "Les emplois du présent",
        body: "Le présent sert à exprimer :\n- une **action en cours** : *En ce moment, Priya **lit** un livre.*\n- une **habitude** : *Chaque samedi, nous **allons** au marché de Quatre-Bornes.*\n- une **vérité générale** : *La Terre **tourne** autour du Soleil.*\n- un **futur proche** : *Le bus **part** dans cinq minutes.*\n\nPour insister sur l'action en cours, on peut dire **être en train de + infinitif** : *Je **suis en train de** faire mes devoirs.*"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : conjuguer « choisir » avec nous.**\n1. Infinitif en **-ir** et participe présent *choisissant* → **2e groupe**.\n2. Radical : *chois-* ; terminaison avec nous : **-issons**.\n3. Réponse : *nous **choisissons***.\n\n**Exemple 2 : « Ils ___ (prendre) le bateau pour l'île aux Cerfs. »**\n1. *Prendre* est du 3e groupe, irrégulier.\n2. Au pluriel, le radical devient *prenn-* avec ils : **ils prennent**.\n3. Réponse : *Ils **prennent** le bateau pour l'île aux Cerfs.*\n\n**Exemple 3 : « Nous ___ (nager) dans le lagon. »**\n1. Verbe en **-ger** : on garde le **e** devant **-ons** pour garder le son [ʒ].\n2. Réponse : *Nous **nageons** dans le lagon.*\n\n**Exemple 4 : corriger « Vous faisez trop de bruit. »**\n1. *Faire* est irrégulier : vous **faites**.\n2. Réponse : *Vous **faites** trop de bruit.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier le -s avec tu** : ✗ *tu chante* → ✓ *tu chant**es***.\n2. **« Vous faisez », « vous disez »** : ✓ *vous **faites**, vous **dites***.\n3. **Oublier le -e des verbes en -ger** : ✗ *nous mangons* → ✓ *nous mang**e**ons*.\n4. **Oublier la cédille des verbes en -cer** : ✗ *nous commencons* → ✓ *nous commen**ç**ons*.\n5. **Confondre 1er et 2e groupe** : *finir* (nous finissons) est du 2e groupe, mais *partir* (nous partons) est du 3e.\n6. **Mélanger « ils ont » et « ils sont »** : *avoir* → ils **ont** ; *être* → ils **sont**."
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
      },
      {
        name: "Être et avoir au présent",
        note: "Je suis, tu es, il est, nous sommes, vous êtes, ils sont ; j'ai, tu as, il a, nous avons, vous avez, ils ont."
      },
      {
        name: "Aller et faire",
        note: "Je vais, nous allons, ils vont ; je fais, vous faites, ils font."
      },
      {
        name: "Emplois du présent",
        note: "Action en cours, habitude, vérité générale, futur proche."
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
      },
      {
        q: "Vous ___ (dire) la vérité.",
        options: [
          "dites",
          "disez",
          "dite",
          "dis"
        ],
        answer: 0,
        why: "Dire fait « vous dites », comme faire fait « vous faites »."
      },
      {
        q: "Nous ___ (commencer) la leçon.",
        options: [
          "commencons",
          "commençons",
          "commenceons",
          "commençont"
        ],
        answer: 1,
        why: "Avec -cer, on met une cédille devant -ons."
      },
      {
        q: "Quel verbe est du 3e groupe ?",
        options: [
          "finir",
          "grandir",
          "partir",
          "choisir"
        ],
        answer: 2,
        why: "Partir fait « nous partons », sans -iss-."
      },
      {
        q: "« La Terre tourne autour du Soleil » : quel emploi du présent ?",
        options: [
          "une action en cours",
          "une habitude",
          "un futur proche",
          "une vérité générale"
        ],
        answer: 3,
        why: "C'est toujours vrai."
      },
      {
        q: "Ils ___ (aller) à Mahébourg.",
        options: [
          "vont",
          "allent",
          "vonts",
          "va"
        ],
        answer: 0,
        why: "Aller : ils vont."
      },
      {
        q: "Tu ___ (finir) ton repas.",
        options: [
          "finit",
          "finis",
          "finissez",
          "fini"
        ],
        answer: 1,
        why: "2e groupe avec tu : -is."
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
      ],
      [
        "Faire avec vous ?",
        "Vous faites."
      ],
      [
        "Quatre emplois du présent ?",
        "Action en cours, habitude, vérité générale, futur proche."
      ]
    ],
    practice: [
      {
        prompt: "Conjugue au présent : (a) je (être) (b) nous (finir) (c) elles (faire) (d) tu (aller) (e) vous (prendre) (f) nous (voyager).",
        outline: "(a) je suis (b) nous finissons (c) elles font (d) tu vas (e) vous prenez (f) nous voyageons. 1 point chacun, 6 points."
      },
      {
        prompt: "Écris un petit texte de 100 à 120 mots au présent intitulé « Le samedi à la maison ». Utilise au moins deux verbes en -ger ou -cer avec nous, les verbes être, avoir, aller et faire, et un exemple de « être en train de ». Souligne les verbes.",
        outline: "Présent correct partout (4) ; deux verbes en -ger/-cer bien écrits avec nous, ex. nous mangeons, nous commençons (2) ; être, avoir, aller, faire bien conjugués (4) ; « être en train de + infinitif » correct (1) ; texte cohérent, orthographe, 100–120 mots (3). 14 points."
      }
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
        body: "Le passé composé = **auxiliaire au présent + participe passé**.\n\nLa plupart des verbes utilisent **avoir** : *J'****ai mangé****. Nous* ***avons fini****.*\n\nParticipes passés :\n- verbes en -er → **-é** : parler → parlé\n- verbes en -ir (2e groupe) → **-i** : finir → fini\n- irréguliers : avoir → eu, être → été, faire → fait, prendre → pris, voir → vu, lire → lu, écrire → écrit, mettre → mis\n\nAvec **avoir**, le participe passé **ne s'accorde pas** avec le sujet : *Elles **ont mangé**. Nous **avons fini**.*\n\n**D'autres participes à connaître**\n| Infinitif | Participe | Infinitif | Participe |\n|---|---|---|---|\n| boire | bu | pouvoir | pu |\n| croire | cru | vouloir | voulu |\n| devoir | dû | savoir | su |\n| dire | dit | ouvrir | ouvert |\n| recevoir | reçu | courir | couru |\n\n**Astuce pour la terminaison** : mets le participe au féminin. *Pris → prise* : on entend le **s**, donc on l'écrit. *Fait → faite* : on entend le **t**. *Fini → finie* : rien à ajouter."
      },
      {
        title: "Avec être",
        body: "Les verbes de **mouvement** et les verbes **pronominaux** utilisent **être** : aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, devenir ; *se lever, se laver*...\n\nAvec être, le participe passé **s'accorde avec le sujet** :\n- *Il est allé* / *Elle est allé****e***\n- *Ils sont parti****s*** / *Elles sont parti****es***\n- *Elle s'est levé****e*** *tôt.*\n\n**Moyen mnémotechnique** : imagine la **maison d'être**. On y **naît**, on y **entre**, on **monte** l'escalier, on **descend**, on **sort**, on **part**, on **arrive**, on **reste**, on **tombe**, on **retourne**, on **devient** grand, on **meurt**. Ajoute *venir* et *aller*.\n\nCes verbes se conjuguent aussi avec être quand on ajoute **re-** : *revenir, rentrer, repartir*."
      },
      {
        title: "Quand utiliser le passé composé ?",
        body: "Le passé composé exprime une **action terminée** dans le passé, souvent à un moment précis :\n- *Hier, nous **sommes allés** à Grand Baie.*\n- *Samedi dernier, Ravi **a gagné** le match.*\n\nIl raconte une **suite d'actions** : *Elle **a ouvert** la porte, elle **est sortie** et elle **a couru** vers la plage.*\n\n**Mots indicateurs** : *hier, avant-hier, la semaine dernière, l'année dernière, ce matin, soudain, un jour, il y a deux ans*.\n\n**La négation** encadre l'**auxiliaire** : *Je **n'**ai **pas** fini. Elle **n'**est **pas** venue.*\n\n**L'interrogation** : *Est-ce que tu as fini ?* ou *As-tu fini ?* (inversion avec l'auxiliaire)."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : « Mes cousines ___ (arriver) de Rodrigues. »**\n1. *Arriver* est un verbe de mouvement → auxiliaire **être**.\n2. *Être* au présent avec *elles* : **sont**.\n3. Participe : *arrivé* ; sujet féminin pluriel → **arrivées**.\n4. Réponse : *Mes cousines **sont arrivées** de Rodrigues.*\n\n**Exemple 2 : « Nous ___ (prendre) des photos. »**\n1. *Prendre* n'est pas dans la maison d'être → **avoir**.\n2. *Nous avons* + participe **pris** (pas d'accord avec avoir).\n3. Réponse : *Nous **avons pris** des photos.*\n\n**Exemple 3 : « Léa ___ (se réveiller) tard. »**\n1. Verbe **pronominal** → être ; *elle s'est*.\n2. Accord avec le sujet féminin : **réveillée**.\n3. Réponse : *Léa **s'est réveillée** tard.*\n\n**Exemple 4 : mettre à la forme négative « Ils ont vu le film. »**\n→ *Ils **n'ont pas** vu le film.* (ne… pas autour de l'auxiliaire)"
      },
      {
        title: "Common mistakes",
        body: "1. **Mauvais auxiliaire** : ✗ *j'ai allé* → ✓ *je **suis** allé(e)*.\n2. **Accord avec avoir** : ✗ *elles ont mangées* → ✓ *elles ont mang**é***.\n3. **Oubli de l'accord avec être** : ✗ *elle est parti* → ✓ *elle est parti**e***.\n4. **Confondre -é et -er** : ✗ *j'ai manger* → ✓ *j'ai mang**é***. Astuce : remplace par *vendu* ; si ça marche, écris **-é**.\n5. **Participes inventés** : ✗ *prendu, faisé, metté* → ✓ *pris, fait, mis*.\n6. **Négation mal placée** : ✗ *je n'ai fini pas* → ✓ *je n'ai **pas** fini*."
      },
      {
        title: "Vocabulaire clé",
        body: "- **Auxiliaire** : le verbe *avoir* ou *être*, conjugué au présent, qui aide à former le passé composé.\n- **Participe passé** : la deuxième partie du verbe (*mangé, fini, pris*).\n- **Accord** : le participe prend **-e** au féminin et **-s** au pluriel quand l'auxiliaire est *être*.\n- **Verbe pronominal** : verbe avec *se* (*se lever, s'habiller*) ; il se conjugue avec *être*.\n- **Temps composé** : temps formé de deux mots (auxiliaire + participe).\n\n**Les trois questions à se poser**\n1. Avoir ou être ? (maison d'être, pronominal ?)\n2. Quel participe ? (-é, -i, -u ou irrégulier ?)\n3. Faut-il accorder ? (oui avec être, avec le sujet)"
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
      },
      {
        name: "Participes irréguliers",
        note: "Bu, cru, dû, dit, reçu, pu, voulu, su, ouvert, couru, pris, fait, mis, vu, lu, écrit."
      },
      {
        name: "Négation au passé composé",
        note: "Ne… pas encadre l'auxiliaire : je n'ai pas fini."
      },
      {
        name: "Astuce -é ou -er",
        note: "Remplace par vendu (participe) ou vendre (infinitif)."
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
      },
      {
        q: "Quel est le participe passé de « boire » ?",
        options: [
          "boiré",
          "bus",
          "bu",
          "buvé"
        ],
        answer: 2,
        why: "Boire → bu."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "J'ai allé à l'école.",
          "Je suis aller à l'école.",
          "Je suis allés à l'école.",
          "Je suis allé à l'école."
        ],
        answer: 3,
        why: "Aller se conjugue avec être ; je (garçon) → allé."
      },
      {
        q: "Mets à la forme négative : « Elle a mangé. »",
        options: [
          "Elle n'a pas mangé.",
          "Elle n'a mangé pas.",
          "Elle a ne pas mangé.",
          "Elle pas a mangé."
        ],
        answer: 0,
        why: "Ne… pas entoure l'auxiliaire."
      },
      {
        q: "Elles ___ (ouvrir) les fenêtres.",
        options: [
          "ont ouvertes",
          "ont ouvert",
          "sont ouvertes",
          "ont ouvri"
        ],
        answer: 1,
        why: "Ouvrir → ouvert, avec avoir, sans accord avec le sujet."
      },
      {
        q: "Quel mot indique souvent le passé composé ?",
        options: [
          "demain",
          "maintenant",
          "hier",
          "bientôt"
        ],
        answer: 2,
        why: "Hier situe l'action dans le passé."
      },
      {
        q: "Nous ___ (recevoir) une lettre.",
        options: [
          "avons recevu",
          "sommes reçus",
          "avons reçus",
          "avons reçu"
        ],
        answer: 3,
        why: "Recevoir → reçu, avec avoir."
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
      ],
      [
        "Participe passé de boire, devoir, recevoir ?",
        "Bu, dû, reçu."
      ],
      [
        "Maison d'être : citer six verbes.",
        "Naître, entrer, monter, descendre, sortir, partir (aussi arriver, rester, tomber…)."
      ],
      [
        "Où va « ne… pas » au passé composé ?",
        "Autour de l'auxiliaire : je n'ai pas vu."
      ]
    ],
    practice: [
      {
        prompt: "Mets au passé composé : (a) Je regarde la mer. (b) Ils partent tôt. (c) Nous faisons un gâteau. (d) Elle tombe dans l'escalier. (e) Tu lis ce livre ?",
        outline: "(a) J'ai regardé la mer. (b) Ils sont partis tôt. (c) Nous avons fait un gâteau. (d) Elle est tombée dans l'escalier. (e) Tu as lu ce livre ? 2 points par phrase (auxiliaire + participe/accord), 10 points."
      },
      {
        prompt: "Raconte en 120 à 150 mots, au passé composé, une journée où tout est allé de travers (le réveil n'a pas sonné, il a plu…). Utilise au moins quatre verbes avec être (avec les accords), quatre verbes irréguliers avec avoir et deux phrases négatives.",
        outline: "Quatre verbes avec être bien accordés (4) ; quatre participes irréguliers corrects avec avoir, ex. pris, fait, vu, dû (4) ; deux négations bien placées (2) ; récit cohérent avec mots indicateurs de temps (2) ; orthographe et ponctuation (2). 14 points."
      }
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
      },
      {
        title: "Les verbes pronominaux",
        body: "Les **verbes pronominaux** (se lever, se laver, s'habiller, se promener, se dépêcher) se conjuguent **toujours avec être** au passé composé.\n\n| Sujet | se promener |\n|---|---|\n| je | me suis promené(e) |\n| tu | t'es promené(e) |\n| il / elle | s'est promené / promenée |\n| nous | nous sommes promenés / promenées |\n| vous | vous êtes promené(e)(s) |\n| ils / elles | se sont promenés / promenées |\n\nEn général, le participe **s'accorde avec le sujet** : *Les filles se sont **dépêchées**.*\n\n**Attention (pour aller plus loin)** : quand le verbe pronominal a un **complément d'objet direct après lui**, on n'accorde pas : *Elle s'est lavé **les mains**.* (Elle a lavé quoi ? les mains → COD placé après.)\n\n**Vous de politesse** : quand *vous* désigne une seule personne, on accorde au singulier : *Madame, vous êtes **arrivée** tôt.*"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : « Ma tante et ma cousine sont ___ (venir) dimanche. »**\n1. Auxiliaire **être** → accord avec le sujet.\n2. Sujet : *ma tante et ma cousine* = **féminin pluriel**.\n3. Réponse : *sont **venues***.\n\n**Exemple 2 : « Mon frère et ma sœur sont ___ (sortir). »**\n1. Sujet mixte (masculin + féminin) → **masculin pluriel**.\n2. Réponse : *sont **sortis***.\n\n**Exemple 3 : « Nous (Leena et moi) nous sommes ___ (amuser). »**\n1. *Leena et moi* → deux filles → féminin pluriel.\n2. Réponse : *nous nous sommes **amusées***.\n\n**Exemple 4 : « Les lettres ont été ___ (écrire) par les élèves. »**\n1. **Voix passive** : *être* + participe → accord avec le sujet *les lettres* (féminin pluriel).\n2. Réponse : *ont été **écrites***."
      },
      {
        title: "Common mistakes",
        body: "1. **Accorder avec avoir** : ✗ *Elles ont chantées* → ✓ *Elles ont chanté*.\n2. **Oublier le -s du pluriel** : ✗ *Ils sont venu* → ✓ *Ils sont ven**us***.\n3. **Se tromper de genre avec « je » ou « tu »** : si c'est une fille qui parle, *je suis allé**e***.\n4. **Sujet mixte au féminin** : ✗ *Kavi et Mila sont parties* → ✓ *sont part**is***.\n5. **Oublier que les pronominaux prennent être** : ✗ *Il s'a levé* → ✓ *Il s'**est** levé*.\n6. **Chercher le sujet trop vite** : dans *Les enfants de ma voisine sont arrivés*, le sujet est *les enfants*, pas *ma voisine*."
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
      },
      {
        name: "Verbes pronominaux",
        note: "Toujours avec être au passé composé : elle s'est levée."
      },
      {
        name: "Vous de politesse",
        note: "Accord au singulier si vous désigne une personne : vous êtes partie, Madame."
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
      },
      {
        q: "Les garçons se sont ___ (laver).",
        options: [
          "lavés",
          "lavé",
          "lavées",
          "laver"
        ],
        answer: 0,
        why: "Pronominal avec être : accord avec les garçons (masculin pluriel)."
      },
      {
        q: "Priya, tu es ___ (arriver) en retard !",
        options: [
          "arrivé",
          "arrivée",
          "arrivés",
          "arriver"
        ],
        answer: 1,
        why: "Tu désigne Priya, une fille : féminin singulier."
      },
      {
        q: "Quel auxiliaire utilise « se promener » au passé composé ?",
        options: [
          "avoir",
          "aller",
          "être",
          "faire"
        ],
        answer: 2,
        why: "Les verbes pronominaux prennent toujours être."
      },
      {
        q: "Les enfants de ma voisine sont ___ (partir).",
        options: [
          "partie",
          "parties",
          "parti",
          "partis"
        ],
        answer: 3,
        why: "Le sujet est « les enfants », masculin pluriel."
      },
      {
        q: "Quelle phrase a le bon accord ?",
        options: [
          "Ma mère et mon père sont rentrés.",
          "Ma mère et mon père sont rentrées.",
          "Ma mère et mon père sont rentré.",
          "Ma mère et mon père ont rentrés."
        ],
        answer: 0,
        why: "Sujet mixte → masculin pluriel, avec être."
      },
      {
        q: "La maison a été ___ (construire) en 1990.",
        options: [
          "construit",
          "construite",
          "construits",
          "construites"
        ],
        answer: 1,
        why: "Voix passive : accord avec la maison, féminin singulier."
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
      ],
      [
        "Se lever avec elles au passé composé ?",
        "Elles se sont levées."
      ],
      [
        "Accord avec un sujet mixte ?",
        "Masculin pluriel."
      ],
      [
        "Voix passive : accord ?",
        "Avec le sujet : les lettres ont été écrites."
      ]
    ],
    practice: [
      {
        prompt: "Accorde les participes : (a) Elles sont (venir). (b) Nous avons (finir). (c) Les élèves se sont (asseoir). (d) Ma grand-mère est (naître) à Rose-Hill. (e) Les fruits ont été (cueillir).",
        outline: "(a) venues (b) fini (c) assis (d) née (e) cueillis. 1 point chacun, 5 points."
      },
      {
        prompt: "Raconte en 100 à 120 mots la sortie de ta classe au Jardin de Pamplemousses, au passé composé, en parlant de « nous » (toi et tes camarades). Utilise au moins quatre verbes avec être, deux verbes pronominaux et trois verbes avec avoir. Fais attention à tous les accords.",
        outline: "Quatre verbes avec être bien accordés (4) ; deux pronominaux corrects, ex. nous nous sommes promenés (2) ; trois verbes avec avoir sans accord fautif (3) ; récit cohérent et vocabulaire adapté (2) ; orthographe (3). 14 points."
      }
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
      },
      {
        title: "Enrichir la description",
        body: "**Les expansions du nom** rendent la description précise :\n- un **adjectif** : *une plage **déserte***\n- un **complément du nom** : *une robe **en coton**, un panier **de fruits***\n- une **proposition relative** : *un vieil arbre **qui penche vers la mer***\n\n**L'accord des adjectifs**\n| Masculin | Féminin | Règle |\n|---|---|---|\n| grand | grand**e** | + e |\n| heureux | heureu**se** | -eux → -euse |\n| sportif | sporti**ve** | -f → -ve |\n| gentil | genti**lle** | double consonne |\n| beau / bel | belle | irrégulier |\n| vieux / vieil | vieille | irrégulier |\n\n**Place de l'adjectif** : la plupart se placent **après** le nom (*une chemise bleue*), mais les adjectifs courts et fréquents se placent **avant** : *beau, joli, petit, grand, vieux, jeune, bon, mauvais*.\n\n**Les verbes de description** : *se dresser, s'étendre, briller, scintiller, onduler, entourer, dominer*. Préfère-les à « il y a »."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : enrichir une phrase pauvre.**\nPhrase : *Il y a un arbre.*\n- Adjectif : *un **immense** arbre*\n- Complément du nom : *un immense arbre **aux fleurs rouges***\n- Relative : *…**qui offre son ombre aux passants***\n- Verbe précis : ***Au milieu de la cour se dresse** un immense flamboyant aux fleurs rouges, qui offre son ombre aux passants.*\n\n**Exemple 2 : un portrait en trois parties (modèle).**\n*Ma grand-mère est une petite femme aux cheveux blancs toujours tirés en chignon. (**physique**) Elle porte un sari couleur de mangue et ses mains ridées sentent la cannelle. (**physique, sens**) Patiente et drôle, elle raconte des histoires d'autrefois qui nous font rire aux larmes. (**caractère, preuve**)*\n\n**Exemple 3 : décrire un lieu avec ordre.**\n*Au premier plan*, des barques colorées dorment sur le sable. *Plus loin*, le lagon turquoise scintille. *À l'horizon*, la barrière de corail dessine une ligne blanche d'écume."
      },
      {
        title: "Common mistakes",
        body: "1. **Abuser de « il y a »** : utilise des verbes de description (*se dresser, s'étendre*).\n2. **Oublier l'accord de l'adjectif** : ✗ *une mer calmes* → ✓ *une mer calme* ; ✗ *des fleurs blanc* → ✓ *des fleurs blanches*.\n3. **Décrire sans ordre** : utilise des indicateurs de lieu (*à gauche, au loin, au premier plan*).\n4. **Un portrait seulement physique** : ajoute le **caractère** avec une preuve (*elle est généreuse : elle partage toujours son goûter*).\n5. **Confondre « bel / beau »** : *un **bel** arbre* devant une voyelle ou un h muet.\n6. **Utiliser seulement la vue** : ajoute les bruits, les odeurs, le toucher."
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
      },
      {
        name: "Expansions du nom",
        note: "Adjectif, complément du nom, proposition relative."
      },
      {
        name: "Adjectifs avant le nom",
        note: "Beau, joli, petit, grand, vieux, jeune, bon, mauvais."
      },
      {
        name: "Bel, nouvel, vieil",
        note: "Formes devant un nom masculin commençant par une voyelle ou un h muet."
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
      },
      {
        q: "Dans « une maison aux volets verts », « aux volets verts » est…",
        options: [
          "un verbe",
          "un indicateur de temps",
          "un complément du nom",
          "une comparaison"
        ],
        answer: 2,
        why: "Il complète le nom maison avec une préposition."
      },
      {
        q: "Féminin de « heureux » ?",
        options: [
          "heureuxe",
          "heureusse",
          "heureuxse",
          "heureuse"
        ],
        answer: 3,
        why: "-eux devient -euse."
      },
      {
        q: "Choisis la bonne forme : « un ___ oiseau ».",
        options: [
          "bel",
          "beau",
          "belle",
          "beaux"
        ],
        answer: 0,
        why: "Devant une voyelle, beau devient bel."
      },
      {
        q: "Quel verbe remplace le mieux « il y a » dans « Il y a une montagne au loin » ?",
        options: [
          "mange",
          "se dresse",
          "court",
          "parle"
        ],
        answer: 1,
        why: "« Au loin se dresse une montagne » est plus précis."
      },
      {
        q: "Quelle phrase est correctement accordée ?",
        options: [
          "Des fleurs blanc entourent la case.",
          "Des fleurs blanche entourent la case.",
          "Des fleurs blanches entourent la case.",
          "Des fleur blanches entourent la case."
        ],
        answer: 2,
        why: "Fleurs est féminin pluriel : blanches."
      },
      {
        q: "Dans un portrait, que doit-on ajouter pour justifier un trait de caractère ?",
        options: [
          "Un autre adjectif seulement",
          "La date de naissance",
          "Une rime",
          "Un exemple ou une action qui le prouve"
        ],
        answer: 3,
        why: "Une action montre le caractère au lecteur."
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
      ],
      [
        "Trois expansions du nom ?",
        "Adjectif, complément du nom, proposition relative."
      ],
      [
        "Féminin de « gentil » ?",
        "Gentille."
      ],
      [
        "Remplacer « il y a » par… ?",
        "Se dresser, s'étendre, dominer, entourer…"
      ]
    ],
    practice: [
      {
        prompt: "Enrichis chaque phrase avec un adjectif, un complément du nom ou une relative : (a) Je vois une maison. (b) Un homme marche. (c) La plage est belle.",
        outline: "2 points par phrase : au moins une expansion correcte et accordée (1), phrase plus précise et vivante (1). Ex. (a) Je vois une petite maison aux volets bleus qui domine la baie. 6 points."
      },
      {
        prompt: "Fais le portrait (120 à 150 mots) d'une personne de ta famille ou de ton quartier. Décris son physique, ses vêtements et son caractère. Utilise au moins trois expansions du nom différentes, une comparaison, et justifie chaque trait de caractère par une action.",
        outline: "Trois parties (physique, vêtements, caractère) (3) ; trois types d'expansion différents (3) ; comparaison correcte (1) ; caractère justifié par des actions (2) ; accords des adjectifs (3) ; organisation et orthographe (2). 14 points."
      }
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
      },
      {
        title: "D'autres verbes irréguliers et pièges d'orthographe",
        body: "**Verbes à retenir au futur simple**\n| Infinitif | Radical | Exemple |\n|---|---|---|\n| savoir | saur- | je saurai |\n| devoir | devr- | tu devras |\n| recevoir | recevr- | il recevra |\n| envoyer | enverr- | nous enverrons |\n| courir | courr- | vous courrez |\n| mourir | mourr- | ils mourront |\n| falloir | faudr- | il faudra |\n| pleuvoir | pleuvr- | il pleuvra |\n\n**Pièges d'orthographe**\n- Les verbes en **-ier, -uer, -ouer** gardent le **e** muet : *je crierai, il continuera, nous jouerons*.\n- Les verbes en **-eler / -eter** doublent souvent la consonne : *j'appellerai, je jetterai* (mais *j'achèterai*).\n- Les verbes en **-yer** changent **y** en **i** : *j'essaierai, il nettoiera*.\n\n**Futur ou conditionnel ?** À l'oral, *je mangerai* (futur) et *je mangerais* (conditionnel) se ressemblent. Astuce : remplace par *il* → *il mangera* (futur) ou *il mangerait* (conditionnel)."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : « Demain, il ___ (pleuvoir) sur le plateau central. »**\n1. *Pleuvoir* est irrégulier : radical **pleuvr-**.\n2. Terminaison avec *il* : **-a**.\n3. Réponse : *il **pleuvra***.\n\n**Exemple 2 : « Nous ___ (jouer) au football samedi. »**\n1. Verbe en -er : radical = infinitif entier **jouer-**.\n2. Terminaison avec *nous* : **-ons** → **jouerons** (on garde le e).\n\n**Exemple 3 : transformer au futur proche.**\n*Je prendrai le bus.* → *Je **vais prendre** le bus.* (aller au présent + infinitif)\n\n**Exemple 4 : choisir le bon futur.**\n*Attention, le verre ___ (tomber) !* → l'action est **imminente** → futur proche : *le verre **va tomber** !*\n*Dans cent ans, les voitures ___ (voler).* → avenir lointain, prédiction → futur simple : *les voitures **voleront***."
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier le e muet** : ✗ *je jourai* → ✓ *je jou**e**rai*.\n2. **Radical régulier pour un irrégulier** : ✗ *je allerai, il voira* → ✓ *j'**irai**, il **verra***.\n3. **Une seule consonne** : ✗ *je pourai, il courira* → ✓ *je pou**rr**ai, il cou**rr**a*.\n4. **Confondre futur et conditionnel** : *je serai* (futur) ≠ *je serais* (conditionnel).\n5. **Conjuguer l'infinitif au futur proche** : ✗ *je vais mangerai* → ✓ *je vais **manger***.\n6. **Oublier le -s avec tu** : ✗ *tu viendra* → ✓ *tu viendr**as***."
      },
      {
        title: "Vocabulaire clé",
        body: "- **Futur simple** : temps en un seul mot (*je partirai*) pour un avenir plus lointain, une promesse, une prédiction.\n- **Futur proche** : *aller* au présent + infinitif (*je vais partir*), pour une action qui va arriver bientôt ou qui est certaine.\n- **Radical** : la partie du verbe avant la terminaison. Au futur simple, c'est souvent l'**infinitif** (*parler-, finir-*) ; pour les verbes en **-re**, on enlève le *e* (*prendre → prendr-*).\n- **Terminaisons** : toujours les mêmes pour tous les verbes : **-ai, -as, -a, -ons, -ez, -ont**.\n- **Mots indicateurs** : *demain, bientôt, la semaine prochaine, dans dix ans, plus tard*."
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
      },
      {
        name: "Futur simple de pleuvoir et falloir",
        note: "Il pleuvra ; il faudra."
      },
      {
        name: "Verbes en -yer au futur",
        note: "Le y devient i : j'essaierai, il nettoiera, nous enverrons (envoyer : radical enverr-)."
      },
      {
        name: "Futur ou conditionnel",
        note: "Remplacer par il : il mangera (futur) / il mangerait (conditionnel)."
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
      },
      {
        q: "Il ___ (falloir) partir tôt.",
        options: [
          "faudra",
          "fallera",
          "faulera",
          "fallait"
        ],
        answer: 0,
        why: "Falloir a pour radical faudr- au futur."
      },
      {
        q: "Je ___ (envoyer) une carte à ma tante.",
        options: [
          "envoyerai",
          "enverrai",
          "envoirai",
          "enverais"
        ],
        answer: 1,
        why: "Envoyer a pour radical enverr-."
      },
      {
        q: "Nous ___ (jouer) au volley.",
        options: [
          "jourons",
          "jouons",
          "jouerons",
          "jouerions"
        ],
        answer: 2,
        why: "On garde le e : jouer + ons."
      },
      {
        q: "Quelle phrase est au futur simple ?",
        options: [
          "Tu courais vite.",
          "Tu vas courir vite.",
          "Tu cours vite.",
          "Tu courras vite."
        ],
        answer: 3,
        why: "Courir → courr- + as."
      },
      {
        q: "« Attention, tu ___ tomber ! » Quel futur convient ?",
        options: [
          "vas",
          "iras",
          "allais",
          "allas"
        ],
        answer: 0,
        why: "Danger immédiat : futur proche (aller au présent + infinitif)."
      },
      {
        q: "Tu ___ (savoir) la réponse demain.",
        options: [
          "savras",
          "sauras",
          "saveras",
          "sauras-tu"
        ],
        answer: 1,
        why: "Savoir a pour radical saur-."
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
      ],
      [
        "Futur de savoir avec je ?",
        "Je saurai."
      ],
      [
        "Futur d'envoyer avec nous ?",
        "Nous enverrons."
      ]
    ],
    practice: [
      {
        prompt: "Conjugue au futur simple : (a) je (avoir) (b) tu (aller) (c) elle (pouvoir) (d) nous (finir) (e) vous (venir) (f) ils (voir).",
        outline: "(a) j'aurai (b) tu iras (c) elle pourra (d) nous finirons (e) vous viendrez (f) ils verront. 1 point chacun, 6 points."
      },
      {
        prompt: "Tu es journaliste en l'an 2050. Écris un court article de 120 à 150 mots qui décrit la vie à Maurice cette année-là (transports, école, maisons, plages). Utilise au moins huit verbes au futur simple, dont cinq irréguliers, et une phrase au futur proche.",
        outline: "Huit verbes au futur simple corrects (4) ; cinq irréguliers bien formés, ex. sera, aura, ira, fera, pourra, verra (3) ; futur proche correct (1) ; contenu imaginatif et organisé en paragraphes (3) ; orthographe et accords (3). 14 points."
      }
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
      },
      {
        title: "Personnages, temps et vocabulaire",
        body: "**Le personnage principal** est celui à qui l'histoire arrive. Les **personnages secondaires** l'aident (**adjuvants**) ou s'opposent à lui (**opposants**).\n\n**Comment le texte nous fait connaître un personnage**\n- par ses **actions** (*elle ôta ses sandales et entra dans l'eau*) ;\n- par ses **paroles** ;\n- par ses **pensées** et ses **sentiments** ;\n- par sa **description** (portrait).\n\n**Les temps du récit au passé**\n| Temps | Rôle | Exemple |\n|---|---|---|\n| **Imparfait** | décor, habitudes, actions longues | *Le ciel **était** clair.* |\n| **Passé simple** | actions principales, soudaines | *Elle **aperçut** une tortue.* |\n\n**Le vocabulaire** : pour comprendre un mot inconnu, regarde le **contexte** (les phrases autour), la **famille du mot** (*libérer → liberté*) ou le **préfixe** (*dé-faire* = contraire de faire).\n\n**Les connecteurs de temps** montrent l'ordre des événements : *d'abord, ensuite, soudain, alors, enfin, le lendemain*."
      },
      {
        title: "Worked examples",
        body: "Relis l'extrait sur Mila.\n\n**Question 1 : Relève deux verbes au passé simple et dis à quoi ils servent. (2 points)**\n*« aperçut » et « entra » sont au passé simple. Ils racontent les actions principales et soudaines de l'histoire.*\n\n**Question 2 : Pourquoi le texte dit-il « le ciel était clair et la mer, calme » ? (2 points)**\n*Ces phrases à l'imparfait décrivent le décor de la situation initiale. Le calme du lieu rend l'élément perturbateur plus surprenant.*\n\n**Question 3 : Que signifie « défit les mailles » ? (1 point)**\n*Le verbe « défaire » est le contraire de « faire » : Mila détache les fils du filet un par un.*\n\n**Question 4 : Quel sentiment éprouve sans doute Mila à la fin ? Justifie. (2 points)**\n*Elle ressent sans doute de la joie et du soulagement, car la tortue est « libérée » et « glissa vers le large » : son effort a réussi.* (C'est une **inférence** : le texte ne le dit pas directement.)"
      },
      {
        title: "Common mistakes",
        body: "1. **Répondre sans phrase complète** : reprends les mots de la question.\n2. **Oublier les guillemets** quand on cite le texte.\n3. **Recopier tout un paragraphe** : cite seulement les mots utiles.\n4. **Confondre narrateur et auteur** : l'auteur écrit le livre ; le narrateur raconte l'histoire.\n5. **Confondre élément perturbateur et péripéties** : le perturbateur est le **premier** problème qui lance l'histoire.\n6. **Donner son avis au lieu de justifier** : appuie-toi toujours sur le texte."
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
      },
      {
        name: "Imparfait et passé simple",
        note: "Imparfait pour le décor et les actions longues ; passé simple pour les actions principales et soudaines."
      },
      {
        name: "Adjuvant et opposant",
        note: "Un adjuvant aide le héros ; un opposant l'empêche d'atteindre son but."
      },
      {
        name: "Inférence",
        note: "Comprendre ce que le texte suggère sans le dire, à partir d'indices."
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
      },
      {
        q: "Dans « Elle aperçut une tortue », le verbe est au…",
        options: [
          "imparfait",
          "présent",
          "passé simple",
          "futur simple"
        ],
        answer: 2,
        why: "Aperçut est la 3e personne du passé simple de apercevoir."
      },
      {
        q: "À quoi sert surtout l'imparfait dans un récit ?",
        options: [
          "À raconter les actions soudaines",
          "À parler de l'avenir",
          "À donner des ordres",
          "À décrire le décor et les habitudes"
        ],
        answer: 3,
        why: "L'imparfait installe le cadre."
      },
      {
        q: "Un personnage qui aide le héros est un…",
        options: [
          "adjuvant",
          "opposant",
          "narrateur",
          "auteur"
        ],
        answer: 0,
        why: "L'adjuvant aide le personnage principal."
      },
      {
        q: "« Soudain » indique en général…",
        options: [
          "la situation finale",
          "l'élément perturbateur",
          "le titre",
          "le décor"
        ],
        answer: 1,
        why: "Soudain introduit souvent le problème qui lance l'histoire."
      },
      {
        q: "Le préfixe dans « défaire » signifie…",
        options: [
          "encore une fois",
          "avant",
          "le contraire",
          "très"
        ],
        answer: 2,
        why: "Dé- exprime le contraire : faire / défaire."
      },
      {
        q: "Quelle réponse est bien justifiée ?",
        options: [
          "Mila est prudente.",
          "Je pense que Mila est gentille.",
          "Mila est prudente, tout le monde le sait.",
          "Mila est prudente, car elle agit « avec précaution »."
        ],
        answer: 3,
        why: "Elle donne une citation entre guillemets comme preuve."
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
      ],
      [
        "Adjuvant ?",
        "Personnage qui aide le héros."
      ],
      [
        "Quatre façons de connaître un personnage ?",
        "Actions, paroles, pensées, description."
      ],
      [
        "Comprendre un mot inconnu ?",
        "Contexte, famille du mot, préfixe."
      ]
    ],
    practice: [
      {
        prompt: "Lis : « Le marché de Port-Louis était plein de monde. Ravi cherchait sa mère entre les étals. Tout à coup, il entendit une voix familière qui l'appelait. » (a) Où se passe la scène ? (b) Relève un verbe à l'imparfait et un au passé simple. (c) Quel mot introduit l'événement important ?",
        outline: "(a) Au marché de Port-Louis (1). (b) Imparfait : était ou cherchait (1) ; passé simple : entendit (1). (c) « Tout à coup » (1). 4 points."
      },
      {
        prompt: "Écris un récit de 150 mots environ qui suit le schéma narratif en cinq étapes, sur le thème « Une rencontre inattendue au bord du lagon ». Utilise l'imparfait pour le décor et le passé simple ou le passé composé pour les actions. Puis indique en marge les cinq étapes.",
        outline: "Cinq étapes présentes et étiquetées (5) ; imparfait pour le décor (2) ; passé simple ou passé composé pour les actions, sans mélange incohérent (2) ; connecteurs de temps (2) ; orthographe et ponctuation (3). 14 points."
      }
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
      },
      {
        title: "Organiser le corps de la lettre",
        body: "Avant d'écrire, fais un **plan** avec les consignes du sujet. Chaque consigne devient **un paragraphe**.\n\n**Exemple de plan** (sujet : raconter une fête, décrire un plat, inviter)\n1. **Introduction** : nouvelles, raison de la lettre.\n2. **Paragraphe 1** : raconter la fête (passé composé, connecteurs de temps).\n3. **Paragraphe 2** : décrire le plat préféré (adjectifs, sens).\n4. **Paragraphe 3** : invitation (futur, questions).\n5. **Conclusion** + formule finale + signature.\n\n**Expressions utiles**\n| Pour… | Expressions |\n|---|---|\n| commencer | *Merci pour ta lettre !* / *Je t'écris pour te raconter…* |\n| raconter | *Le week-end dernier…* / *Devine ce qui s'est passé !* |\n| exprimer un sentiment | *J'étais si fier !* / *J'ai eu très peur.* |\n| inviter | *Ça te dirait de venir… ?* / *Tu pourrais venir…* |\n| terminer | *J'attends ta réponse avec impatience.* / *Écris-moi vite !* |"
      },
      {
        title: "Worked examples",
        body: "**Sujet** : Écris à ta cousine Leena pour lui raconter ton anniversaire et l'inviter pendant les vacances.\n\n**Modèle annoté**\n*Rose-Hill, le 5 août 2026* (**lieu et date, en haut à droite**)\n\n*Chère Leena,* (**formule d'appel accordée au féminin**)\n\n*Comment vas-tu ? Merci pour la jolie carte, elle est accrochée au-dessus de mon bureau !* (**introduction : nouvelles et remerciements**)\n\n*Samedi, j'ai fêté mes treize ans. Maman a préparé un énorme gâteau au chocolat et mes amis sont venus avec des ballons. Nous avons dansé jusqu'au soir !* (**récit au passé composé**)\n\n*Pendant les vacances, est-ce que tu voudrais venir chez nous ? Nous irons à la plage de Flic-en-Flac et je te montrerai mon nouveau vélo.* (**invitation : futur et question**)\n\n*J'attends ta réponse avec impatience.* (**conclusion**)\n\n*Grosses bises,* (**formule finale**)\n*Anaïs* (**signature**)\n\n*P.-S. : N'oublie pas ton maillot de bain !*"
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier une consigne** : coche chaque point du sujet dans ton plan.\n2. **Mauvais accord de « Cher / Chère »** : *Chère* pour une fille, *Cher* pour un garçon.\n3. **Vouvoyer un ami** : dans une lettre amicale, on tutoie.\n4. **Écrire comme un SMS** : ✗ *slt, tkt, pk* → la langue reste correcte.\n5. **Oublier la virgule** après la formule d'appel et la formule finale.\n6. **Un seul bloc de texte** : saute une ligne entre les paragraphes."
      },
      {
        title: "Vocabulaire clé",
        body: "- **Destinataire** : la personne qui reçoit la lettre.\n- **Expéditeur** : la personne qui écrit et envoie la lettre.\n- **Formule d'appel** : le début (*Chère Zoé,*).\n- **Formule finale** : la fin avant la signature (*Je t'embrasse,*).\n- **Registre courant / familier** : la façon de parler à un proche, chaleureuse mais correcte.\n- **Objet** : le titre court d'un courriel.\n\n**Vérification rapide** : ai-je mis le lieu et la date ? Ai-je traité toutes les consignes ? Ai-je tutoyé mon destinataire ? Ai-je relu les accords et les temps ?"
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
      },
      {
        name: "Un paragraphe par consigne",
        note: "Chaque point du sujet devient un paragraphe du développement."
      },
      {
        name: "P.-S.",
        note: "Post-scriptum : une idée ajoutée après la signature."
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
      },
      {
        q: "Quelle expression sert à inviter ?",
        options: [
          "Ça te dirait de venir ?",
          "Je vous prie d'agréer…",
          "Le week-end dernier…",
          "Grosses bises,"
        ],
        answer: 0,
        why: "Elle propose une invitation sur un ton amical."
      },
      {
        q: "Quel temps utilise-t-on pour raconter une sortie passée ?",
        options: [
          "le futur simple",
          "le passé composé",
          "l'impératif",
          "le présent seulement"
        ],
        answer: 1,
        why: "Il raconte des actions terminées."
      },
      {
        q: "Écrire « slt, tkt » dans une lettre amicale, c'est…",
        options: [
          "obligatoire",
          "conseillé pour être poli",
          "à éviter : la langue doit rester correcte",
          "le registre soutenu"
        ],
        answer: 2,
        why: "Le ton est familier mais l'écrit reste correct."
      },
      {
        q: "Où place-t-on le P.-S. ?",
        options: [
          "Avant la formule d'appel",
          "Dans le titre",
          "À côté de la date",
          "Après la signature"
        ],
        answer: 3,
        why: "Le post-scriptum vient tout à la fin."
      },
      {
        q: "Combien de paragraphes pour un sujet avec trois consignes ?",
        options: [
          "Trois, plus l'introduction et la conclusion",
          "Un seul",
          "Dix",
          "Aucun"
        ],
        answer: 0,
        why: "Une consigne = un paragraphe."
      },
      {
        q: "Quelle formule d'appel convient pour deux cousines ?",
        options: [
          "Cher cousines,",
          "Chères cousines,",
          "Chers cousines,",
          "Chère cousines,"
        ],
        answer: 1,
        why: "Féminin pluriel : chères."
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
      ],
      [
        "Plan d'une lettre amicale ?",
        "Lieu/date, appel, introduction, un paragraphe par consigne, conclusion, formule finale, signature."
      ],
      [
        "Expression pour finir une lettre ?",
        "J'attends ta réponse avec impatience. / Écris-moi vite !"
      ],
      [
        "Tutoyer ou vouvoyer un ami ?",
        "Tutoyer."
      ]
    ],
    practice: [
      {
        prompt: "Écris seulement le début (lieu, date, formule d'appel, introduction de deux phrases) et la fin (conclusion, formule finale, signature) d'une lettre à ton ami Jean qui vient de déménager à Rodrigues.",
        outline: "Lieu et date en haut à droite (1) ; « Cher Jean, » avec virgule (1) ; introduction : nouvelles/raison (2) ; conclusion chaleureuse (1) ; formule finale amicale et prénom (1). 6 points."
      },
      {
        prompt: "Ta correspondante française, Camille, va venir à Maurice. Écris-lui une lettre amicale de 150 à 180 mots : présente ta famille, décris un plat mauricien que tu lui feras goûter et propose deux sorties. Termine par un P.-S.",
        outline: "Présentation complète de la lettre (3) ; trois consignes traitées en paragraphes (6) ; temps adaptés : présent, futur, futur proche (2) ; ton amical, tutoiement, questions (2) ; orthographe et accords (3). 16 points."
      }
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
      },
      {
        title: "Négations particulières et mots interrogatifs",
        body: "**Autres négations utiles**\n| Négation | Sens | Exemple |\n|---|---|---|\n| ne … pas encore | pas jusqu'à maintenant | *Il n'est pas encore arrivé.* |\n| ne … aucun(e) | pas un seul | *Je n'ai aucune idée.* |\n| ne … ni … ni | ni l'un ni l'autre | *Elle ne boit ni thé ni café.* |\n| ne … que | seulement (**restriction**, pas une vraie négation) | *Je n'ai que dix roupies.* |\n\n**Attention** : avec *personne* au passé composé, *personne* se place **après le participe** : *Je n'ai vu **personne**.* Mais : *Je n'ai **rien** vu.*\n\n**Sujet négatif** : *Personne ne* vient. *Rien n'*est impossible.\n\n**Mots interrogatifs**\n| Mot | Demande… | Exemple |\n|---|---|---|\n| Qui | une personne | *Qui a gagné ?* |\n| Que / Qu'est-ce que | une chose | *Que veux-tu ?* |\n| Où | un lieu | *Où vas-tu ?* |\n| Quand | un moment | *Quand part le bus ?* |\n| Comment | une manière | *Comment viens-tu ?* |\n| Pourquoi | une raison | *Pourquoi pleures-tu ?* |\n| Combien | une quantité | *Combien coûte ce livre ?* |\n| Quel / Quelle / Quels / Quelles | un choix (accordé) | *Quelle robe préfères-tu ?* |"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : « Je vois quelqu'un. » → négation avec personne.**\n→ *Je **ne** vois **personne**.*\nAu passé composé : *J'ai vu quelqu'un.* → *Je **n'**ai vu **personne**.* (personne après le participe)\n\n**Exemple 2 : « Nous avons encore du pain. » → négation avec plus.**\n→ *Nous **n'**avons **plus** de pain.* (après une négation, *du* devient **de**)\n\n**Exemple 3 : poser la question de trois façons sur « Il prend le bus. »**\n- Intonation : *Il prend le bus ?*\n- Est-ce que : *Est-ce qu'il prend le bus ?*\n- Inversion : *Prend-il le bus ?*\n\n**Exemple 4 : question partielle sur le mot souligné.** *Kavi part **à huit heures**.*\n→ On demande un moment : ***Quand** Kavi part-il ?* ou ***À quelle heure** part Kavi ?*"
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier le « ne »** à l'écrit : ✗ *Je sais pas* → ✓ *Je **ne** sais pas*.\n2. **Double négation fautive** : ✗ *Je ne vois pas personne* → ✓ *Je ne vois personne*.\n3. **Garder « du, de la, des »** après la négation : ✗ *Je n'ai pas des frères* → ✓ *Je n'ai pas **de** frères*.\n4. **Oublier le -t-** : ✗ *Parle-il ?* → ✓ *Parle-**t**-il ?*\n5. **Oublier le trait d'union** dans l'inversion : ✗ *Viens tu ?* → ✓ *Viens-tu ?*\n6. **Mal accorder « quel »** : ✗ *Quel fleurs ?* → ✓ ***Quelles** fleurs ?*"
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
      },
      {
        name: "Ne… que",
        note: "Exprime la restriction (seulement), pas une vraie négation : je n'ai que dix roupies."
      },
      {
        name: "Article après la négation",
        note: "Un, une, du, de la, des deviennent de / d' : je n'ai pas de vélo."
      },
      {
        name: "Quel accordé",
        note: "Quel, quelle, quels, quelles s'accordent avec le nom : quelles fleurs ?"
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
      },
      {
        q: "« Je n'ai que deux frères » signifie…",
        options: [
          "Je n'ai pas de frères.",
          "J'ai plus de deux frères.",
          "J'ai seulement deux frères.",
          "Je n'aime pas mes frères."
        ],
        answer: 2,
        why: "Ne… que exprime la restriction."
      },
      {
        q: "Mets à la forme négative : « J'ai des crayons. »",
        options: [
          "Je n'ai pas des crayons.",
          "Je ai pas de crayons.",
          "Je n'ai des crayons pas.",
          "Je n'ai pas de crayons."
        ],
        answer: 3,
        why: "Après la négation, des devient de."
      },
      {
        q: "Quel mot interrogatif demande une raison ?",
        options: [
          "Pourquoi",
          "Où",
          "Combien",
          "Quand"
        ],
        answer: 0,
        why: "Pourquoi demande la cause."
      },
      {
        q: "Mets au passé composé : « Je ne vois personne. »",
        options: [
          "Je n'ai personne vu.",
          "Je n'ai vu personne.",
          "Je n'ai pas vu personne.",
          "Je ne personne ai vu."
        ],
        answer: 1,
        why: "Personne se place après le participe."
      },
      {
        q: "___ chaussures préfères-tu ?",
        options: [
          "Quel",
          "Quels",
          "Quelles",
          "Quelle"
        ],
        answer: 2,
        why: "Chaussures est féminin pluriel."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Elle ne mange pas ni viande ni poisson.",
          "Elle mange ni viande ni poisson pas.",
          "Elle ne mange ni viande pas poisson.",
          "Elle ne mange ni viande ni poisson."
        ],
        answer: 3,
        why: "Ne… ni… ni sans pas."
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
      ],
      [
        "Ne… que ?",
        "Seulement (restriction)."
      ],
      [
        "« J'ai du riz » à la forme négative ?",
        "Je n'ai pas de riz."
      ],
      [
        "Quel mot interrogatif pour une quantité ?",
        "Combien."
      ]
    ],
    practice: [
      {
        prompt: "Réponds négativement avec la négation contraire du mot en italique ou du sens (toujours → jamais, quelque chose → rien, encore → plus, quelqu'un → personne) : (a) Tu vas toujours à la plage ? (b) Tu entends quelque chose ? (c) Il habite encore à Curepipe ? (d) Vous attendez quelqu'un ?",
        outline: "(a) Non, je ne vais jamais à la plage. (b) Non, je n'entends rien. (c) Non, il n'habite plus à Curepipe. (d) Non, nous n'attendons personne (ou je n'attends personne). 1,5 point chacun : bonne négation (1) et bien placée (0,5). 6 points."
      },
      {
        prompt: "Écris une interview de six questions et six réponses avec un pêcheur de Mahébourg. Utilise au moins quatre mots interrogatifs différents, les trois formes de question (intonation, est-ce que, inversion) et, dans les réponses, au moins quatre négations différentes (pas, jamais, plus, rien, personne, aucun, que).",
        outline: "Six questions correctement ponctuées (2) ; quatre mots interrogatifs différents (2) ; trois formes de question dont une inversion correcte avec trait d'union et -t- si besoin (3) ; quatre négations différentes bien construites (4) ; cohérence et orthographe (3). 14 points."
      }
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
      },
      {
        title: "Les différentes sortes d'adverbes",
        body: "Tous les adverbes ne finissent pas en **-ment**. On les classe selon leur **sens** :\n\n| Sorte | Exemples | Question |\n|---|---|---|\n| **Manière** | bien, mal, vite, ensemble, lentement | Comment ? |\n| **Temps** | hier, demain, aujourd'hui, souvent, toujours, déjà, bientôt | Quand ? |\n| **Lieu** | ici, là, ailleurs, dehors, partout, loin | Où ? |\n| **Quantité / intensité** | très, trop, assez, beaucoup, peu, si | Combien ? À quel point ? |\n| **Affirmation / négation** | oui, si, certainement, non, ne… pas | — |\n\nL'adverbe est **invariable** : il ne prend jamais de -s ni de -e. *Elles courent **vite**.* (pas *vites*)\n\n**Adverbes irréguliers à connaître** : *gentil → gentiment* ; *bref → brièvement* ; *bon → bien* ; *mauvais → mal* ; *précis → précisément* ; *énorme → énormément*."
      },
      {
        title: "Choisir le bon connecteur",
        body: "Les mots de liaison se classent aussi selon leur **rôle** :\n\n| Rôle | Connecteurs |\n|---|---|\n| **Temps** | d'abord, ensuite, puis, alors, soudain, enfin, finalement |\n| **Addition** | et, aussi, de plus, en outre |\n| **Opposition** | mais, cependant, pourtant, au contraire, par contre |\n| **Cause** | car, parce que, puisque, en effet |\n| **Conséquence** | donc, alors, c'est pourquoi, par conséquent, si bien que |\n| **Exemple** | par exemple, ainsi, notamment |\n| **Conclusion** | enfin, pour conclure, en somme |\n\n**Ponctuation** : en début de phrase, le connecteur est souvent suivi d'une **virgule** : *Cependant, le bus était en retard.*"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : former l'adverbe de « heureux ».**\n1. Féminin : *heureuse*.\n2. On ajoute **-ment** : ***heureusement***.\n\n**Exemple 2 : former l'adverbe de « évident ».**\n1. Adjectif en **-ent** → **-emment**.\n2. Réponse : ***évidemment***.\n\n**Exemple 3 : relier deux phrases avec le bon connecteur.**\n*Le cyclone approchait. Les écoles ont fermé.*\n- La deuxième idée est une **conséquence** de la première.\n- Réponse : *Le cyclone approchait, **c'est pourquoi** les écoles ont fermé.* ou *…, **donc** les écoles ont fermé.*\n\n**Exemple 4 : améliorer un texte répétitif.**\n✗ *Et on est allés à la plage, et on a mangé, et on a nagé, et on est rentrés.*\n✓ ***D'abord**, nous sommes allés à la plage. **Ensuite**, nous avons pique-niqué **tranquillement** sous les filaos. **Puis** nous avons nagé. **Enfin**, nous sommes rentrés, **complètement** épuisés.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Accorder l'adverbe** : ✗ *elles parlent fortes* → ✓ *elles parlent **fort***.\n2. **Partir du masculin pour les adjectifs en consonne** : ✗ *lentment* → ✓ *lent**e**ment*.\n3. **Confondre -amment et -emment** : *courant → couramment*, *prudent → prudemment* (même son, orthographe différente).\n4. **Confondre cause et conséquence** : *car* = cause ; *donc* = conséquence.\n5. **Répéter « et puis »** : varie les connecteurs.\n6. **Oublier la virgule** après un connecteur en début de phrase."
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
      },
      {
        name: "Adverbe invariable",
        note: "L'adverbe ne s'accorde jamais : elles courent vite."
      },
      {
        name: "Adverbes irréguliers",
        note: "Gentil → gentiment ; bref → brièvement ; bon → bien ; mauvais → mal."
      },
      {
        name: "Connecteurs d'opposition",
        note: "Mais, cependant, pourtant, au contraire, par contre."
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
      },
      {
        q: "Quel est l'adverbe formé sur « gentil » ?",
        options: [
          "gentiment",
          "gentilment",
          "gentillement",
          "gentilement"
        ],
        answer: 0,
        why: "C'est une forme irrégulière."
      },
      {
        q: "Dans « Il viendra demain », « demain » est un adverbe de…",
        options: [
          "lieu",
          "temps",
          "manière",
          "quantité"
        ],
        answer: 1,
        why: "Il répond à la question Quand ?"
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Elles chantent fortes.",
          "Elles chantent forts.",
          "Elles chantent fort.",
          "Elles chantent forte."
        ],
        answer: 2,
        why: "L'adverbe est invariable."
      },
      {
        q: "Quel connecteur exprime la cause ?",
        options: [
          "donc",
          "ensuite",
          "cependant",
          "parce que"
        ],
        answer: 3,
        why: "Parce que introduit la raison."
      },
      {
        q: "Quel est l'adverbe formé sur « évident » ?",
        options: [
          "évidemment",
          "évidamment",
          "évidentement",
          "évidament"
        ],
        answer: 0,
        why: "-ent devient -emment."
      },
      {
        q: "« Il a beaucoup plu ; ___, la rivière a débordé. »",
        options: [
          "pourtant",
          "par conséquent",
          "par exemple",
          "d'abord"
        ],
        answer: 1,
        why: "La rivière déborde à cause de la pluie : c'est une conséquence."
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
      ],
      [
        "Adverbe de « bref » ?",
        "Brièvement."
      ],
      [
        "Adverbe de lieu : trois exemples ?",
        "Ici, là, partout (ailleurs, dehors, loin)."
      ],
      [
        "Donc : cause ou conséquence ?",
        "Conséquence."
      ]
    ],
    practice: [
      {
        prompt: "Forme l'adverbe en -ment : (a) sérieux (b) rapide (c) patient (d) bruyant (e) vrai (f) gentil.",
        outline: "(a) sérieusement (b) rapidement (c) patiemment (d) bruyamment (e) vraiment (f) gentiment. 1 point chacun, 6 points."
      },
      {
        prompt: "Écris un paragraphe argumentatif de 100 à 120 mots : « Faut-il interdire les sacs en plastique à Maurice ? » Donne deux arguments et un exemple, puis conclus. Utilise au moins un connecteur de cause, un de conséquence, un d'opposition, un d'exemple et un de conclusion, ainsi que deux adverbes en -ment. Souligne-les.",
        outline: "Deux arguments clairs et un exemple (4) ; cinq types de connecteurs bien employés (5) ; deux adverbes en -ment corrects (2) ; conclusion (1) ; orthographe et ponctuation, virgules après les connecteurs (2). 14 points."
      }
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
      },
      {
        title: "Compter les syllabes et les sonorités",
        body: "**Règles du compte des syllabes**\n1. On compte les **syllabes prononcées** : *la / mer / s'é / tire* = 4.\n2. Le **e muet** se prononce et compte **devant une consonne** : *u / ne / bar / que / glis / se* → le e de *une* compte, car *barque* commence par une consonne.\n3. Le e muet **ne compte pas devant une voyelle** (élision) : *u / ne / bar / qu(e) en / bois* → *barque en* se lit « bar-quen ».\n4. Le e muet **ne compte pas en fin de vers**.\n\n**Les sonorités**\n- **Allitération** : répétition d'un **son consonne** : *Le **v**ent **v**ole **v**ers les **v**agues*.\n- **Assonance** : répétition d'un **son voyelle** : *L**a** m**a**rée b**a**l**a**nce les b**a**rques*.\n- **Rime riche** (trois sons communs ou plus), **suffisante** (deux), **pauvre** (un seul).\n\n**Le vers libre** : beaucoup de poètes modernes écrivent sans rimes ni nombre fixe de syllabes. Le rythme vient alors des **répétitions**, des **retours à la ligne** et des **images**."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : compter les syllabes.**\n*Sur / le / la / gon, / le / jour / se / lè / ve* → 8 syllabes (le *e* final de *lève* ne compte pas) → **octosyllabe**.\n\n**Exemple 2 : nommer les rimes.**\n*Le soleil couchant (A) / sur la mer s'endort (B) / un dernier bateau rentre au port (B) / les filaos chantent dans le vent (A)*\n→ A B B A : rimes **embrassées**.\n\n**Exemple 3 : analyser une image (réponse rédigée).**\nVers : *« le vent fredonne un air de rêve »*\n*Dans ce vers, le poète personnifie le vent, qui « fredonne » comme une personne qui chante doucement. Cette image rend le paysage vivant et crée une atmosphère calme et rêveuse, car fredonner est un chant léger, sans paroles.*\n\n**Exemple 4 : trouver une allitération.**\n*« Sous le soleil, les sables sont si doux »* → répétition du son [s] : **allitération** qui imite peut-être le souffle du vent ou le bruit du sable."
      },
      {
        title: "Common mistakes",
        body: "1. **Compter le e muet en fin de vers** : il ne compte jamais à la fin.\n2. **Confondre vers et strophe** : le vers est une **ligne**, la strophe un **groupe** de vers.\n3. **Confondre comparaison et métaphore** : la comparaison a un **outil** (*comme, tel*).\n4. **Seulement nommer la figure** : explique toujours l'**effet** (*cela crée une impression de…*).\n5. **Confondre allitération (consonnes) et assonance (voyelles)**.\n6. **Raconter le poème** au lieu d'analyser les images et les sons."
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
      },
      {
        name: "E muet",
        note: "Compte devant une consonne ; ne compte pas devant une voyelle ni en fin de vers."
      },
      {
        name: "Allitération et assonance",
        note: "Allitération : répétition de consonnes ; assonance : répétition de voyelles."
      },
      {
        name: "Rimes embrassées",
        note: "Schéma ABBA."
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
      },
      {
        q: "Combien de syllabes compte un octosyllabe ?",
        options: [
          "6",
          "10",
          "8",
          "12"
        ],
        answer: 2,
        why: "Octo- signifie huit."
      },
      {
        q: "La répétition du son [v] dans « le vent vole vers les vagues » est…",
        options: [
          "une assonance",
          "une comparaison",
          "une rime embrassée",
          "une allitération"
        ],
        answer: 3,
        why: "C'est la répétition d'un son consonne."
      },
      {
        q: "Le e muet en fin de vers…",
        options: [
          "ne compte pas",
          "compte toujours",
          "compte double",
          "devient une rime"
        ],
        answer: 0,
        why: "On ne prononce pas le e final dans le compte des syllabes."
      },
      {
        q: "« La lune, comme une lanterne » est…",
        options: [
          "une métaphore",
          "une comparaison",
          "une personnification",
          "une allitération"
        ],
        answer: 1,
        why: "Il y a l'outil de comparaison « comme »."
      },
      {
        q: "Des rimes AABB sont appelées…",
        options: [
          "croisées",
          "embrassées",
          "plates (ou suivies)",
          "libres"
        ],
        answer: 2,
        why: "Les rimes se suivent deux par deux."
      },
      {
        q: "Un poème sans rimes ni nombre fixe de syllabes est en…",
        options: [
          "alexandrins",
          "octosyllabes",
          "rimes croisées",
          "vers libres"
        ],
        answer: 3,
        why: "Le vers libre n'a pas de règle fixe."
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
      ],
      [
        "Allitération ?",
        "Répétition d'un son consonne."
      ],
      [
        "Assonance ?",
        "Répétition d'un son voyelle."
      ],
      [
        "Rimes ABBA ?",
        "Embrassées."
      ]
    ],
    practice: [
      {
        prompt: "Compte les syllabes de ces vers et donne le nom de chacun : (a) « La pluie danse sur les toits » (b) « Le soleil se couche sur la mer argentée ».",
        outline: "(a) La/pluie/dan/se/sur/les/toits = 7 syllabes (heptasyllabe ; accepter « 7 syllabes ») (2). (b) Le/so/leil/se/cou/che/sur/la/mer/ar/gen/tée = 12 syllabes (le e de « couche » compte devant une consonne ; le e final de « argentée » ne compte pas) → alexandrin (3). 5 points."
      },
      {
        prompt: "Lis le poème « Sur le lagon, le jour se lève » de la leçon. Écris un paragraphe de 100 mots environ qui explique comment le poète crée une atmosphère paisible. Parle des rimes, de deux images et de l'effet produit, avec des citations.",
        outline: "Rimes croisées identifiées (2) ; deux images citées entre guillemets et nommées, ex. personnification « s'étire en bâillant », « dorment en souriant » (4) ; explication de l'effet : réveil doux, calme (3) ; rédaction en phrases complètes et orthographe (3). 12 points."
      }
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
      },
      {
        title: "Du discours direct au discours indirect",
        body: "Pour passer du **discours direct** au **discours indirect**, on supprime la ponctuation du dialogue et on fait plusieurs changements :\n\n| Discours direct | Discours indirect |\n|---|---|\n| *Il dit : « **Je** suis prêt. »* | *Il dit **qu'il** est prêt.* |\n| *Elle demande : « **Tu** viens ? »* | *Elle demande **si je** viens.* |\n| *Il demande : « **Où** vas-tu ? »* | *Il demande **où je** vais.* |\n| *Elle demande : « **Qu'est-ce que** tu fais ? »* | *Elle demande **ce que** je fais.* |\n| *Maman dit : « **Range** ta chambre ! »* | *Maman me dit **de ranger** ma chambre.* |\n\n**Ce qui change** : les **pronoms** (je → il/elle), les **possessifs** (mon → son), la ponctuation (plus de guillemets ni de point d'interrogation), et on ajoute **que**, **si**, **de** ou un mot interrogatif.\n\n**Au passé** : si le verbe introducteur est au passé, les temps changent aussi : *Il a dit : « Je suis prêt. »* → *Il a dit qu'il **était** prêt.*"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 : présenter correctement un dialogue.**\nTexte brut : *maman demanda tu as fini tes devoirs pas encore répondit Ravi alors dépêche-toi*\n\n→ *Maman demanda :*\n*« Tu as fini tes devoirs ?*\n*– Pas encore, répondit Ravi.*\n*– Alors dépêche-toi ! »*\n\nÉtapes : deux-points après le verbe introducteur ; guillemet ouvrant ; tiret à chaque nouveau personnage ; incise entre virgules avec sujet inversé ; guillemet fermant à la fin.\n\n**Exemple 2 : discours direct → indirect.**\n*Leena dit : « Je veux aller à Chamarel. »* → *Leena dit **qu'elle veut** aller à Chamarel.*\n\n**Exemple 3 : rendre un dialogue vivant.**\nPlat : *« Je ne veux pas, dit Kavi. »*\nVivant : *« Je ne veux pas ! **protesta** Kavi en croisant les bras. »* → verbe de parole précis + geste qui montre le sentiment."
      },
      {
        title: "Common mistakes",
        body: "1. **Mettre des guillemets à chaque réplique** : un seul guillemet ouvrant au début, un fermant à la fin ; des **tirets** entre les deux.\n2. **Oublier l'inversion dans l'incise** : ✗ *« Oui, Zoé dit. »* → ✓ *« Oui, **dit Zoé**. »*\n3. **Toujours utiliser « dit »** : varie (*répondit, demanda, s'écria, murmura, protesta*).\n4. **Garder « je » au discours indirect** : ✗ *Il dit que je suis prêt* (s'il parle de lui) → ✓ *Il dit qu'**il** est prêt.*\n5. **Point d'interrogation au discours indirect** : ✗ *Il demande si tu viens ?* → ✓ *Il demande si tu viens.*\n6. **Oublier la majuscule** au début de chaque réplique."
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
      },
      {
        name: "Discours indirect",
        note: "Paroles rapportées sans guillemets, avec que, si, de ou un mot interrogatif ; les pronoms changent."
      },
      {
        name: "Question totale au discours indirect",
        note: "On utilise si : Elle demande si je viens."
      },
      {
        name: "Ordre au discours indirect",
        note: "On utilise de + infinitif : Maman me dit de ranger ma chambre."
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
      },
      {
        q: "Mets au discours indirect : Il demande : « Tu as faim ? »",
        options: [
          "Il demande si j'ai faim.",
          "Il demande que j'ai faim ?",
          "Il demande : si j'ai faim.",
          "Il demande tu as faim."
        ],
        answer: 0,
        why: "Une question totale devient « si » au discours indirect."
      },
      {
        q: "Mets au discours indirect : Papa dit : « Fermez la porte ! »",
        options: [
          "Papa dit que fermez la porte.",
          "Papa nous dit de fermer la porte.",
          "Papa dit si nous fermons la porte !",
          "Papa dit : de fermer la porte."
        ],
        answer: 1,
        why: "Un ordre devient « de + infinitif »."
      },
      {
        q: "Où place-t-on les guillemets dans un long dialogue ?",
        options: [
          "Autour de chaque réplique",
          "Seulement autour des incises",
          "Au début et à la fin du dialogue seulement",
          "Jamais"
        ],
        answer: 2,
        why: "Les tirets marquent les changements de personnage entre les guillemets."
      },
      {
        q: "Quel verbe de parole montre la colère ?",
        options: [
          "chuchota",
          "murmura",
          "répondit",
          "s'emporta"
        ],
        answer: 3,
        why: "S'emporter, c'est se mettre en colère."
      },
      {
        q: "Mets au discours indirect : Elle demande : « Où habites-tu ? »",
        options: [
          "Elle demande où j'habite.",
          "Elle demande où habites-tu ?",
          "Elle demande si où j'habite.",
          "Elle demande que j'habite où."
        ],
        answer: 0,
        why: "On garde le mot interrogatif, sans inversion ni point d'interrogation."
      },
      {
        q: "Quelle réplique est correctement présentée ?",
        options: [
          "« J'arrive tout de suite, Leena cria. »",
          "– J'arrive tout de suite, cria Leena.",
          "– j'arrive tout de suite cria Leena",
          "J'arrive tout de suite. cria Leena."
        ],
        answer: 1,
        why: "Tiret, majuscule, virgule et incise avec le sujet inversé."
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
      ],
      [
        "« Tu viens ? » au discours indirect ?",
        "Il demande si tu viens / si je viens."
      ],
      [
        "Un ordre au discours indirect ?",
        "De + infinitif : il me dit de venir."
      ],
      [
        "Combien de guillemets dans un dialogue ?",
        "Un ouvrant au début, un fermant à la fin."
      ]
    ],
    practice: [
      {
        prompt: "Mets au discours indirect : (a) Zoé dit : « J'ai perdu mon stylo. » (b) Le maître demande : « Avez-vous compris ? » (c) Maman dit à Kavi : « Mets ton pull. »",
        outline: "(a) Zoé dit qu'elle a perdu son stylo. (b) Le maître demande si nous avons compris (ou s'ils ont compris). (c) Maman dit à Kavi de mettre son pull. 2 points chacun : mot introducteur que/si/de (1), pronoms et possessifs corrects (1). 6 points."
      },
      {
        prompt: "Écris une scène de récit (150 mots environ) au passé : Ravi a perdu le chat de sa voisine et doit le lui avouer. Ta scène doit contenir un dialogue de six répliques au moins, bien présenté, quatre verbes de parole différents, deux gestes, puis une phrase finale qui rapporte une parole au discours indirect.",
        outline: "Présentation du dialogue : deux-points, guillemets, tirets, incises inversées (4) ; quatre verbes de parole variés (2) ; deux gestes qui montrent les sentiments (2) ; une phrase correcte au discours indirect (2) ; récit cohérent au passé (2) ; orthographe (2). 14 points."
      }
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
      },
      {
        title: "Les homophones à ne pas confondre",
        body: "| Homophones | Astuce | Exemple |\n|---|---|---|\n| **a / à** | *a* = verbe avoir (remplace par *avait*) | *Il **a** un vélo. Il va **à** l'école.* |\n| **et / est** | *est* = verbe être (remplace par *était*) | *Le ciel **est** bleu **et** clair.* |\n| **son / sont** | *sont* = être (remplace par *étaient*) | *Ils **sont** dans **son** jardin.* |\n| **on / ont** | *ont* = avoir (remplace par *avaient*) | ***On** dit qu'ils **ont** gagné.* |\n| **ou / où** | *où* = lieu ou temps | *Tu veux du thé **ou** du café ? **Où** vas-tu ?* |\n| **ce / se** | *se* devant un verbe pronominal | *Il **se** lave. **Ce** livre est à moi.* |\n| **ces / ses** | *ses* = les siens | *Il range **ses** affaires. **Ces** fleurs sont belles.* |\n\n**Le participe en -é ou l'infinitif en -er ?** Remplace par *vendu / vendre* : *J'ai mangé* (→ *j'ai vendu*) ; *Je vais manger* (→ *je vais vendre*)."
      },
      {
        title: "Worked examples",
        body: "**Correction du texte de l'exercice écrit, pas à pas**\n1. *sont allé* → **sont allées** (être : accord avec *Leena et sa sœur*, féminin pluriel).\n2. *tres* → **très** (accent grave).\n3. *ont nagées* → **ont nagé** (avoir : pas d'accord avec le sujet).\n4. *des glace* → **des glaces** (pluriel après *des*).\n5. *vont retourné* → **vont retourner** (futur proche : aller + **infinitif**).\n6. *prendrons* → **prendront** (futur avec *elles* : -ont).\n7. *Est-ce que tu veux venir.* → **Est-ce que tu veux venir ?** (point d'interrogation).\n8. *ne a pas* → **n'a pas** (élision devant une voyelle).\n\n**Méthode de relecture en trois passages**\n1. **Les verbes** : le bon temps ? accordés avec le sujet ? participe bien accordé ?\n2. **Les accords dans le groupe nominal** : déterminant, nom, adjectif.\n3. **L'orthographe et la ponctuation** : accents, homophones, majuscules, points."
      },
      {
        title: "Common mistakes",
        body: "1. **Confondre a et à** : si tu peux dire *avait*, écris **a**.\n2. **Confondre et et est** : si tu peux dire *était*, écris **est**.\n3. **Accorder avec avoir** : ✗ *elles ont mangées*.\n4. **Infinitif après un verbe conjugué** : ✗ *je vais mangé* → ✓ *je vais **manger***.\n5. **Oublier les accents** : *très, à, où, là, déjà*.\n6. **Ne pas relire** : garde toujours cinq minutes pour la relecture."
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
      },
      {
        name: "A ou à",
        note: "a = verbe avoir (on peut dire avait) ; à = préposition."
      },
      {
        name: "Et ou est",
        note: "est = verbe être (on peut dire était) ; et = mot de liaison."
      },
      {
        name: "-é ou -er",
        note: "Remplacer par vendu (participe) ou vendre (infinitif)."
      },
      {
        name: "Relecture en trois passages",
        note: "Verbes, accords du groupe nominal, orthographe et ponctuation."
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
      },
      {
        q: "Complète : « Il ___ un chien. »",
        options: [
          "à",
          "as",
          "a",
          "ah"
        ],
        answer: 2,
        why: "On peut dire « il avait un chien » : c'est le verbe avoir."
      },
      {
        q: "Complète : « Le ciel ___ gris. »",
        options: [
          "et",
          "ait",
          "es",
          "est"
        ],
        answer: 3,
        why: "On peut dire « était » : c'est le verbe être."
      },
      {
        q: "Complète : « Je vais ___ (manger) une banane. »",
        options: [
          "manger",
          "mangé",
          "mangée",
          "mangez"
        ],
        answer: 0,
        why: "Après aller, on met l'infinitif (je vais vendre)."
      },
      {
        q: "Complète : « Ils ___ partis tôt. »",
        options: [
          "son",
          "sont",
          "sons",
          "sont-ils"
        ],
        answer: 1,
        why: "On peut dire « étaient » : c'est le verbe être."
      },
      {
        q: "Complète : « ___ habites-tu ? »",
        options: [
          "Ou",
          "Hou",
          "Où",
          "Oû"
        ],
        answer: 2,
        why: "Où (avec accent) indique le lieu."
      },
      {
        q: "Complète : « Kavi range ___ livres. »",
        options: [
          "ces",
          "c'est",
          "s'est",
          "ses"
        ],
        answer: 3,
        why: "Les livres sont à lui : ses."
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
      ],
      [
        "Son ou sont : « Ils ___ là » ?",
        "Sont (on peut dire étaient)."
      ],
      [
        "Ces ou ses : « Il prend ___ clés » (les siennes) ?",
        "Ses."
      ],
      [
        "Trois passages de relecture ?",
        "Verbes ; accords ; orthographe et ponctuation."
      ]
    ],
    practice: [
      {
        prompt: "Complète avec a/à, et/est, on/ont, ou/où : (a) Elle ___ mal ___ la tête. (b) Mon frère ___ grand ___ fort. (c) ___ dit qu'ils ___ gagné. (d) ___ as-tu mis ton sac : ici ___ là ?",
        outline: "(a) a, à (b) est, et (c) On, ont (d) Où, ou. 1 point par mot, 8 points."
      },
      {
        prompt: "Écris un texte de 150 mots environ intitulé « Ma meilleure journée de l'année ». Le premier paragraphe raconte au passé composé (avec au moins trois verbes avec être), le deuxième décrit un lieu (avec des expansions du nom et une comparaison), le troisième parle de l'avenir (futur simple et futur proche). Ajoute une phrase négative, une question et une courte réplique de dialogue bien présentée.",
        outline: "Passé composé correct avec trois accords avec être (3) ; description riche avec expansions et comparaison (3) ; futur simple et futur proche corrects (2) ; négation, question, réplique bien ponctuées (3) ; organisation en trois paragraphes et connecteurs (2) ; orthographe et homophones (3). 16 points."
      }
    ]
  }
];
