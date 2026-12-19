import type { HsLesson } from "../types";

// Grade 8 french: the full year, one lesson per unit of the year plan, in order.

export const g8French: HsLesson[] = [
  {
    "id": "imparfait",
    "grade": 8,
    "title": "L'imparfait et le passé composé dans un récit",
    "summary": "Forming the imperfect, and when to use it alongside the passé composé.",
    "sections": [
      {
        "title": "Former l'imparfait",
        "body": "Prends le radical de **nous** au présent, enlève **-ons**, ajoute : **-ais, -ais, -ait, -ions, -iez, -aient**.\n\n- nous parl-ons → je parl**ais**\n- nous finiss-ons → tu finiss**ais**\n- nous fais-ons → il fais**ait**\n\nSeule exception : **être** → j'étais, tu étais, il était, nous étions, vous étiez, ils étaient.\n\n**Le tableau complet** (verbe *chanter*) :\n\n| Personne | Imparfait |\n|---|---|\n| je | chant**ais** |\n| tu | chant**ais** |\n| il, elle, on | chant**ait** |\n| nous | chant**ions** |\n| vous | chant**iez** |\n| ils, elles | chant**aient** |\n\nLes terminaisons **-ais, -ais, -ait, -aient** se prononcent de la même façon : attention à l'orthographe !"
      },
      {
        "title": "Quel temps choisir ?",
        "body": "- **Imparfait** : description, décor, habitude, action en cours. *Il faisait beau. Les enfants jouaient sur la plage.*\n- **Passé composé** : action ponctuelle, terminée, qui fait avancer l'histoire. *Soudain, un gros nuage est arrivé.*\n\nAstuce : l'imparfait est le **décor**, le passé composé est l'**événement**.\n\n*Je* ***lisais*** *(action en cours) quand le téléphone* ***a sonné*** *(événement).*\n\n**Les mots qui aident à choisir**\n\n| Plutôt l'imparfait | Plutôt le passé composé |\n|---|---|\n| *autrefois, chaque jour, souvent, d'habitude, tous les samedis, pendant que* | *soudain, tout à coup, un jour, ce matin-là, à ce moment-là, une fois* |\n\n*Chaque dimanche, nous* ***allions*** *à Flic en Flac* (habitude). *Un dimanche, nous* ***sommes allés*** *au Morne* (une seule fois)."
      },
      {
        "title": "Les verbes en -cer, -ger et les verbes particuliers",
        "body": "Certains verbes changent un peu leur orthographe pour garder le même son.\n\n- **-cer** : le **c** devient **ç** devant *a* : *commencer* → je commen**ç**ais, ils commen**ç**aient, mais nous commen**c**ions.\n- **-ger** : on garde un **e** devant *a* : *manger* → je mang**e**ais, ils mang**e**aient, mais nous mang**i**ons.\n- **-ier** (étudier, crier) : deux **i** avec *nous* et *vous* : nous étudi**i**ons, vous cri**i**ez.\n\n**Quelques verbes fréquents**\n\n| Infinitif | nous (présent) | je (imparfait) |\n|---|---|---|\n| avoir | nous av-ons | j'**avais** |\n| aller | nous all-ons | j'**allais** |\n| faire | nous fais-ons | je **faisais** |\n| prendre | nous pren-ons | je **prenais** |\n| voir | nous voy-ons | je **voyais** |\n| dire | nous dis-ons | je **disais** |\n| boire | nous buv-ons | je **buvais** |\n\nRappel : seul **être** a un radical irrégulier (**ét-**)."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : conjuguer**\n\n*Mettre « nous finissons » à l'imparfait, avec « ils ».*\n\n1. Radical : *nous finiss-ons* → **finiss-**.\n2. Terminaison de *ils* : **-aient**.\n3. Réponse : ***ils finissaient***.\n\n**Exemple 2 : choisir le temps**\n\n*« Il ___ (pleuvoir) depuis le matin quand le courant ___ (couper). »*\n\n- Il pleut depuis longtemps : c'est le **décor**, une action **en cours** → *il* ***pleuvait***.\n- Le courant est coupé à un moment précis : c'est l'**événement** → *le courant* ***a été coupé***.\n\n**Exemple 3 : corriger un paragraphe**\n\n*Texte d'un élève* : « Quand j'ai été petit, j'ai habité à Curepipe. Chaque matin, il a fait froid. Un jour, j'attrapais un gros rhume. »\n\n*Correction annotée* :\n\n- *j'ai été petit* → **j'étais petit** (état qui dure : imparfait) ;\n- *j'ai habité* → **j'habitais** (situation qui dure) ;\n- *il a fait froid* → **il faisait froid** (habitude, « chaque matin ») ;\n- *j'attrapais* → **j'ai attrapé** (« un jour » : événement unique).\n\n*Version corrigée* : « Quand j'étais petit, j'habitais à Curepipe. Chaque matin, il faisait froid. Un jour, j'ai attrapé un gros rhume. »"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Oublier le -s** : *je parlait* ✗ → *je parl**ais*** ✓ (avec *je* et *tu* : **-ais**).\n2. **Confondre -ait et -aient** : *ils jouait* ✗ → *ils jou**aient*** ✓. Avec *ils/elles*, toujours **-aient**.\n3. **Oublier la cédille ou le e** : *je commencais* ✗ → *je commen**ç**ais* ✓ ; *je mangais* ✗ → *je mang**e**ais* ✓.\n4. **Écrire « êtais »** : l'imparfait d'être prend un **accent aigu** : *j'**é**tais*.\n5. **Tout mettre au passé composé** : un récit sans imparfait n'a pas de décor. Pose-toi la question : *est-ce une description ou un événement ?*\n6. **Tout mettre à l'imparfait** : si l'action arrive **une seule fois** et fait avancer l'histoire (*soudain…*), c'est le passé composé."
      }
    ],
    "facts": [
      {
        "name": "Terminaisons de l'imparfait",
        "note": "-ais, -ais, -ait, -ions, -iez, -aient."
      },
      {
        "name": "Imparfait",
        "note": "Description, habitude, action en cours dans le passé."
      },
      {
        "name": "Passé composé",
        "note": "Action terminée et ponctuelle qui fait avancer le récit."
      },
      {
        "name": "Verbes en -cer et -ger",
        "note": "Je commençais (ç devant a), je mangeais (e devant a) ; mais nous commencions, nous mangions."
      },
      {
        "name": "Imparfait d'être",
        "note": "J'étais, tu étais, il était, nous étions, vous étiez, ils étaient (radical irrégulier ét-)."
      }
    ],
    "quiz": [
      {
        "q": "Quand j'étais petit, je ___ (jouer) au cerf-volant.",
        "options": [
          "ai joué",
          "jouais",
          "joue",
          "jouerai"
        ],
        "answer": 1,
        "why": "Une habitude dans le passé : imparfait."
      },
      {
        "q": "Nous ___ (manger) quand il ___ (arriver).",
        "options": [
          "mangions / est arrivé",
          "avons mangé / arrivait",
          "mangeons / arrive",
          "mangions / arrivait"
        ],
        "answer": 0,
        "why": "Action en cours (imparfait) interrompue par un événement (passé composé)."
      },
      {
        "q": "L'imparfait de « être » avec nous :",
        "options": [
          "nous êtions",
          "nous étions",
          "nous sommions",
          "nous étais"
        ],
        "answer": 1,
        "why": "Nous étions."
      },
      {
        "q": "Pour décrire le temps qu'il faisait, on utilise :",
        "options": [
          "le passé composé",
          "l'imparfait",
          "le futur",
          "l'impératif"
        ],
        "answer": 1,
        "why": "La description se met à l'imparfait."
      },
      {
        "q": "Quelle est la bonne forme de « manger » à l'imparfait avec « je » ?",
        "options": [
          "je mangeais",
          "je mangais",
          "je mangait",
          "je mangeai"
        ],
        "answer": 0,
        "why": "Pour garder le son « je », on ajoute un e devant a : je mangeais."
      },
      {
        "q": "Ils ___ (finir) leurs devoirs tous les soirs.",
        "options": [
          "finissait",
          "finissaient",
          "finiraient",
          "ont finissé"
        ],
        "answer": 1,
        "why": "Avec ils, la terminaison est -aient, sur le radical finiss- : ils finissaient."
      },
      {
        "q": "Quel mot annonce plutôt une habitude (imparfait) ?",
        "options": [
          "soudain",
          "tout à coup",
          "chaque samedi",
          "un jour"
        ],
        "answer": 2,
        "why": "« Chaque samedi » indique une action répétée : on utilise l'imparfait."
      },
      {
        "q": "Dans « Il pleuvait quand le bus est arrivé », que montre le passé composé ?",
        "options": [
          "le décor",
          "une habitude",
          "une description",
          "l'événement qui interrompt"
        ],
        "answer": 3,
        "why": "« Est arrivé » est l'événement ponctuel qui interrompt l'action en cours."
      },
      {
        "q": "Quelle phrase est correcte ?",
        "options": [
          "Nous commencions le match à 9 h chaque dimanche.",
          "Nous commençions le match à 9 h chaque dimanche.",
          "Nous commencons le match à 9 h chaque dimanche.",
          "Nous commenceions le match à 9 h chaque dimanche."
        ],
        "answer": 0,
        "why": "Devant -ions, il n'y a pas de a : pas de cédille, nous commencions."
      },
      {
        "q": "« Autrefois, les familles ___ (cuisiner) au feu de bois. » Quelle forme convient ?",
        "options": [
          "ont cuisiné",
          "cuisinent",
          "cuisinaient",
          "cuisineraient"
        ],
        "answer": 2,
        "why": "« Autrefois » décrit une habitude du passé : imparfait, ils cuisinaient."
      }
    ],
    "written": {
      "prompt": "Écris le début d'une histoire (100 mots) : « C'était un samedi matin à Grand-Baie... ». Décris le décor à l'imparfait, puis raconte un événement inattendu au passé composé.",
      "outline": "Décor à l'imparfait (temps, lieu, personnages, actions en cours); événement au passé composé; choix des temps justifié; conjugaisons correctes."
    },
    "cards": [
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
      ],
      [
        "Imparfait de manger (je) ?",
        "je mangeais (e devant a)"
      ],
      [
        "Imparfait de commencer (ils) ?",
        "ils commençaient (ç devant a)"
      ],
      [
        "Mots qui appellent l'imparfait ?",
        "autrefois, chaque jour, souvent, d'habitude, pendant que"
      ],
      [
        "Mots qui appellent le passé composé ?",
        "soudain, tout à coup, un jour, ce matin-là"
      ]
    ],
    "practice": [
      {
        "prompt": "Conjugue à l'imparfait : a) je (aller) b) nous (manger) c) elles (avoir) d) tu (être) e) vous (prendre) f) il (commencer).",
        "outline": "a) j'allais b) nous mangions c) elles avaient d) tu étais e) vous preniez f) il commençait. 1 point par forme juste (orthographe complète, accents et cédille compris) : /6."
      },
      {
        "prompt": "Réécris ce texte au passé en choisissant entre imparfait et passé composé, puis justifie trois de tes choix : « Il est six heures. Le soleil se lève sur la baie de Mahébourg. Les pêcheurs préparent leurs pirogues. Soudain, un enfant crie : un dauphin saute près du ponton ! Tout le monde court pour le voir. »",
        "outline": "Réponse attendue : Il était six heures. Le soleil se levait… Les pêcheurs préparaient leurs pirogues. Soudain, un enfant a crié : un dauphin a sauté près du ponton ! Tout le monde a couru pour le voir. 5 verbes de décor/ponctuels bien choisis et bien conjugués (1 point chacun, 7 verbes = /7) ; justifications : décor/description → imparfait ; « soudain », événement unique → passé composé (1 point par justification juste, /3). Accepter « s'est mis à crier »."
      }
    ]
  },
  {
    "id": "plus-que-parfait",
    "grade": 8,
    "title": "Le plus-que-parfait",
    "summary": "Former le plus-que-parfait et l'employer pour raconter une action passée qui s'est produite avant une autre action passée.",
    "sections": [
      {
        "title": "La formation",
        "body": "Le **plus-que-parfait** est un temps **composé**. On le forme avec :\n\n**auxiliaire *avoir* ou *être* à l'imparfait + participe passé**\n\n| | finir (avec *avoir*) | partir (avec *être*) |\n|---|---|---|\n| je / j' | **avais** fini | **étais** parti(e) |\n| tu | **avais** fini | **étais** parti(e) |\n| il, elle, on | **avait** fini | **était** parti(e) |\n| nous | **avions** fini | **étions** parti(e)s |\n| vous | **aviez** fini | **étiez** parti(e)(s) |\n| ils, elles | **avaient** fini | **étaient** parti(e)s |\n\n**Le choix de l'auxiliaire** est le même qu'au passé composé :\n\n- *être* avec les verbes de mouvement ou de changement d'état (*aller, venir, arriver, partir, naître, mourir, rester, tomber…*) et les verbes pronominaux (*se lever*) ;\n- *avoir* avec tous les autres.\n\nAvec *être*, le participe passé **s'accorde avec le sujet** : *Elles **étaient arrivées**.*"
      },
      {
        "title": "L'emploi : l'antériorité",
        "body": "Le plus-que-parfait exprime une action **accomplie avant** une autre action passée (au passé composé, au passé simple ou à l'imparfait).\n\n*Quand Leena est arrivée à la gare, le métro **était** déjà **parti**.*\n\n→ D'abord le métro part (plus-que-parfait), ensuite Leena arrive (passé composé).\n\n**Ligne du temps**\n\n| plus avant | passé | présent |\n|---|---|---|\n| *le métro était parti* | *Leena est arrivée* | *maintenant* |\n\n**Autres exemples**\n\n- *Kavi a retrouvé le livre qu'il **avait perdu**.*\n- *Nous étions fatigués parce que nous **avions marché** toute la journée.*\n- *Elle m'a dit qu'elle **avait** déjà **vu** ce film.* (discours rapporté)\n\n**Mots utiles** : *déjà, avant, la veille, auparavant, parce que*.\n\n*Help: the pluperfect (had + past participle) shows an action that happened before another past action.*"
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : conjuguer avec avoir**\n\n*Mettre « voir » au plus-que-parfait avec « tu ».*\n\n1. Auxiliaire : *voir* se conjugue avec **avoir**.\n2. *Avoir* à l'imparfait avec *tu* : **avais**.\n3. Participe passé de *voir* : **vu**.\n4. Réponse : ***tu avais vu***.\n\n**Exemple 2 : conjuguer avec être et accorder**\n\n*Mettre « arriver » au plus-que-parfait avec « Leena et Zoé ».*\n\n1. *Arriver* est un verbe de mouvement → **être**.\n2. *Être* à l'imparfait (elles) : **étaient**.\n3. Participe *arrivé*, accordé au féminin pluriel : **arrivées**.\n4. Réponse : ***Leena et Zoé étaient arrivées***.\n\n**Exemple 3 : retrouver l'ordre des actions**\n\n*« Quand les secours sont arrivés, le cyclone avait déjà arraché le toit. »*\n\n- Action 1 (la plus ancienne) : le cyclone arrache le toit → plus-que-parfait.\n- Action 2 : les secours arrivent → passé composé.\n\n**Exemple 4 : relier deux phrases**\n\n*« Kavi a révisé toute la semaine. Il a réussi son examen. »*\n\n→ *Kavi a réussi son examen parce qu'il **avait révisé** toute la semaine.* Le plus-que-parfait montre que la révision vient **avant** la réussite."
      },
      {
        "title": "Le plus-que-parfait dans le discours rapporté",
        "body": "Quand on rapporte au passé des paroles qui parlaient du passé, le **passé composé devient plus-que-parfait**.\n\n| Discours direct | Discours indirect |\n|---|---|\n| Ravi a dit : « J'**ai perdu** mon cartable. » | Ravi a dit qu'il **avait perdu** son cartable. |\n| Mila a expliqué : « Nous **sommes allées** au marché. » | Mila a expliqué qu'elles **étaient allées** au marché. |\n\nOn change aussi les **pronoms** (*je* → *il*) et les **possessifs** (*mon* → *son*).\n\n**Les verbes pronominaux** se conjuguent toujours avec *être* : *je m'étais levé(e), nous nous étions promenés*."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Mettre l'auxiliaire au présent** : *il a fini avant* (passé composé) ≠ *il **avait** fini* (plus-que-parfait). L'auxiliaire doit être à l'**imparfait**.\n2. **Mauvais auxiliaire** : *il avait parti* ✗ → *il **était** parti* ✓ (verbe de mouvement).\n3. **Oublier l'accord avec être** : *elles étaient sorti* ✗ → *elles étaient sorti**es*** ✓.\n4. **Confondre avec l'imparfait** : *j'avais* (imparfait d'avoir) ≠ *j'avais eu* (plus-que-parfait d'avoir).\n5. **L'employer sans action de référence** : le plus-que-parfait a besoin d'une **autre action passée** après lui ; sinon, utilise le passé composé.\n6. **Participes mal écrits** : *pris, mis, fait, dit, écrit, ouvert, vu, venu* ; vérifie au féminin (*prise, mise, faite*) pour entendre la consonne finale."
      }
    ],
    "facts": [
      {
        "name": "Formation du plus-que-parfait",
        "note": "Auxiliaire avoir ou être à l'imparfait + participe passé : j'avais mangé, il était venu."
      },
      {
        "name": "Emploi",
        "note": "Action passée accomplie avant une autre action passée (antériorité)."
      },
      {
        "name": "Auxiliaire être",
        "note": "Verbes de mouvement ou de changement d'état et verbes pronominaux ; le participe s'accorde avec le sujet."
      },
      {
        "name": "Imparfait d'avoir",
        "note": "avais, avais, avait, avions, aviez, avaient."
      },
      {
        "name": "Discours rapporté au passé",
        "note": "Le passé composé devient plus-que-parfait : « J'ai perdu… » → Il a dit qu'il avait perdu…"
      }
    ],
    "quiz": [
      {
        "q": "Complète au plus-que-parfait : Nous ___ (manger) avant le match.",
        "options": [
          "avons mangé",
          "avions mangé",
          "mangions",
          "aurons mangé"
        ],
        "answer": 1,
        "why": "Plus-que-parfait = imparfait de avoir (avions) + participe passé (mangé)."
      },
      {
        "q": "Complète : Quand je suis arrivé, elles ___ (partir).",
        "options": [
          "étaient parties",
          "avaient parti",
          "sont parties",
          "étaient parti"
        ],
        "answer": 0,
        "why": "Partir se conjugue avec être et le participe s'accorde avec « elles »."
      },
      {
        "q": "Dans « Il a retrouvé la clé qu'il avait perdue », quelle action a eu lieu en premier ?",
        "options": [
          "Il a retrouvé la clé.",
          "Les deux en même temps.",
          "On ne peut pas savoir.",
          "Il avait perdu la clé."
        ],
        "answer": 3,
        "why": "Le plus-que-parfait marque l'action la plus ancienne."
      },
      {
        "q": "Quelle forme est au plus-que-parfait ?",
        "options": [
          "tu finissais",
          "tu as fini",
          "tu avais fini",
          "tu finiras"
        ],
        "answer": 2,
        "why": "Avais (imparfait de avoir) + fini (participe passé)."
      },
      {
        "q": "Quel auxiliaire utilise « tomber » au plus-que-parfait ?",
        "options": [
          "être",
          "avoir",
          "aller",
          "faire"
        ],
        "answer": 0,
        "why": "Tomber est un verbe de changement de position : il se conjugue avec être (j'étais tombé)."
      },
      {
        "q": "Complète : Vous ___ (finir) le travail avant la pause.",
        "options": [
          "avez fini",
          "aviez fini",
          "étiez fini",
          "finissiez"
        ],
        "answer": 1,
        "why": "Avoir à l'imparfait (aviez) + participe fini : vous aviez fini."
      },
      {
        "q": "Discours indirect : Mila a dit : « J'ai vu un dauphin. » → Mila a dit qu'elle…",
        "options": [
          "a vu un dauphin",
          "voit un dauphin",
          "avait vu un dauphin",
          "verrait un dauphin"
        ],
        "answer": 2,
        "why": "Dans le discours rapporté au passé, le passé composé devient plus-que-parfait."
      },
      {
        "q": "Complète : Ma sœur s'___ (lever) très tôt ce jour-là, alors elle était fatiguée.",
        "options": [
          "avait levée",
          "est levée",
          "était levé",
          "était levée"
        ],
        "answer": 3,
        "why": "Verbe pronominal → être ; accord avec le sujet féminin : s'était levée."
      },
      {
        "q": "Quelle phrase utilise correctement le plus-que-parfait ?",
        "options": [
          "Le film avait commencé quand nous sommes entrés.",
          "Le film a commencé quand nous étions entrés.",
          "Le film avait commencé quand nous avions entré.",
          "Le film commençait quand nous avions entrés."
        ],
        "answer": 0,
        "why": "Le film commence d'abord (plus-que-parfait), puis nous entrons (passé composé)."
      },
      {
        "q": "« Nous étions venus » : quel est l'infinitif et le temps ?",
        "options": [
          "être, imparfait",
          "venir, plus-que-parfait",
          "venir, passé composé",
          "être, plus-que-parfait"
        ],
        "answer": 1,
        "why": "Étions (être à l'imparfait) + venus : plus-que-parfait du verbe venir."
      }
    ],
    "written": {
      "prompt": "Raconte en 6 à 8 phrases une journée où tout est allé de travers. Utilise au moins quatre verbes au plus-que-parfait pour expliquer ce qui s'était passé avant (par exemple : « Nous avons raté le bus parce que nous avions oublié de régler le réveil »).",
      "outline": "6 à 8 phrases cohérentes au passé ; au moins quatre plus-que-parfaits corrects (bon auxiliaire à l'imparfait + participe, accord avec être) ; chaque plus-que-parfait exprime bien une action antérieure ; emploi de passé composé ou imparfait pour le récit principal ; orthographe soignée."
    },
    "cards": [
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
      ],
      [
        "Plus-que-parfait de prendre (je) ?",
        "j'avais pris"
      ],
      [
        "Plus-que-parfait de se lever (elle) ?",
        "elle s'était levée"
      ],
      [
        "« J'ai fini » au discours indirect passé ?",
        "Il a dit qu'il avait fini."
      ],
      [
        "Mot souvent placé entre l'auxiliaire et le participe ?",
        "déjà : il était déjà parti"
      ]
    ],
    "practice": [
      {
        "prompt": "Mets les verbes au plus-que-parfait : a) je (manger) b) elles (partir) c) nous (faire) d) tu (venir) e) ils (écrire) f) vous (se promener).",
        "outline": "a) j'avais mangé b) elles étaient parties c) nous avions fait d) tu étais venu(e) e) ils avaient écrit f) vous vous étiez promené(e)(s). 1 point par forme (auxiliaire juste à l'imparfait + participe correct + accord) : /6."
      },
      {
        "prompt": "Transforme au discours indirect, en commençant par « Leena a raconté que… » : « Hier, je suis allée à Port-Louis avec mon frère. Nous avons visité le musée et nous avons mangé des dholl puri. Mon frère a acheté un livre. » Puis explique en deux phrases pourquoi on utilise le plus-que-parfait.",
        "outline": "Leena a raconté que la veille elle était allée à Port-Louis avec son frère, qu'ils avaient visité le musée et qu'ils avaient mangé des dholl puri. Son frère avait acheté un livre. Barème : 4 verbes au plus-que-parfait corrects (4 points, dont l'accord allée), pronoms/possessifs adaptés je→elle, mon→son, nous→ils (2 points), « hier » → « la veille » (1 point bonus), explication : les actions sont antérieures au moment où Leena parle, qui est lui-même au passé (2 points)."
      }
    ]
  },
  {
    "id": "accord-avoir",
    "grade": 8,
    "title": "L'accord du participe passé avec avoir",
    "summary": "Savoir quand le participe passé employé avec avoir s'accorde : seulement avec le COD placé avant le verbe.",
    "sections": [
      {
        "title": "La règle",
        "body": "Avec l'auxiliaire **être**, le participe passé s'accorde avec le **sujet** : *Elles sont venu**es**.*\n\nAvec l'auxiliaire **avoir**, le participe passé **ne s'accorde jamais avec le sujet**.\n\n- *Mila **a mangé** une mangue.* (pas d'accord)\n- *Les filles **ont chanté**.* (pas d'accord)\n\n**Mais** il s'accorde avec le **complément d'objet direct (COD)** quand celui-ci est **placé avant** le verbe.\n\n- *Nous avons acheté **des fleurs**.* → COD après : pas d'accord.\n- *Les fleurs **que** nous avons achet**ées** sont belles.* → COD *que* (= les fleurs) avant : accord au féminin pluriel.\n\n**Trouver le COD** : pose la question **qui ?** ou **quoi ?** après le verbe. *Nous avons acheté quoi ? → des fleurs.*"
      },
      {
        "title": "Les trois cas où le COD est placé avant",
        "body": "Le COD se place avant le verbe dans trois situations principales :\n\n| Cas | Exemple | Accord |\n|---|---|---|\n| **Pronom personnel** *le, la, l', les, me, te, nous, vous* | *Ces lettres, Ravi **les** a écrit**es**.* | féminin pluriel |\n| **Pronom relatif *que*** | *La robe **que** Zoé a choisi**e** est rouge.* | féminin singulier |\n| **Question avec *quel(s), quelle(s)*** | ***Quelles** îles as-tu visité**es** ?* | féminin pluriel |\n\n**Méthode en 3 étapes**\n\n1. L'auxiliaire est-il *avoir* ? \n2. Y a-t-il un COD ? (qui ? quoi ?)\n3. Est-il placé **avant** le verbe ? Si oui, accorde avec lui.\n\n**Attention** : *en* ne provoque pas d'accord. *Des mangues ? Nous **en** avons mang**é**.*\n\n**Astuce** : pour entendre l'accord, utilise un verbe comme *prendre* ou *faire* : *la photo que tu as pri**se*** (on entend le *-se*)."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1** : *Les mangues que Ravi a (cueillir) étaient mûres.*\n\n1. Auxiliaire : **avoir**.\n2. COD : Ravi a cueilli **quoi** ? → *que*, qui remplace **les mangues**.\n3. Le COD est placé **avant** le verbe → accord : féminin pluriel.\n4. Réponse : *les mangues que Ravi a **cueillies***.\n\n**Exemple 2** : *Zoé a (écrire) deux poèmes.*\n\n1. Auxiliaire : **avoir**.\n2. COD : Zoé a écrit quoi ? → *deux poèmes*, placé **après** le verbe.\n3. Pas d'accord : *Zoé a **écrit** deux poèmes.*\n\n**Exemple 3** : *Ta valise, tu l'as (prendre) ?*\n\n1. Auxiliaire : **avoir**. COD : *l'* = **ta valise** (féminin singulier), placé avant.\n2. Accord : *tu l'as **prise*** (on entend le **-se**).\n\n**Exemple 4** : *Elles ont (marcher) longtemps.*\n\nAvoir, mais **pas de COD** (on ne marche pas « quelque chose ») → *elles ont **marché***. Le sujet *elles* ne compte pas."
      },
      {
        "title": "Cas particuliers",
        "body": "- **Pas de COD, pas d'accord** : *Ils ont dormi. Nous avons ri.*\n- **Le COI ne compte pas** : *Je **leur** ai parlé* (parler **à** quelqu'un) → pas d'accord.\n- **Verbes de durée ou de prix** : *les trois heures qu'il a **dormi***, *les 500 roupies que ce livre a **coûté*** → pas d'accord (*que* n'est pas COD).\n- **Participe suivi d'un infinitif** : *la chanson que j'ai **entendu** chanter*. À ton niveau, retiens surtout : avec *fait* + infinitif, **jamais d'accord** : *la robe qu'elle a **fait** faire*.\n- **Le pronom l' qui remplace une idée** : *La pluie était plus forte que je ne l'avais **pensé**.* (pas d'accord)\n\n**Tableau-résumé**\n\n| Situation | Accord ? |\n|---|---|\n| COD après le verbe | non |\n| Pas de COD / COI | non |\n| COD = *le, la, les, l', me, te, nous, vous* avant | oui |\n| COD = *que* (antécédent) avant | oui |\n| *Quel(s), quelle(s)* + nom COD avant | oui |\n| *en* | non |"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Accorder avec le sujet** : *Les filles ont chantées* ✗ → *ont **chanté*** ✓. Avec *avoir*, jamais avec le sujet.\n2. **Accorder avec un COD placé après** : *Il a mangées les mangues* ✗ → *Il a **mangé** les mangues* ✓.\n3. **Oublier l'accord avec « que »** : *la lettre que j'ai écrit* ✗ → *que j'ai écri**te*** ✓. Remonte au nom que *que* remplace.\n4. **Accorder avec un COI** : *Je leur ai parlés* ✗ → *Je leur ai **parlé*** ✓.\n5. **Accorder avec « en »** : *Des photos, j'en ai pris**es*** ✗ → *j'en ai **pris*** ✓.\n6. **Se tromper de genre** : vérifie le genre du nom remplacé (*la clé, les photos, le livre*) avant d'ajouter **-e** ou **-s**."
      }
    ],
    "facts": [
      {
        "name": "Accord avec être",
        "note": "Le participe passé s'accorde avec le sujet : elles sont parties."
      },
      {
        "name": "Accord avec avoir",
        "note": "Pas d'accord avec le sujet ; accord avec le COD seulement s'il est placé avant le verbe."
      },
      {
        "name": "COD placé avant",
        "note": "Pronom personnel (le, la, les…), pronom relatif que, ou question avec quel(le)(s)."
      },
      {
        "name": "Pronom en",
        "note": "Le pronom en ne provoque pas l'accord : des fruits, nous en avons acheté."
      },
      {
        "name": "COI",
        "note": "Le complément d'objet indirect (lui, leur, à quelqu'un) ne provoque jamais d'accord."
      }
    ],
    "quiz": [
      {
        "q": "Complète : Les chansons que nous avons ___ étaient belles.",
        "options": [
          "chanté",
          "chantés",
          "chantée",
          "chantées"
        ],
        "answer": 3,
        "why": "Le COD « que » (les chansons, féminin pluriel) est placé avant."
      },
      {
        "q": "Complète : Ma sœur a ___ deux gâteaux.",
        "options": [
          "préparé",
          "préparée",
          "préparés",
          "préparées"
        ],
        "answer": 0,
        "why": "Le COD « deux gâteaux » est placé après le verbe : pas d'accord."
      },
      {
        "q": "Complète : Cette lettre, Leena l'a ___ hier.",
        "options": [
          "écrit",
          "écrite",
          "écrits",
          "écrites"
        ],
        "answer": 1,
        "why": "« l' » remplace « cette lettre » (féminin singulier) et est placé avant."
      },
      {
        "q": "Quelle phrase est correcte ?",
        "options": [
          "Les filles ont dansées.",
          "Quels livres as-tu lu ?",
          "Quels films as-tu vus ?",
          "Des oranges ? Nous en avons mangées."
        ],
        "answer": 2,
        "why": "« Quels films » est le COD placé avant : accord au masculin pluriel ; « en » ne provoque pas d'accord."
      },
      {
        "q": "Complète : Ils ont ___ toute la nuit.",
        "options": [
          "dansés",
          "dansé",
          "dansée",
          "dansées"
        ],
        "answer": 1,
        "why": "Avoir et pas de COD : pas d'accord, ils ont dansé."
      },
      {
        "q": "Complète : Quelles photos as-tu ___ ?",
        "options": [
          "prises",
          "pris",
          "prise",
          "prit"
        ],
        "answer": 0,
        "why": "Le COD « quelles photos » (féminin pluriel) est placé avant : prises."
      },
      {
        "q": "Complète : Mes cousines ? Je leur ai ___ hier.",
        "options": [
          "téléphonées",
          "téléphonés",
          "téléphonée",
          "téléphoné"
        ],
        "answer": 3,
        "why": "Leur est un COI (téléphoner à quelqu'un) : pas d'accord."
      },
      {
        "q": "Complète : La maison qu'ils ont ___ à Mahébourg est grande.",
        "options": [
          "construit",
          "construits",
          "construite",
          "construites"
        ],
        "answer": 2,
        "why": "Que remplace « la maison » (féminin singulier), COD placé avant : construite."
      },
      {
        "q": "Dans « Les gâteaux qu'elle a faits », pourquoi « faits » prend-il -s ?",
        "options": [
          "Il s'accorde avec elle.",
          "Il s'accorde avec le COD que = les gâteaux, placé avant.",
          "Avec avoir, on met toujours -s.",
          "Parce que faire est irrégulier."
        ],
        "answer": 1,
        "why": "Le COD que, mis pour « les gâteaux » (masculin pluriel), est placé avant le verbe."
      },
      {
        "q": "Laquelle de ces phrases est correcte ?",
        "options": [
          "Des bonbons ? Il en a achetés.",
          "Les fleurs, il les a cueilli.",
          "Ces chansons, nous les avons apprises.",
          "Les élèves ont réussies l'examen."
        ],
        "answer": 2,
        "why": "Les = ces chansons, COD placé avant : apprises ; les autres phrases contiennent une erreur."
      }
    ],
    "written": {
      "prompt": "Écris un court paragraphe (6 à 8 phrases) sur une sortie au marché de Port-Louis. Utilise au moins trois participes passés avec avoir qui s'accordent (COD placé avant) et deux qui ne s'accordent pas. Souligne-les et justifie chaque accord.",
      "outline": "Paragraphe cohérent ; au moins trois accords corrects avec COD avant (le/la/les, que, quel) ; au moins deux participes sans accord avec COD après ou absent ; justifications exactes (nommer le COD et sa place) ; pas d'accord avec le sujet après avoir."
    },
    "cards": [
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
      ],
      [
        "Accord avec un COI (lui, leur) ?",
        "Jamais : je leur ai parlé."
      ],
      [
        "« La photo que tu as ___ (prendre) »",
        "prise"
      ],
      [
        "Méthode en 3 étapes ?",
        "Auxiliaire avoir ? COD ? COD placé avant ? → accord."
      ],
      [
        "« Ils ont dormi » : accord ?",
        "Non : pas de COD."
      ]
    ],
    "practice": [
      {
        "prompt": "Accorde si nécessaire le participe passé : a) Les livres que j'ai (lire) b) Nous avons (visiter) le Caudan. c) Ta robe, tu l'as (mettre) ? d) Elles ont (parler) longtemps. e) Quelle route as-tu (choisir) ? f) Des ananas ? J'en ai (acheter).",
        "outline": "a) lus b) visité c) mise d) parlé e) choisie f) acheté. 1 point par réponse juste : /6. Pour b), d), f), l'élève doit pouvoir dire pourquoi il n'y a pas d'accord (COD après / pas de COD / en)."
      },
      {
        "prompt": "Corrige les cinq erreurs d'accord dans ce texte et justifie chaque correction : « Hier, ma mère et moi avons allées au marché. Les légumes que nous avons acheté étaient frais. Ma mère a choisie des piments. Les ananas, je les ai porté jusqu'à la voiture. Les marchands nous ont souris. »",
        "outline": "1) avons allées → sommes allées (aller se conjugue avec être). 2) acheté → achetés (que = les légumes, COD avant). 3) choisie → choisi (COD des piments après). 4) porté → portés (les = les ananas, COD avant). 5) souris → souri (sourire à quelqu'un : nous est COI, pas d'accord). 1 point par correction + 1 point par justification : /10."
      }
    ]
  },
  {
    "id": "narration-g8",
    "grade": 8,
    "title": "Écrire un récit au passé",
    "summary": "Construire un récit structuré en cinq étapes et choisir les bons temps du passé pour l'action et la description.",
    "sections": [
      {
        "title": "Le schéma narratif",
        "body": "Un récit suit souvent **cinq étapes** :\n\n| Étape | Rôle | Exemple |\n|---|---|---|\n| 1. **Situation initiale** | présenter les personnages, le lieu, le moment | *Ce samedi-là, Jean pêchait tranquillement dans le lagon de Blue Bay.* |\n| 2. **Élément perturbateur** | un événement change tout | *Soudain, sa ligne se tendit violemment.* |\n| 3. **Péripéties** | les actions et les obstacles | *Il tira, glissa, faillit tomber à l'eau…* |\n| 4. **Dénouement** | le problème se résout | *Enfin, un énorme poisson apparut.* |\n| 5. **Situation finale** | le nouvel équilibre | *Le soir, toute la famille partagea le repas.* |\n\n**Connecteurs de temps** : *ce jour-là, soudain, tout à coup, alors, ensuite, pendant ce temps, finalement, enfin*.\n\nChaque étape forme en général **un paragraphe**."
      },
      {
        "title": "Les temps du récit",
        "body": "Dans un récit au passé, on combine les temps :\n\n- **Imparfait** : le décor, les descriptions, les habitudes, les actions en cours. *Il **faisait** chaud ; les vagues **frappaient** les rochers.*\n- **Passé simple** (récit écrit) ou **passé composé** (récit plus personnel) : les actions **ponctuelles** qui font avancer l'histoire. *Soudain, un cri **retentit**.* / *Soudain, nous **avons entendu** un cri.*\n- **Plus-que-parfait** : ce qui s'était passé **avant**. *Il **avait oublié** son téléphone.*\n\n**Rappel du passé simple (3e personne)**\n\n| -er | -ir / -re | être / avoir / faire |\n|---|---|---|\n| il chant**a**, ils chant**èrent** | il fin**it**, ils fin**irent** ; il pr**it** | il **fut**, il **eut**, il **fit** |\n\n**Rendre le récit vivant** : des dialogues (avec tirets et guillemets), des détails des cinq sens, des phrases de longueur variée, des émotions montrées par les gestes.\n\n**Ne mélange pas** passé simple et passé composé dans le même récit."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : un paragraphe modèle annoté**\n\n*Sujet : raconte l'élément perturbateur d'un récit au bord de la mer.*\n\n> *Le soleil **descendait** lentement derrière le Morne et les enfants **ramassaient** des coquillages. **Soudain**, Zoé **poussa** un cri : une énorme vague **venait** de recouvrir le sac de Kavi. Le garçon **se figea**. Il **avait laissé** son téléphone dans la poche avant !*\n\n- *descendait, ramassaient* : **imparfait**, le décor et les actions en cours ;\n- *Soudain* : **connecteur** qui marque la rupture ;\n- *poussa, se figea* : **passé simple**, les actions du premier plan ;\n- *venait de recouvrir* : **passé récent** dans le passé ;\n- *avait laissé* : **plus-que-parfait**, action antérieure ;\n- la phrase exclamative montre l'**émotion** sans la nommer.\n\n**Exemple 2 : bâtir un plan à partir d'un sujet**\n\n*Sujet : « Un jour, un chien perdu est entré dans notre classe. »*\n\n| Étape | Idée |\n|---|---|\n| Situation initiale | lundi matin, cours de maths, il pleut sur Rose-Hill |\n| Élément perturbateur | un chien trempé entre par la porte restée ouverte |\n| Péripéties | les élèves crient ; le chien saute sur le bureau ; le professeur glisse |\n| Dénouement | Mila le calme avec son goûter ; on lit son numéro sur son collier |\n| Situation finale | son propriétaire vient le chercher ; le chien devient la mascotte |\n\n**Exemple 3 : insérer un dialogue**\n\n> *— Qui a laissé la porte ouverte ? demanda le professeur.*\n> *— C'est moi, monsieur, avoua Ravi en baissant la tête.*\n\nChaque changement de personne qui parle : **retour à la ligne et tiret**. Le verbe de parole (*demanda, avoua*) est **inversé** avec le sujet."
      },
      {
        "title": "Enrichir son récit",
        "body": "**Varier les verbes de parole** : *dire* → *murmurer, s'écrier, répondre, demander, avouer, protester, chuchoter, ajouter*.\n\n**Montrer les émotions** au lieu de les nommer :\n\n| Nommer (plat) | Montrer (vivant) |\n|---|---|\n| *Il avait peur.* | *Ses mains tremblaient et son cœur battait à tout rompre.* |\n| *Elle était contente.* | *Elle sautait de joie en riant aux éclats.* |\n\n**Varier les débuts de phrase** : un complément de temps (*Au bout d'une heure,…*), un participe (*Épuisé, il…*), un adverbe (*Lentement,…*).\n\n**Les points de vue** : le récit peut être écrit à la **1re personne** (*je*, le narrateur est un personnage) ou à la **3e personne** (*il, elle*, le narrateur est extérieur). Garde le même point de vue du début à la fin.\n\n**Le titre et la chute** : une fin surprenante ou drôle laisse une bonne impression au lecteur."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Mélanger passé simple et passé composé** : choisis l'un ou l'autre pour le premier plan, et garde-le.\n2. **Raconter sans décor** : commence par une vraie situation initiale (qui ? où ? quand ?) à l'imparfait.\n3. **Un seul bloc de texte** : fais **un paragraphe par étape** ; va à la ligne pour chaque réplique du dialogue.\n4. **Répéter « et puis », « après »** : varie les connecteurs (*ensuite, alors, quelques minutes plus tard, finalement*).\n5. **Passé simple mal formé** : *il prena* ✗ → *il **prit*** ✓ ; *ils chantèrent* (pas *chantairent*) ; *il vint, il fit, il dit*.\n6. **Une fin bâclée** : « …et c'était un rêve » sans préparation déçoit ; prévois ton dénouement avant d'écrire."
      }
    ],
    "facts": [
      {
        "name": "Schéma narratif",
        "note": "Situation initiale, élément perturbateur, péripéties, dénouement, situation finale."
      },
      {
        "name": "Imparfait dans le récit",
        "note": "Décor, description, habitudes, actions en cours (arrière-plan)."
      },
      {
        "name": "Passé simple / passé composé",
        "note": "Actions ponctuelles qui font avancer l'histoire (premier plan) ; ne pas mélanger les deux."
      },
      {
        "name": "Connecteurs de temps",
        "note": "Soudain, alors, ensuite, pendant ce temps, finalement, enfin."
      },
      {
        "name": "Dialogue",
        "note": "Tiret à chaque changement de personnage ; verbe de parole inversé : « Viens ! » cria-t-il."
      },
      {
        "name": "Point de vue",
        "note": "Récit à la 1re personne (narrateur personnage) ou à la 3e personne (narrateur extérieur) ; on ne change pas en cours de route."
      }
    ],
    "quiz": [
      {
        "q": "Quelle étape vient juste après la situation initiale ?",
        "options": [
          "Le dénouement",
          "L'élément perturbateur",
          "La situation finale",
          "Les péripéties"
        ],
        "answer": 1,
        "why": "L'élément perturbateur rompt l'équilibre du début."
      },
      {
        "q": "Quel temps utilise-t-on pour décrire le décor ?",
        "options": [
          "Le passé simple",
          "Le futur",
          "L'imparfait",
          "Le présent de l'impératif"
        ],
        "answer": 2,
        "why": "L'imparfait sert à l'arrière-plan et aux descriptions."
      },
      {
        "q": "Quelle est la forme correcte du passé simple ? « Soudain, la porte ___ (s'ouvrir). »",
        "options": [
          "s'ouvrit",
          "s'ouvrait",
          "s'ouvra",
          "s'est ouvert"
        ],
        "answer": 0,
        "why": "Ouvrir se conjugue comme un verbe en -ir au passé simple : elle s'ouvrit."
      },
      {
        "q": "Quel connecteur annonce un événement brusque ?",
        "options": [
          "Finalement",
          "D'habitude",
          "Pendant ce temps",
          "Tout à coup"
        ],
        "answer": 3,
        "why": "« Tout à coup » introduit une action soudaine."
      },
      {
        "q": "Quelle étape du récit résout le problème ?",
        "options": [
          "le dénouement",
          "l'élément perturbateur",
          "la situation initiale",
          "les péripéties"
        ],
        "answer": 0,
        "why": "Le dénouement est le moment où le problème se résout."
      },
      {
        "q": "Quelle phrase est au passé simple ?",
        "options": [
          "Il prenait son sac.",
          "Il a pris son sac.",
          "Il avait pris son sac.",
          "Il prit son sac."
        ],
        "answer": 3,
        "why": "Prit est le passé simple de prendre à la 3e personne."
      },
      {
        "q": "Quel temps exprime une action antérieure dans un récit au passé ?",
        "options": [
          "l'imparfait",
          "le plus-que-parfait",
          "le présent",
          "le futur"
        ],
        "answer": 1,
        "why": "Le plus-que-parfait indique ce qui s'était passé avant."
      },
      {
        "q": "Quelle phrase montre la peur au lieu de la nommer ?",
        "options": [
          "Il avait très peur.",
          "Il était effrayé.",
          "Ses genoux tremblaient et sa voix se brisa.",
          "La peur était grande."
        ],
        "answer": 2,
        "why": "Les gestes et réactions du corps montrent l'émotion sans la nommer."
      },
      {
        "q": "Dans un dialogue, que fait-on à chaque changement de personnage ?",
        "options": [
          "On ouvre une parenthèse.",
          "On va à la ligne et on met un tiret.",
          "On met un point-virgule.",
          "On change de paragraphe sans tiret."
        ],
        "answer": 1,
        "why": "Chaque nouvelle réplique commence à la ligne par un tiret."
      },
      {
        "q": "Passé simple de « venir » à la 3e personne du pluriel :",
        "options": [
          "ils venirent",
          "ils vinrent",
          "ils venèrent",
          "ils vinent"
        ],
        "answer": 1,
        "why": "Venir fait ils vinrent au passé simple."
      }
    ],
    "written": {
      "prompt": "Écris un récit de 180 à 220 mots qui commence par : « Ce matin-là, le ciel au-dessus de Mahébourg était étrangement calme… ». Respecte les cinq étapes du schéma narratif et emploie l'imparfait et le passé simple (ou le passé composé).",
      "outline": "Les cinq étapes repérables, en paragraphes ; imparfait pour le décor et passé simple (ou passé composé, sans mélange) pour les actions ; au moins un plus-que-parfait bienvenu ; connecteurs de temps ; détails sensoriels et/ou dialogue ponctué correctement ; 180 à 220 mots ; orthographe et accords soignés."
    },
    "cards": [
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
      ],
      [
        "Passé simple de prendre et venir (il) ?",
        "il prit, il vint"
      ],
      [
        "Cinq verbes de parole ?",
        "murmurer, s'écrier, répondre, avouer, chuchoter"
      ],
      [
        "Montrer une émotion, c'est… ?",
        "décrire les gestes, le corps, la voix au lieu de nommer l'émotion"
      ],
      [
        "Ponctuation du dialogue ?",
        "tiret à chaque réplique, verbe de parole inversé"
      ]
    ],
    "practice": [
      {
        "prompt": "Remets ces étapes dans l'ordre du schéma narratif et nomme chacune : a) Le pêcheur ramène enfin la tortue blessée au centre de soins. b) Un matin calme, Jean partait pêcher au large de Trou d'Eau Douce. c) Il voit une tortue prise dans un filet. d) Depuis ce jour, Jean participe aux nettoyages du lagon. e) Il plonge, coupe le filet, mais le courant l'emporte loin du bateau.",
        "outline": "Ordre : b (situation initiale), c (élément perturbateur), e (péripéties), a (dénouement), d (situation finale). 1 point pour chaque étape bien placée et nommée : /5."
      },
      {
        "prompt": "Écris la suite (150 à 200 mots) de ce début : « La nuit était tombée sur Curepipe et la pluie frappait les vitres. Mila lisait dans sa chambre quand… ». Ta suite doit contenir un dialogue d'au moins trois répliques, un plus-que-parfait, et une émotion montrée par des gestes.",
        "outline": "Barème /20 : schéma narratif respecté jusqu'à la situation finale (5) ; temps cohérents, imparfait/passé simple ou passé composé sans mélange (5) ; dialogue correctement ponctué avec tirets et verbes de parole variés (3) ; au moins un plus-que-parfait juste (2) ; émotion montrée par les gestes (2) ; orthographe et accords (3)."
      }
    ]
  },
  {
    "id": "conditionnel",
    "grade": 8,
    "title": "Le conditionnel présent",
    "summary": "Former le conditionnel présent et l'utiliser pour exprimer un souhait, une demande polie, une hypothèse ou un conseil.",
    "sections": [
      {
        "title": "La formation",
        "body": "Le **conditionnel présent** se forme avec :\n\n**radical du futur + terminaisons de l'imparfait** (*-ais, -ais, -ait, -ions, -iez, -aient*)\n\n| | aimer | finir | prendre |\n|---|---|---|---|\n| je | aimer**ais** | finir**ais** | prendr**ais** |\n| tu | aimer**ais** | finir**ais** | prendr**ais** |\n| il, elle, on | aimer**ait** | finir**ait** | prendr**ait** |\n| nous | aimer**ions** | finir**ions** | prendr**ions** |\n| vous | aimer**iez** | finir**iez** | prendr**iez** |\n| ils, elles | aimer**aient** | finir**aient** | prendr**aient** |\n\n**Radicaux irréguliers** (les mêmes qu'au futur) :\n\n| être | avoir | aller | faire | pouvoir | vouloir | venir | voir | devoir |\n|---|---|---|---|---|---|---|---|---|\n| ser- | aur- | ir- | fer- | pourr- | voudr- | viendr- | verr- | devr- |\n\n**Futur ou conditionnel ?** *tu chanter**as*** (futur) / *tu chanter**ais*** (conditionnel) ; *nous chanter**ons*** / *nous chanter**ions***."
      },
      {
        "title": "Les emplois",
        "body": "| Emploi | Exemple |\n|---|---|\n| **Demande polie** | ***Pourriez**-vous m'aider, s'il vous plaît ?* |\n| **Souhait, désir** | *J'**aimerais** visiter Rodrigues.* |\n| **Conseil** | *Tu **devrais** te reposer.* |\n| **Information incertaine** | *Le cyclone **arriverait** demain.* (on n'en est pas sûr) |\n| **Hypothèse** | *Si j'avais le temps, j'**irais** à la plage.* |\n\n**La phrase avec *si***\n\n**Si + imparfait → conditionnel présent**\n\n*Si Ravi **gagnait** le concours, il **achèterait** un vélo.*\n\n**Attention** : jamais de conditionnel après *si* ! ✗ *Si j'aurais…* ✓ *Si j'avais…*\n\nComparez :\n- *S'il pleut, nous **resterons** à la maison.* (si + présent → futur : c'est probable)\n- *S'il pleuvait, nous **resterions** à la maison.* (si + imparfait → conditionnel : c'est une supposition)\n\n*Help: the conditional means 'would': j'aimerais = I would like.*"
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : former le conditionnel d'un verbe régulier**\n\n*« vous (choisir) »*\n\n1. Radical du futur = l'infinitif : **choisir-**.\n2. Terminaison de l'imparfait pour *vous* : **-iez**.\n3. Réponse : ***vous choisiriez***.\n\nPour les verbes en **-re**, on enlève le **e** final : *prendre* → **prendr-** → *je prendrais*.\n\n**Exemple 2 : un verbe irrégulier**\n\n*« ils (venir) »* → radical **viendr-** + **-aient** → ***ils viendraient***.\n\n**Exemple 3 : la phrase avec si**\n\n*« Si nous (avoir) une voiture, nous (aller) au Morne ce week-end. »*\n\n1. Après *si* : **imparfait** → *si nous **avions***.\n2. Dans la principale : **conditionnel** → *nous **irions***.\n3. Réponse : ***Si nous avions une voiture, nous irions au Morne ce week-end.***\n\n**Exemple 4 : rendre une demande polie**\n\n*« Je veux un renseignement. Vous pouvez m'aider ? »*\n\n→ ***Je voudrais*** *un renseignement.* ***Pourriez****-vous m'aider ?*\n\n**Exemple 5 : futur ou conditionnel ?**\n\n*« Demain, je (partir) à 7 h, c'est sûr. »* → certitude → futur : ***je partirai***.\n*« Je (partir) bien en vacances, mais je n'ai pas d'argent. »* → souhait → conditionnel : ***je partirais***."
      },
      {
        "title": "Le conditionnel dans le discours rapporté",
        "body": "Le conditionnel sert aussi de **« futur dans le passé »**. Quand on rapporte au passé une phrase au futur, le futur devient conditionnel.\n\n| Discours direct | Discours indirect |\n|---|---|\n| Kavi a dit : « Je **viendrai** demain. » | Kavi a dit qu'il **viendrait** le lendemain. |\n| Le prof a annoncé : « Vous **aurez** un test. » | Le prof a annoncé que nous **aurions** un test. |\n\n**Vocabulaire du souhait et du conseil**\n\n- *J'aimerais, je voudrais, je souhaiterais, ce serait bien de…*\n- *Tu devrais, il faudrait, vous pourriez, à ta place, je…*\n\n*À ta place, je **réviserais** un peu chaque soir.*"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Conditionnel après si** : *Si j'aurais su* ✗ → *Si j'**avais** su* ✓. Après *si*, jamais de conditionnel ni de futur.\n2. **Confondre -rai et -rais** : *je voudrai* (futur) ≠ *je voudr**ais*** (conditionnel, politesse). À l'oral, ils se ressemblent ; à l'écrit, regarde le sens.\n3. **Oublier le r** : *je mangeais* (imparfait) ≠ *je manger**ais*** (conditionnel). Le conditionnel a **toujours un r** avant la terminaison.\n4. **Mauvais radical** : *je pouverais* ✗ → *je **pourr**ais* ✓ ; *j'allerais* ✗ → *j'**ir**ais* ✓ ; *je serais* (être) avec un seul **r**.\n5. **Oublier le e muet des verbes en -er** : *je jourais* ✗ → *je jou**e**rais* ✓.\n6. **Terminaison de ils** : *ils aimeraient* (-aient), pas *ils aimerait*."
      }
    ],
    "facts": [
      {
        "name": "Formation du conditionnel",
        "note": "Radical du futur + terminaisons de l'imparfait : -ais, -ais, -ait, -ions, -iez, -aient."
      },
      {
        "name": "Si + imparfait",
        "note": "Si + imparfait, conditionnel présent : Si j'étais riche, je voyagerais."
      },
      {
        "name": "Pas de conditionnel après si",
        "note": "On ne dit jamais « si j'aurais »."
      },
      {
        "name": "Emplois",
        "note": "Politesse, souhait, conseil, information incertaine, hypothèse."
      },
      {
        "name": "Futur dans le passé",
        "note": "Au discours indirect passé, le futur devient conditionnel : « Je viendrai » → Il a dit qu'il viendrait."
      },
      {
        "name": "Radicaux irréguliers",
        "note": "Être → ser-, avoir → aur-, aller → ir-, faire → fer-, pouvoir → pourr-, vouloir → voudr-, venir → viendr-, voir → verr-, devoir → devr-."
      }
    ],
    "quiz": [
      {
        "q": "Conjugue au conditionnel : nous (vouloir)",
        "options": [
          "nous voulions",
          "nous voudrons",
          "nous voudrions",
          "nous voulrions"
        ],
        "answer": 2,
        "why": "Radical du futur voudr- + terminaison -ions."
      },
      {
        "q": "Complète : Si j'avais un bateau, je ___ (pêcher) tous les jours.",
        "options": [
          "pêcherai",
          "pêcherais",
          "pêchais",
          "pêcherait"
        ],
        "answer": 1,
        "why": "Si + imparfait entraîne le conditionnel : je pêcherais."
      },
      {
        "q": "Quelle phrase est une demande polie ?",
        "options": [
          "Pourrais-tu fermer la fenêtre ?",
          "Ferme la fenêtre !",
          "Tu fermes la fenêtre.",
          "Tu fermeras la fenêtre."
        ],
        "answer": 0,
        "why": "Le conditionnel « pourrais » adoucit la demande."
      },
      {
        "q": "Quelle phrase est correcte ?",
        "options": [
          "Si elle serait là, elle rirait.",
          "Si elle était là, elle rira.",
          "Si elle sera là, elle rirait.",
          "Si elle était là, elle rirait."
        ],
        "answer": 3,
        "why": "Si + imparfait (était), puis conditionnel (rirait)."
      },
      {
        "q": "Conditionnel de « aller » avec « je » :",
        "options": [
          "j'irais",
          "j'allerais",
          "j'irai",
          "j'allais"
        ],
        "answer": 0,
        "why": "Le radical irrégulier d'aller est ir- ; avec la terminaison -ais : j'irais."
      },
      {
        "q": "Complète : S'il faisait beau, nous ___ (pique-niquer) à Pamplemousses.",
        "options": [
          "pique-niquerons",
          "avons pique-niqué",
          "pique-niquions",
          "pique-niquerions"
        ],
        "answer": 3,
        "why": "Si + imparfait entraîne le conditionnel présent : nous pique-niquerions."
      },
      {
        "q": "Quelle phrase donne un conseil ?",
        "options": [
          "Je viendrai demain.",
          "Si j'étais riche…",
          "Tu devrais boire plus d'eau.",
          "Il pleuvait hier."
        ],
        "answer": 2,
        "why": "Le conditionnel de devoir (tu devrais) sert à donner un conseil."
      },
      {
        "q": "Discours indirect : Mila a dit : « Je t'appellerai. » → Mila a dit qu'elle m'…",
        "options": [
          "appellera",
          "appelait",
          "a appelé",
          "appellerait"
        ],
        "answer": 3,
        "why": "Le futur devient conditionnel (futur dans le passé) : elle m'appellerait."
      },
      {
        "q": "Laquelle de ces formes est au conditionnel ?",
        "options": [
          "nous serions",
          "nous serons",
          "nous étions",
          "nous sommes"
        ],
        "answer": 0,
        "why": "Ser- + -ions : nous serions est le conditionnel d'être."
      },
      {
        "q": "« Le cyclone toucherait l'île cette nuit. » Quel emploi du conditionnel ?",
        "options": [
          "une demande polie",
          "une information incertaine",
          "un ordre",
          "une habitude"
        ],
        "answer": 1,
        "why": "Le conditionnel présente ici une information non confirmée."
      }
    ],
    "written": {
      "prompt": "« Si tu étais ministre de l'Environnement à Maurice pendant une semaine, que ferais-tu ? » Réponds en 8 à 10 phrases en utilisant au moins six verbes au conditionnel présent et deux phrases avec « si + imparfait ».",
      "outline": "Réponse cohérente et en lien avec l'environnement à Maurice (plages, plastique, lagons, transport) ; au moins six conditionnels correctement formés, dont des radicaux irréguliers ; deux phrases correctes si + imparfait → conditionnel ; aucun conditionnel après si ; 8 à 10 phrases ; orthographe soignée."
    },
    "cards": [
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
      ],
      [
        "Conditionnel de pouvoir (vous) ?",
        "vous pourriez"
      ],
      [
        "Futur dans le passé ?",
        "« Je viendrai » → il a dit qu'il viendrait."
      ]
    ],
    "practice": [
      {
        "prompt": "Conjugue au conditionnel présent : a) je (être) b) tu (faire) c) elle (voir) d) nous (finir) e) vous (vouloir) f) ils (prendre).",
        "outline": "a) je serais b) tu ferais c) elle verrait d) nous finirions e) vous voudriez f) ils prendraient. 1 point par forme juste (radical + terminaison) : /6."
      },
      {
        "prompt": "Ton correspondant français veut visiter Maurice. Écris-lui un message de 120 à 150 mots pour lui proposer un programme de trois jours : « Si tu venais en juillet, nous… ». Utilise au moins six verbes au conditionnel (dont deux irréguliers), deux phrases avec si + imparfait et un conseil.",
        "outline": "Barème /15 : six conditionnels corrects dont deux irréguliers (6) ; deux phrases si + imparfait → conditionnel sans erreur (4) ; un conseil au conditionnel, ex. tu devrais apporter… (1) ; programme clair en trois jours avec lieux mauriciens (2) ; orthographe et ton amical (2). Pénaliser toute forme « si + conditionnel »."
      }
    ]
  },
  {
    "id": "lettre-formelle-g8",
    "grade": 8,
    "title": "La lettre de demande",
    "summary": "Rédiger une lettre formelle pour demander un renseignement ou une autorisation, avec la bonne présentation et les formules de politesse.",
    "sections": [
      {
        "title": "La présentation",
        "body": "Une **lettre formelle** s'adresse à une personne qu'on ne connaît pas ou à une institution.\n\n**Mise en page**\n\n1. **Expéditeur** (en haut à gauche) : nom, prénom, adresse\n2. **Destinataire** (à droite, plus bas) : *Monsieur le Directeur, Collège…*\n3. **Lieu et date** : *Rose-Hill, le 5 mai 2026*\n4. **Objet** : *Objet : demande d'autorisation pour une sortie scolaire*\n5. **Formule d'appel** : *Madame,* / *Monsieur,* / *Madame la Directrice,*\n6. **Corps de la lettre** : trois paragraphes\n7. **Formule de politesse** finale\n8. **Signature**\n\n**Attention** : on n'écrit jamais *Cher Monsieur* à un inconnu dans une lettre officielle ; on écrit simplement *Monsieur,*."
      },
      {
        "title": "Le contenu et les formules",
        "body": "**Plan en trois paragraphes**\n\n1. **Qui je suis et pourquoi j'écris** : *Élève de 8e année au collège…, je me permets de vous écrire afin de…*\n2. **Les détails de la demande** : quoi, quand, où, combien, pourquoi c'est utile. *Notre classe souhaiterait visiter le Jardin de Pamplemousses le vendredi 12 juin. Le transport coûterait 150 roupies par élève.*\n3. **Remerciements et attente d'une réponse** : *Je vous remercie par avance de l'attention que vous porterez à ma demande.*\n\n**Formules de politesse finales**\n\n- *Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées.*\n- *Veuillez agréer, Monsieur, mes sincères salutations.*\n\n**Le ton** : on **vouvoie** toujours, on utilise le **conditionnel de politesse** (*je souhaiterais, pourriez-vous*), on évite les abréviations et le langage familier.\n\n| Familier | Soutenu |\n|---|---|\n| *Je veux savoir…* | *Je souhaiterais savoir…* |\n| *Répondez vite.* | *Dans l'attente de votre réponse…* |"
      },
      {
        "title": "Worked examples",
        "body": "**Lettre modèle annotée**\n\n*Sujet : demander au maire l'autorisation d'organiser un nettoyage de plage.*\n\n> Priya Ramsamy\n> 12, rue des Flamboyants\n> Mahébourg\n>\n> Monsieur le Maire\n> Mairie de…\n>\n> Mahébourg, le 3 mars 2026\n>\n> **Objet** : demande d'autorisation pour un nettoyage de plage\n>\n> Monsieur le Maire,\n>\n> Élève de 8e année et membre du club Environnement de mon collège, je me permets de vous écrire afin de solliciter votre autorisation pour organiser un nettoyage de la plage publique.\n>\n> Nous souhaiterions intervenir le samedi 21 mars, de 8 h à 11 h. Une trentaine d'élèves, accompagnés de trois enseignants, ramasseraient les déchets plastiques. Pourriez-vous, s'il vous plaît, nous fournir des sacs et organiser leur ramassage ?\n>\n> Je vous remercie par avance de l'attention que vous porterez à ma demande et reste à votre disposition pour tout renseignement.\n>\n> Je vous prie d'agréer, Monsieur le Maire, l'expression de mes salutations distinguées.\n>\n> Priya Ramsamy\n\n**Ce qui rend cette lettre réussie**\n\n- l'**objet** résume la demande en une ligne ;\n- la **formule d'appel** reprend le titre (*Monsieur le Maire,*) et revient dans la formule finale ;\n- paragraphe 1 : **qui** écrit et **pourquoi** ; paragraphe 2 : **détails précis** (date, horaire, nombre) ; paragraphe 3 : **remerciements** ;\n- le **conditionnel de politesse** (*nous souhaiterions, ramasseraient, pourriez-vous*).\n\n**Exemple 2 : transformer des phrases familières**\n\n| Familier | Formel |\n|---|---|\n| *Salut, c'est pour savoir les prix.* | *Je souhaiterais connaître vos tarifs.* |\n| *Envoyez-moi ça.* | *Pourriez-vous me faire parvenir ces documents ?* |\n| *Merci d'avance, bye !* | *Je vous remercie par avance.* |"
      },
      {
        "title": "Les différents types de lettres formelles",
        "body": "| Type | But | Formule utile |\n|---|---|---|\n| **Demande de renseignements** | obtenir des informations | *Je souhaiterais savoir si…* |\n| **Demande d'autorisation** | obtenir la permission | *Je sollicite votre autorisation pour…* |\n| **Lettre de réclamation** | se plaindre poliment d'un problème | *J'ai le regret de vous signaler que…* |\n| **Lettre de remerciement** | remercier officiellement | *Je tiens à vous remercier pour…* |\n| **Lettre de candidature** | proposer sa participation | *Je souhaiterais poser ma candidature à…* |\n\n**Connecteurs utiles** : *en effet, de plus, par ailleurs, c'est pourquoi, en outre, enfin*.\n\n**Pour poser une question indirecte** (plus polie qu'une question directe) :\n*Combien coûte la visite ?* → *Je souhaiterais savoir **combien coûte** la visite.*\n*Est-ce que le parc est ouvert ?* → *Pourriez-vous m'indiquer **si** le parc est ouvert ?*"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Commencer par « Cher Monsieur » ou « Bonjour »** : dans une lettre officielle, écris simplement *Monsieur,* ou *Madame,*.\n2. **Tutoyer ou mélanger tu et vous** : on **vouvoie** du début à la fin.\n3. **Oublier l'objet ou la date** : le correcteur vérifie toute la mise en page.\n4. **Formule finale incomplète** : *Salutations.* ✗ → *Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées.* ✓ La formule d'appel est **reprise** à l'intérieur.\n5. **Une demande vague** : précise **quoi, quand, combien, pour qui**.\n6. **Langage familier et abréviations** : pas de *svp, mdr, ok, ça* ; écris *s'il vous plaît, cela*."
      }
    ],
    "facts": [
      {
        "name": "Objet",
        "note": "Ligne qui résume la raison de la lettre : Objet : demande de…"
      },
      {
        "name": "Formule d'appel",
        "note": "Madame, / Monsieur, / Madame la Directrice, : jamais « Cher » à un inconnu."
      },
      {
        "name": "Formule de politesse finale",
        "note": "Je vous prie d'agréer, Madame, l'expression de mes salutations distinguées."
      },
      {
        "name": "Conditionnel de politesse",
        "note": "Je souhaiterais, je voudrais, pourriez-vous : rend la demande polie."
      },
      {
        "name": "Question indirecte",
        "note": "Je souhaiterais savoir si… / Pourriez-vous m'indiquer combien… : plus polie qu'une question directe."
      }
    ],
    "quiz": [
      {
        "q": "Quelle formule d'appel convient à une lettre au directeur d'un hôtel ?",
        "options": [
          "Salut,",
          "Cher ami,",
          "Monsieur le Directeur,",
          "Coucou,"
        ],
        "answer": 2,
        "why": "On utilise le titre, sans « cher », dans une lettre officielle."
      },
      {
        "q": "Où se trouve la ligne « Objet » ?",
        "options": [
          "Avant la formule d'appel",
          "Après la signature",
          "Dans la formule finale",
          "Dans l'adresse"
        ],
        "answer": 0,
        "why": "L'objet se place avant « Madame, » ou « Monsieur, »."
      },
      {
        "q": "Quelle phrase est la plus polie ?",
        "options": [
          "Je veux une réponse.",
          "Envoyez-moi les infos.",
          "Tu peux m'aider ?",
          "Pourriez-vous m'indiquer les horaires ?"
        ],
        "answer": 3,
        "why": "Vouvoiement et conditionnel de politesse."
      },
      {
        "q": "Que contient le dernier paragraphe d'une lettre de demande ?",
        "options": [
          "La description de la famille",
          "Les remerciements et l'attente d'une réponse",
          "L'adresse de l'expéditeur",
          "La date"
        ],
        "answer": 1,
        "why": "On remercie et on annonce qu'on attend une réponse avant la formule finale."
      },
      {
        "q": "Quelle formule finale est correcte ?",
        "options": [
          "Je vous prie d'agréer, Monsieur, l'expression de mes salutations distinguées.",
          "Bisous, à bientôt.",
          "Salut et merci.",
          "Cordialement ton ami."
        ],
        "answer": 0,
        "why": "C'est une formule de politesse soutenue qui reprend la formule d'appel."
      },
      {
        "q": "Quelle phrase est une question indirecte polie ?",
        "options": [
          "C'est combien ?",
          "Dites-moi le prix.",
          "Combien ça coûte ?",
          "Je souhaiterais savoir combien coûte l'entrée."
        ],
        "answer": 3,
        "why": "La question indirecte introduite par « je souhaiterais savoir » est la plus polie."
      },
      {
        "q": "Dans quel paragraphe donne-t-on la date et l'heure de la sortie souhaitée ?",
        "options": [
          "Dans l'objet",
          "Dans la formule finale",
          "Dans le deuxième paragraphe (les détails)",
          "Dans la signature"
        ],
        "answer": 2,
        "why": "Le deuxième paragraphe donne les détails précis de la demande."
      },
      {
        "q": "Une lettre pour se plaindre d'un produit abîmé est une lettre de…",
        "options": [
          "remerciement",
          "candidature",
          "renseignements",
          "réclamation"
        ],
        "answer": 3,
        "why": "On se plaint poliment d'un problème dans une lettre de réclamation."
      },
      {
        "q": "Quel connecteur ajoute une idée ?",
        "options": [
          "de plus",
          "pourtant",
          "mais",
          "donc"
        ],
        "answer": 0,
        "why": "De plus ajoute un argument ; pourtant et mais opposent, donc conclut."
      },
      {
        "q": "Quelle phrase respecte le registre d'une lettre formelle ?",
        "options": [
          "Envoyez-moi ça vite.",
          "Pourriez-vous me faire parvenir le programme ?",
          "Tu peux m'envoyer le programme ?",
          "Le programme, svp."
        ],
        "answer": 1,
        "why": "Elle vouvoie et utilise le conditionnel de politesse, sans abréviation."
      }
    ],
    "written": {
      "prompt": "Écris une lettre (150 à 180 mots) au responsable du Parc national des Gorges de la Rivière Noire pour demander des renseignements sur une visite guidée pour ta classe (dates possibles, prix, durée, consignes de sécurité).",
      "outline": "Présentation complète : expéditeur, destinataire, lieu et date, objet, formule d'appel, signature ; trois paragraphes (présentation et but, détails des questions, remerciements) ; vouvoiement et conditionnel de politesse ; formule de politesse finale correcte ; pas de langage familier ; 150 à 180 mots."
    },
    "cards": [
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
      ],
      [
        "« Combien ça coûte ? » en question indirecte ?",
        "Je souhaiterais savoir combien cela coûte."
      ],
      [
        "Ordre de la mise en page ?",
        "expéditeur, destinataire, lieu et date, objet, appel, corps, formule finale, signature"
      ],
      [
        "Lettre de réclamation : formule d'ouverture ?",
        "J'ai le regret de vous signaler que…"
      ]
    ],
    "practice": [
      {
        "prompt": "Réécris ces phrases dans un registre formel : a) Salut Monsieur ! b) Je veux savoir l'heure d'ouverture. c) Vous pouvez m'envoyer les prix ? d) Merci, bye !",
        "outline": "a) Monsieur, b) Je souhaiterais connaître l'heure d'ouverture. c) Pourriez-vous me faire parvenir vos tarifs ? d) Je vous remercie par avance de votre attention. (Accepter des équivalents corrects.) 1 point pour chaque phrase vouvoyée, sans familier, au conditionnel quand c'est possible : /4."
      },
      {
        "prompt": "Tu as acheté un dictionnaire en ligne pour 800 roupies, mais tu as reçu un livre abîmé. Écris une lettre de réclamation (150 à 180 mots) au service clients pour expliquer le problème et demander un échange ou un remboursement.",
        "outline": "Barème /20 : mise en page complète — expéditeur, destinataire, lieu et date, objet, appel, signature (5) ; paragraphe 1 qui présente l'achat (date, prix, article) (3) ; paragraphe 2 qui décrit le problème précisément et formule la demande (4) ; paragraphe 3 et formule finale correcte reprenant l'appel (3) ; registre soutenu, vouvoiement, conditionnel de politesse (3) ; orthographe (2)."
      }
    ]
  },
  {
    "id": "comprehension-g8",
    "grade": 8,
    "title": "Comprendre un article",
    "summary": "Lire un article de presse avec méthode : repérer ses éléments, distinguer faits et opinions, et répondre aux questions avec ses propres mots.",
    "sections": [
      {
        "title": "Les éléments d'un article",
        "body": "Un **article de presse** informe le lecteur sur un fait d'actualité.\n\n| Élément | Rôle |\n|---|---|\n| **Titre** | attirer l'attention, résumer en quelques mots |\n| **Chapeau** | court paragraphe en gras sous le titre qui résume l'essentiel |\n| **Intertitres** | découper l'article en parties |\n| **Corps** | développer les informations |\n| **Source / signature** | dire qui a écrit l'article et quand |\n\n**La règle des 5 W (QQOQCP)** : un bon début d'article répond à :\n\n**Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ?**\n\n*Samedi dernier (quand), 200 bénévoles (qui) ont nettoyé (quoi) la plage de Flic en Flac (où) en ramassant les déchets à la main (comment) pour protéger les tortues marines (pourquoi).*"
      },
      {
        "title": "Faits, opinions et réponses",
        "body": "**Fait ou opinion ?**\n\n- Un **fait** peut être vérifié : *La course a réuni 3 000 participants.*\n- Une **opinion** est un avis personnel : *C'était la plus belle course de l'année.*\n\nIndices d'opinion : *je pense, selon moi, il semble, malheureusement, magnifique, scandaleux*.\n\n**Répondre aux questions de compréhension**\n\n1. Lis d'abord **les questions**, puis le texte.\n2. **Souligne** les passages utiles.\n3. Réponds par une **phrase complète** qui reprend la question.\n4. **Justifie** avec une courte citation entre guillemets quand on le demande.\n5. « **Avec tes propres mots** » : n'en recopie pas des phrases entières ; reformule.\n\n**Exemple** : *Pourquoi les bénévoles ont-ils nettoyé la plage ?* → *Ils ont nettoyé la plage pour protéger les tortues marines, comme l'indique l'article : « pour protéger les tortues ».*\n\n**Calculs dans un article** : *Sur 200 bénévoles, 50 étaient des élèves* → 50 ÷ 200 = **25 %**."
      },
      {
        "title": "Worked examples",
        "body": "**Texte d'étude** *(article imaginé pour l'exercice)*\n\n> **Le dodo revient… au musée !**\n>\n> *Une nouvelle salle consacrée à la faune disparue de Maurice a ouvert ses portes samedi à Port-Louis. Les visiteurs ont été nombreux.*\n>\n> Samedi matin, près de 1 200 personnes ont visité la nouvelle salle. On peut y voir des ossements d'oiseaux disparus et une reconstitution du dodo grandeur nature. « C'est une salle magnifique, qui donne envie de protéger la nature », confie une enseignante venue avec ses élèves. Les organisateurs espèrent attirer 30 000 visiteurs cette année.\n\n**Question 1** : *Relève le chapeau et dis à quoi il sert.*\n→ Le chapeau est : « Une nouvelle salle… nombreux. » Il **résume l'essentiel** de l'article pour donner envie de lire la suite.\n\n**Question 2** : *Relève un fait et une opinion.*\n→ **Fait** : « près de 1 200 personnes ont visité la nouvelle salle » (on peut le vérifier).\n→ **Opinion** : « C'est une salle magnifique » (avis de l'enseignante, adjectif appréciatif *magnifique*).\n\n**Question 3** : *Pourquoi les guillemets sont-ils utilisés ?*\n→ Ils signalent les **paroles rapportées** d'une personne (un témoignage).\n\n**Question 4** : *Quelle part de l'objectif annuel a été atteinte le premier jour ?*\n→ 1 200 ÷ 30 000 = 0,04, soit **4 %** de l'objectif.\n\n**Question 5 (avec tes propres mots)** : *Que ressent l'enseignante ?*\n→ *Elle est enthousiaste : elle trouve la salle très belle et pense qu'elle encourage le public à préserver l'environnement.* (On reformule au lieu de recopier.)"
      },
      {
        "title": "Lire entre les lignes",
        "body": "Certaines questions demandent de **déduire** ce qui n'est pas écrit directement : c'est l'**inférence**.\n\n- *« Les visiteurs ont été nombreux. »* → on déduit que la salle **intéresse** le public.\n- *« Le journaliste emploie le mot catastrophe. »* → on déduit qu'il juge la situation **grave**.\n\n**Le vocabulaire en contexte** : si tu ne connais pas un mot, observe la phrase. *« Les bénévoles ont **ramassé** des déchets »* → le sens se devine grâce à *bénévoles* et *déchets*.\n\n**Le but de l'article** : informer (faits, chiffres), expliquer (causes, conséquences), convaincre (opinions, arguments) ou témoigner (paroles de personnes).\n\n**Les sources** : un bon article cite ses sources (*selon la police, d'après un rapport*). Méfie-toi d'une information sans source, surtout sur les réseaux sociaux.\n\n**Les types de questions**\n\n| Type | Ce qu'on attend |\n|---|---|\n| *Relève…* | recopier un mot ou une phrase du texte, entre guillemets |\n| *Explique…* | une réponse avec tes mots et une justification |\n| *Vrai ou faux ? Justifie.* | la réponse + une citation |\n| *Donne ton avis* | une opinion personnelle argumentée |"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Répondre sans phrase complète** : *« 1 200 »* ✗ → *« Près de 1 200 personnes ont visité la salle. »* ✓\n2. **Recopier quand on demande « avec tes propres mots »** : reformule avec un vocabulaire différent.\n3. **Citer sans guillemets** : toute citation se met entre **« »**.\n4. **Confondre fait et opinion** : un chiffre peut appartenir à une opinion (*« le plus beau des 3 musées »*) ; cherche le jugement.\n5. **Oublier de justifier** une réponse « vrai ou faux ».\n6. **Se tromper dans les pourcentages** : partie ÷ total × 100 ; vérifie que le résultat est logique (une partie est toujours inférieure à 100 %)."
      }
    ],
    "facts": [
      {
        "name": "Chapeau",
        "note": "Court paragraphe sous le titre qui résume l'essentiel de l'article."
      },
      {
        "name": "QQOQCP",
        "note": "Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ? : les questions auxquelles répond un article."
      },
      {
        "name": "Fait",
        "note": "Information vérifiable."
      },
      {
        "name": "Opinion",
        "note": "Avis personnel, souvent signalé par je pense, selon moi ou des adjectifs appréciatifs."
      },
      {
        "name": "Inférence",
        "note": "Déduire une information qui n'est pas écrite directement, à partir d'indices du texte."
      },
      {
        "name": "Pourcentage",
        "note": "Partie ÷ total × 100 : 30 sur 120 → 25 %."
      }
    ],
    "quiz": [
      {
        "q": "Comment s'appelle le court résumé placé sous le titre ?",
        "options": [
          "Le chapeau",
          "L'intertitre",
          "La légende",
          "La signature"
        ],
        "answer": 0,
        "why": "Le chapeau résume l'essentiel de l'article."
      },
      {
        "q": "Quelle phrase exprime une opinion ?",
        "options": [
          "Le pont mesure 300 mètres.",
          "Les travaux ont commencé en mars.",
          "Ce pont est une magnifique réussite.",
          "Le pont relie deux villages."
        ],
        "answer": 2,
        "why": "« Magnifique réussite » est un jugement personnel."
      },
      {
        "q": "Sur 80 élèves interrogés, 20 vont à l'école à pied. Quel pourcentage ?",
        "options": [
          "20 %",
          "40 %",
          "16 %",
          "25 %"
        ],
        "answer": 3,
        "why": "20 ÷ 80 = 0,25, soit 25 %."
      },
      {
        "q": "Que veut dire « répondre avec tes propres mots » ?",
        "options": [
          "Recopier la phrase du texte",
          "Reformuler sans recopier",
          "Répondre par oui ou non",
          "Donner ton opinion"
        ],
        "answer": 1,
        "why": "Il faut montrer que tu as compris en reformulant."
      },
      {
        "q": "Quel est le rôle des guillemets dans un article ?",
        "options": [
          "Mettre un mot en gras",
          "Donner une date",
          "Indiquer le titre",
          "Signaler les paroles rapportées d'une personne"
        ],
        "answer": 3,
        "why": "Les guillemets encadrent les paroles d'un témoin ou une citation."
      },
      {
        "q": "Quelle phrase est un fait ?",
        "options": [
          "Ce festival est formidable.",
          "Selon moi, il faut y aller.",
          "Le festival a duré trois jours.",
          "C'est malheureusement trop cher."
        ],
        "answer": 2,
        "why": "La durée du festival peut être vérifiée ; les autres phrases donnent un avis."
      },
      {
        "q": "Déduire une information qui n'est pas écrite s'appelle…",
        "options": [
          "une inférence",
          "un chapeau",
          "une citation",
          "un intertitre"
        ],
        "answer": 0,
        "why": "L'inférence consiste à déduire à partir d'indices du texte."
      },
      {
        "q": "Sur 250 élèves, 50 viennent en bus. Quel pourcentage ?",
        "options": [
          "50 %",
          "25 %",
          "5 %",
          "20 %"
        ],
        "answer": 3,
        "why": "50 ÷ 250 × 100 = 20 %."
      },
      {
        "q": "La consigne « Relève » demande de…",
        "options": [
          "donner son avis",
          "recopier un passage du texte entre guillemets",
          "résumer tout le texte",
          "inventer une suite"
        ],
        "answer": 1,
        "why": "Relever, c'est recopier exactement un mot ou un passage du texte."
      },
      {
        "q": "Un article qui cherche surtout à faire changer d'avis le lecteur a pour but de…",
        "options": [
          "informer",
          "témoigner",
          "convaincre",
          "décrire"
        ],
        "answer": 2,
        "why": "Un texte qui veut faire adopter une opinion cherche à convaincre."
      }
    ],
    "written": {
      "prompt": "Lis : « Mardi, le Metro Express a transporté un nombre record de 60 000 passagers. Selon la direction, cette hausse s'explique par la fermeture d'une route à Rose-Hill. Pour beaucoup d'usagers, le métro est désormais indispensable. » 1) Relève deux faits et une opinion. 2) Réponds à la question « Pourquoi le nombre de passagers a-t-il augmenté ? » avec tes propres mots.",
      "outline": "1) Faits : le métro a transporté 60 000 passagers mardi ; une route a été fermée à Rose-Hill (ou : c'est un record). Opinion : le métro est « indispensable » pour beaucoup d'usagers. 2) Réponse en phrase complète, reformulée : beaucoup de gens ont pris le métro car une route de Rose-Hill était fermée, d'après la direction."
    },
    "cards": [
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
      ],
      [
        "Inférence ?",
        "Déduire ce qui n'est pas écrit, à partir d'indices."
      ],
      [
        "Relève / Explique : différence ?",
        "Relève = recopier ; explique = reformuler avec tes mots et justifier."
      ],
      [
        "Quatre buts d'un article ?",
        "informer, expliquer, convaincre, témoigner"
      ]
    ],
    "practice": [
      {
        "prompt": "Lis : « Dimanche, 400 coureurs ont participé au trail du Pouce. Le plus jeune avait 14 ans. Selon les organisateurs, c'était la plus belle édition. » a) Relève deux faits. b) Relève une opinion et dis qui l'exprime. c) Quel pourcentage des coureurs représentent 60 coureurs ?",
        "outline": "a) 400 coureurs ont participé ; le plus jeune avait 14 ans (2 points). b) « c'était la plus belle édition », exprimée par les organisateurs (2 points). c) 60 ÷ 400 × 100 = 15 % (2 points, dont 1 pour le calcul). Total /6."
      },
      {
        "prompt": "Lis : « Depuis l'installation de bouées dans le lagon d'un village côtier, les bateaux ne jettent plus l'ancre sur le corail. Les plongeurs disent que les poissons sont revenus en grand nombre. Pour Mme Kistnen, guide, “c'est la meilleure décision prise depuis des années”. » a) Quel est le but principal de ce texte ? b) Que peut-on déduire sur l'effet des ancres sur le corail ? Justifie. c) Explique avec tes propres mots l'avis de Mme Kistnen. d) Donne ton avis argumenté en trois phrases.",
        "outline": "a) Informer sur une mesure et ses résultats (1-2 points ; accepter aussi « montrer l'utilité des bouées »). b) Les ancres abîmaient le corail : on le déduit car on a installé des bouées pour qu'elles ne soient plus jetées sur le corail et les poissons sont revenus (3 points : déduction + indice cité). c) Elle pense que l'installation des bouées est une excellente mesure, la meilleure depuis longtemps — reformulation sans recopier (2 points). d) Opinion + argument + exemple (3 points). Total /10."
      }
    ]
  },
  {
    "id": "relatifs",
    "grade": 8,
    "title": "Les pronoms relatifs qui, que, dont, où",
    "summary": "Choisir le bon pronom relatif selon sa fonction pour relier deux phrases et éviter les répétitions.",
    "sections": [
      {
        "title": "Le rôle du pronom relatif",
        "body": "Un **pronom relatif** remplace un nom (son **antécédent**) et introduit une **proposition subordonnée relative**. Il permet de **relier deux phrases** sans répéter le nom.\n\n*Nous avons un ami. **Cet ami** habite à Grand Baie.*\n→ *Nous avons un ami **qui** habite à Grand Baie.*\n\nL'**antécédent** ici est *ami*.\n\n| Pronom | Fonction | Exemple |\n|---|---|---|\n| **qui** | **sujet** du verbe qui suit | *Le garçon **qui** chante est mon frère.* |\n| **que (qu')** | **COD** du verbe qui suit | *Le livre **que** je lis est passionnant.* |\n| **dont** | remplace un complément introduit par **de** | *Le film **dont** je parle est mauricien.* (parler **de** ce film) |\n| **où** | **lieu** ou **temps** | *La ville **où** je suis né. Le jour **où** il a plu.* |"
      },
      {
        "title": "Choisir le bon pronom",
        "body": "**Méthode** : reconstruis la phrase de départ et regarde la fonction du nom remplacé.\n\n- *La maison ___ nous habitons est ancienne.* → *Nous habitons **dans** la maison* (lieu) → **où**.\n- *L'élève ___ j'admire le courage.* → *J'admire le courage **de** l'élève* → **dont**.\n- *La chanson ___ Mila préfère.* → *Mila préfère **la chanson*** (COD) → **que**.\n- *Le bus ___ arrive.* → ***Le bus** arrive* (sujet) → **qui**.\n\n**Astuces**\n\n- Après **qui**, on trouve souvent directement un **verbe** : *qui chante, qui arrive*.\n- Après **que**, on trouve un **sujet** puis un verbe : *que **je** lis, que **Mila** préfère*.\n- **Que** devient **qu'** devant une voyelle ; **qui** ne s'élide jamais.\n- Verbes construits avec *de* : *parler de, avoir besoin de, avoir peur de, se souvenir de, être fier de* → **dont**.\n\n**Rappel** : avec *que*, le participe passé avec *avoir* s'accorde : *Les photos **que** Mila a pris**es**.*"
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : relier avec qui**\n\n*Je connais une fille. Cette fille joue du ravanne.*\n1. Le nom répété : *fille*.\n2. Dans la 2e phrase, *cette fille* est **sujet** de *joue*.\n3. → ***Je connais une fille qui joue du ravanne.***\n\n**Exemple 2 : relier avec que**\n\n*Voici le gâteau. Ma grand-mère a préparé ce gâteau.*\n1. *Ce gâteau* est **COD** de *a préparé*.\n2. → ***Voici le gâteau que ma grand-mère a préparé.***\n\n**Exemple 3 : relier avec dont**\n\n*J'ai lu le livre. Tout le monde parle de ce livre.*\n1. *Parler **de** ce livre* → complément introduit par **de**.\n2. → ***J'ai lu le livre dont tout le monde parle.***\n\n**Exemple 4 : relier avec où**\n\n*Nous avons visité le village. Ma mère est née dans ce village.*\n1. *Dans ce village* indique un **lieu**.\n2. → ***Nous avons visité le village où ma mère est née.***\n\n**Exemple 5 : avec accord du participe**\n\n*Les mangues étaient sucrées. Nous avons cueilli ces mangues.*\n→ *Les mangues **que** nous avons **cueillies** étaient sucrées.* (que = les mangues, COD placé avant : accord.)"
      },
      {
        "title": "Les pronoms relatifs composés",
        "body": "Après une **préposition** (*avec, pour, sur, dans, sans, chez…*), on utilise souvent **lequel** et ses formes :\n\n| | Masculin | Féminin |\n|---|---|---|\n| Singulier | **lequel** | **laquelle** |\n| Pluriel | **lesquels** | **lesquelles** |\n\n- *Le stylo **avec lequel** j'écris est bleu.*\n- *La table **sur laquelle** il a posé le livre est en bois.*\n- *Les amies **avec lesquelles** je joue habitent à Quatre-Bornes.*\n\nPour une **personne**, on peut aussi dire **préposition + qui** : *l'ami **avec qui** je joue*.\n\n**Contractions avec à et de**\n\n- à + lequel → **auquel**, à + lesquels → **auxquels**, à + lesquelles → **auxquelles** : *le concours **auquel** je participe*.\n- de + lequel → **duquel** (après une locution comme *près de, à côté de*) : *l'arbre **près duquel** nous avons pique-niqué*."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Que à la place de dont** : *le film que je parle* ✗ → *le film **dont** je parle* ✓ (parler **de**).\n2. **Qui à la place de que** : *le livre qui je lis* ✗ → *le livre **que** je lis* ✓ (je est déjà le sujet).\n3. **Élider qui** : *l'homme qu'est venu* ✗ → *l'homme **qui** est venu* ✓. Seul *que* devient *qu'*.\n4. **Répéter le nom après dont** : *le livre dont j'ai besoin de ce livre* ✗.\n5. **Oublier l'accord du verbe avec l'antécédent de qui** : *C'est moi qui **suis** venu* ; *ce sont eux qui **ont** gagné*.\n6. **Où pour une personne** : *la femme où j'ai parlé* ✗ → *la femme **à qui** j'ai parlé* ✓. *Où* = lieu ou temps seulement."
      }
    ],
    "facts": [
      {
        "name": "Antécédent",
        "note": "Le nom que remplace le pronom relatif."
      },
      {
        "name": "Qui",
        "note": "Pronom relatif sujet : le chien qui aboie."
      },
      {
        "name": "Que",
        "note": "Pronom relatif COD : le gâteau que je mange ; qu' devant une voyelle."
      },
      {
        "name": "Dont",
        "note": "Remplace un complément introduit par de : l'outil dont nous avons besoin."
      },
      {
        "name": "Où",
        "note": "Complément de lieu ou de temps : l'île où je vis, l'année où il est né."
      },
      {
        "name": "Lequel",
        "note": "Pronom relatif après une préposition : le stylo avec lequel j'écris ; auquel, duquel, laquelle, lesquels."
      }
    ],
    "quiz": [
      {
        "q": "Complète : Voici la plage ___ nous avons pique-niqué.",
        "options": [
          "qui",
          "que",
          "dont",
          "où"
        ],
        "answer": 3,
        "why": "On a pique-niqué sur la plage : c'est un lieu."
      },
      {
        "q": "Complète : C'est un outil ___ nous avons besoin.",
        "options": [
          "dont",
          "que",
          "qui",
          "où"
        ],
        "answer": 0,
        "why": "On dit avoir besoin de quelque chose : dont."
      },
      {
        "q": "Complète : Le gâteau ___ Priya a préparé est délicieux.",
        "options": [
          "qui",
          "que",
          "dont",
          "où"
        ],
        "answer": 1,
        "why": "Priya a préparé le gâteau : COD, donc que."
      },
      {
        "q": "Complète : La fille ___ parle avec Jean est ma cousine.",
        "options": [
          "que",
          "dont",
          "qui",
          "où"
        ],
        "answer": 2,
        "why": "La fille parle : c'est le sujet du verbe, donc qui."
      },
      {
        "q": "Complète : La table sur ___ il a posé son sac est cassée.",
        "options": [
          "laquelle",
          "lequel",
          "que",
          "dont"
        ],
        "answer": 0,
        "why": "Après la préposition sur, on emploie laquelle (table est féminin singulier)."
      },
      {
        "q": "Complète : C'est moi qui ___ arrivé le premier.",
        "options": [
          "est",
          "suis",
          "es",
          "sommes"
        ],
        "answer": 1,
        "why": "Le verbe s'accorde avec l'antécédent de qui, ici moi : je suis."
      },
      {
        "q": "Complète : Le concours ___ je participe commence lundi.",
        "options": [
          "lequel",
          "dont",
          "auquel",
          "que"
        ],
        "answer": 2,
        "why": "Participer à quelque chose : à + lequel = auquel."
      },
      {
        "q": "Complète : C'est un ami ___ je suis fier.",
        "options": [
          "que",
          "qui",
          "où",
          "dont"
        ],
        "answer": 3,
        "why": "Être fier de quelqu'un : complément avec de → dont."
      },
      {
        "q": "Quelle phrase contient une erreur ?",
        "options": [
          "Le film dont je parle est mauricien.",
          "Le film que je parle est mauricien.",
          "Le film que je regarde est mauricien.",
          "Le film qui passe ce soir est mauricien."
        ],
        "answer": 1,
        "why": "On parle de quelque chose : il faut dont, pas que."
      },
      {
        "q": "Complète : Je me souviens de l'été ___ nous sommes allés à Rodrigues.",
        "options": [
          "où",
          "que",
          "dont",
          "qui"
        ],
        "answer": 0,
        "why": "Où peut exprimer le temps : l'été où…"
      }
    ],
    "written": {
      "prompt": "Relie chaque paire de phrases avec un pronom relatif, puis écris trois phrases personnelles utilisant dont et où. a) Nous avons visité un musée. Ce musée se trouve à Mahébourg. b) Voici le cadeau. Kavi a acheté ce cadeau pour Zoé. c) Je connais un pêcheur. Leena t'a parlé de ce pêcheur. d) Je me souviens du jour du cyclone. Ce jour-là, j'étais chez ma grand-mère.",
      "outline": "a) Nous avons visité un musée qui se trouve à Mahébourg. b) Voici le cadeau que Kavi a acheté pour Zoé. c) Je connais un pêcheur dont Leena t'a parlé. d) Je me souviens du jour du cyclone où j'étais chez ma grand-mère. Puis trois phrases personnelles correctes avec dont (verbe + de) et où (lieu ou temps)."
    },
    "cards": [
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
      ],
      [
        "Pronom après une préposition (chose, masc. sing.) ?",
        "lequel : le stylo avec lequel…"
      ],
      [
        "à + lequel = ?",
        "auquel"
      ],
      [
        "Où pour une personne ?",
        "Non : la femme à qui j'ai parlé."
      ]
    ],
    "practice": [
      {
        "prompt": "Complète avec qui, que, dont ou où : a) Le quartier ___ j'habite est calme. b) L'histoire ___ tu m'as racontée est vraie. c) Le chat ___ dort sur le mur est à nous. d) L'outil ___ j'ai besoin est cassé. e) C'est le jour ___ il est né. f) La chanson ___ Kavi chante est créole.",
        "outline": "a) où b) que c) qui d) dont e) où f) que. 1 point chacune : /6."
      },
      {
        "prompt": "Écris un paragraphe de 8 à 10 phrases pour présenter ton village ou ta ville. Utilise au moins une fois qui, que, dont, où et lequel (ou une de ses formes), et souligne-les. Explique ensuite en une phrase pourquoi tu as choisi dont.",
        "outline": "Barème /12 : chaque pronom (qui, que, dont, où, lequel/laquelle/auquel…) bien employé = 2 points (/10) ; justification de dont : le verbe ou l'adjectif se construit avec de, ex. être fier de, parler de (2 points). Retirer 1 point par pronom mal choisi ou accord du participe oublié après que."
      }
    ]
  },
  {
    "id": "description-g8",
    "grade": 8,
    "title": "La description et le portrait",
    "summary": "Décrire un lieu ou faire le portrait d'une personne de façon organisée et vivante, avec un vocabulaire précis et des images.",
    "sections": [
      {
        "title": "Décrire un lieu",
        "body": "Une bonne **description** permet au lecteur de **voir** le lieu. Elle suit un **ordre** :\n\n- **de loin à près** ou **de près à loin** ;\n- **de haut en bas** ;\n- **de gauche à droite**.\n\n**Organisateurs spatiaux** : *au premier plan, à l'arrière-plan, au loin, à gauche, au centre, au-dessus, en contrebas, tout autour*.\n\n**Les cinq sens**\n\n| Sens | Exemple |\n|---|---|\n| la vue | *les eaux turquoise du lagon* |\n| l'ouïe | *le cri des martins, le ressac* |\n| l'odorat | *l'odeur sucrée de la canne coupée* |\n| le goût | *le sel sur les lèvres* |\n| le toucher | *le sable brûlant sous les pieds* |\n\n**Temps** : on décrit au **présent** ou à l'**imparfait** dans un récit au passé.\n\n**Enrichir** : des adjectifs précis (*vert émeraude* plutôt que *vert*), des comparaisons (*la montagne, **comme** une sentinelle*), des métaphores."
      },
      {
        "title": "Faire un portrait",
        "body": "Le **portrait** décrit une personne. Il comprend deux parties :\n\n**Le portrait physique**\n- silhouette, taille, âge\n- visage : yeux, cheveux, expression\n- vêtements, gestes, démarche\n\n**Le portrait moral**\n- caractère, qualités, défauts\n- habitudes, goûts\n- façon de parler, de se comporter\n\n**Montrer plutôt que dire** : au lieu de *Grand-père est gentil*, écris *Grand-père glisse toujours un bonbon tamarin dans la poche des enfants*. Le geste montre la gentillesse.\n\n**Exemple de portrait**\n\n*Madame Ramdin est une petite femme aux cheveux argentés, toujours vêtue d'un sari aux couleurs vives. Ses yeux noirs pétillent derrière de fines lunettes. Patiente et drôle, elle ne hausse jamais la voix, même quand ses élèves bavardent.*\n\n**Vocabulaire du caractère** : *généreux, timide, têtu, curieux, serviable, rêveur, autoritaire, bienveillant*."
      },
      {
        "title": "Les figures de style et le vocabulaire précis",
        "body": "**Figures de style utiles**\n\n| Figure | Définition | Exemple |\n|---|---|---|\n| **Comparaison** | rapproche deux éléments avec un outil (*comme, tel, pareil à, semblable à, ressembler à*) | *Le lagon brille **comme** un miroir.* |\n| **Métaphore** | rapproche deux éléments **sans** outil | *Le lagon est **un miroir** d'argent.* |\n| **Personnification** | donne des traits humains à une chose | *Le vent **hurlait** dans les filaos.* |\n| **Énumération** | une liste qui crée une impression d'abondance | *des mangues, des litchis, des goyaves, des ananas…* |\n\n**Remplacer les verbes trop vagues** (*il y a, être, avoir, faire*) :\n\n- *Il y a une montagne au loin.* → *Une montagne **se dresse** au loin.*\n- *Il y a des fleurs partout.* → *Des fleurs **tapissent** le jardin.*\n\nVerbes utiles : *se dresser, s'étendre, dominer, border, entourer, scintiller, onduler, se refléter*.\n\n**Adjectifs de couleur précis** : *turquoise, émeraude, ocre, pourpre, argenté, doré, d'un bleu profond*.\n\nRappel : les adjectifs de couleur issus d'un nom (*orange, marron*) et les couleurs composées (*bleu clair*) sont **invariables** : *des robes **orange**, des yeux **bleu clair***."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : description modèle annotée** (lieu, de loin à près)\n\n> ***Au loin**, les montagnes de la Rivière Noire **se dressaient**, vertes et sombres **comme** de vieux gardiens. **Plus près**, les champs de cannes **ondulaient** sous la brise. **Au premier plan**, un chemin de terre rouge **serpentait** jusqu'à une petite boutique, d'où **s'échappait une odeur** de gâteaux piments.*\n\n- *Au loin, Plus près, Au premier plan* : **organisateurs spatiaux**, ordre **de loin à près** ;\n- *se dressaient, ondulaient, serpentait* : **verbes précis** à l'**imparfait** ;\n- *comme de vieux gardiens* : **comparaison** ;\n- *odeur de gâteaux piments* : l'**odorat**, un des cinq sens ;\n- *chemin de terre rouge* : couleur précise.\n\n**Exemple 2 : enrichir une phrase pauvre**\n\n*« Il y a une plage. Elle est belle. Il y a des gens. »*\n\n→ *« Une longue plage de sable blanc **s'étend** au pied des filaos ; des familles **pique-niquent** à l'ombre, tandis que des enfants **éclaboussent** les vagues en riant. »*\n\n**Exemple 3 : portrait en action** (montrer le caractère)\n\n*Au lieu de* « Mon oncle est drôle et généreux », *écris :* « Dès qu'il arrive, mon oncle lance une blague et toute la famille éclate de rire ; il repart toujours les mains vides, après avoir distribué tous les fruits de son jardin. »"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Abuser de « il y a »** : remplace-le par un verbe précis (*se dresse, s'étend, borde*).\n2. **Pas d'ordre** : la description saute d'un détail à l'autre ; choisis un ordre et utilise des **organisateurs spatiaux**.\n3. **Seulement la vue** : pense aux **cinq sens** (bruits, odeurs, toucher).\n4. **Portrait réduit à une liste** : *Il est grand. Il est gentil. Il est drôle.* Varie les phrases et **montre** par des gestes.\n5. **Mélanger présent et imparfait** dans une même description : garde un temps.\n6. **Accords des adjectifs** : *des yeux noirs, une robe blanche, des cheveux châtains* ; mais *des chemises orange* (invariable)."
      }
    ],
    "facts": [
      {
        "name": "Organisateurs spatiaux",
        "note": "Au premier plan, à l'arrière-plan, au loin, à gauche, au centre : ils organisent une description."
      },
      {
        "name": "Portrait physique",
        "note": "Apparence : taille, visage, vêtements, gestes."
      },
      {
        "name": "Portrait moral",
        "note": "Caractère, qualités, défauts, habitudes."
      },
      {
        "name": "Comparaison",
        "note": "Rapprochement avec un outil (comme, tel, pareil à) : la mer comme un miroir."
      },
      {
        "name": "Métaphore",
        "note": "Rapprochement entre deux éléments sans outil de comparaison : le lagon est un miroir."
      },
      {
        "name": "Personnification",
        "note": "Attribuer des traits humains à une chose ou un animal : le vent hurlait."
      }
    ],
    "quiz": [
      {
        "q": "Quel mot est un organisateur spatial ?",
        "options": [
          "Ensuite",
          "Au loin",
          "Parce que",
          "Hier"
        ],
        "answer": 1,
        "why": "« Au loin » situe dans l'espace ; les autres expriment le temps ou la cause."
      },
      {
        "q": "Quelle phrase fait partie d'un portrait moral ?",
        "options": [
          "Elle porte une robe bleue.",
          "Il mesure 1,80 m.",
          "Elle a les cheveux bouclés.",
          "Il est curieux et toujours prêt à aider."
        ],
        "answer": 3,
        "why": "Elle décrit le caractère, pas l'apparence."
      },
      {
        "q": "« Le sable brûlant sous les pieds » fait appel à quel sens ?",
        "options": [
          "Le toucher",
          "L'ouïe",
          "Le goût",
          "La vue"
        ],
        "answer": 0,
        "why": "On sent la chaleur avec la peau."
      },
      {
        "q": "Quelle phrase contient une comparaison ?",
        "options": [
          "La montagne est haute.",
          "Le Morne domine la côte.",
          "Le lagon brille comme un miroir.",
          "Il fait chaud."
        ],
        "answer": 2,
        "why": "L'outil « comme » rapproche le lagon et un miroir."
      },
      {
        "q": "« Le lagon est un miroir d'argent. » Quelle figure de style ?",
        "options": [
          "une comparaison",
          "une personnification",
          "une énumération",
          "une métaphore"
        ],
        "answer": 3,
        "why": "Il n'y a pas d'outil de comparaison : c'est une métaphore."
      },
      {
        "q": "« Le vent hurlait dans les filaos. » Quelle figure de style ?",
        "options": [
          "une personnification",
          "une comparaison",
          "une métaphore",
          "une énumération"
        ],
        "answer": 0,
        "why": "Hurler est une action humaine ou animale attribuée au vent : personnification."
      },
      {
        "q": "Quel verbe remplace le mieux « il y a » dans « Il y a une montagne au loin » ?",
        "options": [
          "Une montagne fait au loin.",
          "Une montagne a au loin.",
          "Une montagne est faite au loin.",
          "Une montagne se dresse au loin."
        ],
        "answer": 3,
        "why": "Se dresser est un verbe précis qui donne une image de la montagne."
      },
      {
        "q": "Quel groupe est bien accordé ?",
        "options": [
          "des robes oranges",
          "des yeux bleus clairs",
          "des chemises orange",
          "des fleurs marrons"
        ],
        "answer": 2,
        "why": "Orange vient d'un nom : il reste invariable."
      },
      {
        "q": "Dans un récit au passé, à quel temps met-on surtout la description ?",
        "options": [
          "l'imparfait",
          "le passé simple",
          "le futur",
          "le conditionnel"
        ],
        "answer": 0,
        "why": "La description forme l'arrière-plan du récit : imparfait."
      },
      {
        "q": "« Des mangues, des litchis, des goyaves et des ananas remplissaient les paniers. » Quel procédé ?",
        "options": [
          "une personnification",
          "une métaphore",
          "une énumération",
          "une comparaison"
        ],
        "answer": 2,
        "why": "La liste de fruits est une énumération qui suggère l'abondance."
      }
    ],
    "written": {
      "prompt": "Fais le portrait (150 à 180 mots) d'une personne âgée de ton entourage ou imaginaire. Décris-la physiquement puis moralement, et utilise au moins deux comparaisons et un geste qui « montre » son caractère.",
      "outline": "Deux parties claires (physique puis moral) ; vocabulaire précis et varié ; au moins deux comparaisons correctes ; au moins un geste ou une habitude qui révèle le caractère ; temps cohérents (présent ou imparfait) ; accords des adjectifs ; 150 à 180 mots."
    },
    "cards": [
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
      ],
      [
        "Comparaison ou métaphore ?",
        "Comparaison : avec un outil (comme) ; métaphore : sans outil."
      ],
      [
        "Personnification ?",
        "Donner des traits humains à une chose : le vent hurlait."
      ],
      [
        "Cinq verbes pour remplacer « il y a » ?",
        "se dresser, s'étendre, border, dominer, entourer"
      ]
    ],
    "practice": [
      {
        "prompt": "Identifie la figure de style : a) Ses yeux brillaient comme des étoiles. b) La ville dort encore. c) Ce garçon est une fusée. d) Du riz, du cari, des achards, du rougaille couvraient la table.",
        "outline": "a) comparaison (outil comme) b) personnification (la ville dort) c) métaphore (sans outil) d) énumération. 1 point par figure + 1 point par justification : /8."
      },
      {
        "prompt": "Décris (150 à 180 mots) un marché mauricien le samedi matin, de l'entrée vers le fond. Utilise au moins quatre organisateurs spatiaux, trois des cinq sens, une comparaison, une métaphore ou une personnification, et aucun « il y a ».",
        "outline": "Barème /20 : ordre clair de l'entrée au fond (4) ; quatre organisateurs spatiaux (4) ; trois sens différents (3) ; deux figures de style justes (4) ; verbes précis, pas de « il y a » (2) ; temps cohérent et orthographe (3)."
      }
    ]
  },
  {
    "id": "theatre-g8",
    "grade": 8,
    "title": "Lire une scène de théâtre",
    "summary": "Reconnaître la présentation d'un texte de théâtre, comprendre le rôle des didascalies et analyser les échanges entre personnages.",
    "sections": [
      {
        "title": "Le texte de théâtre",
        "body": "Une pièce de théâtre est écrite pour être **jouée** devant un public.\n\n| Élément | Définition |\n|---|---|\n| **Acte / scène** | grandes et petites parties de la pièce ; une nouvelle scène commence souvent quand un personnage entre ou sort |\n| **Réplique** | ce que dit un personnage, précédé de son nom |\n| **Didascalie** | indication en *italique* pour la mise en scène : gestes, ton, décor |\n| **Tirade** | longue réplique |\n| **Monologue** | personnage seul en scène qui parle |\n| **Aparté** | réplique que seul le public est censé entendre |\n| **Dialogue** | échange de répliques entre plusieurs personnages |\n\n**Exemple**\n\n*ZOÉ, entrant en courant. —* Maman ! Le cyclone arrive !\n*LA MÈRE, calmement. —* Ferme les volets et apporte les bougies.\n\nLes didascalies *en courant* et *calmement* opposent la panique de Zoé au calme de sa mère."
      },
      {
        "title": "Le comique et l'analyse",
        "body": "Les auteurs de comédie, comme **Molière**, utilisent plusieurs **formes de comique** :\n\n| Comique | Exemple |\n|---|---|\n| **de gestes** | chutes, coups de bâton, grimaces |\n| **de mots** | jeux de mots, répétitions, accents |\n| **de situation** | quiproquo (malentendu), personnage caché |\n| **de caractère** | un défaut exagéré : l'avarice, la vantardise |\n\n**Analyser une scène** : pose-toi ces questions.\n\n1. **Qui** parle, à qui, et où ?\n2. Quel est **l'enjeu** de la scène (ce que chaque personnage veut) ?\n3. Comment évolue la **relation** (accord, conflit) ?\n4. Que nous apprennent les **didascalies** ?\n5. Quel **effet** sur le spectateur : rire, suspense, émotion ?\n\n**Le rythme** : des répliques courtes et rapides (stichomythie) traduisent une dispute ou une tension ; une tirade ralentit le rythme et développe une idée."
      },
      {
        "title": "Molière et la comédie",
        "body": "**Molière** (1622-1673) est le plus célèbre auteur de comédies français. Il était à la fois **auteur, acteur et chef de troupe**. Ses pièces se moquent des **défauts humains** pour faire rire et réfléchir : « corriger les mœurs par le rire ».\n\n| Pièce | Personnage principal | Défaut moqué |\n|---|---|---|\n| *L'Avare* | Harpagon | l'avarice (l'amour excessif de l'argent) |\n| *Le Malade imaginaire* | Argan | la peur exagérée d'être malade |\n| *Le Bourgeois gentilhomme* | M. Jourdain | l'envie de paraître noble |\n| *Les Fourberies de Scapin* | Scapin, valet rusé | les ruses et les mensonges |\n\n**Les personnages types de la comédie**\n\n- le **maître** ridicule, souvent avare ou naïf ;\n- le **valet** ou la **servante**, rusé(e) et plein(e) de bon sens, qui aide les jeunes gens ;\n- les **jeunes amoureux**, contrariés par un père autoritaire.\n\n**Le théâtre et la représentation** : le **metteur en scène** choisit le décor, les costumes et la façon de jouer ; le **public** voit et entend la pièce. Lire une pièce, c'est imaginer la scène."
      },
      {
        "title": "Worked examples",
        "body": "**Extrait (scène imaginée pour l'exercice)**\n\n> *Une boutique à Port-Louis. M. RAMLALL compte ses pièces.*\n>\n> **SONIA**, *entrant, essoufflée.* — Monsieur ! Le client veut sa monnaie !\n> **M. RAMLALL**, *cachant vite sa boîte.* — Quelle monnaie ? Il n'y a pas de monnaie ici.\n> **SONIA.** — Mais il vous a donné cent roupies pour un pain !\n> **M. RAMLALL**, *à part.* — Cent roupies… Quelle belle journée !\n> *(Haut.)* Dis-lui… dis-lui que la monnaie est partie en vacances.\n> **SONIA**, *levant les yeux au ciel.* — En vacances ? Comme votre honnêteté, alors !\n\n**Analyse guidée**\n\n1. **Qui, où ?** Un commerçant et sa vendeuse, dans une boutique de Port-Louis (indiqué par la **didascalie initiale**).\n2. **Enjeu** : M. Ramlall veut garder l'argent ; Sonia veut qu'il rende la monnaie.\n3. **Didascalies** : *cachant vite sa boîte* montre son avarice sans la dire ; *levant les yeux au ciel* montre l'agacement de Sonia.\n4. **Aparté** : *« à part. — Cent roupies… »* : seul le public entend ce que pense vraiment le personnage ; cela crée la **complicité** avec le spectateur.\n5. **Formes de comique** : **de caractère** (l'avarice exagérée), **de mots** (« la monnaie est partie en vacances », la réplique ironique de Sonia), **de gestes** (cacher la boîte).\n6. **Rythme** : des répliques **courtes** qui s'enchaînent vite : une petite dispute vivante.\n\n**Rédiger une réponse** : *« Dans cette scène, le comique de caractère repose sur l'avarice de M. Ramlall, que la didascalie “cachant vite sa boîte” met en évidence. Sa servante, plus sensée, se moque de lui avec ironie : “Comme votre honnêteté, alors !” »* → une **idée**, une **citation**, une **explication**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Confondre didascalie et réplique** : la didascalie n'est **pas dite** par l'acteur ; elle est en *italique*.\n2. **Écrire une scène comme un récit** : au théâtre, pas de narrateur ; le **nom du personnage** précède chaque réplique, et tout le reste passe par les didascalies.\n3. **Confondre monologue et aparté** : le monologue = personnage **seul** sur scène ; l'aparté = réplique cachée aux **autres personnages présents**.\n4. **Nommer une forme de comique sans exemple** : cite toujours la réplique ou le geste qui fait rire.\n5. **Oublier l'effet sur le spectateur** : dis toujours *pourquoi* c'est drôle ou émouvant.\n6. **Résumer au lieu d'analyser** : ne raconte pas toute la scène ; explique **comment** elle fonctionne."
      }
    ],
    "facts": [
      {
        "name": "Didascalie",
        "note": "Indication de mise en scène en italique : gestes, ton, décor, entrées et sorties."
      },
      {
        "name": "Réplique",
        "note": "Ce que dit un personnage, précédé de son nom."
      },
      {
        "name": "Aparté",
        "note": "Réplique que seul le public est censé entendre."
      },
      {
        "name": "Quiproquo",
        "note": "Malentendu où un personnage prend une chose ou une personne pour une autre."
      },
      {
        "name": "Formes de comique",
        "note": "Gestes, mots, situation, caractère."
      },
      {
        "name": "Molière",
        "note": "Auteur, acteur et chef de troupe français (1622-1673), auteur de L'Avare et du Malade imaginaire ; il se moque des défauts humains."
      },
      {
        "name": "Monologue",
        "note": "Réplique d'un personnage seul en scène, qui exprime ses pensées à voix haute."
      }
    ],
    "quiz": [
      {
        "q": "Comment appelle-t-on une indication de mise en scène en italique ?",
        "options": [
          "Une réplique",
          "Une tirade",
          "Une didascalie",
          "Un acte"
        ],
        "answer": 2,
        "why": "La didascalie guide les acteurs et le metteur en scène."
      },
      {
        "q": "Un personnage prend son voisin pour un voleur. C'est…",
        "options": [
          "un monologue",
          "un quiproquo",
          "une didascalie",
          "un aparté"
        ],
        "answer": 1,
        "why": "Un quiproquo est un malentendu sur une personne ou une chose."
      },
      {
        "q": "Un personnage exagérément avare fait rire grâce au comique…",
        "options": [
          "de caractère",
          "de gestes",
          "de mots",
          "de situation"
        ],
        "answer": 0,
        "why": "Le défaut exagéré relève du comique de caractère."
      },
      {
        "q": "Un personnage seul sur scène qui parle à voix haute fait…",
        "options": [
          "un dialogue",
          "un aparté",
          "une stichomythie",
          "un monologue"
        ],
        "answer": 3,
        "why": "Le monologue est prononcé par un personnage seul."
      },
      {
        "q": "Quel défaut est moqué dans L'Avare de Molière ?",
        "options": [
          "la paresse",
          "l'avarice",
          "la peur des maladies",
          "la gourmandise"
        ],
        "answer": 1,
        "why": "Harpagon, le personnage principal, est obsédé par son argent : c'est l'avarice."
      },
      {
        "q": "Qui prononce les didascalies pendant la représentation ?",
        "options": [
          "l'acteur principal",
          "le public",
          "le souffleur",
          "personne : elles guident la mise en scène"
        ],
        "answer": 3,
        "why": "Les didascalies ne sont pas dites ; elles indiquent gestes, ton et décor."
      },
      {
        "q": "Des répliques très courtes et rapides créent surtout…",
        "options": [
          "un rythme vif, une tension",
          "une longue description",
          "un monologue",
          "une pause"
        ],
        "answer": 0,
        "why": "Un échange rapide de répliques courtes traduit une dispute ou une tension."
      },
      {
        "q": "Dans une comédie de Molière, le valet est souvent…",
        "options": [
          "méchant et stupide",
          "le père autoritaire",
          "rusé et plein de bon sens",
          "absent de la pièce"
        ],
        "answer": 2,
        "why": "Le valet rusé aide souvent les jeunes gens contre le maître ridicule."
      },
      {
        "q": "« La monnaie est partie en vacances » relève du comique…",
        "options": [
          "de gestes",
          "de caractère",
          "de situation",
          "de mots"
        ],
        "answer": 3,
        "why": "C'est une formule amusante, un jeu sur les mots."
      },
      {
        "q": "Une longue réplique d'un personnage devant d'autres s'appelle…",
        "options": [
          "une didascalie",
          "un aparté",
          "une stichomythie",
          "une tirade"
        ],
        "answer": 3,
        "why": "La tirade est une longue réplique adressée à d'autres personnages."
      }
    ],
    "written": {
      "prompt": "Écris une courte scène comique (12 à 16 répliques) entre Kavi et sa grand-mère, qui ne se comprennent pas à cause d'un quiproquo sur un mot. Utilise au moins cinq didascalies et un aparté.",
      "outline": "Présentation théâtrale correcte : noms en majuscules, répliques, didascalies en italique ou entre parenthèses ; au moins cinq didascalies utiles (gestes, ton) ; un aparté signalé ; quiproquo clair puis résolu ; effet comique ; 12 à 16 répliques ; langue correcte."
    },
    "cards": [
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
      ],
      [
        "Monologue ou aparté ?",
        "Monologue : personnage seul ; aparté : les autres personnages présents n'entendent pas."
      ],
      [
        "Trois pièces de Molière ?",
        "L'Avare, Le Malade imaginaire, Le Bourgeois gentilhomme"
      ],
      [
        "Méthode d'analyse d'une réplique ?",
        "idée + citation + explication de l'effet"
      ]
    ],
    "practice": [
      {
        "prompt": "Dans l'extrait de la boutique de M. Ramlall (section Worked examples), relève : a) deux didascalies et dis ce qu'elles montrent ; b) un aparté ; c) un exemple de comique de mots.",
        "outline": "a) « cachant vite sa boîte » : son avarice ; « levant les yeux au ciel » : l'agacement de Sonia ; accepter « entrant, essoufflée » : l'urgence (2 × 2 points). b) « Cent roupies… Quelle belle journée ! » (2 points). c) « la monnaie est partie en vacances » ou « Comme votre honnêteté, alors ! » (2 points). Total /8."
      },
      {
        "prompt": "Rédige un paragraphe d'analyse (120 à 150 mots) : « Comment cette scène fait-elle rire le spectateur ? » à partir de l'extrait de M. Ramlall. Appuie-toi sur au moins trois citations et deux formes de comique.",
        "outline": "Barème /15 : introduction qui situe la scène (2) ; deux formes de comique identifiées correctement, caractère et mots ou gestes (4) ; trois citations bien intégrées entre guillemets (3) ; explication de l'effet de chaque citation, dont l'aparté qui crée la complicité avec le public (4) ; expression et orthographe (2)."
      }
    ]
  },
  {
    "id": "expression-orale-g8",
    "grade": 8,
    "title": "S'exprimer à l'oral",
    "summary": "Préparer et présenter un court exposé oral clair et structuré, et participer à une discussion en respectant les autres.",
    "sections": [
      {
        "title": "Préparer un exposé",
        "body": "Un **exposé** est une présentation orale sur un sujet.\n\n**Les étapes**\n\n1. **Chercher** des informations fiables et noter les sources.\n2. **Organiser** : introduction, deux ou trois parties, conclusion.\n3. **Préparer des fiches** avec des **mots-clés**, pas un texte entier.\n4. **S'entraîner** à voix haute, en se chronométrant.\n\n**Plan type** (3 minutes) : *Le dodo*\n\n| Partie | Contenu | Durée |\n|---|---|---|\n| Introduction | présenter le sujet et annoncer le plan | 30 s |\n| Partie 1 | description de l'oiseau | 1 min |\n| Partie 2 | sa disparition au XVIIe siècle | 1 min |\n| Conclusion | résumé et ouverture : protéger les espèces menacées | 30 s |\n\n**Phrases utiles** : *Je vais vous présenter… / Dans un premier temps… / Ensuite… / Pour conclure… / Avez-vous des questions ?*"
      },
      {
        "title": "Bien parler et bien écouter",
        "body": "**La voix et le corps**\n\n- Parler **fort** et **lentement**, en articulant.\n- Regarder **le public**, pas seulement ses fiches.\n- Se tenir droit, éviter de se balancer.\n- Faire des **pauses** après les idées importantes.\n- Éviter les tics : *euh, genre, en fait*.\n\n**Le registre** : à l'oral formel, on utilise le **registre courant** ou **soutenu**.\n\n| Familier | Courant |\n|---|---|\n| *C'est trop bien.* | *C'est très intéressant.* |\n| *Les mecs* | *Les garçons, les personnes* |\n| *J'sais pas.* | *Je ne sais pas.* |\n\n**Participer à une discussion**\n\n- Lever la main et attendre son tour.\n- Écouter jusqu'au bout sans couper la parole.\n- Exprimer son accord ou son désaccord poliment : *Je suis d'accord avec Leena parce que… / Je ne partage pas cet avis, car…*\n- Justifier avec un **argument** et un **exemple**."
      },
      {
        "title": "Argumenter à l'oral",
        "body": "Dans un **débat**, on défend un point de vue avec des **arguments** et des **exemples**.\n\n**La structure d'une intervention : A-E-C**\n\n1. **Affirmer** son avis : *Je pense que l'uniforme scolaire est utile.*\n2. **Expliquer** avec un argument : *En effet, il évite les différences entre élèves riches et moins riches.*\n3. **Concrétiser** avec un exemple : *Par exemple, dans mon collège, personne ne se moque des vêtements des autres.*\n\n**Connecteurs logiques à l'oral**\n\n| Pour… | Connecteurs |\n|---|---|\n| ajouter | *de plus, en outre, par ailleurs* |\n| expliquer | *car, en effet, parce que* |\n| opposer | *mais, cependant, pourtant, en revanche* |\n| conclure | *donc, ainsi, pour conclure, en somme* |\n\n**Reformuler** ce qu'a dit l'autre montre qu'on a écouté : *Si je comprends bien, tu penses que…*\n\n**Le rôle du modérateur** : il donne la parole, surveille le temps et fait le résumé final."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : introduction et conclusion modèles**\n\n*Exposé : « Le lagon, un trésor à protéger »*\n\n> *Bonjour à tous. Aujourd'hui, je vais vous parler du lagon mauricien. Saviez-vous que le récif corallien protège nos plages des grosses vagues ? **Dans un premier temps**, je vous présenterai la vie du lagon ; **ensuite**, les menaces qui pèsent sur lui ; **enfin**, ce que nous pouvons faire pour le protéger.*\n\n- une **accroche** (question au public) ;\n- le **sujet** annoncé ;\n- le **plan** en trois parties avec des connecteurs.\n\n> ***Pour conclure**, le lagon est riche mais fragile. Si chacun ramassait ses déchets, il resterait beau pour longtemps. **Merci de votre attention. Avez-vous des questions ?***\n\n- un **résumé** ; une **ouverture** ; des **remerciements**.\n\n**Exemple 2 : transformer une phrase en fiche**\n\n*Phrase* : « Les coraux sont des animaux qui vivent en colonies et qui construisent le récif grâce à leur squelette calcaire. »\n*Fiche* : **coraux = animaux / colonies / squelette calcaire → récif**.\n\n**Exemple 3 : calculer son temps**\n\nExposé de **5 minutes** ; introduction **45 s**, conclusion **45 s**, trois parties égales.\n5 min = 300 s ; 300 − 45 − 45 = 210 s ; 210 ÷ 3 = **70 s par partie** (1 min 10 s).\n\n**Exemple 4 : désaccord poli dans un débat**\n\n*Leena : « Les téléphones devraient être interdits au collège. »*\n*Réponse* : *Je comprends ton point de vue, Leena, **cependant** je pense qu'ils peuvent être utiles : **par exemple**, pour chercher un mot dans un dictionnaire en ligne pendant un travail.*"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Lire ses fiches** : on perd le contact avec le public ; écris seulement des **mots-clés**.\n2. **Parler trop vite** à cause du stress : respire, fais des pauses, articule.\n3. **Oublier d'annoncer le plan** : le public ne sait pas où tu vas.\n4. **Dépasser le temps** : chronomètre-toi pendant l'entraînement.\n5. **Registre familier** : *ouais, genre, c'est trop ouf* ✗ ; préfère *oui, par exemple, c'est remarquable*.\n6. **Attaquer la personne au lieu de l'idée** dans un débat : *Tu dis n'importe quoi* ✗ → *Je ne suis pas d'accord avec cette idée, car…* ✓"
      }
    ],
    "facts": [
      {
        "name": "Plan d'un exposé",
        "note": "Introduction (sujet et plan), deux ou trois parties, conclusion (résumé et ouverture)."
      },
      {
        "name": "Fiches",
        "note": "Notes avec des mots-clés, pas des phrases à lire."
      },
      {
        "name": "Registre courant",
        "note": "Langue correcte de tous les jours, adaptée à un exposé ; on évite le familier."
      },
      {
        "name": "Exprimer un désaccord poliment",
        "note": "Je ne partage pas cet avis, car… / Je comprends, mais…"
      },
      {
        "name": "Argument et exemple",
        "note": "Un argument est une raison qui justifie un avis ; l'exemple est un fait précis qui l'illustre."
      },
      {
        "name": "Accroche",
        "note": "Début d'un exposé qui capte l'attention : question, chiffre, anecdote ou citation."
      }
    ],
    "quiz": [
      {
        "q": "Que doit contenir une fiche d'exposé ?",
        "options": [
          "Le texte complet à lire",
          "Des mots-clés",
          "Rien du tout",
          "Des dessins seulement"
        ],
        "answer": 1,
        "why": "Les mots-clés aident à parler sans lire."
      },
      {
        "q": "Quelle phrase est en registre courant ?",
        "options": [
          "J'sais pas trop.",
          "C'est grave nul.",
          "Je ne suis pas d'accord avec cette idée.",
          "Ouais, carrément."
        ],
        "answer": 2,
        "why": "Phrase complète, négation correcte, sans mot familier."
      },
      {
        "q": "Que fait-on dans l'introduction d'un exposé ?",
        "options": [
          "On répond aux questions.",
          "On remercie le public et on part.",
          "On donne tous les détails.",
          "On présente le sujet et on annonce le plan."
        ],
        "answer": 3,
        "why": "L'introduction présente le sujet et le plan."
      },
      {
        "q": "Pour un exposé de 4 minutes avec introduction et conclusion de 30 s chacune et deux parties égales, combien dure chaque partie ?",
        "options": [
          "1 min 30 s",
          "2 min",
          "1 min",
          "45 s"
        ],
        "answer": 0,
        "why": "4 min − 1 min = 3 min ; 3 ÷ 2 = 1 min 30 s."
      },
      {
        "q": "Quel connecteur sert à opposer une idée ?",
        "options": [
          "cependant",
          "de plus",
          "en effet",
          "donc"
        ],
        "answer": 0,
        "why": "Cependant introduit une opposition."
      },
      {
        "q": "Quelle phrase est une bonne accroche ?",
        "options": [
          "Je vais parler.",
          "Saviez-vous que le dodo a disparu en moins d'un siècle ?",
          "Euh… voilà.",
          "C'est mon exposé."
        ],
        "answer": 1,
        "why": "Une question surprenante capte l'attention du public."
      },
      {
        "q": "Exposé de 6 minutes : introduction 1 min, conclusion 1 min, deux parties égales. Combien dure chaque partie ?",
        "options": [
          "3 min",
          "1 min",
          "2 min",
          "4 min"
        ],
        "answer": 2,
        "why": "6 − 1 − 1 = 4 min, à partager en deux : 2 min."
      },
      {
        "q": "Dans un débat, quelle réponse est polie ?",
        "options": [
          "Tu dis n'importe quoi.",
          "C'est nul, ton idée.",
          "Tais-toi, c'est mon tour.",
          "Je comprends ton avis, mais je pense que…"
        ],
        "answer": 3,
        "why": "On reformule ou reconnaît l'avis de l'autre avant de donner le sien."
      },
      {
        "q": "Que contient une conclusion d'exposé ?",
        "options": [
          "le plan détaillé",
          "un résumé, une ouverture et des remerciements",
          "une nouvelle partie",
          "uniquement « merci »"
        ],
        "answer": 1,
        "why": "La conclusion résume, ouvre sur une idée et remercie le public."
      },
      {
        "q": "Dans la structure A-E-C, que signifie le E ?",
        "options": [
          "Exemple",
          "Excuser",
          "Expliquer",
          "Écouter"
        ],
        "answer": 2,
        "why": "Affirmer, Expliquer (l'argument), Concrétiser (l'exemple)."
      }
    ],
    "written": {
      "prompt": "Prépare le plan détaillé et les fiches d'un exposé de 3 minutes intitulé « Un lieu de Maurice que je recommande ». Indique les parties, leur durée, les mots-clés de chaque fiche et les phrases d'introduction et de conclusion que tu diras.",
      "outline": "Plan complet : introduction (sujet + annonce du plan), deux ou trois parties logiques (situation, ce qu'on y voit/fait, pourquoi le recommander), conclusion avec ouverture ; durées totalisant 3 minutes ; fiches en mots-clés et non en phrases ; phrases d'introduction et de conclusion en registre courant ; informations exactes sur le lieu choisi."
    },
    "cards": [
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
      ],
      [
        "Structure A-E-C ?",
        "Affirmer, Expliquer, Concrétiser par un exemple"
      ],
      [
        "Quatre types d'accroche ?",
        "question, chiffre étonnant, anecdote, citation"
      ],
      [
        "Rôle du modérateur ?",
        "donner la parole, gérer le temps, résumer"
      ]
    ],
    "practice": [
      {
        "prompt": "Classe ces connecteurs selon leur rôle (ajouter, expliquer, opposer, conclure) : car, cependant, de plus, ainsi, en effet, pourtant, en outre, donc.",
        "outline": "Ajouter : de plus, en outre. Expliquer : car, en effet. Opposer : cependant, pourtant. Conclure : ainsi, donc. 1 point par connecteur bien classé : /8."
      },
      {
        "prompt": "Débat : « Faut-il interdire les sacs en plastique dans les commerces ? » Prépare deux interventions orales écrites (80 à 100 mots chacune) : une pour, une contre. Chacune doit suivre la structure A-E-C, contenir deux connecteurs logiques et réfuter poliment un argument adverse.",
        "outline": "Barème /16 par paire : structure A-E-C respectée dans chaque intervention (2 × 3) ; deux connecteurs justes dans chacune (2 × 2) ; réfutation polie qui reformule l'autre avis (2 × 2) ; registre courant ou soutenu, sans familier (2). Exemples d'arguments : pour — pollution des lagons, animaux marins ; contre — coût pour les petits commerçants, besoin d'alternatives."
      }
    ]
  },
  {
    "id": "revision-g8-french",
    "grade": 8,
    "title": "Révision de l'année",
    "summary": "Revoir les temps du passé, le conditionnel, les accords, les pronoms relatifs et les principaux types d'écrits de la 8e année.",
    "sections": [
      {
        "title": "Grammaire et conjugaison",
        "body": "**Les temps**\n\n| Temps | Formation | Exemple |\n|---|---|---|\n| Imparfait | radical de *nous* + -ais, -ais, -ait, -ions, -iez, -aient | *nous finiss-ons → je finissais* |\n| Passé composé | avoir/être au présent + participe passé | *elle est partie* |\n| Plus-que-parfait | avoir/être à l'imparfait + participe passé | *elle était partie* |\n| Conditionnel présent | radical du futur + terminaisons de l'imparfait | *je partirais* |\n\n**Les accords du participe passé**\n\n- avec **être** : accord avec le sujet → *Les filles sont arrivées.*\n- avec **avoir** : accord avec le COD placé avant → *Les mangues que nous avons cueillies.*\n\n**Les pronoms relatifs** : *qui* (sujet), *que* (COD), *dont* (complément avec *de*), *où* (lieu, temps).\n\n**Si + imparfait → conditionnel** : *Si j'avais le temps, je lirais davantage.*"
      },
      {
        "title": "Lecture et écriture",
        "body": "**Les types d'écrits de l'année**\n\n| Écrit | À retenir |\n|---|---|\n| **Récit** | schéma narratif en 5 étapes ; imparfait + passé simple ou passé composé |\n| **Description / portrait** | ordre, organisateurs spatiaux, cinq sens, physique et moral |\n| **Lettre de demande** | objet, *Madame, / Monsieur,*, vouvoiement, formule de politesse |\n| **Article** | titre, chapeau, QQOQCP, faits et opinions |\n| **Théâtre** | répliques, didascalies, formes de comique |\n| **Oral** | plan, fiches, registre courant |\n\n**Méthode pour toute rédaction**\n\n1. Lis bien le sujet : **qui écrit, à qui, pour quoi, quelle forme ?**\n2. Fais un **plan** au brouillon (5 minutes).\n3. Rédige en **paragraphes**, avec des **connecteurs**.\n4. **Relis** (5 minutes) : accords sujet-verbe, participes passés, adjectifs, ponctuation.\n\n**Erreurs fréquentes** : *a / à*, *et / est*, *ou / où*, *ces / ses*, *si j'aurais* (✗) → *si j'avais* (✓)."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : identifier les temps**\n\n*« Quand nous sommes arrivés, il pleuvait ; papa avait oublié les parapluies. Si nous avions su, nous serions restés à la maison. »*\n\n| Verbe | Temps | Pourquoi |\n|---|---|---|\n| *sommes arrivés* | passé composé | événement ponctuel |\n| *pleuvait* | imparfait | décor |\n| *avait oublié* | plus-que-parfait | action antérieure |\n| *avions su* | plus-que-parfait (après *si*) | hypothèse sur le passé |\n| *serions restés* | conditionnel passé | conséquence imaginaire dans le passé |\n\n(Le conditionnel **passé** = *avoir/être* au conditionnel + participe : tu le reverras en 9e année.)\n\n**Exemple 2 : corriger un texte**\n\n*« Les mangues que j'ai acheté sont bonnes. Si j'aurais le temps, je ferai un gâteau. C'est le gâteau que ma grand-mère parlait. »*\n\n1. *acheté* → **achetées** (que = les mangues, COD avant).\n2. *Si j'aurais* → **Si j'avais** ; *je ferai* → **je ferais** (si + imparfait → conditionnel).\n3. *que ma grand-mère parlait* → **dont ma grand-mère parlait** (parler de).\n\n**Exemple 3 : analyser un sujet de rédaction**\n\n*« Tu écris au directeur de ton collège pour proposer la création d'un potager. »*\n- **Qui écrit ?** un élève. **À qui ?** le directeur. **Pour quoi ?** proposer et convaincre. **Quelle forme ?** lettre formelle.\n- Donc : mise en page complète, vouvoiement, conditionnel de politesse, arguments (santé, environnement, cours de sciences)."
      },
      {
        "title": "Programme de révision",
        "body": "**Plan sur deux semaines** (30 minutes par jour)\n\n| Jour | Grammaire | Écriture / lecture |\n|---|---|---|\n| 1-2 | imparfait / passé composé | récit court (100 mots) |\n| 3-4 | plus-que-parfait | schéma narratif |\n| 5-6 | accord du participe avec avoir | relecture d'un ancien texte |\n| 7-8 | conditionnel, si + imparfait | lettre de demande |\n| 9-10 | pronoms relatifs | description et portrait |\n| 11-12 | homophones (a/à, et/est, ou/où, ces/ses, son/sont) | article : faits et opinions |\n| 13-14 | sujet complet en temps limité | relecture et correction |\n\n**Homophones : astuces de remplacement**\n\n- **a** / **à** : remplace par *avait* → si ça marche, c'est *a*.\n- **et** / **est** : remplace par *était* → *est*.\n- **son** / **sont** : remplace par *étaient* → *sont*.\n- **ces** / **ses** : *ses* = les siens ; *ces* = ceux-là (on montre).\n- **ou** / **où** : remplace par *ou bien* → *ou*.\n\n**Grille de relecture** : 1) verbes et sujets ; 2) participes passés ; 3) adjectifs ; 4) homophones ; 5) ponctuation et majuscules."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Si + conditionnel** : *si j'aurais* ✗ → *si j'avais* ✓.\n2. **Accord avec avoir oublié** après *que* ou *l'/les* : *les photos que j'ai prises*.\n3. **Que au lieu de dont** : *le livre dont je parle*.\n4. **Mélanger les temps du récit** : passé simple **ou** passé composé, pas les deux.\n5. **Lettre formelle familière** : vouvoiement et formule finale complète.\n6. **Oublier de relire** : garde 5 minutes pour la grille de relecture."
      }
    ],
    "facts": [
      {
        "name": "Plus-que-parfait",
        "note": "Avoir/être à l'imparfait + participe passé : action antérieure à une autre action passée."
      },
      {
        "name": "Conditionnel présent",
        "note": "Radical du futur + -ais, -ais, -ait, -ions, -iez, -aient."
      },
      {
        "name": "Accord avec avoir",
        "note": "Avec le COD seulement s'il est placé avant le verbe."
      },
      {
        "name": "Pronoms relatifs",
        "note": "Qui (sujet), que (COD), dont (de + nom), où (lieu, temps)."
      },
      {
        "name": "Ou / où",
        "note": "Ou = ou bien (choix) ; où = lieu ou temps."
      },
      {
        "name": "Homophones",
        "note": "a = avait ; et ≠ est (était) ; son ≠ sont (étaient) ; ses = les siens, ces = ceux-là."
      }
    ],
    "quiz": [
      {
        "q": "Quel temps est « nous avions fini » ?",
        "options": [
          "Passé composé",
          "Imparfait",
          "Conditionnel",
          "Plus-que-parfait"
        ],
        "answer": 3,
        "why": "Avoir à l'imparfait + participe passé."
      },
      {
        "q": "Complète : Les photos que Ravi a ___ sont floues.",
        "options": [
          "prises",
          "pris",
          "prise",
          "prit"
        ],
        "answer": 0,
        "why": "COD « que » (les photos, féminin pluriel) placé avant : prises."
      },
      {
        "q": "Complète : C'est la ville ___ je suis né.",
        "options": [
          "que",
          "dont",
          "où",
          "qui"
        ],
        "answer": 2,
        "why": "Il s'agit d'un lieu : où."
      },
      {
        "q": "Quelle phrase est correcte ?",
        "options": [
          "Si j'aurais su, je serais venu.",
          "Si je savais, je viendrais.",
          "Si je saurais, je viendrais.",
          "Si je savais, je viendrai."
        ],
        "answer": 1,
        "why": "Si + imparfait, puis conditionnel présent."
      },
      {
        "q": "Complète : Il ___ parti ___ huit heures.",
        "options": [
          "est / à",
          "et / a",
          "est / a",
          "et / à"
        ],
        "answer": 0,
        "why": "Il est (était) parti à (préposition) huit heures."
      },
      {
        "q": "Quel temps est « je viendrais » ?",
        "options": [
          "futur",
          "conditionnel présent",
          "imparfait",
          "plus-que-parfait"
        ],
        "answer": 1,
        "why": "Radical du futur viendr- + terminaison de l'imparfait -ais : conditionnel."
      },
      {
        "q": "Complète : Les enfants ___ partis à la plage.",
        "options": [
          "son",
          "sons",
          "sont",
          "s'ont"
        ],
        "answer": 2,
        "why": "On peut dire « étaient partis » : c'est le verbe être, sont."
      },
      {
        "q": "Complète : La plage ___ nous allons est propre.",
        "options": [
          "que",
          "dont",
          "qui",
          "où"
        ],
        "answer": 3,
        "why": "Aller à un lieu : où."
      },
      {
        "q": "Laquelle de ces phrases contient un plus-que-parfait ?",
        "options": [
          "Elle avait déjà mangé.",
          "Elle mangeait.",
          "Elle a mangé.",
          "Elle mangerait."
        ],
        "answer": 0,
        "why": "Avait (imparfait d'avoir) + participe passé : plus-que-parfait."
      },
      {
        "q": "Dans un portrait, « Il glisse toujours un bonbon dans la main des enfants » sert à…",
        "options": [
          "décrire le décor",
          "montrer son caractère par un geste",
          "donner une opinion",
          "indiquer le lieu"
        ],
        "answer": 1,
        "why": "Un geste habituel montre la générosité sans la nommer."
      }
    ],
    "written": {
      "prompt": "Écris un récit de 200 à 250 mots : « Le jour où nous avons découvert un secret ». Utilise l'imparfait, le passé composé ou le passé simple, au moins deux plus-que-parfaits, une phrase au conditionnel, deux pronoms relatifs différents et un court portrait d'un personnage.",
      "outline": "Récit structuré selon le schéma narratif ; temps du passé bien employés et cohérents ; au moins deux plus-que-parfaits corrects ; un conditionnel correct ; deux pronoms relatifs différents bien choisis ; un portrait (physique et/ou moral) ; accords des participes passés ; ponctuation du dialogue ; 200 à 250 mots."
    },
    "cards": [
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
      ],
      [
        "a ou à : astuce ?",
        "Remplace par avait : si ça marche, c'est a."
      ],
      [
        "son ou sont : astuce ?",
        "Remplace par étaient : si ça marche, c'est sont."
      ],
      [
        "Grille de relecture ?",
        "verbes, participes, adjectifs, homophones, ponctuation"
      ]
    ],
    "practice": [
      {
        "prompt": "Complète avec le bon homophone : a) Il ___ (a/à) faim. b) Je vais ___ (a/à) Curepipe. c) Ils ___ (son/sont) contents. d) Elle range ___ (ses/ces) affaires. e) Tu veux du thé ___ (ou/où) du café ? f) Le ciel ___ (et/est) gris ___ (et/est) lourd.",
        "outline": "a) a b) à c) sont d) ses e) ou f) est / et. 1 point par blanc : /7."
      },
      {
        "prompt": "Écris un texte de 150 à 180 mots : « Une lettre que je n'avais jamais ouverte ». Il doit commencer au passé (imparfait et passé composé), contenir deux plus-que-parfaits, une phrase si + imparfait + conditionnel, deux pronoms relatifs différents (dont un « dont »), et un participe passé avec avoir accordé avec un COD placé avant. Souligne chaque élément.",
        "outline": "Barème /20 : récit cohérent avec situation initiale et événement (4) ; imparfait/passé composé bien employés (3) ; deux plus-que-parfaits justes (2) ; phrase si + imparfait + conditionnel correcte (3) ; deux relatifs dont « dont » bien employé (3) ; participe accordé avec COD avant (2) ; orthographe et homophones (3)."
      }
    ]
  }
];
