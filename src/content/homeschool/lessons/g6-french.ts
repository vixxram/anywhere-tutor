import type { HsLesson } from "../types";

// Grade 6 french: the full year, one lesson per unit of the year plan, in order.

export const g6French: HsLesson[] = [
  {
    id: "noms-determinants",
    grade: 6,
    title: "Les noms et les déterminants",
    summary: "Reconnaître le nom commun et le nom propre, trouver son genre et son nombre, et choisir le bon déterminant : le, la, les, un, une, des, mon, ce…",
    sections: [
      {
        title: "Nom commun et nom propre",
        body: "Le **nom** désigne une personne, un animal, une chose, un lieu ou une idée.\n\n- **Nom commun** : il désigne n'importe quel élément d'un groupe. Il s'écrit avec une **minuscule** et il a souvent un déterminant devant lui : *une maison, un dodo, la joie, le marché*.\n- **Nom propre** : il désigne une personne, un lieu ou une chose **unique**. Il commence toujours par une **majuscule** : *Maurice, Port-Louis, Leena, le Morne Brabant, la rivière Noire*.\n\nOn trouve parmi les noms propres :\n\n- les **prénoms et noms de famille** : *Kevin, Mme Ramdin* ;\n- les **villes, pays, îles, montagnes, rivières** : *Curepipe, Rodrigues, l'océan Indien* ;\n- les **habitants** d'un pays : *les Mauriciens* ;\n- les **noms de fêtes** : *Noël, Divali, l'Aïd*.\n\n**Astuce :** pour savoir si un mot est un nom commun, essaie de mettre *un* ou *une* devant : *un arbre* (oui, c'est un nom), *un chanter* (non, c'est un verbe).\n\nUn nom a un **genre** (masculin ou féminin) et un **nombre** (singulier ou pluriel) :\n\n*le bateau* (masculin singulier), *les îles* (féminin pluriel)."
      },
      {
        title: "Les déterminants",
        body: "Le **déterminant** se place devant le nom et s'accorde avec lui, en genre et en nombre. Il nous aide souvent à connaître le genre du nom.\n\n| Sorte | Masculin | Féminin | Pluriel |\n|---|---|---|---|\n| Article défini | le, l' | la, l' | les |\n| Article indéfini | un | une | des |\n| Possessif | mon, ton, son | ma, ta, sa | mes, tes, ses |\n| Démonstratif | ce, cet | cette | ces |\n\n- L'**article défini** parle d'une chose connue : *le bus de l'école*.\n- L'**article indéfini** parle d'une chose pas encore connue : *un bus passe*.\n- Le **possessif** dit à qui est la chose : *mon cahier* (à moi), *ton stylo* (à toi), *sa robe* (à elle ou à lui).\n- Le **démonstratif** montre la chose : *ce livre-ci, cette fleur-là*.\n\nAvec *nous, vous, ils*, on utilise aussi : **notre / nos**, **votre / vos**, **leur / leurs** : *notre maison, vos amis, leurs vélos*.\n\n- Devant une voyelle ou un h muet : **l'**arbre, **l'**hôpital, **cet** oiseau, **mon** amie.\n- *Du* et *de la* expriment une quantité : *Je mange **du** pain et **de la** confiture.*"
      },
      {
        title: "Trouver le genre et le nombre d'un nom",
        body: "Pour trouver le **genre** d'un nom, regarde son déterminant : *le, un, ce* → masculin ; *la, une, cette* → féminin.\n\nAttention : devant une voyelle, *l'* ne montre pas le genre. On remplace alors par *un* ou *une* : *l'école → une école* (féminin) ; *l'arbre → un arbre* (masculin).\n\nPour trouver le **nombre** :\n\n- **singulier** = un seul : *le chat, une mangue* ;\n- **pluriel** = plusieurs : *les chats, des mangues*. Le pluriel se voit souvent au **-s** ou au **-x** à la fin du nom, et toujours au déterminant (*les, des, mes, ces*).\n\nCertains noms changent selon qu'on parle d'un garçon ou d'une fille : *un ami / une amie, un élève / une élève, un chanteur / une chanteuse*.\n\nCertains noms ont un genre qui surprend : on dit ***le*** *soleil* mais ***la*** *lune*, ***la*** *mer* mais ***le*** *lagon*. En cas de doute, cherche le mot dans le **dictionnaire** : il indique *n.m.* (nom masculin) ou *n.f.* (nom féminin)."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Trouver les noms et leur nature.**\n\n*Phrase : Leena mange une mangue au marché de Port-Louis.*\n\n- *Leena* : nom propre (prénom, majuscule).\n- *mangue* : nom commun, féminin singulier (déterminant *une*).\n- *marché* : nom commun, masculin singulier (*au* = à + le).\n- *Port-Louis* : nom propre (ville).\n\n**Exemple 2 — Choisir le bon démonstratif.**\n\n*___ hôtel, ___ plage, ___ bateau, ___ enfants.*\n\n1. *hôtel* : masculin, commence par un h muet → **cet** hôtel.\n2. *plage* : féminin → **cette** plage.\n3. *bateau* : masculin, consonne → **ce** bateau.\n4. *enfants* : pluriel → **ces** enfants.\n\n**Exemple 3 — Choisir le bon possessif.**\n\n*Paul range (à lui) ___ chaussures et (à moi) ___ école est fermée.*\n\n- *chaussures* est pluriel → **ses** chaussures.\n- *école* est féminin mais commence par une voyelle → **mon** école (on ne dit pas *ma école*).\n\n**Réponse :** *Paul range ses chaussures et mon école est fermée.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier la majuscule** du nom propre : ~~maurice~~ → *Maurice*, ~~curepipe~~ → *Curepipe*.\n2. **Mettre une majuscule à un nom commun** au milieu de la phrase : ~~la Plage~~ → *la plage*.\n3. **Écrire *ma* devant une voyelle** : ~~ma amie~~ → *mon amie* ; ~~ma école~~ → *mon école*.\n4. **Confondre *ce* et *cet*** : devant une voyelle ou un h muet, on écrit **cet** : ~~ce arbre~~ → *cet arbre*.\n5. **Confondre *ces* et *ses*** : *ces* montre (*ces fleurs-là*) ; *ses* dit à qui c'est (*Lina arrose ses fleurs*). Astuce : si tu peux dire *les siens / les siennes*, écris *ses*.\n6. **Oublier d'accorder le déterminant** au pluriel : ~~le enfants~~ → *les enfants*."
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
      },
      {
        name: "Nom commun",
        note: "Désigne n'importe quel élément d'un groupe ; minuscule ; on peut mettre un ou une devant : une maison."
      },
      {
        name: "Mon devant une voyelle",
        note: "Devant un nom féminin qui commence par une voyelle, on écrit mon, ton, son : mon amie, son école."
      },
      {
        name: "Ces / ses",
        note: "Ces = démonstratif (on montre) ; ses = possessif (à lui, à elle)."
      }
    ],
    quiz: [
      {
        q: "Quel est le nom propre ?",
        options: ["Curepipe", "ville", "montagne", "école"],
        answer: 0,
        why: "Curepipe est le nom d'une ville précise : il prend une majuscule."
      },
      {
        q: "Complète : ___ oiseau chante.",
        options: ["Ce", "Cet", "Cette", "Ces"],
        answer: 1,
        why: "Oiseau est masculin et commence par une voyelle : cet."
      },
      {
        q: "Complète : J'ai perdu ___ clés.",
        options: ["mon", "ma", "mes", "ton"],
        answer: 2,
        why: "Clés est pluriel : mes."
      },
      {
        q: "Quel est le genre de « la plage » ?",
        options: ["masculin", "pluriel", "on ne sait pas", "féminin"],
        answer: 3,
        why: "Le déterminant « la » montre que plage est féminin."
      },
      {
        q: "Complète : Sara a invité ___ amie Julie.",
        options: ["son", "sa", "ses", "ces"],
        answer: 0,
        why: "Amie commence par une voyelle : on écrit son, même au féminin."
      },
      {
        q: "Dans « les enfants jouent sur la plage », combien y a-t-il de noms communs ?",
        options: ["un", "deux", "trois", "quatre"],
        answer: 1,
        why: "Les deux noms communs sont enfants et plage ; jouent est un verbe."
      },
      {
        q: "Quel mot est un déterminant démonstratif ?",
        options: ["leur", "des", "cette", "mon"],
        answer: 2,
        why: "Cette sert à montrer : cette fleur."
      },
      {
        q: "Quelle phrase est bien écrite ?",
        options: ["Nous visitons port-louis.", "Nous visitons la Plage.", "Nous visitons Ce musée.", "Nous visitons Port-Louis."],
        answer: 3,
        why: "Port-Louis est un nom propre : majuscule ; les noms communs restent en minuscule."
      },
      {
        q: "« L'école » est de quel genre ?",
        options: ["féminin", "masculin", "pluriel", "on ne peut pas savoir"],
        answer: 0,
        why: "On dit une école : le nom est féminin."
      },
      {
        q: "Complète : Les élèves rangent ___ cahiers (à eux).",
        options: ["leur", "leurs", "ses", "ces"],
        answer: 1,
        why: "Plusieurs élèves et plusieurs cahiers : leurs."
      }
    ],
    written: {
      prompt: "Écris cinq phrases sur ta famille ou ta maison. Souligne les noms et entoure les déterminants. Utilise au moins un possessif (mon, ma, mes) et un démonstratif (ce, cette, ces).",
      outline: "Cinq phrases correctes ; noms soulignés et déterminants entourés correctement ; au moins un possessif et un démonstratif bien accordés."
    },
    practice: [
      {
        prompt: "Recopie ces noms en deux colonnes, noms communs et noms propres, puis ajoute un déterminant devant chaque nom commun : Rodrigues, oiseau, Mila, plage, Mahébourg, arbres, Divali, école.",
        outline: "Noms propres : Rodrigues, Mila, Mahébourg, Divali (avec majuscule). Noms communs avec déterminant accordé : un/cet/l' oiseau, la/une plage, les/des arbres, l'/une école. 1 point par nom bien classé (8) ; déterminants acceptés s'ils sont bien accordés."
      },
      {
        prompt: "Corrige les six erreurs de ce texte et explique chaque correction : « Ce été, ma amie leena et moi sommes allées à grand baie. Ces parents ont loué ce appartement près de la Mer. »",
        outline: "Cet été (h muet/voyelle) ; mon amie (voyelle) ; Leena (nom propre) ; Grand Baie (nom propre, majuscules) ; Ses parents (possessif, à elle) ; cet appartement (voyelle) ; la mer (nom commun, minuscule). Accepter six corrections justes sur sept ; 1 point par correction + 1 point par explication."
      }
    ],
    cards: [
      ["Le féminin de « ce » ?", "Cette."],
      ["Article indéfini pluriel ?", "Des."],
      ["« mon » ou « ma » amie ?", "Mon amie (devant une voyelle)."],
      ["Comment savoir si un mot est un nom commun ?", "On peut mettre un ou une devant : un arbre."],
      ["« ces » ou « ses » : Il range ___ affaires.", "Ses (à lui)."],
      ["Les possessifs avec « ils » ?", "leur (singulier), leurs (pluriel)."],
      ["Que veut dire n.f. dans le dictionnaire ?", "Nom féminin."]
    ]
  },
  {
    id: "present-tense",
    grade: 6,
    title: "Le présent des verbes du premier groupe",
    summary: "Conjuguer au présent les verbes réguliers en -er, connaître leurs petites particularités (manger, commencer, appeler, acheter) et revoir être et avoir.",
    sections: [
      {
        title: "Les verbes en -er",
        body: "La plupart des verbes français se terminent par **-er** à l'infinitif : ce sont les **verbes du premier groupe** : *parler, jouer, chanter, danser, regarder, aimer*. (Attention : *aller* finit par -er mais il est **irrégulier**.)\n\nPour les conjuguer au présent :\n\n1. on enlève **-er** pour trouver le **radical** : *parler → parl-* ;\n2. on ajoute les **terminaisons** du présent.\n\n| | parler | aimer |\n|---|---|---|\n| je / j' | parl**e** | aim**e** |\n| tu | parl**es** | aim**es** |\n| il / elle / on | parl**e** | aim**e** |\n| nous | parl**ons** | aim**ons** |\n| vous | parl**ez** | aim**ez** |\n| ils / elles | parl**ent** | aim**ent** |\n\nÀ l'oral, *je parle, tu parles, il parle, ils parlent* se prononcent **pareil** : il faut donc bien regarder le **sujet** pour écrire la bonne terminaison. Le **-ent** de *ils parlent* ne se prononce pas.\n\nDevant une voyelle ou un h muet, **je** devient **j'** : *j'aime, j'habite, j'écoute*.\n\nLe présent sert à dire :\n\n- ce qui se passe **maintenant** : *Je regarde la mer.*\n- une **habitude** : *Le samedi, nous jouons au foot.*\n- une **vérité générale** : *Le soleil se lève à l'est.*"
      },
      {
        title: "Être et avoir",
        body: "Deux verbes irréguliers très importants, à savoir par cœur :\n\n| | être | avoir |\n|---|---|---|\n| je / j' | suis | ai |\n| tu | es | as |\n| il / elle | est | a |\n| nous | sommes | avons |\n| vous | êtes | avez |\n| ils / elles | sont | ont |\n\n*Je suis à l'école. Nous avons un chien.*\n\nOn utilise souvent **avoir** là où l'anglais utilise *to be* : *J'ai onze ans. J'ai faim. Il a peur.*"
      },
      {
        title: "Les verbes en -er qui changent un peu",
        body: "Certains verbes en -er gardent les mêmes terminaisons mais **changent un peu leur radical**, pour garder le bon son.\n\n- **-ger** (manger, nager, ranger, voyager) : on garde un **e** devant -ons : *nous mang**e**ons, nous nag**e**ons*.\n- **-cer** (commencer, lancer, avancer) : le **c** devient **ç** devant -ons : *nous commen**ç**ons, nous lan**ç**ons*.\n- **appeler, jeter** : on double la consonne avec je, tu, il, ils : *j'appe**ll**e, ils je**tt**ent* mais *nous appelons, vous jetez*.\n- **acheter, se lever** : on met un accent grave : *j'ach**è**te, il se l**è**ve* mais *nous achetons*.\n- **-yer** (envoyer, nettoyer, essayer) : le **y** devient **i** devant un e muet : *je nettoie, ils envoient* mais *nous nettoyons*.\n\n**Astuce :** les formes avec *nous* et *vous* ressemblent toujours à l'infinitif."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Conjuguer pas à pas.**\n\n*Les pêcheurs (rentrer) au port.*\n\n1. Je trouve le sujet : *les pêcheurs* = **ils**.\n2. Je trouve le radical : *rentrer → rentr-*.\n3. J'ajoute la terminaison de *ils* : **-ent**.\n\n**Réponse :** *Les pêcheurs **rentrent** au port.*\n\n**Exemple 2 — Un verbe en -ger.**\n\n*Nous (manger) des gâteaux piments.*\n\n- Sujet : *nous* → terminaison **-ons**.\n- *mang + ons* donnerait le son « gon ». On ajoute un **e** pour garder le son « je ».\n\n**Réponse :** *Nous **mangeons** des gâteaux piments.*\n\n**Exemple 3 — Plusieurs sujets.**\n\n*Ma sœur et moi (préparer) le dîner.*\n\n- *Ma sœur et moi* = **nous**.\n\n**Réponse :** *Ma sœur et moi **préparons** le dîner.*\n\n**Exemple 4 — Modèle de petit texte corrigé.**\n\n*Le dimanche, mon père **cuisine** un cari. Mes frères **lavent** la voiture et moi, je **range** ma chambre. Nous **sommes** contents et nous **avons** faim !*\n\nChaque verbe est accordé avec son sujet : *père = il*, *frères = ils*, *je*, *nous*."
      },
      {
        title: "Common mistakes",
        body: "1. **Écrire -ent avec il** : ~~il chantent~~ → *il chante*. La terminaison **-ent** va seulement avec *ils / elles*.\n2. **Oublier le -s avec tu** : ~~tu joue~~ → *tu joue**s***.\n3. **Écrire -ez avec nous** : ~~nous parlez~~ → *nous parlons*. Nous → -ons ; vous → -ez.\n4. **Oublier le e ou la cédille** : ~~nous mangons~~ → *nous mangeons* ; ~~nous commencons~~ → *nous commençons*.\n5. **Mal trouver le sujet** quand il est loin du verbe : *Les enfants de ma voisine **jouent*** (ce sont les enfants qui jouent, donc *ils*).\n6. **Oublier l'apostrophe** : ~~je aime~~ → *j'aime*."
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
      },
      {
        name: "Verbes en -ger et -cer",
        note: "Nous mangeons (on garde le e) ; nous commençons (c devient ç)."
      },
      {
        name: "Radical",
        note: "L'infinitif sans -er : parler → parl-. On y ajoute la terminaison."
      },
      {
        name: "Emplois du présent",
        note: "Ce qui se passe maintenant, une habitude, une vérité générale."
      }
    ],
    quiz: [
      {
        q: "Nous ___ (jouer) au football.",
        options: ["jouons", "jouez", "jouent", "joue"],
        answer: 0,
        why: "Avec nous, la terminaison est -ons."
      },
      {
        q: "Elles ___ (être) contentes.",
        options: ["est", "sommes", "sont", "êtes"],
        answer: 2,
        why: "Être avec elles : sont."
      },
      {
        q: "Tu ___ (avoir) un vélo.",
        options: ["as", "a", "ai", "avez"],
        answer: 0,
        why: "Avoir avec tu : as."
      },
      {
        q: "Vous ___ (chanter) très bien.",
        options: ["chantons", "chantez", "chantent", "chantes"],
        answer: 1,
        why: "Avec vous, la terminaison est -ez."
      },
      {
        q: "Nous ___ (nager) dans le lagon.",
        options: ["nagons", "nagez", "nageons", "nageont"],
        answer: 2,
        why: "Les verbes en -ger gardent un e devant -ons."
      },
      {
        q: "Mes cousins ___ (habiter) à Flacq.",
        options: ["habite", "habites", "habitons", "habitent"],
        answer: 3,
        why: "Mes cousins = ils : terminaison -ent."
      },
      {
        q: "Nous ___ (commencer) la leçon.",
        options: ["commençons", "commencons", "commencez", "commencent"],
        answer: 0,
        why: "Le c prend une cédille devant -ons pour garder le son « s »."
      },
      {
        q: "Quel verbe n'est PAS du premier groupe ?",
        options: ["danser", "aller", "regarder", "aimer"],
        answer: 1,
        why: "Aller finit par -er mais il est irrégulier : je vais, nous allons."
      },
      {
        q: "J'___ (acheter) du pain.",
        options: ["achete", "achettes", "achète", "achetons"],
        answer: 2,
        why: "Acheter prend un accent grave avec je : j'achète."
      },
      {
        q: "Quelle phrase exprime une habitude ?",
        options: ["Je regarde la mer en ce moment.", "Le soleil est chaud.", "Regarde !", "Chaque matin, je marche jusqu'à l'école."],
        answer: 3,
        why: "« Chaque matin » montre une action qui se répète : une habitude."
      }
    ],
    written: {
      prompt: "Écris cinq phrases sur ta famille au présent. Utilise au moins trois verbes en -er différents, et les verbes être et avoir.",
      outline: "Cinq phrases correctes au présent; au moins trois verbes en -er bien conjugués; être et avoir utilisés correctement; majuscules et points."
    },
    practice: [
      {
        prompt: "Conjugue le verbe « regarder » au présent avec les six personnes, puis écris une phrase avec « nous » et une phrase avec « elles ».",
        outline: "je regarde, tu regardes, il/elle regarde, nous regardons, vous regardez, ils/elles regardent (6 points). Deux phrases justes : nous regardons… ; elles regardent… (2 points). Majuscules et points (1 point)."
      },
      {
        prompt: "Récris ce texte en remplaçant « je » par « nous », puis « il » par « ils » : « Je mange un fruit, je commence mes devoirs et j'appelle mon ami. Il nettoie la cour et il achète du riz. »",
        outline: "Nous mangeons un fruit, nous commençons nos devoirs et nous appelons notre ami. Ils nettoient la cour et ils achètent du riz. 1 point par verbe juste (5) ; accepter mes devoirs/mon ami si les verbes sont justes, bonus si les possessifs changent (nos, notre)."
      }
    ],
    cards: [
      ["Terminaisons des verbes en -er au présent", "-e, -es, -e, -ons, -ez, -ent"],
      ["Être : nous / vous / ils", "nous sommes, vous êtes, ils sont"],
      ["Avoir : je / il / ils", "j'ai, il a, ils ont"],
      ["Nous ___ (manger)", "Nous mangeons."],
      ["Nous ___ (lancer)", "Nous lançons."],
      ["J'___ (appeler)", "J'appelle."],
      ["Ils ___ (envoyer)", "Ils envoient."]
    ]
  },
  {
    id: "present-irreguliers",
    grade: 6,
    title: "Le présent des verbes être, avoir, aller, faire",
    summary: "Conjuguer au présent les quatre verbes les plus utiles, qui ne suivent pas les règles habituelles, et savoir les utiliser dans des expressions de tous les jours.",
    sections: [
      {
        title: "Être et avoir",
        body: "| | être | avoir |\n|---|---|---|\n| je / j' | suis | ai |\n| tu | es | as |\n| il, elle, on | est | a |\n| nous | sommes | avons |\n| vous | êtes | avez |\n| ils, elles | sont | ont |\n\n- *Je **suis** à l'école.* *Nous **sommes** mauriciens.*\n- *Tu **as** un vélo.* *Ils **ont** faim.*\n\n**Être** sert à dire comment on est, où on est, ce qu'on est : *Elle est gentille. Il est dans la cour. Je suis élève.*\n\n**Avoir** sert à dire ce qu'on possède, et dans beaucoup d'expressions : *avoir faim, avoir soif, avoir peur, avoir chaud, avoir froid, avoir sommeil, avoir … ans*.\n\nAttention : **a** (verbe avoir) ≠ **à** (préposition). *Il **a** un chien **à** la maison.*\n\nAttention aussi : **est** (verbe être) ≠ **et** (mot de liaison). *Le ciel **est** bleu **et** la mer **est** calme.*"
      },
      {
        title: "Aller et faire",
        body: "| | aller | faire |\n|---|---|---|\n| je | vais | fais |\n| tu | vas | fais |\n| il, elle, on | va | fait |\n| nous | allons | faisons |\n| vous | allez | faites |\n| ils, elles | vont | font |\n\n- *Je **vais** à la plage.* *Ils **vont** au marché.*\n- *Nous **faisons** nos devoirs.* *Vous **faites** du sport.*\n\n**Aller** indique un déplacement : *aller à l'école, aller au marché, aller chez le dentiste*. On l'utilise aussi pour dire comment on se sent : *Comment vas-tu ? Je vais bien.*\n\n**Faire** a beaucoup de sens : *faire un gâteau, faire du vélo, faire la vaisselle, faire ses devoirs*, et pour parler du temps : *Il fait chaud. Il fait beau.*\n\n**Astuce :** *vous faites*, *vous êtes* et *vous dites* ne finissent pas en *-ez*."
      },
      {
        title: "Aller + infinitif : le futur proche",
        body: "Le verbe **aller** au présent, suivi d'un **infinitif**, sert à parler d'une action qui va arriver **bientôt**. C'est le **futur proche**.\n\n| sujet | aller au présent | infinitif |\n|---|---|---|\n| Je | vais | manger |\n| Tu | vas | partir |\n| Nous | allons | nager |\n| Ils | vont | jouer |\n\n*Attention, il **va pleuvoir** ! Nous **allons visiter** le Jardin de Pamplemousses.*\n\nLe deuxième verbe reste toujours à l'**infinitif** : ~~je vais mangé~~ → *je vais **manger***.\n\nÀ la forme négative, la négation entoure le verbe **aller** : *Je **ne** vais **pas** sortir. Ils **ne** vont **pas** venir.*\n\n**Pour bien retenir les quatre verbes**, récite-les à voix haute chaque jour pendant une semaine, puis écris-les de mémoire et corrige-toi avec les tableaux. Tu peux aussi les chanter sur un air que tu connais : *je suis, tu es, il est…*"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Choisir le verbe et le conjuguer.**\n\n*Mes parents ___ au travail en bus. Ils ___ fatigués le soir.*\n\n1. *au travail* = un déplacement → **aller**. *Mes parents* = ils → **vont**.\n2. *fatigués* = comment ils sont → **être**. Ils → **sont**.\n\n**Réponse :** *Mes parents **vont** au travail en bus. Ils **sont** fatigués le soir.*\n\n**Exemple 2 — Une expression avec avoir ou faire.**\n\n*En décembre, il ___ très chaud et nous ___ soif.*\n\n- Le temps qu'il fait → **faire** : *il fait*.\n- La soif → **avoir** : *nous avons*.\n\n**Réponse :** *En décembre, il **fait** très chaud et nous **avons** soif.*\n\n**Exemple 3 — Modèle de paragraphe.**\n\n*Le samedi, je **vais** au marché de Quatre-Bornes avec ma mère. Elle **fait** les courses et moi, je **suis** chargé de porter le panier. Nous **avons** toujours faim en rentrant, alors nous **faisons** des faratas. Mes petits frères **vont** jouer dans la cour.*\n\nOn trouve ici les quatre verbes, avec des sujets différents."
      },
      {
        title: "Common mistakes",
        body: "1. **Écrire « vous faisez »** : c'est faux ! On écrit *vous **faites***.\n2. **Confondre « il a » et « il à »** : avec le verbe avoir, pas d'accent. Astuce : remplace par *avait* : *Il a (avait) faim.*\n3. **Confondre « ils sont » et « ils ont »** : *sont* = être, *ont* = avoir. *Ils **sont** contents, ils **ont** gagné.*\n4. **Écrire « je vas »** : avec *je*, c'est *je **vais*** ; *tu vas*, *il va*.\n5. **Utiliser être pour l'âge** : en français, on dit *J'**ai** onze ans* et non ~~je suis onze ans~~.\n6. **Conjuguer le deuxième verbe** après *aller* : *Nous allons **jouer*** (infinitif), pas ~~nous allons jouons~~."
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
      },
      {
        name: "Faire au présent",
        note: "fais, fais, fait, faisons, faites, font."
      },
      {
        name: "Futur proche",
        note: "Aller au présent + infinitif : je vais manger, ils vont partir."
      },
      {
        name: "Expressions avec avoir",
        note: "avoir faim, soif, peur, chaud, froid, sommeil, … ans."
      }
    ],
    quiz: [
      {
        q: "Nous ___ en vacances.",
        options: ["sommes", "sont", "êtes", "avons"],
        answer: 0,
        why: "Être avec nous : sommes."
      },
      {
        q: "Elles ___ au cinéma.",
        options: ["va", "vont", "allons", "allez"],
        answer: 1,
        why: "Aller avec elles : vont."
      },
      {
        q: "Vous ___ un gâteau.",
        options: ["faisez", "fait", "faites", "font"],
        answer: 2,
        why: "Faire avec vous : faites (forme irrégulière)."
      },
      {
        q: "Choisis : Il ___ dix ans.",
        options: ["à", "est", "as", "a"],
        answer: 3,
        why: "Le verbe avoir : il a dix ans."
      },
      {
        q: "Je ___ au marché avec ma tante.",
        options: ["vais", "vas", "va", "vont"],
        answer: 0,
        why: "Aller avec je : vais."
      },
      {
        q: "Aujourd'hui, il ___ beau à Grand Baie.",
        options: ["est", "fait", "a", "va"],
        answer: 1,
        why: "Pour parler du temps, on utilise faire : il fait beau."
      },
      {
        q: "Les élèves ___ leurs devoirs.",
        options: ["fait", "faisons", "font", "faites"],
        answer: 2,
        why: "Les élèves = ils : ils font."
      },
      {
        q: "Quelle phrase est au futur proche ?",
        options: ["Je mange.", "J'ai mangé.", "Je mangerai.", "Je vais manger."],
        answer: 3,
        why: "Aller au présent + infinitif = futur proche."
      },
      {
        q: "Tu ___ très gentil.",
        options: ["es", "est", "as", "ai"],
        answer: 0,
        why: "Être avec tu : es (sans t)."
      },
      {
        q: "Mon frère et moi, nous ___ peur du noir.",
        options: ["sommes", "avons", "ont", "avez"],
        answer: 1,
        why: "On dit avoir peur ; avec nous : avons."
      }
    ],
    written: {
      prompt: "Raconte en six phrases au présent ce que ta famille fait le dimanche. Utilise être, avoir, aller et faire au moins une fois chacun.",
      outline: "Six phrases au présent ; les quatre verbes bien conjugués avec le bon sujet ; ponctuation et majuscules correctes."
    },
    practice: [
      {
        prompt: "Complète avec être, avoir, aller ou faire au présent : a) Nous ___ à la piscine. b) Tu ___ soif ? c) Ils ___ du vélo. d) Je ___ content. e) Vous ___ un exposé. f) Elle ___ douze ans.",
        outline: "a) allons b) as c) font d) suis e) faites f) a. 1 point par réponse juste (6)."
      },
      {
        prompt: "Écris un petit programme de six phrases pour un week-end à Rodrigues avec ta classe : utilise trois fois le futur proche (aller + infinitif) et trois fois le présent de être, avoir ou faire.",
        outline: "Trois futurs proches justes (aller bien conjugué + infinitif) ; trois verbes être/avoir/faire au présent bien accordés ; six phrases cohérentes sur le sujet ; majuscules et points. 2 points par verbe juste (12), 2 points pour la cohérence."
      }
    ],
    cards: [
      ["Je ___ (aller)", "Je vais."],
      ["Ils ___ (faire)", "Ils font."],
      ["« a » ou « à » : Il ___ faim.", "a (verbe avoir)."],
      ["Vous ___ (faire)", "Vous faites."],
      ["Qu'est-ce que le futur proche ?", "Aller au présent + infinitif : je vais partir."],
      ["Comment dire son âge ?", "Avec avoir : j'ai onze ans."],
      ["Nous ___ (être)", "Nous sommes."]
    ]
  },
  {
    id: "accord-adjectif",
    grade: 6,
    title: "Le genre, le nombre et l'accord de l'adjectif",
    summary: "Le masculin et le féminin, le singulier et le pluriel des noms, et comment l'adjectif s'accorde avec le nom.",
    sections: [
      {
        title: "Masculin, féminin, singulier, pluriel",
        body: "Chaque nom français est **masculin** (*le, un*) ou **féminin** (*la, une*) : *le livre, la table*.\n\nPour mettre la plupart des noms au **pluriel**, on ajoute **-s** : *un chat → des chats*.\n\nMais il y a des cas particuliers :\n\n| Le nom finit par… | Pluriel | Exemples |\n|---|---|---|\n| -s, -x, -z | ne change pas | un repas → des repas ; une voix → des voix ; un nez → des nez |\n| -eau, -au, -eu | + **x** | un bateau → des bateau**x** ; un jeu → des jeu**x** |\n| -al | **-aux** | un cheval → des chev**aux** ; un journal → des journ**aux** |\n| -ou | + s (sauf 7 mots) | un trou → des trous ; mais des bijou**x**, caillou**x**, chou**x**, genou**x**, hibou**x**, jou**joux**, pou**x** |\n\nQuelques exceptions : *un pneu → des pneus*, *un bal → des bals*, *un festival → des festivals*. Et un nom très spécial : *un œil → des yeux*."
      },
      {
        title: "L'accord de l'adjectif",
        body: "L'**adjectif qualificatif** donne une précision sur le nom : sa couleur, sa taille, son caractère… Il **s'accorde** en genre et en nombre avec le nom qu'il accompagne :\n\n- au féminin, on ajoute **-e** : *un petit garçon → une petite fille* ;\n- au pluriel, on ajoute **-s** : *des petits garçons, des petites filles*.\n\nCertains adjectifs changent davantage au féminin :\n\n| Masculin | Féminin | Exemple |\n|---|---|---|\n| -eux | -euse | heureux → heureuse |\n| -if | -ive | sportif → sportive |\n| -er | -ère | léger → légère |\n| -el, -en, -on | -elle, -enne, -onne | cruel → cruelle ; ancien → ancienne ; bon → bonne |\n| irréguliers | | beau → belle ; nouveau → nouvelle ; vieux → vieille ; blanc → blanche ; gentil → gentille |\n\nLes adjectifs qui finissent déjà par **-e** ne changent pas au féminin : *un élève* ***calme***, *une élève* ***calme***.\n\nAu pluriel, les adjectifs en **-eau** prennent **-x** (*beaux, nouveaux*) et beaucoup d'adjectifs en **-al** deviennent **-aux** (*des jeux normaux*). Ceux qui finissent par **-s** ou **-x** ne changent pas : *un chat gris → des chats gris*."
      },
      {
        title: "Où trouver l'adjectif ?",
        body: "L'adjectif peut être placé :\n\n- **juste avant ou juste après le nom** (épithète) : *une **belle** plage, un lagon **turquoise*** ;\n- **après le verbe être** (attribut) : *La mer **est calme**. Les mangues **sont mûres**.*\n\nDans les deux cas, il s'accorde avec le nom !\n\nQuand un adjectif qualifie **un nom masculin et un nom féminin** ensemble, il se met au **masculin pluriel** : *Le garçon et la fille sont **contents**.*\n\n**Méthode pour accorder :**\n\n1. Je trouve le nom que l'adjectif qualifie (je pose la question : *qui est …?*).\n2. Je cherche son genre (masculin ou féminin) grâce au déterminant.\n3. Je cherche son nombre (singulier ou pluriel).\n4. J'ajoute **-e**, **-s** ou **-es** si besoin."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Accorder un adjectif simple.**\n\n*des maisons (coloré)*\n\n1. Nom : *maisons* → féminin (*une maison*), pluriel (*des*).\n2. Féminin : *coloré + e = colorée*.\n3. Pluriel : *colorée + s = colorées*.\n\n**Réponse :** *des maisons **colorées***.\n\n**Exemple 2 — Un adjectif irrégulier.**\n\n*une (vieux) dame et un (beau) arbre*\n\n- *dame* est féminin : *vieux → **vieille***.\n- *arbre* est masculin et commence par une voyelle : *beau* devient **bel** devant une voyelle : *un **bel** arbre*.\n\n**Exemple 3 — Adjectif après être.**\n\n*Mes sœurs sont (sportif).*\n\n- *sœurs* : féminin pluriel. *sportif → sportive → sportives*.\n\n**Réponse :** *Mes sœurs sont **sportives**.*\n\n**Exemple 4 — Mettre un groupe au pluriel.**\n\n*un journal local → des journ**aux** loc**aux*** (le nom et l'adjectif en -al prennent -aux)."
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier l'accord après le verbe être** : ~~Les filles sont content~~ → *Les filles sont **contentes***.\n2. **Ajouter un -e à un adjectif qui en a déjà un** : ~~une fille calmee~~ → *une fille **calme***.\n3. **Écrire -s au lieu de -x** : ~~des bateaus~~ → *des bateau**x*** ; ~~des jeus~~ → *des jeu**x***.\n4. **Oublier les féminins irréguliers** : ~~une robe blanc~~ → *une robe **blanche*** ; ~~une fille gentile~~ → *une fille **gentille***.\n5. **Accorder avec le mauvais nom** : *un panier de mangues **lourd*** (c'est le panier qui est lourd).\n6. **Oublier le masculin pluriel** pour un garçon et une fille : ~~Paul et Lina sont fatiguées~~ → *Paul et Lina sont **fatigués***."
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
      },
      {
        name: "Les 7 noms en -ou qui prennent x",
        note: "bijou, caillou, chou, genou, hibou, joujou, pou."
      },
      {
        name: "Féminins particuliers",
        note: "-eux → -euse ; -if → -ive ; -er → -ère ; -en → -enne ; beau → belle."
      },
      {
        name: "Masculin + féminin",
        note: "L'adjectif se met au masculin pluriel : le père et la mère sont fiers."
      }
    ],
    quiz: [
      {
        q: "une maison ___ (grand)",
        options: ["grand", "grande", "grands", "grandes"],
        answer: 1,
        why: "Maison est féminin singulier : grande."
      },
      {
        q: "Le pluriel de « un oiseau » est :",
        options: ["des oiseaus", "des oiseaux", "des oiseau", "des oiseauxs"],
        answer: 1,
        why: "Les noms en -eau prennent -x."
      },
      {
        q: "des fleurs ___ (blanc)",
        options: ["blancs", "blanches", "blanc", "blanche"],
        answer: 1,
        why: "Fleurs est féminin pluriel ; blanc devient blanche, puis blanches."
      },
      {
        q: "Le féminin de « heureux » est :",
        options: ["heureuxe", "heureuse", "heureusse", "heureux"],
        answer: 1,
        why: "-eux devient -euse."
      },
      {
        q: "Le pluriel de « un genou » est :",
        options: ["des genous", "des genoue", "des genoux", "des genouxs"],
        answer: 2,
        why: "Genou fait partie des sept noms en -ou qui prennent un x."
      },
      {
        q: "Les mangues sont ___ (mûr).",
        options: ["mûr", "mûre", "mûrs", "mûres"],
        answer: 3,
        why: "Mangues est féminin pluriel, même après le verbe être : mûres."
      },
      {
        q: "Le féminin de « sportif » est :",
        options: ["sportive", "sportife", "sportifve", "sportifs"],
        answer: 0,
        why: "Les adjectifs en -if font -ive au féminin."
      },
      {
        q: "Paul et Anaïs sont ___ (fatigué).",
        options: ["fatigué", "fatigués", "fatiguées", "fatiguée"],
        answer: 1,
        why: "Un garçon et une fille ensemble : masculin pluriel."
      },
      {
        q: "Le pluriel de « un journal » est :",
        options: ["des journals", "des journales", "des journaux", "des journauxs"],
        answer: 2,
        why: "Les noms en -al font -aux au pluriel."
      },
      {
        q: "Quel groupe est bien accordé ?",
        options: ["une robe bleu", "des chats noir", "un fille gentille", "de belles plages"],
        answer: 3,
        why: "Plages est féminin pluriel : belles."
      }
    ],
    written: {
      prompt: "Décris ta maison ou ton quartier en cinq phrases. Utilise au moins six adjectifs bien accordés (masculin, féminin, singulier, pluriel).",
      outline: "Cinq phrases; au moins six adjectifs; accords en genre et en nombre corrects; déterminants corrects (le/la/les, un/une/des)."
    },
    practice: [
      {
        prompt: "Mets au pluriel : un beau bateau, une petite île, un cheval blanc, un caillou gris, une voix douce.",
        outline: "de beaux bateaux (ou des beaux bateaux) ; des petites îles (ou de petites îles) ; des chevaux blancs ; des cailloux gris ; des voix douces. 2 points par groupe (nom + adjectif)."
      },
      {
        prompt: "Récris ce texte en remplaçant « mon oncle » par « ma tante », puis par « mes cousines », et fais tous les accords : « Mon oncle est grand et sportif. Il est toujours gentil et heureux de nous voir. C'est un vieux pêcheur courageux. »",
        outline: "Ma tante est grande et sportive. Elle est toujours gentille et heureuse de nous voir. C'est une vieille pêcheuse courageuse. — Mes cousines sont grandes et sportives. Elles sont toujours gentilles et heureuses de nous voir. Ce sont de vieilles pêcheuses courageuses (accepter des vieilles). 1 point par adjectif juste ; 1 point pour il → elle/elles et est → sont."
      }
    ],
    cards: [
      ["beau au féminin", "belle"],
      ["un cheval au pluriel", "des chevaux"],
      ["Comment accorde-t-on un adjectif au féminin pluriel ?", "On ajoute -es : petites."],
      ["Les 7 noms en -ou avec x ?", "bijou, caillou, chou, genou, hibou, joujou, pou."],
      ["Féminin de « ancien » ?", "ancienne."],
      ["Pluriel de « un œil » ?", "des yeux."],
      ["Un garçon et une fille sont ___ (content)", "contents (masculin pluriel)."]
    ]
  },
  {
    id: "la-phrase",
    grade: 6,
    title: "Les types de phrases et la ponctuation",
    summary: "Les phrases déclaratives, interrogatives, exclamatives et impératives, les signes de ponctuation, et la forme négative.",
    sections: [
      {
        title: "Quatre types de phrases",
        body: "Une **phrase** commence par une **majuscule** et se termine par un **signe de ponctuation**. Elle a un sens.\n\n- **Déclarative** : elle donne une information. Elle finit par un point **.** *Il pleut à Curepipe.*\n- **Interrogative** : elle pose une question. Elle finit par **?** *Est-ce que tu viens ?*\n- **Exclamative** : elle exprime une émotion (joie, surprise, colère, peur). Elle finit par **!** *Quelle belle plage !*\n- **Impérative** : elle donne un ordre, un conseil ou une interdiction. Le verbe est à l'impératif, **sans sujet** exprimé. Elle finit par un point ou un point d'exclamation. *Ferme la porte. Ne cours pas !*\n\nOn peut poser une question de **trois façons** :\n\n1. avec l'intonation : *Tu viens ?*\n2. avec **est-ce que** : *Est-ce que tu viens ?*\n3. en **inversant** le sujet et le verbe, avec un tiret : *Viens-tu ?*\n\nLes **mots interrogatifs** aident à demander une précision : *qui, que, quoi, où, quand, comment, pourquoi, combien*.\n\nEn français, on met une **espace** avant ? ! et : ."
      },
      {
        title: "La forme négative",
        body: "Pour mettre une phrase à la forme négative, on entoure le verbe avec **ne ... pas** : *Je mange → Je* ***ne*** *mange* ***pas****.*\n\nDevant une voyelle ou un h muet, *ne* devient **n'** : *Il* ***n'****aime* ***pas*** *le poisson.*\n\nAutres négations :\n\n| Négation | Sens | Exemple |\n|---|---|---|\n| ne ... jamais | à aucun moment | *Il ne ment jamais.* |\n| ne ... plus | plus maintenant (avant oui) | *Je ne joue plus aux billes.* |\n| ne ... rien | aucune chose | *Elle ne voit rien.* |\n| ne ... personne | aucune personne | *Nous ne voyons personne.* |\n\nÀ la forme négative, *un, une, des, du, de la* deviennent souvent **de** ou **d'** : *J'ai un chien → Je n'ai **pas de** chien. Il boit du lait → Il ne boit **pas de** lait.*\n\nAttention : à l'oral, on oublie souvent le *ne* (*J'sais pas*), mais à l'écrit il est **obligatoire**."
      },
      {
        title: "Les signes de ponctuation",
        body: "| Signe | Nom | À quoi sert-il ? |\n|---|---|---|\n| . | le point | termine une phrase déclarative |\n| , | la virgule | sépare les mots d'une liste ou des parties de phrase |\n| ? | le point d'interrogation | termine une question |\n| ! | le point d'exclamation | montre une émotion |\n| : | les deux-points | annonce une liste, une explication ou des paroles |\n| « » | les guillemets | encadrent les paroles d'un personnage |\n| … | les points de suspension | montrent que la phrase n'est pas finie |\n| - | le tiret | montre qu'une autre personne parle dans un dialogue |\n\n*Au marché, maman achète : des tomates, des oignons, du thym et des piments.*\n\nLa **virgule** ne se met jamais entre le sujet et le verbe : ~~Mon frère, mange~~."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Reconnaître le type de phrase.**\n\n| Phrase | Type | Indice |\n|---|---|---|\n| *Le cyclone arrive demain.* | déclarative | information, point |\n| *As-tu fermé les volets ?* | interrogative | question, ? |\n| *Quel vent terrible !* | exclamative | émotion, ! |\n| *Rentre le linge.* | impérative | ordre, pas de sujet |\n\n**Exemple 2 — Transformer une phrase en question de trois façons.**\n\n*Vous aimez les letchis.*\n\n1. *Vous aimez les letchis ?*\n2. *Est-ce que vous aimez les letchis ?*\n3. *Aimez-vous les letchis ?*\n\n**Exemple 3 — Mettre à la forme négative.**\n\n*Nous avons des devoirs.*\n\n1. J'entoure le verbe *avons* avec *n'... pas* (avons commence par une voyelle).\n2. *des* devient *de*.\n\n**Réponse :** *Nous **n'**avons **pas de** devoirs.*\n\n**Exemple 4 — Choisir la bonne négation.**\n\n*Avant, Léo avait peur du noir. Maintenant, il n'a ___ peur.* → **plus** (il avait peur avant, mais plus maintenant)."
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier le « ne »** à l'écrit : ~~Je mange pas~~ → *Je **ne** mange pas*.\n2. **Écrire « ne » devant une voyelle** : ~~Elle ne aime pas~~ → *Elle **n'**aime pas*.\n3. **Mettre un sujet dans une phrase impérative** : ~~Tu ferme la porte.~~ (c'est une déclarative) → *Ferme la porte.*\n4. **Oublier le tiret dans l'inversion** : ~~Viens tu ?~~ → *Viens**-**tu ?*\n5. **Garder « des » à la forme négative** : ~~Je n'ai pas des frères~~ → *Je n'ai pas **de** frères*.\n6. **Oublier la majuscule** au début ou le signe à la fin de la phrase."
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
      },
      {
        name: "Phrase exclamative",
        note: "Exprime une émotion et se termine par un point d'exclamation : Quelle chaleur !"
      },
      {
        name: "Trois façons de poser une question",
        note: "Intonation (Tu viens ?), est-ce que (Est-ce que tu viens ?), inversion (Viens-tu ?)."
      },
      {
        name: "Pas de",
        note: "À la forme négative, un/une/des/du deviennent de : Je n'ai pas de chien."
      }
    ],
    quiz: [
      {
        q: "« Range ta chambre. » est une phrase :",
        options: ["déclarative", "interrogative", "exclamative", "impérative"],
        answer: 3,
        why: "Elle donne un ordre."
      },
      {
        q: "La forme négative de « Elle aime le riz » est :",
        options: ["Elle aime pas le riz.", "Elle n'aime pas le riz.", "Elle ne aime pas le riz.", "Elle aime ne pas le riz."],
        answer: 1,
        why: "ne devient n' devant aime, et pas se place après le verbe."
      },
      {
        q: "Quelle phrase est exclamative ?",
        options: ["Il fait beau.", "Fait-il beau ?", "Comme il fait beau !", "Regarde le ciel."],
        answer: 2,
        why: "Elle exprime une émotion et se termine par !"
      },
      {
        q: "« Je ne mange jamais de piment » veut dire :",
        options: ["I always eat chilli", "I never eat chilli", "I no longer eat chilli", "I eat nothing"],
        answer: 1,
        why: "ne ... jamais = never."
      },
      {
        q: "Quelle question utilise l'inversion ?",
        options: ["Partez-vous demain ?", "Vous partez demain ?", "Est-ce que vous partez demain ?", "Vous partez demain."],
        answer: 0,
        why: "Le verbe passe avant le sujet, avec un tiret : partez-vous."
      },
      {
        q: "La forme négative de « J'ai des billes » est :",
        options: ["Je n'ai pas des billes.", "Je n'ai pas de billes.", "Je ne ai pas de billes.", "J'ai pas de billes."],
        answer: 1,
        why: "n' devant ai, et des devient de à la forme négative."
      },
      {
        q: "Quel signe annonce une liste ?",
        options: ["le point", "la virgule", "les deux-points", "le point d'interrogation"],
        answer: 2,
        why: "Les deux-points annoncent une liste ou une explication."
      },
      {
        q: "« Nous ne voyons personne. » Que voyons-nous ?",
        options: ["une seule personne", "tout le monde", "beaucoup de gens", "aucune personne"],
        answer: 3,
        why: "ne … personne veut dire : aucune personne."
      },
      {
        q: "Quelle phrase est bien ponctuée ?",
        options: ["Où habites-tu ?", "Où habites-tu.", "où habites-tu ?", "Où habites tu ?"],
        answer: 0,
        why: "Majuscule, tiret de l'inversion et point d'interrogation."
      },
      {
        q: "Avant, Zoé jouait aux billes. Maintenant, elle ne joue ___ aux billes.",
        options: ["jamais", "plus", "rien", "personne"],
        answer: 1,
        why: "ne … plus : elle le faisait avant, mais plus maintenant."
      }
    ],
    written: {
      prompt: "Écris quatre phrases sur le thème de la plage : une déclarative, une interrogative, une exclamative et une impérative. Puis mets la phrase déclarative à la forme négative.",
      outline: "Quatre types corrects avec la bonne ponctuation; forme négative correcte (ne/n' ... pas autour du verbe)."
    },
    practice: [
      {
        prompt: "Mets ces phrases à la forme négative : a) Je regarde la télévision. b) Il habite à Curepipe. c) Nous avons un chat. d) Elles écoutent la radio.",
        outline: "a) Je ne regarde pas la télévision. b) Il n'habite pas à Curepipe. c) Nous n'avons pas de chat. d) Elles n'écoutent pas la radio. 2 points par phrase (ne/n' + pas bien placés ; « de » en c)."
      },
      {
        prompt: "Écris un dialogue de six répliques entre toi et un touriste qui te demande son chemin à Port-Louis. Utilise au moins trois questions (une avec est-ce que, une avec inversion, une avec un mot interrogatif), une phrase impérative et une phrase négative.",
        outline: "Six répliques avec tirets ou guillemets ; trois questions de forme différente correctement ponctuées ; une impérative sans sujet (Tournez à gauche) ; une négative correcte ; majuscules. 2 points par élément demandé, 2 points pour la cohérence du dialogue."
      }
    ],
    cards: [
      ["Les quatre types de phrases", "déclarative, interrogative, exclamative, impérative"],
      ["ne ... plus", "plus maintenant : on le faisait avant, on ne le fait plus."],
      ["Négation devant une voyelle", "n' : Il n'est pas là."],
      ["ne ... rien", "aucune chose : Je ne vois rien."],
      ["Trois façons de poser une question ?", "Tu viens ? / Est-ce que tu viens ? / Viens-tu ?"],
      ["Que devient « des » à la forme négative ?", "de : Je n'ai pas de frères."],
      ["À quoi servent les guillemets « » ?", "À encadrer les paroles d'un personnage."]
    ]
  },
  {
    id: "futur-simple",
    grade: 6,
    title: "Le futur simple",
    summary: "Parler de ce qui va se passer plus tard avec le futur simple, reconnaître ses terminaisons et retenir les verbes irréguliers.",
    sections: [
      {
        title: "Former le futur simple",
        body: "Le **futur simple** sert à parler d'une action qui se passera **plus tard** : *Demain, il pleuvra. L'an prochain, j'irai au collège.*\n\nPour la plupart des verbes, on garde l'**infinitif** et on ajoute les terminaisons : **-ai, -as, -a, -ons, -ez, -ont**.\n\n| | chanter | finir |\n|---|---|---|\n| je | chanter**ai** | finir**ai** |\n| tu | chanter**as** | finir**as** |\n| il/elle | chanter**a** | finir**a** |\n| nous | chanter**ons** | finir**ons** |\n| vous | chanter**ez** | finir**ez** |\n| ils/elles | chanter**ont** | finir**ont** |\n\nLes verbes en **-re** perdent le *e* : prendre → je **prendr**ai ; écrire → tu **écrir**as ; dire → nous **dir**ons.\n\n**Astuce :** avant la terminaison, on entend toujours le son **r** : *je chante**r**ai, tu finira**s**, ils prend**r**ont*.\n\nLes verbes en **-er** gardent tout l'infinitif, même le **e** qu'on n'entend pas bien : *je jou**e**rai, il cri**e**ra, nous remerci**e**rons*."
      },
      {
        title: "Les verbes irréguliers",
        body: "Certains verbes changent de radical, mais les terminaisons restent les mêmes :\n\n| Infinitif | Radical | Exemple |\n|---|---|---|\n| être | ser- | je **ser**ai |\n| avoir | aur- | j'**aur**ai |\n| aller | ir- | j'**ir**ai |\n| faire | fer- | je **fer**ai |\n| venir | viendr- | je **viendr**ai |\n| voir | verr- | je **verr**ai |\n| pouvoir | pourr- | je **pourr**ai |\n| vouloir | voudr- | je **voudr**ai |\n| devoir | devr- | je **devr**ai |\n| savoir | saur- | je **saur**ai |\n\n*Demain, nous **irons** à Grand Baie et nous **ferons** du snorkeling.*\n\nOn trouve souvent le futur avec : *demain, la semaine prochaine, plus tard, dans deux ans, bientôt, l'année prochaine*."
      },
      {
        title: "Futur simple ou futur proche ?",
        body: "Il existe deux façons de parler de l'avenir :\n\n| | Futur proche | Futur simple |\n|---|---|---|\n| Formation | aller au présent + infinitif | infinitif + -ai, -as… |\n| Exemple | *Je **vais partir**.* | *Je **partirai**.* |\n| Quand ? | une action **très proche** ou sûre | une action plus **lointaine**, une promesse, une prévision |\n\n*Regarde ces nuages : il **va pleuvoir** !* (tout de suite)\n\n*Quand je serai grand, je **serai** pilote.* (plus tard)\n\n**Attention à la terminaison avec je** : au futur, c'est **-ai** : *je chanterai*. Ne la confonds pas avec **-ais** (*je chanterais*), qui est une autre forme du verbe que tu apprendras plus tard.\n\nÀ la forme négative, *ne … pas* entoure le verbe conjugué : *Je **ne** partirai **pas**. Nous **n'**irons **pas** à la plage s'il pleut.*\n\nLe futur s'emploie souvent après **quand** pour une action à venir : *Quand tu **arriveras**, nous **mangerons**.* (En anglais, on utiliserait le présent ; en français, on met le futur dans les deux parties.)"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Un verbe régulier.**\n\n*Les élèves (visiter) le musée.*\n\n1. Sujet : *les élèves* = **ils**.\n2. Je garde l'infinitif : *visiter*.\n3. J'ajoute **-ont** : *visiteront*.\n\n**Réponse :** *Les élèves **visiteront** le musée.*\n\n**Exemple 2 — Un verbe en -re.**\n\n*Tu (prendre) le bus.*\n\n- *prendre* perd son **e** : *prendr-* + **-as**.\n\n**Réponse :** *Tu **prendras** le bus.*\n\n**Exemple 3 — Un verbe irrégulier.**\n\n*Nous (voir) les dauphins à Tamarin.*\n\n- *voir* → radical **verr-** ; nous → **-ons**.\n\n**Réponse :** *Nous **verrons** les dauphins à Tamarin.*\n\n**Exemple 4 — Modèle de paragraphe.**\n\n*Dans vingt ans, je **serai** vétérinaire à Rose-Hill. J'**aurai** une petite clinique et je **soignerai** les chiens et les chats du quartier. Le week-end, j'**irai** à la plage avec ma famille et nous **ferons** des pique-niques sous les filaos.*\n\nOn repère : *être, avoir, aller, faire* (irréguliers) et *soigner* (régulier)."
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier le e des verbes en -er** : ~~je jourai~~ → *je jou**e**rai*.\n2. **Garder le e des verbes en -re** : ~~je prendrerai~~ → *je **prendr**ai*.\n3. **Inventer un radical** : ~~j'allerai~~ → *j'**ir**ai* ; ~~je faisrai~~ → *je **fer**ai* ; ~~je êterai~~ → *je **ser**ai*.\n4. **Écrire -ais avec je** au lieu de -ai : ~~demain je viendrais~~ → *demain je **viendrai***.\n5. **Oublier le -t ou le -s ?** Non ! Au futur, *il / elle* finit par **-a** sans t : ~~il chanterat~~ → *il chant**era***.\n6. **Mélanger les temps** dans un texte : si tu racontes l'avenir, garde le futur dans tout le paragraphe."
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
      },
      {
        name: "Verbes en -re au futur",
        note: "Ils perdent le e final : prendre → je prendrai."
      },
      {
        name: "Autres irréguliers",
        note: "venir → viendr- ; voir → verr- ; pouvoir → pourr- ; vouloir → voudr- ; savoir → saur-."
      },
      {
        name: "Futur proche",
        note: "Aller au présent + infinitif, pour une action toute proche : il va pleuvoir."
      }
    ],
    quiz: [
      {
        q: "Demain, tu ___ (jouer) au football.",
        options: ["joueras", "joues", "jouerais", "jouais"],
        answer: 0,
        why: "Infinitif jouer + -as."
      },
      {
        q: "Nous ___ (aller) à Rodrigues.",
        options: ["allerons", "irons", "allons", "irez"],
        answer: 1,
        why: "Aller a le radical ir- au futur : nous irons."
      },
      {
        q: "Ils ___ (être) contents.",
        options: ["sont", "étaient", "seront", "êteront"],
        answer: 2,
        why: "Être au futur : ils seront."
      },
      {
        q: "Quel mot annonce le futur ?",
        options: ["hier", "autrefois", "avant-hier", "demain"],
        answer: 3,
        why: "Demain parle d'un moment à venir."
      },
      {
        q: "Je ___ (prendre) le train.",
        options: ["prenderai", "prends", "prendrai", "prendrerai"],
        answer: 2,
        why: "Les verbes en -re perdent le e : prendr- + ai."
      },
      {
        q: "Vous ___ (venir) avec nous.",
        options: ["venirez", "viendrons", "venez", "viendrez"],
        answer: 3,
        why: "Venir a le radical viendr- ; avec vous : -ez."
      },
      {
        q: "Quelle phrase est au futur simple ?",
        options: ["Nous partirons à midi.", "Nous allons partir à midi.", "Nous partons à midi.", "Nous sommes partis à midi."],
        answer: 0,
        why: "Partirons = infinitif partir + -ons."
      },
      {
        q: "Elle ___ (pouvoir) nager seule.",
        options: ["pouvra", "pourra", "pourrat", "pouvoira"],
        answer: 1,
        why: "Pouvoir a le radical pourr- au futur."
      },
      {
        q: "Quelle est la bonne terminaison : « Demain, je chanter___ » ?",
        options: ["-as", "-ais", "-ai", "-a"],
        answer: 2,
        why: "Au futur simple, je prend la terminaison -ai."
      },
      {
        q: "Les enfants ___ (faire) un château de sable.",
        options: ["faireront", "ferons", "feraont", "feront"],
        answer: 3,
        why: "Faire → radical fer- ; avec ils : -ont."
      }
    ],
    written: {
      prompt: "Imagine ta vie dans vingt ans. Écris un paragraphe de six à huit phrases au futur simple. Utilise au moins trois verbes irréguliers (être, avoir, aller, faire, pouvoir…).",
      outline: "Paragraphe cohérent au futur simple ; terminaisons correctes ; au moins trois verbes irréguliers bien formés ; ponctuation correcte."
    },
    practice: [
      {
        prompt: "Conjugue au futur simple avec toutes les personnes : « finir » et « avoir ».",
        outline: "finirai, finiras, finira, finirons, finirez, finiront ; aurai, auras, aura, aurons, aurez, auront. 1 point par forme juste (12)."
      },
      {
        prompt: "Écris le bulletin météo de demain pour Maurice en six phrases au futur simple (le temps sur le plateau central, sur les côtes, la mer, le vent, les températures). Utilise au moins quatre verbes différents dont deux irréguliers.",
        outline: "Six phrases au futur simple, cohérentes avec un bulletin météo (ex. il pleuvra, le vent soufflera, la mer sera agitée, il fera 28 degrés) ; au moins quatre verbes différents ; au moins deux irréguliers bien formés (sera, fera, pleuvra, aura) ; terminaisons justes ; ponctuation. 2 points par phrase."
      }
    ],
    cards: [
      ["Je ___ (avoir) au futur", "J'aurai."],
      ["Vous ___ (faire) au futur", "Vous ferez."],
      ["Terminaison de « nous » au futur ?", "-ons."],
      ["Nous ___ (voir) au futur", "Nous verrons."],
      ["Je ___ (aller) au futur", "J'irai."],
      ["Que perd un verbe en -re au futur ?", "Son e final : prendre → je prendrai."],
      ["Futur proche ou futur simple : « Il va pleuvoir »", "Futur proche (aller + infinitif)."]
    ]
  },
  {
    id: "comprehension-g6",
    grade: 6,
    title: "Lire et comprendre un texte",
    summary: "Une méthode simple pour lire un texte, trouver les informations, comprendre ce qui n'est pas dit et répondre avec des phrases complètes.",
    sections: [
      {
        title: "Avant et pendant la lecture",
        body: "1. Lis le **titre** et regarde l'image : de quoi parle le texte ?\n2. Lis les **questions** pour savoir quoi chercher.\n3. Lis le texte **une première fois** pour comprendre l'histoire.\n4. Relis en **soulignant** les passages utiles.\n\nPose-toi les questions : **Qui ? Quoi ? Où ? Quand ? Pourquoi ?**\n\nSi un mot est difficile, regarde les mots autour : le **contexte** aide à deviner le sens. Tu peux aussi chercher un mot de la même **famille** que tu connais : *ensoleillé* vient de *soleil*.\n\nRepère aussi **le type de texte** :\n\n- un **récit** (conte, histoire) raconte des événements avec des personnages ;\n- un **texte documentaire** (article, fiche) donne des informations vraies ;\n- une **lettre** ou un **message** s'adresse à quelqu'un ;\n- un **poème** joue avec les sons et les images ;\n- une **recette** ou une **notice** explique comment faire."
      },
      {
        title: "Bien répondre",
        body: "- Réponds par une **phrase complète** qui reprend la question.\n  *Où habite Mila ? → Mila habite à Mahébourg.*\n- Pour les questions *Pourquoi ?*, commence par **parce que** ou **car**.\n- Quand on te demande de **relever**, recopie les mots exacts du texte entre guillemets.\n- Pour une question d'**opinion**, donne ton avis et une raison : *Je pense que… parce que…*\n- Réponds avec **tes propres mots** quand la question dit *Explique* ou *Dis avec tes mots*.\n- Pour une question **Vrai ou faux ?**, donne ta réponse et **justifie** avec une phrase du texte.\n\nRelis toujours ta réponse : a-t-elle une majuscule et un point ?"
      },
      {
        title: "Les trois sortes de questions",
        body: "| Sorte de question | Où est la réponse ? | Exemple |\n|---|---|---|\n| **Repérage** | écrite dans le texte | *Comment s'appelle le chien ?* |\n| **Déduction** (inférence) | pas écrite : il faut réfléchir avec des indices | *Quelle saison est-ce ?* (indices : il fait chaud, les letchis sont mûrs → l'été) |\n| **Avis** | dans ta tête, avec une raison | *Aimerais-tu être à la place de Léo ?* |\n\nPour une question de **déduction**, cherche les **indices** : les mots qui montrent un sentiment (*ses mains tremblaient* → il a peur), un lieu (*le sable, les vagues* → la plage), un moment (*le soleil se couchait* → le soir).\n\nPour trouver l'**idée principale** d'un texte, demande-toi : *De quoi parle surtout ce texte ?* Réponds en une phrase."
      },
      {
        title: "Worked examples",
        body: "**Texte :**\n\n*Ce samedi-là, Kevin se leva avant le soleil. Il enfila ses vieilles baskets, attrapa la canne à pêche de son grand-père et courut jusqu'au ponton de Mahébourg. L'eau du lagon était encore grise. Pendant une heure, rien ne mordit. Kevin soupira et regarda sa montre. Soudain, la ligne se tendit si fort qu'il faillit tomber à l'eau ! Quand il remonta enfin un beau poisson argenté, il éclata de rire.*\n\n**Question 1 (repérage) :** *Où va Kevin ?*\n→ *Kevin va au ponton de Mahébourg.* (phrase complète qui reprend la question)\n\n**Question 2 (déduction) :** *À quel moment de la journée se passe l'histoire ? Justifie.*\n→ *L'histoire se passe très tôt le matin, car Kevin « se leva avant le soleil » et « l'eau du lagon était encore grise ».*\n\n**Question 3 (relever) :** *Relève une phrase qui montre que Kevin s'impatiente.*\n→ *« Kevin soupira et regarda sa montre. »*\n\n**Question 4 (vocabulaire) :** *Que veut dire « faillit tomber » ?*\n→ Le contexte (la ligne se tend fort) aide : *Il a presque failli tomber : il est presque tombé, mais il n'est pas tombé.*\n\n**Question 5 (avis) :** *Comment se sent Kevin à la fin ? Pourquoi ?*\n→ *Kevin est heureux et fier parce qu'il a enfin attrapé un beau poisson : il « éclata de rire ».*"
      },
      {
        title: "Common mistakes",
        body: "1. **Répondre par un seul mot** : ~~Mahébourg.~~ → *Kevin va à Mahébourg.*\n2. **Répondre sans avoir relu le texte**, de mémoire : vérifie toujours dans le texte.\n3. **Recopier tout un paragraphe** quand on te demande de relever un mot ou une phrase : choisis seulement ce qui répond.\n4. **Oublier les guillemets** quand tu cites le texte.\n5. **Donner ton avis sans raison** : ajoute toujours *parce que…*\n6. **Mal lire la question** : *Pourquoi ?* demande une cause, *Comment ?* demande une manière, *Quand ?* un moment. Souligne le mot interrogatif avant de répondre."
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
      },
      {
        name: "Déduction (inférence)",
        note: "Trouver une réponse qui n'est pas écrite, grâce aux indices du texte."
      },
      {
        name: "Justifier",
        note: "Prouver sa réponse avec un passage du texte."
      },
      {
        name: "Idée principale",
        note: "Ce dont parle surtout le texte, dit en une phrase."
      }
    ],
    quiz: [
      {
        q: "Que fais-tu en premier ?",
        options: ["Je lis le titre et les questions", "J'écris les réponses", "Je compte les lignes", "Je dessine"],
        answer: 0,
        why: "Cela t'aide à savoir quoi chercher."
      },
      {
        q: "Une question « Pourquoi ? » se répond avec…",
        options: ["Oui.", "parce que…", "Hier.", "À Port-Louis."],
        answer: 1,
        why: "On explique une raison avec parce que ou car."
      },
      {
        q: "« Relève une phrase qui montre que Léo a peur. » Tu dois…",
        options: ["inventer une phrase", "dessiner Léo", "recopier une phrase du texte", "résumer le texte"],
        answer: 2,
        why: "Relever veut dire recopier exactement."
      },
      {
        q: "Quelle réponse est une phrase complète ?",
        options: ["À la plage.", "plage", "Oui", "Les enfants jouent à la plage."],
        answer: 3,
        why: "Elle a un sujet, un verbe et reprend la question."
      },
      {
        q: "« Ses mains tremblaient et son cœur battait fort. » Le personnage a sans doute…",
        options: ["peur", "faim", "sommeil", "froid aux pieds"],
        answer: 0,
        why: "Les mains qui tremblent et le cœur qui bat fort sont des indices de peur."
      },
      {
        q: "Un texte qui donne des informations vraies sur les tortues est…",
        options: ["un conte", "un texte documentaire", "un poème", "une lettre"],
        answer: 1,
        why: "Le texte documentaire informe sur des faits réels."
      },
      {
        q: "« Justifie ta réponse » veut dire…",
        options: ["écrire plus vite", "donner ton avis sans raison", "prouver avec un passage du texte", "dessiner la réponse"],
        answer: 2,
        why: "On justifie en citant ou en expliquant un passage du texte."
      },
      {
        q: "« Le sable brûlait et les vagues léchaient nos pieds. » Où sommes-nous ?",
        options: ["à la montagne", "à l'école", "dans une forêt", "à la plage"],
        answer: 3,
        why: "Le sable et les vagues sont des indices de la plage."
      },
      {
        q: "Une question « Quand ? » demande…",
        options: ["un moment", "une personne", "un lieu", "une raison"],
        answer: 0,
        why: "Quand porte sur le temps : un jour, une heure, une saison."
      },
      {
        q: "Pour deviner le sens d'un mot difficile, le mieux est de…",
        options: ["sauter toute la phrase", "regarder les mots autour (le contexte)", "inventer un sens", "arrêter de lire"],
        answer: 1,
        why: "Le contexte et la famille du mot aident à comprendre."
      }
    ],
    written: {
      prompt: "Lis un court texte (un conte ou un article d'un journal pour enfants) avec ton parent. Écris cinq questions (Qui ? Quoi ? Où ? Quand ? Pourquoi ?) puis réponds-y avec des phrases complètes.",
      outline: "Cinq questions variées sur le texte ; cinq réponses en phrases complètes, justes par rapport au texte ; « parce que » pour la question Pourquoi."
    },
    practice: [
      {
        prompt: "Lis : « Ce matin, Anya a oublié son parapluie. À midi, un gros nuage noir est arrivé au-dessus de Curepipe. Elle est rentrée à la maison toute mouillée. » Réponds par des phrases complètes : a) Qu'a oublié Anya ? b) Où se passe l'histoire ? c) Pourquoi Anya est-elle mouillée ?",
        outline: "a) Anya a oublié son parapluie. b) L'histoire se passe à Curepipe. c) Anya est mouillée parce qu'il a plu (un gros nuage noir est arrivé) et qu'elle n'avait pas de parapluie. 2 points par réponse : 1 pour le sens, 1 pour la phrase complète ; la réponse c doit contenir parce que / car."
      },
      {
        prompt: "Lis : « Grand-mère posa la lettre sur la table. Elle retira ses lunettes, s'essuya les yeux, puis sourit en regardant la photo de Rodrigues. » a) Que ressent Grand-mère ? Justifie avec deux indices. b) À ton avis, qui a pu écrire cette lettre ? Explique. c) Relève les trois verbes d'action de la deuxième phrase.",
        outline: "a) Émotion, joie mêlée de tristesse ou nostalgie ; indices : « s'essuya les yeux » (larmes) et « sourit » (2 indices = 2 points, sentiment = 1 point). b) Avis argumenté et logique : un enfant ou un proche qui vit à Rodrigues, car elle regarde une photo de Rodrigues (2 points). c) retira, s'essuya, sourit (accepter « regardant » en plus) (3 points)."
      }
    ],
    cards: [
      ["Que veut dire « relever » ?", "Recopier les mots exacts du texte."],
      ["Comment répondre à « Pourquoi ? »", "Parce que… / car…"],
      ["À quoi sert le contexte ?", "À deviner le sens d'un mot difficile."],
      ["Qu'est-ce qu'une question de déduction ?", "La réponse n'est pas écrite : on la trouve grâce aux indices."],
      ["Que veut dire « justifier » ?", "Prouver sa réponse avec le texte."],
      ["Comment répondre à une question d'avis ?", "Je pense que… parce que…"]
    ]
  },
  {
    id: "vocabulaire-g6",
    grade: 6,
    title: "Le vocabulaire : synonymes, contraires, familles de mots",
    summary: "Enrichir son vocabulaire avec les synonymes, les contraires, les préfixes et suffixes, les familles de mots et le dictionnaire.",
    sections: [
      {
        title: "Synonymes et contraires",
        body: "Les **synonymes** ont un sens proche : *content, heureux, joyeux*. Ils permettent d'éviter les **répétitions** dans un texte et de trouver le mot le plus **précis**.\n\n*Il dit… il dit… il dit…* → *Il **murmure**… il **crie**… il **répond**…*\n\nAttention : un synonyme doit être de la même **nature** (un nom pour un nom, un verbe pour un verbe) : *maison* → *demeure, habitation, case* ; *manger* → *dévorer, avaler, grignoter*.\n\nLes **contraires** (antonymes) ont un sens opposé : *chaud / froid*, *monter / descendre*, *rapide / lent*.\n\nOn forme souvent un contraire avec un **préfixe** :\n\n- **in-, im-, il-, ir-** : *possible → **im**possible, lisible → **il**lisible, réel → **ir**réel*\n- **dé-, dés-** : *faire → **dé**faire, obéir → **dés**obéir*\n- **mal-** : *heureux → **mal**heureux*\n\n**Règle :** *in-* devient **im-** devant **m, b, p** (*immobile, imbuvable, impatient*), **il-** devant **l**, **ir-** devant **r**."
      },
      {
        title: "Les familles de mots",
        body: "Une **famille de mots** regroupe des mots formés à partir du même **radical**.\n\n*terre* → *terrain, terrestre, enterrer, atterrir, souterrain*\n\nOn ajoute :\n\n- un **préfixe** au début : *re*faire, *pré*venir\n- un **suffixe** à la fin : chant*eur*, gentil*lesse*, rapide*ment*\n\nConnaître la famille aide à **écrire** un mot : *grand* → *grandeur* (on entend le *d*).\n\n| Préfixe | Sens | Exemples |\n|---|---|---|\n| re-, ré- | de nouveau | relire, réécrire |\n| pré- | avant | prévoir, préhistoire |\n| sous- | en dessous | sous-marin, souterrain |\n| inter- | entre | international |\n\n| Suffixe | Ce qu'il forme | Exemples |\n|---|---|---|\n| -eur, -euse | une personne qui fait | pêcheur, chanteuse |\n| -age | une action | lavage, nettoyage |\n| -ette | un petit objet | maisonnette, fourchette |\n| -ment | un adverbe (manière) | lentement, doucement |\n| -able | ce qu'on peut faire | lavable, mangeable |"
      },
      {
        title: "Utiliser le dictionnaire",
        body: "Les mots du dictionnaire sont rangés dans l'**ordre alphabétique**. Si deux mots commencent par la même lettre, on regarde la **deuxième** lettre, puis la troisième : *barque, bateau, bâton, bouée*.\n\nPour chaque mot, le dictionnaire donne :\n\n- son **orthographe** ;\n- sa **nature** : *n.m.* (nom masculin), *n.f.* (nom féminin), *v.* (verbe), *adj.* (adjectif) ;\n- ses **définitions** (un mot peut avoir plusieurs sens, numérotés 1, 2, 3…) ;\n- des **exemples** et parfois des **synonymes** ou des **contraires**.\n\nLes verbes sont écrits à l'**infinitif** : pour comprendre *ils plongeaient*, cherche **plonger**. Les adjectifs sont écrits au **masculin singulier** : pour *jolies*, cherche **joli**.\n\nUn mot peut avoir **plusieurs sens** : *la souris* (l'animal) / *la souris* (de l'ordinateur). C'est la phrase qui dit quel sens choisir."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Remplacer un mot trop simple.**\n\n*Le cyclone a fait de **grands** dégâts. Un **grand** arbre est tombé sur la route.*\n\nOn évite la répétition : *Le cyclone a fait d'**importants** dégâts. Un arbre **immense** est tombé sur la route.*\n\n**Exemple 2 — Former des contraires avec le bon préfixe.**\n\n| Mot | Première lettre | Préfixe | Contraire |\n|---|---|---|---|\n| poli | p | im- | impoli |\n| légal | l | il- | illégal |\n| régulier | r | ir- | irrégulier |\n| connu | c | in- | inconnu |\n| ranger | verbe | dé- | déranger |\n\n**Exemple 3 — Trouver la famille de « pêche ».**\n\nRadical : *pêch-* → *pêcher, pêcheur, pêcheuse, repêcher*.\n\nAttention : *pêche* (le fruit) a la même forme, mais ce n'est pas la même famille ! On vérifie toujours le **sens**.\n\n**Exemple 4 — Ranger dans l'ordre alphabétique.**\n\n*lagon, lac, lampe, laboratoire* → on regarde la 3e lettre : *la**b**oratoire, la**c**, la**g**on, la**m**pe*."
      },
      {
        title: "Common mistakes",
        body: "1. **Choisir le mauvais préfixe** : ~~inpossible~~ → *impossible* (devant p, on écrit im-).\n2. **Oublier de doubler la consonne** : ~~ilisible~~ → *illisible* ; ~~irégulier~~ → *irrégulier*.\n3. **Prendre un mot qui ressemble pour un mot de la famille** : *mer* et *mère*, *pêche* (fruit) et *pêcher*. Il faut le même **sens**.\n4. **Choisir un synonyme de nature différente** : *rapide* (adjectif) n'a pas le même rôle que *vite* (adverbe) : *une voiture rapide*, mais *elle roule vite*.\n5. **Chercher un verbe conjugué dans le dictionnaire** : cherche l'infinitif.\n6. **Ne lire que la première définition** : lis-les toutes et choisis celle qui va avec la phrase."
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
      },
      {
        name: "Préfixe in-",
        note: "Devient im- devant m, b, p ; il- devant l ; ir- devant r."
      },
      {
        name: "Suffixe",
        note: "Se place à la fin du radical : -eur (personne), -ment (adverbe), -ette (petit)."
      },
      {
        name: "Dictionnaire",
        note: "Ordre alphabétique ; verbes à l'infinitif ; adjectifs au masculin singulier."
      }
    ],
    quiz: [
      {
        q: "Un synonyme de « rapide » ?",
        options: ["vite", "lent", "petit", "calme"],
        answer: 0,
        why: "Vite et rapide ont un sens proche."
      },
      {
        q: "Le contraire de « patient » ?",
        options: ["dépatient", "impatient", "malpatient", "inpatient"],
        answer: 1,
        why: "Devant p, in- devient im- : impatient."
      },
      {
        q: "Quel mot n'est PAS de la famille de « mer » ?",
        options: ["marin", "maritime", "mère", "amerrir"],
        answer: 2,
        why: "Mère (la maman) n'a pas le même sens ni la même origine."
      },
      {
        q: "Quel suffixe forme un adverbe ?",
        options: ["-eur", "-ette", "-age", "-ment"],
        answer: 3,
        why: "Doucement, rapidement : -ment forme des adverbes."
      },
      {
        q: "Le contraire de « régulier » ?",
        options: ["inrégulier", "dérégulier", "irrégulier", "irégulier"],
        answer: 2,
        why: "Devant r, in- devient ir- et on double le r."
      },
      {
        q: "Que veut dire le préfixe « re- » dans « relire » ?",
        options: ["avant", "en dessous", "contre", "de nouveau"],
        answer: 3,
        why: "Relire, c'est lire de nouveau."
      },
      {
        q: "Quel mot vient en premier dans le dictionnaire ?",
        options: ["bateau", "bouée", "bus", "bien"],
        answer: 0,
        why: "On compare la deuxième lettre : a vient avant i, o et u."
      },
      {
        q: "Pour comprendre « ils plongeaient », que cherches-tu dans le dictionnaire ?",
        options: ["plongeaient", "plonger", "plongé", "plonge"],
        answer: 1,
        why: "Les verbes sont écrits à l'infinitif dans le dictionnaire."
      },
      {
        q: "Un synonyme précis de « dire » dans « Il ___ un secret à l'oreille de son ami » ?",
        options: ["crie", "hurle", "chuchote", "annonce"],
        answer: 2,
        why: "Un secret à l'oreille se dit doucement : chuchoter."
      },
      {
        q: "Quel mot désigne une personne qui pêche ?",
        options: ["la pêche", "pêcher", "repêcher", "le pêcheur"],
        answer: 3,
        why: "Le suffixe -eur forme un nom de personne qui fait l'action."
      }
    ],
    written: {
      prompt: "Choisis deux mots (par exemple « fleur » et « jour »). Pour chacun, écris quatre mots de sa famille et utilise-en deux dans une phrase.",
      outline: "Deux familles correctes de quatre mots chacune ; quatre phrases correctes utilisant ces mots ; orthographe soignée."
    },
    practice: [
      {
        prompt: "Écris le contraire de ces mots : propre, utile, légal, monter, heureux, mobile.",
        outline: "sale (ou malpropre), inutile, illégal, descendre, malheureux (ou triste), immobile. 1 point par contraire juste (6)."
      },
      {
        prompt: "Ce texte répète trop les mots « dire » et « beau ». Récris-le en remplaçant chaque répétition par un synonyme précis : « Le guide dit : “Regardez ce beau paysage !” Les touristes disent qu'il est beau. Une petite fille dit tout bas à sa mère que la cascade est très belle. »",
        outline: "Ex. : Le guide s'exclame : « Regardez ce magnifique paysage ! » Les touristes trouvent / affirment qu'il est splendide. Une petite fille chuchote / murmure à sa mère que la cascade est superbe. Accepter tout synonyme juste et adapté au contexte (chuchote pour « tout bas ») ; accords corrects (belle → superbe/magnifique). 1 point par remplacement juste (6), 1 point pour la ponctuation."
      }
    ],
    cards: [
      ["Contraire de « lisible » ?", "Illisible."],
      ["Deux mots de la famille de « dent »", "Dentiste, dentifrice, dentaire."],
      ["Synonyme de « heureux »", "Content, joyeux."],
      ["in- devant m, b, p devient…", "im- : impossible, imbuvable."],
      ["Que veut dire « sous- » ?", "En dessous : sous-marin."],
      ["Que veut dire n.m. ?", "Nom masculin."],
      ["Que forme le suffixe -ette ?", "Un petit objet : maisonnette."]
    ]
  },
  {
    id: "lecture-ecriture",
    grade: 6,
    title: "Écrire une lettre ou un message",
    summary: "Écrire une courte lettre amicale, un courriel ou un message en français : présentation, formules d'appel et de fin, paragraphes et bon ton.",
    sections: [
      {
        title: "La lettre amicale",
        body: "Une lettre à un ami ou à un membre de la famille contient :\n\n1. **Le lieu et la date** en haut à droite : *Rose-Hill, le 12 mars 2026*\n2. **La formule d'appel** : *Cher Paul,* / *Chère Anaïs,* / *Chers grands-parents,*\n3. **Le corps** : des paragraphes courts.\n   - 1er paragraphe : on demande des nouvelles ou on dit pourquoi on écrit.\n   - 2e paragraphe : on raconte (ses vacances, une fête, l'école…).\n   - 3e paragraphe : on pose des questions et on parle de l'avenir.\n4. **La formule finale** : *À bientôt,* / *Grosses bises,* / *Amitiés,* / *Je t'embrasse,*\n5. **La signature** : ton prénom.\n\nDans une lettre amicale, on **tutoie** son ami (*tu*). On utilise le **passé composé** pour raconter ce qui s'est passé, le **présent** pour donner des nouvelles et le **futur** pour les projets."
      },
      {
        title: "Des phrases utiles",
        body: "**Pour commencer :**\n\n- *J'espère que tu vas bien.*\n- *Merci pour ta lettre, elle m'a fait très plaisir.*\n- *Je t'écris pour te raconter ...*\n\n**Pour raconter :**\n\n- *Le week-end dernier, je suis allé(e) à ...*\n- *Nous avons visité ..., c'était magnifique !*\n- *Le meilleur moment, c'était quand ...*\n\n**Pour poser des questions et finir :**\n\n- *Et toi, qu'est-ce que tu fais ?*\n- *Comment va ta famille ?*\n- *J'ai hâte de te voir.*\n- *Écris-moi vite !*\n\nAttention : *cher* (masculin) et *chère* (féminin) ; *chers* / *chères* au pluriel.\n\n**Pour remercier ou inviter :**\n\n- *Merci beaucoup pour le beau cadeau que tu m'as envoyé.*\n- *Est-ce que tu voudrais venir chez moi samedi ?*\n- *Je serais très content(e) si tu pouvais venir.*"
      },
      {
        title: "Le courriel, le message et la lettre polie",
        body: "**Le courriel (e-mail)** ressemble à une lettre, mais :\n\n- la date s'affiche toute seule ;\n- on remplit l'**objet** : quelques mots qui disent de quoi parle le message (*Objet : Invitation samedi*) ;\n- on commence par *Bonjour Léa,* ou *Salut Léa,* et on finit par *À bientôt,* et son prénom.\n\n**Le petit message** (mot, carte, SMS) est très court : il donne l'essentiel. *Maman, je suis chez Kevin pour faire mes devoirs. Je rentre à 17 h. Bisous, Noah.*\n\n**La lettre polie** (à un adulte qu'on ne connaît pas bien, à un directeur) :\n\n- on **vouvoie** : *vous* ;\n- formule d'appel : *Madame,* / *Monsieur,* ;\n- formule finale : *Je vous prie d'agréer, Madame, mes salutations distinguées.* ou plus simplement *Avec mes remerciements,* ;\n- pas de *bises* ni de langage familier.\n\n| | Lettre amicale | Lettre polie |\n|---|---|---|\n| Pronom | tu | vous |\n| Appel | Cher Paul, | Monsieur, |\n| Fin | Grosses bises, | Salutations distinguées |"
      },
      {
        title: "Worked examples",
        body: "**Modèle de lettre amicale (annotée)**\n\n> *Mahébourg, le 3 août 2026* ← **lieu et date**\n>\n> *Chère Anaïs,* ← **formule d'appel, virgule**\n>\n> *J'espère que tu vas bien et que ta nouvelle école te plaît.* ← **nouvelles**\n>\n> *Pendant les vacances, je suis allée à Rodrigues avec mes parents. Nous avons pris l'avion et nous avons dormi chez mon oncle. J'ai goûté le gâteau patate et j'ai vu des tortues géantes au parc de François Leguat. C'était génial !* ← **récit au passé composé**\n>\n> *Et toi, qu'as-tu fait pendant les vacances ? Viendras-tu à Maurice en décembre ? J'ai hâte de te voir.* ← **questions et futur**\n>\n> *Grosses bises,* ← **formule finale**\n>\n> *Léa* ← **signature**\n\n**Exemple 2 — Corriger une formule d'appel.**\n\n*~~Cher Sophie~~* → Sophie est une fille : **Chère Sophie,**\n*~~Chère Monsieur Ramjan~~* → lettre polie à un homme : **Monsieur,**\n\n**Exemple 3 — Un message court.**\n\n*Papi, je suis partie à la boutique acheter du pain. Je reviens dans dix minutes. Je t'aime, Mila.*\n\nIl répond à trois questions : **où ? pourquoi ? quand ?**"
      },
      {
        title: "Common mistakes",
        body: "1. **Oublier le lieu et la date**, ou les mettre en bas.\n2. **Se tromper de cher / chère** : *Cher Paul*, *Chère Marie*.\n3. **Oublier la virgule** après la formule d'appel : *Chère Anaïs**,***\n4. **Écrire un seul gros bloc** : fais des paragraphes, avec un retour à la ligne pour chaque idée.\n5. **Mélanger tu et vous** dans la même lettre : choisis-en un et garde-le.\n6. **Oublier de poser des questions** : une lettre amicale est un échange, montre que tu t'intéresses à ton ami."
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
      },
      {
        name: "Lettre polie",
        note: "On vouvoie ; Madame, / Monsieur, ; salutations distinguées."
      },
      {
        name: "Objet d'un courriel",
        note: "Quelques mots qui disent de quoi parle le message."
      },
      {
        name: "Temps dans la lettre",
        note: "Présent pour les nouvelles, passé composé pour raconter, futur pour les projets."
      }
    ],
    quiz: [
      {
        q: "Comment commence une lettre à ta cousine Marie ?",
        options: ["Cher Marie,", "Chère Marie,", "Bonjour Monsieur,", "Salut le monde"],
        answer: 1,
        why: "Marie est une fille : Chère."
      },
      {
        q: "Où écrit-on la date ?",
        options: ["En bas à gauche", "En haut à droite", "Au milieu", "Après la signature"],
        answer: 1,
        why: "Le lieu et la date vont en haut à droite."
      },
      {
        q: "Quelle est une formule finale ?",
        options: ["Cher Paul,", "J'espère que tu vas bien.", "À bientôt,", "Le 12 mars"],
        answer: 2,
        why: "À bientôt termine la lettre."
      },
      {
        q: "« J'ai hâte de te voir » veut dire :",
        options: ["I can't wait to see you", "I saw you", "I hate to see you", "I will not see you"],
        answer: 0,
        why: "Avoir hâte = to look forward to / can't wait."
      },
      {
        q: "Tu écris au directeur de l'école. Tu commences par :",
        options: ["Monsieur le Directeur,", "Cher copain,", "Salut !", "Coucou Monsieur,"],
        answer: 0,
        why: "Dans une lettre polie, on écrit Monsieur ou Madame, avec le titre si on le connaît."
      },
      {
        q: "À quoi sert l'« objet » d'un courriel ?",
        options: ["À signer", "À dire de quoi parle le message", "À mettre la date", "À dire au revoir"],
        answer: 1,
        why: "L'objet résume le sujet du courriel en quelques mots."
      },
      {
        q: "Pour raconter tes vacances passées dans une lettre, tu utilises surtout…",
        options: ["le futur", "l'impératif", "le passé composé", "l'infinitif"],
        answer: 2,
        why: "On raconte ce qui s'est passé avec le passé composé : je suis allé, j'ai vu."
      },
      {
        q: "Quelle formule finale convient à une lettre polie ?",
        options: ["Grosses bises,", "À plus !", "Bisous,", "Avec mes remerciements,"],
        answer: 3,
        why: "Une lettre polie évite le langage familier et les bises."
      },
      {
        q: "Tu écris à tes deux tantes. Tu commences par :",
        options: ["Chères tantes,", "Cher tantes,", "Chère tantes,", "Chers tante,"],
        answer: 0,
        why: "Tantes est féminin pluriel : chères."
      },
      {
        q: "Quel est le bon ordre de la lettre amicale ?",
        options: ["signature, corps, date", "lieu et date, appel, corps, formule finale, signature", "corps, appel, date, signature", "appel, signature, corps, date"],
        answer: 1,
        why: "La lettre suit toujours cet ordre en cinq parties."
      }
    ],
    written: {
      prompt: "Écris une lettre de 80 à 100 mots à un(e) ami(e) pour lui raconter tes dernières vacances à Maurice.",
      outline: "Lieu et date; formule d'appel correcte (cher/chère); deux paragraphes au moins; questions à l'ami(e); formule finale et signature; temps des verbes globalement corrects."
    },
    practice: [
      {
        prompt: "Écris un petit message de 30 à 40 mots à ta maman pour lui dire où tu es, avec qui, et à quelle heure tu rentreras.",
        outline: "Destinataire nommé (Maman,) ; trois informations : lieu, personne, heure ; phrases correctes ; formule de fin et prénom. 2 points par information, 1 point pour la présentation, 1 point pour l'orthographe."
      },
      {
        prompt: "Écris une lettre polie de 80 à 100 mots au maire de ta ville (ou au président du conseil de district) pour demander que la plage ou le jardin près de chez toi soit nettoyé plus souvent. Explique le problème et propose une solution.",
        outline: "Lieu et date ; formule d'appel polie (Monsieur le Maire, / Madame,) ; vouvoiement du début à la fin ; un paragraphe sur le problème (déchets, plastique, danger pour les animaux) ; une proposition (poubelles, journée de nettoyage avec l'école) ; formule finale polie ; signature. Pas de langage familier. Barème : présentation 3, contenu 4, langue 3."
      }
    ],
    cards: [
      ["Les 5 parties d'une lettre amicale", "Lieu et date, formule d'appel, corps, formule finale, signature."],
      ["Chère ou cher pour un garçon ?", "Cher."],
      ["Une phrase pour finir une lettre", "J'ai hâte de te voir. À bientôt !"],
      ["Tu ou vous dans une lettre polie ?", "Vous."],
      ["Formule d'appel pour une dame qu'on ne connaît pas ?", "Madame,"],
      ["Qu'écrit-on dans l'objet d'un courriel ?", "Le sujet du message en quelques mots."]
    ]
  },
  {
    id: "recit-g6",
    grade: 6,
    title: "Raconter une histoire",
    summary: "Construire un récit en cinq étapes, choisir les bons temps, décrire les personnages et utiliser les mots de liaison pour enchaîner les actions.",
    sections: [
      {
        title: "Le schéma du récit",
        body: "Une histoire suit souvent **cinq étapes** :\n\n1. **Situation initiale** : qui ? où ? quand ? Tout est calme. *Un matin, Zoé se promenait au Jardin de Pamplemousses.*\n2. **Élément déclencheur** : un problème arrive. *Soudain, elle entendit un cri.*\n3. **Péripéties** : les actions pour résoudre le problème. Il y en a souvent deux ou trois.\n4. **Dénouement** : le problème est réglé (bien ou mal).\n5. **Situation finale** : comment tout se termine. Qu'est-ce qui a changé ?\n\nPrépare ton plan avec une phrase pour chaque étape avant d'écrire.\n\n| Étape | Plan de « La tortue perdue » (exemple) |\n|---|---|\n| Situation initiale | Noah vit près de la plage de Blue Bay. |\n| Élément déclencheur | Il trouve un bébé tortue coincé dans un filet. |\n| Péripéties | Il appelle son grand-père ; ils coupent le filet ; une vague emporte presque la tortue. |\n| Dénouement | La tortue rejoint la mer. |\n| Situation finale | Noah décide de nettoyer la plage chaque samedi. |"
      },
      {
        title: "Les mots pour enchaîner",
        body: "Les **connecteurs de temps** guident le lecteur :\n\n- Début : *Il était une fois, Un jour, Ce matin-là*\n- Suite : *Ensuite, Puis, Après, Pendant ce temps*\n- Surprise : *Soudain, Tout à coup, Brusquement*\n- Fin : *Enfin, Finalement, Depuis ce jour*\n\nAjoute des **paroles** entre guillemets pour faire vivre les personnages :\n\n« Viens vite ! » cria Zoé.\n\nVarie les **verbes de parole** : *dit, cria, murmura, demanda, répondit, s'exclama*.\n\nGarde le **même temps** tout au long du récit (souvent le passé ou le présent)."
      },
      {
        title: "Les temps et les descriptions",
        body: "Pour raconter au passé, on utilise surtout deux temps :\n\n- l'**imparfait** pour le **décor** et les descriptions (ce qui dure) : *Il faisait beau. Les oiseaux chantaient.*\n- le **passé composé** pour les **actions** qui se suivent (ce qui arrive d'un coup) : *Noah a couru. Il a vu la tortue.*\n\n(Dans les livres, tu verras souvent le **passé simple** à la place du passé composé : *il cria, elle entendit*. Tu dois le reconnaître ; tu l'apprendras plus tard.)\n\nUn bon récit fait **voir** et **sentir** la scène. Utilise les **cinq sens** :\n\n- la vue : *le lagon turquoise* ;\n- l'ouïe : *le bruit des vagues* ;\n- l'odorat : *l'odeur du cari* ;\n- le toucher : *le sable brûlant* ;\n- le goût : *le goût salé de la mer*.\n\nDécris le **personnage** : son physique (*petit, aux cheveux bouclés*) et son caractère (*courageux, curieux*). Montre ses **sentiments** par ses gestes : *Ses mains tremblaient* plutôt que *Il avait peur*."
      },
      {
        title: "Worked examples",
        body: "**Modèle de récit (130 mots), annoté**\n\n*Ce samedi-là, il faisait chaud à Blue Bay. Noah marchait sur le sable brûlant avec son chien Filou.* ← **situation initiale** (qui, où, quand ; imparfait)\n\n*Tout à coup, Filou s'est mis à aboyer. Un bébé tortue était coincé dans un vieux filet !* ← **élément déclencheur** (connecteur de surprise)\n\n*« Papi, viens vite ! » a crié Noah.* ← **dialogue entre guillemets**\n\n*Ensuite, son grand-père a coupé le filet avec son couteau. Puis une grosse vague est arrivée et a presque renversé la petite tortue.* ← **péripéties** (connecteurs, passé composé)\n\n*Enfin, la tortue a nagé vers le large.* ← **dénouement**\n\n*Depuis ce jour, Noah ramasse les déchets de la plage chaque samedi.* ← **situation finale** (ce qui a changé)\n\n**Exemple 2 — Améliorer une phrase plate.**\n\n*Il y avait un arbre.* → *Un vieux banian aux racines immenses se dressait au bord du chemin.*\n\nOn a ajouté : un nom précis (*banian*), des adjectifs, un verbe plus fort que *il y avait*."
      },
      {
        title: "Common mistakes",
        body: "1. **Pas d'élément déclencheur** : si rien ne se passe, ce n'est pas une histoire. Il faut un problème !\n2. **Une fin trop rapide** : ~~… et c'était un rêve.~~ Raconte comment le problème est vraiment réglé.\n3. **Changer de temps sans raison** : ~~Il a couru et il tombe.~~ → *Il a couru et il est tombé.*\n4. **Répéter « et puis » ou « après »** : varie les connecteurs (*ensuite, soudain, enfin*).\n5. **Oublier les guillemets ou la majuscule** dans le dialogue.\n6. **Ne pas faire de paragraphes** : va à la ligne à chaque nouvelle étape."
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
      },
      {
        name: "Imparfait et passé composé",
        note: "Imparfait pour le décor et les descriptions ; passé composé pour les actions."
      },
      {
        name: "Les cinq sens",
        note: "Vue, ouïe, odorat, toucher, goût : ils rendent la description vivante."
      },
      {
        name: "Verbes de parole",
        note: "dit, cria, murmura, demanda, répondit, s'exclama."
      }
    ],
    quiz: [
      {
        q: "Quelle étape pose le problème ?",
        options: ["L'élément déclencheur", "La situation initiale", "La situation finale", "Le titre"],
        answer: 0,
        why: "L'élément déclencheur lance l'histoire."
      },
      {
        q: "Quel connecteur marque une surprise ?",
        options: ["Enfin", "Soudain", "Ensuite", "Un jour"],
        answer: 1,
        why: "Soudain montre qu'un événement inattendu arrive."
      },
      {
        q: "Les paroles d'un personnage s'écrivent…",
        options: ["en majuscules", "entre parenthèses", "entre guillemets", "à la fin du texte"],
        answer: 2,
        why: "On utilise les guillemets « »."
      },
      {
        q: "« Depuis ce jour, Zoé n'a plus jamais eu peur. » C'est…",
        options: ["la situation initiale", "une péripétie", "l'élément déclencheur", "la situation finale"],
        answer: 3,
        why: "Elle montre comment l'histoire se termine."
      },
      {
        q: "Quel temps utilise-t-on pour décrire le décor au passé ?",
        options: ["le futur", "l'impératif", "l'imparfait", "le présent"],
        answer: 2,
        why: "L'imparfait sert aux descriptions : il faisait beau."
      },
      {
        q: "« Il était une fois une petite fille qui vivait à Chamarel. » C'est…",
        options: ["le dénouement", "une péripétie", "la situation finale", "la situation initiale"],
        answer: 3,
        why: "Elle présente le personnage et le lieu au début."
      },
      {
        q: "Quelle phrase utilise le sens de l'odorat ?",
        options: ["L'odeur du cari remplissait la cuisine.", "Le ciel était rose.", "Les vagues grondaient.", "Le sable était doux."],
        answer: 0,
        why: "L'odeur se sent avec le nez : c'est l'odorat."
      },
      {
        q: "Quelle phrase garde le même temps ?",
        options: ["Il a ouvert la porte et il voit un chat.", "Il a ouvert la porte et il a vu un chat.", "Il ouvre la porte et il a vu un chat.", "Il ouvrira la porte et il a vu un chat."],
        answer: 1,
        why: "Les deux verbes sont au passé composé."
      },
      {
        q: "Quel verbe de parole convient à « ___ Léa tout bas » ?",
        options: ["hurla", "cria", "murmura", "s'exclama"],
        answer: 2,
        why: "Tout bas : on murmure."
      },
      {
        q: "Les actions pour régler le problème s'appellent…",
        options: ["la situation initiale", "le titre", "la situation finale", "les péripéties"],
        answer: 3,
        why: "Les péripéties sont les actions et rebondissements du milieu de l'histoire."
      }
    ],
    written: {
      prompt: "Écris une histoire de 120 à 150 mots intitulée « La tortue perdue ». Suis les cinq étapes du récit et utilise au moins quatre connecteurs de temps et une phrase de dialogue.",
      outline: "Cinq étapes reconnaissables ; au moins quatre connecteurs ; un dialogue entre guillemets ; temps cohérent ; orthographe et ponctuation globalement correctes."
    },
    practice: [
      {
        prompt: "Voici les étapes d'une histoire dans le désordre. Remets-les dans l'ordre et nomme chaque étape : a) Le chat redescend dans les bras de Lina. b) Lina joue dans le jardin avec son chat. c) Depuis, le chat ne grimpe plus aux arbres. d) Le chat grimpe en haut du manguier et ne peut plus descendre. e) Lina appelle son père, qui apporte une échelle.",
        outline: "Ordre : b (situation initiale), d (élément déclencheur), e (péripétie), a (dénouement), c (situation finale). 1 point par lettre bien placée, 1 point par étape bien nommée (10)."
      },
      {
        prompt: "Écris la suite de ce début d'histoire en 120 à 150 mots : « Ce soir-là, le cyclone soufflait très fort sur Curepipe. Soudain, l'électricité s'est coupée… » Utilise l'imparfait pour décrire et le passé composé pour les actions, au moins deux sens différents et un dialogue.",
        outline: "Suite cohérente avec le début (péripéties, dénouement, situation finale) ; imparfait pour les descriptions et passé composé pour les actions, globalement justes ; deux sens utilisés (bruit du vent, obscurité, odeur de la bougie…) ; un dialogue bien présenté ; connecteurs variés ; paragraphes. Barème : structure 4, temps 3, description 2, dialogue 1."
      }
    ],
    cards: [
      ["Les 5 étapes du récit ?", "Situation initiale, élément déclencheur, péripéties, dénouement, situation finale."],
      ["Un connecteur de fin ?", "Enfin, finalement."],
      ["Les guillemets français ?", "« … »"],
      ["Imparfait ou passé composé pour une action soudaine ?", "Passé composé : il est tombé."],
      ["Trois verbes de parole ?", "dit, cria, murmura (aussi : demanda, répondit)."],
      ["Comment montrer la peur sans écrire « il a peur » ?", "Par des gestes : ses mains tremblaient."]
    ]
  },
  {
    id: "homophones",
    grade: 6,
    title: "Les homophones : a/à, et/est, son/sont, on/ont",
    summary: "Ne plus confondre les mots qui se prononcent pareil, grâce à une astuce de remplacement pour chacun, et découvrir ou/où, ces/ses, la/là.",
    sections: [
      {
        title: "a/à et et/est",
        body: "Des **homophones** sont des mots qui se **prononcent pareil** mais qui s'**écrivent** différemment et n'ont **pas le même sens**. Pour choisir le bon, on utilise une **astuce de remplacement**.\n\n**a / à**\n- **a** = verbe avoir. On peut dire **avait** : *Il **a** (avait) un vélo.*\n- **à** = préposition. On ne peut pas dire avait : *Il va **à** l'école.*\n\n*Léo **a** mal **à** la tête.* → *Léo avait mal ~~avait~~ la tête* : le deuxième ne marche pas, c'est donc **à**.\n\n**et / est**\n- **et** = mot de liaison. On peut dire **et puis** : *Du riz **et** des grains.*\n- **est** = verbe être. On peut dire **était** : *Le ciel **est** (était) bleu.*\n\n*La mangue **est** mûre **et** sucrée.* → *La mangue était mûre et puis sucrée.* ✔"
      },
      {
        title: "son/sont et on/ont",
        body: "**son / sont**\n- **son** = possessif. On peut dire **mon** : *Il range **son** (mon) cartable.*\n- **sont** = verbe être. On peut dire **étaient** : *Ils **sont** (étaient) prêts.*\n\n**on / ont**\n- **on** = pronom sujet. On peut dire **il** : ***On** (il) joue dehors.*\n- **ont** = verbe avoir. On peut dire **avaient** : *Ils **ont** (avaient) faim.*\n\n**Méthode :** remplace le mot par l'astuce. Si la phrase a toujours du sens, tu as trouvé !\n\n**Attention à « on n' »** : à la forme négative, on entend la même chose dans *on a* et *on n'a*. Cherche le *pas* : *On **n'**a **pas** faim.* S'il y a *pas, jamais, rien, plus*, il faut le **n'**.\n\n**Pourquoi c'est important ?** Un lecteur comprend mal un texte plein d'erreurs d'homophones, et à l'examen ces erreurs font perdre des points faciles. En relisant, cherche chaque petit mot *a, et, son, on* et fais le test."
      },
      {
        title: "Autres homophones utiles : ou/où, ces/ses, la/là",
        body: "| Homophones | Astuce | Exemples |\n|---|---|---|\n| **ou** / **où** | *ou* = **ou bien** (un choix) ; *où* = le **lieu** ou le moment | *Tu veux du thé **ou** du café ? **Où** habites-tu ?* |\n| **ces** / **ses** | *ces* = **ces …-là** (on montre) ; *ses* = **les siens / les siennes** | ***Ces** fleurs sont belles. Lina arrose **ses** fleurs.* |\n| **la** / **là** / **l'a** | *la* = déterminant (*une*) ; *là* = **ici** (un lieu) ; *l'a* = **l'avait** | ***La** plage est **là**-bas. Il **l'a** vu.* |\n| **ce** / **se** | *ce* = devant un nom (*ce livre*) ; *se* = devant un verbe (*il se lave*) | ***Ce** garçon **se** réveille tôt.* |\n\n**Le truc** : *où* avec un accent grave est le seul mot français qui s'écrit avec **ù**. Retiens-le comme un mot de lieu, comme *là*."
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Choisir entre a et à.**\n\n*Maya ___ offert un livre ___ son frère.*\n\n1. Premier blanc : *Maya **avait** offert* ✔ → **a**.\n2. Deuxième blanc : *un livre **avait** son frère* ✘ → **à**.\n\n**Réponse :** *Maya **a** offert un livre **à** son frère.*\n\n**Exemple 2 — Choisir entre son et sont.**\n\n*Les enfants ___ partis avec ___ oncle.*\n\n1. *Les enfants **étaient** partis* ✔ → **sont**.\n2. *avec **mon** oncle* ✔ → **son**.\n\n**Réponse :** *Les enfants **sont** partis avec **son** oncle.*\n\n**Exemple 3 — Choisir entre on et ont.**\n\n*Ce matin, ___ a vu que les voisins ___ planté des bananiers.*\n\n1. *Ce matin, **il** a vu* ✔ → **on**.\n2. *les voisins **avaient** planté* ✔ → **ont**.\n\n**Exemple 4 — Une phrase difficile.**\n\n*Mon père ___ (est/et) ma mère ___ (son/sont) ___ (a/à) Port-Louis.*\n\n→ *Mon père **et** ma mère **sont** **à** Port-Louis.* (et puis ✔ ; étaient ✔ ; avait ✘)"
      },
      {
        title: "Common mistakes",
        body: "1. **Mettre un accent sur le verbe avoir** : ~~Il à faim~~ → *Il **a** faim*.\n2. **Écrire « et » pour le verbe être** : ~~Le ciel et bleu~~ → *Le ciel **est** bleu*.\n3. **Confondre son et sont après un nom pluriel** : ~~Les chats son gris~~ → *Les chats **sont** gris*.\n4. **Écrire « ont » au début d'une phrase pour dire « nous »** : ~~Ont va jouer~~ → ***On** va jouer*.\n5. **Oublier le n' de la négation** avec on : ~~On a pas faim~~ → *On **n'**a pas faim*.\n6. **Ne pas vérifier** : relis chaque homophone en essayant l'astuce, même quand tu crois être sûr."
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
      },
      {
        name: "son / sont",
        note: "son = mon (possessif) ; sont = étaient (être)."
      },
      {
        name: "ou / où",
        note: "ou = ou bien (choix) ; où = lieu ou moment."
      },
      {
        name: "Homophones",
        note: "Mots qui se prononcent pareil mais s'écrivent différemment et n'ont pas le même sens."
      }
    ],
    quiz: [
      {
        q: "Elle ___ partie ___ la plage.",
        options: ["est / à", "et / a", "est / a", "et / à"],
        answer: 0,
        why: "Est = était ; à est une préposition."
      },
      {
        q: "Les enfants ___ contents.",
        options: ["son", "sont", "s'ont", "ont"],
        answer: 1,
        why: "On peut dire « étaient » : sont."
      },
      {
        q: "___ va au marché demain.",
        options: ["Ont", "Ond", "On", "Onts"],
        answer: 2,
        why: "On peut dire « il va » : on."
      },
      {
        q: "Mila ___ un chat ___ un chien.",
        options: ["à / est", "a / est", "à / et", "a / et"],
        answer: 3,
        why: "A = avait ; et = et puis."
      },
      {
        q: "___ est ta trousse ?",
        options: ["Où", "Ou", "Ous", "Oû"],
        answer: 0,
        why: "La question porte sur un lieu : où."
      },
      {
        q: "Mes cousins ___ gagné le match.",
        options: ["on", "ont", "sont", "son"],
        answer: 1,
        why: "On peut dire « avaient gagné » : ont."
      },
      {
        q: "Kevin prête ___ ballon ___ Ali.",
        options: ["sont / a", "son / a", "son / à", "sont / à"],
        answer: 2,
        why: "Son = mon (possessif) ; à est une préposition (on ne peut pas dire avait)."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: ["On a pas fini.", "On n'à pas fini.", "Ont n'a pas fini.", "On n'a pas fini."],
        answer: 3,
        why: "On = il ; le n' de la négation est nécessaire devant a."
      },
      {
        q: "Lina range ___ affaires dans son sac.",
        options: ["ses", "ces", "c'est", "s'est"],
        answer: 0,
        why: "Ce sont les affaires de Lina (les siennes) : ses."
      },
      {
        q: "Le soleil ___ chaud ___ la mer est calme.",
        options: ["et / est", "est / et", "est / est", "et / et"],
        answer: 1,
        why: "Le soleil était chaud (est), et puis la mer (et)."
      }
    ],
    written: {
      prompt: "Écris huit phrases : deux avec a/à, deux avec et/est, deux avec son/sont, deux avec on/ont. Après chaque phrase, écris l'astuce de remplacement que tu as utilisée.",
      outline: "Huit phrases correctes ; chaque homophone bien choisi ; l'astuce (avait, et puis, était, mon, étaient, il, avaient) notée."
    },
    practice: [
      {
        prompt: "Complète avec a ou à, et ou est : a) Papa ___ acheté du pain ___ la boulangerie. b) Le chat ___ noir ___ blanc. c) Il ___ mal ___ la jambe. d) Le marché ___ ouvert le samedi ___ le dimanche.",
        outline: "a) a / à b) est / et c) a / à d) est / et. 1 point par mot juste (8)."
      },
      {
        prompt: "Recopie ce texte en corrigeant les huit erreurs d'homophones, puis écris l'astuce pour chaque correction : « Mes voisins on un grand jardin ou il y a des manguiers. Ils son très gentils et ils m'ont invité a goûter leurs fruits. Ont a mangé des mangues et des letchis. Leur fils et sa sœur m'on montré son vélo et ses poules. C'est poules son drôles ! »",
        outline: "ont (avaient) ; où (lieu) ; sont (étaient) ; à (pas « avait ») ; On (il) ; m'ont (m'avaient) ; Ces (ces-là, on montre) ; sont (étaient). « son vélo » et « ses poules » sont justes (à lui/à elle). 1 point par correction + 1 point par astuce (16)."
      }
    ],
    cards: [
      ["Astuce pour « sont » ?", "Remplacer par « étaient »."],
      ["Astuce pour « on » ?", "Remplacer par « il »."],
      ["Astuce pour « a » ?", "Remplacer par « avait »."],
      ["Astuce pour « est » ?", "Remplacer par « était »."],
      ["Astuce pour « son » ?", "Remplacer par « mon »."],
      ["ou ou où : Tu viens ___ tu restes ?", "ou (= ou bien)."],
      ["Qu'est-ce qu'un homophone ?", "Un mot qui se prononce comme un autre mais s'écrit différemment."]
    ]
  },
  {
    id: "psac-revision-french",
    grade: 6,
    title: "Révision PSAC",
    summary: "Réviser la grammaire, la conjugaison, l'orthographe, la lecture et l'écriture de l'année, avec une méthode pour le jour de l'examen.",
    sections: [
      {
        title: "Ce qu'il faut savoir",
        body: "**Grammaire :** nom commun et nom propre, déterminant, adjectif (accord en genre et en nombre), types de phrases, forme négative.\n\n**Conjugaison :** présent (1er groupe, être, avoir, aller, faire), futur simple, futur proche.\n\n**Orthographe :** homophones a/à, et/est, son/sont, on/ont, ou/où ; pluriel des noms (*-s*, *-x* : des bateaux, des jeux ; *-al* → *-aux*).\n\n**Vocabulaire :** synonymes, contraires, préfixes et suffixes, familles de mots.\n\n**Lecture :** repérer, déduire, relever, justifier, répondre par des phrases complètes.\n\n**Écriture :** récit en cinq étapes, lettre ou message.\n\nFais une **fiche** par thème avec une règle et deux exemples. Révise un peu **chaque jour** (20 minutes) plutôt que tout la veille."
      },
      {
        title: "Le jour de l'examen",
        body: "- Lis chaque consigne **deux fois** et souligne le verbe d'action : *conjugue, souligne, complète, écris*.\n- Commence par ce que tu sais faire.\n- Pour l'écriture : **plan** (5 minutes), rédaction, **relecture** (5 minutes).\n- En relisant, vérifie : les majuscules, les points, les accords (*les grandes maisons*), les terminaisons des verbes.\n\nUne astuce de relecture : lis ton texte **phrase par phrase** en te demandant « Qui fait l'action ? » pour vérifier l'accord du verbe.\n\n**Gère ton temps :** regarde combien de points vaut chaque exercice et passe plus de temps sur ceux qui rapportent le plus. Si tu bloques, passe à la suite et reviens-y à la fin. Ne laisse **aucune** réponse vide."
      },
      {
        title: "Fiche mémo de conjugaison",
        body: "| | être (présent) | avoir (présent) | aller (présent) | faire (présent) | chanter (futur) |\n|---|---|---|---|---|---|\n| je / j' | suis | ai | vais | fais | chanterai |\n| tu | es | as | vas | fais | chanteras |\n| il / elle / on | est | a | va | fait | chantera |\n| nous | sommes | avons | allons | faisons | chanterons |\n| vous | êtes | avez | allez | faites | chanterez |\n| ils / elles | sont | ont | vont | font | chanteront |\n\n**Présent des verbes en -er :** -e, -es, -e, -ons, -ez, -ent.\n\n**Futur simple :** infinitif + -ai, -as, -a, -ons, -ez, -ont. Radicaux irréguliers : *ser-, aur-, ir-, fer-, viendr-, verr-, pourr-*.\n\n**Liste de relecture (à recopier sur ton brouillon) :**\n\n1. Majuscule au début, point à la fin.\n2. Chaque verbe : qui fait l'action ? Bonne terminaison ?\n3. Chaque adjectif : accordé avec son nom ?\n4. Chaque homophone : l'astuce marche ?\n5. Noms propres avec une majuscule ?"
      },
      {
        title: "Worked examples",
        body: "**Exemple 1 — Corriger une phrase en quatre étapes.**\n\n*~~les petite fille de ma voisine joue a la plage.~~*\n\n1. Majuscule : **Les**.\n2. Accord de l'adjectif : *filles* est féminin pluriel → **petites filles**.\n3. Accord du verbe : le sujet est *les petites filles* (ils/elles) → **jouent**.\n4. Homophone : *on ne peut pas dire « avait la plage »* → **à**.\n\n**Réponse :** *Les petites filles de ma voisine jouent à la plage.*\n\n**Exemple 2 — Modèle de message d'invitation (≈ 90 mots).**\n\n> *Cher Yanis,*\n>\n> *Samedi 14 novembre, j'**aurai** douze ans ! Je t'invite à ma fête **à** la maison, 12 rue des Flamboyants, **à** Vacoas, de 14 h **à** 18 h.*\n>\n> *Nous **mangerons** un gâteau au chocolat et des samoussas. Ensuite, nous **jouerons** au foot dans le jardin **et** nous **ferons** un concours de danse. Mes cousins **seront** là aussi.*\n>\n> *Peux-tu me dire avant jeudi si tu **viendras** ? Apporte ton maillot !*\n>\n> *À samedi,*\n>\n> *Rayan*\n\nOn repère : formule d'appel (*Cher*), date, lieu, heure, activités **au futur simple**, une question, un impératif, la formule finale et la signature.\n\n**Exemple 3 — Question de lecture.**\n\n*« Pourquoi Rayan écrit-il à Yanis ? »* → *Rayan écrit à Yanis **parce qu'**il veut l'inviter à sa fête d'anniversaire.*"
      },
      {
        title: "Common mistakes",
        body: "1. **Ne pas lire toute la consigne** : si on demande de *souligner les verbes*, ne les entoure pas.\n2. **Oublier les accords** quand on écrit vite : relis en cherchant chaque nom pluriel.\n3. **Changer de temps** dans un texte : garde le futur pour une invitation, le passé pour raconter.\n4. **Écrire trop court ou trop long** : respecte le nombre de mots demandé (compte une ligne et multiplie).\n5. **Répondre par un seul mot** aux questions de lecture : fais une phrase complète.\n6. **Ne pas garder de temps pour relire** : arrête-toi 5 minutes avant la fin pour te corriger."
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
      },
      {
        name: "Gestion du temps pour l'écriture",
        note: "5 minutes de plan, la rédaction, puis 5 minutes de relecture."
      },
      {
        name: "Accord du verbe",
        note: "Le verbe s'accorde avec son sujet : on demande « Qui fait l'action ? »."
      },
      {
        name: "Consigne",
        note: "La lire deux fois et souligner le verbe d'action : conjugue, souligne, complète, écris."
      }
    ],
    quiz: [
      {
        q: "Accorde : des chemises ___ (blanc)",
        options: ["blanches", "blanc", "blancs", "blanche"],
        answer: 0,
        why: "Chemises est féminin pluriel : blanches."
      },
      {
        q: "Le pluriel de « un gâteau » ?",
        options: ["des gâteaus", "des gâteaux", "des gâteau", "des gâteauxs"],
        answer: 1,
        why: "Les noms en -eau prennent un x."
      },
      {
        q: "Demain, je ___ (finir) mon livre.",
        options: ["finis", "finissais", "finirai", "finirais"],
        answer: 2,
        why: "Futur simple : finir + ai."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: ["Ils on gagné.", "Il sont parti.", "Elle à faim.", "Ils ont gagné."],
        answer: 3,
        why: "Ont = avaient (verbe avoir)."
      },
      {
        q: "Les enfants de ma tante ___ (jouer) au volley.",
        options: ["joue", "joues", "jouent", "jouons"],
        answer: 2,
        why: "Le sujet est « les enfants » (ils) : jouent."
      },
      {
        q: "Quel est le contraire de « possible » ?",
        options: ["inpossible", "dépossible", "malpossible", "impossible"],
        answer: 3,
        why: "Devant p, in- devient im-."
      },
      {
        q: "Mets à la forme négative : « Nous allons à l'école. »",
        options: ["Nous n'allons pas à l'école.", "Nous allons pas à l'école.", "Nous ne allons pas à l'école.", "Nous n'allons à l'école pas."],
        answer: 0,
        why: "n' devant allons (voyelle) et pas juste après le verbe."
      },
      {
        q: "Dans un récit, l'élément déclencheur est…",
        options: ["la fin de l'histoire", "le problème qui lance l'histoire", "le titre", "la présentation des personnages"],
        answer: 1,
        why: "Il vient après la situation initiale et lance l'action."
      },
      {
        q: "Vous ___ (faire) vos devoirs.",
        options: ["faisez", "font", "faites", "faisons"],
        answer: 2,
        why: "Faire avec vous : faites."
      },
      {
        q: "Quelle phrase est bien écrite ?",
        options: ["Mes amis son à port-louis.", "Mes amis sont a Port-Louis.", "Mes amis son à Port-Louis.", "Mes amis sont à Port-Louis."],
        answer: 3,
        why: "Sont (étaient), à (préposition) et Port-Louis avec majuscules."
      }
    ],
    written: {
      prompt: "En 30 minutes : écris un message de 80 à 100 mots à ton cousin pour l'inviter à ton anniversaire. Donne la date, le lieu, l'heure et ce que vous ferez (au futur). Relis-toi avec la liste de vérification.",
      outline: "Formule d'appel et de fin ; date, lieu, heure ; activités au futur simple correctement conjugué ; accords et homophones justes ; ponctuation."
    },
    practice: [
      {
        prompt: "Corrige les cinq erreurs de cette phrase et explique chacune : « hier, les grand garçon de l'école a joué a Curepipe. »",
        outline: "Hier (majuscule) ; les grands (accord de l'adjectif au pluriel) ; garçons (pluriel du nom) ; ont joué (accord du verbe avec le sujet pluriel) ; à Curepipe (préposition, on ne peut pas dire avait). 1 point par correction + 1 point par explication (10)."
      },
      {
        prompt: "En 35 minutes, écris un récit de 120 à 150 mots : « Le jour où j'ai trouvé un portefeuille dans le bus ». Fais d'abord un plan en cinq étapes, puis rédige, puis relis-toi avec la liste de relecture.",
        outline: "Plan en cinq étapes visible ; récit complet (situation initiale, élément déclencheur, péripéties, dénouement, situation finale) ; temps du passé cohérents ; au moins trois connecteurs ; un dialogue bien ponctué ; accords et homophones corrects ; 120 à 150 mots. Barème : plan 2, structure 4, langue 4."
      }
    ],
    cards: [
      ["Pluriel de « un jeu » ?", "Des jeux."],
      ["Que vérifier en relisant ?", "Majuscules, points, accords, terminaisons."],
      ["Combien de temps pour le plan ?", "Environ 5 minutes."],
      ["Terminaisons du futur simple ?", "-ai, -as, -a, -ons, -ez, -ont."],
      ["Astuce pour « et » ?", "Remplacer par « et puis »."],
      ["Pluriel de « un animal » ?", "Des animaux."],
      ["Que faire si on bloque sur un exercice ?", "Passer à la suite et y revenir à la fin."]
    ]
  },
];
