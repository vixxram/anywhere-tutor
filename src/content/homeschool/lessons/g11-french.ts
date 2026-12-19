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
        body: "- Lis le texte **deux fois** : une fois pour le sens général, une fois en détail.\n- Repère les **mots-clés** de la question.\n- Réponds avec **tes propres mots** et des **phrases complètes**, sauf si on te demande de **relever** (citer) un mot ou une expression : dans ce cas, mets-le **entre guillemets**.\n- Pour une question de **vocabulaire**, donne un synonyme qui pourrait remplacer le mot dans la phrase."
      },
      {
        title: "Le résumé",
        body: "Un résumé réduit le texte en gardant **les idées essentielles** et **l'ordre du texte**.\n\n1. Repère l'idée principale de chaque paragraphe.\n2. Supprime les exemples, les répétitions, les détails.\n3. Reformule avec **tes propres mots**, sans citer le texte.\n4. N'ajoute **aucune opinion personnelle**.\n5. Respecte le **nombre de mots** demandé (souvent ± 10 %).\n\nUtilise des connecteurs pour enchaîner les idées : *d'abord, ensuite, en effet, cependant, enfin*."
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    ]
  }
];
