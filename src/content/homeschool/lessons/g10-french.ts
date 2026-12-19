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
      },
      {
        title: "Passé composé, présent de narration et passé antérieur",
        body: "**Le passé composé** (*il a parlé, elle est partie*) peut remplacer le passé simple, surtout dans un récit à la 1re personne ou dans un journal intime. Il donne un ton plus **proche de l'oral**. On ne mélange pas les deux : si l'action principale est au passé composé, le décor reste à l'imparfait et l'antériorité au plus-que-parfait.\n\n*Ce matin-là, il **pleuvait**. J'**ai pris** mon parapluie et je **suis sorti**. J'**avais oublié** mes clés.*\n\n**Le présent de narration** rend une scène plus vivante, comme si le lecteur y assistait : *Soudain, la porte **s'ouvre**. Un homme **entre**.* On l'utilise pour un moment fort, puis on revient au passé. Attention : ce changement doit être **voulu** et bien délimité.\n\n**Le passé antérieur** (auxiliaire au passé simple + participe passé) exprime une action achevée **juste avant** une action au passé simple. On le trouve surtout après *quand, lorsque, dès que, après que, aussitôt que* :\n- *Dès qu'il **eut fini** son repas, il **sortit**.*\n- *Lorsqu'elle **fut arrivée**, la fête **commença**.*\n\n**Passés simples à surveiller**\n\n| Infinitif | il / elle | ils / elles |\n|---|---|---|\n| prendre | prit | prirent |\n| mettre | mit | mirent |\n| dire | dit | dirent |\n| pouvoir | put | purent |\n| vouloir | voulut | voulurent |\n| savoir | sut | surent |\n| naître | naquit | naquirent |\n| mourir | mourut | moururent |\n\nLes verbes en **-cer** et **-ger** gardent le son doux : *il commença, il mangea*, mais *ils commencèrent, ils mangèrent*."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 – choisir le temps de chaque verbe.**\nTexte au présent : *« La pluie tombe depuis le matin. Kavi regarde par la fenêtre. Il a promis à sa sœur de l'accompagner au marché. Tout à coup, le téléphone sonne. »*\n\nTransposition au passé (récit écrit) :\n*La pluie **tombait** depuis le matin* (imparfait : décor, durée). *Kavi **regardait** par la fenêtre* (imparfait : action en cours). *Il **avait promis** à sa sœur de l'accompagner* (plus-que-parfait : la promesse est antérieure). *Tout à coup, le téléphone **sonna*** (passé simple : événement soudain, annoncé par « tout à coup »).\n\n**Exemple 2 – repérer et justifier.** Dans *« Quand Mila entra dans la salle, tout le monde dansait ; on avait décoré les murs de guirlandes. »* :\n- *entra* : passé simple, action ponctuelle de premier plan ;\n- *dansait* : imparfait, action en cours au moment où Mila entre ;\n- *avait décoré* : plus-que-parfait, action terminée avant l'entrée de Mila.\n\n**Exemple 3 – corriger un récit mal construit.**\n❌ *Hier, nous partîmes à Grand-Baie. Il faisait beau et nous avons nagé.*\n« Hier » et le registre du texte appellent le passé composé, et on ne mélange pas les deux temps de premier plan :\n✅ *Hier, nous **sommes partis** à Grand-Baie. Il **faisait** beau et nous **avons nagé**.*"
      },
      {
        title: "Common mistakes",
        body: "- **Confondre *-ai* et *-ais*** à la 1re personne : *je parlai* (passé simple) ≠ *je parlais* (imparfait). Remplace par *il* pour vérifier : *il parla* ou *il parlait* ?\n- **Inventer des passés simples** : on écrit *il prit* (et non « il prena »), *il vint* (et non « il venit »), *il mit* (et non « il metta »).\n- **Mettre tout le récit à l'imparfait** : le lecteur ne voit plus les événements. Les actions principales doivent ressortir au passé simple.\n- **Mélanger passé simple et passé composé** dans le même récit pour les actions principales.\n- **Oublier le plus-que-parfait** dans un retour en arrière : *Il retrouva le livre qu'il **avait perdu*** (et non « qu'il perdit »).\n- **Oublier l'accent circonflexe** à *nous parlâmes, vous parlâtes* et à *qu'il fût* (subjonctif imparfait) ; au passé simple, *il fut* n'a **pas** d'accent."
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
      },
      {
        name: "Passé antérieur",
        note: "Auxiliaire au passé simple + participe passé (il eut fini, elle fut partie) ; action juste antérieure à un passé simple, souvent après quand, dès que, lorsque."
      },
      {
        name: "Présent de narration",
        note: "Présent employé dans un récit au passé pour rendre un moment plus vivant."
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
      },
      {
        q: "Quel est le passé simple de « prendre » à la 3e personne du singulier ?",
        options: [
          "il prit",
          "il prena",
          "il prenait",
          "il prenut"
        ],
        answer: 0,
        why: "Prendre fait il prit, ils prirent au passé simple."
      },
      {
        q: "« Dès qu'il ___ son travail, il partit. » Quelle forme convient ?",
        options: [
          "finissait",
          "eut fini",
          "a fini",
          "finira"
        ],
        answer: 1,
        why: "Le passé antérieur marque une action achevée juste avant un passé simple."
      },
      {
        q: "Dans « Il retrouva la bague qu'il ___ la veille », quel temps faut-il ?",
        options: [
          "le passé simple : perdit",
          "l'imparfait : perdait",
          "le plus-que-parfait : avait perdue",
          "le présent : perd"
        ],
        answer: 2,
        why: "La perte a eu lieu avant la découverte : plus-que-parfait (accord avec « qu' » = la bague)."
      },
      {
        q: "Quel est l'effet du présent de narration dans un récit au passé ?",
        options: [
          "Il indique une habitude",
          "Il marque une action future",
          "Il exprime un doute",
          "Il rend la scène plus vivante, comme si on y assistait"
        ],
        answer: 3,
        why: "Le présent de narration actualise l'action et crée un effet de surprise ou d'intensité."
      },
      {
        q: "Quelle phrase est correctement écrite ?",
        options: [
          "Ils commencèrent à chanter.",
          "Ils commençèrent à chanter.",
          "Ils commencairent à chanter.",
          "Ils commencerent à chanter."
        ],
        answer: 0,
        why: "Devant -è, le c reste c ; la cédille n'est utile que devant a, o, u."
      },
      {
        q: "« Le vent soufflait, les vagues ___ contre les rochers. » Quelle forme convient pour la description ?",
        options: [
          "se brisèrent",
          "se brisaient",
          "se sont brisées",
          "se briseront"
        ],
        answer: 1,
        why: "Dans une description au passé, on emploie l'imparfait."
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
      ],
      [
        "Passé simple de « mettre » (ils)",
        "Ils mirent."
      ],
      [
        "Formation du passé antérieur",
        "Avoir/être au passé simple + participe passé : il eut fini."
      ],
      [
        "Je parlai / je parlais : comment choisir ?",
        "Remplace par « il » : il parla (passé simple) ou il parlait (imparfait)."
      ]
    ],
    practice: [
      {
        prompt: "Conjugue les verbes entre parenthèses au temps qui convient (imparfait ou passé simple) et justifie : « Le marché de Port-Louis (être) plein de monde. Les vendeurs (crier) leurs prix. Soudain, Priya (apercevoir) son ancienne maîtresse d'école et (courir) vers elle. »",
        outline: "était (imparfait, décor) [1] ; criaient (imparfait, action en cours / description) [1] ; aperçut (passé simple, action soudaine, cédille) [1] ; courut (passé simple, action de premier plan) [1] ; justifications claires [1]."
      },
      {
        prompt: "Écris la suite d'un récit (150 à 200 mots) qui commence ainsi : « Ce soir-là, l'électricité avait été coupée dans tout le village. » Emploie au moins trois verbes à l'imparfait, quatre au passé simple, deux au plus-que-parfait et un au passé antérieur. Souligne-les et indique le temps de chacun.",
        outline: "Respect de la longueur et de la situation de départ [1]. Imparfait pour le décor/les actions en cours, au moins 3 formes correctes [2]. Passé simple pour les actions principales, au moins 4 formes correctes, dont irrégulières bien formées [2]. Deux plus-que-parfaits exprimant l'antériorité [1]. Un passé antérieur correct après quand/dès que/lorsque [1]. Cohérence des temps (pas de passé composé mêlé au passé simple) [1]. Langue correcte, récit cohérent [2]."
      }
    ]
  },
  {
    id: "subjonctif",
    grade: 10,
    title: "Le subjonctif présent",
    summary: "Former le subjonctif présent et le subjonctif passé, et savoir quand le français les exige.",
    sections: [
      {
        title: "Former le subjonctif",
        body: "Prends le radical de **ils** au présent, enlève **-ent**, ajoute : **-e, -es, -e, -ions, -iez, -ent**.\n\n- ils parl-ent → que je parl**e**\n- ils finiss-ent → que tu finiss**es**\n- ils prenn-ent → qu'il prenn**e** (mais que nous pren**ions**)\n\nIrréguliers à connaître : **être** (que je sois, que nous soyons), **avoir** (que j'aie, qu'il ait), **faire** (que je fasse), **aller** (que j'aille, que nous allions), **pouvoir** (que je puisse), **savoir** (que je sache), **vouloir** (que je veuille)."
      },
      {
        title: "Quand l'utiliser",
        body: "Le subjonctif s'emploie après des expressions de :\n- **volonté** : *Je veux que tu* ***viennes****.*\n- **obligation** : *Il faut que nous* ***partions****.*\n- **sentiment** : *Je suis content qu'il* ***soit*** *là.*\n- **doute** : *Je doute qu'elle* ***puisse*** *venir.*\n- certaines conjonctions : *bien que, pour que, avant que, à condition que*.\n\nAttention : après *penser que* et *croire que* à la forme affirmative, on utilise l'**indicatif** : *Je pense qu'il* ***vient****.*"
      },
      {
        title: "Subjonctif ou indicatif ?",
        body: "Le **subjonctif** présente une action comme **envisagée**, souhaitée, redoutée ou incertaine. L'**indicatif** présente un fait comme **réel** ou certain.\n\n| Subjonctif après… | Indicatif après… |\n|---|---|\n| vouloir que, souhaiter que, exiger que | espérer que (*J'espère qu'il viendra.*) |\n| il faut que, il est nécessaire que | il est certain que, il est sûr que |\n| douter que, ne pas penser que | penser que, croire que (affirmatif) |\n| avoir peur que, regretter que, être heureux que | savoir que, être sûr que |\n| bien que, quoique, pour que, afin que | parce que, puisque, alors que |\n| avant que, jusqu'à ce que, sans que | après que, pendant que, dès que |\n| à condition que, pourvu que | si (*S'il pleut…*) |\n\n**Pièges fréquents**\n- **Espérer que** est suivi de l'**indicatif** : *J'espère que tu **réussiras**.*\n- **Après que** est suivi de l'**indicatif** (*après qu'il **est parti***), contrairement à **avant que** (*avant qu'il **parte***).\n- À la forme **négative ou interrogative**, *penser* et *croire* prennent souvent le subjonctif : *Je ne pense pas qu'il **soit** malade.*\n\n**Le même sujet ? Alors l'infinitif.** Quand les deux verbes ont le même sujet, on n'utilise pas *que* + subjonctif :\n❌ *Je veux que je parte.* ✅ *Je **veux partir**.*\n❌ *Je suis content que je sois là.* ✅ *Je suis content **d'être** là.*\n\n**Formes irrégulières (suite)** : *valoir* → qu'il vaille ; *falloir* → qu'il faille ; *pleuvoir* → qu'il pleuve ; *croire* → que je croie, que nous croyions ; *voir* → que je voie, que nous voyions."
      },
      {
        title: "Le subjonctif passé",
        body: "**Formation** : auxiliaire *avoir* ou *être* au **subjonctif présent** + **participe passé**.\n- *que j'**aie fini***, *qu'il **ait compris***, *que nous **soyons partis***, *qu'elles **soient arrivées***.\n\n**Emploi** : il exprime une action **achevée** (antérieure à l'autre action ou à un moment futur).\n- *Je suis content que tu **aies réussi** ton examen.* (la réussite est déjà faite)\n- *Il faut que vous **ayez terminé** avant midi.* (action achevée avant un moment précis)\n\nComparez :\n- *Je suis heureux que tu **viennes**.* (tu viens maintenant ou bientôt)\n- *Je suis heureux que tu **sois venu**.* (tu es déjà venu)\n\nLes règles d'accord du participe passé sont les mêmes qu'aux autres temps composés : avec *être*, accord avec le sujet (*qu'elles soient parties*)."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 – former le subjonctif pas à pas.** Verbe *écrire*, avec *il faut que nous…*\n1. Présent avec *ils* : *ils écrivent*.\n2. Radical : *écriv-*.\n3. Terminaison de *nous* : *-ions* → *il faut que nous **écrivions***.\n\n**Exemple 2 – choisir le mode et justifier.**\n- *Bien que Ravi (être) fatigué, il continue.* → ***soit*** : *bien que* exige le subjonctif.\n- *J'espère que vous (venir) samedi.* → ***viendrez*** : *espérer que* prend l'indicatif.\n- *Je doute que le bateau (pouvoir) sortir du lagon.* → ***puisse*** : le doute appelle le subjonctif.\n- *Après que la pluie (cesser), nous sommes sortis.* → ***a cessé*** (ou *eut cessé*) : *après que* prend l'indicatif.\n\n**Exemple 3 – paragraphe modèle (conseils à un ami).**\n*Pour que tu **réussisses** tes examens, il faut que tu **fasses** un planning dès maintenant. Je souhaite que tu **prennes** aussi le temps de dormir, bien que les révisions **soient** longues. Avant que tu **ailles** au lit, relis tes fiches : il est important que ta mémoire **puisse** travailler pendant la nuit.*\nSix subjonctifs, six déclencheurs différents : *pour que, il faut que, je souhaite que, bien que, avant que, il est important que*."
      },
      {
        title: "Common mistakes",
        body: "- **« Il faut que tu fais »** ❌ → *il faut que tu **fasses*** ✅. Les verbes irréguliers (faire, aller, être, avoir, pouvoir, savoir, vouloir) ont un radical spécial.\n- **Oublier le *i* de *nous* et *vous*** : *que nous voy**i**ons, que vous croy**i**ez, que nous travaill**i**ons*.\n- **Mettre le subjonctif après *espérer que*** : on écrit *j'espère qu'il **vient** / **viendra***.\n- **Confondre *après que* et *avant que*** : *avant que* + subjonctif, *après que* + indicatif.\n- **Écrire *que je soit*** ❌ : *que je **sois**, que tu **sois**, qu'il **soit*** ; et *que j'**aie*** (avec *e*), *qu'il **ait*** (avec *t*).\n- **Garder *que* avec le même sujet** : *je veux partir*, et non « je veux que je parte »."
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
      },
      {
        name: "Subjonctif passé",
        note: "Avoir/être au subjonctif présent + participe passé : que j'aie fini, qu'elle soit partie ; action achevée."
      },
      {
        name: "Espérer que / après que",
        note: "Suivis de l'indicatif : j'espère qu'il viendra ; après qu'il est parti."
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
      },
      {
        q: "Complète : « J'espère que tu ___ (venir) à la fête. »",
        options: [
          "viennes",
          "sois venu",
          "viendras",
          "venais"
        ],
        answer: 2,
        why: "Espérer que est suivi de l'indicatif."
      },
      {
        q: "Quel est le subjonctif présent de « voir » avec « nous » ?",
        options: [
          "que nous voyons",
          "que nous verrons",
          "que nous voions",
          "que nous voyions"
        ],
        answer: 3,
        why: "Au subjonctif, nous prend -ions : que nous voyions."
      },
      {
        q: "Complète : « Je suis heureux que tu ___ ton examen hier. »",
        options: [
          "aies réussi",
          "réussisses",
          "as réussi",
          "réussiras"
        ],
        answer: 0,
        why: "Action achevée après une expression de sentiment : subjonctif passé."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: [
          "Je veux que je parte tôt.",
          "Je veux partir tôt.",
          "Je veux que je pars tôt.",
          "Je veux de partir tôt."
        ],
        answer: 1,
        why: "Avec le même sujet, on emploie l'infinitif."
      },
      {
        q: "Complète : « Après qu'elle ___ (partir), nous avons rangé la salle. »",
        options: [
          "soit partie",
          "parte",
          "est partie",
          "partirait"
        ],
        answer: 2,
        why: "Après que est suivi de l'indicatif."
      },
      {
        q: "Quelle conjonction est suivie du subjonctif ?",
        options: [
          "parce que",
          "pendant que",
          "puisque",
          "afin que"
        ],
        answer: 3,
        why: "Afin que exprime le but, toujours suivi du subjonctif."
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
      ],
      [
        "Subjonctif de « faire » (que je)",
        "Que je fasse."
      ],
      [
        "Formation du subjonctif passé",
        "Avoir/être au subjonctif + participe passé : que j'aie fini."
      ],
      [
        "Espérer que + ?",
        "L'indicatif : j'espère qu'il viendra."
      ]
    ],
    practice: [
      {
        prompt: "Mets les verbes entre parenthèses au subjonctif présent : (a) Il faut que nous (aller) à la bibliothèque. (b) Je veux que tu (savoir) la vérité. (c) Bien qu'il (avoir) peu de temps, il nous aide. (d) Ma mère souhaite que je (être) prudent. (e) Il est important que vous (prendre) vos médicaments.",
        outline: "(a) allions (b) saches (c) ait (d) sois (e) preniez. Un point par forme correcte, orthographe comprise [5]."
      },
      {
        prompt: "Rédige un paragraphe de 120 à 150 mots dans lequel tu donnes ton avis sur un projet de ta ville (par exemple, un nouveau jardin public). Emploie : trois subjonctifs présents après des déclencheurs différents, un subjonctif passé, une construction avec « espérer que » + indicatif et une construction à l'infinitif (même sujet). Souligne les verbes concernés.",
        outline: "Thème et longueur respectés, avis clair [1]. Trois subjonctifs présents corrects, déclencheurs variés [3]. Un subjonctif passé correct (auxiliaire + participe, accord) [1]. Espérer que + indicatif [1]. Infinitif avec le même sujet (je veux/souhaite + infinitif) [1]. Correction de la langue et cohérence [3]."
      }
    ]
  },
  {
    id: "lettre-formelle",
    grade: 10,
    title: "La lettre formelle",
    summary: "Rédiger une lettre formelle en français : présentation, formules d'usage, registre et différents types de lettres.",
    sections: [
      {
        title: "La présentation",
        body: "- **En haut à gauche** : tes nom et adresse.\n- **À droite** : le nom et l'adresse du destinataire, puis le lieu et la date (*Port-Louis, le 5 juin 2027*).\n- **Objet** : le sujet de la lettre (*Objet : demande de stage*).\n- **Formule d'appel** : *Madame, Monsieur,*\n- **Corps** : introduction (pourquoi tu écris), développement, conclusion.\n- **Formule de politesse** puis signature."
      },
      {
        title: "Les formules utiles",
        body: "- Commencer : *Je me permets de vous écrire afin de... / Suite à votre annonce parue dans...*\n- Demander : *Je vous serais reconnaissant(e) de bien vouloir...*\n- Conclure : *Dans l'attente de votre réponse,*\n- Formule de politesse : *je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.*\n\nRegistre **soutenu** : vouvoiement, pas d'abréviations, phrases complètes, conditionnel de politesse (*je souhaiterais, pourriez-vous*)."
      },
      {
        title: "Les types de lettres formelles",
        body: "À l'examen, on te demande surtout trois types de lettres. Chacune a un **but** précis et un **plan** adapté.\n\n| Type | But | Plan du corps de la lettre |\n|---|---|---|\n| **lettre de demande** | obtenir une information, un stage, une autorisation | 1. qui tu es et pourquoi tu écris ; 2. ce que tu demandes, avec précision ; 3. tes motivations ou disponibilités |\n| **lettre de réclamation** | se plaindre d'un problème et obtenir réparation | 1. les faits (date, lieu, achat) ; 2. le problème et ses conséquences ; 3. ce que tu attends (remboursement, échange, excuses) |\n| **lettre de candidature (motivation)** | obtenir un emploi ou une place | 1. le poste et où tu l'as vu ; 2. tes qualités et ton expérience ; 3. ce que tu apporteras ; demande d'entretien |\n\n**Le ton** reste toujours **poli et mesuré**, même dans une réclamation. On exprime son mécontentement avec des formules fermes mais courtoises :\n- *J'ai le regret de vous informer que…*\n- *Je me vois dans l'obligation de vous signaler que…*\n- *Je vous serais obligé(e) de bien vouloir procéder au remboursement de…*\n\n**Les connecteurs** structurent la lettre : *tout d'abord, de plus, par ailleurs, en effet, c'est pourquoi, enfin*.\n\n**La formule de politesse doit reprendre la formule d'appel** : si tu as écrit *Monsieur le Directeur,*, termine par *…l'expression de mes salutations distinguées* en reprenant *Monsieur le Directeur*. Variantes acceptées :\n- *Je vous prie d'agréer, Madame, Monsieur, l'expression de mes sentiments respectueux.*\n- *Veuillez agréer, Monsieur le Directeur, mes salutations distinguées.*"
      },
      {
        title: "Worked examples",
        body: "**Lettre modèle annotée (réclamation)**\n\n> Leena Ramdoo\n> 12, rue des Flamboyants\n> Rose-Hill\n>\n> Service clientèle\n> Magasin Électro-Plus\n> Port-Louis\n>\n> Rose-Hill, le 3 mars 2027\n>\n> **Objet** : réclamation concernant un ventilateur défectueux\n>\n> Madame, Monsieur,\n>\n> Le 20 février dernier, j'ai acheté dans votre magasin un ventilateur de plafond, comme l'atteste le reçu ci-joint. **J'ai le regret de vous informer** que l'appareil a cessé de fonctionner au bout d'une semaine.\n>\n> **En effet**, le moteur fait un bruit inquiétant puis s'arrête. **De plus**, lorsque je me suis présentée au magasin, aucun vendeur n'a pu m'aider.\n>\n> **C'est pourquoi je vous serais reconnaissante de bien vouloir** procéder à l'échange de cet appareil, qui est encore sous garantie.\n>\n> **Dans l'attente de votre réponse**, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.\n>\n> Leena Ramdoo\n\n**Pourquoi elle est réussie :**\n- présentation complète (expéditeur, destinataire, lieu et date, objet) ;\n- trois paragraphes : les **faits**, le **problème**, la **demande** ;\n- vouvoiement, conditionnel de politesse, connecteurs logiques ;\n- la formule de politesse reprend exactement *Madame, Monsieur*.\n\n**Transformer une phrase familière en phrase formelle :**\n- ❌ *Je veux un stage chez vous.* → ✅ *Je souhaiterais effectuer un stage au sein de votre établissement.*\n- ❌ *Répondez vite, svp.* → ✅ *Je vous remercie par avance de la réponse que vous voudrez bien m'accorder.*"
      },
      {
        title: "Common mistakes",
        body: "- **Tutoyer ou mélanger *tu* et *vous*** : dans une lettre formelle, le **vouvoiement** est obligatoire du début à la fin.\n- **Commencer par *Cher Monsieur*** quand on ne connaît pas la personne : écris *Madame, Monsieur,* ou le titre (*Monsieur le Directeur,*).\n- **Oublier l'objet** ou le placer après la formule d'appel.\n- **Une formule de politesse incomplète** comme *Salutations* ou *Bisous* : il faut la formule entière.\n- **Abréviations et langage SMS** : *svp, stp, mr, bcp* sont interdits ; écris *s'il vous plaît, Monsieur, beaucoup*.\n- **Écrire un seul bloc** : fais au moins trois paragraphes, chacun avec une idée."
      },
      {
        title: "Exam tips",
        body: "- Lis la consigne et repère : **qui écrit**, **à qui**, **pourquoi**, et le **nombre de mots** demandé.\n- Respecte la longueur (souvent 150 à 200 mots) ; les adresses et formules ne comptent généralement pas beaucoup, c'est le **corps** de la lettre qui est évalué.\n- Prépare en deux minutes un plan de trois paragraphes et une liste de connecteurs.\n- Garde cinq minutes pour relire : accords, accents, vouvoiement, formule de politesse."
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
      },
      {
        name: "Plan d'une lettre de réclamation",
        note: "Les faits (date, achat) ; le problème et ses conséquences ; la demande (échange, remboursement)."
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
      },
      {
        q: "Quelle formule convient pour exprimer poliment un problème dans une réclamation ?",
        options: [
          "J'ai le regret de vous informer que…",
          "Franchement, c'est nul…",
          "Tu dois savoir que…",
          "Salut, je voulais te dire que…"
        ],
        answer: 0,
        why: "Le registre soutenu reste poli même pour se plaindre."
      },
      {
        q: "Si la lettre commence par « Monsieur le Directeur, », la formule de politesse doit :",
        options: [
          "dire « Cher ami »",
          "reprendre « Monsieur le Directeur »",
          "ne pas contenir de nom",
          "commencer par « Bisous »"
        ],
        answer: 1,
        why: "La formule de politesse reprend la formule d'appel."
      },
      {
        q: "Quelle abréviation est acceptable dans une lettre formelle ?",
        options: [
          "svp",
          "bcp",
          "Aucune",
          "stp"
        ],
        answer: 2,
        why: "On n'abrège pas dans une lettre formelle ; on écrit les mots en entier."
      },
      {
        q: "Quel est le but d'une lettre de candidature ?",
        options: [
          "Se plaindre d'un service",
          "Remercier un ami",
          "Inviter quelqu'un à une fête",
          "Obtenir un emploi ou une place"
        ],
        answer: 3,
        why: "On y présente ses qualités pour obtenir un poste ou une place."
      },
      {
        q: "Quel connecteur introduit une conséquence ?",
        options: [
          "c'est pourquoi",
          "tout d'abord",
          "par ailleurs",
          "en effet"
        ],
        answer: 0,
        why: "« C'est pourquoi » annonce une conséquence."
      },
      {
        q: "Quelle phrase appartient au registre soutenu ?",
        options: [
          "Je veux un stage chez vous.",
          "Je souhaiterais effectuer un stage au sein de votre établissement.",
          "Donnez-moi un stage.",
          "Un stage, ça serait cool."
        ],
        answer: 1,
        why: "Conditionnel de politesse et vocabulaire précis : registre soutenu."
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
      ],
      [
        "Trois types de lettres formelles",
        "Demande, réclamation, candidature."
      ],
      [
        "Formule pour se plaindre poliment",
        "J'ai le regret de vous informer que…"
      ],
      [
        "Combien de paragraphes au minimum ?",
        "Trois : une idée par paragraphe."
      ]
    ],
    practice: [
      {
        prompt: "Transforme ces phrases familières en phrases d'une lettre formelle : (a) Je veux des infos sur vos cours. (b) Envoyez-moi la brochure. (c) Merci d'avance. (d) Salut.",
        outline: "(a) Je souhaiterais obtenir des renseignements sur vos cours [1]. (b) Pourriez-vous m'envoyer votre brochure ? / Je vous serais reconnaissant(e) de bien vouloir m'envoyer… [1]. (c) Je vous remercie par avance de votre attention [1]. (d) Formule de politesse complète : Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées [2]."
      },
      {
        prompt: "Tu as réservé une excursion en catamaran vers l'île aux Cerfs, mais le bateau est parti avec deux heures de retard et le déjeuner promis n'a pas été servi. Écris une lettre de réclamation (180 à 220 mots) au responsable de l'agence pour exposer les faits et demander un dédommagement.",
        outline: "Présentation complète : expéditeur, destinataire, lieu et date, objet [2]. Formule d'appel correcte [1]. Paragraphe 1 : les faits (date, réservation, prix éventuel) [1]. Paragraphe 2 : les problèmes (retard, repas) et leurs conséquences [2]. Paragraphe 3 : demande précise (remboursement partiel, avoir) formulée poliment au conditionnel [1]. Formule de politesse complète qui reprend la formule d'appel [1]. Registre soutenu, vouvoiement constant, connecteurs [1]. Langue correcte [1]."
      }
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
      },
      {
        title: "Sens propre, sens figuré, connotations et paronymes",
        body: "**Sens propre et sens figuré.** Un mot a un **sens propre** (le sens premier, concret) et souvent un **sens figuré** (un sens imagé).\n- *Une **tempête** a frappé l'île.* (sens propre : vent violent)\n- *Sa proposition a déclenché une **tempête** de protestations.* (sens figuré : grande agitation)\n- *Il a un cœur de **pierre**.* (figuré : il est insensible)\n\n**Dénotation et connotation.** La **dénotation** est le sens de base du mot ; la **connotation** est ce qu'il suggère en plus (une valeur positive ou négative).\n- *une demeure* (connotation positive : grande, élégante) / *un taudis* (négative : sale, misérable) / *une maison* (neutre).\n- *mince, svelte* (positifs) / *maigre, squelettique* (négatifs).\nChoisir un mot, c'est donc aussi choisir un **jugement**.\n\n**Les paronymes** sont des mots presque identiques, faciles à confondre :\n\n| Paronyme 1 | Paronyme 2 |\n|---|---|\n| **éminent** (remarquable) | **imminent** (qui va arriver très bientôt) |\n| **allusion** (référence discrète) | **illusion** (fausse apparence) |\n| **effraction** (entrée par force) | **infraction** (violation d'une loi) |\n| **conjecture** (supposition) | **conjoncture** (situation du moment) |\n| **affliger** (attrister) | **infliger** (imposer une peine) |\n\n**Les homonymes** se prononcent pareil mais ont un sens et souvent une orthographe différents : *vers, verre, vert, ver* ; *mer, mère, maire*.\n\n**Enrichir ses adjectifs et ses adverbes.** Remplace *très bien, très grand, très beau* par des mots plus forts : *excellent, immense, splendide* ; et *beaucoup* par *considérablement, énormément*."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 – amélioration d'un paragraphe.**\nTexte de départ : *« Il y avait beaucoup de gens à la plage. On a fait un pique-nique. C'était bien. Mon père a dit qu'il fallait partir. »*\n\nVersion améliorée : *« Une foule nombreuse **se pressait** sur la plage de Pereybère. Nous **avons partagé** un pique-nique **savoureux** à l'ombre des filaos. La journée fut **délicieuse**. Vers dix-sept heures, mon père **annonça** qu'il était temps de partir. »*\n\nCe qui a changé :\n- *il y avait beaucoup de gens* → *une foule nombreuse se pressait* (verbe précis) ;\n- *on a fait* → *nous avons partagé* (registre courant, verbe précis) ;\n- *c'était bien* → *fut délicieuse* (adjectif expressif) ;\n- *a dit* → *annonça* (verbe de parole précis).\n\n**Exemple 2 – former une famille de mots.** À partir de *pêche* : *pêcher, pêcheur, pêcheuse, pêcherie, repêcher*. Attention à l'homonyme *pécher* (commettre une faute) → *pécheur*.\n\n**Exemple 3 – sens propre ou figuré ?**\n- *Le volcan a **éteint** sa colère depuis longtemps.* → figuré (personnification) ;\n- *Il a **éteint** la lumière.* → propre.\n\n**Exemple 4 – connotations.** Pour décrire un vieil homme avec sympathie, on choisira *un vieillard au visage **ridé** et **bienveillant*** ; pour le rendre inquiétant, *un vieillard **décharné** au regard **sournois***."
      },
      {
        title: "Common mistakes",
        body: "- **Choisir un synonyme sans vérifier le sens exact** : *contempler une émission de télévision* sonne faux ; *regarder* convient mieux.\n- **Répéter le même mot** dans deux phrases qui se suivent : remplace-le par un synonyme, un pronom ou une périphrase (*Port-Louis* → *la capitale*).\n- **Confondre les paronymes** : *une **infraction** au code de la route*, mais *un cambriolage avec **effraction***.\n- **Mélanger les registres** : un mot familier (*super, trop cool, bosser*) dans une rédaction fait perdre des points.\n- **Abuser des mots savants** qu'on ne maîtrise pas : mieux vaut un mot simple et juste qu'un mot rare mal employé.\n- **Oublier l'accent** qui change le sens : *pêcher* (attraper des poissons) / *pécher* (commettre une faute) ; *sur* / *sûr*."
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
      },
      {
        name: "Sens propre / sens figuré",
        note: "Le sens propre est le sens concret et premier ; le sens figuré est un sens imagé (un cœur de pierre)."
      },
      {
        name: "Paronymes",
        note: "Mots presque identiques à ne pas confondre : éminent / imminent, effraction / infraction, allusion / illusion."
      },
      {
        name: "Connotation",
        note: "Valeur positive ou négative qu'un mot suggère en plus de son sens de base (demeure / taudis)."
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
      },
      {
        q: "Dans « un cœur de pierre », le mot « pierre » est employé :",
        options: [
          "au sens propre",
          "dans un registre familier",
          "au sens figuré",
          "comme paronyme"
        ],
        answer: 2,
        why: "Le cœur n'est pas réellement en pierre : c'est un sens imagé."
      },
      {
        q: "Quel mot complète : « Le départ du bateau est ___ : il part dans cinq minutes. » ?",
        options: [
          "éminent",
          "évident",
          "émanant",
          "imminent"
        ],
        answer: 3,
        why: "Imminent signifie « qui va arriver très bientôt »."
      },
      {
        q: "Quel mot a une connotation négative ?",
        options: [
          "un taudis",
          "une demeure",
          "une villa",
          "un foyer"
        ],
        answer: 0,
        why: "Taudis désigne un logement misérable et sale."
      },
      {
        q: "Quel verbe de parole est le plus précis pour « dire en criant » ?",
        options: [
          "murmurer",
          "hurler",
          "chuchoter",
          "confier"
        ],
        answer: 1,
        why: "Hurler, c'est dire en criant très fort."
      },
      {
        q: "Quel mot appartient à la famille de « pêche » (attraper des poissons) ?",
        options: [
          "pécheur",
          "péché",
          "repêcher",
          "empêcher"
        ],
        answer: 2,
        why: "Repêcher est formé sur pêcher ; pécheur et péché viennent de pécher."
      },
      {
        q: "Quelle phrase emploie correctement « infraction » ?",
        options: [
          "Les voleurs sont entrés par infraction.",
          "Il a fait une infraction de sa jambe.",
          "C'est une infraction de l'esprit.",
          "Rouler sans casque est une infraction."
        ],
        answer: 3,
        why: "Une infraction est une violation de la loi ou d'un règlement."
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
      ],
      [
        "Paronyme de « effraction »",
        "Infraction (violation d'une loi)."
      ],
      [
        "Connotation",
        "Ce qu'un mot suggère en plus de son sens : valeur positive ou négative."
      ],
      [
        "Remplacer « c'était bien »",
        "C'était agréable, délicieux, passionnant, réussi… selon le contexte."
      ]
    ],
    practice: [
      {
        prompt: "Remplace le verbe « faire » par un verbe plus précis : (a) faire une maison (b) faire une erreur (c) faire un exercice (d) faire une promenade (e) faire peur.",
        outline: "(a) construire / bâtir (b) commettre (c) effectuer / résoudre (d) se promener / effectuer (e) effrayer / inspirer de la peur. Un point par réponse juste [5]."
      },
      {
        prompt: "Décris en 120 à 150 mots le marché de Port-Louis un samedi matin, deux fois de suite : d'abord avec des mots à connotation positive (un lieu joyeux et accueillant), puis avec des mots à connotation négative (un lieu bruyant et étouffant). Souligne au moins cinq mots dont la connotation change d'une version à l'autre.",
        outline: "Deux versions cohérentes décrivant le même lieu [2]. Version 1 : vocabulaire mélioratif (animé, coloré, parfumé, chaleureux…) [2]. Version 2 : vocabulaire péjoratif (bruyant, étouffant, crasseux, bousculade…) [2]. Au moins cinq paires de mots soulignées dont la connotation s'oppose [2]. Registre courant, vocabulaire précis, langue correcte [2]."
      }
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
      },
      {
        title: "Types de questions, inférences et vocabulaire en contexte",
        body: "Une épreuve de compréhension mélange plusieurs types de questions. Reconnaître le type de question aide à bien répondre.\n\n| Type de question | Exemple de consigne | Ce qu'on attend |\n|---|---|---|\n| **repérage** | *Relevez deux mots qui…* | citer exactement le texte, entre guillemets |\n| **reformulation** | *Expliquez avec vos propres mots…* | **ne pas** recopier ; dire la même idée autrement |\n| **inférence** | *Que peut-on deviner de… ?* | déduire ce qui n'est pas dit, puis justifier |\n| **vocabulaire** | *Que signifie « … » dans ce texte ?* | donner le sens **dans le contexte**, par un synonyme ou une périphrase |\n| **interprétation** | *Quel est l'effet de… ?* | expliquer l'impression produite sur le lecteur |\n\n**L'inférence** consiste à lire « entre les lignes ». *Grand-mère posa la lettre, retira ses lunettes et resta longtemps silencieuse, les yeux fixés sur la mer.* Le texte ne dit pas qu'elle est triste ou bouleversée, mais ses gestes (silence, regard fixe) **le suggèrent**.\n\n**Le vocabulaire en contexte.** Un mot peut avoir plusieurs sens ; c'est la phrase qui choisit. *La foule **gagna** la place* : ici *gagner* signifie *atteindre*, et non *remporter*. Pour trouver le sens : relis la phrase, propose un synonyme, vérifie qu'il fonctionne dans la phrase.\n\n**Les indices du ton et de l'atmosphère** : le champ lexical, les adjectifs, la longueur des phrases (phrases courtes = tension), la ponctuation (exclamations = émotion forte ; points de suspension = hésitation ou suspense), les figures de style.\n\n**Les temps du texte** donnent aussi des informations : l'imparfait installe le décor, le passé simple fait avancer l'action, un passage au présent rend un moment plus vivant."
      },
      {
        title: "Worked examples",
        body: "**Extrait :** *« Le car s'arrêta enfin à Chamarel. Anjali descendit la première, serrant contre elle son vieux cartable. Autour d'elle, les autres élèves riaient, se bousculaient, criaient le nom des cascades. Elle, elle se taisait. C'était la première sortie qu'elle faisait depuis l'arrivée de sa famille dans l'île, et personne encore ne connaissait son prénom. »*\n\n**Question 1 : Quel est le point de vue ? Justifiez.**\n*Réponse modèle :* Le récit est écrit à la 3e personne et suit **le point de vue interne** d'Anjali : on sait ce qu'elle ressent et ce qu'elle sait, mais pas les pensées des autres élèves. Par exemple, on apprend que « personne encore ne connaissait son prénom », ce qu'elle ressent comme une solitude.\n\n**Question 2 : Montrez que le personnage se sent isolé. (2 points)**\n*Réponse modèle :* Anjali se sent isolée. D'une part, le texte oppose le groupe et la jeune fille : les autres « riaient, se bousculaient, criaient », tandis qu'« elle, elle se taisait ». D'autre part, elle vient d'arriver dans l'île et « personne encore ne connaissait son prénom » : elle n'a pas encore d'amis.\n\n**Question 3 : Expliquez le geste « serrant contre elle son vieux cartable ».**\n*Réponse modèle :* Ce geste suggère qu'Anjali a besoin de se rassurer : elle s'accroche à un objet familier, comme pour se protéger dans un lieu et un groupe qu'elle ne connaît pas. C'est une **inférence** : le texte ne dit pas qu'elle a peur, il le **montre**.\n\n**Ce qui rend ces réponses réussies :** phrase complète qui reprend la question, citation courte entre guillemets, explication qui relie la citation à l'idée."
      },
      {
        title: "Common mistakes",
        body: "- **Recopier une longue partie du texte** au lieu de choisir une citation courte et précise.\n- **Citer sans expliquer** : une citation seule ne prouve rien ; il faut dire **ce qu'elle montre**.\n- **Répondre par un seul mot** (« Triste. ») : fais une phrase complète qui reprend les termes de la question.\n- **Confondre l'auteur et le narrateur** : l'auteur écrit le livre ; le narrateur raconte l'histoire.\n- **Donner le sens du dictionnaire** sans tenir compte du contexte dans une question de vocabulaire.\n- **Inventer** des éléments qui ne sont pas dans le texte : une inférence doit toujours s'appuyer sur un indice précis."
      },
      {
        title: "Exam tips",
        body: "- Lis le texte **deux fois** : une fois pour comprendre l'histoire, une fois avec les questions en tête.\n- Regarde le **nombre de points** : une question sur 2 points demande souvent **deux** idées ou deux citations.\n- Souligne au crayon les mots qui répondent pendant la lecture.\n- Respecte la consigne : *relevez* = citer ; *expliquez avec vos propres mots* = ne pas citer.\n- Garde du temps pour vérifier l'orthographe : les fautes dans les réponses peuvent coûter des points de langue."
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
      },
      {
        name: "Inférence",
        note: "Déduire ce que le texte suggère sans le dire, à partir d'indices précis (gestes, mots, ponctuation)."
      },
      {
        name: "Vocabulaire en contexte",
        note: "Donner le sens qu'un mot a dans la phrase du texte, en vérifiant qu'un synonyme fonctionne à sa place."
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
      },
      {
        q: "Que demande la consigne « Expliquez avec vos propres mots » ?",
        options: [
          "Reformuler l'idée sans recopier le texte",
          "Recopier la phrase exacte",
          "Donner une citation entre guillemets",
          "Répondre par oui ou non"
        ],
        answer: 0,
        why: "Il faut montrer qu'on a compris en reformulant."
      },
      {
        q: "« Elle se taisait, les yeux baissés, les mains tremblantes. » Que peut-on inférer ?",
        options: [
          "Elle est joyeuse",
          "Elle est intimidée ou inquiète",
          "Elle est en colère contre tout le monde",
          "Elle s'ennuie"
        ],
        answer: 1,
        why: "Le silence, le regard baissé et les mains tremblantes suggèrent la gêne ou la peur."
      },
      {
        q: "Dans « La foule gagna la place du marché », que signifie « gagna » ?",
        options: [
          "remporta",
          "obtint de l'argent",
          "atteignit",
          "convainquit"
        ],
        answer: 2,
        why: "Dans ce contexte, gagner un lieu, c'est l'atteindre."
      },
      {
        q: "Quel est souvent l'effet d'une suite de phrases très courtes ?",
        options: [
          "Elle ralentit le récit",
          "Elle rend le texte comique",
          "Elle exprime le calme",
          "Elle crée de la tension ou de la rapidité"
        ],
        answer: 3,
        why: "Les phrases brèves accélèrent le rythme et créent du suspense."
      },
      {
        q: "Qui raconte l'histoire dans un récit ?",
        options: [
          "le narrateur",
          "l'auteur",
          "le lecteur",
          "l'éditeur"
        ],
        answer: 0,
        why: "Le narrateur est la voix qui raconte ; il ne se confond pas forcément avec l'auteur."
      },
      {
        q: "Une question vaut 2 points et demande de justifier. Que faut-il en général ?",
        options: [
          "Un seul mot",
          "Deux idées ou deux citations expliquées",
          "Recopier tout le paragraphe",
          "Une question en retour"
        ],
        answer: 1,
        why: "Le nombre de points indique souvent le nombre d'éléments attendus."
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
      ],
      [
        "Inférence",
        "Déduire ce que le texte suggère à partir d'indices."
      ],
      [
        "« Relevez » signifie…",
        "Citer exactement des mots du texte, entre guillemets."
      ],
      [
        "Effet des points de suspension",
        "Hésitation, sous-entendu ou suspense."
      ]
    ],
    practice: [
      {
        prompt: "Lis : « Le vieux pêcheur regardait l'horizon. Depuis trois jours, aucun bateau n'était rentré. Il ne mangeait plus, ne parlait plus. » (a) Relevez deux indices qui montrent l'inquiétude du pêcheur. (b) Quel est le temps dominant ? Pourquoi ?",
        outline: "(a) « aucun bateau n'était rentré » ; « Il ne mangeait plus, ne parlait plus » (ou « regardait l'horizon ») — deux citations [2] expliquées brièvement [1]. (b) L'imparfait [1] : il décrit une situation qui dure / l'état du personnage [1]."
      },
      {
        prompt: "Lis cet extrait : « Quand le cyclone fut passé, Mila sortit sur la véranda. Le jardin n'existait plus. Les bananiers gisaient comme des soldats vaincus ; le manguier de son grand-père, celui qui avait vu naître trois générations, s'était couché en travers du chemin. Elle ne pleura pas. Elle alla chercher une pelle. » (a) Relevez une comparaison et expliquez son effet. (b) Expliquez avec vos propres mots ce que représente le manguier pour la famille. (c) Que révèlent les deux dernières phrases sur le caractère de Mila ? Justifiez. (d) Quel est l'effet des phrases courtes à la fin ?",
        outline: "(a) « gisaient comme des soldats vaincus » [1] : donne une image de défaite, de bataille perdue contre le cyclone ; ton tragique [1]. (b) Reformulation : un arbre très ancien, symbole de la mémoire et de l'histoire familiale [2]. (c) Courage, force de caractère, sens pratique : au lieu de pleurer, elle agit [1] ; citation « Elle ne pleura pas. Elle alla chercher une pelle. » [1]. (d) Rythme sec qui marque la détermination / une décision ferme, crée un contraste avec la description qui précède [2]. Expression correcte, phrases complètes [2]."
      }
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
      },
      {
        title: "Réussir le début et la fin",
        body: "**L'incipit (le début)** doit accrocher le lecteur dès la première phrase. Plusieurs techniques :\n\n| Technique | Exemple |\n|---|---|\n| commencer **au cœur de l'action** | *Le moteur toussa deux fois, puis se tut.* |\n| commencer par une **réplique** | *« Ne regarde surtout pas en bas ! » cria Ravi.* |\n| commencer par une **description** qui installe l'atmosphère | *Une brume épaisse noyait les champs de cannes.* |\n| commencer par une **question** ou une phrase mystérieuse | *Personne n'aurait dû ouvrir cette boîte.* |\n\nÉvite les débuts plats comme *« Un jour, je me suis réveillé et j'ai pris mon petit déjeuner. »*\n\n**Le dénouement et la situation finale** doivent résoudre le problème posé par l'élément perturbateur. Une bonne fin peut :\n- montrer ce que le personnage a **appris** ou comment il a **changé** ;\n- revenir à une image du début (**structure en boucle**) ;\n- laisser une **chute** surprenante, mais logique.\n\nÉvite la fin « *… et je me suis réveillé : ce n'était qu'un rêve* », qui annule toute l'histoire.\n\n**Le rythme du récit** : alterne les passages rapides (une suite d'actions au passé simple, phrases courtes) et les pauses (description, pensées du personnage). Au moment le plus tendu, les phrases raccourcissent.\n\n**Les cinq sens dans la description** : la vue, mais aussi l'**ouïe** (*le grondement des vagues*), l'**odorat** (*l'odeur sucrée de la mélasse*), le **toucher** (*le sable brûlant sous ses pieds*) et le **goût** (*le sel sur ses lèvres*). Une description qui utilise trois sens devient vivante."
      },
      {
        title: "Worked examples",
        body: "**Paragraphe modèle (sujet : « Ce jour-là, la mer était différente. »)**\n\n> *Ce jour-là, la mer était différente. Le lagon de Grand-Gaube, d'habitude turquoise et paisible, avait pris une couleur de plomb. Pas un souffle ne ridait sa surface ; les oiseaux s'étaient tus. Une odeur d'algues et de pluie flottait dans l'air lourd. Assis sur la coque retournée de la pirogue, mon grand-père ne quittait pas l'horizon des yeux. Ses mains, d'ordinaire si calmes, tordaient le bord de son chapeau.*\n> *« Rentre à la maison, Kavi, murmura-t-il. Et ne pose pas de questions. »*\n\n**Pourquoi ce paragraphe est réussi :**\n- la phrase du sujet est reprise mot pour mot, puis **développée** par un contraste (*d'habitude turquoise… couleur de plomb*) ;\n- **trois sens** : la vue (couleur), l'ouïe (*les oiseaux s'étaient tus*), l'odorat (*odeur d'algues*) ;\n- l'émotion est **montrée**, pas nommée : les mains qui *tordaient le bord de son chapeau* révèlent l'inquiétude ;\n- l'imparfait et le plus-que-parfait installent le décor ; le **dialogue** est bien ponctué (guillemets, verbe de parole en incise) et fait avancer l'action ;\n- la réplique finale crée du **suspense**.\n\n**Plan rapide pour le même sujet**\n1. Situation initiale : un matin calme au village, l'habitude de pêcher avec le grand-père.\n2. Élément perturbateur : la mer change de couleur, le grand-père s'inquiète.\n3. Péripéties : alerte de houle, les pêcheurs rentrent les pirogues, Kavi aide malgré la peur.\n4. Dénouement : la houle frappe la côte, mais tout le monde est à l'abri.\n5. Situation finale : Kavi comprend le savoir des anciens et le respect de la mer."
      },
      {
        title: "Common mistakes",
        body: "- **Raconter sans plan** : le récit s'arrête brusquement ou n'a pas de dénouement. Prends cinq minutes pour noter les cinq étapes.\n- **Nommer les émotions** (*il avait très peur*) au lieu de les **montrer** (*sa gorge se serra, il recula d'un pas*).\n- **Changer de temps sans raison** : du passé simple au présent puis au passé composé. Choisis un système de temps et garde-le.\n- **Mal ponctuer le dialogue** : ouvre les guillemets, va à la ligne à chaque changement de personnage, mets un tiret, et place le verbe de parole en incise (*dit-il*, *répondit-elle*).\n- **Une description-liste** (*il y avait des arbres, il y avait des fleurs, il y avait un banc*) : varie les verbes et organise avec des indicateurs de lieu.\n- **Dépasser ou ne pas atteindre la longueur demandée** : compte approximativement tes mots (environ 10 mots par ligne manuscrite)."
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
      },
      {
        name: "Incipit",
        note: "Le début d'un récit ; il doit accrocher le lecteur (action, réplique, description, mystère)."
      },
      {
        name: "Les cinq sens",
        note: "Vue, ouïe, odorat, toucher, goût : en utiliser plusieurs rend une description vivante."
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
      },
      {
        q: "Quel début de récit accroche le mieux le lecteur ?",
        options: [
          "Un jour, je me suis levé et j'ai mangé.",
          "Il était une fois un garçon normal.",
          "Le moteur toussa deux fois, puis se tut.",
          "Je vais vous raconter mon histoire."
        ],
        answer: 2,
        why: "Commencer au cœur de l'action crée immédiatement de l'intérêt."
      },
      {
        q: "Pourquoi éviter la fin « Ce n'était qu'un rêve » ?",
        options: [
          "Elle est trop longue",
          "Elle est au mauvais temps",
          "Elle contient un dialogue",
          "Elle annule toute l'histoire et déçoit le lecteur"
        ],
        answer: 3,
        why: "Cette fin rend inutiles les événements racontés."
      },
      {
        q: "« L'odeur sucrée de la mélasse » fait appel à quel sens ?",
        options: [
          "l'odorat",
          "l'ouïe",
          "le toucher",
          "la vue"
        ],
        answer: 0,
        why: "Une odeur se perçoit par l'odorat."
      },
      {
        q: "Dans un dialogue, que fait-on à chaque changement de personnage ?",
        options: [
          "On ferme le texte",
          "On va à la ligne et on met un tiret",
          "On change de temps",
          "On écrit en majuscules"
        ],
        answer: 1,
        why: "Chaque nouvelle réplique commence par un retour à la ligne et un tiret."
      },
      {
        q: "Au moment le plus tendu d'un récit, il est efficace d'employer :",
        options: [
          "de longues descriptions",
          "des phrases interrogatives uniquement",
          "des phrases courtes au passé simple",
          "le futur"
        ],
        answer: 2,
        why: "Des phrases brèves au passé simple accélèrent le rythme."
      },
      {
        q: "Quel est le rôle de la situation finale ?",
        options: [
          "Présenter les personnages pour la première fois",
          "Créer le problème",
          "Décrire le décor du début",
          "Montrer l'état final des personnages après le dénouement"
        ],
        answer: 3,
        why: "La situation finale clôt le récit et montre ce qui a changé."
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
      ],
      [
        "Quatre façons de commencer un récit",
        "Action, réplique, description, phrase mystérieuse."
      ],
      [
        "Montrer une émotion : exemple",
        "« Sa gorge se serra » au lieu de « il avait peur »."
      ],
      [
        "Structure en boucle",
        "La fin reprend une image ou une phrase du début."
      ]
    ],
    practice: [
      {
        prompt: "Réécris ce début plat pour qu'il accroche le lecteur, de deux façons différentes (une réplique, puis une description) : « Un samedi, je suis allé au Morne avec ma famille. Il faisait beau. »",
        outline: "Version 1 : commence par une réplique correctement ponctuée (guillemets, incise) qui annonce l'action [2]. Version 2 : description d'atmosphère avec au moins deux sens et un verbe précis [2]. Langue correcte [1]."
      },
      {
        prompt: "Sujet : « Je n'oublierai jamais ce que j'ai vu ce matin-là au bord de la route. » Écris un récit (300 à 350 mots) à la 1re personne, qui comporte un incipit accrocheur, un paragraphe de description utilisant au moins trois sens, un court dialogue et une fin qui montre ce que le narrateur a appris.",
        outline: "Respect du sujet et de la longueur ; narration à la 1re personne [1]. Schéma narratif complet (situation initiale, élément perturbateur, péripéties, dénouement, situation finale) [2]. Incipit accrocheur [1]. Description avec au moins trois sens, vocabulaire précis [2]. Dialogue correctement ponctué et utile à l'action [1]. Émotions montrées plutôt que nommées [1]. Fin qui montre ce que le narrateur a appris [1]. Temps du récit cohérents ; correction de la langue [3]."
      }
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
      },
      {
        title: "Cas particuliers",
        body: "**1. Le COD est le pronom *en*** : pas d'accord.\n- *Des mangues ? J'**en** ai **mangé** trois.* (et non « mangées »)\n\n**2. Les verbes impersonnels** : le participe passé reste **invariable**.\n- *Les orages **qu'il y a eu** cette semaine.* (et non « eus »)\n- *La chaleur **qu'il a fait** hier était étouffante.*\n- *Les efforts **qu'il a fallu** pour réussir.*\n\n**3. Le participe passé suivi d'un infinitif**\n- Il s'accorde avec le COD placé avant si ce COD **fait l'action** de l'infinitif :\n  *Les musiciens **que** j'ai **entendus** jouer* (ce sont les musiciens qui jouent) → accord.\n- Sinon, il reste invariable :\n  *Les chansons **que** j'ai **entendu** chanter* (les chansons ne chantent pas, elles sont chantées) → pas d'accord.\n- Le participe **fait** suivi d'un infinitif est **toujours invariable** : *Elle s'est **fait** couper les cheveux. Les robes qu'elle a **fait** faire.*\n\n**4. Les verbes *coûter, valoir, peser, mesurer, durer, vivre***\n- Au **sens propre**, ils sont suivis d'un complément de mesure, pas d'un COD : pas d'accord. *Les cinq cents roupies **que** ce livre m'a **coûté**.* *Les deux heures **que** le trajet a **duré**.*\n- Au **sens figuré**, le complément est un vrai COD : accord. *Les efforts **que** ce travail m'a **coûtés**.*\n\n**5. Les verbes essentiellement pronominaux** (qui n'existent qu'à la forme pronominale : *s'enfuir, se souvenir, s'évanouir, se moquer*) s'accordent **avec le sujet** : *Elles se sont **enfuies**. Ils se sont **souvenus** de nous.*\n\n**Méthode en trois questions** pour tout participe avec *avoir* :\n1. Quel est le COD ? (*qui ? quoi ?* après le verbe)\n2. Est-il placé **avant** le verbe ?\n3. Si oui, accorde avec lui (cherche son genre et son nombre) ; sinon, n'accorde pas."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 – *Les photos que Leena a (prendre) à Rodrigues sont magnifiques.***\n1. Auxiliaire : *avoir*.\n2. Leena a pris **quoi** ? → *que*, qui remplace *les photos* (féminin pluriel).\n3. Le COD est placé **avant** → accord : ***prises***.\n\n**Exemple 2 – *Elles se sont (laver) les mains avant le repas.***\n1. Verbe pronominal : elles ont lavé **quoi** ? → *les mains*, COD placé **après**.\n2. *se* est donc complément d'objet indirect (à qui ? à elles-mêmes).\n3. Pas d'accord : ***lavé***.\nComparer : *Elles se sont **lavées*** (elles ont lavé qui ? *se* = elles, COD placé avant → accord).\n\n**Exemple 3 – *Ils se sont (sourire).***\n1. On sourit **à** quelqu'un : *se* est COI.\n2. Pas de COD → pas d'accord : ***souri***.\n\n**Exemple 4 – *Mes amies, je les ai (inviter) ; elles sont (venir) toutes.***\n- *les* (= mes amies, féminin pluriel) est un COD placé avant *avoir* → ***invitées*** ;\n- *venir* se conjugue avec *être* → accord avec le sujet *elles* → ***venues***.\n\n**Exemple 5 – *Des bonbons ? Les enfants en ont (acheter) beaucoup.***\n- Le COD est *en* → pas d'accord : ***acheté***."
      },
      {
        title: "Common mistakes",
        body: "- **Accorder avec le sujet quand l'auxiliaire est *avoir*** : ❌ *Elles ont mangées.* ✅ *Elles ont **mangé**.*\n- **Accorder avec un COD placé après le verbe** : ❌ *Il a écrite une lettre.* ✅ *Il a **écrit** une lettre.*\n- **Oublier l'accord avec *que* ou *les*** : cherche toujours ce que remplace le pronom. ✅ *La lettre **que** j'ai **écrite**.*\n- **Confondre participe passé et infinitif** pour les verbes en -er : remplace par un verbe du 3e groupe comme *vendre* : *il a mangé* → *il a vendu* (participe) ; *il va manger* → *il va vendre* (infinitif).\n- **Accorder *fait* devant un infinitif** : ❌ *Elle s'est faite opérer.* ✅ *Elle s'est **fait** opérer.*\n- **Oublier le *e* du féminin à l'oral muet** : *prise, mise, écrite, faite, ouverte* s'entendent au féminin ; profite-en pour vérifier à l'oreille."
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
      },
      {
        name: "Le pronom en",
        note: "Quand le COD placé avant est « en », le participe passé avec avoir reste invariable : j'en ai mangé."
      },
      {
        name: "Verbes impersonnels",
        note: "Le participe passé reste invariable : la chaleur qu'il a fait, les orages qu'il y a eu."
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
      },
      {
        q: "Complète : « Des fruits ? J'en ai ___ beaucoup. » (cueillir)",
        options: [
          "cueilli",
          "cueillis",
          "cueillies",
          "cueillir"
        ],
        answer: 0,
        why: "Quand le COD est « en », le participe passé reste invariable."
      },
      {
        q: "Complète : « La chaleur qu'il a ___ hier était terrible. » (faire)",
        options: [
          "faite",
          "fait",
          "faites",
          "faits"
        ],
        answer: 1,
        why: "Avec un verbe impersonnel, le participe reste invariable."
      },
      {
        q: "Complète : « Elles se sont ___ les cheveux. » (couper)",
        options: [
          "coupées",
          "coupés",
          "coupé",
          "couper"
        ],
        answer: 2,
        why: "Le COD « les cheveux » est placé après le verbe : pas d'accord."
      },
      {
        q: "Complète : « Mes sœurs se sont ___ de cette histoire. » (souvenir)",
        options: [
          "souvenu",
          "souvenus",
          "souvenir",
          "souvenues"
        ],
        answer: 3,
        why: "Se souvenir est essentiellement pronominal : accord avec le sujet."
      },
      {
        q: "Avec « fait » suivi d'un infinitif, quelle phrase est correcte ?",
        options: [
          "Elle s'est fait opérer hier.",
          "Elle s'est faite opérer hier.",
          "Elle s'est faites opérer hier.",
          "Elle s'est faire opérer hier."
        ],
        answer: 0,
        why: "Fait suivi d'un infinitif reste toujours invariable."
      },
      {
        q: "Complète : « Les musiciens que j'ai ___ jouer étaient excellents. » (entendre)",
        options: [
          "entendu",
          "entendus",
          "entendues",
          "entendre"
        ],
        answer: 1,
        why: "Les musiciens font l'action de jouer : accord avec le COD placé avant."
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
      ],
      [
        "« J'en ai mangé » : accord ?",
        "Non : avec « en », le participe reste invariable."
      ],
      [
        "« Elle s'est fait couper les cheveux » : pourquoi « fait » ?",
        "Fait suivi d'un infinitif est toujours invariable."
      ],
      [
        "Méthode pour avoir",
        "Trouve le COD ; s'il est avant le verbe, accorde avec lui."
      ]
    ],
    practice: [
      {
        prompt: "Accorde si nécessaire : (a) Les fleurs que tu as (planter) ont poussé. (b) Nous sommes (rentrer) tard. (c) Elle a (lire) trois romans. (d) Ces histoires, je les ai (raconter) à mon frère. (e) Ils se sont (parler) au téléphone.",
        outline: "(a) plantées (COD que = les fleurs, avant) [1]. (b) rentrés (être, accord avec nous) [1]. (c) lu (COD après) [1]. (d) racontées (COD les, avant) [1]. (e) parlé (on parle à quelqu'un : se = COI) [1]."
      },
      {
        prompt: "Recopie ce texte en accordant les participes passés, puis justifie six de tes accords : « La semaine dernière, mes cousines sont (venir) de Rodrigues. Les cadeaux qu'elles nous ont (apporter) nous ont (plaire). Elles se sont (promener) à Port-Louis et se sont (acheter) des souvenirs. Les pluies qu'il y a (avoir) ne les ont pas (décourager). Des photos ? Elles en ont (prendre) des centaines ! Avant de partir, elles se sont (faire) tresser les cheveux. »",
        outline: "venues (être, sujet fém. plur.) ; apportés (COD qu' = les cadeaux, avant) ; plu (plaire à : pas de COD) ; promenées (pronominal, se = COD = elles) ; acheté (COD des souvenirs après) ; eu (impersonnel) ; découragées (COD les = cousines, avant) ; pris (COD en) ; fait (fait + infinitif). 9 formes correctes [9] ; six justifications exactes [3] (barème sur 12)."
      }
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
      },
      {
        title: "L'introduction et la conclusion",
        body: "**L'introduction** comporte trois étapes, dans cet ordre :\n1. **L'amorce** : une phrase générale qui amène le sujet (un fait d'actualité, une constatation, un chiffre approximatif non inventé de toutes pièces).\n2. **La problématique** : le sujet reformulé sous forme de question.\n3. **L'annonce du plan** : les grandes parties du développement.\n\n*Exemple (sujet : « Faut-il interdire les téléphones portables à l'école ? »)*\n> *Aujourd'hui, la plupart des adolescents possèdent un téléphone portable et l'emportent partout, y compris en classe.* (amorce) *Faut-il pour autant l'interdire dans l'enceinte de l'école ?* (problématique) *Nous verrons d'abord les raisons qui justifient une interdiction, puis nous montrerons que le téléphone peut aussi être un outil utile, avant de proposer une solution équilibrée.* (annonce du plan)\n\n**La conclusion** comporte deux étapes :\n1. **Le bilan** : une réponse claire à la question, qui résume les arguments.\n2. **L'ouverture** : une nouvelle question ou une perspective plus large.\n\n> *En définitive, une interdiction totale paraît excessive : mieux vaut encadrer l'usage du téléphone en classe. Mais la vraie question n'est-elle pas d'apprendre aux jeunes à se servir des écrans de façon responsable ?*\n\n**Les types d'arguments**\n- **argument logique** (cause, conséquence) : *Le plastique met des siècles à se dégrader ; il s'accumule donc dans les lagons.*\n- **argument d'autorité** : appui sur un spécialiste ou une institution (sans inventer de citation).\n- **argument par l'exemple** : un fait concret, une expérience vécue.\n- **argument moral ou affectif** : appel aux valeurs (la justice, la santé, l'avenir des enfants).\n\n**Réfuter** un argument adverse, c'est le citer puis montrer ses limites : *Certains affirment que… ; or, en réalité…*"
      },
      {
        title: "Worked examples",
        body: "**Paragraphe argumentatif modèle (sujet : « Faut-il interdire les sacs en plastique à usage unique ? »)**\n\n> **Tout d'abord**, interdire ces sacs protégerait les lagons et la vie marine. **En effet**, un sac jeté peut mettre des centaines d'années à se dégrader ; emporté par le vent et les rivières, il finit souvent dans la mer, où les tortues le confondent avec des méduses et l'avalent. **Par exemple**, après une forte pluie, il n'est pas rare de voir des sacs flotter près des plages de l'ouest de l'île. **Ainsi**, supprimer ces sacs, c'est préserver un patrimoine naturel dont dépendent aussi le tourisme et la pêche.\n\n**Analyse :**\n- **idée directrice** (en gras : *Tout d'abord*) : l'argument est annoncé dès la première phrase ;\n- **explication** (*En effet…*) : la cause est expliquée ;\n- **exemple** concret et local (*Par exemple…*) ;\n- **phrase de conclusion partielle** (*Ainsi…*) qui relie l'argument à la thèse.\n\n**Exemple de concession et réfutation :**\n> *Certes, les sacs en plastique sont pratiques et bon marché. Cependant, des sacs en tissu réutilisables rendent le même service pendant des années, ce qui les rend finalement plus économiques.*\n\n**Transformer une opinion vague en argument :**\n- ❌ *Les écrans, c'est mauvais.*\n- ✅ *Un usage excessif des écrans avant le coucher nuit au sommeil, car la lumière vive retarde l'endormissement ; or un élève fatigué se concentre moins bien en classe.*"
      },
      {
        title: "Common mistakes",
        body: "- **Raconter au lieu d'argumenter** : une anecdote personnelle peut servir d'**exemple**, mais elle ne remplace pas l'argument.\n- **Donner un exemple sans argument**, ou un argument sans exemple : chaque paragraphe a besoin des deux.\n- **Oublier les connecteurs** ou les employer à contresens (*donc* pour une opposition).\n- **Se contredire** : dans un plan dialectique, la conclusion doit trancher clairement.\n- **Utiliser *je* à chaque phrase** : préfère des tournures plus générales (*on peut penser que, il semble que*), surtout dans une dissertation.\n- **Inventer des chiffres ou des citations** : un exemple honnête et précis vaut mieux qu'une statistique fausse."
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
      },
      {
        name: "Introduction",
        note: "Amorce, problématique (question), annonce du plan."
      },
      {
        name: "Conclusion",
        note: "Bilan qui répond à la question, puis ouverture vers une perspective plus large."
      },
      {
        name: "Réfutation",
        note: "Citer un argument adverse puis montrer ses limites : certains affirment que… ; or…"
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
      },
      {
        q: "Quelles sont les trois étapes de l'introduction ?",
        options: [
          "Bilan, ouverture, signature",
          "Exemple, argument, thèse",
          "Amorce, problématique, annonce du plan",
          "Titre, chapeau, intertitre"
        ],
        answer: 2,
        why: "L'introduction amène le sujet, pose la question et annonce le plan."
      },
      {
        q: "Que contient l'ouverture d'une conclusion ?",
        options: [
          "Le premier argument",
          "Une citation inventée",
          "L'annonce du plan",
          "Une perspective plus large ou une nouvelle question"
        ],
        answer: 3,
        why: "L'ouverture élargit la réflexion après le bilan."
      },
      {
        q: "Quel connecteur introduit un exemple ?",
        options: [
          "par exemple",
          "cependant",
          "donc",
          "bien que"
        ],
        answer: 0,
        why: "« Par exemple » annonce une illustration concrète."
      },
      {
        q: "« Certes, le plastique est pratique. Cependant, il pollue. » Ce passage est :",
        options: [
          "une ouverture",
          "une concession suivie d'une objection",
          "une amorce",
          "un exemple"
        ],
        answer: 1,
        why: "On reconnaît d'abord un point adverse (certes), puis on s'y oppose (cependant)."
      },
      {
        q: "Quel est le rôle de « en effet » dans un paragraphe argumentatif ?",
        options: [
          "Annoncer une opposition",
          "Conclure le texte",
          "Introduire une explication ou une justification",
          "Introduire une concession"
        ],
        answer: 2,
        why: "En effet introduit la preuve ou l'explication de l'idée qui précède."
      },
      {
        q: "Quel argument est un argument d'autorité ?",
        options: [
          "Mon voisin pense que c'est bien.",
          "C'est évident pour tout le monde.",
          "J'ai vu un sac sur la plage.",
          "Selon les médecins, le manque de sommeil nuit à la concentration."
        ],
        answer: 3,
        why: "Il s'appuie sur l'avis de spécialistes reconnus."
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
      ],
      [
        "Trois étapes de l'introduction",
        "Amorce, problématique, annonce du plan."
      ],
      [
        "Deux étapes de la conclusion",
        "Bilan, ouverture."
      ],
      [
        "Quatre types d'arguments",
        "Logique, d'autorité, par l'exemple, moral/affectif."
      ]
    ],
    practice: [
      {
        prompt: "Pour le sujet « Le sport devrait-il être obligatoire chaque jour à l'école ? », écris : (a) une thèse, (b) un argument pour accompagné d'un exemple, (c) un argument contre accompagné d'un exemple.",
        outline: "(a) Thèse claire sous forme de phrase affirmative [1]. (b) Argument pour (santé, concentration, esprit d'équipe) [1] + exemple concret [1]. (c) Argument contre (temps pris sur d'autres matières, chaleur, manque d'installations) [1] + exemple [1]."
      },
      {
        prompt: "Sujet : « Les jeunes passent-ils trop de temps sur les réseaux sociaux ? » Rédige une dissertation complète d'environ 350 mots selon un plan dialectique : introduction (amorce, problématique, annonce du plan), deux paragraphes pour chaque partie, et une conclusion (bilan et ouverture).",
        outline: "Introduction avec les trois étapes [2]. Partie 1 : deux paragraphes argumentatifs complets (idée, explication, exemple) [3]. Partie 2 : deux paragraphes, dont au moins une concession/réfutation [3]. Conclusion : bilan qui tranche, ouverture [2]. Connecteurs logiques variés et bien employés [1]. Registre courant ou soutenu, correction de la langue [3]. Exemples crédibles, pas de chiffres inventés [1]."
      }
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
      },
      {
        title: "Le discours indirect en détail",
        body: "Passer du **discours direct** au **discours indirect**, c'est rapporter des paroles **sans guillemets**, dans une subordonnée. Il faut changer plusieurs éléments à la fois.\n\n**1. Les pronoms et les possessifs** changent selon qui parle :\n*Ravi dit : « **Je** prends **mon** vélo. »* → *Ravi dit qu'**il** prend **son** vélo.*\n\n**2. Les temps** suivent la concordance si le verbe introducteur est au passé (voir le tableau plus haut) :\n- présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel présent ; futur antérieur → conditionnel passé.\n- L'imparfait, le plus-que-parfait et le conditionnel **ne changent pas**.\n\n**3. Les indicateurs de temps et de lieu** (si le verbe introducteur est au passé) :\n\n| Discours direct | Discours indirect |\n|---|---|\n| aujourd'hui | ce jour-là |\n| hier | la veille |\n| demain | le lendemain |\n| la semaine prochaine | la semaine suivante |\n| maintenant | à ce moment-là |\n| ici | là |\n\n**4. Le type de phrase**\n- **Question totale** (réponse oui/non) → **si** : *« Viens-tu ? »* → *Il demanda **si** je venais.*\n- **Question partielle** : on garde le mot interrogatif (*où, quand, pourquoi, comment*) : *« Où vas-tu ? »* → *Il demanda **où** j'allais.*\n- *« Qu'est-ce que… ? »* → **ce que** : *« Qu'est-ce que tu veux ? »* → *Il demanda **ce que** je voulais.*\n- **Ordre** (impératif) → **de + infinitif** : *« Ferme la porte ! »* → *Il m'ordonna **de fermer** la porte.*\n\n**5. Le verbe introducteur** peut préciser le ton : *affirmer, expliquer, avouer, promettre, s'écrier, demander, ordonner, supplier*."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 – transposer une déclaration.**\n*Zoé a déclaré : « J'ai trouvé un chaton hier et je le garderai. »*\n1. Pronoms : *je* → *elle* ; *le* reste *le*.\n2. Temps : *ai trouvé* (passé composé) → *avait trouvé* ; *garderai* (futur) → *garderait*.\n3. Indicateur : *hier* → *la veille*.\n→ *Zoé a déclaré qu'elle **avait trouvé** un chaton **la veille** et qu'elle le **garderait**.*\n\n**Exemple 2 – transposer des questions.**\n*Le professeur demanda : « Avez-vous fini ? Pourquoi riez-vous ? Qu'est-ce qui se passe ? »*\n→ *Le professeur demanda **si** nous **avions fini**, **pourquoi** nous **riions** et **ce qui** se passait.*\n(*Qu'est-ce qui* → *ce qui* ; *qu'est-ce que* → *ce que*.)\n\n**Exemple 3 – phrases avec « si ».**\n- Condition réalisable : *Si tu **révises** chaque soir, tu **réussiras**.* (si + présent → futur)\n- Hypothèse sur le présent : *Si j'**habitais** à Rodrigues, je **pêcherais** tous les jours.* (si + imparfait → conditionnel présent)\n- Regret sur le passé : *Si nous **avions écouté** la météo, nous **ne serions pas sortis** en mer.* (si + plus-que-parfait → conditionnel passé)\n\n**Exemple 4 – repérer l'erreur.** ❌ *Si tu viendrais demain, je serai content.* → *si* n'accepte pas le conditionnel : ✅ *Si tu **viens** demain, je **serai** content.*"
      },
      {
        title: "Common mistakes",
        body: "- **« Si j'aurais »** ❌ : après *si* de condition, jamais de conditionnel ni de futur. ✅ *Si j'avais…*\n- **Oublier de changer les pronoms** : *Il a dit que je suis fatigué* ❌ quand c'est lui qui est fatigué → ✅ *Il a dit qu'il était fatigué.*\n- **Garder le point d'interrogation** au discours indirect : ❌ *Il demanda où j'allais ?* ✅ *Il demanda où j'allais.*\n- **Garder l'inversion du sujet** : ❌ *Il demanda où allais-je.* ✅ *Il demanda où j'allais.*\n- **Écrire *que si*** pour une question totale : ❌ *Il demanda que si je venais.* ✅ *Il demanda si je venais.*\n- **Confondre le conditionnel et l'imparfait** à la 1re personne : *je serais* (conditionnel) / *j'étais* (imparfait) ; *je ferais* / *je faisais*."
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
      },
      {
        name: "Questions au discours indirect",
        note: "Question totale → si ; question partielle → mot interrogatif ; qu'est-ce que → ce que ; qu'est-ce qui → ce qui."
      },
      {
        name: "Ordre au discours indirect",
        note: "Impératif → de + infinitif : « Sors ! » → Il lui ordonna de sortir."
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
      },
      {
        q: "« Viens-tu au concert ? » demanda Leena. → Leena demanda…",
        options: [
          "si je venais au concert.",
          "que si je venais au concert.",
          "est-ce que je venais au concert ?",
          "viens-tu au concert."
        ],
        answer: 0,
        why: "Une question totale devient « si » + subordonnée, sans point d'interrogation."
      },
      {
        q: "« Qu'est-ce que tu veux ? » → Il me demanda…",
        options: [
          "qu'est-ce que je voulais.",
          "ce que je voulais.",
          "que je voulais ?",
          "ce qui je voulais."
        ],
        answer: 1,
        why: "« Qu'est-ce que » devient « ce que » au discours indirect."
      },
      {
        q: "« Range ta chambre ! » dit la mère. → La mère lui dit…",
        options: [
          "qu'il range sa chambre ?",
          "range ta chambre.",
          "de ranger sa chambre.",
          "qu'il rangera sa chambre."
        ],
        answer: 2,
        why: "L'impératif devient « de + infinitif »."
      },
      {
        q: "Que devient « la semaine prochaine » au discours indirect passé ?",
        options: [
          "la semaine dernière",
          "cette semaine",
          "la semaine d'avant",
          "la semaine suivante"
        ],
        answer: 3,
        why: "Avec un verbe introducteur au passé, « prochaine » devient « suivante »."
      },
      {
        q: "« Si nous ___ (gagner) le match, nous fêterons la victoire. »",
        options: [
          "gagnons",
          "gagnerions",
          "gagnerons",
          "aurions gagné"
        ],
        answer: 0,
        why: "Si + présent → futur dans la principale."
      },
      {
        q: "« J'irai à Mahébourg », a dit Kavi. → Kavi a dit qu'il…",
        options: [
          "ira à Mahébourg.",
          "irait à Mahébourg.",
          "allait aller à Mahébourg demain.",
          "est allé à Mahébourg."
        ],
        answer: 1,
        why: "Futur → conditionnel présent quand la principale est au passé."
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
      ],
      [
        "Question totale au discours indirect",
        "Introduite par « si » : il demanda si je venais."
      ],
      [
        "« Qu'est-ce que » au discours indirect",
        "Ce que."
      ],
      [
        "« Hier » au discours indirect passé",
        "La veille."
      ]
    ],
    practice: [
      {
        prompt: "Complète avec la forme correcte : (a) Si tu (venir) samedi, nous irons à la plage. (b) Si j'(être) riche, j'(aider) les autres. (c) Si elle (prendre) le bus, elle (ne pas être) en retard.",
        outline: "(a) viens [1]. (b) étais [1] ; aiderais [1]. (c) avait pris [1] ; n'aurait pas été [1]."
      },
      {
        prompt: "Transpose ce dialogue au discours indirect en commençant par « Le capitaine demanda… » et en employant des verbes introducteurs variés : « Avez-vous vérifié les gilets de sauvetage ? Où est la radio ? Nous partirons demain à l'aube. Ne quittez pas le port aujourd'hui ! » Puis écris trois phrases avec « si » sur le thème de la mer, une de chaque type (réalisable, hypothèse sur le présent, regret).",
        outline: "si nous avions (ou s'ils avaient) vérifié les gilets (si + plus-que-parfait) [1] ; où était la radio [1] ; annonça que nous partirions (ou qu'ils partiraient) le lendemain à l'aube (conditionnel, lendemain) [2] ; ordonna de ne pas quitter le port ce jour-là (de + infinitif, ce jour-là) [2] ; verbes introducteurs variés, ponctuation sans « ? » [1]. Trois phrases avec si correctes : présent/futur, imparfait/conditionnel présent, plus-que-parfait/conditionnel passé [3]."
      }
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
      },
      {
        title: "Les procédés pour captiver et convaincre",
        body: "**Dans un article**\n- **Le titre** doit être court et frappant ; il peut jouer sur les mots ou poser une question : *« Plastique : la marée monte »*, *« Nos lagons ont-ils encore un avenir ? »*\n- **Les intertitres** découpent l'article et guident le lecteur.\n- **Le registre** est courant et **objectif** dans un article d'information (3e personne, faits, témoignages), plus **engagé** dans un article d'opinion (on peut employer *nous*).\n- **Les témoignages** entre guillemets rendent l'article vivant : *« Nous avons ramassé quarante sacs en une heure », raconte une élève.* (Invente des témoins plausibles, sans attribuer de paroles à des personnes réelles.)\n\n**Dans un discours**\n- **L'apostrophe** : s'adresser directement au public (*Chers camarades*, *Mesdames et Messieurs*).\n- **Le pronom *nous*** crée un sentiment d'appartenance : *Ensemble, nous pouvons…*\n- **La question oratoire** fait réfléchir sans attendre de réponse : *Voulons-nous laisser à nos enfants des plages couvertes de déchets ?*\n- **L'anaphore** (répétition en début de phrase) donne du rythme : ***Imaginez** une école sans bruit de moteur. **Imaginez** un air plus pur.*\n- **Le rythme ternaire** (groupe de trois) : *à pied, à vélo ou en bus*.\n- **L'exclamation** et l'**impératif** à la fin appellent à agir : *Rejoignez-nous lundi !*\n\n**Le plan du discours** : salutation → présentation de soi et du sujet → arguments (deux ou trois) → appel à l'action → remerciements.\n\n**Le plan de l'article** : titre → chapeau → corps en paragraphes (du plus important au moins important) → conclusion ou citation finale → signature."
      },
      {
        title: "Worked examples",
        body: "**Début d'article modèle**\n\n> **Titre** : *Une journée sans voitures réussie au collège de Quatre-Bornes*\n> **Chapeau** : *Lundi dernier, plus de six cents élèves sont venus à l'école à pied, à vélo ou en bus. Une initiative du club Environnement pour sensibiliser chacun à la pollution de l'air.*\n> **Paragraphe 1** : *Dès sept heures, la cour s'est remplie de vélos multicolores. « C'est la première fois que je viens à vélo, et j'ai mis seulement dix minutes ! » s'étonne Priya, élève de Grade 10. Les parents, eux, ont découvert des abords de l'école étonnamment calmes…*\n\n**Pourquoi c'est réussi :** le titre informe (quoi, où) ; le chapeau répond à *qui, quoi, quand, pourquoi* ; le premier paragraphe donne un détail concret et un témoignage.\n\n**Début de discours modèle**\n\n> *Monsieur le Recteur, chers professeurs, chers camarades,*\n> *Je m'appelle Kavi, je suis en Grade 10 et je fais partie du club Environnement. Je voudrais vous parler aujourd'hui d'un problème qui nous concerne tous : l'air que nous respirons chaque matin devant l'école.*\n> *Chaque jour, des dizaines de voitures attendent, moteur allumé, devant le portail. Chaque jour, nous respirons leurs fumées. Pouvons-nous continuer ainsi ?*\n\n**Procédés repérés :** apostrophe, présentation de l'orateur, *nous* inclusif, anaphore (*Chaque jour*), question oratoire.\n\n**Fin de discours modèle**\n\n> *Alors, lundi prochain, laissez la voiture au garage. Venez à pied, à vélo ou en bus. Montrons que notre école peut donner l'exemple ! Je vous remercie de votre attention.*"
      },
      {
        title: "Common mistakes",
        body: "- **Oublier les éléments de présentation** : un article sans titre ni chapeau, un discours sans salutation ni remerciements perdent des points de forme.\n- **Écrire une lettre ou une rédaction** au lieu d'un discours : un discours **s'adresse à un public présent** (vous, nous, apostrophes).\n- **Un article d'information qui donne son opinion partout** : distingue les faits (objectifs) des opinions (réservées à un article d'opinion ou à un éditorial).\n- **Un registre familier** (*les gars, c'est trop cool*) : même devant des camarades, le discours reste courant ou soutenu.\n- **Des paragraphes trop longs** dans un article : la presse utilise des paragraphes courts, de trois à cinq phrases.\n- **Ne pas tenir compte de la consigne** : qui parle, à qui, à quelle occasion, dans quel but."
      },
      {
        title: "Exam tips",
        body: "- Souligne dans la consigne : **le type de texte** (article, discours), **le destinataire**, **le but** (informer, convaincre, remercier) et la **longueur**.\n- Fais une liste de deux ou trois **arguments** et d'un **exemple** pour chacun avant d'écrire.\n- Pour un discours, prévois au moins **trois procédés oratoires** (apostrophe, question oratoire, anaphore, impératif) : le correcteur les recherche.\n- Pour un article, termine par une **citation** ou une phrase qui ouvre vers l'avenir."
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
      },
      {
        name: "Anaphore oratoire",
        note: "Répétition d'un mot en début de phrase pour donner du rythme et de la force au discours."
      },
      {
        name: "Plan du discours",
        note: "Salutation, présentation, arguments, appel à l'action, remerciements."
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
      },
      {
        q: "Quel procédé trouve-t-on dans « Imaginez une île propre. Imaginez des lagons sans plastique. » ?",
        options: [
          "une litote",
          "un euphémisme",
          "une anaphore",
          "une antithèse"
        ],
        answer: 2,
        why: "Le mot « Imaginez » est répété en début de phrase."
      },
      {
        q: "Quel est l'effet du pronom « nous » dans un discours ?",
        options: [
          "Il rend le texte plus objectif",
          "Il exclut le public",
          "Il montre que l'orateur parle seul",
          "Il crée un sentiment d'appartenance avec le public"
        ],
        answer: 3,
        why: "Le « nous » inclusif associe l'orateur et son public."
      },
      {
        q: "Comment se termine habituellement un discours ?",
        options: [
          "Par un appel à l'action et des remerciements",
          "Par le chapeau",
          "Par l'objet",
          "Par une formule de politesse de lettre"
        ],
        answer: 0,
        why: "Le discours se conclut par une invitation à agir puis des remerciements."
      },
      {
        q: "Dans un article d'information, les faits doivent être présentés de façon :",
        options: [
          "familière",
          "objective",
          "comique",
          "poétique"
        ],
        answer: 1,
        why: "Un article d'information rapporte des faits, sans donner son avis."
      },
      {
        q: "Qu'apporte un témoignage entre guillemets dans un article ?",
        options: [
          "Il remplace le titre",
          "Il annonce le plan",
          "Il rend l'article plus vivant et crédible",
          "Il sert de formule de politesse"
        ],
        answer: 2,
        why: "Les paroles d'un témoin donnent du concret et de la vie."
      },
      {
        q: "« à pied, à vélo ou en bus » est un exemple de :",
        options: [
          "question oratoire",
          "litote",
          "apostrophe",
          "rythme ternaire"
        ],
        answer: 3,
        why: "Trois éléments de même construction forment un rythme ternaire."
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
      ],
      [
        "Rythme ternaire",
        "Une énumération de trois éléments qui donne de l'élan à la phrase."
      ],
      [
        "Plan d'un discours",
        "Salutation, présentation, arguments, appel à l'action, remerciements."
      ],
      [
        "Différence article / discours",
        "L'article est lu ; le discours est prononcé devant un public présent."
      ]
    ],
    practice: [
      {
        prompt: "Écris le titre et le chapeau (environ 40 mots) d'un article sur une journée de nettoyage de la plage de Flic en Flac organisée par ton collège.",
        outline: "Titre court et accrocheur [1]. Chapeau qui répond à qui, quoi, où, quand, pourquoi [3]. Registre courant, langue correcte [1]."
      },
      {
        prompt: "Tu es élu(e) délégué(e) de ta classe. Écris le discours (250 à 300 mots) que tu prononceras devant tes camarades pour les encourager à participer à un projet de jardin potager à l'école. Emploie au moins quatre procédés oratoires différents et soulignes-en trois.",
        outline: "Salutation et présentation de l'orateur [1]. Sujet annoncé clairement [1]. Deux ou trois arguments développés avec exemples (alimentation saine, travail d'équipe, environnement) [3]. Au moins quatre procédés oratoires (apostrophe, question oratoire, anaphore, rythme ternaire, impératif, nous inclusif), trois soulignés [2]. Appel à l'action et remerciements [1]. Registre adapté, correction de la langue [2]."
      }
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
      },
      {
        title: "Autres figures à connaître",
        body: "| Figure | Définition | Exemple | Effet possible |\n|---|---|---|---|\n| **personnification** | prêter des traits humains à une chose ou un animal | *Le volcan dort depuis des siècles.* | rend le décor vivant, parfois menaçant |\n| **énumération** | suite de mots de même nature | *Des mangues, des letchis, des ananas, des goyaves débordaient des paniers.* | abondance, richesse, accumulation |\n| **gradation** | énumération dont les termes sont de plus en plus forts (ou faibles) | *Il marcha, courut, vola vers la plage.* | intensité croissante, élan |\n| **périphrase** | désigner une chose par une expression plus longue | *l'étoile et la clé de l'océan Indien* (Maurice) | met en valeur une qualité |\n| **chiasme** | deux groupes construits en miroir (A B / B A) | *Il faut manger pour vivre et non vivre pour manger.* | frappe l'esprit, souligne une opposition |\n| **allitération** | répétition d'un son consonne | *Le vent violent vrombissait.* | imite un bruit, crée une musique |\n| **assonance** | répétition d'un son voyelle | *Sous la pluie de minuit, il fuit sans bruit.* | crée un rythme, une plainte |\n\n**Les registres (ou tonalités)** naissent souvent des figures :\n- **lyrique** : expression des sentiments personnels (*je*, exclamations, métaphores) ;\n- **pathétique** : susciter la pitié (vocabulaire de la souffrance) ;\n- **comique** : faire rire (exagérations, jeux de mots) ;\n- **épique** : grandir les actions héroïques (hyperboles, gradations).\n\nRepérer une figure ne suffit pas : il faut toujours dire **ce qu'elle produit** chez le lecteur."
      },
      {
        title: "Worked examples",
        body: "**Méthode d'analyse en trois temps : nommer, citer, interpréter.**\n\n**Exemple 1.** *« La mer, cette immense bête bleue, léchait doucement les pieds des enfants. »*\n- *Nommer* : une **métaphore** (*cette immense bête bleue*) et une **personnification** (*léchait*).\n- *Citer* : « cette immense bête bleue », « léchait doucement ».\n- *Interpréter* : la mer devient un animal puissant mais doux et familier ; l'image mêle la force et la tendresse.\n\n**Exemple 2.** *« Il pleuvait sur les toits, sur les rues, sur les champs, sur nos cœurs. »*\n- **Anaphore** de *sur* et **gradation** : on passe des lieux concrets (*les toits, les rues*) au monde intérieur (*nos cœurs*).\n- Effet : la pluie devient le symbole d'une tristesse qui gagne tout, jusqu'aux sentiments.\n\n**Exemple 3.** *« Ce n'est pas le plus mauvais repas de ma vie », dit Ravi en reposant une assiette vide.*\n- **Litote** : il dit moins pour suggérer plus ; l'assiette vide montre qu'il a adoré le repas.\n- Effet : humour et modestie.\n\n**Paragraphe modèle (réponse rédigée)**\n> *Dans la phrase « Le cyclone hurlait sa colère sur l'île », l'auteur utilise une **personnification** : le cyclone est présenté comme un être humain furieux, capable de « hurler » et d'éprouver de la « colère ». Cette figure rend la tempête effrayante et presque vivante ; le lecteur ressent la violence du vent comme une menace dirigée contre les habitants.*"
      },
      {
        title: "Common mistakes",
        body: "- **Confondre comparaison et métaphore** : la comparaison a un **outil** (*comme, tel, pareil à, ressembler à*) ; la métaphore n'en a pas.\n- **Confondre hyperbole et gradation** : l'hyperbole est une exagération isolée (*mourir de faim*) ; la gradation est une **suite** de termes de plus en plus forts.\n- **Confondre oxymore et antithèse** : l'oxymore réunit deux mots contraires **côte à côte** (*une obscure clarté*) ; l'antithèse oppose deux idées dans la phrase (*Il fait chaud dehors, il fait froid dans mon cœur*).\n- **Se contenter de nommer** la figure : sans interprétation, la réponse est incomplète.\n- **Dire « l'effet est de rendre le texte plus beau »** : sois précis (créer une image, insister, faire peur, faire rire, émouvoir).\n- **Voir des figures partout** : une simple description n'est pas forcément une figure de style."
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
      },
      {
        name: "Personnification",
        note: "Prêter des caractéristiques humaines à une chose ou un animal : le volcan dort."
      },
      {
        name: "Gradation",
        note: "Suite de termes d'intensité croissante ou décroissante : il marcha, courut, vola."
      },
      {
        name: "Méthode d'analyse",
        note: "Nommer la figure, citer le passage, interpréter son effet sur le lecteur."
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
      },
      {
        q: "« Le vent gémissait dans les filaos » est :",
        options: [
          "une personnification",
          "une litote",
          "un chiasme",
          "un euphémisme"
        ],
        answer: 0,
        why: "Le vent reçoit une action humaine : gémir."
      },
      {
        q: "« Je suis content, heureux, fou de joie ! » est :",
        options: [
          "une antithèse",
          "une gradation",
          "une litote",
          "une périphrase"
        ],
        answer: 1,
        why: "Les termes sont de plus en plus forts."
      },
      {
        q: "Quelle expression est une périphrase pour désigner le soleil ?",
        options: [
          "le soleil brille",
          "il fait chaud",
          "l'astre du jour",
          "un soleil de plomb"
        ],
        answer: 2,
        why: "« L'astre du jour » désigne le soleil par une expression plus longue."
      },
      {
        q: "« Il faut manger pour vivre et non vivre pour manger » est :",
        options: [
          "une hyperbole",
          "une comparaison",
          "une anaphore",
          "un chiasme"
        ],
        answer: 3,
        why: "Les mots sont repris en ordre inverse : manger/vivre, vivre/manger."
      },
      {
        q: "« Le vent violent vrombissait » contient :",
        options: [
          "une allitération en v",
          "une assonance en i",
          "une litote",
          "un oxymore"
        ],
        answer: 0,
        why: "Le son consonne [v] est répété."
      },
      {
        q: "Que faut-il toujours ajouter quand on identifie une figure de style ?",
        options: [
          "Le nom de l'auteur",
          "Son effet sur le lecteur",
          "Sa date de création",
          "Un synonyme du mot"
        ],
        answer: 1,
        why: "Analyser une figure, c'est expliquer ce qu'elle produit."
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
      ],
      [
        "Personnification",
        "Prêter des traits humains à une chose : le volcan dort."
      ],
      [
        "Gradation",
        "Termes de plus en plus forts (ou faibles)."
      ],
      [
        "Chiasme",
        "Construction en miroir A B / B A."
      ]
    ],
    practice: [
      {
        prompt: "Nomme la figure de style : (a) « Elle est rapide comme l'éclair. » (b) « Cette nuit lumineuse. » (c) « Je te l'ai dit mille fois ! » (d) « Il nous a quittés » (= il est mort). (e) « Le soleil se coucha, épuisé. »",
        outline: "(a) comparaison [1]. (b) oxymore [1]. (c) hyperbole [1]. (d) euphémisme [1]. (e) personnification [1]."
      },
      {
        prompt: "Lis cet extrait : « Les champs de cannes, océan vert sans rivage, ondulaient sous le vent. Ils chantaient, ils murmuraient, ils grondaient. Au loin, la cheminée de l'usine, sentinelle silencieuse, veillait sur la plaine. » (a) Relève et nomme trois figures de style différentes. (b) Pour chacune, explique l'effet produit. (c) Quelle impression d'ensemble l'auteur donne-t-il du paysage ? Rédige un paragraphe de 80 à 100 mots.",
        outline: "(a) Métaphore « océan vert sans rivage » ; gradation et personnification « chantaient, murmuraient, grondaient » ; métaphore/personnification « sentinelle silencieuse, veillait » [3, une par figure correctement nommée]. (b) Immensité et mouvement des champs ; paysage vivant dont la voix devient menaçante ; l'usine paraît protectrice ou surveillante [3]. (c) Paragraphe rédigé avec citations : paysage immense, vivant, presque humain, à la fois beau et inquiétant [2] ; méthode nommer-citer-interpréter, langue correcte [2]."
      }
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
      },
      {
        title: "Organiser ses révisions et gérer l'épreuve",
        body: "**Un plan de révision sur quatre semaines**\n\n| Semaine | Grammaire | Lecture | Écriture |\n|---|---|---|---|\n| 1 | temps du récit, concordance | narrateur, point de vue | un récit de 300 mots |\n| 2 | subjonctif, phrases avec si | champs lexicaux, figures de style | une lettre formelle |\n| 3 | accords du participe passé | inférences, vocabulaire en contexte | une dissertation argumentative |\n| 4 | dictée et relecture | un texte complet chronométré | un article ou un discours |\n\n**Chaque séance (45 minutes)** : 10 minutes de fiches, 25 minutes d'exercices, 10 minutes de correction avec le corrigé. Note tes erreurs dans un **carnet d'erreurs** et relis-le chaque semaine.\n\n**Le jour de l'épreuve**\n1. **Lis toutes les consignes** avant de commencer et souligne les mots clés (type de texte, destinataire, longueur).\n2. **Répartis ton temps** selon les points : une question sur 10 points mérite deux fois plus de temps qu'une question sur 5.\n3. **Fais un plan** au brouillon pour chaque rédaction (5 minutes), mais ne rédige pas tout au brouillon.\n4. **Garde 10 minutes** pour relire.\n\n**La relecture en trois passages**\n- *1er passage* : le **sens** (les phrases sont-elles complètes et claires ?).\n- *2e passage* : les **accords** (sujet-verbe, adjectifs, participes passés).\n- *3e passage* : l'**orthographe** et la **ponctuation** (accents, majuscules, homophones *a/à, et/est, son/sont, ces/ses, ou/où*)."
      },
      {
        title: "Worked examples",
        body: "**Correction justifiée d'un texte (modèle pour la question écrite)**\n\n| Erreur | Correction | Justification |\n|---|---|---|\n| *mes amies sont allé* | *sont **allées*** | avec *être*, accord avec le sujet *mes amies* (fém. plur.) |\n| *qu'elles ont acheté* | *qu'elles ont **achetés*** | avec *avoir*, accord avec le COD *qu'* (= les légumes) placé avant |\n| *Bien qu'il faisait chaud* | *Bien qu'il **fasse** chaud* (ou *fît*) | *bien que* exige le subjonctif |\n| *Si elles auraient eu* | *Si elles **avaient eu*** | jamais de conditionnel après *si* : si + plus-que-parfait → conditionnel passé |\n\n**Exercice de transformation modèle**\n*« Je finirai mes devoirs avant que tu arrives », dit Leena.*\n→ Discours indirect : *Leena dit qu'elle **finira** ses devoirs avant que je **n'arrive*** (présent dans la principale : pas de changement de temps ; *avant que* + subjonctif ; le *ne* explétif est facultatif).\n→ Avec *a dit* : *Leena a dit qu'elle **finirait** ses devoirs avant que j'**arrive**.*\n\n**Réponse de lecture modèle**\n*Question : Quel est l'état d'esprit du narrateur ? Justifiez.*\n> *Le narrateur est inquiet. En effet, il « ne cesse de regarder l'horloge » et « sursaute au moindre bruit » : ces gestes répétés montrent qu'il attend quelque chose qu'il redoute.*\nPhrase complète, deux citations courtes, explication qui relie les citations à l'idée."
      },
      {
        title: "Common mistakes",
        body: "Les dix erreurs les plus fréquentes de l'année :\n1. **Si + conditionnel** (*si j'aurais*) → *si j'avais*.\n2. **Indicatif après *bien que, pour que, il faut que*** → subjonctif.\n3. **Subjonctif après *espérer que* ou *après que*** → indicatif.\n4. **Accord du participe avec *avoir* fait avec le sujet** → accorde seulement avec le COD placé avant.\n5. **Oubli de l'accord avec *être*** → accorde avec le sujet.\n6. **Mélange passé simple / passé composé** dans un même récit.\n7. **Confusion *-ai / -ais*** (*je parlai / je parlais*).\n8. **Formules incomplètes** dans la lettre formelle.\n9. **Citation sans explication** en compréhension.\n10. **Homophones** : *a/à, et/est, ces/ses, son/sont, ou/où, on/ont, leur/leurs*.\n\nPour chacune, garde un exemple corrigé dans ton carnet d'erreurs."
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
      },
      {
        name: "Relecture en trois passages",
        note: "Le sens, puis les accords, puis l'orthographe et la ponctuation."
      },
      {
        name: "Homophones grammaticaux",
        note: "a/à, et/est, ces/ses, son/sont, ou/où, on/ont : remplace par une autre forme pour vérifier (avait, était, etc.)."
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
      },
      {
        q: "Complète : « J'espère qu'elle ___ (réussir) son examen. »",
        options: [
          "réussisse",
          "ait réussi",
          "réussira",
          "réussirait"
        ],
        answer: 2,
        why: "Espérer que est suivi de l'indicatif."
      },
      {
        q: "Quel temps faut-il dans « Il marchait depuis une heure quand il ___ (voir) la cascade » ?",
        options: [
          "voyait",
          "avait vu",
          "verrait",
          "vit"
        ],
        answer: 3,
        why: "L'action soudaine qui interrompt une action en cours est au passé simple."
      },
      {
        q: "« Où vas-tu ? » demanda-t-il. → Il demanda…",
        options: [
          "où j'allais.",
          "où allais-je.",
          "où j'allais ?",
          "si où j'allais."
        ],
        answer: 0,
        why: "Au discours indirect : pas d'inversion ni de point d'interrogation, et le temps est transposé."
      },
      {
        q: "« Le soleil, cet œil de feu, surveillait la plaine » contient :",
        options: [
          "une litote",
          "une métaphore et une personnification",
          "un euphémisme",
          "un chiasme"
        ],
        answer: 1,
        why: "« cet œil de feu » est une métaphore ; « surveillait » prête une action humaine."
      },
      {
        q: "Quelle est la bonne orthographe ? « Ils ___ pris ___ sacs. »",
        options: [
          "on / ses",
          "ont / c'est",
          "ont / ces",
          "on / c'est"
        ],
        answer: 2,
        why: "« ont » se remplace par « avaient », et « ces » est un déterminant devant le nom « sacs »."
      },
      {
        q: "Dans une dissertation, que contient la conclusion ?",
        options: [
          "L'amorce et la problématique",
          "Seulement un nouvel argument",
          "Le titre et le chapeau",
          "Un bilan et une ouverture"
        ],
        answer: 3,
        why: "La conclusion répond à la question puis ouvre la réflexion."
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
      ],
      [
        "Espérer que + ?",
        "L'indicatif."
      ],
      [
        "Trois passages de relecture",
        "Sens ; accords ; orthographe et ponctuation."
      ],
      [
        "Comment vérifier « a » ou « à » ?",
        "Remplace par « avait » : si ça marche, c'est « a »."
      ]
    ],
    practice: [
      {
        prompt: "Corrige les homophones : (a) Il a partit a l'école. (b) Ses enfants son malades. (c) Ou est ton sac ? (d) Elle est fatiguée est elle dort.",
        outline: "(a) Il est parti à l'école (parti, participe de partir avec être ; à préposition) [1]. (b) Ses enfants sont malades [1]. (c) Où est ton sac ? (où = lieu, avec accent) [1]. (d) Elle est fatiguée et elle dort [1]. Justification d'au moins deux corrections par substitution (avait/était) [1]."
      },
      {
        prompt: "Épreuve d'entraînement (60 minutes). (1) Lis un court extrait d'un roman de ton choix (ou de ton manuel) et réponds : point de vue du narrateur, champ lexical dominant et une figure de style avec son effet. (2) Rédige ensuite une lettre formelle de 150 mots au directeur de ton école pour proposer la création d'un club de lecture. Emploie au moins deux subjonctifs et une phrase avec « si ».",
        outline: "Partie 1 [8] : point de vue identifié et justifié par une citation [2] ; champ lexical relevé (au moins trois mots) et atmosphère expliquée [3] ; figure de style nommée, citée et interprétée [3]. Partie 2 [12] : présentation complète de la lettre [2] ; proposition claire et argumentée [3] ; deux subjonctifs corrects [2] ; une phrase avec si correcte [1] ; formule de politesse complète et vouvoiement [2] ; langue correcte [2]."
      }
    ]
  }
];
