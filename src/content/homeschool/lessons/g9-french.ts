import type { HsLesson } from "../types";

// Grade 9 french: the full year, one lesson per unit of the year plan, in order.

export const g9French: HsLesson[] = [
  {
    "id": "pronoms",
    "grade": 9,
    "title": "Les pronoms compléments",
    "summary": "Direct and indirect object pronouns, y and en, and where they go in the sentence.",
    "sections": [
      {
        "title": "COD et COI",
        "body": "Les pronoms remplacent un nom pour éviter les répétitions.\n\n- **COD** (complément d'objet direct, sans préposition) : **le, la, l', les**. *Je vois* ***Marie*** *→ Je* ***la*** *vois.*\n- **COI** (avec à) : **lui, leur**. *Je parle* ***à mon frère*** *→ Je* ***lui*** *parle.*\n- **me, te, nous, vous** peuvent être COD ou COI.\n\nLe pronom se place **avant le verbe** : *Je ne* ***le*** *mange pas.* Au passé composé, avant l'auxiliaire : *Je* ***l'****ai vu.*\n\n**Comment savoir si c'est un COD ou un COI ?** Pose la question après le verbe :\n- *Je regarde* **quoi ?** *la mer* → COD → *Je* **la** *regarde.*\n- *Je téléphone* **à qui ?** *à ma tante* → COI → *Je* **lui** *téléphone.*\n\nAttention : certains verbes se construisent avec **à** en français alors qu'on pourrait hésiter : *téléphoner à, parler à, répondre à, obéir à, ressembler à, plaire à, demander à, donner à, dire à*. D'autres sont directs : *aider quelqu'un, écouter quelqu'un, attendre quelqu'un, regarder quelqu'un*. *J'aide* ***ma mère*** → *Je* ***l'****aide* (et non « je lui aide »).\n\n**Avec un verbe à l'infinitif**, le pronom se place devant l'infinitif : *Je vais* ***le*** *lire. Tu peux* ***lui*** *parler ?*\n\n**Accord du participe passé** : avec *avoir*, le participe s'accorde avec le COD **placé avant** : *Ces mangues, je* ***les*** *ai mangé****es***. Il ne s'accorde jamais avec un COI ni avec *en* : *Je* ***leur*** *ai parlé. Des mangues ? J'****en*** *ai mangé.*"
      },
      {
        "title": "Y et en",
        "body": "- **y** remplace un lieu ou *à + chose* : *Tu vas* ***à Port-Louis*** *? Oui, j'****y*** *vais.*\n- **en** remplace *de + nom* ou une quantité : *Tu veux* ***du thé*** *? Oui, j'****en*** *veux. Tu as des frères ? J'****en*** *ai deux.*\n\nÀ l'impératif affirmatif, le pronom se place **après** le verbe avec un trait d'union : *Mange-****le*** *! Vas-****y*** *!*\n\n**Avec une quantité**, on garde le nombre ou l'expression de quantité à la fin : *Tu as acheté des letchis ? Oui, j'****en*** *ai acheté* ***un kilo****.* *Combien de sœurs as-tu ? J'****en*** *ai* ***trois****.*\n\n**y** remplace aussi *à + chose* (jamais une personne) : *Tu penses* ***à ton examen*** *? Oui, j'****y*** *pense.* Mais pour une personne : *Tu penses à ta grand-mère ? Oui, je pense* ***à elle****.*\n\n**en** remplace aussi un lieu d'où l'on vient : *Tu reviens* ***de Rodrigues*** *? Oui, j'****en*** *reviens.*"
      },
      {
        "title": "L'ordre des doubles pronoms et la négation",
        "body": "Quand deux pronoms sont dans la même phrase, ils suivent un ordre fixe :\n\n| 1 | 2 | 3 | 4 | 5 |\n|---|---|---|---|---|\n| me, te, se, nous, vous | le, la, l', les | lui, leur | y | en |\n\n- *Il donne le livre à Paul* → *Il* ***le lui*** *donne.*\n- *Elle me montre ses photos* → *Elle* ***me les*** *montre.*\n- *Je vous donne du gâteau* → *Je* ***vous en*** *donne.*\n- *Il y a des touristes à la plage* → *Il* ***y en*** *a.*\n\n**Avec la négation**, *ne* se place avant les pronoms et *pas* après le verbe conjugué (ou l'auxiliaire) :\n- *Je* ***ne le lui*** *donne* ***pas****.*\n- *Je* ***ne l'****ai* ***pas*** *vu.*\n- *Il* ***n'y en*** *a* ***plus****.*\n\n**À l'impératif affirmatif**, l'ordre change : verbe + COD + COI, avec des traits d'union : *Donne-****le-moi*** *! Montre-****les-lui*** *!* (*me* et *te* deviennent *moi* et *toi*.)\nÀ l'impératif **négatif**, on garde l'ordre normal : *Ne* ***me le*** *donne pas !*\n\nRemarque : à l'impératif, on écrit *Vas-y !* et *Manges-en !* : on ajoute un **s** pour faciliter la prononciation devant *y* et *en*."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : remplacer pas à pas**\n*Ma mère offre des fleurs à ses voisines.*\n1. *des fleurs* = de + nom → **en**.\n2. *à ses voisines* = à + personnes (pluriel) → **leur**.\n3. Ordre : **leur** (colonne 3) avant **en** (colonne 5).\n→ *Ma mère* ***leur en*** *offre.*\n\n**Exemple 2 : au passé composé avec accord**\n*Tu as rangé tes chaussures ?* → *Oui, je* ***les*** *ai rangé****es****.*\nLe COD *les* (= les chaussures, féminin pluriel) est placé avant *avoir*, donc *rangées*.\n\n**Exemple 3 : avec un infinitif et la négation**\n*Tu vas inviter tes cousins à la fête ?* → *Non, je* ***ne vais pas les y*** *inviter.*\nLes pronoms se placent devant l'infinitif *inviter* ; *ne… pas* entoure le verbe conjugué *vais*.\n\n**Exemple 4 : impératif**\n*Donne la clé à ton frère.* → *Donne-****la-lui*** *!* / Négatif : *Ne* ***la lui*** *donne pas !*"
      },
      {
        "title": "Common mistakes",
        "body": "1. **« Je lui aide »** : *aider* est un verbe direct → *Je l'aide.*\n2. **« Je leurs parle »** : le pronom *leur* est **invariable**, jamais de *s*. (*leurs* avec *s* est un déterminant : *leurs livres*.)\n3. **Mauvais ordre** : *Je lui le donne* ✗ → *Je* ***le lui*** *donne* ✓.\n4. **Pronom après le verbe à l'indicatif** : *Je mange le* ✗ → *Je* ***le*** *mange* ✓. (Seul l'impératif affirmatif place le pronom après.)\n5. **Oublier l'accord du participe** avec un COD placé avant : *Ces lettres, je les ai écrit* ✗ → *écrites* ✓.\n6. **Utiliser *y* pour une personne** : *Je pense à mon père → J'y pense* ✗ → *Je pense à lui* ✓."
      }
    ],
    "facts": [
      {
        "name": "Pronoms COD",
        "note": "le, la, l', les (me, te, nous, vous)."
      },
      {
        "name": "Pronoms COI",
        "note": "lui, leur (me, te, nous, vous)."
      },
      {
        "name": "y et en",
        "note": "y = à + lieu/chose ; en = de + nom ou quantité."
      },
      {
        "name": "Ordre des doubles pronoms",
        "note": "me/te/se/nous/vous → le/la/les → lui/leur → y → en."
      },
      {
        "name": "Place avec un infinitif",
        "note": "Le pronom se place devant l'infinitif : « Je vais le lire »."
      },
      {
        "name": "Accord avec le COD placé avant",
        "note": "Avec avoir, le participe s'accorde avec un COD placé avant : « je les ai mangées »."
      }
    ],
    "quiz": [
      {
        "q": "Je donne le livre à Paul → Je ___ donne le livre.",
        "options": [
          "le",
          "lui",
          "leur",
          "y"
        ],
        "answer": 1,
        "why": "À Paul = COI singulier : lui."
      },
      {
        "q": "Tu manges des fruits ? Oui, j'___ mange.",
        "options": [
          "y",
          "les",
          "en",
          "lui"
        ],
        "answer": 2,
        "why": "Des fruits = de + nom : en."
      },
      {
        "q": "Elle a vu ses amies → Elle ___ a vues.",
        "options": [
          "les",
          "leur",
          "lui",
          "en"
        ],
        "answer": 0,
        "why": "COD pluriel : les."
      },
      {
        "q": "Tu vas au marché ? Oui, j'___ vais.",
        "options": [
          "en",
          "y",
          "le",
          "lui"
        ],
        "answer": 1,
        "why": "Un lieu : y."
      },
      {
        "q": "Il montre les photos à sa mère → Il ___ montre.",
        "options": [
          "lui les",
          "leur les",
          "les lui",
          "la lui"
        ],
        "answer": 2,
        "why": "L'ordre est COD (les) puis COI (lui)."
      },
      {
        "q": "J'aide ma voisine → Je ___ aide.",
        "options": [
          "lui",
          "leur",
          "y",
          "l'"
        ],
        "answer": 3,
        "why": "Aider est un verbe direct : COD l'."
      },
      {
        "q": "Tu as acheté des ananas ? Oui, j'en ai acheté ___.",
        "options": [
          "trois",
          "les",
          "lui",
          "y"
        ],
        "answer": 0,
        "why": "Avec en, on garde la quantité à la fin."
      },
      {
        "q": "Quelle phrase est correcte ?",
        "options": [
          "Je leurs ai parlé.",
          "Je leur ai parlé.",
          "Je les ai parlé.",
          "Je lui ai parlés."
        ],
        "answer": 1,
        "why": "Parler à quelqu'un → COI leur, invariable, sans accord du participe."
      },
      {
        "q": "Donne-moi le stylo ! → Donne-___ !",
        "options": [
          "le-moi",
          "moi-le",
          "me-le",
          "le-me"
        ],
        "answer": 0,
        "why": "À l'impératif affirmatif : verbe + COD + COI, et me devient moi."
      },
      {
        "q": "Tu penses à ton grand-père ? Oui, je pense ___.",
        "options": [
          "y",
          "en",
          "à lui",
          "le"
        ],
        "answer": 2,
        "why": "Pour une personne après « penser à », on utilise à + pronom tonique."
      }
    ],
    "written": {
      "prompt": "Réponds à ces questions en remplaçant les mots soulignés par un pronom : 1) Tu as fini tes devoirs ? 2) Tu téléphones à ta grand-mère ? 3) Tu vas à la plage dimanche ? 4) Tu veux du riz ? 5) Tu as écrit la lettre ? Puis écris deux phrases à l'impératif avec un pronom.",
      "outline": "1) Oui, je les ai finis. 2) Oui, je lui téléphone. 3) Oui, j'y vais. 4) Oui, j'en veux. 5) Oui, je l'ai écrite. Impératif : pronom après le verbe avec trait d'union (Fais-le ! Vas-y !)."
    },
    "cards": [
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
      ],
      [
        "Ordre des doubles pronoms ?",
        "me/te/nous/vous → le/la/les → lui/leur → y → en."
      ],
      [
        "Leur ou leurs devant un verbe ?",
        "Toujours « leur » (pronom invariable)."
      ],
      [
        "Aider : COD ou COI ?",
        "COD : je l'aide."
      ],
      [
        "Impératif affirmatif avec deux pronoms ?",
        "Verbe-COD-COI : Donne-le-moi !"
      ]
    ],
    "practice": [
      {
        "prompt": "Remplace les mots en gras par le pronom qui convient :\n1) Je bois **du jus de goyave**.\n2) Nous allons **à Mahébourg** samedi.\n3) Elle écrit **à ses cousins**.\n4) Tu as vu **la tortue** ?\n5) Il donne **les clés à son père**.\n6) Ne parle pas **à ce garçon** !",
        "outline": "1 point par réponse (6).\n1) J'en bois. 2) Nous y allons samedi. 3) Elle leur écrit. 4) Tu l'as vue ? (accord féminin : vue) 5) Il les lui donne. 6) Ne lui parle pas !"
      },
      {
        "prompt": "Écris un court dialogue (10 répliques) entre deux amis qui préparent un pique-nique à la plage de Pointe d'Esny. Chaque réplique doit contenir au moins un pronom complément. Utilise au moins une fois : le/la/les, lui/leur, y, en, un double pronom, un pronom au passé composé avec accord et un impératif avec pronom. Souligne les pronoms.",
        "outline": "Sur 15.\n- Dialogue cohérent, présentation correcte (tirets) (3).\n- Chacun des 7 emplois demandés présent et correct : 1 point chacun (7).\n- Place des pronoms correcte partout, y compris avec la négation et l'infinitif (3).\n- Orthographe et accords (2)."
      }
    ]
  },
  {
    "id": "subjonctif-intro",
    "grade": 9,
    "title": "Découvrir le subjonctif",
    "summary": "Former le subjonctif présent et savoir l'employer après les verbes de volonté, de sentiment et certaines conjonctions.",
    "sections": [
      {
        "title": "Former le subjonctif présent",
        "body": "Le **subjonctif** est le mode de ce qui est **souhaité, ordonné, craint ou possible** : l'action n'est pas présentée comme un fait certain.\n\n**Formation des verbes réguliers** : on part du radical de la 3e personne du pluriel du présent (*ils finissent* → *finiss-*) et on ajoute **-e, -es, -e, -ions, -iez, -ent**.\n\n| | parler | finir | prendre |\n|---|---|---|---|\n| que je | parle | finisse | prenne |\n| que tu | parles | finisses | prennes |\n| qu'il / elle | parle | finisse | prenne |\n| que nous | parlions | finissions | prenions |\n| que vous | parliez | finissiez | preniez |\n| qu'ils / elles | parlent | finissent | prennent |\n\n**Verbes irréguliers à connaître par cœur** :\n\n- être : *que je sois, que nous soyons*\n- avoir : *que j'aie, qu'il ait, que nous ayons*\n- aller : *que j'aille, que nous allions*\n- faire : *que je fasse* ; pouvoir : *que je puisse* ; savoir : *que je sache* ; vouloir : *que je veuille*"
      },
      {
        "title": "Quand employer le subjonctif ?",
        "body": "On emploie le subjonctif dans une proposition introduite par **que** après :\n\n- un verbe de **volonté** ou d'**obligation** : *Je veux que tu **viennes**. Il faut que nous **partions**.*\n- un verbe de **sentiment** : *Je suis content que Leena **soit** là. Nous avons peur qu'il **pleuve**.*\n- un verbe de **doute** : *Je doute qu'il **puisse** venir.*\n- certaines **conjonctions** : *bien que, pour que, avant que, afin que, à condition que, sans que*.\n  *Ravi révise **pour qu'**il **réussisse** son examen.*\n\n**Attention** : après *espérer* et *penser* à la forme affirmative, on emploie l'**indicatif** : *J'espère qu'il **viendra**. Je pense qu'elle **a** raison.*\n\n**Astuce** : pour vérifier si un verbe est au subjonctif, remplace-le par *faire* : *Il faut que tu fasses…* → on entend le subjonctif."
      },
      {
        "title": "Subjonctif ou indicatif ?",
        "body": "Le **subjonctif** présente une action comme **voulue, souhaitée, possible, redoutée ou ressentie**, pas comme un fait certain. L'**indicatif** présente un fait **réel ou certain**.\n\n| Subjonctif après… | Indicatif après… |\n|---|---|\n| *je veux que, j'aimerais que, je souhaite que* | *je sais que, je suis sûr que* |\n| *il faut que, il est important que* | *il est certain que, il est évident que* |\n| *je suis content / triste que, j'ai peur que* | *je pense que, je crois que* (affirmatif) |\n| *je doute que, je ne pense pas que* | *j'espère que* |\n| *bien que, pour que, avant que, à condition que, sans que* | *parce que, pendant que, après que, puisque* |\n\n**Le même sujet ?** Quand le sujet des deux verbes est le même, on utilise l'**infinitif**, pas *que* + subjonctif :\n- *Je veux* ***partir****.* (moi → moi)\n- *Je veux* ***que tu partes****.* (moi → toi)\n- *Je suis content* ***d'être*** *ici* / *Je suis content* ***que tu sois*** *ici.*\n\n**Penser et croire** : à la forme **affirmative**, indicatif (*Je pense qu'il* ***viendra****.*) ; à la forme **négative** ou **interrogative avec inversion**, souvent subjonctif (*Je ne pense pas qu'il* ***vienne****.*).\n\n**Les verbes irréguliers à connaître par cœur**\n\n| être | avoir | aller | faire | pouvoir | savoir | vouloir |\n|---|---|---|---|---|---|---|\n| que je sois | que j'aie | que j'aille | que je fasse | que je puisse | que je sache | que je veuille |\n| que nous soyons | que nous ayons | que nous allions | que nous fassions | que nous puissions | que nous sachions | que nous voulions |\n\nRemarque : *après que* est suivi de l'**indicatif** (l'action est déjà réalisée), alors qu'*avant que* est suivi du subjonctif."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : former le subjonctif d'un verbe régulier**\n*finir*, à « il » : radical de *ils finissent* → **finiss-** + terminaison **-e** → *qu'il* ***finisse****.*\n*prendre*, à « nous » : on prend la forme de *nous prenons* → **pren-** + **-ions** → *que nous* ***prenions****.*\n\n**Exemple 2 : choisir le mode**\n1. *Je sais que tu* ___ *(être) sérieux.* → *Je sais* = certitude → indicatif : ***es***.\n2. *Je veux que tu* ___ *(être) sérieux.* → volonté → subjonctif : ***sois***.\n3. *Je pars avant qu'il* ___ *(pleuvoir).* → *avant que* → subjonctif : ***pleuve***.\n4. *Je pars après qu'il* ___ *(arriver).* → *après que* → indicatif : ***est arrivé***.\n\n**Exemple 3 : consignes de sortie (modèle pour la rédaction)**\n*Il faut que vous* ***soyez*** *à l'heure devant le car. Je veux que chacun* ***ait*** *une bouteille d'eau. Il est important que nous* ***allions*** *ensemble vers le bassin des nénuphars géants. Je souhaite que vous* ***fassiez*** *attention aux plantes. Il faut que vous* ***puissiez*** *répondre aux questions du questionnaire.*"
      },
      {
        "title": "Common mistakes",
        "body": "1. **« J'espère qu'il vienne »** ✗ : *espérer* est suivi de l'indicatif → *qu'il* ***viendra*** ✓.\n2. **Subjonctif avec le même sujet** : *Je veux que je parte* ✗ → *Je veux* ***partir*** ✓.\n3. **Oublier le -i- de nous/vous** : *que nous voyons* (indicatif) ≠ *que nous* ***voyions*** (subjonctif).\n4. **Confondre *aie* et *ait*** : *que j'****aie****, qu'il* ***ait***.\n5. **Subjonctif après *parce que*** : *parce qu'il soit* ✗ → *parce qu'il* ***est*** ✓.\n6. **Subjonctif après *après que*** : on écrit *après qu'il* ***est*** *parti*."
      }
    ],
    "facts": [
      {
        "name": "Subjonctif",
        "note": "Mode de ce qui est voulu, souhaité, craint ou douteux ; toujours introduit par « que »."
      },
      {
        "name": "Terminaisons",
        "note": "-e, -es, -e, -ions, -iez, -ent, ajoutées au radical de « ils » au présent."
      },
      {
        "name": "Déclencheurs",
        "note": "Il faut que, vouloir que, avoir peur que, douter que, bien que, pour que, avant que."
      },
      {
        "name": "Exception",
        "note": "Après « espérer que » et « penser que » (affirmatifs), on emploie l'indicatif."
      },
      {
        "name": "Même sujet : infinitif",
        "note": "Je veux partir (même sujet) / Je veux que tu partes (sujets différents)."
      },
      {
        "name": "Penser et croire",
        "note": "Indicatif à l'affirmatif, subjonctif possible à la forme négative : « Je ne pense pas qu'il vienne »."
      },
      {
        "name": "Avant que / après que",
        "note": "Avant que + subjonctif ; après que + indicatif."
      }
    ],
    "quiz": [
      {
        "q": "Complète : Il faut que tu ___ tes devoirs.",
        "options": [
          "fais",
          "fasses",
          "feras",
          "faisais"
        ],
        "answer": 1,
        "why": "« Il faut que » exige le subjonctif : que tu fasses."
      },
      {
        "q": "Complète : J'espère qu'il ___ beau demain.",
        "options": [
          "fera",
          "fasse",
          "fit",
          "faisant"
        ],
        "answer": 0,
        "why": "Après « espérer que » à l'affirmatif, on emploie l'indicatif."
      },
      {
        "q": "Quel est le subjonctif de « être » à « nous » ?",
        "options": [
          "que nous sommes",
          "que nous serons",
          "que nous soyons",
          "que nous étions"
        ],
        "answer": 2,
        "why": "Être est irrégulier : que nous soyons."
      },
      {
        "q": "Quelle conjonction est suivie du subjonctif ?",
        "options": [
          "parce que",
          "pendant que",
          "après que",
          "bien que"
        ],
        "answer": 3,
        "why": "« Bien que » exprime la concession et se construit avec le subjonctif."
      },
      {
        "q": "Complète : Je veux que vous ___ (faire) vos lits.",
        "options": [
          "faites",
          "ferez",
          "faisiez",
          "fassiez"
        ],
        "answer": 3,
        "why": "Faire au subjonctif, à vous : que vous fassiez."
      },
      {
        "q": "Quelle phrase est correcte ?",
        "options": [
          "Je suis sûr qu'il vient.",
          "Je suis sûr qu'il vienne.",
          "Je suis sûr qu'il venir.",
          "Je suis sûr qu'il viennes."
        ],
        "answer": 0,
        "why": "La certitude se construit avec l'indicatif."
      },
      {
        "q": "Complète : Je veux ___ à la plage.",
        "options": [
          "que j'aille",
          "aller",
          "que je vais",
          "allant"
        ],
        "answer": 1,
        "why": "Même sujet pour les deux verbes : on utilise l'infinitif."
      },
      {
        "q": "Complète : Bien qu'il ___ fatigué, il continue.",
        "options": [
          "est",
          "sera",
          "soit",
          "était"
        ],
        "answer": 2,
        "why": "Bien que est toujours suivi du subjonctif."
      },
      {
        "q": "Subjonctif de « pouvoir » à « tu » :",
        "options": [
          "que tu puisses",
          "que tu peux",
          "que tu pourras",
          "que tu pouvais"
        ],
        "answer": 0,
        "why": "Pouvoir a un radical irrégulier : puiss-."
      },
      {
        "q": "Complète : Je ne crois pas qu'il ___ raison.",
        "options": [
          "a",
          "aura",
          "avait",
          "ait"
        ],
        "answer": 3,
        "why": "Croire à la forme négative entraîne souvent le subjonctif : ait."
      }
    ],
    "written": {
      "prompt": "Ta classe prépare une sortie au Jardin de Pamplemousses. Écris six consignes que le professeur donne aux élèves en commençant par « Il faut que… », « Je veux que… » ou « Je souhaite que… ». Utilise au moins trois verbes irréguliers (être, avoir, aller, faire, pouvoir).",
      "outline": "Six phrases correctes avec une expression de volonté ou d'obligation + que + subjonctif ; au moins trois verbes irréguliers bien conjugués (soyez, ayez, alliez, fassiez, puissiez) ; accords sujet-verbe justes ; consignes adaptées au contexte de la sortie."
    },
    "cards": [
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
      ],
      [
        "Subjonctif de « faire », nous ?",
        "Que nous fassions."
      ],
      [
        "Bien que + … ?",
        "Subjonctif."
      ],
      [
        "Même sujet : je veux que je… ?",
        "Non : je veux + infinitif (je veux partir)."
      ]
    ],
    "practice": [
      {
        "prompt": "Conjugue le verbe entre parenthèses au mode qui convient (subjonctif ou indicatif) :\n1) Il faut que nous (partir) tôt.\n2) Je sais que tu (avoir) raison.\n3) Ma mère est contente que je (réussir).\n4) J'espère que vous (venir) demain.\n5) Il travaille pour que ses enfants (pouvoir) étudier.\n6) Je ne pense pas qu'elle (savoir) nager.",
        "outline": "1 point chacun (6).\n1) partions 2) as 3) réussisse 4) viendrez (accepter venez) 5) puissent 6) sache"
      },
      {
        "prompt": "Écris une lettre de 150 mots à un(e) ami(e) qui va venir passer les vacances chez toi à Maurice. Exprime tes souhaits, tes craintes et tes conseils. Emploie au moins six verbes au subjonctif (dont trois irréguliers), une phrase avec « bien que », une avec « pour que », et une phrase où l'infinitif remplace le subjonctif. Souligne ces verbes.",
        "outline": "Sur 15.\n- Forme de la lettre familière respectée (lieu, date, formule d'appel, formule finale) (2).\n- Six subjonctifs corrects dont trois irréguliers (6).\n- « bien que » et « pour que » bien employés (2).\n- Une construction infinitive correcte avec le même sujet (1).\n- Cohérence, vocabulaire, orthographe (4)."
      }
    ]
  },
  {
    "id": "discours-rapporte",
    "grade": 9,
    "title": "Le discours direct et indirect",
    "summary": "Rapporter les paroles de quelqu'un en passant du discours direct au discours indirect sans erreur de temps, de pronoms ni de repères.",
    "sections": [
      {
        "title": "Le discours direct",
        "body": "Au **discours direct**, on rapporte les paroles **telles qu'elles ont été prononcées**.\n\n- On utilise les **deux-points** et les **guillemets** (ou des tirets dans un dialogue).\n- Un **verbe de parole** introduit ou suit les paroles : *dire, répondre, demander, s'écrier, murmurer, affirmer*.\n- Quand le verbe est après les paroles, le sujet est **inversé** : *« J'arrive », **dit Zoé**.*\n\n*Kavi a demandé : « Est-ce que tu viens à la plage demain ? »*\n\nLe discours direct rend un récit **vivant** ; varier les verbes de parole montre le ton du personnage (*chuchoter, protester, hurler*)."
      },
      {
        "title": "Le discours indirect",
        "body": "Au **discours indirect**, les paroles sont **intégrées** dans le récit, dans une proposition subordonnée. Il n'y a plus de guillemets.\n\n**Ce qui change** :\n\n1. **Les pronoms et possessifs** : *je* → *il/elle* ; *mon* → *son*.\n2. **Le mot de liaison** : affirmation → **que** ; question fermée → **si** ; question ouverte → **où, quand, comment, pourquoi** ; *qu'est-ce que* → **ce que**.\n3. **Les temps**, si le verbe introducteur est au passé :\n\n| Direct | Indirect |\n|---|---|\n| présent | imparfait |\n| passé composé | plus-que-parfait |\n| futur | conditionnel présent |\n\n4. **Les repères** : *aujourd'hui* → *ce jour-là* ; *demain* → *le lendemain* ; *hier* → *la veille* ; *ici* → *là*.\n\n**Exemple** : *Kavi a demandé : « Est-ce que tu viens à la plage demain ? »* → *Kavi a demandé **si** je **venais** à la plage **le lendemain**.*"
      },
      {
        "title": "Les verbes introducteurs et les transformations",
        "body": "**Varier les verbes de parole.** Au lieu de répéter *dire*, choisis un verbe précis qui montre le ton ou l'intention :\n- pour affirmer : *affirmer, déclarer, expliquer, annoncer, préciser* ;\n- pour questionner : *demander, s'interroger, vouloir savoir* ;\n- pour répondre : *répondre, répliquer, rétorquer* ;\n- pour un sentiment : *crier, murmurer, s'exclamer, se plaindre, avouer* ;\n- pour un ordre : *ordonner, conseiller, supplier* (+ *de* + infinitif).\n\n**Les questions**\n| Discours direct | Discours indirect |\n|---|---|\n| *« Tu viens ? »* (oui/non) | *Il demande* ***si*** *je viens.* |\n| *« Qu'est-ce que tu fais ? »* | *Il demande* ***ce que*** *je fais.* |\n| *« Qu'est-ce qui se passe ? »* | *Il demande* ***ce qui*** *se passe.* |\n| *« Où vas-tu ? »* | *Il demande* ***où*** *je vais.* |\n| *« Pourquoi pleures-tu ? »* | *Il demande* ***pourquoi*** *je pleure.* |\n\nAu discours indirect, **pas d'inversion du sujet** et **pas de point d'interrogation**.\n\n**Les ordres** : l'impératif devient **de + infinitif**. *« Range ta chambre ! »* → *Elle m'ordonne* ***de ranger*** *ma chambre.*\n\n**La concordance des temps** (verbe introducteur au passé)\n\n| Direct | Indirect |\n|---|---|\n| présent : *« Je suis prêt. »* | imparfait : *qu'il* ***était*** *prêt* |\n| passé composé : *« J'ai fini. »* | plus-que-parfait : *qu'il* ***avait fini*** |\n| futur : *« Je viendrai. »* | conditionnel présent : *qu'il* ***viendrait*** |\n| imparfait | reste à l'imparfait |\n\n**Les repères** : *aujourd'hui → ce jour-là* ; *hier → la veille* ; *demain → le lendemain* ; *ici → là* ; *maintenant → à ce moment-là* ; *la semaine prochaine → la semaine suivante*.\n\nSi le verbe introducteur est au **présent**, les temps ne changent pas : *Il dit qu'il* ***viendra*** *demain.*\n\n**Le discours indirect libre** (pour aller plus loin) : les paroles ou pensées sont rapportées sans verbe introducteur ni *que*, mais avec les temps du récit. *Il regarda le ciel. Il pleuvrait sûrement demain ; il faudrait rentrer les bateaux.*"
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : le dialogue de la rédaction**\n- *Priya a dit : « Je vais à Grand-Baie aujourd'hui. »*\n  → *Priya a dit* ***qu'elle allait*** *à Grand-Baie* ***ce jour-là****.* (je → elle ; présent → imparfait ; aujourd'hui → ce jour-là)\n- *Sa mère a demandé : « Avec qui pars-tu ? »*\n  → *Sa mère lui a demandé* ***avec qui elle partait****.* (pas d'inversion, pas de « ? »)\n- *Priya a répondu : « Mes amies m'ont invitée et nous rentrerons demain. »*\n  → *Priya a répondu que* ***ses amies l'avaient invitée*** *et* ***qu'elles rentreraient le lendemain****.* (passé composé → plus-que-parfait ; futur → conditionnel ; demain → le lendemain)\n\n**Exemple 2 : de l'indirect au direct**\n*Le professeur a demandé aux élèves s'ils avaient fini leur exercice.*\n→ *Le professeur a demandé aux élèves : « Avez-vous fini votre exercice ? »*\n\n**Exemple 3 : un ordre**\n*« Ne touchez pas aux coraux ! » a dit le guide.* → *Le guide nous a dit* ***de ne pas toucher*** *aux coraux.*"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Garder les guillemets** au discours indirect : ils disparaissent.\n2. **Garder l'inversion** : *Il demande où vas-tu* ✗ → *où je vais* ✓.\n3. **Oublier la concordance** : *Il a dit qu'il viendra* ✗ → *qu'il* ***viendrait*** ✓.\n4. **Oublier de changer les pronoms et possessifs** : *ma* chambre → *sa* chambre.\n5. **Écrire « si il »** : on élide → ***s'il***.\n6. **« Il m'a demandé qu'est-ce que je voulais »** ✗ → *ce que je voulais* ✓."
      }
    ],
    "facts": [
      {
        "name": "Discours direct",
        "note": "Paroles citées telles quelles, avec deux-points et guillemets."
      },
      {
        "name": "Discours indirect",
        "note": "Paroles intégrées dans une subordonnée introduite par que, si, où, ce que…, sans guillemets."
      },
      {
        "name": "Concordance des temps",
        "note": "Verbe introducteur au passé : présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel."
      },
      {
        "name": "Repères de temps",
        "note": "Demain → le lendemain ; hier → la veille ; aujourd'hui → ce jour-là."
      },
      {
        "name": "Ordre au discours indirect",
        "note": "Impératif → de + infinitif : « Range ! » → Elle m'ordonne de ranger."
      },
      {
        "name": "Questions au discours indirect",
        "note": "si (oui/non), ce que, ce qui, où, pourquoi… sans inversion ni point d'interrogation."
      },
      {
        "name": "Verbe introducteur au présent",
        "note": "Les temps ne changent pas : « Il dit qu'il viendra »."
      }
    ],
    "quiz": [
      {
        "q": "Mila a dit : « Je suis fatiguée. » Au discours indirect :",
        "options": [
          "Mila a dit qu'elle est fatiguée.",
          "Mila a dit que je suis fatiguée.",
          "Mila a dit qu'elle était fatiguée.",
          "Mila a dit si elle était fatiguée."
        ],
        "answer": 2,
        "why": "Je → elle, et le présent devient imparfait après un verbe au passé."
      },
      {
        "q": "Pour rapporter une question fermée (réponse oui/non), on utilise :",
        "options": [
          "si",
          "que",
          "ce que",
          "quoi"
        ],
        "answer": 0,
        "why": "Une question fermée devient « si » au discours indirect."
      },
      {
        "q": "« demain » devient au discours indirect :",
        "options": [
          "la veille",
          "le lendemain",
          "ce jour-là",
          "hier"
        ],
        "answer": 1,
        "why": "Le jour d'après, vu du passé, est « le lendemain »."
      },
      {
        "q": "Jean a dit : « Je partirai. » →",
        "options": [
          "Jean a dit qu'il partira.",
          "Jean a dit qu'il partait.",
          "Jean a dit qu'il était parti.",
          "Jean a dit qu'il partirait."
        ],
        "answer": 3,
        "why": "Le futur devient conditionnel présent après un verbe au passé."
      },
      {
        "q": "« Range ta chambre ! » dit-elle. → Elle me dit ___ ma chambre.",
        "options": [
          "que je range",
          "range",
          "de ranger",
          "si je range"
        ],
        "answer": 2,
        "why": "Un ordre devient de + infinitif."
      },
      {
        "q": "« Qu'est-ce qui se passe ? » → Il demande ___ se passe.",
        "options": [
          "qu'est-ce qui",
          "que",
          "si",
          "ce qui"
        ],
        "answer": 3,
        "why": "Qu'est-ce qui devient ce qui au discours indirect."
      },
      {
        "q": "Il a dit : « J'ai perdu mes clés. » →",
        "options": [
          "Il a dit qu'il avait perdu ses clés.",
          "Il a dit qu'il a perdu mes clés.",
          "Il a dit qu'il perdrait ses clés.",
          "Il a dit : il avait perdu ses clés."
        ],
        "answer": 0,
        "why": "Passé composé → plus-que-parfait ; mes → ses."
      },
      {
        "q": "Elle dit : « Je viendrai. » → Elle dit qu'elle ___.",
        "options": [
          "viendrait",
          "viendra",
          "venait",
          "était venue"
        ],
        "answer": 1,
        "why": "Le verbe introducteur est au présent : le temps ne change pas."
      },
      {
        "q": "« Où vas-tu ? » m'a-t-il demandé. →",
        "options": [
          "Il m'a demandé où vas-tu.",
          "Il m'a demandé où j'allais.",
          "Il m'a demandé si où j'allais.",
          "Il m'a demandé où je vais ?"
        ],
        "answer": 1,
        "why": "Pas d'inversion ; présent → imparfait."
      },
      {
        "q": "« ici » devient au discours indirect :",
        "options": [
          "là",
          "demain",
          "ce jour",
          "ailleurs ici"
        ],
        "answer": 0,
        "why": "Le repère de lieu ici devient là."
      }
    ],
    "written": {
      "prompt": "Transforme ce dialogue au discours indirect, en commençant chaque phrase par un verbe de parole au passé.\n\nPriya a dit : « Je vais à Grand-Baie aujourd'hui. »\nSa mère a demandé : « Avec qui pars-tu ? »\nPriya a répondu : « Mes amies m'ont invitée et nous rentrerons demain. »",
      "outline": "Priya a dit qu'elle allait à Grand-Baie ce jour-là. Sa mère lui a demandé avec qui elle partait. Priya a répondu que ses amies l'avaient invitée et qu'elles rentreraient le lendemain. Points : pronoms et possessifs (je → elle, mes → ses), mots de liaison (que, avec qui), temps (imparfait, plus-que-parfait, conditionnel), repères (ce jour-là, le lendemain), pas de guillemets."
    },
    "cards": [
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
      ],
      [
        "Futur au direct → … à l'indirect (passé) ?",
        "Conditionnel présent."
      ],
      [
        "Impératif au discours indirect ?",
        "de + infinitif."
      ],
      [
        "« demain » au discours indirect ?",
        "le lendemain."
      ]
    ],
    "practice": [
      {
        "prompt": "Mets au discours indirect en commençant par « Il a dit que… » ou « Il a demandé… » :\n1) « Je suis malade. »\n2) « Tu as faim ? »\n3) « J'ai raté le bus hier. »\n4) « Ferme la fenêtre ! »",
        "outline": "2 points chacun (8) : 1 pour la structure, 1 pour les temps/pronoms/repères.\n1) Il a dit qu'il était malade.\n2) Il m'a demandé si j'avais faim.\n3) Il a dit qu'il avait raté le bus la veille.\n4) Il m'a dit (ordonné) de fermer la fenêtre."
      },
      {
        "prompt": "Raconte en 150 mots environ, au passé et au discours indirect, une conversation entre un pêcheur de Mahébourg et un touriste qui veut faire une sortie en mer. Rapporte au moins deux questions (une fermée, une ouverte), un ordre et une promesse au futur. Utilise au moins cinq verbes introducteurs différents.",
        "outline": "Sur 15.\n- Récit cohérent au passé (2).\n- Question fermée avec si / question ouverte bien transformées (3).\n- Ordre avec de + infinitif (2) ; promesse au conditionnel (2).\n- Concordance des temps et repères corrects dans tout le texte (3).\n- Cinq verbes introducteurs variés et justes (2) ; orthographe (1)."
      }
    ]
  },
  {
    "id": "resume-g9",
    "grade": 9,
    "title": "Résumer un texte",
    "summary": "Réduire un texte au quart ou au tiers de sa longueur en gardant ses idées essentielles, dans l'ordre et avec ses propres mots.",
    "sections": [
      {
        "title": "Les règles du résumé",
        "body": "**Résumer**, c'est réduire un texte en gardant **l'essentiel** de son sens.\n\nUn bon résumé :\n\n- respecte **l'ordre des idées** du texte ;\n- garde le **point de vue** de l'auteur (on ne donne pas son avis) ;\n- n'ajoute **aucune idée nouvelle** ;\n- est écrit avec **ses propres mots** (on évite de recopier des phrases entières) ;\n- respecte le **nombre de mots** demandé (souvent avec une marge de 10 %).\n\nOn **supprime** : les exemples secondaires, les répétitions, les anecdotes, les chiffres de détail.\nOn **garde** : la thèse, les arguments principaux, la conclusion, et les **liens logiques** entre eux.\n\n**Calcul** : un texte de 400 mots à résumer au quart donne **100 mots**, donc entre 90 et 110 mots."
      },
      {
        "title": "La méthode en quatre étapes",
        "body": "1. **Lire** le texte deux fois. Trouver le thème et l'idée principale.\n2. **Repérer** les paragraphes et souligner, dans chacun, l'idée clé. Entourer les connecteurs (*mais, donc, en effet*).\n3. **Reformuler** chaque idée clé en une phrase courte avec ses mots. On remplace une énumération par un mot général : *les tortues, les dauphins et les poissons-perroquets* → *la faune marine*.\n4. **Rédiger** un texte suivi avec des connecteurs, puis **compter** les mots.\n\n**Exemple** :\n*Texte* : « Chaque week-end, des centaines de familles se rendent à la plage de Flic en Flac. Elles y laissent souvent bouteilles, sacs et emballages, qui finissent dans le lagon et menacent les coraux. »\n*Résumé* : *Les visiteurs nombreux du week-end polluent la plage, ce qui menace le lagon.*"
      },
      {
        "title": "Repérer la structure du texte",
        "body": "Avant de résumer, il faut **comprendre comment le texte est construit**. Un texte argumentatif ou explicatif suit presque toujours un fil logique :\n- une **thèse** ou une idée générale ;\n- des **arguments** ou des étapes, souvent introduits par des connecteurs (*d'abord, de plus, cependant, ainsi*) ;\n- des **exemples** qui illustrent ;\n- une **conclusion** ou une ouverture.\n\n**Méthode de lecture active**\n1. Lis le texte une première fois en entier pour saisir le **thème** (de quoi parle-t-on ?) et la **thèse** (que pense l'auteur ?).\n2. Relis en **entourant les connecteurs** : ils montrent le passage d'une idée à l'autre.\n3. Délimite les **paragraphes logiques** (ils ne correspondent pas toujours aux alinéas) et donne un titre de trois ou quatre mots à chacun.\n4. **Souligne** les idées principales ; **barre** les exemples, les chiffres, les répétitions.\n\n**Reformuler sans trahir**\n- Remplace une énumération par un **mot générique** : *les bus, les taxis et les voitures* → *la circulation*.\n- Transforme une phrase en **groupe nominal** : *Les prix ont beaucoup augmenté* → *la forte hausse des prix*.\n- Utilise des **synonymes** : *réduire* → *diminuer* ; *une chance* → *une opportunité*.\n- **Garde les connecteurs logiques** : ils montrent le raisonnement de l'auteur.\n\n**Compter les mots** : un mot est un ensemble de lettres entre deux espaces ou apostrophes ; *l'île* = deux mots ; *c'est-à-dire* = quatre mots ; un nombre écrit en chiffres = un mot. Indique le total à la fin entre parenthèses si on te le demande.\n\n**Tolérance** : on accepte généralement **10 % en plus ou en moins**. Pour 60 mots : entre 54 et 66."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple : le texte sur le Metro Express** (environ 100 mots, à réduire à 60).\n\n**1. Thème et thèse** : le Metro Express a transformé les déplacements ; malgré des inconvénients, c'est une chance.\n\n**2. Plan du texte**\n- §1 : changement des habitudes (avant : plus d'une heure dans les embouteillages ; maintenant : liaison régulière).\n- §2 : avantage écologique (électrique → moins de pollution).\n- §3 : inconvénients (longs travaux, commerces gênés).\n- §4 : bilan positif (chance pour l'avenir).\n\n**3. Ce qu'on supprime** : *Curepipe, Port-Louis* (on garde l'idée de trajet entre le plateau et la capitale), *plus d'une heure* (on garde l'idée de lenteur).\n\n**4. Résumé proposé** (64 mots, dans la marge de 54 à 66 ; *l'air* et *l'île* comptent deux mots chacun) :\n*Le Metro Express a modifié la vie quotidienne de nombreux Mauriciens. Alors que les trajets vers la capitale étaient autrefois très lents à cause des bouchons, le tram assure désormais une liaison régulière. Électrique, il diminue aussi la pollution de l'air. Même si son chantier a longtemps gêné riverains et commerçants, la plupart y voient un atout pour l'avenir de l'île.*\n\n**Commentaire** : les idées sont dans l'ordre du texte ; on ne dit pas *je* ; les connecteurs *alors que, aussi, même si* montrent la logique ; les exemples précis ont été généralisés."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Commenter ou donner son avis** (*Je trouve que c'est bien*) : interdit dans un résumé.\n2. **Recopier des phrases du texte** : il faut reformuler.\n3. **Changer l'ordre des idées** ou mélanger les paragraphes.\n4. **Oublier une idée importante** (souvent la nuance ou l'objection : *cependant…*).\n5. **Écrire « l'auteur dit que… »** à chaque phrase : on résume **à la place de l'auteur**, en gardant son point de vue.\n6. **Ne pas respecter le nombre de mots** : au-delà de la marge de 10 %, on perd des points."
      }
    ],
    "facts": [
      {
        "name": "Résumé",
        "note": "Texte réduit qui garde l'essentiel, dans l'ordre, sans avis personnel ni idée nouvelle."
      },
      {
        "name": "Longueur",
        "note": "Respecter le nombre de mots demandé, à environ 10 % près."
      },
      {
        "name": "Généralisation",
        "note": "Remplacer une liste par un mot englobant : pommes, mangues, litchis → fruits."
      },
      {
        "name": "Énonciation",
        "note": "Garder le point de vue de l'auteur ; ne pas écrire « l'auteur dit que »."
      },
      {
        "name": "Tolérance",
        "note": "On accepte généralement 10 % de mots en plus ou en moins."
      },
      {
        "name": "Compter les mots",
        "note": "Un mot = lettres entre deux espaces ou apostrophes : « l'île » compte deux mots."
      },
      {
        "name": "Connecteurs",
        "note": "Il faut garder les liens logiques du texte (cause, opposition, conséquence)."
      }
    ],
    "quiz": [
      {
        "q": "Un texte de 360 mots doit être résumé au tiers. Combien de mots environ ?",
        "options": [
          "90",
          "120",
          "180",
          "240"
        ],
        "answer": 1,
        "why": "360 ÷ 3 = 120 mots."
      },
      {
        "q": "Dans un résumé, on peut :",
        "options": [
          "donner son opinion",
          "ajouter un exemple",
          "changer l'ordre des idées",
          "reformuler avec ses mots"
        ],
        "answer": 3,
        "why": "Le résumé reformule ; il ne juge pas et ne modifie ni l'ordre ni le contenu."
      },
      {
        "q": "« Les letchis, les mangues et les ananas » peut devenir :",
        "options": [
          "les fruits",
          "les légumes",
          "les produits",
          "les arbres"
        ],
        "answer": 0,
        "why": "Le mot général qui couvre les trois est « fruits »."
      },
      {
        "q": "Que supprime-t-on en priorité ?",
        "options": [
          "la thèse",
          "la conclusion",
          "les exemples secondaires",
          "les connecteurs logiques"
        ],
        "answer": 2,
        "why": "Les exemples de détail ne sont pas essentiels au sens."
      },
      {
        "q": "Combien de mots compte « l'île » dans un résumé ?",
        "options": [
          "un",
          "trois",
          "deux",
          "zéro"
        ],
        "answer": 2,
        "why": "L'apostrophe sépare deux mots : l' et île."
      },
      {
        "q": "Pour un résumé de 80 mots, quelle longueur est acceptable ?",
        "options": [
          "entre 40 et 60 mots",
          "exactement 100 mots",
          "entre 90 et 110 mots",
          "entre 72 et 88 mots"
        ],
        "answer": 3,
        "why": "80 ± 10 % donne entre 72 et 88 mots."
      },
      {
        "q": "Dans un résumé, on écrit :",
        "options": [
          "à la place de l'auteur, sans « je » personnel",
          "« L'auteur dit que » à chaque phrase",
          "son avis à la fin",
          "les citations exactes"
        ],
        "answer": 0,
        "why": "Le résumé reprend l'énonciation de l'auteur, sans commentaire."
      },
      {
        "q": "« Les prix ont beaucoup augmenté » peut devenir, en groupe nominal :",
        "options": [
          "Les prix sont là.",
          "la forte hausse des prix",
          "Les prix ont augmenté beaucoup.",
          "J'ai vu les prix."
        ],
        "answer": 1,
        "why": "La nominalisation transforme le verbe augmenter en nom hausse."
      },
      {
        "q": "Quelle information doit-on garder ?",
        "options": [
          "un chiffre donné comme exemple",
          "une anecdote",
          "l'idée nuancée introduite par « cependant »",
          "le nom d'un témoin"
        ],
        "answer": 2,
        "why": "Les nuances et objections font partie du raisonnement."
      },
      {
        "q": "À quoi sert d'entourer les connecteurs en lisant ?",
        "options": [
          "À décorer le texte",
          "À compter les mots",
          "À trouver les exemples",
          "À repérer le passage d'une idée à l'autre"
        ],
        "answer": 3,
        "why": "Les connecteurs révèlent la structure logique du texte."
      }
    ],
    "written": {
      "prompt": "Résume en 60 mots environ (entre 54 et 66) le texte suivant :\n\n« Le Metro Express a changé les habitudes de nombreux Mauriciens. Autrefois, il fallait parfois plus d'une heure pour aller de Curepipe à Port-Louis aux heures de pointe, coincé dans les embouteillages. Aujourd'hui, le tram relie les villes du plateau à la capitale de façon régulière. Il est électrique, ce qui réduit la pollution de l'air. Cependant, certains habitants regrettent les travaux qui ont duré longtemps et les commerces gênés pendant le chantier. Malgré ces difficultés, beaucoup pensent que ce moyen de transport moderne est une chance pour l'avenir de l'île. »",
      "outline": "Idées dans l'ordre : 1) le Metro Express a changé les déplacements ; 2) avant : trajets longs à cause des embouteillages ; 3) aujourd'hui : liaison régulière entre le plateau et la capitale ; 4) il est électrique, donc moins polluant ; 5) inconvénients : longs travaux, commerces gênés ; 6) conclusion : globalement une chance pour l'avenir. Reformulation personnelle, connecteurs (cependant, malgré), pas d'avis personnel, 54 à 66 mots, nombre de mots indiqué."
    },
    "cards": [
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
      ],
      [
        "Tolérance pour un résumé de 60 mots ?",
        "Entre 54 et 66 mots (± 10 %)."
      ],
      [
        "Quatre étapes du résumé ?",
        "Comprendre, repérer les idées, reformuler, vérifier (mots, ordre, sens)."
      ],
      [
        "Nominalisation ?",
        "Transformer un verbe en nom : augmenter → la hausse."
      ]
    ],
    "practice": [
      {
        "prompt": "Trouve un mot générique pour chaque énumération :\n1) les mangues, les letchis, les goyaves\n2) le football, le volley, la natation\n3) le cyclone, les inondations, la sécheresse\n4) le médecin, l'infirmière, le pharmacien",
        "outline": "1 point chacun (4) : 1) les fruits (tropicaux) 2) les sports 3) les catastrophes naturelles / phénomènes climatiques 4) les professionnels de santé / le personnel médical."
      },
      {
        "prompt": "Ce texte compte environ 100 mots. Résume-le à la moitié environ (entre 45 et 55 mots).\n\n« Les récifs coralliens qui entourent Maurice sont de véritables trésors. Ils abritent une multitude de poissons, de crustacés et de coquillages, et ils protègent les plages en brisant la force des vagues. Pourtant, ils sont aujourd'hui menacés. Le réchauffement de l'eau provoque le blanchissement des coraux, tandis que la pollution venue des rivières et certaines pratiques de pêche les abîment. Les touristes qui marchent sur les coraux ou les ramassent aggravent encore la situation. Heureusement, des associations replantent des coraux et sensibilisent les écoles. Chacun peut agir en respectant le lagon et en évitant de jeter des déchets. »",
        "outline": "Sur 10.\nIdées (6) : utilité des récifs (biodiversité / abri pour la faune) ; protection des côtes ; menaces : réchauffement → blanchissement ; pollution et pêche ; comportements des touristes ; solutions : replantation, sensibilisation, gestes de chacun.\nExpression (4) : reformulation, ordre respecté, connecteurs (pourtant, heureusement), nombre de mots respecté, pas de commentaire personnel.\nExemple (51 mots) : « Les récifs mauriciens, riches en espèces marines, protègent aussi les plages contre les vagues. Ils sont pourtant menacés par le réchauffement de l'eau, la pollution, certaines pêches et le comportement imprudent de visiteurs. Heureusement, des associations les replantent et informent les élèves, et chacun peut contribuer en préservant le lagon. »"
      }
    ]
  },
  {
    "id": "argumenter",
    "grade": 9,
    "title": "Le texte argumentatif",
    "summary": "How to present an opinion in French with arguments, examples and connectors.",
    "sections": [
      {
        "title": "La structure",
        "body": "1. **Introduction** : présente le sujet et ta position.\n2. **Développement** : deux ou trois **arguments**, chacun dans un paragraphe, avec un **exemple**.\n3. **Conclusion** : résume et ouvre sur une idée nouvelle.\n\nExprimer son opinion : *Je pense que..., À mon avis..., Il me semble que..., Je suis convaincu(e) que...*\n\n**Thèse, argument, exemple** : trois mots à bien distinguer.\n- La **thèse** est l'opinion défendue : *Les élèves ne devraient pas avoir de portable en classe.*\n- L'**argument** est la raison qui soutient la thèse : *Le portable empêche de se concentrer.*\n- L'**exemple** est un fait précis qui illustre l'argument : *Une seule notification pendant un contrôle peut faire perdre le fil.*\n\n**L'introduction** comporte trois temps : une **amorce** (une phrase d'accroche sur le sujet), la **présentation de la question**, puis l'**annonce de ta position**.\n\n**Le développement** : un paragraphe par argument. Chaque paragraphe suit le schéma **argument → explication → exemple → petite conclusion**. Range les arguments du **moins fort au plus fort**.\n\n**La conclusion** : un **bilan** (rappel de la thèse avec d'autres mots) et une **ouverture** (une nouvelle piste, une proposition)."
      },
      {
        "title": "Les connecteurs logiques",
        "body": "- **Ajouter** : d'abord, ensuite, de plus, en outre, enfin\n- **Opposer** : mais, cependant, pourtant, en revanche, au contraire\n- **Expliquer** : car, parce que, en effet\n- **Conclure** : donc, ainsi, en conclusion, pour conclure\n- **Illustrer** : par exemple, notamment, comme\n\n*Le sport est essentiel* ***car*** *il garde le corps en forme.* ***Par exemple****, nager régulièrement renforce le cœur.* ***Cependant****, il faut éviter les excès.*\n\n**Pour exprimer son opinion** de façon nuancée : *À mon avis, selon moi, il me semble que, je suis convaincu(e) que, je reconnais que… mais…*\n\n**Pour réfuter** (contester l'avis adverse) : *Certains pensent que… Pourtant…* ; *On pourrait objecter que… Cependant…* ; *Il est vrai que… mais…*. Cette **concession** montre que tu connais l'autre point de vue et rend ton texte plus convaincant.\n\n**Les types d'arguments**\n| Type | Exemple |\n|---|---|\n| Fait ou constat | *De nombreux élèves utilisent leur téléphone pour réviser.* |\n| Expérience personnelle | *Mon frère a appris l'anglais grâce à une application.* |\n| Appel aux valeurs | *La sécurité des enfants doit passer avant tout.* |\n| Conséquence | *Si l'on interdit les portables, les parents s'inquiéteront.* |"
      },
      {
        "title": "Convaincre et persuader",
        "body": "**Convaincre**, c'est faire appel à la **raison** : arguments logiques, faits, exemples précis.\n**Persuader**, c'est faire appel aux **sentiments** du lecteur : émotion, humour, indignation.\n\nUn bon texte argumentatif mêle les deux, mais à l'école on attend surtout des **arguments solides et bien organisés**.\n\n**Procédés pour persuader**\n- **La question rhétorique** : *Peut-on vraiment apprendre en regardant son écran toutes les cinq minutes ?*\n- **L'apostrophe** : on s'adresse directement au lecteur. *Chers parents, réfléchissez…*\n- **Le vocabulaire mélioratif ou péjoratif** : *un outil précieux* / *une dépendance inquiétante*.\n- **L'énumération** et le **rythme ternaire** : *apprendre, communiquer, se protéger*.\n- **L'exemple frappant** : une situation concrète qui touche le lecteur.\n\n**Rester clair et poli** : on n'insulte pas l'adversaire, on discute ses idées. Évite les généralisations comme *tout le monde sait que…* : préfère *beaucoup de gens pensent que…*.\n\n**Marqueurs de modalisation** (pour montrer son degré de certitude) : *sans doute, peut-être, certainement, il est évident que, il semble que*."
      },
      {
        "title": "Worked examples",
        "body": "**Sujet** : « Les élèves devraient-ils avoir un téléphone portable à l'école ? »\n\n**Introduction modèle**\n*Aujourd'hui, presque tous les adolescents possèdent un téléphone portable (amorce). Faut-il pour autant les autoriser à l'école (question) ? À mon avis, le portable doit rester dans le sac pendant les cours, même s'il peut être utile en dehors (thèse nuancée).*\n\n**Paragraphe modèle** (argument → explication → exemple → conclusion)\n*D'abord, le téléphone nuit à la concentration (argument). En effet, chaque vibration détourne l'attention, et il faut ensuite du temps pour se remettre au travail (explication). Par exemple, un élève qui lit un message pendant une explication de mathématiques peut perdre le fil de toute la leçon (exemple). Ainsi, le portable en classe gêne l'apprentissage (conclusion partielle).*\n\n**Paragraphe de concession**\n*Certes, le portable permet de prévenir ses parents en cas de problème, par exemple lorsqu'un bus est en retard. Cependant, il suffit de l'allumer à la sortie des cours pour garder cet avantage.*\n\n**Conclusion modèle**\n*En définitive, le portable est un outil utile, mais sa place n'est pas en classe. Pourquoi ne pas créer, dans chaque collège, une charte écrite avec les élèves pour en fixer les règles ?* (bilan + ouverture)"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Confondre argument et exemple** : un exemple ne suffit pas sans l'idée générale qu'il illustre.\n2. **Ne pas donner clairement sa position** dans l'introduction.\n3. **Un seul gros paragraphe** : il faut un alinéa par argument.\n4. **Répéter le même connecteur** (*et, et, et…*) : varie *de plus, en outre, par ailleurs*.\n5. **Une conclusion qui ajoute un nouvel argument** : la conclusion fait le bilan.\n6. **Un ton familier** (*c'est nul, trop cool*) : on utilise un registre courant ou soutenu."
      }
    ],
    "facts": [
      {
        "name": "Structure argumentative",
        "note": "Introduction, arguments avec exemples, conclusion."
      },
      {
        "name": "Connecteurs d'opposition",
        "note": "mais, cependant, pourtant, en revanche."
      },
      {
        "name": "Exprimer son opinion",
        "note": "Je pense que, à mon avis, il me semble que."
      },
      {
        "name": "Thèse / argument / exemple",
        "note": "Thèse = opinion défendue ; argument = raison ; exemple = fait précis qui illustre."
      },
      {
        "name": "Concession",
        "note": "Reconnaître une partie de l'avis adverse avant de le contester : « Certes…, mais… »."
      },
      {
        "name": "Convaincre / persuader",
        "note": "Convaincre fait appel à la raison ; persuader fait appel aux sentiments."
      }
    ],
    "quiz": [
      {
        "q": "Quel connecteur exprime une opposition ?",
        "options": [
          "de plus",
          "cependant",
          "donc",
          "par exemple"
        ],
        "answer": 1,
        "why": "Cependant oppose deux idées."
      },
      {
        "q": "« En effet » sert à :",
        "options": [
          "conclure",
          "expliquer",
          "ajouter",
          "illustrer"
        ],
        "answer": 1,
        "why": "En effet introduit une explication."
      },
      {
        "q": "Où donne-t-on sa position ?",
        "options": [
          "Seulement à la fin",
          "Dès l'introduction",
          "Jamais",
          "Dans les exemples"
        ],
        "answer": 1,
        "why": "L'introduction présente le sujet et la position."
      },
      {
        "q": "Quel connecteur sert à conclure ?",
        "options": [
          "ensuite",
          "pourtant",
          "ainsi",
          "car"
        ],
        "answer": 2,
        "why": "Ainsi peut introduire une conclusion."
      },
      {
        "q": "« Une notification pendant un contrôle peut faire perdre le fil » est :",
        "options": [
          "une thèse",
          "un exemple",
          "une conclusion",
          "une amorce"
        ],
        "answer": 1,
        "why": "C'est un fait précis qui illustre l'argument."
      },
      {
        "q": "« Certes…, mais… » sert à :",
        "options": [
          "conclure",
          "ajouter un exemple",
          "faire une concession",
          "annoncer le plan"
        ],
        "answer": 2,
        "why": "On reconnaît l'avis adverse avant de le réfuter."
      },
      {
        "q": "Persuader, c'est surtout faire appel :",
        "options": [
          "aux chiffres",
          "à la grammaire",
          "aux dictionnaires",
          "aux sentiments du lecteur"
        ],
        "answer": 3,
        "why": "Persuader touche l'émotion, convaincre touche la raison."
      },
      {
        "q": "Dans quel ordre range-t-on les arguments ?",
        "options": [
          "du moins fort au plus fort",
          "du plus fort au moins fort",
          "au hasard",
          "par ordre alphabétique"
        ],
        "answer": 0,
        "why": "On garde le meilleur pour la fin pour laisser une forte impression."
      },
      {
        "q": "Une conclusion contient :",
        "options": [
          "un nouvel argument",
          "un bilan et une ouverture",
          "l'amorce",
          "uniquement des exemples"
        ],
        "answer": 1,
        "why": "Elle résume la position et ouvre sur une nouvelle piste."
      },
      {
        "q": "« Peut-on vraiment apprendre en regardant son écran ? » est :",
        "options": [
          "une concession",
          "un exemple",
          "une question rhétorique",
          "une thèse neutre"
        ],
        "answer": 2,
        "why": "C'est une question dont la réponse est sous-entendue, pour persuader."
      }
    ],
    "written": {
      "prompt": "« Les élèves devraient-ils avoir un téléphone portable à l'école ? » Écris un texte argumentatif de 150 mots en donnant ton avis avec deux arguments et des exemples.",
      "outline": "Introduction avec position claire; deux arguments en paragraphes avec exemples; au moins quatre connecteurs variés; conclusion; langue globalement correcte."
    },
    "cards": [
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
      ],
      [
        "Les trois temps de l'introduction ?",
        "Amorce, question posée, annonce de la position."
      ],
      [
        "Schéma d'un paragraphe argumentatif ?",
        "Argument → explication → exemple → conclusion partielle."
      ],
      [
        "Concession ?",
        "Certes / Il est vrai que…, mais / cependant…"
      ],
      [
        "Convaincre ou persuader ?",
        "Convaincre : la raison. Persuader : les sentiments."
      ]
    ],
    "practice": [
      {
        "prompt": "Pour chaque argument, trouve un exemple précis :\n1) Le sport est bon pour la santé.\n2) Le tourisme apporte des emplois à Maurice.\n3) Lire développe l'imagination.",
        "outline": "2 points par exemple concret et pertinent (6). Ex. : 1) nager régulièrement renforce le cœur et les muscles ; 2) hôtels, restaurants, guides, plaisanciers embauchent du personnel ; 3) un roman d'aventures fait imaginer des lieux qu'on n'a jamais vus."
      },
      {
        "prompt": "« Faut-il interdire les sacs en plastique à Maurice ? » Rédige un texte argumentatif de 200 à 250 mots : introduction en trois temps, deux arguments développés avec exemples, une concession, et une conclusion avec ouverture. Utilise au moins cinq connecteurs différents et une question rhétorique.",
        "outline": "Sur 20.\n- Introduction complète : amorce, question, thèse (3).\n- Deux arguments clairs, expliqués et illustrés (ex. : pollution du lagon, danger pour les tortues, bouchage des drains) (6).\n- Concession bien formulée et réfutée (3).\n- Conclusion : bilan + ouverture (2).\n- Cinq connecteurs variés et une question rhétorique (3).\n- Langue : orthographe, syntaxe, registre (3)."
      }
    ]
  },
  {
    "id": "connecteurs",
    "grade": 9,
    "title": "Les connecteurs logiques",
    "summary": "Choisir le bon connecteur pour exprimer la cause, la conséquence, l'opposition, l'addition et le but dans un texte organisé.",
    "sections": [
      {
        "title": "Les grandes relations logiques",
        "body": "Les **connecteurs logiques** (ou mots de liaison) relient les idées et montrent leur **relation**.\n\n| Relation | Connecteurs |\n|---|---|\n| **Addition** | et, de plus, en outre, par ailleurs, également |\n| **Cause** | car, parce que, puisque, en effet, grâce à, à cause de |\n| **Conséquence** | donc, ainsi, c'est pourquoi, par conséquent, si bien que |\n| **Opposition / concession** | mais, cependant, pourtant, toutefois, en revanche, bien que, malgré |\n| **But** | pour, afin de, pour que, afin que |\n| **Illustration** | par exemple, notamment, ainsi |\n| **Conclusion** | enfin, en conclusion, en somme, finalement |\n\n**Attention** : *grâce à* introduit une cause **positive**, *à cause de* une cause **négative** :\n*Grâce au tram, Leena arrive à l'heure. À cause des pluies, la route est inondée.*"
      },
      {
        "title": "Bien les utiliser",
        "body": "- **Cause ou conséquence ?** *Il a plu, **donc** le match est annulé* (conséquence). *Le match est annulé **car** il a plu* (cause). La même idée change de sens selon le connecteur.\n- **Construction** : *malgré* + nom (*malgré la pluie*) ; *bien que* + subjonctif (*bien qu'il pleuve*) ; *afin de* + infinitif ; *afin que* + subjonctif.\n- **Ponctuation** : *cependant, en effet, par conséquent* en début de phrase sont suivis d'une **virgule**.\n- **Variété** : ne pas répéter *et* ou *mais* ; dans une rédaction, chaque paragraphe commence souvent par un connecteur d'organisation : *d'abord, ensuite, de plus, enfin*.\n\n**Exemple de paragraphe** :\n*Le tourisme est essentiel pour Maurice. **En effet**, il fait vivre des milliers de familles. **Cependant**, il peut abîmer les lagons. **C'est pourquoi** il faut le gérer avec soin.*"
      },
      {
        "title": "Connecteurs et constructions grammaticales",
        "body": "Un connecteur n'est pas seulement un mot de liaison : il impose une **construction**. Il faut savoir s'il est suivi d'un **nom**, d'une **proposition** à l'indicatif ou au subjonctif, ou d'un **infinitif**.\n\n| Relation | + nom | + indicatif | + subjonctif | + infinitif |\n|---|---|---|---|---|\n| Cause | *à cause de, grâce à, en raison de* | *parce que, puisque, comme, car* | — | — |\n| Conséquence | — | *donc, c'est pourquoi, si bien que, alors* | — | *au point de* |\n| Opposition / concession | *malgré, en dépit de* | *mais, pourtant, cependant, alors que, tandis que* | *bien que, quoique* | — |\n| But | *pour, en vue de* (+ nom) | — | *pour que, afin que* | *pour, afin de* |\n| Addition | *en plus de* | *de plus, en outre, par ailleurs* | — | — |\n\n**Remarques importantes**\n- *Grâce à* introduit une cause **positive** ; *à cause de* une cause **négative** ou neutre.\n- *Comme* (cause) se place en **début de phrase** : *Comme il pleuvait, nous sommes restés.*\n- *Car* et *donc* relient deux propositions principales ; *car* ne commence jamais une phrase.\n- *Alors que* et *tandis que* opposent deux faits simultanés : *Ravi travaille alors que son frère dort.*\n- But avec **même sujet** : *pour* + infinitif ; avec **sujets différents** : *pour que* + subjonctif. *Je travaille pour réussir* / *Je t'aide pour que tu réussisses.*\n\n**La ponctuation** : on met souvent une virgule après un connecteur en tête de phrase (*Cependant, … ; Ainsi, …*) et, dans une phrase, avant *mais*, *car*, *donc* en général."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : identifier la relation**\n*Le lagon est fragile ; il faut ____ éviter de marcher sur les coraux.*\nLe second fait découle du premier → **conséquence** → *donc*.\n\n**Exemple 2 : transformer avec des connecteurs différents** (même idée, construction différente)\n- *Il a plu ; le match a été annulé.*\n- Cause + nom : *Le match a été annulé* ***à cause de*** *la pluie.*\n- Cause + indicatif : *Le match a été annulé* ***parce qu'****il a plu.*\n- Conséquence : *Il a plu,* ***si bien que*** *le match a été annulé.*\n- Opposition : ***Bien qu'****il ait plu, le match a eu lieu.* (sens inverse, avec subjonctif)\n\n**Exemple 3 : paragraphe annoté**\n*Les téléphones portables sont devenus indispensables* ***car*** *(cause) ils permettent de joindre sa famille à tout moment.* ***Cependant*** *(opposition), ils peuvent distraire en classe.* ***C'est pourquoi*** *(conséquence) beaucoup de collèges les font éteindre pendant les cours* ***afin que*** *(but + subjonctif) les élèves* ***puissent*** *se concentrer.* ***En conclusion*** *(conclusion), ils sont utiles à condition d'être bien encadrés.*"
      },
      {
        "title": "Common mistakes",
        "body": "1. **« Malgré que »** : on dit ***bien que*** + subjonctif, ou ***malgré*** + nom.\n2. **« Grâce à la pluie, la fête a été annulée »** : cause négative → ***à cause de***.\n3. **Indicatif après *bien que*** : *bien qu'il est* ✗ → *bien qu'il* ***soit*** ✓.\n4. **Commencer une phrase par *car*** ✗ : utilise *En effet* ou *Comme*.\n5. **Accumuler les connecteurs sans logique** : chaque connecteur doit correspondre à un vrai lien entre les idées.\n6. **Pour que avec le même sujet** : *Je travaille pour que je réussisse* ✗ → *pour réussir* ✓."
      }
    ],
    "facts": [
      {
        "name": "Cause",
        "note": "car, parce que, puisque, en effet, grâce à (positif), à cause de (négatif)."
      },
      {
        "name": "Conséquence",
        "note": "donc, ainsi, c'est pourquoi, par conséquent, si bien que."
      },
      {
        "name": "Opposition",
        "note": "mais, cependant, pourtant, toutefois, en revanche ; malgré + nom ; bien que + subjonctif."
      },
      {
        "name": "But",
        "note": "pour / afin de + infinitif ; pour que / afin que + subjonctif."
      },
      {
        "name": "Malgré / bien que",
        "note": "Malgré + nom ; bien que + subjonctif ; jamais « malgré que »."
      },
      {
        "name": "Pour / pour que",
        "note": "Même sujet : pour + infinitif ; sujets différents : pour que + subjonctif."
      },
      {
        "name": "Car et comme",
        "note": "Car ne commence pas une phrase ; comme (cause) se place en tête de phrase."
      },
      {
        "name": "Addition",
        "note": "de plus, en outre, par ailleurs, également."
      }
    ],
    "quiz": [
      {
        "q": "« Il fait chaud, ___ nous allons nous baigner. »",
        "options": [
          "car",
          "donc",
          "pourtant",
          "bien que"
        ],
        "answer": 1,
        "why": "Aller se baigner est la conséquence de la chaleur."
      },
      {
        "q": "Quel connecteur exprime l'opposition ?",
        "options": [
          "en effet",
          "ainsi",
          "par exemple",
          "toutefois"
        ],
        "answer": 3,
        "why": "« Toutefois » marque une opposition ou une restriction."
      },
      {
        "q": "« ___ la pluie, la fête a eu lieu. »",
        "options": [
          "Malgré",
          "Bien que",
          "Parce que",
          "Afin de"
        ],
        "answer": 0,
        "why": "« Malgré » se construit avec un nom : malgré la pluie."
      },
      {
        "q": "« Zoé travaille ___ réussir. » Le connecteur de but est :",
        "options": [
          "car",
          "donc",
          "afin de",
          "pourtant"
        ],
        "answer": 2,
        "why": "« Afin de » + infinitif exprime le but."
      },
      {
        "q": "« ___ il faisait beau, nous sommes allés à Belle-Mare. »",
        "options": [
          "Car",
          "Donc",
          "Comme",
          "Malgré"
        ],
        "answer": 2,
        "why": "Comme exprime la cause et se place en début de phrase."
      },
      {
        "q": "« Bien qu'il ___ malade, il est venu. »",
        "options": [
          "est",
          "était",
          "sera",
          "soit"
        ],
        "answer": 3,
        "why": "Bien que est suivi du subjonctif."
      },
      {
        "q": "Quel connecteur est suivi d'un nom ?",
        "options": [
          "malgré",
          "bien que",
          "parce que",
          "afin que"
        ],
        "answer": 0,
        "why": "On dit malgré la pluie : malgré + nom."
      },
      {
        "q": "« Ravi lit ___ son frère joue dehors. » (deux faits simultanés opposés)",
        "options": [
          "donc",
          "tandis que",
          "car",
          "afin de"
        ],
        "answer": 1,
        "why": "Tandis que oppose deux actions simultanées."
      },
      {
        "q": "« Je t'explique la leçon ___ tu la comprennes. »",
        "options": [
          "pour que",
          "pour",
          "parce que",
          "donc"
        ],
        "answer": 0,
        "why": "Sujets différents : pour que + subjonctif."
      },
      {
        "q": "« ___ ses efforts, il a réussi son examen. » (cause positive)",
        "options": [
          "À cause de",
          "Malgré",
          "Grâce à",
          "Bien que"
        ],
        "answer": 2,
        "why": "Grâce à introduit une cause positive."
      }
    ],
    "written": {
      "prompt": "Écris un paragraphe argumenté de 100 à 120 mots sur le sujet : « Faut-il interdire les téléphones portables au collège ? ». Utilise au moins six connecteurs différents, dont un de cause, un de conséquence, un d'opposition et un de conclusion. Souligne-les.",
      "outline": "Paragraphe cohérent avec une opinion claire ; au moins six connecteurs différents, soulignés et bien employés (ex. en effet, car, donc, c'est pourquoi, cependant, enfin) ; constructions correctes (malgré + nom, bien que + subjonctif) ; virgules après les connecteurs en tête de phrase ; 100 à 120 mots ; orthographe soignée."
    },
    "cards": [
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
      ],
      [
        "Malgré + … ?",
        "Un nom : malgré la pluie."
      ],
      [
        "Pour + infinitif ou pour que + subjonctif ?",
        "Même sujet : pour + infinitif ; sujets différents : pour que + subjonctif."
      ],
      [
        "Car en début de phrase ?",
        "Non : utiliser « En effet » ou « Comme »."
      ]
    ],
    "practice": [
      {
        "prompt": "Relie les deux phrases avec le connecteur indiqué, en modifiant la construction si nécessaire :\n1) Il y avait du vent. Les pêcheurs sont sortis. (malgré)\n2) La route était inondée. Le bus est arrivé en retard. (à cause de)\n3) Je range ma chambre. Ma mère est contente. (pour que)\n4) Elle est fatiguée. Elle continue de réviser. (bien que)",
        "outline": "2 points chacun (8).\n1) Malgré le vent, les pêcheurs sont sortis.\n2) Le bus est arrivé en retard à cause de l'inondation de la route / de la route inondée.\n3) Je range ma chambre pour que ma mère soit contente.\n4) Bien qu'elle soit fatiguée, elle continue de réviser."
      },
      {
        "prompt": "Rédige un paragraphe argumentatif de 150 mots : « Le vélo est-il une bonne solution pour se déplacer à Maurice ? ». Emploie au moins un connecteur de chaque relation : cause, conséquence, opposition, concession avec subjonctif, but, addition. Écris ensuite la liste de tes connecteurs avec la relation exprimée.",
        "outline": "Sur 15.\n- Six relations présentes et correctement construites (6).\n- Constructions grammaticales justes (subjonctif après bien que, nom après malgré, etc.) (3).\n- Argumentation cohérente et adaptée au contexte (chaleur, relief, circulation, santé, pollution) (3).\n- Liste correcte des connecteurs (1) ; orthographe et ponctuation (2)."
      }
    ]
  },
  {
    "id": "comprehension-g9",
    "grade": 9,
    "title": "Expliquer un texte",
    "summary": "Répondre à des questions de compréhension en citant le texte, en analysant les procédés d'écriture et en justifiant chaque réponse.",
    "sections": [
      {
        "title": "Comprendre avant d'analyser",
        "body": "Avant de répondre aux questions, on identifie la **situation** du texte :\n\n- **Qui** parle ? (narrateur interne ou externe, auteur, personnage)\n- **De quoi** parle-t-on ? (thème)\n- **Quel type** de texte ? narratif, descriptif, argumentatif, explicatif\n- **Quel ton** ? comique, ironique, lyrique, tragique, polémique\n\n**Trois niveaux de questions** :\n\n1. **Repérer** : l'information est écrite dans le texte. *Où se passe la scène ?*\n2. **Déduire** : il faut lire entre les lignes. *Que ressent le personnage ?*\n3. **Interpréter** : donner un sens et un avis justifié. *Pourquoi l'auteur termine-t-il ainsi ?*\n\nPour les questions de vocabulaire, on s'aide du **contexte** et de la **formation du mot** (préfixe, radical, suffixe) : *im-prévis-ible* = qu'on ne peut pas prévoir."
      },
      {
        "title": "Justifier : la méthode affirmer, citer, expliquer",
        "body": "Une bonne réponse suit trois temps (**A-C-E**) :\n\n1. **Affirmer** : une phrase complète qui répond.\n2. **Citer** : une courte citation entre guillemets, avec la ligne si possible.\n3. **Expliquer** : montrer comment la citation prouve l'idée, en nommant le **procédé**.\n\n**Procédés fréquents** :\n\n| Procédé | Exemple | Effet |\n|---|---|---|\n| Comparaison | *la mer brillait comme un miroir* | rend l'image visible |\n| Métaphore | *un océan de cannes* | idée d'immensité |\n| Énumération | *cris, rires, klaxons, musique* | abondance, agitation |\n| Hyperbole | *mille fois* | exagération |\n| Champ lexical | *tempête, rafale, gronder* | crée une atmosphère |\n\n**Exemple** : *Le narrateur a peur* (A) : *« mes mains tremblaient »* (C, l. 4). *Ce détail physique traduit son angoisse* (E)."
      },
      {
        "title": "Les principaux procédés d'écriture",
        "body": "Pour analyser un texte, il faut reconnaître les **procédés** et surtout expliquer leur **effet**.\n\n**Les figures de style**\n| Figure | Définition | Exemple |\n|---|---|---|\n| **Comparaison** | rapproche deux éléments avec un outil (*comme, tel, pareil à, semblable à*) | *La mer brillait comme un miroir.* |\n| **Métaphore** | rapproche sans outil de comparaison | *La mer était un miroir.* |\n| **Personnification** | donne des caractères humains à une chose ou un animal | *Le vent hurlait.* |\n| **Hyperbole** | exagération | *Je meurs de faim.* |\n| **Énumération / accumulation** | suite de mots de même nature | *Tôles, branches, feuilles volaient partout.* |\n| **Antithèse** | oppose deux idées dans une même phrase | *Dehors la tempête, dedans la paix.* |\n| **Anaphore** | répétition d'un mot en début de phrase ou de vers | *Plus de lumière, plus de bruit, plus d'espoir.* |\n\n**Autres indices à observer**\n- **Le champ lexical** : l'ensemble des mots qui se rapportent à un même thème (la peur, la mer, la fête). Il révèle l'atmosphère du texte.\n- **Les temps verbaux** : l'imparfait pour le décor et les habitudes ; le passé simple pour les actions soudaines.\n- **La ponctuation** : les points d'exclamation (émotion), les points de suspension (hésitation, suspense), les phrases courtes (tension).\n- **Le point de vue** : qui voit la scène ? Un narrateur extérieur ou un personnage ?\n- **Les connotations** : *demeure* (élégant) et *taudis* (péjoratif) désignent tous deux une habitation.\n\n**Les types de questions**\n- *Relève* : recopie exactement les mots du texte, entre guillemets.\n- *Identifie / Nomme* : donne le nom du procédé.\n- *Explique / Justifie* : utilise la méthode A-C-E.\n- *Quel est l'effet produit ?* : dis ce que le lecteur ressent ou imagine."
      },
      {
        "title": "Worked examples",
        "body": "**Extrait (le cyclone)** : « Le vent hurlait contre les tôles, les filaos pliaient comme des roseaux, et la pluie frappait les vitres de mille poings furieux. Blottie contre sa grand-mère, Mila n'osait plus respirer. »\n\n**1) Champ lexical dominant**\n*Réponse* : le champ lexical de la **tempête** (ou de la violence) : « vent », « hurlait », « pluie », « frappait », « poings furieux ».\n\n**2) Comparaison et personnification**\n- *Comparaison* : « les filaos pliaient **comme** des roseaux ». Les grands arbres sont comparés à de fines tiges fragiles : cela montre la puissance extraordinaire du vent.\n- *Personnification* : « le vent **hurlait** » (ou « la pluie frappait… de mille poings furieux »). Le vent devient un être en colère qui crie ; la pluie semble attaquer la maison. L'effet est effrayant : la nature paraît vouloir entrer.\n- On peut ajouter l'**hyperbole** « mille poings ».\n\n**3) Les sentiments de Mila (A-C-E)**\n*Affirmer* : Mila est terrifiée.\n*Citer* : elle est « blottie contre sa grand-mère » et « n'osait plus respirer ».\n*Expliquer* : le participe « blottie » montre qu'elle cherche protection et réconfort, comme une petite enfant ; « n'osait plus respirer » est une exagération qui traduit une peur paralysante, comme si le moindre bruit pouvait attirer le danger."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Nommer un procédé sans expliquer son effet** : « C'est une métaphore » ne rapporte presque rien.\n2. **Citer sans guillemets** ou citer une phrase entière : cite seulement les mots utiles.\n3. **Paraphraser** : répéter le texte avec d'autres mots n'est pas analyser.\n4. **Confondre comparaison et métaphore** : cherche l'outil de comparaison (*comme, tel…*).\n5. **Répondre sans phrase complète** : rédige toujours ta réponse.\n6. **Donner un sentiment sans preuve** : chaque affirmation doit s'appuyer sur une citation."
      },
      {
        "title": "Conseils pour l'examen",
        "body": "- Lis les questions **avant** le texte, puis lis le texte deux fois.\n- **Surligne** les procédés et les mots forts pendant la deuxième lecture.\n- Pour chaque question à 3 points ou plus, applique **A-C-E** au moins deux fois.\n- Utilise un vocabulaire d'analyse varié : *souligne, met en valeur, suggère, traduit, révèle, renforce*.\n- Garde quelques minutes pour vérifier les guillemets, l'orthographe et les accords."
      }
    ],
    "facts": [
      {
        "name": "A-C-E",
        "note": "Affirmer, Citer (entre guillemets), Expliquer en nommant le procédé."
      },
      {
        "name": "Comparaison",
        "note": "Rapproche deux éléments avec un outil : comme, tel, pareil à, ressembler à."
      },
      {
        "name": "Métaphore",
        "note": "Comparaison sans outil : « un océan de cannes »."
      },
      {
        "name": "Champ lexical",
        "note": "Ensemble de mots liés à un même thème, qui crée une atmosphère."
      },
      {
        "name": "Hyperbole",
        "note": "Exagération pour frapper le lecteur : « mille poings », « je meurs de faim »."
      },
      {
        "name": "Antithèse",
        "note": "Opposition de deux idées dans une même phrase ou un même passage."
      },
      {
        "name": "Énumération",
        "note": "Suite de mots de même nature qui donne une impression d'abondance ou de rapidité."
      }
    ],
    "quiz": [
      {
        "q": "« Ses yeux étaient deux étoiles » est :",
        "options": [
          "une comparaison",
          "une métaphore",
          "une énumération",
          "une hyperbole"
        ],
        "answer": 1,
        "why": "Il n'y a pas d'outil de comparaison : c'est une métaphore."
      },
      {
        "q": "Dans une réponse justifiée, la citation se met :",
        "options": [
          "entre guillemets",
          "en majuscules",
          "entre parenthèses seulement",
          "à la fin du devoir"
        ],
        "answer": 0,
        "why": "On cite les mots exacts du texte entre guillemets."
      },
      {
        "q": "« Vent, éclairs, tonnerre, pluie battante » appartiennent au champ lexical :",
        "options": [
          "de la mer",
          "de la fête",
          "du jardin",
          "de la tempête"
        ],
        "answer": 3,
        "why": "Tous ces mots évoquent la tempête."
      },
      {
        "q": "« Nous avons attendu mille ans » est :",
        "options": [
          "une comparaison",
          "une litote",
          "une hyperbole",
          "une personnification"
        ],
        "answer": 2,
        "why": "C'est une exagération volontaire : une hyperbole."
      },
      {
        "q": "« Dehors la tempête, dedans la paix » est :",
        "options": [
          "une comparaison",
          "une antithèse",
          "une métaphore",
          "une énumération"
        ],
        "answer": 1,
        "why": "Deux idées opposées sont rapprochées dans la même phrase."
      },
      {
        "q": "Quel temps sert à raconter une action soudaine dans un récit au passé ?",
        "options": [
          "l'imparfait",
          "le présent",
          "le futur",
          "le passé simple"
        ],
        "answer": 3,
        "why": "Le passé simple exprime les actions ponctuelles du premier plan."
      },
      {
        "q": "Quand une question dit « Relève », il faut :",
        "options": [
          "recopier les mots exacts du texte entre guillemets",
          "donner son avis",
          "résumer le texte",
          "inventer un exemple"
        ],
        "answer": 0,
        "why": "Relever, c'est citer précisément."
      },
      {
        "q": "« Les vagues dévoraient la plage » est :",
        "options": [
          "une comparaison",
          "une hyperbole uniquement",
          "une personnification",
          "une antithèse"
        ],
        "answer": 2,
        "why": "Les vagues reçoivent une action d'être vivant : dévorer."
      },
      {
        "q": "Des points de suspension en fin de phrase traduisent souvent :",
        "options": [
          "une certitude",
          "une hésitation ou du suspense",
          "une question",
          "un ordre"
        ],
        "answer": 1,
        "why": "Ils laissent la phrase en suspens."
      },
      {
        "q": "Quel mot a une connotation péjorative ?",
        "options": [
          "demeure",
          "maison",
          "logement",
          "taudis"
        ],
        "answer": 3,
        "why": "Un taudis est une habitation misérable et sale."
      }
    ],
    "written": {
      "prompt": "Lis cet extrait puis réponds : « Le cyclone arriva dans la nuit. Le vent hurlait contre les tôles, les filaos pliaient comme des roseaux, et la pluie frappait les vitres de mille poings furieux. Blottie contre sa grand-mère, Mila n'osait plus respirer. »\n1) Relève le champ lexical dominant. 2) Identifie une comparaison et une personnification, et explique leur effet. 3) Que ressent Mila ? Justifie avec la méthode A-C-E.",
      "outline": "1) Champ lexical de la tempête / du cyclone : cyclone, vent, hurlait, pluie, frappait. 2) Comparaison : « pliaient comme des roseaux » (montre la force du vent) ; personnification : « le vent hurlait » ou « la pluie frappait… de mille poings furieux » (rend la tempête menaçante, presque vivante) ; « mille » est aussi une hyperbole. 3) Mila a peur (A) : « blottie contre sa grand-mère », « n'osait plus respirer » (C) ; elle cherche protection et reste immobile, signe de sa terreur (E)."
    },
    "cards": [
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
      ],
      [
        "Antithèse ?",
        "Opposition de deux idées dans une même phrase."
      ],
      [
        "Relever / expliquer ?",
        "Relever : citer exactement. Expliquer : analyser l'effet (A-C-E)."
      ],
      [
        "Champ lexical ?",
        "Ensemble de mots liés à un même thème."
      ]
    ],
    "practice": [
      {
        "prompt": "Identifie le procédé de chaque phrase et explique son effet en une phrase :\n1) « Le soleil, tel un roi, régnait sur la plage. »\n2) « J'ai attendu des siècles devant la boutique. »\n3) « La ville dormait sous la lune. »\n4) « Cris, rires, klaxons, musique : le marché s'éveillait. »",
        "outline": "2 points chacun (1 procédé + 1 effet) = 8.\n1) Comparaison (tel) : le soleil domine, puissant, écrasant de chaleur.\n2) Hyperbole : exagère l'attente pour montrer l'impatience/l'ennui.\n3) Personnification : la ville semble paisible, calme, endormie.\n4) Énumération/accumulation : abondance de bruits, impression d'animation joyeuse."
      },
      {
        "prompt": "Lis l'extrait et réponds.\n\n« Le marché de Port-Louis s'éveillait. Sous la grande halle, les marchands empilaient les ananas en pyramides dorées, criaient leurs prix, riaient fort. Une odeur de vanille et de piment flottait dans l'air chaud. Arjun, perdu au milieu de la foule, serrait la main de son père à la broyer. Tout lui semblait immense, bruyant, merveilleux. »\n\n1) Relève le champ lexical des sens (au moins quatre mots) et indique quels sens sont évoqués. (3)\n2) Identifie une métaphore et une énumération et explique leur effet. (4)\n3) Quels sentiments éprouve Arjun ? Justifie avec la méthode A-C-E (deux sentiments). (6)",
        "outline": "Sur 13.\n1) Ex. : « dorées » (vue), « criaient », « riaient fort » (ouïe), « odeur », « vanille », « piment » (odorat), « air chaud » (toucher) : 2 points pour les mots, 1 pour les sens.\n2) Métaphore : « pyramides dorées » (les ananas sont transformés en monuments précieux, abondance, éclat) ; énumération : « empilaient… criaient… riaient » ou « immense, bruyant, merveilleux » (animation, profusion) : 2 + 2.\n3) Peur/impression d'être perdu : « perdu au milieu de la foule », « serrait la main… à la broyer » ; émerveillement : « merveilleux », « immense » ; chaque sentiment : A (1), C (1), E (1)."
      }
    ]
  },
  {
    "id": "lettre-g9",
    "grade": 9,
    "title": "La lettre formelle et la lettre de réclamation",
    "summary": "Rédiger une lettre formelle bien présentée et une lettre de réclamation polie, précise et efficace.",
    "sections": [
      {
        "title": "La présentation d'une lettre formelle",
        "body": "Une **lettre formelle** s'adresse à une personne qu'on ne connaît pas ou à une institution. Elle respecte une **mise en page** précise :\n\n1. **Expéditeur** (en haut à gauche) : nom, adresse.\n2. **Destinataire** (à droite, plus bas) : nom ou fonction, organisme, adresse.\n3. **Lieu et date** : *Rose-Hill, le 12 mars 2026*.\n4. **Objet** : le sujet en quelques mots : *Objet : réclamation pour un colis abîmé*.\n5. **Formule d'appel** : *Madame, Monsieur,*\n6. **Corps** de la lettre en paragraphes.\n7. **Formule de politesse** : *Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.*\n8. **Signature** et nom.\n\nOn **vouvoie** toujours le destinataire, on évite le langage familier et les abréviations."
      },
      {
        "title": "La lettre de réclamation",
        "body": "La **réclamation** sert à se plaindre d'un problème et à demander une **solution**. Elle reste **ferme mais polie**.\n\n**Plan en trois paragraphes** :\n\n1. **Les faits** : quoi, quand, où, avec des précisions vérifiables (date, numéro de commande, prix). *Le 2 mars, je me suis procuré dans votre magasin de Quatre-Bornes un ventilateur à Rs 3 500 (facture n° 2041).*\n2. **Le problème** et ses conséquences : *Dès la première utilisation, l'appareil a cessé de fonctionner.*\n3. **La demande** précise : remboursement, échange, réparation, avec un délai raisonnable. *Je vous serais reconnaissant(e) de bien vouloir me rembourser dans un délai de quinze jours.*\n\n**Outils utiles** : le **conditionnel de politesse** (*je souhaiterais, pourriez-vous*), les connecteurs (*or, de plus, par conséquent*), et des **pièces jointes** mentionnées (*copie de la facture*).\n\n**À éviter** : les menaces, l'ironie, les points d'exclamation en série."
      },
      {
        "title": "Les autres lettres formelles et le registre",
        "body": "La lettre formelle sert dans beaucoup de situations. Le plan change selon le **but** :\n\n| Type de lettre | But | Contenu principal |\n|---|---|---|\n| **Demande de renseignements** | obtenir une information | présentation, questions précises, remerciements |\n| **Lettre de motivation** (stage, emploi d'été) | convaincre qu'on est le bon candidat | qui je suis, pourquoi ce poste, mes qualités, disponibilités |\n| **Lettre de réclamation** | obtenir réparation | faits, problème, demande, délai |\n| **Lettre au maire / au journal** | proposer ou protester | constat, propositions, appel à agir |\n\n**Le registre soutenu** est obligatoire :\n- vouvoiement (*vous*) du début à la fin ;\n- pas d'abréviations (*svp, tél.*), pas de mots familiers (*super, bosser, truc*) ;\n- phrases complètes, vocabulaire précis : *je me permets de, je souhaiterais, je vous saurais gré de…*\n\n**Le conditionnel de politesse** adoucit une demande : *Je* ***voudrais*** *savoir… Pourriez-vous… ? Je* ***souhaiterais*** *obtenir…*\n\n**Formules utiles**\n- Début : *Je me permets de vous écrire au sujet de… / Suite à votre annonce parue dans… / Je vous écris afin de…*\n- Demande : *Je vous serais reconnaissant(e) de bien vouloir… / Je vous prie de…*\n- Fin : *Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.*\n\nAttention : la formule d'appel (*Madame, Monsieur,*) est **reprise à l'identique** dans la formule de politesse.\n\n**Les éléments de présentation** : en haut à gauche, l'expéditeur ; en dessous à droite, le destinataire ; puis le **lieu et la date** (*Curepipe, le 12 mars 2026*) ; l'**objet** ; la formule d'appel ; le corps ; la formule de politesse ; la **signature** (prénom et nom)."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple : la lettre de réclamation (chaussures de sport)**\n\nNadia Ramdin\n12, rue des Flamboyants\nRose-Hill\n\n*(à droite)* Service client, Magasin SportPlus\nPort-Louis\n\nRose-Hill, le 5 mai 2026\n\n**Objet** : réclamation pour une commande erronée et livrée en retard\n\nMadame, Monsieur,\n\nLe 15 avril dernier, j'ai commandé sur votre site une paire de chaussures de sport en pointure 38, au prix de Rs 2 800. La livraison était promise sous cinq jours.\n\nOr, le colis ne m'est parvenu que le 30 avril, soit dix jours après la date prévue. De plus, les chaussures reçues sont en pointure 41 et je ne peux donc pas les porter.\n\nPar conséquent, je vous saurais gré de bien vouloir m'envoyer, dans les plus brefs délais, la bonne pointure, ou de me rembourser intégralement. Je tiens les chaussures à votre disposition dans leur emballage d'origine.\n\nDans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.\n\nNadia Ramdin\n\n*Commentaire* : faits datés et précis ; deux problèmes clairement exposés (*Or, De plus*) ; demande précise avec alternative ; ton ferme mais poli ; formule d'appel reprise à la fin. (Le magasin est inventé pour l'exemple.)"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Oublier l'objet** ou écrire un objet vague (*Problème*).\n2. **Mélanger tu et vous**, ou utiliser des mots familiers.\n3. **Un ton agressif ou insultant** : cela affaiblit la réclamation.\n4. **Ne pas formuler de demande précise** : que veux-tu exactement ? Échange, remboursement, réparation ?\n5. **Une formule de politesse qui ne reprend pas la formule d'appel** (*Cher ami* au début, *Madame, Monsieur* à la fin).\n6. **Oublier lieu, date et signature.**"
      }
    ],
    "facts": [
      {
        "name": "Objet",
        "note": "Ligne qui annonce le sujet de la lettre en quelques mots."
      },
      {
        "name": "Formule d'appel",
        "note": "« Madame, Monsieur, » quand on ne connaît pas le nom du destinataire."
      },
      {
        "name": "Formule de politesse",
        "note": "« Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées. »"
      },
      {
        "name": "Plan de réclamation",
        "note": "1) les faits précis ; 2) le problème et ses conséquences ; 3) la demande et le délai."
      },
      {
        "name": "Conditionnel de politesse",
        "note": "Je voudrais, pourriez-vous, je souhaiterais : il adoucit une demande."
      },
      {
        "name": "Registre soutenu",
        "note": "Vouvoiement, pas d'abréviations ni de mots familiers, vocabulaire précis."
      },
      {
        "name": "Lieu et date",
        "note": "Placés au-dessus de l'objet : « Curepipe, le 12 mars 2026 »."
      }
    ],
    "quiz": [
      {
        "q": "Où place-t-on l'adresse de l'expéditeur ?",
        "options": [
          "En bas à droite",
          "Après la signature",
          "En haut à gauche",
          "Dans l'objet"
        ],
        "answer": 2,
        "why": "Les coordonnées de l'expéditeur figurent en haut à gauche."
      },
      {
        "q": "Quelle formule convient à une lettre formelle ?",
        "options": [
          "Salut !",
          "Madame, Monsieur,",
          "Cher copain,",
          "Coucou,"
        ],
        "answer": 1,
        "why": "C'est la formule d'appel neutre et polie."
      },
      {
        "q": "Quel temps rend une demande plus polie ?",
        "options": [
          "l'impératif",
          "le passé simple",
          "le futur",
          "le conditionnel"
        ],
        "answer": 3,
        "why": "« Je souhaiterais », « pourriez-vous » adoucissent la demande."
      },
      {
        "q": "Dans une réclamation, le dernier paragraphe présente :",
        "options": [
          "la demande précise",
          "le récit des faits",
          "une menace",
          "une blague"
        ],
        "answer": 0,
        "why": "On finit par ce que l'on attend : remboursement, échange, délai."
      },
      {
        "q": "Quelle phrase est la plus polie ?",
        "options": [
          "Envoyez-moi la brochure.",
          "Je veux la brochure.",
          "Pourriez-vous m'envoyer la brochure ?",
          "Donne-moi la brochure."
        ],
        "answer": 2,
        "why": "Le conditionnel « pourriez-vous » rend la demande polie."
      },
      {
        "q": "Quel mot est à éviter dans une lettre formelle ?",
        "options": [
          "veuillez",
          "souhaiterais",
          "objet",
          "super"
        ],
        "answer": 3,
        "why": "« Super » est familier."
      },
      {
        "q": "Une lettre pour obtenir un stage d'été dans un hôtel est :",
        "options": [
          "une lettre de motivation",
          "une lettre de réclamation",
          "une carte postale",
          "un journal intime"
        ],
        "answer": 0,
        "why": "Elle cherche à convaincre qu'on est le bon candidat."
      },
      {
        "q": "Si la lettre commence par « Madame, », la formule finale contient :",
        "options": [
          "Monsieur",
          "Madame",
          "Cher ami",
          "Bisous"
        ],
        "answer": 1,
        "why": "On reprend à l'identique la formule d'appel."
      },
      {
        "q": "Dans une réclamation, on présente d'abord :",
        "options": [
          "les menaces",
          "la formule de politesse",
          "les faits précis (date, commande)",
          "sa signature"
        ],
        "answer": 2,
        "why": "Le premier paragraphe rappelle les faits."
      },
      {
        "q": "Où place-t-on « Curepipe, le 12 mars 2026 » ?",
        "options": [
          "à la fin, après la signature",
          "dans l'objet",
          "dans la formule d'appel",
          "en haut, avant l'objet"
        ],
        "answer": 3,
        "why": "Le lieu et la date viennent avant l'objet et la formule d'appel."
      }
    ],
    "written": {
      "prompt": "Tu as commandé en ligne une paire de chaussures de sport à Rs 2 800. Tu as reçu une pointure différente et le colis est arrivé avec dix jours de retard. Écris une lettre de réclamation (150 à 180 mots) au service client du magasin, à Port-Louis.",
      "outline": "Mise en page complète (expéditeur, destinataire, lieu et date, objet, formule d'appel, formule de politesse, signature). Paragraphe 1 : faits précis (date de commande, article, prix Rs 2 800, numéro de commande). Paragraphe 2 : problèmes (mauvaise pointure, retard de dix jours) et conséquences. Paragraphe 3 : demande claire (échange ou remboursement) avec délai, mention de pièces jointes. Ton ferme et poli, vouvoiement, conditionnel de politesse, 150 à 180 mots."
    },
    "cards": [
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
      ],
      [
        "Conditionnel de politesse : trois exemples ?",
        "Je voudrais, pourriez-vous, je souhaiterais."
      ],
      [
        "Quatre types de lettres formelles ?",
        "Demande de renseignements, motivation, réclamation, lettre au maire / au journal."
      ],
      [
        "Formule finale classique ?",
        "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées."
      ]
    ],
    "practice": [
      {
        "prompt": "Réécris ces phrases dans un registre soutenu, adapté à une lettre formelle :\n1) Je veux des infos sur vos cours de natation.\n2) Votre truc ne marche pas.\n3) Répondez vite, svp.\n4) Merci d'avance, bye.",
        "outline": "2 points chacun (8). Ex. :\n1) Je souhaiterais obtenir des renseignements sur vos cours de natation.\n2) L'appareil que j'ai acheté ne fonctionne pas.\n3) Je vous serais reconnaissant(e) de bien vouloir me répondre dans les meilleurs délais.\n4) Je vous remercie par avance et vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées."
      },
      {
        "prompt": "Tu souhaites faire un stage d'une semaine pendant les vacances dans un centre de protection des tortues marines à Maurice. Écris une lettre de motivation (180 à 200 mots) au directeur du centre. Présente-toi, explique ta motivation, tes qualités et tes disponibilités.",
        "outline": "Sur 20.\n- Présentation complète : expéditeur, destinataire, lieu et date, objet, formule d'appel, formule de politesse, signature (6).\n- Contenu : présentation, motivation précise (intérêt pour la mer, projet d'études), deux qualités justifiées par un exemple, disponibilités (8).\n- Registre soutenu, conditionnel de politesse (3).\n- Orthographe, syntaxe, longueur respectée (3)."
      }
    ]
  },
  {
    "id": "nouvelle-g9",
    "grade": 9,
    "title": "Lire une nouvelle",
    "summary": "Reconnaître les caractéristiques de la nouvelle, analyser son schéma narratif et sa chute, et étudier le point de vue du narrateur.",
    "sections": [
      {
        "title": "Qu'est-ce qu'une nouvelle ?",
        "body": "La **nouvelle** est un **récit court**, qu'on peut lire d'une traite. Elle se distingue du roman par :\n\n- **peu de personnages** et souvent un seul lieu ;\n- une **action resserrée**, parfois un seul événement ;\n- une **chute** : une fin rapide et souvent **surprenante** qui éclaire tout le texte.\n\n**Genres de nouvelles** : réaliste (la vie quotidienne), fantastique (un événement étrange qu'on ne sait pas expliquer), policière, de science-fiction.\n\n**Le schéma narratif** organise l'histoire :\n\n1. **Situation initiale** : personnages, lieu, époque.\n2. **Élément perturbateur** : ce qui déclenche l'action.\n3. **Péripéties** : les actions et obstacles.\n4. **Élément de résolution**.\n5. **Situation finale** (dans la nouvelle, souvent la chute)."
      },
      {
        "title": "Le narrateur et le point de vue",
        "body": "Le **narrateur** est celui qui raconte ; ce n'est pas forcément l'auteur.\n\n- **Narrateur interne** : il est un personnage et dit **je**. Le lecteur ne sait que ce que ce personnage sait.\n- **Narrateur externe** : il raconte à la **3e personne**.\n\n**Les points de vue** (ou focalisations) :\n\n| Point de vue | Ce que sait le lecteur |\n|---|---|\n| **Omniscient** | tout : pensées de tous les personnages, passé, avenir |\n| **Interne** | ce que voit et pense un seul personnage |\n| **Externe** | seulement ce qu'un témoin verrait, sans les pensées |\n\nLe point de vue interne crée le **suspense** : on découvre la chute en même temps que le personnage.\n\n**Les temps du récit** : le **passé simple** pour les actions de premier plan (*il ouvrit la porte*), l'**imparfait** pour le décor et les habitudes (*la pluie tombait*)."
      },
      {
        "title": "Les genres de la nouvelle et le temps du récit",
        "body": "**Plusieurs genres de nouvelles**\n- **Réaliste** : elle peint la vie quotidienne de façon vraisemblable (Maupassant en a écrit beaucoup au XIXe siècle).\n- **Fantastique** : un événement étrange surgit dans le réel, et le lecteur **hésite** entre une explication rationnelle et surnaturelle.\n- **Policière** : une énigme, une enquête, une révélation finale.\n- **De science-fiction** : elle imagine un monde futur ou différent à partir de la science.\n\n**Les caractéristiques de la nouvelle**\n- un **récit bref**, qui se lit d'une traite ;\n- **peu de personnages**, souvent un seul héros ;\n- une **action resserrée** autour d'un seul événement ;\n- un **cadre** décrit rapidement ;\n- une **chute** souvent surprenante, qui oblige à relire l'histoire autrement.\n\n**Le temps du récit**\n- **L'ordre** : le récit peut suivre la chronologie, ou faire un **retour en arrière** (analepse) ou une **anticipation** (prolepse).\n- **Le rythme** : une **ellipse** saute une période (*Trois ans plus tard…*) ; un **sommaire** résume rapidement ; une **scène** raconte en détail, souvent avec du dialogue ; une **pause** arrête l'action pour décrire.\n\n**Les temps verbaux**\n- **Passé simple** : actions de premier plan, soudaines, qui font avancer l'histoire. *Il ouvrit la porte.*\n- **Imparfait** : arrière-plan, description, habitudes. *Il pleuvait ; les rues étaient désertes.*\n- **Plus-que-parfait** : action antérieure (retour en arrière). *Il avait oublié sa clé.*\n\n**Analyser une chute** : relis le début pour repérer les **indices** que l'auteur avait semés. Une bonne chute surprend mais reste **logique**."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : repérer le schéma narratif** (nouvelle imaginée)\n\n*Résumé* : Chaque matin, Léa, une vieille marchande du marché de Port-Louis, garde une mangue de côté pour un petit garçon qui ne la paie jamais. Un jour, le garçon ne vient pas. Inquiète, elle ferme son étal et parcourt les rues. Elle le retrouve enfin à l'hôpital, auprès de sa mère malade. Le dernier paragraphe révèle que le garçon déposait chaque soir, en secret, une fleur sur son étal.\n\n| Étape | Dans la nouvelle |\n|---|---|\n| Situation initiale | Léa garde chaque matin une mangue pour le garçon. |\n| Élément perturbateur | Un jour, il ne vient pas. |\n| Péripéties | Elle ferme son étal, le cherche dans les rues. |\n| Élément de résolution | Elle le retrouve à l'hôpital. |\n| Situation finale / chute | Révélation : c'était lui qui laissait une fleur chaque soir. |\n\n**Exemple 2 : identifier le point de vue**\n*« Je sentais mon cœur cogner. Derrière moi, quelqu'un respirait. »* → narrateur **interne** : on ne connaît que ce que voit et ressent le narrateur, ce qui crée le suspense.\n\n**Exemple 3 : passé simple ou imparfait ?**\n*Le soleil (se coucher) ___ sur le lagon quand soudain un cri (retentir) ___.*\n→ *se couchait* (décor, action en cours) ; *retentit* (action soudaine)."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Confondre auteur et narrateur** : le narrateur est celui qui raconte dans le texte, l'auteur est la personne réelle qui a écrit.\n2. **Mélanger passé simple et passé composé** dans un même récit.\n3. **Une chute sans indice** : elle paraît artificielle.\n4. **Trop de personnages ou d'événements** pour un texte court.\n5. **Raconter au lieu d'analyser** : dans une question, explique l'effet d'un choix d'écriture.\n6. **Changer de point de vue sans raison** au milieu du récit."
      }
    ],
    "facts": [
      {
        "name": "Nouvelle",
        "note": "Récit court, peu de personnages, action resserrée, souvent une chute surprenante."
      },
      {
        "name": "Schéma narratif",
        "note": "Situation initiale, élément perturbateur, péripéties, résolution, situation finale."
      },
      {
        "name": "Chute",
        "note": "Fin brève et inattendue qui oblige à relire l'histoire autrement."
      },
      {
        "name": "Points de vue",
        "note": "Omniscient (tout), interne (un personnage), externe (un témoin)."
      },
      {
        "name": "Nouvelle fantastique",
        "note": "Un événement étrange surgit dans le réel ; le lecteur hésite entre explication rationnelle et surnaturelle."
      },
      {
        "name": "Ellipse",
        "note": "Saut dans le temps : une période n'est pas racontée (« Trois ans plus tard… »)."
      },
      {
        "name": "Retour en arrière",
        "note": "Le récit revient sur des événements antérieurs, souvent au plus-que-parfait."
      }
    ],
    "quiz": [
      {
        "q": "Ce qui déclenche l'action s'appelle :",
        "options": [
          "la situation initiale",
          "l'élément perturbateur",
          "la chute",
          "la péripétie finale"
        ],
        "answer": 1,
        "why": "L'élément perturbateur rompt l'équilibre de départ."
      },
      {
        "q": "Un narrateur qui connaît les pensées de tous les personnages adopte le point de vue :",
        "options": [
          "interne",
          "externe",
          "omniscient",
          "dramatique"
        ],
        "answer": 2,
        "why": "Le narrateur omniscient sait tout."
      },
      {
        "q": "Quel temps sert au décor dans un récit au passé ?",
        "options": [
          "l'imparfait",
          "le passé simple",
          "le futur",
          "le subjonctif"
        ],
        "answer": 0,
        "why": "L'imparfait décrit le décor et les actions qui durent."
      },
      {
        "q": "La fin surprenante d'une nouvelle s'appelle :",
        "options": [
          "l'incipit",
          "le dénouement heureux",
          "l'épilogue",
          "la chute"
        ],
        "answer": 3,
        "why": "La chute est typique de la nouvelle."
      },
      {
        "q": "« Trois ans plus tard, il revint au village. » Ce procédé est :",
        "options": [
          "une pause",
          "une ellipse",
          "une scène",
          "une comparaison"
        ],
        "answer": 1,
        "why": "Trois années sont passées sous silence."
      },
      {
        "q": "Dans une nouvelle fantastique, le lecteur :",
        "options": [
          "connaît le coupable dès le début",
          "lit une histoire vraie",
          "hésite entre une explication rationnelle et surnaturelle",
          "visite un monde futur"
        ],
        "answer": 2,
        "why": "L'hésitation est au cœur du fantastique."
      },
      {
        "q": "Le personnage qui raconte l'histoire dans le texte est :",
        "options": [
          "l'éditeur",
          "l'auteur",
          "le lecteur",
          "le narrateur"
        ],
        "answer": 3,
        "why": "Le narrateur est la voix qui raconte ; l'auteur est la personne réelle."
      },
      {
        "q": "« Il avait oublié sa clé » est au :",
        "options": [
          "plus-que-parfait",
          "passé simple",
          "imparfait",
          "passé composé"
        ],
        "answer": 0,
        "why": "Auxiliaire à l'imparfait + participe passé : plus-que-parfait."
      },
      {
        "q": "Une bonne chute est :",
        "options": [
          "sans rapport avec le reste",
          "surprenante mais préparée par des indices",
          "toujours triste",
          "racontée au futur"
        ],
        "answer": 1,
        "why": "Elle surprend tout en restant logique."
      },
      {
        "q": "Une nouvelle compte en général :",
        "options": [
          "des dizaines de personnages",
          "plusieurs intrigues parallèles",
          "peu de personnages et une action resserrée",
          "plusieurs tomes"
        ],
        "answer": 2,
        "why": "La brièveté impose une action concentrée."
      }
    ],
    "written": {
      "prompt": "Écris le début d'une nouvelle réaliste (environ 150 mots) qui se passe au marché de Port-Louis, avec un narrateur interne. Ton texte doit contenir la situation initiale et l'élément perturbateur. Puis, en deux phrases, imagine la chute de ton histoire.",
      "outline": "Narrateur interne cohérent (je) ; situation initiale claire (qui, où, quand) avec description du marché ; élément perturbateur net introduit par un connecteur (soudain, un jour, mais) ; passé simple pour les actions et imparfait pour le décor, bien employés ; environ 150 mots ; chute en deux phrases surprenante mais logique."
    },
    "cards": [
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
      ],
      [
        "Ellipse ?",
        "Saut dans le temps : une période n'est pas racontée."
      ],
      [
        "Quatre genres de nouvelles ?",
        "Réaliste, fantastique, policière, science-fiction."
      ],
      [
        "Auteur ou narrateur ?",
        "Auteur : personne réelle. Narrateur : voix qui raconte dans le texte."
      ]
    ],
    "practice": [
      {
        "prompt": "Mets les verbes entre parenthèses au passé simple ou à l'imparfait :\n« La nuit (tomber) sur Mahébourg. Les pêcheurs (rentrer) leurs pirogues et les enfants (jouer) encore sur la plage. Soudain, une lumière étrange (apparaître) au-dessus du lagon. Tout le monde (se taire). »",
        "outline": "1 point chacun (5) : tombait ; rentraient ; jouaient ; apparut ; se tut.\n(Accepter « tomba » pour le premier verbe si l'élève justifie une action ponctuelle ; les deux suivants sont de l'arrière-plan.)"
      },
      {
        "prompt": "Écris une nouvelle fantastique complète (300 mots environ) qui se passe à Maurice : un objet ancien trouvé dans la maison d'une grand-mère semble avoir un pouvoir étrange. Respecte le schéma narratif, utilise un narrateur interne, au moins un retour en arrière, et termine par une chute. Ajoute ensuite deux phrases qui expliquent quels indices préparaient la chute.",
        "outline": "Sur 20.\n- Schéma narratif complet et clair (5).\n- Registre fantastique : hésitation entre rationnel et surnaturel (4).\n- Narrateur interne cohérent ; un retour en arrière au plus-que-parfait (3).\n- Chute surprenante et préparée (3) ; explication des indices (2).\n- Langue : temps du récit (passé simple/imparfait), orthographe (3)."
      }
    ]
  },
  {
    "id": "poesie-g9",
    "grade": 9,
    "title": "La poésie : images et sonorités",
    "summary": "Analyser un poème : vers, strophes, rimes, rythme, sonorités et images poétiques, pour expliquer ce qu'il fait ressentir.",
    "sections": [
      {
        "title": "La forme du poème",
        "body": "- Un **vers** est une ligne de poème ; une **strophe** est un groupe de vers (quatrain = 4 vers, tercet = 3).\n- On compte les **syllabes** d'un vers : 12 syllabes = **alexandrin**, 10 = décasyllabe, 8 = octosyllabe. Le **e muet** se prononce devant une consonne, pas devant une voyelle ni en fin de vers.\n- **Disposition des rimes** :\n\n| Nom | Schéma |\n|---|---|\n| Rimes plates (suivies) | AABB |\n| Rimes croisées | ABAB |\n| Rimes embrassées | ABBA |\n\n- Le **sonnet** : deux quatrains et deux tercets (14 vers).\n- Le **vers libre** n'a ni rime ni nombre fixe de syllabes ; le rythme vient de la longueur des lignes et des retours à la ligne.\n\n**Exemple de décompte** : *Le / so / leil / se / cou / che / sur / le / la / gon / tout / bleu* = **12 syllabes**, un alexandrin. Le e de « couche » se prononce car il est suivi d'une consonne (« sur »)."
      },
      {
        "title": "Images et sonorités",
        "body": "**Les images** :\n\n- **Comparaison** (avec un outil) : *la mer, comme un drap de soie*.\n- **Métaphore** (sans outil) : *la mer, drap de soie*.\n- **Personnification** : *les vagues chantent*.\n\n**Les sonorités** :\n\n- **Allitération** : répétition d'une **consonne** : *Pour qui sont ces serpents qui sifflent sur vos têtes ?* (son [s] : le sifflement).\n- **Assonance** : répétition d'une **voyelle** : *Tout m'afflige et me nuit et conspire à me nuire* (son [i] : la plainte).\n- **Anaphore** : répétition d'un mot en début de vers, qui insiste.\n- **Enjambement** : la phrase continue sur le vers suivant, ce qui crée un effet de mouvement.\n\n**Pour analyser** : repérer le procédé, le nommer, puis dire l'**effet** (une impression de douceur, de violence, de mélancolie…). Un procédé sans effet expliqué ne rapporte pas de point."
      },
      {
        "title": "Compter les syllabes et le rythme",
        "body": "**Compter les syllabes d'un vers** : on compte les syllabes **prononcées**, avec trois règles importantes.\n\n1. **Le e muet** (ou e caduc) **se prononce** devant une consonne : *u-ne pe-ti-te mai-son* ; il **ne se prononce pas** devant une voyelle (élision) : *u-n(e) î-le*.\n2. **En fin de vers**, le e muet ne compte jamais : *la mer im-men-s(e)*.\n3. **Diérèse et synérèse** : on peut prononcer deux voyelles en deux syllabes (*li-on*, diérèse) ou en une (*lion*, synérèse), selon le besoin du vers.\n\n**Les vers les plus fréquents**\n| Nombre de syllabes | Nom |\n|---|---|\n| 8 | octosyllabe |\n| 10 | décasyllabe |\n| 12 | alexandrin |\n\n**Le rythme** : dans l'alexandrin classique, une pause appelée **césure** coupe le vers en deux **hémistiches** de 6 syllabes. Les **coupes** sont des pauses plus légères.\n\n**Rejet et enjambement**\n- **Enjambement** : la phrase continue sur le vers suivant sans pause.\n- **Rejet** : un mot court, rejeté au début du vers suivant, est mis en valeur.\n\n**La qualité des rimes**\n- **pauvre** : un seul son commun (*ami / pari*) ;\n- **suffisante** : deux sons (*ami / parmi* : [m], [i]) ;\n- **riche** : trois sons ou plus (*sauvage / rivage* : [v], [a], [ʒ]).\n\n**Rimes masculines et féminines** : une rime est **féminine** si elle se termine par un e muet (*vague, plage*), **masculine** sinon (*mer, soleil*).\n\n**Les formes poétiques** : le **sonnet** (deux quatrains et deux tercets, 14 vers), la **ballade**, le **haïku** (forme brève japonaise, 5-7-5 syllabes), et le **poème en vers libres** ou **en prose**, sans règles fixes de mètre ou de rime."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : compter les syllabes**\n*« La mer immense dort sous le soleil du soir »*\nLa / mer / im / men / se / dort / sous / le / so / leil / du / soir\n- *immense* est suivi d'une consonne (*dort*) : le e se prononce → *im-men-se* (3 syllabes).\n- Total : **12 syllabes** → un alexandrin.\n- Si l'on écrivait *la mer immense et calme*, le e de *immense* s'élide devant *et* : *im-men-s(e) et*.\n\n**Exemple 2 : analyser un quatrain (modèle de commentaire)**\n\n*Le lagon dort, couché sous la lumière blonde,*\n*Et les hauts filaos chantent au souffle du vent ;*\n*La vague, doucement, berce le bout du monde,*\n*Comme une mère émue berce un petit enfant.*\n\n- **Rimes** : *blonde / monde* (A), *vent / enfant* (B) → rimes **croisées** ABAB.\n- **Personnifications** : *le lagon dort, les filaos chantent* : la nature devient vivante et paisible.\n- **Comparaison** : *comme une mère… berce un petit enfant* : la mer est protectrice et tendre.\n- **Sonorités** : l'allitération en [b] et [d] (*berce, bout, doucement*) et l'assonance en [ɑ̃] (*chantent, vent, enfant*) créent une musique douce et régulière.\n- **Interprétation** : le poème donne une image apaisante, presque maternelle, de la mer à Maurice.\n\n**Exemple 3 : rédiger un paragraphe d'analyse**\n*Le poète présente la mer comme une figure maternelle. En effet, la comparaison « comme une mère émue berce un petit enfant » associe le mouvement des vagues à un geste de tendresse. Le verbe « berce », répété deux fois, imite le balancement régulier de l'eau et invite le lecteur au calme.*"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Compter les syllabes écrites et non prononcées** : attention au e muet.\n2. **Compter le e muet en fin de vers** : il ne compte jamais.\n3. **Confondre vers et strophe** : un vers est une ligne ; une strophe est un groupe de vers.\n4. **Repérer un procédé sans dire ce qu'il fait ressentir.**\n5. **Confondre allitération (consonnes) et assonance (voyelles).**\n6. **Parler de « phrases » et de « paragraphes »** pour un poème : on dit *vers* et *strophes*."
      }
    ],
    "facts": [
      {
        "name": "Alexandrin",
        "note": "Vers de 12 syllabes."
      },
      {
        "name": "Rimes",
        "note": "Plates AABB, croisées ABAB, embrassées ABBA."
      },
      {
        "name": "Allitération / assonance",
        "note": "Répétition d'un son consonne / d'un son voyelle."
      },
      {
        "name": "Sonnet",
        "note": "14 vers : deux quatrains puis deux tercets."
      },
      {
        "name": "E muet",
        "note": "Il se prononce devant une consonne, s'élide devant une voyelle et ne compte jamais en fin de vers."
      },
      {
        "name": "Césure",
        "note": "Pause au milieu de l'alexandrin, qui le coupe en deux hémistiches de 6 syllabes."
      },
      {
        "name": "Rime féminine",
        "note": "Rime terminée par un e muet (vague, plage) ; sinon la rime est masculine."
      }
    ],
    "quiz": [
      {
        "q": "Un vers de 12 syllabes s'appelle :",
        "options": [
          "un octosyllabe",
          "un décasyllabe",
          "un sonnet",
          "un alexandrin"
        ],
        "answer": 3,
        "why": "L'alexandrin compte 12 syllabes."
      },
      {
        "q": "Le schéma ABBA correspond aux rimes :",
        "options": [
          "embrassées",
          "croisées",
          "plates",
          "libres"
        ],
        "answer": 0,
        "why": "Les rimes B sont « embrassées » par les rimes A."
      },
      {
        "q": "« Les vagues chantent » est :",
        "options": [
          "une comparaison",
          "une personnification",
          "une allitération",
          "une anaphore"
        ],
        "answer": 1,
        "why": "Les vagues reçoivent une action humaine."
      },
      {
        "q": "La répétition du son [r] dans un vers est :",
        "options": [
          "une assonance",
          "une rime",
          "une allitération",
          "un enjambement"
        ],
        "answer": 2,
        "why": "[r] est une consonne : allitération."
      },
      {
        "q": "Combien de syllabes compte un octosyllabe ?",
        "options": [
          "6",
          "10",
          "12",
          "8"
        ],
        "answer": 3,
        "why": "Octo signifie huit."
      },
      {
        "q": "La pause au milieu d'un alexandrin s'appelle :",
        "options": [
          "la césure",
          "la strophe",
          "la rime",
          "le rejet"
        ],
        "answer": 0,
        "why": "La césure sépare deux hémistiches de six syllabes."
      },
      {
        "q": "Le schéma AABB correspond aux rimes :",
        "options": [
          "croisées",
          "suivies (plates)",
          "embrassées",
          "libres"
        ],
        "answer": 1,
        "why": "Les rimes se suivent deux par deux."
      },
      {
        "q": "« plage / vague » sont des rimes :",
        "options": [
          "masculines",
          "pauvres seulement",
          "féminines",
          "sans rapport"
        ],
        "answer": 2,
        "why": "Elles se terminent par un e muet."
      },
      {
        "q": "Un sonnet est composé de :",
        "options": [
          "deux quatrains et deux tercets",
          "quatre quatrains",
          "trois tercets",
          "un seul quatrain"
        ],
        "answer": 0,
        "why": "Le sonnet compte 14 vers : 4 + 4 + 3 + 3."
      },
      {
        "q": "Quand une phrase continue sur le vers suivant sans pause, c'est :",
        "options": [
          "une césure",
          "une rime",
          "une assonance",
          "un enjambement"
        ],
        "answer": 3,
        "why": "L'enjambement prolonge la phrase au-delà du vers."
      }
    ],
    "written": {
      "prompt": "Écris un poème de deux quatrains sur la mer à Maurice, en rimes croisées (ABAB). Utilise au moins une comparaison, une personnification et une allitération. Ensuite, explique en trois phrases l'effet de chacun de ces procédés dans ton poème.",
      "outline": "Deux strophes de quatre vers ; rimes croisées respectées (ABAB CDCD) ; une comparaison avec outil, une personnification et une allitération identifiables ; trois phrases d'explication qui nomment le procédé, citent le vers et donnent un effet précis (calme, mouvement, bruit des vagues…) ; vocabulaire riche, orthographe correcte."
    },
    "cards": [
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
      ],
      [
        "E muet en fin de vers ?",
        "Il ne compte jamais."
      ],
      [
        "Octosyllabe / décasyllabe / alexandrin ?",
        "8 / 10 / 12 syllabes."
      ],
      [
        "Rimes AABB ?",
        "Rimes suivies (ou plates)."
      ],
      [
        "Rime féminine ?",
        "Terminée par un e muet."
      ]
    ],
    "practice": [
      {
        "prompt": "1) Compte les syllabes de ce vers et dis comment il s'appelle : « Le doux vent du soir caresse les cannes en fleur ».\n2) Donne le schéma de rimes de ce quatrain : soleil / plage / réveil / rivage.\n3) Allitération ou assonance : « Le sable chaud sous mes pas sages » (son [s]) ?",
        "outline": "Sur 6.\n1) Le / doux / vent / du / soir / ca / res / se / les / can / n(es) en / fleur : 12 syllabes (le e de « caresse » se prononce devant la consonne de « les » ; celui de « cannes » s'élide devant « en ») → alexandrin (2 + 1). Accepter un décompte proche si la démarche est juste.\n2) ABAB : rimes croisées (2).\n3) Allitération (répétition d'un son consonne) (1)."
      },
      {
        "prompt": "Lis ce poème puis rédige une analyse de 180 mots environ en deux paragraphes (forme, puis images et sonorités).\n\n« Sur le morne endormi, la brume se déchire,\nLe jour pose ses mains sur les coteaux tout verts ;\nUn oiseau rouge chante et le vent semble rire,\nToute l'île s'éveille et s'ouvre à l'univers. »",
        "outline": "Sur 15.\nParagraphe 1 – forme (6) : quatrain, quatre alexandrins (12 syllabes), rimes croisées ABAB (déchire/rire, verts/univers), rythme ample ; ponctuation.\nParagraphe 2 – images et sonorités (6) : personnifications (« le morne endormi », « le jour pose ses mains », « le vent semble rire », « l'île s'éveille ») qui rendent la nature vivante et joyeuse ; couleurs (vert, rouge) ; sonorités (allitération en [r], assonance) ; mouvement du sommeil vers l'éveil, ouverture finale.\nExpression (3) : citations entre guillemets, vocabulaire d'analyse, orthographe."
      }
    ]
  },
  {
    "id": "orthographe-g9",
    "grade": 9,
    "title": "Orthographe grammaticale : les pièges",
    "summary": "Éviter les erreurs les plus fréquentes : participes passés, terminaisons en -é / -er / -ait, homophones grammaticaux et accords difficiles.",
    "sections": [
      {
        "title": "Les participes passés",
        "body": "**Avec être** : le participe s'accorde avec le **sujet**.\n*Les filles sont **parties** tôt.*\n\n**Avec avoir** : il ne s'accorde **pas avec le sujet**. Il s'accorde avec le **COD seulement si le COD est placé avant** le verbe.\n\n- *Leena a **mangé** les mangues.* (COD après : pas d'accord)\n- *Les mangues qu'elle a **mangées** étaient sucrées.* (COD « que » = les mangues, placé avant : accord féminin pluriel)\n- *Ces lettres, tu **les** as **écrites** hier.*\n\n**Verbes pronominaux** (*se laver, se souvenir*) : en général, accord avec le sujet : *Elles se sont **souvenues** de la fête.*\n\n**-é ou -er ?** Remplace par un verbe du 3e groupe (*vendre / vendu*) :\n*Il veut mang**er*** → *il veut vendre* → infinitif **-er**.\n*Il a mang**é*** → *il a vendu* → participe **-é**."
      },
      {
        "title": "Les homophones grammaticaux",
        "body": "| Homophones | Astuce |\n|---|---|\n| **a / à** | *a* = verbe avoir (→ *avait*) |\n| **et / est** | *est* = verbe être (→ *était*) |\n| **son / sont** | *sont* → *étaient* |\n| **on / ont** | *ont* → *avaient* ; *on* → *il* |\n| **ce / se** | *se* devant un verbe pronominal ; *ce* devant un nom ou *ce qui* |\n| **ces / ses** | *ses* = les siens ; *ces* = ceux-là |\n| **leur / leurs** | devant un verbe : *leur* invariable ; devant un nom pluriel : *leurs* |\n| **quel(le) / qu'elle** | *qu'elle* → *qu'il* |\n\n**Autres pièges** :\n\n- **tout** : *tous les jours, toutes les filles* ; adverbe invariable devant un adjectif masculin : *ils sont **tout** contents*.\n- **Adjectifs de couleur** : s'accordent sauf s'ils viennent d'un nom (*des robes **orange***) ou sont composés (*des yeux **bleu clair***).\n- **Sujet inversé** : *Où sont passés les enfants ?* : le sujet est *les enfants*."
      },
      {
        "title": "Les accords difficiles",
        "body": "**L'accord du verbe avec le sujet**\n- Le sujet peut être **placé après le verbe** : *Où sont* ***passés mes cahiers*** *?*\n- Le sujet peut être **éloigné** du verbe : *Les enfants du voisin, que je vois souvent, ****jouent*** *dehors.*\n- Avec **qui**, le verbe s'accorde avec l'antécédent : *C'est moi qui* ***suis*** *arrivé ; c'est toi qui* ***as*** *gagné.*\n- Plusieurs sujets = verbe au pluriel : *Ravi et sa sœur* ***sont*** *là.*\n\n**L'accord de l'adjectif**\n- Avec plusieurs noms de genres différents, l'adjectif se met au **masculin pluriel** : *une jupe et un pantalon* ***neufs***.\n- **Adjectifs de couleur** : ils s'accordent (*des robes vertes*), sauf s'ils viennent d'un nom (*orange, marron, olive*) ou s'ils sont composés (*des yeux bleu clair*). Exceptions qui s'accordent : *rose, mauve, fauve, écarlate, pourpre*.\n- **Demi** : invariable devant le nom avec un trait d'union (*une demi-heure*), accordé en genre après (*deux heures et demie*).\n\n**Les terminaisons verbales en [ɛ]**\n- *-ais, -ait, -aient* (imparfait) ; *-ai* (passé simple ou futur, à *je*) ; *-é, -ée* (participe passé) ; *-er* (infinitif) ; *-ez* (vous).\n- **Astuce** : remplace par un verbe du 3e groupe comme *vendre / vendu / vendait*. *Il a mang___* → *il a vendu* → **mangé**. *Il va mang___* → *il va vendre* → **manger**. *Il mang___* (hier) → *il vendait* → **mangeait**.\n\n**Tout**\n- Déterminant ou pronom : s'accorde (*tous les jours, toutes les filles*).\n- Adverbe (= tout à fait) : invariable, sauf devant un adjectif féminin commençant par une consonne : *elle est* ***toute*** *contente* mais *elle est* ***tout*** *étonnée*.\n\n**Les homophones à connaître** : *a / à, et / est, son / sont, on / ont, ce / se, ces / ses, leur / leurs, ou / où, la / là / l'a, peu / peut / peux, quand / quant / qu'en, sans / s'en / c'en*."
      },
      {
        "title": "Worked examples",
        "body": "**Exemple : la dictée de la rédaction, corrigée pas à pas**\n\n| Erreur | Correction | Règle |\n|---|---|---|\n| sont arrivé | sont arrivé**es** | Avec *être*, accord avec le sujet *mes cousines* (fém. plur.) |\n| nous on apporté | nous **ont** apporté | *ont* = verbe avoir (on peut dire *avaient*) |\n| qu'elles avait | qu'elles avai**ent** | Le sujet *elles* est pluriel |\n| cultivé | cultivé**s** | Avec *avoir*, accord avec le COD placé avant : *que* = *des piments* (masc. plur.) |\n| leurs a dit | **leur** a dit | Pronom devant le verbe : invariable |\n| a commencer | a commenc**é** | Après *avoir* : participe passé (*a vendu*) |\n| a préparé (le repas) | **à** prépar**er** | *à* préposition (on ne peut pas dire *avait*) ; après une préposition : infinitif (*à vendre*) |\n| était | étai**ent** | Deux sujets (*Ses amis et ses voisins*) → pluriel |\n| invité | invité**s** | Participe avec *être* : accord avec le sujet masc. plur. |\n\n**Texte corrigé** : *Hier, mes cousines sont arrivées de Rodrigues. Elles nous ont apporté des piments qu'elles avaient cultivés. Ma mère leur a dit merci et elle a commencé à préparer le repas. Ses amis et ses voisins étaient tous invités.*\n\n(La case « a préparé » contient deux erreurs : *a* → *à* et *préparé* → *préparer* ; on obtient bien dix corrections.)"
      },
      {
        "title": "Common mistakes",
        "body": "1. **Accorder le participe avec *avoir* et le sujet** : *elles ont mangées* ✗ → *elles ont mangé* ✓.\n2. **Oublier l'accord avec le COD placé avant** : *les lettres que j'ai écrit* ✗ → *écrites* ✓.\n3. **Confondre *-é* et *-er*** : utilise le test *vendu / vendre*.\n4. **Écrire *leurs* devant un verbe** : le pronom *leur* est invariable.\n5. **Accorder le verbe avec le mot le plus proche** au lieu du vrai sujet : *Le panier de mangues* ***est*** *lourd*.\n6. **Relire trop vite** : relis une fois uniquement pour les accords (sujet → verbe, nom → adjectif, participes)."
      }
    ],
    "facts": [
      {
        "name": "Participe avec être",
        "note": "S'accorde avec le sujet."
      },
      {
        "name": "Participe avec avoir",
        "note": "S'accorde avec le COD seulement s'il est placé avant le verbe."
      },
      {
        "name": "-é ou -er",
        "note": "Remplacer par « vendre/vendu » : infinitif si « vendre », participe si « vendu »."
      },
      {
        "name": "Leur / leurs",
        "note": "Leur devant un verbe est invariable ; leurs devant un nom pluriel."
      },
      {
        "name": "Adjectifs de couleur",
        "note": "Ils s'accordent, sauf s'ils viennent d'un nom (orange, marron) ou sont composés (bleu clair) ; rose, mauve s'accordent."
      },
      {
        "name": "Accord avec qui",
        "note": "Le verbe s'accorde avec l'antécédent de qui : « C'est toi qui as gagné »."
      },
      {
        "name": "Tout adverbe",
        "note": "Invariable, sauf devant un adjectif féminin commençant par une consonne : « toute contente »."
      }
    ],
    "quiz": [
      {
        "q": "Complète : Les mangues que nous avons ___ étaient mûres.",
        "options": [
          "acheté",
          "achetés",
          "achetées",
          "acheter"
        ],
        "answer": 2,
        "why": "COD « que » (les mangues) placé avant avoir : féminin pluriel."
      },
      {
        "q": "Complète : Nous ___ avons donné leurs cahiers.",
        "options": [
          "leur",
          "leurs",
          "leurent",
          "l'heure"
        ],
        "answer": 0,
        "why": "Devant un verbe, « leur » est un pronom invariable."
      },
      {
        "q": "Quelle phrase est correcte ?",
        "options": [
          "Ils ont décidé de mangé.",
          "Il faut partir maintenant.",
          "Elle a parler fort.",
          "Nous avons regarder la mer."
        ],
        "answer": 1,
        "why": "Après « il faut », on met l'infinitif « partir » ; les autres confondent -é et -er."
      },
      {
        "q": "Complète : Ravi ___ sa sœur sont au marché.",
        "options": [
          "est",
          "es",
          "ait",
          "et"
        ],
        "answer": 3,
        "why": "On ne peut pas dire « était » : c'est la conjonction « et »."
      },
      {
        "q": "Complète : C'est moi qui ___ raison.",
        "options": [
          "a",
          "ai",
          "as",
          "ont"
        ],
        "answer": 1,
        "why": "Le verbe s'accorde avec « moi » (1re personne) : j'ai, donc qui ai."
      },
      {
        "q": "Quelle forme est correcte ?",
        "options": [
          "des chemises marrons",
          "des chemises marronnes",
          "des chemises marron",
          "des chemise marron"
        ],
        "answer": 2,
        "why": "Marron vient d'un nom : il reste invariable."
      },
      {
        "q": "Complète : Il faut ___ les légumes.",
        "options": [
          "coupé",
          "coupez",
          "coupait",
          "couper"
        ],
        "answer": 3,
        "why": "Après « il faut », on met l'infinitif (on dirait « vendre »)."
      },
      {
        "q": "Complète : Elle est ___ heureuse.",
        "options": [
          "toute",
          "tout",
          "tous",
          "toutes"
        ],
        "answer": 0,
        "why": "Devant un adjectif féminin commençant par une consonne, tout s'accorde."
      },
      {
        "q": "Complète : Le panier de letchis ___ lourd.",
        "options": [
          "sont",
          "est",
          "étaient",
          "sommes"
        ],
        "answer": 1,
        "why": "Le sujet est « le panier », singulier."
      },
      {
        "q": "Complète : Les histoires que tu m'as ___ étaient drôles.",
        "options": [
          "raconté",
          "racontés",
          "racontées",
          "raconter"
        ],
        "answer": 2,
        "why": "Avec avoir, accord avec le COD placé avant : « que » = les histoires (fém. plur.)."
      }
    ],
    "written": {
      "prompt": "Recopie et corrige ce texte, qui contient dix erreurs, puis explique trois de tes corrections avec la règle.\n\n« Hier, mes cousines sont arrivé de Rodrigues. Elles nous on apporté des piments qu'elles avait cultivé. Ma mère leurs a dit merci et elle a commencer a préparé le repas. Ses amis et ses voisins était tous invité. »",
      "outline": "Corrections : arrivées (être, accord avec le sujet) ; ont (avaient) ; avaient (sujet elles) ; cultivés (COD « qu' » = les piments placé avant avoir) ; leur (devant un verbe) ; commencé (participe, a vendu) ; à (préposition, ne remplace pas par avait) ; préparer (infinitif après « à » : à vendre) ; étaient (sujet pluriel : ses amis et ses voisins) ; invités (attribut avec être, accord avec le sujet masculin pluriel). Trois explications justes avec la règle."
    },
    "cards": [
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
      ],
      [
        "Test pour -é / -er ?",
        "Remplacer par vendu (participe) ou vendre (infinitif)."
      ],
      [
        "C'est toi qui … (avoir) gagné ?",
        "C'est toi qui as gagné."
      ],
      [
        "Une demi-heure / deux heures et demie : pourquoi ?",
        "Demi invariable devant le nom ; accordé en genre après."
      ]
    ],
    "practice": [
      {
        "prompt": "Choisis la bonne forme :\n1) Mes sœurs sont (parti / parties) tôt.\n2) Les fleurs que j'ai (cueilli / cueillies) sentent bon.\n3) Nous avons (mangé / mangés) des gâteaux.\n4) Elles (on / ont) fini (leur / leurs) devoirs.\n5) Il va (arrivé / arriver) (ou / où) il veut.",
        "outline": "1 point par choix correct (7) : 1) parties 2) cueillies 3) mangé 4) ont ; leurs 5) arriver ; où."
      },
      {
        "prompt": "Recopie et corrige ce texte, qui contient douze erreurs, puis classe tes corrections en trois catégories : accords, homophones, terminaisons verbales.\n\n« Samedi, les élèves de la classe sont allé au Jardin de Pamplemousses. Le guide leurs a montré les nénuphars géants qu'il avait planté. Ont a marché sous les grand arbres et ont a vu des tortues très agé. Les filles était toute contentes. A midi, nous avons manger des sandwichs et nous somme rentrés en bus. »",
        "outline": "Sur 18 : 12 corrections (1 point chacune) + classement (6 points, accepter un classement cohérent).\nCorrections : allé → allés ; leurs → leur ; planté → plantés ; Ont (a marché) → On ; grand → grands ; ont (a vu) → on ; agé → âgées ; était → étaient ; toute → toutes (tout s'accorde devant un adjectif féminin commençant par une consonne) ; A → À ; manger → mangé ; somme → sommes.\nTotal de corrections attendues : 12."
      }
    ]
  },
  {
    "id": "revision-g9-french",
    "grade": 9,
    "title": "Révision de fin de cycle",
    "summary": "Revoir les savoirs clés du cycle (grammaire, conjugaison, lecture et écriture) et s'entraîner à gérer son temps à l'examen.",
    "sections": [
      {
        "title": "Ce qu'il faut maîtriser",
        "body": "**Grammaire** :\n\n- natures (nom, verbe, adjectif, adverbe, pronom, préposition, conjonction) et fonctions (sujet, COD, COI, complément circonstanciel, attribut) ;\n- la phrase complexe : propositions **juxtaposées, coordonnées, subordonnées** (relative, conjonctive, circonstancielle) ;\n- les **pronoms compléments** et leur place ; les **connecteurs logiques**.\n\n**Conjugaison** : présent, imparfait, passé simple, futur, conditionnel, passé composé, plus-que-parfait, **subjonctif présent**, impératif.\n\n**Écriture** : récit, description, **texte argumentatif** (thèse, arguments, exemples, connecteurs), **lettre formelle**, **résumé**.\n\n**Lecture** : types de textes, narrateur et point de vue, figures de style (comparaison, métaphore, personnification, hyperbole, anaphore), méthode **A-C-E**."
      },
      {
        "title": "Réussir l'épreuve",
        "body": "**Gérer son temps** : pour une épreuve de 2 heures (120 minutes), un découpage possible :\n\n| Partie | Temps |\n|---|---|\n| Lire le sujet et le texte | 15 min |\n| Questions de compréhension | 35 min |\n| Grammaire et vocabulaire | 20 min |\n| Rédaction (brouillon + copie) | 40 min |\n| Relecture | 10 min |\n\n**Conseils** :\n\n- Lis **toutes** les consignes et souligne les verbes d'action (*relève, justifie, explique*).\n- Réponds par des **phrases complètes**.\n- Pour la rédaction, fais un **plan** au brouillon ; respecte le nombre de mots.\n- **Relis** en trois passages : le sens, les accords (sujet-verbe, participes, adjectifs), les homophones.\n\n**Planning de révision** : réviser un peu chaque jour, avec des fiches et des exercices, vaut mieux que tout la veille."
      },
      {
        "title": "Fiches de révision : grammaire et conjugaison",
        "body": "**Les classes de mots** : nom, déterminant, adjectif, pronom, verbe, adverbe, préposition, conjonction (de coordination et de subordination), interjection.\n\n**Les fonctions** : sujet, COD, COI, complément circonstanciel (lieu, temps, cause, but, manière…), attribut du sujet, épithète, complément du nom.\n\n**La phrase complexe**\n| Type de proposition | Introduite par | Exemple |\n|---|---|---|\n| **Relative** | *qui, que, dont, où, lequel* | *Le village* ***où je suis né*** *est calme.* |\n| **Complétive** | *que* (après un verbe) | *Je pense* ***que tu as raison****.* |\n| **Circonstancielle** | *quand, parce que, bien que, pour que, si…* | ***Quand il pleut****, je lis.* |\n\n**Les temps et modes à maîtriser**\n- Indicatif : présent, imparfait, passé simple, passé composé, plus-que-parfait, futur simple, futur antérieur.\n- Conditionnel présent : *je voudrais, nous irions*.\n- Subjonctif présent : *que je sois, que nous fassions*.\n- Impératif : *viens, venons, venez*.\n\n**Le conditionnel et l'hypothèse**\n- *Si* + présent → futur : *S'il fait beau, nous* ***irons*** *à la plage.*\n- *Si* + imparfait → conditionnel présent : *Si j'****avais*** *le temps, je* ***lirais*** *davantage.*\n- Jamais de conditionnel après *si* : *Si j'aurais* ✗.\n\n**La voix passive** : *Le cyclone a détruit la case.* → *La case* ***a été détruite*** *par le cyclone.* (le participe s'accorde avec le nouveau sujet)\n\n**Planning de révision du dernier mois**\n| Semaine | Programme |\n|---|---|\n| 1 | Grammaire (fonctions, propositions) + une compréhension chronométrée |\n| 2 | Conjugaison (tous les temps, subjonctif, conditionnel) + un résumé |\n| 3 | Rédaction : un texte argumentatif et une lettre formelle |\n| 4 | Orthographe et une épreuve blanche complète |"
      },
      {
        "title": "Worked examples",
        "body": "**Exemple 1 : analyser une phrase complexe**\n*Quand la cloche a sonné, les élèves qui attendaient dans la cour sont entrés en classe.*\n- Proposition principale : *les élèves… sont entrés en classe*.\n- Subordonnée circonstancielle de temps : *Quand la cloche a sonné*.\n- Subordonnée relative : *qui attendaient dans la cour* (antécédent : *les élèves*).\n\n**Exemple 2 : gérer le temps**\nÉpreuve de 2 heures : compréhension (40 points), grammaire (20 points), rédaction (40 points). On répartit selon les points : 120 min × 40/100 = **48 min** ; 120 × 20/100 = **24 min** ; 120 × 40/100 = **48 min**. On garde environ **10 minutes** de la rédaction pour relire.\n\n**Exemple 3 : plan pour le sujet de la natation**\n- Introduction : Maurice est une île entourée par la mer → faut-il que chaque élève apprenne à nager ? → Oui.\n- Argument 1 : la sécurité. *Il faut que chacun* ***sache*** *se sauver en cas de chute dans l'eau.* Exemple : sorties en mer, baignades au lagon.\n- Argument 2 : la santé et la confiance. Exemple : la natation développe le souffle et le courage.\n- Concession : *Certes, toutes les écoles n'ont pas de piscine ;* ***cependant****, des partenariats avec des clubs sont possibles.*\n- Conclusion : bilan + ouverture (cours dès le primaire ?)."
      },
      {
        "title": "Common mistakes",
        "body": "1. **« Si j'aurais »** : jamais de conditionnel après *si* → *si j'avais*.\n2. **Confondre COD et attribut** : *Il est médecin* → *médecin* est attribut du sujet (verbe d'état), pas COD.\n3. **Mal gérer le temps** : finir la rédaction sans relecture.\n4. **Négliger la présentation** : écriture lisible, paragraphes, marges.\n5. **Ne pas lire toute la consigne** : nombre de mots, type de texte, éléments obligatoires (subjonctif, connecteurs…).\n6. **Réviser seulement en relisant** : il faut s'entraîner avec des exercices et des sujets chronométrés."
      }
    ],
    "facts": [
      {
        "name": "Fonctions principales",
        "note": "Sujet, COD, COI, complément circonstanciel, attribut du sujet."
      },
      {
        "name": "Phrase complexe",
        "note": "Propositions juxtaposées (virgule), coordonnées (mais, ou, et, donc, or, ni, car), subordonnées."
      },
      {
        "name": "Texte argumentatif",
        "note": "Une thèse, des arguments, des exemples, liés par des connecteurs."
      },
      {
        "name": "Relecture",
        "note": "Trois passages : sens, accords, homophones."
      },
      {
        "name": "Hypothèse avec si",
        "note": "Si + présent → futur ; si + imparfait → conditionnel présent ; jamais de conditionnel après si."
      },
      {
        "name": "Voix passive",
        "note": "Être au temps du verbe actif + participe passé accordé avec le sujet : « La case a été détruite »."
      },
      {
        "name": "Répartir le temps",
        "note": "Diviser la durée de l'épreuve selon les points de chaque partie et garder du temps pour relire."
      }
    ],
    "quiz": [
      {
        "q": "Dans « Priya offre un livre à son frère », « à son frère » est :",
        "options": [
          "COD",
          "sujet",
          "COI",
          "attribut"
        ],
        "answer": 2,
        "why": "Il répond à « à qui ? » : complément d'objet indirect."
      },
      {
        "q": "Quelle forme est au subjonctif ?",
        "options": [
          "qu'il vienne",
          "il viendra",
          "il venait",
          "il vint"
        ],
        "answer": 0,
        "why": "« qu'il vienne » est le subjonctif présent de venir."
      },
      {
        "q": "« L'homme qui parle est mon oncle » contient une subordonnée :",
        "options": [
          "conjonctive",
          "relative",
          "circonstancielle",
          "juxtaposée"
        ],
        "answer": 1,
        "why": "Elle commence par le pronom relatif « qui »."
      },
      {
        "q": "Pour une épreuve de 120 minutes avec 40 minutes de rédaction, quelle part du temps représente la rédaction ?",
        "options": [
          "un quart",
          "la moitié",
          "deux tiers",
          "un tiers"
        ],
        "answer": 3,
        "why": "40 ÷ 120 = 1/3."
      },
      {
        "q": "Complète : Si j'___ le temps, je viendrais.",
        "options": [
          "aurais",
          "aurai",
          "ai eu",
          "avais"
        ],
        "answer": 3,
        "why": "Si + imparfait → conditionnel dans la principale."
      },
      {
        "q": "Dans « Il est médecin », « médecin » est :",
        "options": [
          "attribut du sujet",
          "COD",
          "COI",
          "complément circonstanciel"
        ],
        "answer": 0,
        "why": "Après le verbe d'état être, c'est un attribut du sujet."
      },
      {
        "q": "« Le village où je suis né est calme » contient une subordonnée :",
        "options": [
          "complétive",
          "relative",
          "circonstancielle de cause",
          "infinitive"
        ],
        "answer": 1,
        "why": "« où » est un pronom relatif dont l'antécédent est « village »."
      },
      {
        "q": "« Le cyclone a détruit la case » à la voix passive :",
        "options": [
          "La case détruit le cyclone.",
          "La case a détruit le cyclone.",
          "La case a été détruite par le cyclone.",
          "La case était détruisant."
        ],
        "answer": 2,
        "why": "Être au passé composé + participe accordé avec « la case »."
      },
      {
        "q": "Épreuve de 90 minutes : une partie vaut 30 points sur 90. Combien de temps lui consacrer ?",
        "options": [
          "10 minutes",
          "45 minutes",
          "60 minutes",
          "30 minutes"
        ],
        "answer": 3,
        "why": "30/90 = un tiers ; un tiers de 90 minutes = 30 minutes."
      },
      {
        "q": "« Quand il pleut, je lis » : « Quand il pleut » est une subordonnée circonstancielle de :",
        "options": [
          "temps",
          "cause",
          "but",
          "conséquence"
        ],
        "answer": 0,
        "why": "« Quand » introduit une indication de temps."
      }
    ],
    "written": {
      "prompt": "Sujet de rédaction (200 mots) : « Selon toi, faut-il que chaque élève de Maurice apprenne à nager à l'école ? » Donne ton opinion et défends-la avec deux arguments illustrés chacun par un exemple. Emploie au moins un subjonctif et quatre connecteurs logiques.",
      "outline": "Introduction avec la question et la thèse ; deux paragraphes d'arguments (ex. sécurité au bord de la mer et des rivières, santé et sport, accès aux loisirs du lagon), chacun avec un exemple précis ; conclusion qui reprend la thèse ; au moins un subjonctif correct (il faut que chaque élève sache nager…) ; au moins quatre connecteurs variés ; environ 200 mots ; langue correcte."
    },
    "cards": [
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
      ],
      [
        "Si + imparfait → … ?",
        "Conditionnel présent : Si j'avais, je ferais."
      ],
      [
        "Trois sortes de subordonnées ?",
        "Relative, complétive, circonstancielle."
      ],
      [
        "Attribut du sujet ?",
        "Mot relié au sujet par un verbe d'état (être, sembler, devenir…)."
      ]
    ],
    "practice": [
      {
        "prompt": "1) Donne la fonction des mots en gras : « **Ma tante** offre **un panier de fruits** **à ses voisins** **chaque dimanche**. »\n2) Mets à la voix passive : « Les élèves ont planté des arbres. »\n3) Complète : « Si nous (partir) tôt, nous (voir) le lever du soleil au Morne. » (deux réponses possibles : réel et imaginé)",
        "outline": "Sur 9.\n1) Sujet ; COD ; COI ; complément circonstanciel de temps (4).\n2) Des arbres ont été plantés par les élèves (2 : auxiliaire + accord).\n3) Si nous partons tôt, nous verrons… (1,5) / Si nous partions tôt, nous verrions… (1,5)."
      },
      {
        "prompt": "Épreuve blanche (1 heure). Sujet : « Ton collège veut supprimer les sorties scolaires pour faire des économies. Écris une lettre formelle (200 mots) au directeur pour défendre ces sorties. » Ta lettre doit contenir deux arguments avec exemples, une concession, au moins deux subjonctifs, une hypothèse avec « si » et quatre connecteurs. Prévois 10 minutes de brouillon et 10 minutes de relecture.",
        "outline": "Sur 20.\n- Présentation de la lettre formelle complète (4).\n- Deux arguments pertinents illustrés (apprendre autrement, découvrir le patrimoine de Maurice, cohésion de la classe…) (6).\n- Concession bien menée (2).\n- Exigences grammaticales : deux subjonctifs, une hypothèse correcte, quatre connecteurs (4).\n- Registre soutenu, orthographe, longueur (4)."
      }
    ]
  }
];
