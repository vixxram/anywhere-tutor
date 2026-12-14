// Seed content for the pilot: "Criminal Investigation and Arrest",
// from the coach's Criminal Procedure study notes (sample module).
// The notes are the coach's copyright; this is a structured summary of them
// for the closed AI library. The tutor reviews and edits it in the app.

import type { SeedTopic } from "@/lib/types";

export const criminalInvestigation: SeedTopic = {
  slug: "criminal-investigation",
  course: "Criminal Procedure",
  title: "Criminal Investigation and Arrest",
  summary:
    "Why and how police investigate, the constitutional limits on arrest, arrest with and without a warrant, the rights of an arrested person, and the Judges' Rules on cautioning and questioning.",
  subtopics: [
    {
      title: "Purpose of investigation and what triggers a police enquiry",
      body: `The investigation of criminal offences is the first essential step in the administration of justice. Its purpose is to **gather evidence**, to **identify the presumed author(s) of the offence (the suspect)**, and to **present evidence before a court so that guilt or innocence may be decided**.

- Guilt or innocence can be determined only by a competent court, after a properly conducted trial at which the accused had all the guarantees necessary for his defence.
- The right to be presumed innocent until proved guilty is fundamental to a fair trial.

**What triggers a police enquiry?**

1. **A complaint (declaration).** Order 113 of the Police Standing Orders: a declaration must be entered in the Occurrence Book (OB); no declaration, however trifling, is to be refused. If police refuse, a declaration to that effect is made at the nearest police station. When recording a complaint of wounds and blows, the officer must note the apparent injuries.
2. **Information tending to disclose an offence.** Order 117 paragraph 4 of the Police Standing Orders: police can act although no member of the public has made a declaration; an entry is made in the OB.`,
    },
    {
      title: "Fairness of the police enquiry",
      body: `The most important and drastic police powers are **arrest** and **search and seizure**.

- Arrest restricts the **right to personal liberty** (section 5 of the Constitution).
- Search or seizure interferes with the **right to privacy** and the **right to protection against deprivation of property** (sections 9 and 8 of the Constitution).

These powers must be exercised only where **strictly necessary** and where **legal authority exists**. Section 10 of the Constitution guarantees a fair hearing, so the whole investigation must be conducted ethically and fairly.

- **Mamode v R (1991) MR 223**: the right to a fair trial under section 10 implies fair and impartial police inquiries into the allegations.
- **R v Amasimbi (1991) SCJ 210**: an unfair enquiry may be followed by a fair trial and vice versa; the two notions are distinct, and it would be wrong to say there cannot be a fair trial without a fair enquiry (otherwise entrapment cases could never lead to conviction).`,
    },
    {
      title: "Constitutional grounds for arrest",
      body: `Section 5(1) of the Constitution: no person shall be deprived of personal liberty **save as may be authorised by law**, including:

- (a) unfitness to plead, or execution of a sentence or order of a court for a criminal offence;
- (b) execution of a court order punishing contempt;
- (c) a court order to secure fulfilment of an obligation imposed by law;
- **(d) bringing him before a court in execution of a court order;**
- **(e) reasonable suspicion of having committed, or being about to commit, a criminal offence;**
- (f) a person under 18, for education or welfare;
- (g) preventing the spread of infectious or contagious disease;
- (h) a person of unsound mind or addicted to drugs or alcohol, for care, treatment or protection of the community;
- (i) preventing unlawful entry into Mauritius, or expulsion, extradition or lawful removal;
- **(j) reasonable suspicion of being likely to commit breaches of the peace;**
- **(k) an order of the Commissioner of Police, on reasonable suspicion of activities likely to cause a serious threat to public safety or public order.**

Deprivation of liberty is subject to judicial scrutiny: the rule is that a **warrant issued by a magistrate** is needed before arrest, with only a few legislative exceptions. Any arrested person must be brought **without undue delay before a court** (section 5(3) of the Constitution).`,
    },
    {
      title: "Arrest with a warrant",
      body: `District and Intermediate Courts (Criminal Jurisdiction) Act (DICCJA):

1. **s.4(1)(a)**: on a charge or complaint **on oath** that a person committed or is suspected of an offence **punishable otherwise than by a fine**, a Magistrate may issue a warrant of arrest.
2. **s.4(1)(b)**: instead, the Magistrate may issue a **summons**.
3. **s.33**: when issuing a warrant to search for stolen goods in premises, the Magistrate may also direct the arrest of the occupier or person having custody of the goods.
4. **s.6**: warrants may issue on public holidays; **s.5**: for offences committed in any district.
5. **s.7(2)**: the warrant states the offence shortly and names or describes the offender; **s.7(3)**: it remains in force until executed.
6. **s.9(1)**: executable by any police officer, in any district, any day, at any time.
7. **s.9(2)**: an officer may require any person's assistance to arrest a person charged with a crime or to suppress an affray.
8. **s.10**: the officer need not exhibit the warrant unless the arrested party requires it.
9. **s.12**: an officer may open any door or window of a dwelling house to execute the warrant, after notifying authority and purpose and demanding admittance.`,
    },
    {
      title: "Arrest without a warrant by a police officer",
      body: `- **DICCJA s.22**: where a private person may arrest; and on a **reasonable charge of a crime committed** or of dangerous wounds inflicted.
- **Criminal Code (Supplementary) Act s.30(1)**: idle and disorderly persons, rogues and vagabonds. Other specific powers: Protection from Domestic Violence Act s.13(2); Firearms Act 2006 s.41(3); Road Traffic Act ss.133(3) and 134(1).
- **Police Act s.12**: a person who **commits an offence within the officer's view** and whose name and address cannot be immediately ascertained; may be detained until identity is established.
- **DICCJA s.26**: any person who **assaults the officer in the execution of his duty**.
- **Police Act s.13F**: reason to suspect an offence that **will endanger public safety or public order**; may use necessary force.
- **DICCJA s.23(1)**: an officer not below **Assistant Superintendent**, with reasonable ground to suspect intent to commit a **breach of the peace**, or an act threatening public safety or order.
- **DICCJA s.25**: **between sunset and sunrise**, a person he has just cause to suspect of having committed or intending to commit a crime, or an idle or disorderly person disturbing the peace or loitering, unable to give a satisfactory account of himself.
- **Dangerous Drugs Act s.46**: police, forest or customs officers, for drug offences, where the person will abscond or name and address are unknown.`,
    },
    {
      title: "Arrest by a private person",
      body: `- **DICCJA s.16**: a private person who sees a **crime** committed or attempted, or a dangerous wound given, may immediately, or on fresh pursuit, arrest the offender **without warrant**. This illustrates paragraph 3(a) of the Introductory Notes to the **Judges' Rules**: citizens have a duty to help police discover and apprehend offenders.
- **DICCJA s.17**: the **owner of property**, his servant or authorised person, may arrest anyone found stealing it. **s.18(1)**: a person offered property reasonably suspected to be stolen may arrest the party offering it.
- **DICCJA s.20**: before arresting, the private person must **notify the cause of arrest** and require submission, except where the party is in the act of committing an offence or escapes on fresh pursuit.
- **DICCJA s.21**: he must take the arrested person **within the shortest possible time** before the nearest Magistrate, or deliver him to an officer.`,
    },
    {
      title: "Classification of offences",
      body: `Criminal Code:

- **s.4 Crimes**: punishable by penal servitude, or a fine exceeding 5,000 rupees.
- **s.5 Misdemeanours**: imprisonment exceeding 10 days, or a fine exceeding 5,000 rupees.
- **s.6 Contraventions**: imprisonment not exceeding 10 days, or a fine not exceeding 5,000 rupees.
- **s.11 Penal servitude**: for life or a minimum of three years; where no term is specified, the maximum is 30 years.
- **s.12 Imprisonment**: where no term is specified, more than 10 days and not more than 5 years.`,
    },
    {
      title: "What counts as an arrest",
      body: `An arrest occurs when a police officer (or private person) states that he is arresting, or uses force to restrain the individual from moving beyond the arrestor's control. **DICCJA s.9(3)**: an arrest is made by some **actual touching or confining of the body**.

**Alderson v Booth [1969] 2 QB 216**: an arrest is effected either by words making clear the arrestee is **no longer free to come and go**, or by **physically seizing or touching** him and telling him as soon as practicable that he is under arrest.

> **Test:** When by **words or conduct** a police officer makes it clear that he will, if necessary, use force to prevent the individual from going where he wants to go, an arrest has occurred.`,
    },
    {
      title: "Rights of an arrested or detained person",
      body: `**1. To be informed of the reasons, in a language he understands (s.5(2) Constitution).**
**Gordon Gentil v State (1995) SCJ 118**: on arrest without warrant the person must be told the reasons as soon as reasonably practicable; not necessary where they can be inferred from the circumstances (e.g. *en flagrant délit*) or the person makes it impossible to inform him. "No citizen ... can be subjected to an arrest ... if he is not informed of the reason for his arrest, unless ... the reason is patent to high heaven itself."

**2. Right to silence (s.10(7) Constitution and Judges' Rules).**
- **Ramdeen v R (1985) MR 125**: the right to silence, from arrest through trial, is fundamental and founded on the presumption of innocence; hence the caution before questioning.
- **R v Boyjoo (1991) MR 284**: the rule against self-incrimination applies at the enquiry stage; the accused must be told of his right of silence. Failure to caution may breach the voluntariness test and lead to exclusion of a confession.
- **Fullee v R (1992)**: courts may still, in appropriate cases, draw inferences from silence where an explanation would be expected.
- **DICCJA s.15(1)**: no inducement by threat or promise; the officer must inform the person of the cause of arrest and leave him free to speak or keep silent.

**3. Access to counsel and to be told of that right (s.5(3) Constitution).**
- **State v Coowar (1997) MR 123** (Full Bench): a constitutional right to be informed of the right to counsel.
- **A.G. of Trinidad and Tobago v Whiteman (1991) 2 WLR 1200**: the person must be informed in a way he understands; notices in the station are not enough.
- **Wadud v State (1999) MR 270**, approving **Mohamed (Allie) v State (PC, 1998)**: not every breach leads to exclusion of a confession; the breach is a cogent factor, but the judge balances the community's interest in evidence against the individual's.
- **R v Beegun (1988) MR 212**: where counsel was **deliberately** denied, a confession would most probably be inadmissible.

**4. To be brought without undue delay before a court (s.5(3) Constitution).**
Usually by a **provisional information**. **Gordon Gentil**: the court is told why the person is detained; it is not a formality, the court acts as arbiter between executive and citizen. **DPP v IOIB (1989) MR 110**: the provisional information brings detention under judicial control and decides bail; no plea and no trial take place on it.`,
    },
    {
      title: "The Judges' Rules and when to caution",
      body: `The Judges' Rules are **guidelines**, not law. **Rosin v R (1954) MR 23**, following **R v Voisin (1918) 13 Cr App Rep 89**: a statement obtained in breach is admissible if **voluntary**. But where a rule reflects a **constitutional right** (silence, self-incrimination, counsel), a breach may affect admissibility.

- **Rule I**: police may question anyone, suspected or not, while trying to discover whether or by whom an offence was committed, as long as he has not been charged or told he may be prosecuted.
- **Rule II**: once there are **reasonable grounds for suspecting** a person, he must be **cautioned** before further questions about the offence.
- **Rule III**: on charge (or being told he may be prosecuted) he is cautioned and asked if he has anything to say; further questions only exceptionally (to prevent harm or clear up ambiguity).

**R v Osbourne and Virtue [1973] 1 QB 678**: three stages: gathering information (no caution), the Rule II stage once there is the **beginning of a case** (caution), and the Rule III charge.

> **Test:** Administration of caution should not be delayed so as to interfere with or render nugatory the suspect's constitutional right to silence.

- **R v Hunt (1992) Crim LR 582**: officers who saw H putting a knife in his pocket in someone else's garden and found it on search had ample grounds and should have cautioned him.
- **State v Bundhun (2006) SCJ 254**: a cautioned suspect may still be asked a reasonable number of questions and his response (even silence) noted, but not oppressively. The right to silence does not prevent reasonable inferences from silence, and is exercised at the accused's risk once a prima facie case is established.`,
    },
  ],
  authorities: [
    { kind: "statute", name: "Constitution of Mauritius", citation: "ss.5, 8, 9, 10", note: "Liberty (s.5), property (s.8), privacy (s.9), fair hearing and silence (s.10)." },
    { kind: "statute", name: "District and Intermediate Courts (Criminal Jurisdiction) Act", citation: "ss.4-7, 9-10, 12, 15-18, 20-23, 25-26, 33", note: "Warrants, arrest without warrant, arrest by private persons." },
    { kind: "statute", name: "Police Act", citation: "ss.12, 13F", note: "Arrest of offender in view whose identity is unknown; public safety arrests." },
    { kind: "statute", name: "Criminal Code", citation: "ss.4, 5, 6, 11, 12", note: "Classification of offences and default punishments." },
    { kind: "statute", name: "Criminal Code (Supplementary) Act", citation: "s.30(1)", note: "Idle and disorderly persons, rogues and vagabonds." },
    { kind: "statute", name: "Dangerous Drugs Act", citation: "s.46", note: "Arrest without warrant for drug offences." },
    { kind: "statute", name: "Police Standing Orders", citation: "Orders 113 and 117(4)", note: "Recording declarations; police-initiated enquiries." },
    { kind: "statute", name: "Judges' Rules", citation: "Rules I-III; Introductory Note 3(a)", note: "Guidelines on questioning and caution." },
    { kind: "case", name: "Mamode v R", citation: "(1991) MR 223", note: "Fair trial implies fair and impartial police inquiries." },
    { kind: "case", name: "R v Amasimbi", citation: "(1991) SCJ 210", note: "Fair enquiry and fair trial are distinct notions." },
    { kind: "case", name: "Alderson v Booth", citation: "[1969] 2 QB 216", note: "What amounts to an arrest." },
    { kind: "case", name: "Gordon Gentil v State", citation: "(1995) SCJ 118", note: "Reasons for arrest; provisional information." },
    { kind: "case", name: "Ramdeen v R", citation: "(1985) MR 125", note: "Right to silence is fundamental." },
    { kind: "case", name: "R v Boyjoo", citation: "(1991) MR 284", note: "Caution at enquiry stage; voluntariness." },
    { kind: "case", name: "Fullee v R", citation: "(1992) MR 1 / [1992] SCJ 77", note: "Inferences from silence. The notes cite two different references; tutor to confirm." },
    { kind: "case", name: "State v Coowar", citation: "(1997) MR 123", note: "Right to be informed of access to counsel." },
    { kind: "case", name: "A.G. of Trinidad and Tobago v Whiteman", citation: "(1991) 2 WLR 1200", note: "Right must be conveyed so the person understands it." },
    { kind: "case", name: "Wadud v State", citation: "(1999) MR 270", note: "Breach of right to counsel: balancing, not automatic exclusion." },
    { kind: "case", name: "Mohamed (Allie) v State", citation: "(PC) The Times, 10 Dec 1998", note: "Balancing community and individual interests." },
    { kind: "case", name: "R v Beegun", citation: "(1988) MR 212", note: "Deliberate denial of counsel: confession likely inadmissible." },
    { kind: "case", name: "DPP v IOIB", citation: "(1989) MR 110", note: "Nature of a provisional information." },
    { kind: "case", name: "Rosin v R", citation: "(1954) MR 23", note: "Judges' Rules are not law; voluntary statement admissible." },
    { kind: "case", name: "R v Voisin", citation: "(1918) 13 Cr App Rep 89", note: "Judges' Rules are guidelines." },
    { kind: "case", name: "R v Osbourne and Virtue", citation: "[1973] 1 QB 678", note: "Three stages of investigation." },
    { kind: "case", name: "R v Hunt", citation: "(1992) Crim LR 582", note: "When the duty to caution arises." },
    { kind: "case", name: "State v Bundhun", citation: "(2006) SCJ 254", note: "Questioning after caution; inferences from silence." },
    { kind: "case", name: "Jannoo v The State", citation: "[2003] SCJ 30", note: "Cited in Bundhun on inferences from silence." },
    { kind: "case", name: "Andoo v R", citation: "[1989] MR 241", note: "Cited in Bundhun: silence at the accused's risk." },
    { kind: "case", name: "DPP v Bhaugeerutty", citation: "[2006] SCJ 158", note: "Cited in Bundhun: silence at the accused's risk." },
  ],
  questions: [
    {
      level: "recall",
      prompt: "Name four grounds in section 5(1) of the Constitution on which a person may lawfully be deprived of personal liberty.",
      outline: "Any four of s.5(1)(a)-(k), e.g. (d) bringing before a court in execution of a court order; (e) reasonable suspicion of having committed or being about to commit a criminal offence; (j) reasonable suspicion of being likely to commit breaches of the peace; (k) order of the Commissioner of Police on reasonable suspicion of activities seriously threatening public safety or order. All subject to 'save as may be authorised by law'.",
    },
    {
      level: "recall",
      prompt: "What is the test for when an arrest has occurred? Cite the statutory provision and the leading case.",
      outline: "DICCJA s.9(3): actual touching or confining of the body. Alderson v Booth [1969] 2 QB 216: words making clear the person is not free to go, or physical seizure plus telling him as soon as practicable. Test: by words or conduct the officer makes clear he will, if necessary, use force to prevent the person going where he wants.",
    },
    {
      level: "recall",
      prompt: "Distinguish a crime, a misdemeanour and a contravention under the Criminal Code.",
      outline: "Criminal Code s.4 crimes: penal servitude or fine > Rs 5,000. s.5 misdemeanours: imprisonment > 10 days or fine > Rs 5,000. s.6 contraventions: imprisonment ≤ 10 days or fine ≤ Rs 5,000. Mention ss.11-12 default terms.",
    },
    {
      level: "recall",
      prompt: "What is a provisional information and what is its purpose?",
      outline: "Means of bringing an arrested person before a court without undue delay (s.5(3) Constitution). Gordon Gentil (1995) SCJ 118: court informed of the reason for detention; court arbitrates between executive and citizen. DPP v IOIB (1989) MR 110: brings detention under judicial supervision, decides bail and length of detention; no plea, no trial.",
    },
    {
      level: "scenario",
      prompt: "A private security guard sees Ravi take a phone from a shop counter and walk out. The guard catches him in the car park, says nothing, and locks him in a back office for two hours before calling the police. Advise on the lawfulness of the guard's actions.",
      outline: "Power: DICCJA s.17 (owner's servant may arrest person found stealing) and s.16 (private person who sees a crime may arrest immediately or on fresh pursuit). Duty to notify cause of arrest before arresting, s.20, unless in the act or fresh pursuit; discuss whether exception applies. Duty under s.21 to take him within the shortest possible time to a Magistrate or deliver him to an officer: two hours' delay likely breaches s.21. Constitutional backdrop s.5(1)(e), s.5(3). Consequences: unlawful detention after lawful arrest.",
    },
    {
      level: "scenario",
      prompt: "Police arrest Leena at her home at 6 am on a warrant for a misdemeanour. She asks to see the warrant; the officer refuses and forces the back door when she does not open quickly. At the station she is not told she can call a lawyer. Advise Leena.",
      outline: "Warrant: DICCJA s.4(1)(a) offence punishable otherwise than by fine; s.9(1) executable any time; s.10 officer must exhibit the warrant if required by the party arrested: refusal is a breach. s.12 may open door/window only after notifying authority and purpose and demanding admittance. Reasons for arrest s.5(2), Gordon Gentil. Counsel: s.5(3), State v Coowar, Whiteman (informed so she understands); effect on any statement: Wadud / Mohamed (Allie) balancing, Beegun if deliberate.",
    },
    {
      level: "exam",
      prompt: "At 11 pm, officers see Ravi in a neighbour's yard slipping a knife into his pocket. They hold his arm, search him and find the knife, then question him at the station for three hours without a caution. He asks for a lawyer and is told 'later'. He confesses. Advise on the admissibility of the confession.",
      outline: "1. Arrest: when it occurred (DICCJA s.9(3); Alderson v Booth) - holding his arm. Power: DICCJA s.25 (sunset to sunrise, just cause to suspect) or Police Act s.12/s.13F; s.5(1)(e) Constitution. Reasons: s.5(2), Gordon Gentil.\n2. Caution: Judges' Rule II once reasonable grounds to suspect; R v Hunt (identical facts: should have cautioned); Osbourne and Virtue stages; caution must not be delayed so as to render the right to silence nugatory. Right to silence s.10(7), Ramdeen, Boyjoo: failure to caution may breach the voluntariness test.\n3. Judges' Rules status: Rosin v R, Voisin - guidelines, but breach of a rule that embodies a constitutional right goes to admissibility.\n4. Counsel: s.5(3), State v Coowar, Whiteman; 'later' may be a deliberate denial - Beegun (most probably inadmissible); otherwise Wadud / Mohamed (Allie) balancing.\n5. Conclusion: strong argument for exclusion; state the balancing and reach a clear conclusion.",
    },
  ],
  sampleSubmission: {
    studentName: "Demo student",
    questionIndex: 6,
    answer: `The issue is whether Ravi's confession is admissible.

First, Ravi was arrested when the officers held his arm, because under Alderson v Booth an arrest happens when a person is no longer free to go. The police could arrest him without a warrant because they had reasonable suspicion under section 5(1)(e) of the Constitution.

Second, Ravi asked for a lawyer and was told "later". Section 5(3) of the Constitution gives a right to consult a legal representative and State v Coowar says the police must inform him of this right. Here the police denied him access, which looks deliberate. In R v Beegun the court said that where access to counsel is deliberately denied a confession will most probably be inadmissible. However in Wadud v State the court said not every breach leads to exclusion and the judge must balance the interests.

Also in R v Smith (2001) the court held that any confession after 2 hours of questioning is automatically excluded.

Therefore the confession should probably be excluded.`,
  },
};
