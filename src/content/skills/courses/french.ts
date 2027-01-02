// French for Work (Le français professionnel). Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
// The course is written in French, for people who speak French and Kreol every day and want correct office French.
// French typography: a space before : ; ? ! and inside « ».
export const FRENCH = `
## a1 | Écrire clairement : le registre et la phrase | A
Choisir le bon ton et construire des phrases simples et correctes.
@notes
- **Le français professionnel est clair, poli et précis.** Le lecteur est occupé : il doit comprendre à la première lecture.
- **Trois questions avant d'écrire :** À qui est-ce que j'écris ? Que sait déjà cette personne ? Qu'est-ce que j'attends d'elle ?
- **Les trois registres :** *familier* (entre amis : « T'as vu le truc ? »), *courant* (le registre du travail : « Avez-vous vu le document ? ») et *soutenu* (lettres officielles : « Auriez-vous l'obligeance de... »). Au bureau, on emploie le registre courant.
- **Vous ou tu ?** On vouvoie les clients, les supérieurs, les personnes qu'on ne connaît pas. On tutoie les collègues proches si c'est l'usage de l'équipe. Dans le doute, on dit **vous**. On ne mélange jamais les deux dans un même message.
- **L'essentiel d'abord :** commencez par la demande, la décision ou la réponse, puis donnez les détails.
- **Des phrases courtes :** une idée par phrase, 15 à 20 mots en moyenne. Sujet, verbe, complément.
- **Des mots simples :** *utiliser* ou *employer* (pas « faire usage de »), *car* ou *parce que* (pas « en raison du fait que »), *pour* (pas « dans le but de »), *aujourd'hui* (pas « au jour d'aujourd'hui »).
- **La voix active :** « Le directeur a signé le contrat » est plus direct que « Le contrat a été signé par le directeur ».
- **Le verbe plutôt que le nom :** « Nous avons décidé » (pas « Nous avons pris la décision de »). « Merci de vérifier » (pas « Merci de procéder à la vérification »).
- **Soyez précis :** « avant le vendredi 12 mars » (pas « dès que possible »), « une hausse de 8 % » (pas « une forte hausse »).
- **Évitez le style oral à l'écrit :** pas de « ben », « du coup », « en fait » à chaque phrase, ni de négation incomplète. On écrit « Je **ne** sais **pas** » et non « Je sais pas ».
- **Les mots de liaison** guident le lecteur : *d'abord, ensuite, enfin, en effet, cependant, donc, par conséquent, en revanche*.
- **Un paragraphe, une idée.** Aérez le texte.
- **À vous :** reprenez un long message que vous avez envoyé et réduisez-le d'un tiers sans perdre d'information.
@q
? Quel registre emploie-t-on normalement au bureau ? | Le registre courant | Le registre familier | Le registre argotique | Le registre poétique | Il est poli et simple, sans être guindé.
? À qui dit-on « vous » ? | À un client que l'on ne connaît pas | À son petit frère | À son meilleur ami | À son chat, quand il refuse de descendre de la table | Dans le doute, on vouvoie.
? Quelle phrase est correcte à l'écrit ? | Je ne sais pas encore. | Je sais pas encore. | J'sais pas encore. | Sais pas encore, on verra. | La négation complète comporte « ne » et « pas ».
? Quelle phrase est à la voix active ? | Le directeur a signé le contrat. | Le contrat a été signé par le directeur. | Le contrat a été signé. | La signature du contrat a été faite. | Le sujet fait l'action.
? Quelle est la formulation la plus simple ? | Nous avons décidé de renouveler le contrat. | Nous avons pris la décision de procéder au renouvellement du contrat. | Une décision de renouvellement a été prise par nous. | Il a été procédé à une prise de décision. | Le verbe est plus direct que le nom.
? Quelle échéance est la plus précise ? | Avant le vendredi 12 mars | Dès que possible | Dans les meilleurs délais | Prochainement | Une date ne prête pas à confusion.
? Par quoi remplacer « au jour d'aujourd'hui » ? | aujourd'hui | à l'heure du jour d'aujourd'hui | en ce jour d'aujourd'hui | au jour présent d'aujourd'hui | L'expression est un pléonasme.
? Quel mot de liaison exprime une conséquence ? | donc | cependant | d'abord | en revanche | « Par conséquent » a le même sens.
? Quel mot de liaison exprime une opposition ? | cependant | donc | ensuite | en effet | « En revanche » et « toutefois » aussi.
? Que faut-il placer au début d'un message professionnel ? | L'essentiel : la demande ou la réponse | Un long rappel de toute l'affaire | Des excuses pour le dérangement | Une citation célèbre pour montrer sa culture | Les détails viennent ensuite.

## a2 | Le courriel professionnel | A
L'objet, l'appel, le corps du message et les formules de politesse.
@notes
- **L'objet** annonce le contenu en quelques mots précis : « Facture 2041 : échéance du 15 avril », « Demande de devis : 50 chaises ». Jamais « Bonjour », « Urgent » ou un objet vide.
- **L'appel (la salutation) :** « Bonjour Madame, » ou « Bonjour Monsieur Ramdin, » pour un premier contact. « Madame, Monsieur, » si l'on ne connaît pas le destinataire. « Bonjour Priya, » pour un collègue. « Cher Monsieur, » ou « Chère Madame, » si l'on se connaît déjà un peu.
- **On écrit « Madame » et « Monsieur » en toutes lettres** dans l'appel. Les abréviations sont **M.** (et non « Mr », qui est anglais), **Mme** et **MM.** On n'emploie plus « Mademoiselle » dans la correspondance professionnelle.
- **« Bonjour » suffit.** On évite « Bonjour à vous », « Bonsoir » selon l'heure d'envoi, et « Coucou » ou « Salut » hors de l'équipe.
- **La première phrase** dit pourquoi on écrit : « Je vous écris au sujet de... », « Je fais suite à notre conversation du 3 mai. », « Je vous remercie de votre message. »
- **Le corps :** l'essentiel d'abord, puis les détails, puis ce que l'on attend. Un courriel, un sujet. Des paragraphes courts, une liste s'il y a plusieurs questions.
- **La demande :** « Pourriez-vous m'envoyer le document avant vendredi ? », « Je vous serais reconnaissant de bien vouloir confirmer la date. », « Merci de me confirmer votre présence. »
- **Les pièces jointes :** « Veuillez trouver ci-joint le devis. » ou « Vous trouverez en pièce jointe... » Placé avant le nom, *ci-joint* est invariable : « Ci-joint les factures ». Après le nom, il s'accorde : « les factures ci-jointes ».
- **La formule finale :** « Cordialement, » convient à presque tous les courriels. « Bien cordialement, » est un peu plus chaleureux. « Je vous prie d'agréer, Madame, mes salutations distinguées. » est réservé aux courriels très formels et aux lettres. « Dans l'attente de votre réponse, je vous prie d'agréer... »
- **Piège de grammaire :** après « Dans l'attente de votre réponse, » ou « En vous remerciant, », le sujet de la phrase doit être **je** (ou nous) : « ..., **je** vous prie d'agréer ». On n'écrit pas « Dans l'attente de votre réponse, veuillez agréer ».
- **La signature :** prénom, nom, fonction, organisation, téléphone.
- **À, Cc, Cci :** *À* pour ceux qui doivent agir, *Cc* (copie) pour information, *Cci* (copie cachée) pour masquer les adresses d'un envoi à plusieurs personnes.
- **Le ton :** pas de mots entiers en majuscules, pas de série de points d'exclamation. On ne répond jamais sous le coup de la colère.
- **Répondez dans la journée,** même pour indiquer quand viendra la réponse complète.
- **À vous :** rédigez un courriel de six lignes pour demander un devis à un fournisseur, avec un objet précis et une formule finale.
@q
? Quel est le meilleur objet de courriel ? | Demande de devis : 50 chaises | Bonjour, une petite question pour vous | Urgent | Question | Il dit de quoi il s'agit.
? Quelle est l'abréviation correcte de « Monsieur » ? | M. | Mr | Mr. | Mons. | « Mr » est l'abréviation anglaise de « Mister ».
? Quel appel convient si l'on ne connaît pas le destinataire ? | Madame, Monsieur, | Salut, | Coucou, | Cher ami et collègue, | C'est la formule neutre.
? Quelle formule finale convient à presque tous les courriels ? | Cordialement, | Bisous, | À plus, | Votre très humble serviteur, | Elle est polie et sobre.
? Quelle formule finale est correcte ? | Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées. | Dans l'attente de votre réponse, veuillez agréer mes salutations distinguées. | Dans l'attente de votre réponse, recevez mes salutations distinguées. | Dans l'attente de votre réponse, agréez mes salutations. | Le sujet doit être « je », celui qui attend.
? Quelle phrase emploie « ci-joint » correctement ? | Veuillez trouver ci-joint les factures. | Veuillez trouver ci-jointes les factures. | Veuillez trouver ci-joints les factures. | Veuillez trouver si-joint les factures. | Placé avant le nom, « ci-joint » est invariable.
? Comment écrire « ci-joint » dans « les factures ... » ? | ci-jointes | ci-joint | ci-joints | si-jointes | Après le nom, il s'accorde.
? Quelle demande est la plus polie ? | Pourriez-vous m'envoyer le document avant vendredi ? | Envoyez-moi le document. | Je veux le document vendredi. | Le document, vite, c'est urgent pour moi, merci d'avance ! | Le conditionnel adoucit la demande.
? À quoi sert le champ « Cci » ? | À masquer les adresses des destinataires | À marquer un message comme urgent | À joindre un fichier trop lourd pour le message | À demander un accusé de réception | Chaque destinataire ne voit pas les autres.
? Quelle première phrase convient ? | Je fais suite à notre conversation du 3 mai. | J'espère que vous allez bien, ainsi que toute votre famille et vos voisins. | Ça va ? | Bon, alors voilà. | Elle situe le message.

## a3 | La lettre et les écrits officiels | A
La présentation d'une lettre, les formules et les documents courants.
@notes
- **La lettre** reste utile pour les candidatures, les réclamations, les mises en demeure, les attestations et les échanges avec l'administration.
- **La présentation :** l'expéditeur en haut à gauche (nom, adresse, téléphone, courriel), le destinataire en haut à droite, plus bas le lieu et la date (« Port-Louis, le 12 mars 2027 »), puis l'**objet** et, s'il y a lieu, les **références** (« V/Réf. », « N/Réf. ») et les pièces jointes (« P. J. »).
- **La date :** « le 12 mars 2027 ». Pas de majuscule au mois, pas de zéro devant le chiffre. Le premier jour s'écrit « le 1er mars ».
- **L'appel :** « Madame, » ou « Monsieur, » ou « Madame, Monsieur, ». Avec un titre : « Monsieur le Directeur, », « Madame la Présidente, ». On n'écrit pas « Cher Monsieur Ramdin » dans une lettre officielle et jamais le prénom après « Monsieur ».
- **Le plan :** 1. le rappel du contexte (« J'ai bien reçu votre lettre du... », « Suite à notre entretien du... »). 2. le message (information, demande, réponse). 3. la conclusion (ce que l'on attend, un remerciement). 4. la formule de politesse.
- **La formule de politesse** reprend exactement l'appel : « Je vous prie d'agréer, **Madame la Présidente**, l'expression de mes salutations distinguées. »
- **Nuances :** « mes salutations distinguées » (neutre), « l'expression de ma considération distinguée » (à un supérieur, à une autorité), « mes sincères salutations » (plus cordial). Une femme n'envoie pas ses « sentiments » à un homme dans l'usage traditionnel, et inversement : « salutations » convient toujours.
- **Formules utiles :** « J'ai l'honneur de solliciter... » (demande officielle). « Je me permets de vous écrire afin de... ». « Je vous saurais gré de bien vouloir... ». « Je reste à votre disposition pour tout renseignement complémentaire. »
- **« Je vous saurais gré »** vient du verbe *savoir* (et non « je vous serais gré »).
- **La lettre de motivation :** le poste visé, ce que vous apportez avec des preuves, pourquoi cette entreprise, puis une demande d'entretien.
- **La note de service** (interne) : émetteur, destinataires, date, objet, puis le message. Elle informe ou donne une consigne, sans formule de politesse longue.
- **L'attestation** commence par « Je soussigné(e), ..., certifie que... » et se termine par « Fait pour servir et valoir ce que de droit. »
- **Relisez les noms, les titres et les chiffres.** Une erreur dans le nom du destinataire fait mauvaise impression.
- **À vous :** rédigez l'en-tête complet, l'appel et la formule finale d'une lettre à la directrice d'une banque.
@q
? Comment écrit-on la date dans une lettre ? | Port-Louis, le 12 mars 2027 | Port-Louis, le 12ème Mars 2027 | Port-Louis, 12/03/27 | Port-Louis, ce 012 mars 2027 | Le mois ne prend pas de majuscule.
? Comment écrit-on le premier jour du mois ? | le 1er mars | le 1 mars | le un mars | le 01er mars | On emploie l'ordinal pour le premier jour seulement.
? Quel appel convient pour écrire au directeur d'une société ? | Monsieur le Directeur, | Cher Directeur, | Monsieur Jean, | Bonjour Monsieur Directeur, | On ne met jamais le prénom après « Monsieur ».
? Que doit reprendre la formule de politesse ? | L'appel du début de la lettre | Le numéro de téléphone de l'expéditeur | L'objet de la lettre | La date | « Madame la Présidente » au début et à la fin.
? Quelle formule avec « gré » est correcte ? | Je vous saurais gré de bien vouloir me répondre. | Je vous serais gré de bien vouloir me répondre. | Je vous saurai gré de bien vouloir me répondre. | Je vous serai gré de bien vouloir me répondre. | Le verbe est « savoir gré », au conditionnel.
? Que signifie « P. J. » au bas d'une lettre ? | Pièces jointes | Pour jugement | Par jour | Premier jet (brouillon) | Elle annonce les documents joints.
? Comment commence une attestation ? | Je soussigné(e), ..., certifie que... | Bonjour à tous, | Cher Monsieur, | Il était une fois une personne qui certifie que | C'est la formule consacrée.
? Quelle formule convient pour écrire à une autorité ? | l'expression de ma considération distinguée | mes amitiés | gros bisous | à la prochaine et bonne continuation à vous | Elle marque le respect.
? Quelle formule de demande est correcte et polie ? | Je me permets de vous écrire afin de solliciter un entretien. | Je veux un entretien. | Donnez-moi un entretien. | Un entretien, s'il vous plaît, vite, car je suis très pressé de commencer. | Elle est courtoise et précise.
? Que contient la première partie d'une lettre ? | Le rappel du contexte | La formule de politesse | La signature | Les pièces jointes | Puis viennent le message et la conclusion.

## a4 | La grammaire qui compte | A
Les accords et les conjugaisons où l'on se trompe le plus souvent.
@notes
- **-er ou -é ?** Remplacez le verbe par *vendre* ou *vendu*. « Je vais **envoyer** (vendre) le rapport. » « J'ai **envoyé** (vendu) le rapport. » Après une préposition (à, de, pour, sans), le verbe est à l'infinitif : « Merci de **confirmer** ».
- **Le participe passé avec être** s'accorde avec le sujet : « Elles sont **arrivées** », « La facture a été **payée** ».
- **Le participe passé avec avoir** ne s'accorde pas avec le sujet. Il s'accorde avec le complément d'objet direct (COD) **placé avant** : « J'ai **envoyé** les factures » (COD après : pas d'accord). « Les factures que j'ai **envoyées** » (COD avant : accord). « Je les ai **reçues** ».
- **a ou à ?** *a* est le verbe avoir (on peut dire « avait ») : « Il **a** signé ». *à* est la préposition : « Il écrit **à** la banque ».
- **ou, où :** *ou* = ou bien. *où* indique le lieu ou le moment : « le bureau **où** je travaille ».
- **ces, ses, c'est, s'est :** *ces* dossiers (ceux-là), *ses* dossiers (les siens), *c'est* urgent (cela est), il *s'est* trompé (verbe pronominal).
- **leur, leurs :** devant un verbe, *leur* est invariable : « Je **leur** ai écrit ». Devant un nom, il s'accorde : « **leurs** clients ».
- **Futur ou conditionnel ?** « Je vous **enverrai** le devis demain » (futur : c'est certain). « Je vous **serais** reconnaissant » (conditionnel : politesse). Pour vérifier, mettez à la troisième personne : il enverra, il serait.
- **Si + imparfait, puis conditionnel :** « Si nous **avions** le budget, nous **engagerions** quelqu'un. » Jamais « si nous aurions ».
- **Le subjonctif** après *il faut que, bien que, pour que, avant que, je souhaite que* : « Il faut que vous **soyez** présent. » « Bien qu'il **soit** tard... » Mais **après que** est suivi de l'indicatif : « après qu'il **est** parti ».
- **L'impératif** des verbes en -er ne prend pas de *s* à la deuxième personne du singulier : « **Envoie** le fichier », mais « **Envoies**-en deux ».
- **Quel que, quelque :** « **Quel que** soit le montant » (en deux mots devant le verbe être). « **Quelques** jours » (plusieurs).
- **Tout :** « **tous** les jours », « **toute** la journée », « elles sont **tout** étonnées » (adverbe : entièrement).
- **Accord du verbe avec le sujet :** « La liste des documents **est** jointe » (le sujet est *la liste*). « C'est moi qui **ai** signé. »
- **À vous :** écrivez cinq phrases avec « que j'ai... » en accordant le participe passé.
@q
? Complétez : « Merci de ... votre présence. » | confirmer | confirmé | confirmez | confirmée | Après une préposition, le verbe est à l'infinitif.
? Complétez : « J'ai ... le rapport hier. » | envoyé | envoyer | envoyez | envoyait | On peut dire « j'ai vendu » : c'est le participe passé.
? Complétez : « Les factures que j'ai ... sont sur votre bureau. » | reçues | reçu | reçus | recevoir | Le COD « que » (les factures) est placé avant.
? Complétez : « J'ai ... les factures ce matin. » | reçu | reçues | reçus | reçue | Le COD est placé après : pas d'accord.
? Complétez : « Elles sont ... à neuf heures. » | arrivées | arrivé | arrivés | arriver | Avec être, le participe s'accorde avec le sujet.
? Complétez : « Il ... écrit ... la banque. » | a, à | à, a | a, a | à, à | « a » est le verbe avoir et « à » la préposition.
? Complétez : « Je ... ai envoyé ... documents. » | leur, leurs | leurs, leur | leur, leur | leurs, leurs | « Leur » est invariable devant un verbe.
? Quelle phrase avec « si » est correcte ? | Si nous avions le budget, nous engagerions quelqu'un. | Si nous aurions le budget, nous engagerions quelqu'un. | Si nous aurions le budget, nous engagerons quelqu'un. | Si nous avons le budget, nous engagerions quelqu'un. | Après « si », jamais de conditionnel.
? Complétez : « Il faut que vous ... présent lundi. » | soyez | êtes | serez | étiez | « Il faut que » demande le subjonctif.
? Complétez : « Je vous ... reconnaissant de répondre. » (politesse) | serais | serai | serait | seraient | C'est le conditionnel : il serait.

## a5 | L'orthographe, la ponctuation et les faux amis | A
Les détails qui montrent le soin : accents, majuscules, nombres, anglicismes.
@notes
- **Les accents changent le sens :** *a* et *à*, *ou* et *où*, *du* et *dû*, *sur* et *sûr*. Les majuscules prennent l'accent : « À bientôt », « État ».
- **La ponctuation française :** une espace **avant et après** les signes doubles ( : ; ? ! ) et à l'intérieur des guillemets « ». Pas d'espace avant la virgule et le point.
- **Les guillemets français** sont « ». Les guillemets anglais " " sont réservés à une citation dans la citation.
- **Les majuscules :** au début de la phrase et aux noms propres. **Pas de majuscule** aux jours, aux mois, aux langues ni aux adjectifs de nationalité : « lundi 3 mai », « le français », « un client mauricien ». Mais « les Mauriciens » (le peuple).
- **Les nombres :** *vingt* et *cent* prennent un *s* quand ils sont multipliés et non suivis d'un autre nombre : « quatre-vingts », « deux cents », mais « quatre-vingt-deux », « deux cent dix ». *Mille* est invariable : « trois mille ».
- **Les montants :** « Rs 2 500 » ou « 2 500 roupies » : en français, une espace sépare les milliers et une virgule marque les décimales (12,5 %).
- **L'heure :** « 14 h 30 » ou « 9 h ». Pas « 2.30 pm ».
- **Les anglicismes à éviter :** *supporter* un projet → **soutenir**. *Définitivement* (au sens de « certainement ») → **certainement**. *Éventuellement* veut dire « peut-être », pas « finalement ». *Opportunité* → **occasion** ou **possibilité**. *Réaliser* que → **se rendre compte** que. *Appliquer pour un poste* → **postuler à** ou **poser sa candidature**. *Adresser un problème* → **traiter**. *Un meeting* → **une réunion**. *Checker* → **vérifier**. *Forwarder* → **transférer**. *Un mail* est admis, **courriel** est recommandé.
- **Des faux amis anglais-français :** *actually* = en fait (et non « actuellement »). *Library* = bibliothèque. *To attend* = assister à. *Sensible* (anglais) = raisonnable. *Eventually* = finalement.
- **Tournures de l'oral à corriger à l'écrit :** « Il **a** resté » → il **est** resté. « Je **m'ai** trompé » → je **me suis** trompé. « **Malgré que** » → **bien que**. « **Si j'aurais** su » → si j'**avais** su. « La personne **que** je vous ai parlé » → la personne **dont** je vous ai parlé.
- **Des pléonasmes :** « monter en haut », « prévoir à l'avance », « collaborer ensemble », « voire même », « un bref résumé ».
- **Des confusions fréquentes :** *quand* (temps) et *quant à* (en ce qui concerne). *Davantage* (plus) et *d'avantages* (des bénéfices). *Parmi* sans s. *Malgré* sans s. *Quelquefois* (parfois) et *quelques fois* (plusieurs fois). *Notre* offre (déterminant) et la *nôtre* (pronom).
- **Le correcteur orthographique aide,** mais il ne voit pas un mot correct mal employé.
- **À vous :** corrigez : « Je vais appliquer pour ce poste car c'est une bonne opportunité et je supporte votre projet. »
@q
? Quelle phrase respecte la ponctuation française ? | Pouvez-vous confirmer la date ? | Pouvez-vous confirmer la date? | Pouvez-vous confirmer la date ?! | Pouvez-vous confirmer la date ,? | Une espace précède le point d'interrogation.
? Quelle écriture est correcte ? | lundi 3 mai | Lundi 3ème Mai | lundi le 3 Mai | Lundi, 03 Mai | Les jours et les mois s'écrivent sans majuscule.
? Comment écrit-on 80 en lettres ? | quatre-vingts | quatre-vingt | quatre-vingts-zéro | quatres-vingt | « Vingt » prend un s car il est multiplié et termine le nombre.
? Comment écrit-on 200 et 210 en lettres ? | deux cents, deux cent dix | deux cent, deux cents dix | deux cents, deux cents dix | deux cent, deux cent dix | « Cent » perd son s s'il est suivi d'un autre nombre.
? Par quoi remplacer « supporter un projet » ? | soutenir un projet | porter un projet sur soi | subir un projet | souffrir un projet | « Supporter » au sens de soutenir est un anglicisme.
? Que veut dire « éventuellement » en français ? | peut-être, le cas échéant | finalement | immédiatement | certainement | L'anglais « eventually » veut dire « finalement ».
? Quelle tournure est correcte ? | postuler à un poste | appliquer pour un poste | faire application pour un poste | appliquer à un poste | On dit aussi « poser sa candidature ».
? Quelle phrase avec « rester » est correcte ? | Il est resté au bureau. | Il a resté au bureau. | Il a rester au bureau. | Il est rester au bureau. | « Rester » se conjugue avec être.
? Laquelle de ces expressions n'est pas un pléonasme ? | prévoir une réunion | prévoir à l'avance | monter en haut | collaborer ensemble | Les trois autres répètent la même idée.
? Complétez : « ... à votre demande, elle est acceptée. » | Quant | Quand | Qu'en | Quent | « Quant à » signifie « en ce qui concerne ».

## a6 | Au téléphone et à l'accueil | A
Les formules de l'oral professionnel.
@notes
- **Parlez clairement, un peu plus lentement que d'habitude,** et souriez : cela s'entend.
- **Décrocher :** « NuLekol, bonjour, Priya à l'appareil. Que puis-je faire pour vous ? » On ne dit pas « Allô ? Oui ? C'est qui ? »
- **Appeler :** « Bonjour Madame, Kevin Li de la société ABC. Pourrais-je parler à Madame Ramsamy, s'il vous plaît ? » « Je vous appelle au sujet du devis envoyé lundi. »
- **Demander l'identité :** « C'est de la part de qui, s'il vous plaît ? » ou « Puis-je avoir votre nom ? » (et non « Vous êtes qui ? »).
- **Faire patienter :** « Un instant, je vous prie. » « Ne quittez pas, je vous la passe. » « Puis-je vous mettre en attente un moment ? »
- **La personne est absente :** « Je regrette, Madame Ramsamy est en réunion. Souhaitez-vous lui laisser un message ? » « Puis-je lui demander de vous rappeler ? »
- **Prendre un message :** nom, société, numéro, objet, date et heure. « Pourriez-vous épeler votre nom, s'il vous plaît ? » « Je répète : le 5 2 5 4, 12 34. » Relisez le message à l'interlocuteur.
- **Quand on ne comprend pas :** « Excusez-moi, pourriez-vous répéter, s'il vous plaît ? » « Pourriez-vous parler un peu plus lentement ? » « Si je comprends bien, vous souhaitez... »
- **Terminer :** « Je vous remercie de votre appel. Bonne journée, au revoir. » Résumez ce qui a été convenu.
- **À l'accueil :** regardez le visiteur, saluez-le tout de suite : « Bonjour Monsieur, bienvenue. Avez-vous rendez-vous ? » « Je préviens Monsieur Li de votre arrivée. Je vous en prie, asseyez-vous. »
- **Les mots qui apaisent :** « Je comprends. » « Je m'en occupe tout de suite. » « Je vous prie de nous excuser pour ce désagrément. »
- **Les mots à éviter :** « Je ne sais pas » (dites « Je me renseigne »), « Ce n'est pas mon service » (dites « Je vous mets en relation avec la personne compétente »), « Il faut que vous... » (dites « Je vous invite à... »), « Pas de problème » (dites « Avec plaisir » ou « Bien sûr »).
- **La messagerie vocale :** nom, société, objet, numéro répété deux fois, lentement.
- **Passer du kreol ou de l'anglais au français** selon l'interlocuteur est une force : suivez la langue du client.
- **À vous :** enregistrez-vous en train de décrocher et de prendre un message. Écoutez, puis améliorez un point.
@q
? Quelle est la meilleure façon de décrocher ? | NuLekol, bonjour, Priya à l'appareil. | Allô ? | Oui, c'est qui ? Vous voulez quoi ? | Parlez. | On donne le nom de l'organisation, un salut et son prénom.
? Comment demander l'identité de l'appelant ? | C'est de la part de qui, s'il vous plaît ? | Vous êtes qui ? | C'est qui là au bout du fil, s'il vous plaît ? | Ton nom ? | La formule est polie et habituelle.
? Comment faire patienter un appelant ? | Ne quittez pas, je vous la passe. | Attends. | Bougez pas. | Deux secondes, hein, je regarde si elle est là. | On peut aussi dire « Un instant, je vous prie ».
? La personne demandée est absente. Que dites-vous ? | Souhaitez-vous lui laisser un message ? | Elle n'est pas là, rappelez. | Je ne sais pas où elle est. | Ce n'est pas mon problème, voyez avec elle. | Proposez toujours une solution.
? Que faut-il noter en prenant un message ? | Le nom, le numéro, l'objet, la date et l'heure | Seulement le prénom | La couleur de la voix | Rien, on s'en souviendra bien assez jusqu'à son retour | Relisez le message à l'interlocuteur.
? Que dire quand on n'a pas compris ? | Excusez-moi, pourriez-vous répéter, s'il vous plaît ? | Quoi ? | Hein ? | Oui, oui, d'accord, pas de souci, c'est bien noté comme ça. | Ne faites jamais semblant d'avoir compris.
? Par quoi remplacer « Je ne sais pas » ? | Je me renseigne et je vous rappelle. | Aucune idée. | Ce n'est pas mon service. | Demandez à quelqu'un d'autre, moi je ne m'en occupe pas. | Le client attend une solution.
? Comment accueillir un visiteur ? | Bonjour Monsieur, bienvenue. Avez-vous rendez-vous ? | C'est pour quoi ? | Oui ? | Attendez là-bas, quelqu'un finira par venir vous chercher. | Saluez tout de suite, en regardant la personne.
? Que laisse-t-on sur une messagerie vocale ? | Son nom, sa société, l'objet et son numéro répété | Seulement « Rappelez-moi » | Un long récit de cinq minutes avec tous les détails du dossier | Rien : on raccroche | Parlez lentement.
? Comment terminer un appel ? | Je vous remercie de votre appel. Bonne journée, au revoir. | Bon, c'est tout. | Allez, salut. | On raccroche sans rien dire dès que l'on a noté ce qu'il fallait. | Résumez aussi ce qui a été convenu.

## a7 | Réunions, comptes rendus et présentations | A
Prendre la parole et rendre compte en français.
@notes
- **L'ordre du jour** annonce les points à traiter. La **convocation** donne la date, l'heure, le lieu et l'ordre du jour.
- **Ouvrir la réunion :** « Bonjour à tous. Nous pouvons commencer. » « L'objet de cette réunion est de... » « Nous avons trois points à l'ordre du jour. »
- **Donner son avis :** « À mon avis... », « Il me semble que... », « Du point de vue financier... »
- **Approuver :** « Je suis d'accord avec Sanjay. » « Je partage cet avis. » **Nuancer ou s'opposer avec tact :** « Je comprends votre point de vue, mais... », « Je ne suis pas tout à fait de cet avis, car... », « Pourrions-nous envisager une autre solution ? »
- **Intervenir :** « Puis-je ajouter quelque chose ? » « Permettez-moi de terminer. »
- **Conduire :** « Passons au point suivant. » « Pour résumer, nous avons décidé de... » « Qui se charge de cette action, et pour quand ? »
- **Le compte rendu** résume fidèlement la réunion : titre, date, lieu, présents, absents excusés, puis pour chaque point un résumé bref, la **décision**, et l'**action** avec un responsable et une échéance. Il se termine par la date de la prochaine réunion.
- **Le procès-verbal (PV)** est plus formel : il est approuvé et signé, et il fait foi (assemblées, conseils).
- **Le style du compte rendu :** neutre, à la troisième personne, au présent ou au passé composé. « Le comité **approuve** le budget. » « M. Li **a présenté** les résultats. » Pas de « on a dit que », pas de commentaires personnels.
- **Le discours rapporté :** « Le directeur **indique que** les ventes **ont** augmenté. » Verbes utiles : *annoncer, préciser, rappeler, proposer, souligner, demander*.
- **Le tableau des actions** (action, responsable, échéance) est la partie la plus lue.
- **Présenter :** *Introduction :* « Bonjour à tous. Je vais vous présenter... » « Mon exposé comporte trois parties. » *Transitions :* « Tout d'abord... Ensuite... Enfin... », « Passons maintenant à... », « Comme vous le voyez sur ce graphique... » *Conclusion :* « En conclusion... », « Je vous remercie de votre attention. Avez-vous des questions ? »
- **Les diapositives :** peu de mots, gros caractères, une idée par diapositive. On ne les lit pas à voix haute.
- **Répondre aux questions :** « C'est une bonne question. » « Je n'ai pas ce chiffre sous la main, je vous l'envoie cet après-midi. »
- **À vous :** rédigez le compte rendu, en huit lignes, d'une courte réunion d'équipe, avec un tableau de deux actions.
@q
? Qu'annonce l'ordre du jour ? | Les points à traiter pendant la réunion | Le menu du déjeuner | La liste des absents | Le salaire des participants et leur ancienneté | Il est envoyé avec la convocation.
? Quelle phrase sert à donner son avis ? | Il me semble que nous devrions attendre. | Passons au point suivant. | Qui se charge de cette action ? | La séance est levée, je vous remercie de votre présence. | « À mon avis » convient aussi.
? Comment s'opposer avec tact ? | Je comprends votre point de vue, mais je ne suis pas tout à fait de cet avis. | Vous avez tort. | C'est n'importe quoi, et tout le monde ici le sait très bien, d'ailleurs. | Non. | On reconnaît d'abord l'avis de l'autre.
? Que doit indiquer le compte rendu pour chaque point ? | La décision et l'action, avec un responsable et une échéance | Chaque mot prononcé par chacun, dans l'ordre, du début à la fin | L'avis personnel du rédacteur | La durée des pauses | Ce n'est pas une transcription.
? Quelle phrase convient dans un compte rendu ? | Le comité approuve le budget. | On a tous dit oui pour le budget ! | Moi, je trouve que le budget est bien. | Budget : OK, super. | Le style est neutre, à la troisième personne.
? Quelle est la différence entre un procès-verbal et un compte rendu ? | Le procès-verbal est approuvé et signé : il fait foi | Le procès-verbal est toujours oral | Le compte rendu est réservé aux tribunaux | Il n'y en a aucune | Le PV est le document officiel des assemblées et des conseils.
? Quelle phrase est une transition de présentation ? | Passons maintenant à la deuxième partie. | Euh, voilà, quoi. | J'espère que ce n'est pas trop ennuyeux. | J'ai oublié mes notes. | Les transitions guident l'auditoire.
? Que dire si l'on ne connaît pas la réponse à une question ? | Je n'ai pas ce chiffre sous la main, je vous l'envoie cet après-midi. | J'invente un chiffre. | C'est une mauvaise question. | Rien, et l'on quitte la salle avant la question suivante, sans un mot. | On n'invente jamais.
? Quel verbe introduit le discours rapporté ? | préciser que | courir | manger | dormir | « Annoncer », « rappeler » et « souligner » aussi.
? Comment conclure une présentation ? | Je vous remercie de votre attention. Avez-vous des questions ? | Bon, j'ai fini. | C'est tout ce que j'ai, je n'ai pas eu le temps d'en préparer davantage. | Voilà voilà. | On remercie et on ouvre la discussion.

## a8 | Le service au client par écrit, et la relecture | A
Réclamations, refus, relances, excuses, et la vérification avant l'envoi.
@notes
- **Répondre à une réclamation :** 1. remercier et accuser réception (« Nous avons bien reçu votre message du 3 mai et vous remercions de nous avoir informés. »). 2. montrer que l'on a compris. 3. présenter des excuses si l'erreur vient de nous (« Nous vous prions d'accepter nos excuses pour ce retard. »). 4. expliquer brièvement, sans chercher d'excuses. 5. dire ce qui va être fait et quand. 6. donner le nom d'un interlocuteur.
- **Formuler de façon positive :** « Votre commande sera livrée mardi » (et non « Nous ne pouvons pas livrer avant mardi »). « Afin de traiter votre dossier, merci de nous envoyer... » (et non « Votre dossier est incomplet, vous n'avez pas envoyé... »).
- **Éviter les mots qui accusent :** « vous avez oublié », « vous prétendez », « vous devez », « comme je vous l'ai déjà dit ».
- **Refuser avec tact :** remercier, dire non clairement avec une raison brève, proposer autre chose. « Nous vous remercions de votre demande. Nous sommes au regret de ne pouvoir y donner une suite favorable, car... Nous pouvons toutefois vous proposer... »
- **Annoncer une mauvaise nouvelle :** « Nous sommes au regret de vous informer que... », « Malheureusement, ... ».
- **Relancer un paiement :** première relance aimable (« Sauf erreur de notre part, la facture 2041, échue le 15 avril, reste impayée. »), deuxième plus ferme avec une date, troisième qui annonce la suite (mise en demeure). Toujours polie.
- **« Sauf erreur ou omission de notre part »** est une précaution utile : le client a peut-être déjà payé.
- **Remercier :** « Nous vous remercions de votre confiance. » « Merci de votre compréhension. » On dit « remercier **de** » ou « **pour** » devant un nom, et « remercier **de** » devant un verbe : « Je vous remercie **d'avoir** répondu. »
- **Les messageries (WhatsApp, chat) :** plus court, mais toujours « Bonjour », le vouvoiement avec les clients, des phrases complètes et pas d'abréviations (« svp », « bjr », « stp »).
- **Relire en trois passes :** 1. le fond (le but est-il clair, manque-t-il quelque chose ?). 2. la forme (plan, ton, phrases courtes). 3. la langue (orthographe, accords, ponctuation, noms, chiffres, dates).
- **Astuces de relecture :** lire à voix haute, lire lentement, commencer par la fin, vérifier les pièces jointes, faire relire par un collègue.
- **Points à vérifier en priorité :** le nom et le titre du destinataire, les montants, les dates, l'objet.
- **Pour progresser :** lisez chaque jour un article en français, notez les formules utiles, consultez un dictionnaire et un guide de conjugaison en cas de doute.
- **À vous :** répondez en six lignes à un client qui se plaint d'une livraison en retard de trois jours.
@q
? Par quoi commence la réponse à une réclamation ? | Par un remerciement et un accusé de réception | Par une explication sur les torts du client | Par la liste de vos autres produits et de vos prix | Par une demande de paiement | On montre ensuite que l'on a compris.
? Quelle formulation est positive ? | Votre commande sera livrée mardi. | Nous ne pouvons pas livrer avant mardi. | Impossible de livrer avant mardi. | Vous n'aurez rien avant mardi. | Elle dit ce qui sera fait.
? Quelle phrase évite d'accuser le client ? | Afin de traiter votre dossier, merci de nous envoyer le formulaire. | Vous avez oublié d'envoyer le formulaire. | Vous prétendez avoir envoyé le formulaire. | Comme je vous l'ai déjà dit, il manque le formulaire. | Elle indique ce qu'il faut faire.
? Quelle formule annonce un refus avec tact ? | Nous sommes au regret de ne pouvoir donner une suite favorable à votre demande. | C'est non. | Votre demande est refusée, point. | Impossible, n'insistez pas, notre décision est prise et elle ne changera pas. | On donne ensuite une raison et une autre proposition.
? Pourquoi écrire « sauf erreur de notre part » dans une relance ? | Le client a peut-être déjà payé | Pour avouer une faute | Pour annuler la facture | Pour allonger la lettre d'une ligne de plus | C'est une précaution courtoise.
? Quelle phrase de remerciement est correcte ? | Je vous remercie d'avoir répondu rapidement. | Je vous remercie pour avoir répondu rapidement. | Je vous remercie à avoir répondu rapidement. | Je vous remercie que vous avez répondu rapidement. | Devant un verbe, on emploie « remercier de ».
? Quel message convient à un client sur une messagerie ? | Bonjour Madame, votre colis est prêt. Vous pouvez passer dès demain. | bjr colis pret passé 2m1 | Colis OK. | Slt, c bon pr le colis, vs pouvé passé kan vs voulé dè 2m1 matin | Court, mais poli et en phrases complètes.
? Que vérifie-t-on dans la troisième passe de relecture ? | L'orthographe, les accords, les noms et les chiffres | Le but du message | Le plan général | Le choix du destinataire et du moment de l'envoi | Le fond et la forme viennent avant.
? Quelle est une bonne astuce de relecture ? | Lire le texte à voix haute | Lire le plus vite possible | Ne relire que la première ligne | Se fier uniquement au correcteur | L'oreille entend ce que l'œil ne voit plus.
? Comment présenter des excuses ? | Nous vous prions d'accepter nos excuses pour ce retard. | On s'excuse, mais ce n'est pas notre faute. | Désolé, ça arrive. | Nous nous excusons pour tout désagrément éventuel. | Elles sont sincères et précises.
`;
