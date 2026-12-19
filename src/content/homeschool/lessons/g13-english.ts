import type { HsLesson } from "../types";

// Grade 13 english: the full year, one lesson per unit of the year plan, in order.

export const g13English: HsLesson[] = [
  {
    id: "gp-comprehension",
    grade: 13,
    title: "Comprehension and application questions",
    summary: "Answering inference, vocabulary and application questions on a stimulus passage.",
    sections: [
      {
        title: "Question types",
        body: "- **Literal**: find and rephrase information. Use your own words.\n- **Inference**: what is implied. Support with evidence from the text.\n- **Vocabulary**: give a synonym that fits the context, in the same part of speech.\n- **Evaluation**: how convincing is the writer? Judge evidence and reasoning.\n- **Application**: *“How far do the writer's ideas apply to your own country?”*\n\nCheck the **marks**: they show how many points are expected."
      },
      {
        title: "The application question",
        body: "This is often worth the most marks. For each idea from the passage:\n1. **State** the writer's idea briefly.\n2. **Apply** it to your country with a **specific, accurate example**.\n3. **Evaluate**: does it apply fully, partly, or not at all, and why?\n\n*The writer argues that young people are leaving rural areas. This applies partly to Mauritius: many young people move to towns such as Ebène for office jobs, but because the island is small, many commute rather than move away from their villages.*\n\nCover several ideas, and give a short overall judgement at the end."
      }
    ],
    facts: [
      {
        name: "Application questions",
        note: "State the writer's idea, apply it with a local example, evaluate how far it fits."
      },
      {
        name: "Vocabulary questions",
        note: "Give a synonym that fits the context and the same word class."
      },
      {
        name: "Marks",
        note: "The number of marks shows how many points to make."
      }
    ],
    quiz: [
      {
        q: "An inference question asks for:",
        options: [
          "a direct quotation",
          "what the text implies",
          "a definition",
          "your opinion only"
        ],
        answer: 1,
        why: "Inference means reading between the lines."
      },
      {
        q: "In an application answer you should:",
        options: [
          "only summarise the passage",
          "apply ideas to your country with examples and evaluate",
          "write a story",
          "avoid examples"
        ],
        answer: 1,
        why: "Apply, give examples, evaluate."
      },
      {
        q: "A vocabulary answer must:",
        options: [
          "be a long explanation",
          "fit the context and word class",
          "be in French",
          "repeat the word"
        ],
        answer: 1,
        why: "It should be able to replace the word."
      },
      {
        q: "A 4-mark question usually needs:",
        options: [
          "1 point",
          "about 4 points",
          "10 points",
          "no points"
        ],
        answer: 1,
        why: "Roughly one point per mark."
      }
    ],
    written: {
      prompt: "A writer claims: “Small island economies are too dependent on tourism and imports to be truly independent.” In about 250 words, explain how far this applies to Mauritius.",
      outline: "States the claim; applies with accurate examples (tourism's share of jobs/income, food and fuel imports, COVID-19 tourism shock) and counter-examples (diversification: financial services, ICT, manufacturing, ocean economy; trade agreements); evaluates degree; overall judgement."
    },
    cards: [
      [
        "Three steps for each application point",
        "State the idea, apply with an example, evaluate how far it fits."
      ],
      [
        "How to answer a literal question",
        "Find the information and rephrase it in your own words."
      ],
      [
        "Evaluation questions ask about ...",
        "How convincing the writer's evidence and reasoning are."
      ]
    ]
  },
  {
    id: "gp-advanced-argument",
    grade: 13,
    title: "Advanced argument: nuance and counter-argument",
    summary: "Moving beyond “for and against”: qualifying claims, setting criteria for judgement, handling the strongest counter-arguments and reaching a sustained, nuanced position.",
    sections: [
      {
        title: "Nuance: criteria, conditions and degree",
        body: "Top essays do not simply list points on each side; they **sustain a line of argument** and judge **how far** something is true.\n\n**Three tools for nuance:**\n\n1. **Criteria**: decide what *“better”*, *“successful”* or *“important”* means before judging. *Is tourism good for Mauritius?* depends on whether we judge by income, jobs, environment or culture, and the answer may differ for each.\n2. **Conditions**: say **when** a claim holds. *Social media strengthens democracy **when** users can find reliable information, but weakens it **when** false stories spread faster than corrections.*\n3. **Degree**: use a scale, not a yes/no. *largely*, *to a limited extent*, *only in the short term*, *for some groups but not others*.\n\n**Distinguish perspectives:** short term vs long term; individual vs society; rich vs poor countries; principle vs practice. *A ban on single-use plastic may be right in principle but hard to enforce in practice.*\n\n**Interrogate the question's assumptions.** *“Why do governments fail to tackle climate change?”* assumes they all fail. You may challenge this, but carefully, and still answer the question."
      },
      {
        title: "Handling counter-arguments",
        body: "Present the **strongest** version of the opposing view (the opposite of a straw man), then respond in one of three ways:\n\n| Response | How it works | Example signpost |\n|---|---|---|\n| **Rebut** | show the counter-argument is wrong or weak | *This argument overlooks…* |\n| **Concede and outweigh** | accept it is partly true but less important | *While this is valid, it is outweighed by…* |\n| **Qualify** | accept it, and adjust your thesis | *This suggests the benefit holds only when…* |\n\n*Example:* **Thesis:** compulsory national service would benefit young people. **Strong counter-argument:** it takes a year from education and careers and may be costly to run. **Response (concede and outweigh):** *These costs are real, yet a well-designed civilian scheme, focused on skills and community work, could build discipline and social mixing that schools struggle to provide; the case therefore rests on design rather than principle.*\n\n**Sustained argument:** each paragraph should move your thesis forward. Use signposts that show the **logic** between paragraphs: *More significantly…*, *Even if this is accepted…*, *It follows that…*. Your conclusion should read as the **result** of the argument, not a surprise."
      }
    ],
    facts: [
      {
        name: "Criteria for judgement",
        note: "Define what “better”, “successful” or “important” means before weighing arguments."
      },
      {
        name: "Conditions and degree",
        note: "Say when a claim holds and how far: largely, partly, only in the short term."
      },
      {
        name: "Three responses to a counter-argument",
        note: "Rebut it, concede and outweigh it, or qualify your thesis."
      },
      {
        name: "Steelman",
        note: "State the opposing view in its strongest form before answering it (the opposite of a straw man)."
      }
    ],
    quiz: [
      {
        q: "“While this is valid, it is outweighed by…” is an example of which response?",
        options: [
          "Rebuttal",
          "Qualification",
          "Concede and outweigh",
          "Straw man"
        ],
        answer: 2,
        why: "It accepts the point but argues something else matters more."
      },
      {
        q: "Which sentence shows a condition?",
        options: [
          "Remote work raises productivity when workers have quiet space and clear targets.",
          "Remote work is good.",
          "Remote work is bad.",
          "Many people work remotely."
        ],
        answer: 0,
        why: "It states when the claim holds."
      },
      {
        q: "Presenting an opposing view in its strongest form is called:",
        options: [
          "a straw man",
          "an ad hominem",
          "a false dilemma",
          "steelmanning"
        ],
        answer: 3,
        why: "A steelman is the strongest fair version of the other side."
      },
      {
        q: "Why set criteria before judging “Is tourism good for Mauritius?”",
        options: [
          "To make the essay longer",
          "Because the answer may differ for income, environment and culture",
          "Because examiners require a table",
          "To avoid giving examples"
        ],
        answer: 1,
        why: "Criteria make the judgement precise and allow nuance."
      }
    ],
    written: {
      prompt: "“Young people today have more opportunities than any previous generation.” How far do you agree? Write an introduction that sets out your criteria, then a paragraph that presents the strongest counter-argument to your thesis and responds to it using one of the three methods (rebut, concede and outweigh, qualify). Label the method.",
      outline: "Introduction defines 'opportunities' with explicit criteria (education, travel, technology, jobs, housing, social freedoms), and gives a qualified thesis using degree and conditions (e.g. more opportunities in education and access to information, fewer in affordable housing/secure jobs in some places; depends on country and income). Counter-argument paragraph states strongest opposing view fairly (steelman) with a specific example, responds clearly with the labelled method, and links back to the thesis. Formal, precise English."
    },
    cards: [
      [
        "Three tools for nuance",
        "Criteria, conditions, degree."
      ],
      [
        "Concede and outweigh",
        "Accept the counter-argument is partly true but show something else matters more."
      ],
      [
        "What is a sustained argument?",
        "Every paragraph moves the thesis forward and the conclusion follows from them."
      ],
      [
        "Four useful perspectives to compare",
        "Short vs long term; individual vs society; rich vs poor countries; principle vs practice."
      ]
    ]
  },
  {
    id: "gp-media",
    grade: 13,
    title: "Media, bias and persuasion",
    summary: "How news and online media select, frame and persuade; types of bias, misinformation and how to check claims; and the main essay debates about the media.",
    sections: [
      {
        title: "Bias, framing and persuasion",
        body: "No report includes everything; every choice shapes meaning.\n\n**Types of bias:**\n- **Selection**: which stories are covered at all.\n- **Omission**: leaving out facts or voices that would change the picture.\n- **Placement**: front page or buried; first item or last.\n- **Framing**: the angle and words chosen. *“Tax relief”* and *“tax cuts for the rich”* can describe the same policy.\n- **Source bias**: quoting only officials, or only critics.\n\n**Agenda-setting:** the media may not tell people what to think, but strongly influence **what they think about**.\n\n**Persuasive appeals (from Aristotle):**\n- **Ethos**: credibility (*“as a doctor with 20 years' experience…”*).\n- **Pathos**: emotion (images of suffering, fear, pride).\n- **Logos**: reasoning and evidence.\n\nOther techniques: loaded words, rhetorical questions, repetition, the bandwagon effect (*everyone is switching*), and selective statistics.\n\n**Misinformation** is false information shared without intent to deceive; **disinformation** is spread deliberately to mislead."
      },
      {
        title: "Checking claims and the essay debates",
        body: "**Checking a claim (lateral reading):** instead of reading one site deeply, open new tabs and ask what **other** reliable sources say about the claim and the publisher. Then:\n- trace the claim to its **original source**;\n- check the **date**: old photos often circulate as new;\n- look for **named** experts and data, not *“studies show”*;\n- be most careful with stories that make you angry: strong emotion spreads content fast.\n\n**Filter bubbles and echo chambers:** recommendation systems show us more of what we already click on, and online groups can reinforce shared views. How strong this effect is remains debated by researchers.\n\n**Essay debates, with both sides:**\n\n| Question | One view | Another view |\n|---|---|---|\n| Should social media be regulated? | Platforms spread harmful content and need rules like other industries | Regulation risks limiting free speech and giving governments too much power |\n| Has the internet improved journalism? | Anyone can report; more voices; instant access | Advertising income has shifted away from newspapers; local reporting has suffered |\n| Is a free press essential? | It holds power to account | Freedom also requires responsibility, accuracy and privacy limits |\n\nThe best essays judge **which kinds** of regulation or freedom, **for whom**, and **with what safeguards**."
      }
    ],
    facts: [
      {
        name: "Framing",
        note: "The angle and words chosen to present a story, which shape how readers understand it."
      },
      {
        name: "Agenda-setting",
        note: "Media influence over which issues the public thinks about."
      },
      {
        name: "Ethos, pathos, logos",
        note: "Appeals to credibility, emotion and reason."
      },
      {
        name: "Misinformation vs disinformation",
        note: "Misinformation is shared without intent to deceive; disinformation is deliberately misleading."
      },
      {
        name: "Lateral reading",
        note: "Checking a claim by seeing what other reliable sources say about it and its publisher."
      }
    ],
    quiz: [
      {
        q: "A news site never reports on one side's protests. This is mainly:",
        options: [
          "framing",
          "omission or selection bias",
          "logos",
          "agenda-setting by readers"
        ],
        answer: 1,
        why: "Leaving events out is selection or omission bias."
      },
      {
        q: "An advert shows a crying child to persuade donors. This is an appeal to:",
        options: [
          "logos",
          "ethos",
          "bandwagon",
          "pathos"
        ],
        answer: 3,
        why: "It works through emotion."
      },
      {
        q: "Someone shares a false story believing it is true. This is:",
        options: [
          "misinformation",
          "disinformation",
          "propaganda by definition",
          "satire"
        ],
        answer: 0,
        why: "There is no intention to deceive."
      },
      {
        q: "What is lateral reading?",
        options: [
          "Reading a page from left to right",
          "Reading only headlines",
          "Checking what other reliable sources say about a claim and its publisher",
          "Reading every comment under an article"
        ],
        answer: 2,
        why: "It tests a source against others rather than trusting it alone."
      }
    ],
    written: {
      prompt: "“Social media companies should be held responsible for the content their users post.” Discuss. Write a 450–550-word essay that presents both sides fairly and reaches a reasoned judgement.",
      outline: "Defines 'responsible' (legally liable? duty to remove harmful content?) and distinguishes types of content (illegal, harmful, merely offensive). For: scale and speed of spread; companies profit from engagement; recommendation systems amplify; examples of laws requiring removal of illegal content in some countries. Against: free speech concerns; over-removal; burden on small platforms; difficulty of judging truth; risk of governments abusing powers. Nuanced judgement (e.g. responsibility for illegal content and amplification, with transparency and appeal rights). Claims attributed; accurate examples; formal style."
    },
    cards: [
      [
        "Five types of media bias",
        "Selection, omission, placement, framing, source bias."
      ],
      [
        "Ethos, pathos, logos",
        "Credibility, emotion, reason."
      ],
      [
        "Four checks on a suspicious post",
        "Original source, date, named evidence, your own emotional reaction."
      ],
      [
        "Agenda-setting",
        "Media decide which issues people think about."
      ]
    ]
  },
  {
    id: "gp-ethics",
    grade: 13,
    title: "Essay themes: ethics and values",
    summary: "Four ways of reasoning about right and wrong, and how to apply them to common essay questions such as animal testing, privacy and wealth.",
    sections: [
      {
        title: "Four ethical approaches",
        body: "Ethics questions ask what is **right**, not just what is effective. Naming a **way of reasoning** makes your argument clearer.\n\n| Approach | Key question | Strength | Weakness |\n|---|---|---|---|\n| **Consequentialism** (e.g. utilitarianism) | Which action produces the best overall outcome? | practical, considers everyone affected | may justify harming a few for the many |\n| **Duty-based ethics** (deontology) | Which rules or duties must be respected? | protects individuals, e.g. never lie, never use people merely as means | rules can clash; rigid in emergencies |\n| **Rights-based** | Whose rights are at stake? | strong protection for the vulnerable | rights can conflict (privacy vs security) |\n| **Virtue ethics** | What would a good person (honest, fair, compassionate) do? | focuses on character | gives less precise answers |\n\n**Other useful ideas:**\n- **Moral relativism**: right and wrong vary by culture. **Universalism**: some values (such as banning torture) apply everywhere.\n- **Means and ends**: does a good goal justify any method?\n- **Consent**: has the person affected freely agreed?\n\nYou do not need to name philosophers; the reasoning matters more than the labels."
      },
      {
        title: "Applying the approaches",
        body: "**Animal testing for medicine.**\n- Consequentialist case for: tests have contributed to many medical advances that saved human lives.\n- Rights and welfare case against: animals can suffer and cannot consent.\n- Middle ground widely used in law: the **3Rs**: **Replace** animals where possible, **Reduce** the numbers, **Refine** methods to reduce suffering. Many places ban animal testing for cosmetics.\n\n**Privacy versus security.**\n- For more surveillance: it can help prevent crime and find missing people.\n- Against: it may chill free speech and be misused; innocent people lose privacy.\n- Judgement often turns on **safeguards**: independent oversight, time limits, clear legal rules.\n\n**Do the rich have a duty to give?**\n- Some argue that if we can prevent great suffering at small cost to ourselves, we should.\n- Others stress the right to keep what one has earned and value voluntary rather than required giving.\n- Questions to raise: duty or choice? Individuals, companies or governments?\n\n**Tip:** ethics essays reward **careful distinctions** (legal vs moral; cosmetics vs medicine; voluntary vs compulsory) and a **respectful tone** towards views you reject."
      }
    ],
    facts: [
      {
        name: "Consequentialism",
        note: "Judges actions by their outcomes; utilitarianism seeks the greatest good for the greatest number."
      },
      {
        name: "Deontology",
        note: "Judges actions by duties and rules, whatever the consequences."
      },
      {
        name: "Virtue ethics",
        note: "Asks what a person of good character would do."
      },
      {
        name: "The 3Rs",
        note: "Replace, Reduce, Refine: the widely used principles for animal research."
      }
    ],
    quiz: [
      {
        q: "“Lying is wrong even if it would produce a better result.” This reasoning is:",
        options: [
          "consequentialist",
          "relativist",
          "virtue-based only",
          "duty-based (deontological)"
        ],
        answer: 3,
        why: "It holds that a rule applies whatever the outcome."
      },
      {
        q: "What do the 3Rs stand for?",
        options: [
          "Respect, Rights, Rules",
          "Reduce, Reuse, Recycle",
          "Replace, Reduce, Refine",
          "Research, Review, Report"
        ],
        answer: 2,
        why: "They guide the humane use of animals in research."
      },
      {
        q: "“Some values, such as banning torture, apply in every culture.” This is:",
        options: [
          "moral relativism",
          "universalism",
          "utilitarianism",
          "virtue ethics"
        ],
        answer: 1,
        why: "Universalism holds that some values apply everywhere."
      },
      {
        q: "Which question would a virtue ethicist ask?",
        options: [
          "What would an honest, fair and compassionate person do?",
          "Which action produces the most happiness?",
          "What does the law say?",
          "What do most people want?"
        ],
        answer: 0,
        why: "Virtue ethics focuses on character."
      }
    ],
    written: {
      prompt: "“It is never right to break the law.” How far do you agree? In your answer, use at least two of the ethical approaches from this lesson and give specific examples.",
      outline: "Notes absolute word 'never'; distinguishes legal and moral. For obeying: rule of law protects everyone; democratic routes to change; consequentialist risk of disorder; duty to keep agreements. Against: unjust laws in history (e.g. laws enforcing racial segregation; peaceful civil disobedience by movements for civil rights and independence); emergencies (breaking a speed limit to reach hospital); conscience. Uses named approaches correctly (consequentialist, deontological, rights, virtue). Nuanced thesis (law should usually be obeyed; breaking it may be justified when the law is seriously unjust, peaceful means are exhausted, and consequences are accepted). Respectful tone."
    },
    cards: [
      [
        "Utilitarianism in one line",
        "The right action produces the greatest good for the greatest number."
      ],
      [
        "Main weakness of consequentialism",
        "It may justify harming a few for the benefit of many."
      ],
      [
        "Relativism vs universalism",
        "Relativism: morals vary by culture. Universalism: some values apply everywhere."
      ],
      [
        "Three distinctions that strengthen ethics essays",
        "Legal vs moral; voluntary vs compulsory; different purposes (e.g. medicine vs cosmetics)."
      ]
    ]
  },
  {
    id: "gp-global",
    grade: 13,
    title: "Essay themes: global issues",
    summary: "Globalisation, migration, global health and international cooperation: key ideas, balanced arguments and well-chosen examples.",
    sections: [
      {
        title: "Key ideas and examples",
        body: "**Globalisation** is the growing interconnection of the world's economies, cultures and peoples through trade, investment, travel, migration and communication.\n\n**International cooperation:**\n- The **United Nations** (founded 1945) and its agencies, such as the **World Health Organization**.\n- Regional bodies: the **African Union**, **SADC** and the **Indian Ocean Commission**, of which Mauritius is a member.\n- International courts: in 2019 the **International Court of Justice** gave an advisory opinion that the process by which the Chagos Archipelago was separated from Mauritius before independence was not lawful, a useful example of a small state using international law.\n\n**Key global issues:**\n- **Migration**: push factors (conflict, poverty, climate) and pull factors (jobs, safety, family). **Remittances** are money migrants send home.\n- **Global health**: the COVID-19 pandemic (declared in 2020) showed how quickly disease spreads and how unevenly vaccines were first distributed.\n- **Climate change**: the **Paris Agreement** (2015) aims to keep warming well below 2 °C.\n- **Aid vs trade**: whether poorer countries gain more from aid or from fairer access to markets.\n\n**Concepts:** **sovereignty** (a state's authority over its own affairs) and **interdependence** (countries relying on each other)."
      },
      {
        title: "Arguing both sides",
        body: "*Question: “International organisations have failed to solve the world's problems.” Discuss.*\n\n| Agree, at least partly | Disagree, at least partly |\n|---|---|\n| Major powers can block action, for example through the veto in the UN Security Council. | The WHO-led campaign helped eradicate smallpox, declared in 1980. |\n| Climate pledges have often fallen short of what scientists say is needed. | Global agreements cut the chemicals damaging the ozone layer, which is now slowly recovering. |\n| Organisations depend on funding and agreement from member states. | Small states gain a voice: Mauritius and other island nations have used UN forums to argue on climate and sovereignty. |\n| Conflicts continue despite peacekeeping efforts. | Peacekeeping, food aid and refugee agencies have saved many lives, even where conflicts persist. |\n\n**A nuanced thesis:** international organisations rarely *solve* problems alone, but they have succeeded where member states share an interest and agree; their failures often reflect members' choices more than the institutions themselves.\n\n**Tips:**\n- Avoid blaming or praising whole countries in sweeping terms; discuss specific **policies**.\n- Topics such as migration are politically sensitive: present the economic, humanitarian and security arguments fairly and attribute each view.\n- Use dates only when you are sure of them."
      }
    ],
    facts: [
      {
        name: "Globalisation",
        note: "Growing interconnection of economies, cultures and peoples through trade, travel, migration and communication."
      },
      {
        name: "Sovereignty and interdependence",
        note: "Sovereignty: a state's authority over its own affairs. Interdependence: countries relying on one another."
      },
      {
        name: "Paris Agreement (2015)",
        note: "International agreement aiming to keep global warming well below 2 °C."
      },
      {
        name: "Remittances",
        note: "Money that migrants send home to family."
      },
      {
        name: "Chagos advisory opinion (2019)",
        note: "The International Court of Justice found that the separation of the Chagos Archipelago from Mauritius before independence was not lawful."
      }
    ],
    quiz: [
      {
        q: "Money that migrants send to their families at home is called:",
        options: [
          "remittances",
          "tariffs",
          "aid",
          "sovereignty"
        ],
        answer: 0,
        why: "Remittances are transfers from migrants to their home countries."
      },
      {
        q: "Which international agreement aims to keep warming well below 2 °C?",
        options: [
          "The UN Charter",
          "The Paris Agreement",
          "The Geneva Conventions",
          "The Kyoto Treaty of 1945"
        ],
        answer: 1,
        why: "The Paris Agreement of 2015 set this goal."
      },
      {
        q: "Which is an example of a clear success of international cooperation?",
        options: [
          "The veto in the Security Council",
          "Unmet climate pledges",
          "The eradication of smallpox",
          "Continued conflicts"
        ],
        answer: 2,
        why: "Smallpox was declared eradicated in 1980 after a global vaccination campaign."
      },
      {
        q: "Conflict and poverty that drive people to leave a country are:",
        options: [
          "pull factors",
          "remittances",
          "interdependence",
          "push factors"
        ],
        answer: 3,
        why: "Push factors drive people away from where they live."
      }
    ],
    written: {
      prompt: "“Globalisation has benefited small island nations more than it has harmed them.” How far do you agree? Write a 450–550-word essay using specific examples, at least one from Mauritius or the Indian Ocean region.",
      outline: "Defines globalisation and 'small island nations'. Benefits: export markets (textiles, sugar, seafood), tourism, foreign investment, financial and ICT services, access to technology and education, diaspora links and remittances. Harms or risks: dependence on imports of food and fuel; exposure to global shocks (tourism collapse in 2020); loss of preferential trade terms; cultural change; environmental pressure. Evaluation by criteria (income, resilience, culture); qualified thesis (benefits outweigh harms where diversification and regulation reduce vulnerability). Accurate examples; balanced; conclusion weighs."
    },
    cards: [
      [
        "Define interdependence",
        "Countries relying on one another for trade, security and resources."
      ],
      [
        "Year smallpox was declared eradicated",
        "1980."
      ],
      [
        "Push vs pull factors",
        "Push drive people away; pull attract them to a new place."
      ],
      [
        "Regional body linking Mauritius and neighbouring islands",
        "The Indian Ocean Commission."
      ]
    ]
  },
  {
    id: "gp-arts",
    grade: 13,
    title: "Essay themes: arts, sport and leisure",
    summary: "The value of the arts, public funding, heritage, the business of sport and changing leisure habits, with balanced arguments and local examples.",
    sections: [
      {
        title: "Arts and heritage",
        body: "**Why do the arts matter?** Common arguments:\n- **Intrinsic value**: art is worthwhile for its own sake, for beauty, meaning and enjoyment.\n- **Instrumental value**: it brings measurable benefits: tourism, jobs, wellbeing, education, national identity.\n\n**Funding debate:**\n\n| Public funding of the arts | Leave it to the market and donors |\n|---|---|\n| Some valuable art would not survive commercially (traditional music, poetry). | Taxes are needed for health and education first. |\n| Access for all, not just those who can pay. | Officials should not decide which art is “good”. |\n| Heritage is shared and must be protected. | Popular art thrives without subsidy. |\n\n**Heritage examples from Mauritius:**\n- **Aapravasi Ghat** in Port Louis, where indentured labourers arrived, and **Le Morne Cultural Landscape**, linked to the memory of escaped slaves (maroons), are UNESCO **World Heritage Sites**.\n- **Sega** and Bhojpuri **geet-gawai** are on UNESCO's list of **intangible cultural heritage**.\n\n**Censorship:** when, if ever, should art be restricted? Arguments involve freedom of expression, protection of children, and offence to religious or cultural groups. Distinguish **age ratings** (which inform) from **bans** (which prevent)."
      },
      {
        title: "Sport and leisure",
        body: "**Sport as business:** broadcasting rights, sponsorship and transfer fees bring money that funds stadiums and youth programmes, but critics argue they raise ticket prices and widen the gap between rich and poor clubs.\n\n**Hosting major events:**\n- **For**: infrastructure, tourism, national pride, inspiration for young athletes. Mauritius hosted the **Indian Ocean Island Games** in 2019.\n- **Against**: high costs, venues left unused, money diverted from everyday needs.\n\n**Other debates:**\n- **Doping**: unfair, dangerous, and damaging to trust; testing is costly and never perfect.\n- **Sport and identity**: national teams can unite diverse societies.\n- **Women's sport**: growing audiences and investment, but pay and media coverage still often lag behind men's.\n\n**Leisure:** people have more entertainment options than ever, especially on screens. Debates include whether screen leisure crowds out physical activity and face-to-face contact, and whether leisure time is shrinking for workers who are always reachable by phone.\n\n**Approach:** distinguish **elite** from **grassroots** sport and **traditional** from **commercial** arts; a claim true of one is often false of the other."
      }
    ],
    facts: [
      {
        name: "Intrinsic vs instrumental value",
        note: "Intrinsic: valuable for its own sake. Instrumental: valuable for its benefits, such as jobs or tourism."
      },
      {
        name: "World Heritage Sites in Mauritius",
        note: "Aapravasi Ghat (Port Louis) and Le Morne Cultural Landscape."
      },
      {
        name: "Intangible cultural heritage",
        note: "Living traditions such as music and dance; sega and geet-gawai are on UNESCO's list."
      },
      {
        name: "Elite vs grassroots",
        note: "Distinguish professional, commercial sport from community and amateur sport."
      }
    ],
    quiz: [
      {
        q: "“Music should be funded because it brings tourists.” This argues from:",
        options: [
          "intrinsic value",
          "censorship",
          "instrumental value",
          "doping"
        ],
        answer: 2,
        why: "It values art for its practical benefits."
      },
      {
        q: "Which is a UNESCO World Heritage Site in Mauritius?",
        options: [
          "Grand Bassin",
          "Caudan Waterfront",
          "Ebène Cybercity",
          "Le Morne Cultural Landscape"
        ],
        answer: 3,
        why: "Le Morne and Aapravasi Ghat are the two World Heritage Sites."
      },
      {
        q: "A film is given an age rating rather than banned. This mainly:",
        options: [
          "informs viewers while allowing the film to be shown",
          "prevents everyone from seeing it",
          "funds the film",
          "is a form of doping control"
        ],
        answer: 0,
        why: "Ratings inform; bans prevent."
      },
      {
        q: "Which is an argument against hosting a major sporting event?",
        options: [
          "National pride",
          "Venues may be left unused after the event",
          "More tourists",
          "New transport links"
        ],
        answer: 1,
        why: "Unused venues represent wasted public money."
      }
    ],
    written: {
      prompt: "“Governments should spend public money on sport and the arts only when there is nothing more urgent to fund.” Discuss. Write a full essay plan with criteria, a thesis and five topic sentences with examples, then write the conclusion in full.",
      outline: "Notes that 'nothing more urgent' may never happen; sets criteria (public health, social cohesion, economy, access, heritage). For: health and education priorities; opportunity cost; markets/donors can fund popular events. Against: sport improves public health (reducing costs later); arts and heritage support tourism and identity (Aapravasi Ghat, Le Morne, sega); access for low-income families; small sums relative to budgets; grassroots vs elite distinction. Thesis: modest, targeted spending justified, especially for grassroots and heritage. Conclusion weighs, no new points."
    },
    cards: [
      [
        "Intrinsic value",
        "Worth for its own sake."
      ],
      [
        "Two UNESCO World Heritage Sites in Mauritius",
        "Aapravasi Ghat and Le Morne Cultural Landscape."
      ],
      [
        "Two arguments for hosting major events",
        "Infrastructure and tourism; national pride and inspiration."
      ],
      [
        "Why distinguish elite and grassroots sport?",
        "A claim about professional sport often does not apply to community sport."
      ]
    ]
  },
  {
    id: "gp-language-use",
    grade: 13,
    title: "Using language accurately and effectively",
    summary: "The grammar, punctuation and word-choice errors that cost marks most often in General Paper, and how to fix them.",
    sections: [
      {
        title: "Sentence errors",
        body: "**Comma splice:** two complete sentences joined only by a comma.\n- ✗ *Tourism creates jobs, many are seasonal.*\n- ✓ *Tourism creates jobs, **but** many are seasonal.* / *…jobs**;** many…* / *…jobs**.** Many…*\n\n**Fragment:** a sentence missing a main clause.\n- ✗ *Because prices rose sharply.*\n- ✓ *Families cut spending because prices rose sharply.*\n\n**Subject–verb agreement:** find the real subject.\n- ✗ *The number of tourists **have** increased.* ✓ *The number … **has** increased.*\n- ✗ *Each of the policies **are** costly.* ✓ *Each … **is** costly.*\n\n**Dangling modifier:** the opening phrase must describe the subject.\n- ✗ *Walking along the beach, the plastic was everywhere.* (The plastic was not walking.)\n- ✓ *Walking along the beach, we saw plastic everywhere.*\n\n**Parallel structure:** items in a list take the same form.\n- ✗ *The policy aims to reduce costs, improving services and more jobs.*\n- ✓ *…to reduce costs, improve services and create jobs.*\n\n**Tense consistency:** do not switch between past and present without reason."
      },
      {
        title: "Words and punctuation",
        body: "**Commonly confused words:**\n\n| Word | Use |\n|---|---|\n| **affect / effect** | *affect* is usually the verb; *effect* the noun |\n| **fewer / less** | *fewer* for countable (fewer cars); *less* for uncountable (less traffic) |\n| **its / it's** | *its* = belonging to it; *it's* = it is (avoid in formal writing) |\n| **principle / principal** | *principle* = a rule or belief; *principal* = main, or head of a school |\n| **economic / economical** | *economic* = about the economy; *economical* = not wasteful |\n| **imply / infer** | the writer implies; the reader infers |\n| **criterion / criteria; phenomenon / phenomena** | singular / plural |\n\n**Punctuation:**\n- **Semicolon**: joins two closely linked complete sentences.\n- **Colon**: introduces a list, explanation or example after a complete sentence.\n- **Apostrophes**: *the country's economy* (one), *the countries' leaders* (several); never in plain plurals (*the 1990s*, not *1990's*).\n- **Commas** after introductory phrases: *In many small islands, tourism…*\n\n**Effective, not just correct:** prefer precise verbs (*undermines*, *reinforces*, *exacerbates*) and make sure every word earns its place."
      }
    ],
    facts: [
      {
        name: "Comma splice",
        note: "Two complete sentences joined only by a comma; fix with a conjunction, semicolon or full stop."
      },
      {
        name: "Subject–verb agreement",
        note: "The verb agrees with the real subject: “The number of tourists has…”, “Each of them is…”."
      },
      {
        name: "Fewer vs less",
        note: "Fewer for countable nouns; less for uncountable nouns."
      },
      {
        name: "Affect vs effect",
        note: "Affect is usually the verb; effect is usually the noun."
      },
      {
        name: "Dangling modifier",
        note: "An opening phrase that does not describe the subject of the sentence."
      }
    ],
    quiz: [
      {
        q: "Which sentence is correct?",
        options: [
          "The number of cars have risen.",
          "The number of cars has risen.",
          "The number of cars are rising.",
          "The number of cars were rising."
        ],
        answer: 1,
        why: "The subject is “the number”, which is singular."
      },
      {
        q: "Choose the correct word: “There are ___ jobs in farming than before.”",
        options: [
          "fewer",
          "less",
          "lesser",
          "least"
        ],
        answer: 0,
        why: "Jobs are countable."
      },
      {
        q: "Which sentence contains a comma splice?",
        options: [
          "Prices rose, so families spent less.",
          "Prices rose; families spent less.",
          "Although prices rose, families spent the same.",
          "Prices rose, families spent less."
        ],
        answer: 3,
        why: "Two complete sentences are joined only by a comma."
      },
      {
        q: "Which sentence uses the apostrophe correctly?",
        options: [
          "The 1990's saw rapid growth.",
          "Its' economy grew.",
          "The country's economy grew quickly.",
          "The countries economy grew."
        ],
        answer: 2,
        why: "One country, so the apostrophe comes before the s."
      }
    ],
    written: {
      prompt: "Correct the eight errors in this paragraph and name the type of each: “Each of the new policies are designed to help families, however their effect on prices have been small. Less people can now afford housing. Looking at the data, the problem is getting worse. The government must improve schools, building hospitals and more jobs. Its a phenomena that affects the whole country's economy.”",
      outline: "1 'are' → 'is' (agreement, each). 2 comma before 'however' → semicolon (comma splice). 3 'have been' → 'has been' (agreement, effect). 4 'Less' → 'Fewer' (countable). 5 'Looking at the data, the problem…' → 'Looking at the data, we can see that the problem…' (dangling modifier). 6 'building hospitals and more jobs' → 'build hospitals and create jobs' (parallel structure). 7 'Its' → 'It is' (it's/its; formal register). 8 'a phenomena' → 'a phenomenon' (singular/plural). Each correction and type named."
    },
    cards: [
      [
        "Three ways to fix a comma splice",
        "Add a conjunction, use a semicolon, or start a new sentence."
      ],
      [
        "Imply vs infer",
        "The writer implies; the reader infers."
      ],
      [
        "Singular of criteria",
        "Criterion."
      ],
      [
        "When to use a colon",
        "After a complete sentence, to introduce a list, explanation or example."
      ]
    ]
  },
  {
    id: "gp-summary-a2",
    grade: 13,
    title: "Summary and response questions",
    summary: "How to select relevant points, rewrite them concisely in your own words within a word limit, and then respond critically to a writer's ideas.",
    sections: [
      {
        title: "Writing a summary",
        body: "A summary question asks you to **select** the relevant points from a passage and **express them concisely in your own words**, within a word limit.\n\n**Method:**\n1. Read the question carefully: **what exactly** must you summarise? (e.g. *the writer's reasons for opposing the new airport*, not everything about the airport).\n2. Read the passage and **underline** only the points that answer that question.\n3. List them in short notes; **merge** points that repeat the same idea.\n4. Write in **continuous prose**, in **your own words** as far as possible, without examples, quotations or your own opinions.\n5. Count the words and cut if you are over the limit.\n\n**Own words** means rewording the ideas, not swapping single words. Technical terms with no simple alternative may stay.\n\n| Passage | Summary point |\n|---|---|\n| *The construction would destroy wetlands that shelter migratory birds and filter run-off before it reaches the lagoon.* | *It would harm a wildlife habitat that also protects water quality.* |\n\n**Common errors:** including examples and figures, copying long phrases, adding opinion, missing points from late in the passage, and writing an introduction (*“This passage is about…”*)."
      },
      {
        title: "Responding to the writer",
        body: "Response questions ask you to **evaluate** or **apply** the writer's ideas: *How convincing is the writer's argument?* or *How far do you agree with the writer's views?*\n\n**For evaluation, judge:**\n- **Evidence**: is it specific, recent, from a reliable source, representative? Or is it anecdote?\n- **Reasoning**: does the conclusion follow? Look for fallacies, unsupported assumptions, and correlation presented as cause.\n- **Balance**: does the writer consider other views?\n- **Language**: is emotive language replacing argument?\n\n**For agreeing or disagreeing:**\n1. Pick **two or three** of the writer's key ideas.\n2. For each, briefly **state** it, then **respond**: agree, disagree or partly agree, with a reason and an example from your own knowledge.\n3. End with an **overall** judgement.\n\n*Example:* *The writer claims that new airports always bring prosperity. This is only partly convincing: although increased flights can help tourism, the writer relies on one successful airport and ignores the costs of under-used airports elsewhere, so the generalisation is hasty.*\n\nFollow the **mark allocation**: roughly one developed point for every two or three marks."
      }
    ],
    facts: [
      {
        name: "Summary",
        note: "Select only points relevant to the question and write them concisely in your own words within the word limit."
      },
      {
        name: "What to leave out of a summary",
        note: "Examples, figures, quotations, your own opinions and introductions."
      },
      {
        name: "Evaluating a writer",
        note: "Judge evidence, reasoning, balance and language."
      },
      {
        name: "Response structure",
        note: "State the writer's idea, respond with a reason and example, give an overall judgement."
      }
    ],
    quiz: [
      {
        q: "What should a summary NOT include?",
        options: [
          "Relevant main points",
          "Your own words",
          "Concise sentences",
          "Your own opinion of the writer"
        ],
        answer: 3,
        why: "A summary reports the writer's points, not your view."
      },
      {
        q: "The question asks for the writer's reasons against a new road. You should summarise:",
        options: [
          "everything in the passage",
          "only the reasons against the road",
          "the reasons for and against",
          "the examples the writer gives"
        ],
        answer: 1,
        why: "Only material that answers the exact question is relevant."
      },
      {
        q: "A writer supports a claim with one friend's experience. The best evaluation is:",
        options: [
          "the claim is proved",
          "the writer is rude",
          "the evidence is anecdotal and may not be representative",
          "the passage is too short"
        ],
        answer: 2,
        why: "One case is weak evidence for a general claim."
      },
      {
        q: "Writing in “your own words” means:",
        options: [
          "rewording the ideas as far as possible, keeping necessary technical terms",
          "replacing every single word with a synonym",
          "copying the key sentences",
          "adding new examples"
        ],
        answer: 0,
        why: "It shows you have understood the ideas."
      }
    ],
    written: {
      prompt: "Read this short passage: “Remote working has transformed office life. Workers save hours each week that were once lost to traffic, and many say they concentrate better at home. Companies can cut the cost of large offices. Yet some managers worry that new staff learn less without experienced colleagues nearby, and that teams lose the informal conversations that spark ideas. Not every job can be done from home, so the benefits are unevenly shared.” (a) In no more than 50 words, summarise the advantages and disadvantages of remote working given in the passage. (b) How far does the writer present a balanced view? (about 100 words)",
      outline: "(a) Points: saves commuting time; better concentration for many; lower office costs for employers; new staff learn less from colleagues; fewer informal exchanges of ideas; not all jobs can be done remotely, so benefits unequal. Own words, continuous prose, no opinion, within 50 words. (b) Largely balanced: gives benefits for workers and employers and drawbacks for learning, creativity and fairness; but evidence is general ('many say', 'some managers worry') with no data; mostly reports opinions; overall judgement."
    },
    cards: [
      [
        "Five steps for a summary",
        "Read the question, underline relevant points, note and merge, write in own words, count words."
      ],
      [
        "Four things to judge when evaluating a writer",
        "Evidence, reasoning, balance, language."
      ],
      [
        "Common summary error",
        "Including examples, figures or your own opinion."
      ],
      [
        "How many points for a 6-mark response?",
        "About two or three developed points."
      ]
    ]
  },
  {
    id: "gp-examples",
    grade: 13,
    title: "Building a bank of examples",
    summary: "How to collect, record and use accurate, versatile examples so that you can support arguments on any essay theme.",
    sections: [
      {
        title: "Collecting and recording examples",
        body: "Strong essays use **specific, accurate and varied** examples. Building a personal **bank** during the year means you will not run short in the exam.\n\n**Where to find them:** quality newspapers and news sites, documentaries, reports by international organisations, your other subjects (biology, economics, history), and local news.\n\n**Record each example on a card or in a table:**\n\n| Example | Key facts (check them) | Themes it can support |\n|---|---|---|\n| Wakashio oil spill, 2020 | ship ran aground off south-east Mauritius; oil damaged lagoon and mangroves; volunteers helped clean up | environment, disasters, community action, regulation of shipping |\n| ICJ advisory opinion on Chagos, 2019 | court found separation from Mauritius before independence not lawful | international law, small states, decolonisation |\n| COVID-19 pandemic, from 2020 | rapid vaccine development; schools closed; tourism collapsed | science, global cooperation, education, economy |\n| Paris Agreement, 2015 | aims to keep warming well below 2 °C | climate, cooperation |\n| Metro Express | light-rail line linking Port Louis with towns of the central plateau | transport, development, urban life |\n\n**Accuracy first:** note the source and date. If you cannot verify a detail, leave it out of your essay."
      },
      {
        title: "Using examples well",
        body: "**Choose versatile examples.** One well-understood example can serve many questions. The COVID-19 pandemic can support essays on science, government power, education, technology, globalisation and inequality.\n\n**Use a mix:**\n- **Local**: Mauritius and Rodrigues.\n- **Regional**: Africa and the Indian Ocean (Madagascar, Seychelles, Réunion, South Africa, India).\n- **Global**: other continents and international agreements.\n- **Historical**: lessons from the past (indenture and slavery, independence movements, past pandemics).\n\n**Integrate, do not narrate.** One or two sentences of facts, then explain **how** the example proves your point:\n\n> *The 2020 Wakashio spill shows that small island states are vulnerable to accidents they did not cause: a single ship damaged lagoons and fishing livelihoods along the south-east coast, suggesting stronger international rules on shipping routes would protect states that have little control over passing vessels.*\n\n**Avoid:**\n- invented statistics or vague sources (*“studies show”*);\n- the same example in every essay, stretched to fit;\n- examples that are only loosely related to the question;\n- one-sided use: also note the **limits** of an example (*one case may not represent all*)."
      }
    ],
    facts: [
      {
        name: "Good examples are",
        note: "Specific, accurate, varied (local, regional, global, historical) and explained, not narrated."
      },
      {
        name: "Example card",
        note: "Record the example, checked key facts, the source and date, and the themes it can support."
      },
      {
        name: "Versatile example",
        note: "One well-understood case that can support arguments in several themes."
      },
      {
        name: "Accuracy rule",
        note: "If you cannot verify a detail, leave it out."
      }
    ],
    quiz: [
      {
        q: "Which is the best way to use an example in a GP essay?",
        options: [
          "Give one or two sentences of facts, then explain how it supports the point",
          "Tell the full story in detail",
          "List it without comment",
          "Use the same example in every paragraph"
        ],
        answer: 0,
        why: "Examples must be integrated and analysed."
      },
      {
        q: "You cannot remember whether a figure is correct. You should:",
        options: [
          "guess a precise number",
          "write “studies show”",
          "leave the figure out and describe the trend",
          "change the topic"
        ],
        answer: 2,
        why: "Inaccurate figures damage credibility."
      },
      {
        q: "Which example is regional for a student in Mauritius?",
        options: [
          "A policy in Port Louis",
          "An event in Madagascar",
          "A law in Canada",
          "A treaty signed in Europe about Europe"
        ],
        answer: 1,
        why: "Madagascar is in the Indian Ocean region."
      },
      {
        q: "Why is the COVID-19 pandemic a versatile example?",
        options: [
          "It happened recently",
          "It is easy to spell",
          "Everyone agrees about it",
          "It can support essays on science, government, education, technology and globalisation"
        ],
        answer: 3,
        why: "It touches many essay themes."
      }
    ],
    written: {
      prompt: "Create ten example cards for your bank: at least three local (Mauritius or Rodrigues), three regional (Africa or the Indian Ocean) and three global. For each, give key checked facts, the source you used and at least two essay themes it supports. Then write one paragraph using two of them to answer: “Small countries have little influence in today's world.”",
      outline: "Ten cards with accurate, specific facts, sources and dates; correct balance of local, regional and global; themes plausible. Paragraph: clear topic sentence answering the question; two examples integrated (e.g. ICJ Chagos opinion 2019 as a small state using international law; small island states' role in climate negotiations), each explained and evaluated; link to question. No invented facts."
    },
    cards: [
      [
        "Four kinds of example to mix",
        "Local, regional, global, historical."
      ],
      [
        "What goes on an example card?",
        "Key checked facts, source and date, and the themes it supports."
      ],
      [
        "Integrate, not narrate means…",
        "Brief facts, then explain how they prove the point."
      ],
      [
        "One limit to note about any single example",
        "One case may not represent the general picture."
      ]
    ]
  },
  {
    id: "gp-timed-a2",
    grade: 13,
    title: "Timed essay practice",
    summary: "Exam-standard timed essays: interpreting harder question types, planning for a sustained argument, and assessing your work against the top band.",
    sections: [
      {
        title: "Reading the question precisely",
        body: "At A Level, many weaker essays fail not through poor writing but through **misreading** the question.\n\n| Question form | What it demands |\n|---|---|\n| *How far / To what extent…?* | a judgement of **degree**, with criteria |\n| *Discuss* | explore several views and reach a conclusion |\n| *Is X justified?* | weigh **reasons for** X against its costs or harms |\n| *Evaluate the claim that…* | judge how strong the claim is, and its limits |\n| *Should…?* | a recommendation, considering consequences and principles |\n| *Why…?* | explain causes, and weigh which matter most |\n\n**Watch for:**\n- **Absolute words** (*always, only, never, all*) and **comparatives** (*more than*, *better*): a comparative question needs **both** things compared.\n- **Scope words**: *in your society*, *today*, *young people*. If the question says *in your society*, examples must come mainly from Mauritius.\n- **Hidden assumptions**: *“Why has tourism become less important?”* assumes it has. Test the assumption briefly before answering.\n\nSpend the first minutes of planning **rewriting the question in your own words**: if you cannot, choose another."
      },
      {
        title: "Aiming for the top band",
        body: "Top-band essays typically show:\n- **sustained relevance**: every paragraph answers the exact question;\n- a **wide range** of accurate, well-chosen examples;\n- **perceptive** analysis and **evaluation**: criteria, conditions, the strongest counter-arguments;\n- a **cohesive** structure that builds to a clear judgement;\n- **accurate, fluent** English with precise vocabulary.\n\n**Same 75-minute plan, sharper use of it:**\n- Planning (10 min): choose your **criteria** and the order of paragraphs as a line of argument, not a list.\n- Writing (55 min): one main idea per paragraph; signpost the logic.\n- Checking (10 min): relevance of each topic sentence; agreement errors; conclusion matches thesis.\n\n**Self-assessment after each essay:** score yourself 1–5 on relevance, examples, analysis, structure and language, then compare with a parent's or tutor's marking. Repeat the essay question a week later and look for improvement in your weakest area.\n\n**Practice schedule for the final term:** two timed essays a fortnight across different themes, plus one 15-minute plan on a new question every other day."
      }
    ],
    facts: [
      {
        name: "How far / To what extent",
        note: "Demands a judgement of degree supported by criteria."
      },
      {
        name: "Comparative questions",
        note: "Questions with “more than” or “better” need both things compared."
      },
      {
        name: "Scope words",
        note: "Phrases such as “in your society” or “today” limit which examples are relevant."
      },
      {
        name: "Top-band features",
        note: "Sustained relevance, wide accurate examples, perceptive evaluation, cohesive structure, fluent accurate English."
      }
    ],
    quiz: [
      {
        q: "“Is the cost of space exploration justified?” This question mainly demands:",
        options: [
          "a history of space travel",
          "a list of planets",
          "weighing the reasons for space exploration against its costs",
          "a story about astronauts"
        ],
        answer: 2,
        why: "“Justified” requires weighing benefits against costs."
      },
      {
        q: "A question says “in your society”. Your examples should be:",
        options: [
          "only from other continents",
          "mainly from your own country",
          "historical only",
          "unnecessary"
        ],
        answer: 1,
        why: "Scope words limit which examples are relevant."
      },
      {
        q: "“Are cities better places for young people than rural areas?” What must you do?",
        options: [
          "Write only about cities",
          "Write only about young people in general",
          "Avoid giving a view",
          "Compare both cities and rural areas"
        ],
        answer: 3,
        why: "A comparative question needs both sides of the comparison."
      },
      {
        q: "Which feature is typical of a top-band essay?",
        options: [
          "Sustained relevance with perceptive evaluation",
          "Many examples with little explanation",
          "A summary conclusion",
          "Long narrative introductions"
        ],
        answer: 0,
        why: "Top-band essays stay relevant and evaluate perceptively."
      }
    ],
    written: {
      prompt: "Timed practice (75 minutes, 400–600 words). Choose ONE: (a) To what extent should the state decide what children learn? (b) “Tourism has become too important in your society.” How far do you agree? (c) Evaluate the claim that science can solve the problem of feeding the world. Then score yourself 1–5 on relevance, examples, analysis, structure and language.",
      outline: "Question correctly interpreted (degree for (a) and (b); judgement of claim's strength for (c)); (b) examples mainly Mauritian. Criteria set in introduction; qualified thesis. 4–5 paragraphs forming a line of argument with strongest counter-argument answered. Specific accurate examples (e.g. (a) national curriculum, home schooling, parents' rights; (b) tourism share of jobs, coastal development, diversification into other sectors, 2020 shock; (c) crop breeding, irrigation, food waste, distribution and poverty as non-scientific causes of hunger). Conclusion consistent. Fluent accurate English. Honest self-assessment."
    },
    cards: [
      [
        "“Discuss” demands…",
        "Exploring several views and reaching a conclusion."
      ],
      [
        "First planning step for a hard question",
        "Rewrite the question in your own words."
      ],
      [
        "Five areas for self-assessment",
        "Relevance, examples, analysis, structure, language."
      ],
      [
        "What to do with a hidden assumption",
        "Test it briefly, then still answer the question."
      ]
    ]
  },
  {
    id: "gp-paper2-practice",
    grade: 13,
    title: "Paper 2 practice",
    summary: "Practising the comprehension paper: reasoning with information to reach a decision, and answering questions on a passage with precision.",
    sections: [
      {
        title: "Reasoning with information",
        body: "The comprehension paper tests how well you **understand, interpret and evaluate** material, which may include a prose passage and information or data. Some tasks ask you to use a set of facts to **reach and justify a decision**.\n\n**Practice task:** *A village council in the south of Mauritius has Rs 2 000 000 to spend on one project: (A) a community football pitch, Rs 1 800 000, used by about 300 young people; (B) a health clinic extension, Rs 2 000 000, serving about 4 000 residents, many of them older; (C) solar panels for the community centre, Rs 1 200 000, saving about Rs 150 000 a year on electricity.*\n\n**Method:**\n1. **Check the constraints**: all three fit the budget; only C leaves money over (Rs 800 000).\n2. **Calculate** where useful: C pays for itself in 1 200 000 ÷ 150 000 = **8 years**. Cost per user: A = Rs 6 000; B = Rs 500.\n3. **Apply criteria** (need, number helped, long-term value) and choose.\n4. **Justify** your choice and explain why you **rejected** the others.\n\nA strong answer might choose **B**: it helps the most people at the lowest cost per person and meets a health need in an ageing population, while noting C's long-term savings."
      },
      {
        title: "Passage questions: precision under time",
        body: "**Short practice passage:**\n\n> *Lagoon fishing communities once relied on knowledge passed from parent to child: when to fish, where the octopus hide, which seasons to rest an area. Today, younger people often prefer jobs in hotels or offices. Some argue this is simple progress; others fear that, with the old knowledge, the lagoon's best protection will disappear.*\n\n**Typical questions and how to answer:**\n- **Literal** (*What did fishing communities rely on?*): knowledge handed down through families, in your own words.\n- **Vocabulary** (*Give a word for “relied on”*): **depended on**: same word class, fits the sentence.\n- **Inference** (*What does “the lagoon's best protection” suggest?*): that traditional knowledge helped prevent overfishing, by resting areas in certain seasons.\n- **Evaluation** (*How convincing is the final sentence?*): it fairly presents two views but offers no evidence for either.\n- **Application** (*How far does this apply to your country?*): state the idea, apply it with a specific example, judge how far it fits.\n\n**Rules:** answer in **full sentences** unless asked for a single word; follow the **marks**; never copy whole sentences when asked for your own words; leave time for the longest question."
      }
    ],
    facts: [
      {
        name: "Decision tasks",
        note: "Check constraints, calculate where useful, apply criteria, justify the choice and explain rejections."
      },
      {
        name: "Payback period",
        note: "Cost ÷ yearly saving: the number of years for savings to cover the cost."
      },
      {
        name: "Vocabulary answers",
        note: "Give a word or phrase that fits the context and the same word class."
      },
      {
        name: "Marks guide length",
        note: "Make about one point per mark and leave time for the longest question."
      }
    ],
    quiz: [
      {
        q: "Solar panels cost Rs 1 200 000 and save Rs 150 000 a year. How long until they pay for themselves?",
        options: [
          "6 years",
          "8 years",
          "12 years",
          "15 years"
        ],
        answer: 1,
        why: "1 200 000 ÷ 150 000 = 8 years."
      },
      {
        q: "A clinic extension costs Rs 2 000 000 and serves 4 000 residents. What is the cost per resident?",
        options: [
          "Rs 50",
          "Rs 5 000",
          "Rs 2 000",
          "Rs 500"
        ],
        answer: 3,
        why: "2 000 000 ÷ 4 000 = Rs 500."
      },
      {
        q: "Best synonym for “relied on” in the passage:",
        options: [
          "depended on",
          "lay on",
          "trusted in God",
          "relaxed"
        ],
        answer: 0,
        why: "It has the same meaning and fits the sentence."
      },
      {
        q: "In a decision task, a strong answer should also:",
        options: [
          "avoid numbers",
          "choose the cheapest option automatically",
          "explain why the other options were rejected",
          "copy the information"
        ],
        answer: 2,
        why: "Justifying rejections shows full reasoning."
      }
    ],
    written: {
      prompt: "Using the village council information in this lesson, (a) calculate the cost per user for projects A and B and the payback period for C; (b) recommend one project, justifying your choice with at least two criteria and explaining why you rejected the other two (about 200 words).",
      outline: "(a) A: 1 800 000 ÷ 300 = Rs 6 000 per user; B: 2 000 000 ÷ 4 000 = Rs 500 per user; C: 1 200 000 ÷ 150 000 = 8 years. (b) Any reasoned choice accepted if criteria are explicit and applied: e.g. B helps most people, lowest cost per user, meets health needs of older residents; reject A (high cost per user, fewer people) and C (benefit is savings rather than a direct service, long payback), while acknowledging C leaves Rs 800 000 for other uses. Clear structure, accurate figures, balanced."
    },
    cards: [
      [
        "Four steps for a decision task",
        "Constraints, calculations, criteria, justification (with rejections)."
      ],
      [
        "Payback period formula",
        "Cost ÷ yearly saving."
      ],
      [
        "How to answer an inference question",
        "Say what is implied and support it with evidence from the text."
      ],
      [
        "When to write full sentences",
        "Always, unless the question asks for a single word or phrase."
      ]
    ]
  },
  {
    id: "revision-gp-13",
    grade: 13,
    title: "A Level revision",
    summary: "Final preparation for both General Paper components: theme sheets, a revision timetable, last-minute checklists and exam-day strategy.",
    sections: [
      {
        title: "Bringing it all together",
        body: "**Essay skills checklist:**\n- Unpack the question: key terms, absolute words, scope, form (*how far*, *discuss*, *should*).\n- Set **criteria** and a **qualified thesis**.\n- **PEEEL** paragraphs that build a line of argument.\n- **Steelman** the counter-argument; rebut, outweigh or qualify.\n- **Specific, accurate** examples from your bank.\n- A conclusion that **weighs** and matches the thesis.\n- **Accurate, concise, formal** English.\n\n**Comprehension skills checklist:**\n- Own words; vocabulary in context; inference with evidence.\n- Evaluate evidence, reasoning, balance and language; name fallacies.\n- Data: rates, percentages and percentage points, median and mean, sample quality.\n- Decision tasks: criteria, calculations, justification, rejections.\n- Summary: relevant points only, concise, no opinion.\n- Application: state, apply with a local example, evaluate.\n\n**Theme sheets:** one page each for science and technology, society, environment, politics and economics, ethics, global issues, media, arts and sport. Each sheet: **key concepts**, **two common questions**, **arguments on both sides**, **three to five checked examples**."
      },
      {
        title: "Timetable and exam day",
        body: "**Final six weeks:**\n\n| Week | Focus |\n|---|---|\n| 1 | complete theme sheets; fill gaps in the example bank |\n| 2 | essay plans: one a day from different themes |\n| 3 | two timed essays; one full comprehension practice |\n| 4 | language: personal error list; rewrite weak paragraphs |\n| 5 | two timed essays; one comprehension practice; mark both |\n| 6 | light review: theme sheets, checklists, sleep and routine |\n\n**The night before:** look over theme sheets and your error list; no new material; prepare pens, ID and water; sleep well.\n\n**On the day:**\n- **Essay paper:** read every question before choosing; choose the one with examples on both sides; plan for 10 minutes; keep to time; always conclude.\n- **Comprehension paper:** glance through the whole paper; note the marks; answer in your own words; do the calculations carefully and show them; leave time for the longest question.\n- If your mind goes blank, return to the question's key words and write a plan in two columns: it usually brings ideas back.\n\nCalm, organised answers that **answer the question asked** score better than long, rushed ones."
      }
    ],
    facts: [
      {
        name: "Theme sheet",
        note: "One page per theme: key concepts, two common questions, arguments on both sides, three to five checked examples."
      },
      {
        name: "Final week",
        note: "Light review only: no new material, keep a routine, sleep well."
      },
      {
        name: "Essay paper strategy",
        note: "Read all questions, choose one with examples on both sides, plan 10 minutes, keep time, always conclude."
      },
      {
        name: "Comprehension paper strategy",
        note: "Note the marks, use your own words, show calculations, leave time for the longest question."
      }
    ],
    quiz: [
      {
        q: "What should a theme sheet include?",
        options: [
          "Key concepts, common questions, arguments on both sides and checked examples",
          "Only a list of dates",
          "A full essay copied out",
          "Random quotations"
        ],
        answer: 0,
        why: "These are what you need to plan an essay quickly."
      },
      {
        q: "What is the best use of the night before the exam?",
        options: [
          "Learn three new topics",
          "Stay up late writing essays",
          "Light review of theme sheets and error list, then sleep",
          "Do nothing at all"
        ],
        answer: 2,
        why: "Rest and light review help recall more than cramming."
      },
      {
        q: "In the comprehension paper, you should:",
        options: [
          "copy sentences whenever possible",
          "ignore the marks",
          "skip calculations",
          "note the marks and answer in your own words"
        ],
        answer: 3,
        why: "Marks guide length; own words show understanding."
      },
      {
        q: "Your mind goes blank on the essay. What helps most?",
        options: [
          "Change to a different paper",
          "Return to the key words and write a two-column plan",
          "Write anything to fill the page",
          "Leave the exam"
        ],
        answer: 1,
        why: "Working from the question's words usually brings ideas back."
      }
    ],
    written: {
      prompt: "Make a complete theme sheet for ONE theme (for example environment, media or global issues): key concepts with definitions, two likely essay questions, three arguments on each side, and five checked examples with dates and sources. Then write a 10-minute essay plan for one of your two questions.",
      outline: "Sheet: 4–6 accurate key concepts defined; two realistic GP questions; three balanced arguments per side, fairly expressed; five specific, accurate, dated examples with sources, mixing local, regional and global. Plan: unpacked key terms, criteria, qualified thesis, 4–5 ordered topic sentences with an example each including a counter-argument and response, one-line conclusion."
    },
    cards: [
      [
        "Seven essay checklist points",
        "Unpack, criteria and thesis, PEEEL, counter-argument, examples, weighed conclusion, accurate English."
      ],
      [
        "Six comprehension skills",
        "Own words, vocabulary, inference, evaluation, data, summary/application."
      ],
      [
        "Most important exam rule",
        "Answer the question asked."
      ],
      [
        "What to do in the final week",
        "Light review, routine and sleep; no new material."
      ]
    ]
  }
];
