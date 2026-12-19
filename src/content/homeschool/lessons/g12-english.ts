import type { HsLesson } from "../types";

// Grade 12 english: the full year, one lesson per unit of the year plan, in order.

export const g12English: HsLesson[] = [
  {
    id: "gp-essay",
    grade: 12,
    title: "General Paper: planning an argumentative essay",
    summary: "Unpacking the question, building a thesis, and structuring a balanced essay with examples.",
    sections: [
      {
        title: "Unpack the question",
        body: "General Paper essays reward **relevance**, **reasoning** and **examples**.\n\n1. Underline the **key terms** and any **absolute words** (*always, only, all, never*): they invite you to qualify.\n2. Define key terms in your introduction.\n3. Decide your **thesis**: a clear, nuanced answer. *“Tourism has done more good than harm for small island states, provided its environmental costs are managed.”*\n\nA thesis that says *“it depends”* must say **on what**."
      },
      {
        title: "Structure and examples",
        body: "- **Introduction**: context, definitions, thesis.\n- **Body**: 4–5 paragraphs. Each opens with a **topic sentence** that answers the question, develops it with reasoning, and supports it with a **specific example** (a country, a policy, an event, a statistic you are sure of).\n- Include at least one **counter-argument** and **rebut** it.\n- **Conclusion**: return to the thesis, weigh the arguments, no new points.\n\nUse a range of examples: local (Mauritius, Africa, Indian Ocean) and global. Avoid vague claims such as *“many people say”*."
      }
    ],
    facts: [
      {
        name: "Thesis",
        note: "A clear, qualified answer to the question, stated in the introduction."
      },
      {
        name: "Topic sentence",
        note: "Opens each paragraph and links it directly to the question."
      },
      {
        name: "Absolute words",
        note: "always, only, all, never: usually invite a qualified answer."
      }
    ],
    quiz: [
      {
        q: "What should every body paragraph start with?",
        options: [
          "A quotation",
          "A topic sentence linked to the question",
          "A statistic",
          "A question"
        ],
        answer: 1,
        why: "It keeps the essay relevant."
      },
      {
        q: "“Technology always improves education.” Best approach:",
        options: [
          "Agree completely",
          "Qualify the word always",
          "Ignore technology",
          "Write a story"
        ],
        answer: 1,
        why: "Absolute words invite nuance."
      },
      {
        q: "Where do you state your thesis?",
        options: [
          "Only in the conclusion",
          "In the introduction",
          "In a footnote",
          "Nowhere"
        ],
        answer: 1,
        why: "The reader needs your position early."
      },
      {
        q: "What should the conclusion avoid?",
        options: [
          "Restating the thesis",
          "Weighing arguments",
          "Introducing new points",
          "Being clear"
        ],
        answer: 2,
        why: "No new arguments at the end."
      }
    ],
    written: {
      prompt: "Write a full essay plan (introduction with thesis, five paragraph topic sentences with an example each, and conclusion) for: “Small countries can have a big influence in today's world.” Then write the introduction in full.",
      outline: "Defines 'small' and 'influence'; nuanced thesis; topic sentences covering e.g. diplomacy, finance, culture/sport, climate negotiations, limits (counter-argument); specific examples (Mauritius in SADC/AU, small island states on climate); conclusion weighing; introduction well written."
    },
    cards: [
      [
        "Three things a GP examiner rewards",
        "Relevance, reasoning, examples."
      ],
      [
        "What to do with an absolute word in a question",
        "Qualify it: rarely is something always true."
      ],
      [
        "Purpose of a counter-argument",
        "Show balance, then rebut it to strengthen your thesis."
      ]
    ]
  },
  {
    id: "gp-reasoning",
    grade: 12,
    title: "Evaluating arguments and evidence",
    summary: "Spotting weak reasoning, judging sources, and common logical fallacies.",
    sections: [
      {
        title: "Judging evidence",
        body: "Ask of any source:\n- **Who** wrote it, and do they have a reason to be biased?\n- **When**: is it up to date?\n- **What evidence** is given: data, expert opinion, anecdote?\n- **Is it representative**: one example, or a large sample?\n- Does the **conclusion follow** from the evidence?\n\n**Correlation is not causation**: two things rising together does not prove one causes the other."
      },
      {
        title: "Common fallacies",
        body: "- **Ad hominem**: attacking the person, not the argument.\n- **Straw man**: misrepresenting an argument to knock it down.\n- **False dilemma**: presenting only two options when there are more.\n- **Slippery slope**: claiming one step will inevitably lead to extreme results.\n- **Hasty generalisation**: a big conclusion from too few examples.\n- **Appeal to popularity**: it must be right because many people believe it.\n\nNaming the flaw and explaining **why** it weakens the argument earns marks in comprehension questions."
      }
    ],
    facts: [
      {
        name: "Correlation vs causation",
        note: "Two things happening together does not prove one causes the other."
      },
      {
        name: "Ad hominem",
        note: "Attacking the person instead of their argument."
      },
      {
        name: "False dilemma",
        note: "Presenting only two options when more exist."
      }
    ],
    quiz: [
      {
        q: "“We either ban cars or accept dirty air.” This is:",
        options: [
          "straw man",
          "false dilemma",
          "ad hominem",
          "valid"
        ],
        answer: 1,
        why: "Other options exist."
      },
      {
        q: "“Her plan is wrong because she is young.” This is:",
        options: [
          "ad hominem",
          "slippery slope",
          "generalisation",
          "causation"
        ],
        answer: 0,
        why: "It attacks the person."
      },
      {
        q: "Ice cream sales and drownings both rise in summer. This shows:",
        options: [
          "ice cream causes drowning",
          "correlation, not causation",
          "a straw man",
          "nothing"
        ],
        answer: 1,
        why: "Hot weather causes both."
      },
      {
        q: "Which question best tests a source's reliability?",
        options: [
          "Is it long?",
          "Who wrote it and why?",
          "Is it in colour?",
          "Is it popular?"
        ],
        answer: 1,
        why: "Authorship and motive reveal bias."
      }
    ],
    written: {
      prompt: "Read this claim: “My cousin passed her exams without revising, so revising is a waste of time, and anyone who disagrees just likes making students suffer.” Identify two flaws in the reasoning, name them, and explain why each weakens the argument.",
      outline: "Hasty generalisation (one anecdote, not representative); ad hominem/straw man (attacks motives of those who disagree rather than their argument); possibly correlation/other factors. Each named and explained."
    },
    cards: [
      [
        "Straw man",
        "Misrepresenting an argument to make it easier to attack."
      ],
      [
        "Slippery slope",
        "Claiming one step leads inevitably to extreme results."
      ],
      [
        "Five questions to judge a source",
        "Who? When? What evidence? Representative? Does the conclusion follow?"
      ]
    ]
  },
  {
    id: "gp-introductions",
    grade: 12,
    title: "Introductions and conclusions that work",
    summary: "How to open a General Paper essay with context, definitions and a clear thesis, and how to close it with a judgement rather than a summary.",
    sections: [
      {
        title: "The introduction: four jobs in about 80 words",
        body: "In a 400–600-word essay the introduction should be short: roughly **60–90 words**. It has four jobs:\n\n1. **Context**: one or two sentences showing why the issue matters now.\n2. **Definitions**: pin down the key terms, especially vague ones (*“development”*, *“the media”*, *“young people”*).\n3. **Scope**: say which areas or examples you will focus on.\n4. **Thesis**: your clear, qualified answer to the question.\n\n**Avoid:** clichés (*“Since the dawn of time…”*), dictionary quotations, rhetorical questions with no answer, and announcing (*“In this essay I will discuss…”*).\n\n*Question: “Tourism does more harm than good to small island nations.” Discuss.*\n\n> Few industries shape small islands as visibly as tourism: in Mauritius it fills hotels from Grand Baie to Le Morne and supports thousands of jobs. By *harm* I mean environmental damage and economic dependence; by *good*, income, employment and investment. Drawing on Indian Ocean and Caribbean examples, this essay argues that tourism does more good than harm, **but only where governments control coastal development and diversify the economy**.\n\nThe thesis is specific, answers the question directly and says **on what** the answer depends."
      },
      {
        title: "The conclusion: a judgement, not a list",
        body: "A strong conclusion does more than repeat. In about **50–80 words**:\n\n1. **Answer the question directly**, in fresh words.\n2. **Weigh** the arguments: which matter most, and why?\n3. **Synthesise**: show how the strongest points fit together.\n4. Optionally, end with a **wider implication**: what follows for the future or for policy.\n\n**Never** add a new argument or example; never end on *“there are advantages and disadvantages”*, which says nothing.\n\n| Weak | Strong |\n|---|---|\n| *In conclusion, tourism has pros and cons and people have different opinions.* | *Tourism's benefits, from jobs to foreign exchange, outweigh its costs only when they are deliberately protected: islands that limit coastal building and invest in other sectors keep the gains while reducing the risks. The question for small islands is therefore not whether to welcome tourists, but on whose terms.* |\n\nCheck that your conclusion and introduction **agree**. If your thinking changed while writing, change the thesis to match."
      }
    ],
    facts: [
      {
        name: "Introduction checklist",
        note: "Context, definitions of key terms, scope, and a clear qualified thesis; about 60–90 words."
      },
      {
        name: "Qualified thesis",
        note: "A direct answer that states the conditions or limits on which it depends."
      },
      {
        name: "Conclusion checklist",
        note: "Answer directly, weigh the arguments, synthesise, optional wider implication; no new points."
      },
      {
        name: "Openings to avoid",
        note: "Clichés, dictionary definitions, unanswered rhetorical questions, “In this essay I will…”."
      }
    ],
    quiz: [
      {
        q: "Which essay opening is weakest?",
        options: [
          "Tourism now provides a large share of jobs on many small islands.",
          "Since the dawn of time, humans have always travelled.",
          "Whether tourism helps small islands depends on who controls it.",
          "Few industries shape island economies as visibly as tourism."
        ],
        answer: 1,
        why: "It is a vague cliché that says nothing about the question."
      },
      {
        q: "Which is the best thesis for “Should every student learn to code?”",
        options: [
          "Coding is a topic with many views.",
          "Yes.",
          "This essay will discuss coding.",
          "Every student should learn basic coding, though compulsory advanced coding would crowd out other valuable subjects."
        ],
        answer: 3,
        why: "It answers directly and qualifies the answer."
      },
      {
        q: "A good conclusion should:",
        options: [
          "answer the question directly and weigh the arguments",
          "introduce a strong new example",
          "list every paragraph again in order",
          "say that both sides have equal points"
        ],
        answer: 0,
        why: "The conclusion gives a weighed judgement, without new material."
      },
      {
        q: "In a 500-word essay, the introduction should be about:",
        options: [
          "10 words",
          "300 words",
          "60–90 words",
          "it is not needed"
        ],
        answer: 2,
        why: "Short enough to leave room for the argument, long enough to do its four jobs."
      }
    ],
    written: {
      prompt: "For the question “Is it better to live in a city than in the countryside?”, write (a) a full introduction of 60–90 words and (b) a full conclusion of 50–80 words. Then label the context, definitions, scope and thesis in your introduction.",
      outline: "Introduction: relevant context (urbanisation, e.g. towns such as Port Louis, Quatre Bornes versus villages); defines 'better' (e.g. opportunities, health, cost, community) and 'city/countryside'; states scope; qualified thesis (e.g. cities better for opportunity and services, countryside for wellbeing and community, depending on life stage/income). Conclusion: answers directly in fresh words, weighs which criteria matter most, no new arguments, agrees with thesis. Labels correct. Word limits respected; no clichés."
    },
    cards: [
      [
        "Four jobs of an introduction",
        "Context, definitions, scope, thesis."
      ],
      [
        "What must a conclusion never do?",
        "Introduce a new argument or example."
      ],
      [
        "Why define key terms?",
        "To make your argument precise and show the examiner how you read the question."
      ],
      [
        "What should a thesis that says “it depends” include?",
        "What it depends on: the conditions or criteria."
      ]
    ]
  },
  {
    id: "gp-paragraphs",
    grade: 12,
    title: "Building analytical paragraphs",
    summary: "How to write body paragraphs that make a point, explain it, support it with a precise example, evaluate it and link it back to the question.",
    sections: [
      {
        title: "The PEEEL paragraph",
        body: "Each body paragraph should carry **one main idea** and develop it fully. A useful pattern is **PEEEL**:\n\n- **P**oint: a topic sentence that answers the question.\n- **E**xplain: why or how this is true; the reasoning.\n- **E**xample: specific, accurate evidence (a place, policy, event, figure).\n- **E**valuate: how far does it hold? Are there limits, exceptions or conditions?\n- **L**ink: tie the point back to the question and your thesis.\n\n*Question: “Social media has done more harm than good to young people.”*\n\n> **(P)** Social media can harm young people's mental health by encouraging constant comparison. **(E)** Feeds full of edited images present unreal standards of appearance and success, and the habit of counting likes ties self-worth to others' approval. **(Ex)** Several large surveys of teenagers have linked heavy daily use with higher rates of anxiety and poor sleep. **(Ev)** However, such studies show correlation, not proof of cause: anxious teenagers may simply use their phones more, and moderate use shows little effect. **(L)** The harm therefore seems real but depends heavily on how much and how social media is used, rather than on the platforms themselves."
      },
      {
        title: "From description to analysis",
        body: "Examiners reward **analysis**: showing *why* something matters, not just *that* it happens.\n\n| Descriptive (weak) | Analytical (strong) |\n|---|---|\n| *Many tourists visit Mauritius.* | *Because tourism brings in foreign currency, it helps pay for imports such as fuel and food, which an island with few natural resources cannot produce itself.* |\n\n**Phrases that push you into analysis:**\n- *This matters because…*\n- *As a result…* / *This suggests that…*\n- *However, this is only true when…*\n- *A more significant factor is…*\n\n**Avoid:**\n- **example dumping**: listing three examples without explaining any;\n- **one-sentence paragraphs** that never develop;\n- **narrating** an example in detail instead of using it to prove a point.\n\nAim for **100–130 words** per paragraph and **4–5 paragraphs**, including at least one paragraph that develops a **counter-argument** and then responds to it. Start each paragraph with a **signpost** that shows its role: *A further benefit…*, *Critics argue…*, *Even so…*."
      }
    ],
    facts: [
      {
        name: "PEEEL",
        note: "Point, Explain, Example, Evaluate, Link."
      },
      {
        name: "Topic sentence",
        note: "The first sentence of a paragraph, stating one point that answers the question."
      },
      {
        name: "Analysis",
        note: "Explaining why a point matters and how far it holds, not just describing what happens."
      },
      {
        name: "Example dumping",
        note: "Listing examples without explaining how each supports the point; it earns little credit."
      }
    ],
    quiz: [
      {
        q: "Which part of PEEEL asks “how far does this hold, and with what limits?”",
        options: [
          "Point",
          "Example",
          "Evaluate",
          "Link"
        ],
        answer: 2,
        why: "Evaluation weighs the strength and limits of the point."
      },
      {
        q: "Which sentence is most analytical?",
        options: [
          "Because remittances fund school fees, migration can raise education levels in the home country.",
          "Many people migrate.",
          "Migration is in the news a lot.",
          "There are a lot of migrants in the world today."
        ],
        answer: 0,
        why: "It explains a cause and its effect."
      },
      {
        q: "What is “example dumping”?",
        options: [
          "Using one well-explained example",
          "Using local examples",
          "Leaving out examples entirely",
          "Listing several examples without explaining how they support the point"
        ],
        answer: 3,
        why: "Examples need explanation to earn credit."
      },
      {
        q: "Which is the best topic sentence for “Should exams be abolished?”",
        options: [
          "Exams were first used a long time ago.",
          "Exams motivate many students to review and consolidate what they have learnt.",
          "I have done many exams.",
          "Exams exist in many countries."
        ],
        answer: 1,
        why: "It makes a clear point that answers the question."
      }
    ],
    written: {
      prompt: "“Public transport should be free for everyone.” Write two full PEEEL paragraphs of about 120 words each: one supporting the statement and one challenging it. Use at least one specific example in each.",
      outline: "Paragraph 1 (for): clear topic sentence (e.g. reduces traffic congestion and emissions / helps low-income households); explanation of mechanism; specific example (e.g. Luxembourg made public transport free in 2020; Mauritius already offers free bus travel to some groups such as students and older people); evaluation of limits; link. Paragraph 2 (against): topic sentence (e.g. cost to taxpayers / overcrowding / free fares alone may not change car habits without better service); explanation; example; evaluation; link. Analytical not descriptive; signposting; balanced tone; accurate examples."
    },
    cards: [
      [
        "What does PEEEL stand for?",
        "Point, Explain, Example, Evaluate, Link."
      ],
      [
        "How long should a GP body paragraph be?",
        "About 100–130 words, developing one idea."
      ],
      [
        "Phrase that starts analysis",
        "“This matters because…” or “This suggests that…”."
      ],
      [
        "Purpose of the Link",
        "To tie the paragraph back to the question and the thesis."
      ]
    ]
  },
  {
    id: "gp-science-tech",
    grade: 12,
    title: "Essay themes: science and technology",
    summary: "The main debates about science and technology, the key ideas used to discuss them, and balanced arguments with examples.",
    sections: [
      {
        title: "Key ideas and recurring debates",
        body: "Science and technology questions rarely ask *what* a technology does; they ask whether its **benefits outweigh its costs**, **who** gains, and **who should control** it.\n\n**Useful concepts:**\n- **Precautionary principle**: when an innovation might cause serious harm, the burden of proof lies with those who want to introduce it.\n- **Dual use**: the same knowledge can help or harm (chemistry makes medicines and weapons).\n- **Digital divide**: the gap between people with and without good internet access and skills.\n- **Unintended consequences**: effects nobody planned, such as plastics in the ocean.\n\n**Recurring questions:**\n- Should science be limited by ethics or law (for example **gene editing**)?\n- Is technology making us more connected or more isolated?\n- Is space exploration worth its cost when there are problems on Earth?\n- Will **automation** destroy jobs or create new ones?\n- Should governments or companies control personal data?\n\n**Examples to know:** the rapid development of COVID-19 vaccines in 2020; the CRISPR gene-editing technique (Nobel Prize in Chemistry, 2020); the international condemnation of the 2018 birth of gene-edited babies in China; mobile banking and online government services widening access in Africa."
      },
      {
        title: "Arguing both sides",
        body: "*Question: “Technology has made our lives better, not worse.” Discuss.*\n\n| Better | Worse, or not so simple |\n|---|---|\n| **Health**: vaccines, antibiotics and imaging have raised life expectancy across the world. | **Inequality**: new treatments are often expensive; access depends on income and country. |\n| **Communication**: families separated by migration can talk daily at low cost. | **Wellbeing**: heavy screen use is linked to poor sleep and less face-to-face time. |\n| **Work**: automation removes dangerous, repetitive tasks. | **Jobs**: some workers lose jobs faster than they can retrain. |\n| **Access**: online learning reached students when schools closed in 2020. | **Digital divide**: students without devices or internet fell behind. |\n\n**A nuanced thesis:** technology has improved lives on most measures, but its benefits are unevenly shared; the real question is how societies spread its gains and manage its harms.\n\n**Tips:**\n- Avoid treating “technology” as one thing: distinguish medical, communication and industrial technology.\n- Avoid predictions stated as fact (*“robots will take all jobs”*); say *“may”* and give reasons.\n- Use Mauritian examples where they fit: the growth of the ICT sector around Ebène, or online services for paying bills and taxes."
      }
    ],
    facts: [
      {
        name: "Precautionary principle",
        note: "When an innovation might cause serious harm, those introducing it must show it is safe."
      },
      {
        name: "Digital divide",
        note: "The gap between people with and without access to digital technology and the skills to use it."
      },
      {
        name: "Dual use",
        note: "Scientific knowledge that can be used for both beneficial and harmful purposes."
      },
      {
        name: "Distinguish technologies",
        note: "Treat medical, communication and industrial technology separately; their costs and benefits differ."
      }
    ],
    quiz: [
      {
        q: "The precautionary principle says that:",
        options: [
          "all new technology should be banned",
          "scientists should work in secret",
          "only governments may do research",
          "those introducing a potentially harmful innovation must show it is safe"
        ],
        answer: 3,
        why: "It places the burden of proof on those proposing the innovation."
      },
      {
        q: "“Students without internet fell behind when classes moved online.” This illustrates:",
        options: [
          "dual use",
          "the digital divide",
          "the precautionary principle",
          "automation"
        ],
        answer: 1,
        why: "Unequal access to technology created unequal outcomes."
      },
      {
        q: "Which claim is best suited to a GP essay?",
        options: [
          "Robots will certainly take every job by 2040.",
          "Technology is always good.",
          "Automation may displace some routine jobs while creating others, as earlier industrial changes did.",
          "Nobody likes technology."
        ],
        answer: 2,
        why: "It is qualified and reasoned rather than an unsupported prediction."
      },
      {
        q: "Why should an essay distinguish between kinds of technology?",
        options: [
          "Because their costs and benefits differ",
          "Because examiners dislike the word technology",
          "To make the essay longer",
          "Because only medical technology matters"
        ],
        answer: 0,
        why: "A judgement about vaccines may not apply to social media."
      }
    ],
    written: {
      prompt: "Write a full essay plan for: “Scientific research should never be limited by ethical concerns.” How far do you agree? Include a thesis, four or five topic sentences (at least one on each side), one specific example per paragraph, and a one-sentence conclusion.",
      outline: "Defines 'limited' and 'ethical concerns'; recognises the absolute word 'never'. Thesis: most agree research needs some ethical limits, but limits should be clear and proportionate. For freedom: unexpected benefits of curiosity-driven research; over-regulation slows cures; research moves to countries with weaker rules. For limits: human experiments without consent are unacceptable (history of abuses led to informed-consent rules); gene editing of embryos (2018 case condemned); animal welfare rules; dual-use risks. Evaluation: ethics committees can enable rather than block research. Specific accurate examples; conclusion weighs."
    },
    cards: [
      [
        "Three questions behind most science essays",
        "Do benefits outweigh costs? Who gains? Who controls it?"
      ],
      [
        "Example of gene-editing controversy",
        "The 2018 birth of gene-edited babies in China, widely condemned."
      ],
      [
        "How to handle predictions in an essay",
        "Use “may” and give reasons; avoid stating them as fact."
      ],
      [
        "Define unintended consequences",
        "Effects of a technology that nobody planned, such as plastic pollution."
      ]
    ]
  },
  {
    id: "gp-society",
    grade: 12,
    title: "Essay themes: society and culture",
    summary: "Debates about family, education, multicultural societies, ageing and cultural change, with balanced arguments and local examples.",
    sections: [
      {
        title: "Key issues and concepts",
        body: "Society questions ask how people live together and how that is changing.\n\n**Common themes:**\n- **Family**: smaller households, more working parents, grandparents' role in childcare.\n- **Education**: what schools are for (jobs, citizenship, personal growth); exams versus broader skills.\n- **Multicultural societies**: how groups keep their identity while sharing a nation.\n- **Ageing populations**: fewer young workers supporting more retired people.\n- **Cultural change**: globalisation of music, film and food; the survival of local languages and traditions.\n- **Equality**: gender roles, disability, opportunity for all.\n\n**Concepts:**\n- **Social cohesion**: the bonds that hold a society together.\n- **Cultural globalisation**: the worldwide spread of shared culture and brands.\n- **Social mobility**: the ability to move to a different social or economic position from one's parents.\n- **Dependency ratio**: the number of dependants (children and older people) per person of working age.\n\n**Mauritian examples:** a society of Indian, African, European and Chinese heritage; Kreol, English, French, Bhojpuri and other languages used daily; public holidays for Divali, Eid, Christmas, the Chinese Spring Festival and more; a birth rate below replacement level and a fast-ageing population."
      },
      {
        title: "Arguing both sides",
        body: "*Question: “Traditional cultures are disappearing in a globalised world.” How far do you agree?*\n\n| Agree | Disagree |\n|---|---|\n| Global streaming and social media spread the same songs, films and fashions everywhere. | People **adapt** global forms to local tastes: local artists mix sega with reggae and hip hop. |\n| Many minority languages are losing young speakers as families favour international languages for jobs. | Technology also **preserves** culture: recordings, online dictionaries and video lessons in heritage languages. |\n| Fast food and shopping malls replace local markets and dishes. | Tourism and heritage listings give traditions economic value: sega and geet-gawai are on UNESCO's list of intangible cultural heritage. |\n| Young people may feel more connected to global online communities than to local ones. | Festivals and family rituals in multicultural societies remain strong and are often shared across communities. |\n\n**A nuanced thesis:** culture is changing rather than vanishing; traditions survive where communities keep using them and adapt them, but some languages and crafts are genuinely at risk without deliberate support.\n\n**Tip:** avoid sweeping claims about whole groups (*“young people don't care about culture”*). Use precise, respectful language and recognise that experiences differ."
      }
    ],
    facts: [
      {
        name: "Social cohesion",
        note: "The bonds and shared values that hold a society together."
      },
      {
        name: "Social mobility",
        note: "The ability of people to reach a different social or economic position from their parents."
      },
      {
        name: "Dependency ratio",
        note: "Number of dependants (children and older people) per person of working age."
      },
      {
        name: "Cultural globalisation",
        note: "The worldwide spread of shared culture, media and brands, often adapted locally."
      }
    ],
    quiz: [
      {
        q: "A country has more retired people for each worker than before. Which term describes this measure?",
        options: [
          "Dependency ratio",
          "Social mobility",
          "Social cohesion",
          "Digital divide"
        ],
        answer: 0,
        why: "The dependency ratio compares dependants with people of working age."
      },
      {
        q: "Local musicians mixing sega with hip hop is an example of:",
        options: [
          "cultures disappearing",
          "a fall in social mobility",
          "global culture being adapted locally",
          "a dependency ratio"
        ],
        answer: 2,
        why: "It shows global forms being blended with local tradition."
      },
      {
        q: "Which statement is most suitable in a GP essay?",
        options: [
          "All young people ignore tradition.",
          "Surveys in several countries suggest that many young people value their heritage but express it differently from their parents.",
          "Old people hate change.",
          "Culture never changes."
        ],
        answer: 1,
        why: "It is qualified, evidence-based and avoids stereotypes."
      },
      {
        q: "“A child of farm workers becomes a surgeon.” This illustrates:",
        options: [
          "cultural globalisation",
          "the dependency ratio",
          "social cohesion",
          "social mobility"
        ],
        answer: 3,
        why: "The person has moved to a different social and economic position."
      }
    ],
    written: {
      prompt: "“The main purpose of education should be to prepare young people for work.” Discuss. Write an essay plan with a thesis and five topic sentences, then write one full paragraph of about 120 words.",
      outline: "Defines purpose/education/work. Arguments for: employability, economic development, vocational skills, reducing youth unemployment. Against: education also for citizenship, critical thinking, personal fulfilment, culture and values; jobs change so narrow training dates quickly; transferable skills matter. Nuanced thesis (work is one important purpose among several). Specific examples (technical and vocational schools, extended programmes, countries combining apprenticeships with general education). Full paragraph follows PEEEL, analytical, balanced, no stereotypes."
    },
    cards: [
      [
        "Define social cohesion",
        "The bonds and shared values that hold a society together."
      ],
      [
        "Two ways technology can preserve culture",
        "Recordings and archives; online lessons or dictionaries for heritage languages."
      ],
      [
        "Mauritian traditions on UNESCO's intangible heritage list",
        "Sega and Bhojpuri geet-gawai (among others)."
      ],
      [
        "Language to avoid in society essays",
        "Sweeping generalisations about whole groups."
      ]
    ]
  },
  {
    id: "gp-environment",
    grade: 12,
    title: "Essay themes: environment and development",
    summary: "Sustainable development, climate change, conservation versus growth, and who should act, with balanced arguments and island examples.",
    sections: [
      {
        title: "Key ideas and island examples",
        body: "**Sustainable development** is development that meets the needs of the present without compromising the ability of future generations to meet their own needs (the Brundtland Report, 1987).\n\n**Key ideas:**\n- **Climate change**: long-term warming linked mainly to greenhouse gases from burning fossil fuels.\n- **Mitigation** (reducing emissions) versus **adaptation** (coping with effects, such as sea walls).\n- **Common but differentiated responsibilities**: all countries should act, but those that have emitted most and are richest are often expected to do more. Countries disagree about how far this should go.\n- **Externality**: a cost (such as pollution) borne by people who did not cause it.\n- **Trade-off**: gaining one thing means giving up some of another.\n\n**Small island examples:**\n- **Small Island Developing States** emit little but are highly exposed to sea-level rise, stronger cyclones and coral bleaching.\n- The **Wakashio** oil spill off south-east Mauritius in 2020 showed how quickly lagoons, mangroves and fishing livelihoods can be harmed.\n- Coastal hotels bring jobs but can increase erosion and pressure on reefs.\n- Sugar cane by-products (bagasse) are burnt to produce part of the island's electricity, an example of using waste as an energy source."
      },
      {
        title: "Arguing both sides",
        body: "*Question: “For developing countries, economic growth must come before protecting the environment.” Discuss.*\n\n| Growth first | Environment cannot wait |\n|---|---|\n| Growth pays for schools, hospitals and clean water; poverty itself causes environmental harm (cutting forests for fuel). | Damage can be **irreversible**: lost species and reefs cannot be rebuilt later. |\n| Today's rich countries industrialised with few environmental limits; asking poorer ones to do otherwise may seem unfair. | Many economies, such as island tourism and fishing, **depend** on healthy ecosystems. |\n| Richer societies tend to invest more in clean technology. | Clean energy is increasingly cheap, so growth and protection can go together. |\n| Strict rules can deter investment and jobs. | Poor communities often suffer most from pollution and climate disasters. |\n\n**A nuanced thesis:** the choice is often presented as either/or (a **false dilemma**); the stronger case is for growth that protects the natural assets the economy relies on, with support from richer countries.\n\n**Tips:** give figures only if you are sure of them; acknowledge that people disagree about **who should pay**; distinguish what is scientifically established (the climate is warming) from what is a matter of policy debate (how fast and by whom emissions should be cut)."
      }
    ],
    facts: [
      {
        name: "Sustainable development",
        note: "Meeting present needs without compromising future generations' ability to meet theirs (Brundtland, 1987)."
      },
      {
        name: "Mitigation vs adaptation",
        note: "Mitigation reduces the causes of climate change; adaptation copes with its effects."
      },
      {
        name: "Externality",
        note: "A cost or benefit that falls on people not involved in the activity, such as pollution."
      },
      {
        name: "Science vs policy",
        note: "Warming is scientifically established; how to respond and who should pay are debated policy questions."
      }
    ],
    quiz: [
      {
        q: "Building a sea wall to protect a coastal road is an example of:",
        options: [
          "mitigation",
          "adaptation",
          "an externality",
          "deforestation"
        ],
        answer: 1,
        why: "It copes with the effects of climate change rather than reducing its causes."
      },
      {
        q: "A factory's smoke damages the health of nearby residents who are not paid for it. This is:",
        options: [
          "an externality",
          "adaptation",
          "sustainable development",
          "a trade-off"
        ],
        answer: 0,
        why: "The cost falls on people outside the transaction."
      },
      {
        q: "Presenting the choice as “growth or the environment, nothing in between” is an example of:",
        options: [
          "ad hominem",
          "a slippery slope",
          "a straw man",
          "a false dilemma"
        ],
        answer: 3,
        why: "It ignores options that combine both."
      },
      {
        q: "Which is a matter of policy debate rather than settled science?",
        options: [
          "The Earth's average temperature has risen",
          "Carbon dioxide is a greenhouse gas",
          "How the cost of cutting emissions should be shared between countries",
          "Coral bleaches in unusually warm water"
        ],
        answer: 2,
        why: "Sharing the cost is a question of values and politics."
      }
    ],
    written: {
      prompt: "“Individuals can do little to protect the environment; only governments and businesses can make a real difference.” How far do you agree? Write a 400–500-word essay.",
      outline: "Defines terms; qualified thesis. Governments/businesses: scale (energy systems, laws, standards, infrastructure such as public transport), regulation of pollution, international agreements. Individuals: consumer choices add up and shape markets; voting and campaigning influence governments; community action (beach clean-ups, volunteers after the 2020 Wakashio spill); behaviour change in water and energy use. Evaluation: individual action limited without infrastructure; interaction between levels. Balanced, specific examples, conclusion weighs. Accurate language and structure."
    },
    cards: [
      [
        "Brundtland definition",
        "Development that meets present needs without compromising future generations' ability to meet theirs."
      ],
      [
        "Why small islands are especially exposed",
        "Sea-level rise, cyclones and coral bleaching hit coasts where people and economies are concentrated."
      ],
      [
        "What was the Wakashio spill?",
        "A 2020 oil spill off south-east Mauritius that damaged lagoons, mangroves and livelihoods."
      ],
      [
        "Common but differentiated responsibilities",
        "All countries act, but richer, higher-emitting ones are often expected to do more; the extent is debated."
      ]
    ]
  },
  {
    id: "gp-politics",
    grade: 12,
    title: "Essay themes: politics and economics",
    summary: "Key political and economic ideas, the main debates about the role of government, and how to argue them fairly without bias.",
    sections: [
      {
        title: "Key concepts",
        body: "**Political ideas:**\n- **Democracy**: government by the people, usually through free elections. **Parliamentary democracy** (as in Mauritius) means the government is formed from, and answerable to, the elected parliament.\n- **Rule of law**: everyone, including those in power, is subject to the same laws.\n- **Separation of powers**: the legislature, executive and judiciary act as checks on each other.\n- **Civil liberties**: freedoms of speech, assembly, religion and the press, which may be balanced against security or public order.\n\n**Economic ideas:**\n- **GDP**: the total value of goods and services produced in a year; **GDP per capita** divides by population.\n- **Inflation**: a general rise in prices. **Unemployment**: people seeking work who cannot find it.\n- **Progressive tax**: richer people pay a higher percentage of income.\n- **Public goods**: services that markets under-provide, such as street lighting and defence.\n- **Free trade**: trade without tariffs or quotas; **protectionism** uses them to shield local producers.\n\n**Examples:** Mauritius became independent in 1968 and a republic in 1992; it provides free public healthcare and education and a universal basic retirement pension. These are useful examples of the **welfare state**."
      },
      {
        title: "Arguing fairly on contested questions",
        body: "Politics essays need **balance**: examiners reward reasoning, not which side you choose. Present each view at its strongest and **attribute** contested claims: *supporters argue…*, *critics reply…*.\n\n*Question: “Governments should do more to reduce the gap between rich and poor.” Discuss.*\n\n| Arguments for more action | Arguments for caution |\n|---|---|\n| Large inequality can weaken social cohesion and trust. | Higher taxes may reduce incentives to work and invest. |\n| Equal opportunity requires good schools and healthcare for all. | Growth may help the poor more than redistribution does. |\n| Progressive taxes and pensions reduce poverty among older people. | Large welfare budgets are hard to sustain as populations age. |\n| Unequal societies may have worse health outcomes. | Some argue charities and communities target help better than the state. |\n\n**How to keep balance:**\n- Separate **facts** (*the pension is universal*) from **value judgements** (*the pension should be larger*).\n- Avoid party names and personal attacks; discuss **policies and principles**.\n- Use **conditional** judgements: *redistribution works best when…*.\n- Choose examples from several countries and systems.\n\nA strong thesis judges **which approach works best under which conditions**, rather than declaring one side simply right."
      }
    ],
    facts: [
      {
        name: "Rule of law",
        note: "Everyone, including those in power, is subject to the same laws."
      },
      {
        name: "Separation of powers",
        note: "Legislature, executive and judiciary are separate and check each other."
      },
      {
        name: "GDP per capita",
        note: "Total value of goods and services produced in a year divided by the population."
      },
      {
        name: "Progressive tax",
        note: "A tax in which people with higher incomes pay a higher percentage."
      },
      {
        name: "Fact vs value judgement",
        note: "Facts can be checked; value judgements (what should happen) must be argued and attributed."
      }
    ],
    quiz: [
      {
        q: "A tax where higher earners pay a higher percentage of their income is:",
        options: [
          "regressive",
          "flat",
          "progressive",
          "a tariff"
        ],
        answer: 2,
        why: "That is the definition of a progressive tax."
      },
      {
        q: "Which statement is a value judgement rather than a fact?",
        options: [
          "Mauritius became a republic in 1992.",
          "GDP per capita is GDP divided by population.",
          "Inflation is a general rise in prices.",
          "The government should spend more on pensions."
        ],
        answer: 3,
        why: "“Should” expresses an opinion that must be argued."
      },
      {
        q: "Courts being able to rule against the government shows:",
        options: [
          "separation of powers",
          "protectionism",
          "inflation",
          "a public good"
        ],
        answer: 0,
        why: "The judiciary acts as a check on the executive."
      },
      {
        q: "In a GP politics essay you should:",
        options: [
          "support one party by name",
          "present each view fairly and attribute contested claims",
          "avoid any judgement",
          "use only examples from one country"
        ],
        answer: 1,
        why: "Balance and reasoned judgement earn credit."
      }
    ],
    written: {
      prompt: "“Free trade benefits everyone.” How far do you agree? Write an essay plan with a thesis and five topic sentences, each with a specific example, making sure both sides are fairly represented.",
      outline: "Notes the absolute word 'everyone'; defines free trade. Benefits: lower prices and more choice for consumers; export markets and jobs (e.g. textile and sugar exports under preferential or free trade agreements); specialisation and efficiency; investment. Costs or limits: some domestic producers and workers lose out when cheaper imports arrive; loss of preferential prices can hurt industries (e.g. changes to EU sugar arrangements affected sugar producers); dependence on world markets. Thesis: benefits overall but not for everyone; depends on support for those who lose. Claims attributed; balanced; conclusion weighs."
    },
    cards: [
      [
        "Define the rule of law",
        "Everyone, including those in power, is subject to the same laws."
      ],
      [
        "Fact or value judgement: “Taxes are too high”?",
        "Value judgement: it must be argued, not stated as fact."
      ],
      [
        "Define public goods",
        "Services markets under-provide, such as street lighting and defence."
      ],
      [
        "How to present contested claims",
        "Attribute them: “supporters argue…”, “critics reply…”."
      ]
    ]
  },
  {
    id: "gp-style",
    grade: 12,
    title: "Precise, varied and concise style",
    summary: "How to write formal, precise and economical English, vary sentence structure, and avoid clichés and padding.",
    sections: [
      {
        title: "Precision and concision",
        body: "Examiners reward **precise vocabulary** and **controlled, economical** sentences.\n\n**Cut padding:**\n\n| Wordy | Concise |\n|---|---|\n| *due to the fact that* | *because* |\n| *in this day and age* | *today* |\n| *it is important to note that* | (delete) |\n| *at this point in time* | *now* |\n| *a large number of* | *many* |\n\n**Choose precise words:**\n- *Things*, *stuff*, *big*, *good*, *bad* are vague. Replace them: *a **severe** shortage*, *a **lasting** benefit*, *a **costly** policy*.\n- Use **strong verbs** instead of noun phrases: *make a decision* → *decide*; *have an effect on* → *affect*.\n- Prefer the **active voice** unless the doer is unknown: *The government raised the tax* rather than *The tax was raised by the government*.\n\n*Before (38 words):* It is important to note that in this day and age, due to the fact that a large number of people use phones, there are a lot of good and bad things that happen to society.\n\n*After (17 words):* Because most people now own smartphones, society has gained convenience but lost some privacy and attention."
      },
      {
        title: "Register, variety and tone",
        body: "**Formal register:**\n- No contractions (*do not*, not *don't*), slang or text language.\n- Avoid addressing the reader as *you*; use *people*, *one* or a specific group.\n- Avoid exaggeration (*literally everyone*, *the worst thing ever*).\n\n**Vary sentence structure** to keep the reader engaged and to show control:\n- **Short** sentences for emphasis: *This is a false choice.*\n- **Complex** sentences that show relationships: *Although tourism creates jobs, many are seasonal and poorly paid.*\n- **Fronted** phrases for variety: *For small islands, the stakes are higher.*\n- Vary openings: not every sentence should begin with *The* or *This*.\n\n**Hedging** shows careful thinking: *suggests*, *may*, *in many cases*, *arguably*. Do not hedge everything, or you will sound unsure; hedge **claims that are genuinely uncertain**.\n\n**Clichés to avoid:** *double-edged sword*, *a coin has two sides*, *in a nutshell*, *last but not least*, *since time immemorial*.\n\n**Tone:** calm and reasoned. Strong positions are fine; mockery and emotional language are not."
      }
    ],
    facts: [
      {
        name: "Concision",
        note: "Express the idea in as few words as clarity allows; cut padding such as “due to the fact that”."
      },
      {
        name: "Formal register",
        note: "No contractions, slang or “you”; avoid exaggeration."
      },
      {
        name: "Hedging",
        note: "Words like may, suggests, arguably, used for genuinely uncertain claims."
      },
      {
        name: "Active voice",
        note: "The doer comes first (The government raised the tax); usually clearer and shorter."
      }
    ],
    quiz: [
      {
        q: "Which is the most concise way to say “due to the fact that”?",
        options: [
          "owing to the fact that",
          "in view of the fact that",
          "on account of the fact that",
          "because"
        ],
        answer: 3,
        why: "One word does the job of five."
      },
      {
        q: "Which sentence suits formal GP register?",
        options: [
          "You can't trust what you read online.",
          "Online info is kinda unreliable.",
          "Information found online is not always reliable.",
          "Literally nothing online is true."
        ],
        answer: 2,
        why: "It avoids contractions, slang, “you” and exaggeration."
      },
      {
        q: "Which sentence uses the active voice?",
        options: [
          "The law was passed in 2020.",
          "Parliament passed the law.",
          "The law has been passed.",
          "It was decided that the law be passed."
        ],
        answer: 1,
        why: "The doer (Parliament) is the subject of the verb."
      },
      {
        q: "When should you hedge a claim?",
        options: [
          "When the claim is genuinely uncertain",
          "In every sentence",
          "Never",
          "Only in the introduction"
        ],
        answer: 0,
        why: "Hedging should reflect real uncertainty, not habit."
      }
    ],
    written: {
      prompt: "Rewrite this paragraph in formal, precise and concise English, in no more than 60 words: “In this day and age, it is important to note that a lot of young people are, like, literally always on their phones, and you can see that this has a big effect on stuff like their sleep and their school work, which is kind of bad due to the fact that exams are important.”",
      outline: "Removes padding (in this day and age, it is important to note, due to the fact that); removes slang and exaggeration (like, literally, kind of, stuff); replaces 'you'; precise vocabulary (e.g. 'Many teenagers spend several hours a day on their phones, which may reduce their sleep and harm their concentration on schoolwork, a serious concern in an examination year'); hedges the causal claim; within 60 words; grammatically accurate; meaning preserved."
    },
    cards: [
      [
        "Concise version of “at this point in time”",
        "Now."
      ],
      [
        "Three features of formal register",
        "No contractions, no slang, no “you”."
      ],
      [
        "Why vary sentence length?",
        "Short sentences add emphasis; complex ones show relationships between ideas."
      ],
      [
        "Two clichés to avoid",
        "“Double-edged sword” and “since time immemorial” (also “in a nutshell”)."
      ]
    ]
  },
  {
    id: "gp-data",
    grade: 12,
    title: "Reading data and statistics critically",
    summary: "Percentages and percentage points, rates, averages, samples and misleading graphs: how to use and question numbers in arguments.",
    sections: [
      {
        title: "Percentages, rates and averages",
        body: "**Percentage change** = change ÷ original × 100.\n\n*Example:* a bus fare rises from Rs 40 to Rs 50. Change = 10; 10 ÷ 40 × 100 = **25%**. If it then falls by 20%, it returns to Rs 40 (20% of 50 = 10). A rise and fall of the same percentage do **not** cancel out.\n\n**Percentage points vs per cent:** unemployment rising from 6% to 8% is a rise of **2 percentage points**, but a **33% increase** (2 ÷ 6). Both are correct; a writer may choose the one that sounds more dramatic.\n\n**Absolute vs relative:** *“Crime doubled”* may mean 2 cases became 4. Always ask for the **base number**.\n\n**Rates per head:** compare places of different size using a rate.\n\n| Town | Residents | Thefts | Thefts per 1 000 |\n|---|---|---|---|\n| A | 12 000 | 60 | 5 |\n| B | 4 000 | 30 | 7.5 |\n\nTown A has more thefts, but town B has the **higher rate**.\n\n**Mean vs median:** for incomes Rs 30 000, 40 000, 50 000, 60 000 and 220 000, the mean is **Rs 80 000** but the median is **Rs 50 000**. One very high value pulls the mean up, so the median better shows the typical person."
      },
      {
        title: "Questioning the source and the graph",
        body: "Before trusting a statistic, ask:\n\n1. **Who** collected it, and do they benefit from the result?\n2. **How big and how representative** was the sample? An online poll of 50 volunteers tells you about people who answer online polls, not the whole country.\n3. **When** was it collected? Is it still relevant?\n4. **What exactly was measured?** *“Satisfied”* may mean anything from “slightly” to “very”.\n5. **Correlation or causation?** Two trends moving together may share a third cause.\n\n**Misleading graphs:**\n- A **truncated y-axis** (starting at 90 instead of 0) makes small differences look huge.\n- **Uneven scales** or missing labels hide the real pattern.\n- **Cherry-picked time periods** show only the part that suits the argument.\n- **Pictograms** where the icon grows in height and width exaggerate the increase.\n\n**Using data in your own essays:** one accurate, well-explained figure is worth more than three vague or invented ones. If you are not sure of a number, describe the trend instead (*“tourist arrivals fell sharply in 2020”*). Never invent statistics."
      }
    ],
    facts: [
      {
        name: "Percentage change",
        note: "Change ÷ original value × 100."
      },
      {
        name: "Percentage points",
        note: "The simple difference between two percentages (6% to 8% is 2 points, a 33% rise)."
      },
      {
        name: "Median",
        note: "The middle value; less affected by extreme values than the mean."
      },
      {
        name: "Rate per head",
        note: "Divide by population to compare places of different sizes fairly."
      },
      {
        name: "Truncated axis",
        note: "A y-axis that does not start at zero can exaggerate small differences."
      }
    ],
    quiz: [
      {
        q: "A price rises from Rs 40 to Rs 50. What is the percentage increase?",
        options: [
          "25%",
          "20%",
          "10%",
          "50%"
        ],
        answer: 0,
        why: "10 ÷ 40 × 100 = 25%."
      },
      {
        q: "A rate rises from 6% to 8%. Which statement is correct?",
        options: [
          "It rose by 2%",
          "It rose by 8 percentage points",
          "It rose by 33 percentage points",
          "It rose by 2 percentage points, a 33% increase"
        ],
        answer: 3,
        why: "The difference is 2 points; 2 ÷ 6 ≈ 33%."
      },
      {
        q: "What is the median of 3, 4, 5, 6 and 22?",
        options: [
          "8",
          "5",
          "4",
          "22"
        ],
        answer: 1,
        why: "5 is the middle value; the mean would be 8."
      },
      {
        q: "Why might an online poll of 50 volunteers be unreliable?",
        options: [
          "Online polls are illegal",
          "50 is an even number",
          "The sample is small and self-selected, so not representative",
          "Volunteers always lie"
        ],
        answer: 2,
        why: "Small, self-selected samples rarely represent the population."
      }
    ],
    written: {
      prompt: "A news site reports: “Town A is far more dangerous than Town B: it had 60 thefts last year, Town B only 30.” Town A has 12 000 residents and Town B has 4 000. (a) Calculate the thefts per 1 000 residents in each town. (b) Evaluate the claim, giving three other questions you would ask about the data.",
      outline: "(a) A: 60 ÷ 12 = 5 per 1 000; B: 30 ÷ 4 = 7.5 per 1 000. (b) Claim misleading: compares absolute numbers, not rates; per head Town B has the higher rate. Other questions: one year only (trend over several years?); how thefts were recorded/reported (reporting rates may differ); who published it and why; are visitors/tourists or commuters included; definition of theft; 'dangerous' covers more than theft. Clear judgement."
    },
    cards: [
      [
        "Percentage points vs per cent",
        "Points = simple difference; per cent change = difference ÷ original × 100."
      ],
      [
        "When is the median better than the mean?",
        "When extreme values would distort the mean, e.g. incomes."
      ],
      [
        "Five questions to ask of any statistic",
        "Who? Sample? When? What was measured? Correlation or cause?"
      ],
      [
        "What does a truncated axis do?",
        "Exaggerates small differences by not starting at zero."
      ]
    ]
  },
  {
    id: "gp-timed",
    grade: 12,
    title: "Timed essay practice",
    summary: "How to choose a question, plan quickly, write 400–600 words in the time allowed, and check your work.",
    sections: [
      {
        title: "The essay paper and a time plan",
        body: "In the General Paper essay paper you choose **one question** from a list covering many areas and write an argumentative essay of about **400–600 words** in **1 hour 15 minutes**.\n\n**A 75-minute plan:**\n\n| Minutes | Task |\n|---|---|\n| 0–10 | read all questions, choose one, unpack it and plan |\n| 10–65 | write: introduction, 4–5 paragraphs, conclusion (about 10 minutes per paragraph) |\n| 65–75 | check accuracy, relevance and the conclusion |\n\n**Choosing a question:** pick the one where you can give **specific examples** for both sides, not just the topic you like best. Read the question twice: a question about *“the role of the state in sport”* is not a general question about sport.\n\n**The 10-minute plan:**\n1. Underline key terms and absolute words.\n2. Brainstorm points for **and** against in two columns; add one example to each.\n3. Decide your thesis.\n4. Choose the best 4–5 points and order them, saving your strongest for last or placing a counter-argument before your rebuttal.\n\nDo not write out sentences while planning; note words only."
      },
      {
        title: "Writing under pressure and checking",
        body: "**While writing:**\n- Keep the **question's key words** in view and echo them in each topic sentence.\n- Glance at the clock after each paragraph. If you are behind, shorten the remaining paragraphs; never skip the conclusion.\n- If you forget an example, use a **reasoned general point** (*“in many coastal economies…”*) rather than inventing a fact.\n- Aim for quality over length: 550 clear words beat 800 rushed ones.\n\n**The 10-minute check:**\n- Does every paragraph answer **this** question?\n- Does the conclusion match the thesis?\n- Common slips: subject–verb agreement, missing articles, *their/there*, *its/it's*, comma splices, unfinished sentences.\n- Neat corrections: a single line through the error.\n\n**Practising at home:**\n1. Do one full timed essay every week. Use a kitchen timer; no notes, no phone.\n2. A parent or partner marks it with the checklist: thesis, relevance, examples, analysis, balance, accuracy.\n3. Rewrite your weakest paragraph the next day.\n4. Keep a list of the errors you repeat and check for those first in your next essay."
      }
    ],
    facts: [
      {
        name: "Essay paper format",
        note: "Answer one question from a choice; about 400–600 words in 1 hour 15 minutes."
      },
      {
        name: "Time plan",
        note: "About 10 minutes planning, 55 writing, 10 checking."
      },
      {
        name: "Choosing a question",
        note: "Choose the one where you have specific examples for both sides."
      },
      {
        name: "If short of time",
        note: "Shorten the remaining paragraphs but always write a conclusion."
      }
    ],
    quiz: [
      {
        q: "How should you choose your essay question?",
        options: [
          "Pick the first one",
          "Pick the topic you like best",
          "Pick the one with specific examples you can use on both sides",
          "Pick the shortest question"
        ],
        answer: 2,
        why: "Examples and balance are what earn marks."
      },
      {
        q: "About how long should you spend planning?",
        options: [
          "1 minute",
          "10 minutes",
          "30 minutes",
          "No time at all"
        ],
        answer: 1,
        why: "Ten minutes gives a clear plan and leaves time to write."
      },
      {
        q: "You realise you are behind time. What should you do?",
        options: [
          "Shorten the remaining paragraphs and still write a conclusion",
          "Skip the conclusion",
          "Start a new question",
          "Stop writing"
        ],
        answer: 0,
        why: "A complete essay with a conclusion scores better than an unfinished one."
      },
      {
        q: "You cannot remember an exact figure. What is best?",
        options: [
          "Invent a precise number",
          "Leave a blank",
          "Give up the point",
          "Describe the trend in general terms without an invented number"
        ],
        answer: 3,
        why: "Invented facts damage credibility; a reasoned general point is safer."
      }
    ],
    written: {
      prompt: "Timed practice (75 minutes, 400–600 words). Choose ONE: (a) “Sport has become too much of a business.” Discuss. (b) How far should young people be involved in decisions that affect their community? (c) “Advertising does more harm than good.” How far do you agree? Hand in your plan with the essay.",
      outline: "Mark with the checklist: (1) Plan present, with both sides and a thesis. (2) Introduction defines key terms and states a qualified thesis. (3) 4–5 PEEEL paragraphs, each relevant to the exact question. (4) Specific, accurate examples (e.g. (a) broadcasting rights, sponsorship, ticket prices, amateur and community sport; (b) youth councils, school councils, voting age debates, environmental clubs; (c) consumer information versus pressure, children's advertising rules, funding of free media). (5) Counter-argument developed and answered. (6) Conclusion weighs and matches the thesis. (7) Accurate, formal, concise English; 400–600 words."
    },
    cards: [
      [
        "Length and time of the GP essay",
        "About 400–600 words in 1 hour 15 minutes."
      ],
      [
        "Four steps of a 10-minute plan",
        "Unpack, brainstorm both sides with examples, thesis, choose and order points."
      ],
      [
        "Five slips to check for",
        "Agreement, articles, their/there, its/it's, comma splices."
      ],
      [
        "Never skip the…",
        "Conclusion."
      ]
    ]
  },
  {
    id: "revision-gp-12",
    grade: 12,
    title: "Year revision",
    summary: "Bringing together the year's skills: what examiners reward, the most common weaknesses, and a revision plan for essays and comprehension.",
    sections: [
      {
        title: "What examiners reward",
        body: "General Paper essays are judged on two broad areas.\n\n**Content and argument:**\n- **Relevance**: answering the exact question asked, including its key words and limits.\n- **Range and accuracy of examples**: specific, correct and varied (local, regional, global).\n- **Analysis and evaluation**: explaining why points matter, weighing them, and reaching a judgement.\n- **Balance**: treating other views fairly, then responding to them.\n\n**Use of English:**\n- **Accuracy**: grammar, spelling, punctuation.\n- **Range**: precise vocabulary and varied sentence structure.\n- **Organisation**: a clear introduction, paragraphs with topic sentences, linking words, a conclusion.\n\n**Comprehension skills** (from the reasoning units): identifying flaws in arguments, judging sources and evidence, reading data critically, and answering in your own words.\n\n**The year's toolkit:**\n\n| Skill | Unit |\n|---|---|\n| Unpacking questions, thesis | planning |\n| Introductions and conclusions | introductions |\n| PEEEL paragraphs | paragraphs |\n| Arguments on major themes | science, society, environment, politics |\n| Concise formal style | style |\n| Questioning numbers | data |"
      },
      {
        title: "Common weaknesses and a revision plan",
        body: "**Common weaknesses and fixes:**\n\n| Weakness | Fix |\n|---|---|\n| Answering the topic, not the question | Echo the question's key words in every topic sentence |\n| Vague examples (*“many countries”*) | Name the country, policy, event or year |\n| One-sided essay | Develop a counter-argument, then rebut or qualify it |\n| Description without analysis | Ask *so what?* after each example |\n| Summary conclusion | Weigh the arguments and give a final judgement |\n| Informal language | Formal register; no contractions or slang |\n\n**A four-week plan:**\n- **Week 1:** reread your notes on each theme; make a one-page sheet per theme with **key concepts and three examples**.\n- **Week 2:** plan one essay a day (10 minutes each) from mixed themes.\n- **Week 3:** two full timed essays and one comprehension practice; mark them with the checklist.\n- **Week 4:** rewrite your weakest paragraphs; review your personal error list; practise introductions and conclusions.\n\nRead a quality newspaper or news site for 15 minutes a day and note one example a day with its date and source: next year's A Level work builds on this bank."
      }
    ],
    facts: [
      {
        name: "Two areas of assessment",
        note: "Content and argument (relevance, examples, analysis, balance) and use of English (accuracy, range, organisation)."
      },
      {
        name: "The “so what?” test",
        note: "After each example, explain why it matters to the question."
      },
      {
        name: "Specific examples",
        note: "Name the country, policy, event or year rather than saying “many countries”."
      },
      {
        name: "Daily reading habit",
        note: "15 minutes of quality news a day, noting one dated example."
      }
    ],
    quiz: [
      {
        q: "Which is the most specific example?",
        options: [
          "Many countries have problems.",
          "Mauritius was hit by the Wakashio oil spill in 2020.",
          "Some islands had a disaster.",
          "Pollution happens everywhere."
        ],
        answer: 1,
        why: "It names the place, event and year."
      },
      {
        q: "An essay describes many examples but never explains why they matter. Its main weakness is:",
        options: [
          "poor spelling",
          "being too short",
          "lack of analysis",
          "too many counter-arguments"
        ],
        answer: 2,
        why: "Analysis explains the significance of examples."
      },
      {
        q: "How do you fix a one-sided essay?",
        options: [
          "Add more examples for the same side",
          "Write a longer conclusion",
          "Remove the thesis",
          "Develop a counter-argument and then respond to it"
        ],
        answer: 3,
        why: "Balance means treating other views fairly before answering them."
      },
      {
        q: "Which belongs to “use of English” rather than “content”?",
        options: [
          "Accuracy of grammar and punctuation",
          "Range of examples",
          "Relevance to the question",
          "Balance of arguments"
        ],
        answer: 0,
        why: "Grammar and punctuation are part of language accuracy."
      }
    ],
    written: {
      prompt: "Choose one essay you wrote this year. (a) Mark it against the checklist (relevance, examples, analysis, balance, accuracy, organisation), giving a short comment on each. (b) Rewrite its introduction and its weakest body paragraph to fix the problems you found.",
      outline: "Honest, specific self-assessment under each of the six headings, with quoted evidence from the essay. Rewritten introduction has context, definitions, scope and a qualified thesis. Rewritten paragraph follows PEEEL, includes a specific accurate example, analysis ('so what?') and evaluation, links to the question, formal concise English. Improvements clearly match the weaknesses identified."
    },
    cards: [
      [
        "Six things on the essay checklist",
        "Relevance, examples, analysis, balance, accuracy, organisation."
      ],
      [
        "Fix for answering the topic instead of the question",
        "Echo the question's key words in each topic sentence."
      ],
      [
        "What goes on a one-page theme sheet?",
        "Key concepts and three specific examples."
      ],
      [
        "The “so what?” test",
        "After each example, explain why it matters to the question."
      ]
    ]
  }
];
