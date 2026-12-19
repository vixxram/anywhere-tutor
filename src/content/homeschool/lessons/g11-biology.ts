import type { HsLesson } from "../types";

// Grade 11 biology: the full year, one lesson per unit of the year plan, in order.

export const g11Biology: HsLesson[] = [
  {
    id: "inheritance",
    grade: 11,
    title: "Inheritance and genetics",
    summary: "DNA, genes and alleles, dominant and recessive, and genetic crosses with Punnett squares.",
    sections: [
      {
        title: "Genes and alleles",
        body: "**DNA** carries the genetic code. A **gene** is a section of DNA that codes for a protein. Genes are on **chromosomes**; human body cells have **46 chromosomes (23 pairs)**; sex cells (gametes) have 23.\n\n**Alleles** are different versions of a gene.\n- **Dominant** allele (capital letter, e.g. B): shows even if only one copy.\n- **Recessive** allele (small letter, b): shows only with two copies.\n- **Homozygous**: two same alleles (BB or bb). **Heterozygous**: different (Bb).\n- **Genotype**: the alleles; **phenotype**: the visible feature."
      },
      {
        title: "Genetic crosses",
        body: "Use a **Punnett square**. Two heterozygous parents, Bb × Bb (B = brown eyes, b = blue):\n\n| | B | b |\n|---|---|---|\n| **B** | BB | Bb |\n| **b** | Bb | bb |\n\nRatio **3 brown : 1 blue**. Probability of blue = **1/4 (25%)**.\n\n**Sex determination**: females XX, males XY. Each child has a **50%** chance of being a boy or a girl.\n\n**Variation** comes from genes, the environment, or both."
      },
      {
        title: "Codominance, blood groups and sex linkage",
        body: "**Codominance:** both alleles in a heterozygote are **fully expressed**; neither is dominant over the other.\n\n**ABO blood groups** are controlled by one gene with **three alleles**: **Iᴬ**, **Iᴮ** and **Iᴼ**. Iᴬ and Iᴮ are **codominant**; both are dominant to Iᴼ.\n\n| Genotype | Blood group (phenotype) |\n|---|---|\n| IᴬIᴬ or IᴬIᴼ | A |\n| IᴮIᴮ or IᴮIᴼ | B |\n| IᴬIᴮ | AB (codominance) |\n| IᴼIᴼ | O |\n\n**Sex-linked characteristics:** some genes are on the **X chromosome** but not on the Y. Males (XY) have only one copy, so a single recessive allele shows in a male. **Red–green colour blindness** is an example. Write the alleles on the X: **Xᴿ** (normal vision) and **Xʳ** (colour-blind).\n- A woman **XᴿXʳ** has normal vision but is a **carrier**.\n- A man **XʳY** is colour-blind; there is no second X to mask the allele.\n- This is why sex-linked conditions are **more common in males**.\n\n**Pure-breeding** organisms are **homozygous** for a feature: when bred together they always produce offspring with that same feature."
      },
      {
        title: "Pedigrees, test crosses and probability",
        body: "**Writing a full genetic diagram** (examiners expect these lines):\n1. Parental **phenotypes**\n2. Parental **genotypes**\n3. **Gametes** (circle them; one allele each)\n4. **Punnett square** of offspring genotypes\n5. Offspring **phenotypes** and the **ratio**\n\n**Test cross:** an organism showing the **dominant** phenotype could be homozygous (BB) or heterozygous (Bb). Cross it with a **homozygous recessive** (bb).\n- If **all** offspring show the dominant feature, the parent is probably **BB**.\n- If about **half** show the recessive feature, the parent is **Bb**.\n\n**Pedigree diagrams** (family trees): squares are males, circles are females; shaded shapes show the feature. If two **unaffected** parents have an **affected** child, the condition must be **recessive** and both parents must be **heterozygous carriers**.\n\n**Ratios are probabilities.** A 3 : 1 ratio means each child has a 3 in 4 chance of the dominant phenotype. Every fertilisation is a separate event: having three boys does not make a fourth child more likely to be a girl. With small families, actual numbers often differ from the expected ratio; large samples get closer to it.\n\n**Monohybrid ratios to know:**\n\n| Cross | Offspring genotypes | Phenotype ratio |\n|---|---|---|\n| AA × aa | all Aa | all dominant |\n| Aa × Aa | 1 AA : 2 Aa : 1 aa | 3 : 1 |\n| Aa × aa | 1 Aa : 1 aa | 1 : 1 |"
      },
      {
        title: "Worked examples",
        body: "**Example 1: a 3 : 1 cross.** In guinea pigs, black fur (B) is dominant to white (b). Two heterozygous black guinea pigs are crossed.\n- Parents: black × black; genotypes Bb × Bb\n- Gametes: B, b and B, b\n- Offspring: BB, Bb, Bb, bb → **3 black : 1 white**\n- In a litter of 12, expect about **3 white**.\n\n**Example 2: a test cross.** A black guinea pig of unknown genotype is crossed with a white one (bb). Of 10 young, 5 are white.\n- White young are bb, so they received a b from **each** parent.\n- The black parent must be **Bb**.\n\n**Example 3: blood groups.** A man of group A (IᴬIᴼ) and a woman of group B (IᴮIᴼ) have children.\n- Gametes: Iᴬ, Iᴼ and Iᴮ, Iᴼ\n- Offspring: IᴬIᴮ (AB), IᴬIᴼ (A), IᴮIᴼ (B), IᴼIᴼ (O)\n- Each blood group has a **25%** chance.\n\n**Example 4: colour blindness.** A carrier woman (XᴿXʳ) and a man with normal vision (XᴿY).\n- Offspring: XᴿXᴿ (normal girl), XᴿXʳ (carrier girl), XᴿY (normal boy), XʳY (colour-blind boy)\n- Chance that a **son** is colour-blind = **1 in 2 (50%)**; no daughters are colour-blind."
      },
      {
        title: "Common mistakes",
        body: "- **Using different letters for one gene**, e.g. T and s. Use the **same letter**, capital for dominant and small for recessive.\n- **Writing gametes with two alleles.** Each gamete carries **one** allele of each gene.\n- **Saying \"the dominant allele is more common\".** Dominance is about which allele is expressed, not how common it is.\n- **Treating ratios as guarantees.** A 3 : 1 ratio is a probability; a family of four may have no white young at all.\n- **Forgetting the Y** in sex-linked crosses. The Y carries no allele for the gene; write XʳY, not XʳYʳ.\n- **Mixing up genotype and phenotype** in the final line. Give both, clearly labelled.\n\n**Exam tips**\n- Show every line of the genetic diagram; most marks are for method.\n- When asked for a probability, give it as a **fraction, ratio or percentage** as the question asks."
      }
    ],
    facts: [
      {
        name: "Allele",
        note: "A different version of the same gene."
      },
      {
        name: "Dominant and recessive",
        note: "Dominant shows with one copy; recessive needs two copies."
      },
      {
        name: "Human chromosomes",
        note: "46 in body cells (23 pairs); 23 in gametes."
      },
      {
        name: "Codominance",
        note: "Both alleles are expressed in the heterozygote, e.g. IᴬIᴮ gives blood group AB."
      },
      {
        name: "Test cross",
        note: "Cross a dominant-phenotype organism with a homozygous recessive to find its genotype."
      },
      {
        name: "Sex linkage",
        note: "Genes on the X chromosome; recessive conditions such as colour blindness are more common in males."
      },
      {
        name: "Monohybrid ratios",
        note: "Aa × Aa gives 3 : 1; Aa × aa gives 1 : 1."
      }
    ],
    quiz: [
      {
        q: "An organism with genotype Tt is:",
        options: [
          "homozygous dominant",
          "heterozygous",
          "homozygous recessive",
          "a gamete"
        ],
        answer: 1,
        why: "Two different alleles."
      },
      {
        q: "Bb × bb. Probability of bb?",
        options: [
          "0%",
          "25%",
          "50%",
          "100%"
        ],
        answer: 2,
        why: "Half the offspring are bb."
      },
      {
        q: "How many chromosomes in a human sperm cell?",
        options: [
          "46",
          "23",
          "92",
          "22"
        ],
        answer: 1,
        why: "Gametes have half: 23."
      },
      {
        q: "Phenotype means:",
        options: [
          "the alleles",
          "the visible characteristic",
          "the DNA code",
          "the chromosome number"
        ],
        answer: 1,
        why: "Phenotype is what you see."
      },
      {
        q: "A man of blood group AB and a woman of group O have children. Which blood groups can the children have?",
        options: [
          "A or B",
          "AB or O",
          "A, B, AB or O",
          "O only"
        ],
        answer: 0,
        why: "IᴬIᴮ × IᴼIᴼ gives only IᴬIᴼ (group A) and IᴮIᴼ (group B)."
      },
      {
        q: "What is a test cross?",
        options: [
          "Crossing two heterozygotes",
          "Crossing an organism with the dominant phenotype with a homozygous recessive one",
          "Crossing two pure-breeding dominants",
          "Crossing plants of two different species"
        ],
        answer: 1,
        why: "The recessive parent shows which alleles the unknown parent passes on."
      },
      {
        q: "What term describes two alleles that are both expressed in a heterozygote?",
        options: [
          "Recessive",
          "Homozygous",
          "Codominant",
          "Mutant"
        ],
        answer: 2,
        why: "In codominance neither allele masks the other."
      },
      {
        q: "A carrier mother (XᴿXʳ) and a father with normal vision (XᴿY) have a son. What is the chance he is colour-blind?",
        options: [
          "0%",
          "25%",
          "100%",
          "50%"
        ],
        answer: 3,
        why: "A son gets his X from his mother, and half her eggs carry Xʳ."
      },
      {
        q: "Two heterozygous tall pea plants (Tt × Tt) produce 400 seeds. About how many grow into short plants?",
        options: [
          "100",
          "200",
          "300",
          "0"
        ],
        answer: 0,
        why: "One in four offspring is tt, and 400 ÷ 4 = 100."
      },
      {
        q: "Pure-breeding means:",
        options: [
          "heterozygous for the feature",
          "homozygous for the feature",
          "always showing the dominant feature",
          "produced by mitosis only"
        ],
        answer: 1,
        why: "Pure-breeding organisms have two identical alleles, so they breed true."
      }
    ],
    written: {
      prompt: "In pea plants, tall (T) is dominant to short (t). A heterozygous tall plant is crossed with a short plant. Draw a Punnett square and give the expected ratio of tall to short offspring. Explain your answer using the words genotype, phenotype, dominant and recessive.",
      outline: "Tt × tt. Offspring: Tt, Tt, tt, tt. Ratio 1 tall : 1 short (50%). Tall phenotype needs at least one dominant T; short needs two recessive t. Terms used correctly."
    },
    practice: [
      {
        prompt: "In guinea pigs, black fur (B) is dominant to white fur (b). Two heterozygous black guinea pigs are crossed. (a) Draw a full genetic diagram. (b) Give the expected phenotype ratio. (c) They have 12 young. How many would you expect to be white?",
        outline: "(a) Parent genotypes Bb × Bb (1); gametes B, b and B, b (1); offspring BB, Bb, Bb, bb in a Punnett square (1). (b) 3 black : 1 white (1). (c) 12 ÷ 4 = 3 (1). Total 5."
      },
      {
        prompt: "Mr and Mrs Ramsamy have blood groups A and B. Their first child has blood group O. (a) Explain what this tells you about the parents' genotypes. (b) Draw a genetic diagram to show the possible blood groups of their children. (c) What is the probability that their next child is group AB? (d) Explain why blood group shows codominance. (e) Mrs Ramsamy's father was colour-blind but she has normal vision. Using Xᴿ and Xʳ, give her genotype and calculate the probability that a son of hers is colour-blind if her husband has normal vision.",
        outline: "(a) Child is IᴼIᴼ, so received Iᴼ from each parent (1); father IᴬIᴼ and mother IᴮIᴼ (1). (b) Gametes Iᴬ, Iᴼ and Iᴮ, Iᴼ (1); offspring IᴬIᴮ, IᴬIᴼ, IᴮIᴼ, IᴼIᴼ (1) with groups AB, A, B, O (1). (c) 1/4 or 25% (1). (d) In IᴬIᴮ both alleles are expressed, giving AB (1). (e) She inherited Xʳ from her father, so XᴿXʳ (1); sons get X from mother: 1/2 chance of Xʳ (1), so 50% (1). Total 10."
      }
    ],
    cards: [
      [
        "Genotype vs phenotype",
        "Genotype: alleles. Phenotype: visible feature."
      ],
      [
        "Sex chromosomes of a male",
        "XY."
      ],
      [
        "Ratio from Aa × Aa",
        "3 dominant : 1 recessive."
      ],
      [
        "Codominance",
        "Both alleles expressed in the heterozygote (e.g. blood group AB)"
      ],
      [
        "Genotype for blood group O",
        "IᴼIᴼ"
      ],
      [
        "Purpose of a test cross",
        "To find whether a dominant-looking organism is homozygous or heterozygous"
      ],
      [
        "Why are sex-linked conditions more common in males?",
        "Males have one X, so one recessive allele shows"
      ]
    ]
  },
  {
    id: "cell-division",
    grade: 11,
    title: "Mitosis, meiosis and chromosomes",
    summary: "How chromosomes carry genes, how cells divide by mitosis for growth and by meiosis to make gametes.",
    sections: [
      {
        title: "Chromosomes, genes and DNA",
        body: "The **nucleus** contains **chromosomes**, long threads of **DNA**. A **gene** is a length of DNA that codes for one protein, and so controls one characteristic.\n\n- Human body cells have **46 chromosomes** in **23 pairs**. One of each pair came from each parent.\n- A cell with two sets of chromosomes is **diploid** (2n = 46).\n- **Gametes** (sperm and egg cells) have **one set**: they are **haploid** (n = 23).\n- At fertilisation, two haploid gametes fuse to make a diploid **zygote**: 23 + 23 = 46.\n\nOne pair are the **sex chromosomes**: **XX** in females, **XY** in males. Every egg carries an X; half the sperm carry X and half carry Y, so each child has a **50% chance** of being a boy or a girl.\n\n**DNA structure:** two strands twisted into a **double helix**, joined by pairs of **bases**: **A pairs with T** and **C pairs with G**. The order of bases is the code for the order of amino acids in a protein."
      },
      {
        title: "Mitosis",
        body: "**Mitosis** is cell division that makes **two genetically identical** diploid cells.\n\nBefore dividing, each chromosome **copies itself**. During mitosis the copies are pulled to opposite ends of the cell, and the cell splits, so each new cell gets a full, identical set.\n\n**Mitosis is used for:**\n- **growth** (a baby grows from one zygote to trillions of cells)\n- **repair** of damaged tissue (healing a grazed knee)\n- **replacing** worn-out cells (skin, the lining of the gut)\n- **asexual reproduction** (new sugar-cane plants grown from stem cuttings are clones of the parent)\n\n**Stem cells** are unspecialised cells that can divide by mitosis and then **differentiate** into specialised cells. They are found in embryos and in some adult tissues such as bone marrow, which makes new blood cells.\n\nWhen mitosis goes out of control, cells divide again and again and form a **tumour**: this is how **cancer** begins."
      },
      {
        title: "Meiosis",
        body: "**Meiosis** is cell division that makes **gametes**. It happens in the **testes** and **ovaries** (and in anthers and ovules in plants).\n\n- The chromosome number is **halved**: diploid → haploid.\n- One cell divides **twice** to give **four** cells.\n- The new cells are **genetically different** from each other and from the parent, because chromosome pairs are shuffled and swap sections.\n\n| | Mitosis | Meiosis |\n|---|---|---|\n| Number of divisions | 1 | 2 |\n| Cells produced | 2 | 4 |\n| Chromosome number | stays diploid (46) | halved to haploid (23) |\n| Genetically | identical | different (variation) |\n| Used for | growth, repair, asexual reproduction | making gametes |\n\n**Why meiosis matters:** without halving, the chromosome number would double in each generation. The shuffling also creates **variation**, which helps a species survive changes in its environment."
      },
      {
        title: "From DNA to protein",
        body: "A gene's base sequence is a code for the **sequence of amino acids** in a protein. Each group of **three bases** codes for **one amino acid**. The protein's amino-acid sequence decides its **shape**, and its shape decides its **job** (for example, an enzyme's active site or an antibody's binding site).\n\n**How a protein is made (outline):**\n1. In the **nucleus**, the gene is copied into a molecule of **messenger RNA (mRNA)**. DNA itself stays in the nucleus.\n2. The mRNA moves out into the **cytoplasm** to a **ribosome**.\n3. The ribosome reads the bases and joins **amino acids** in the right order.\n4. The chain folds into the protein.\n\n**All body cells have the same genes**, but each type of cell **switches on** only the genes it needs. A red blood cell precursor makes haemoglobin; a cell in the pancreas makes insulin and digestive enzymes.\n\n**How a mutation can change a protein:** a change in the base sequence can change an amino acid, which can change the protein's shape so it no longer works (as in sickle-cell anaemia).\n\n**Mitosis step by step (simple outline):**\n1. The DNA of each chromosome is **copied** (replicated), so each chromosome has two identical strands joined together.\n2. The chromosomes **shorten and thicken** and line up in the middle of the cell.\n3. The copies are **pulled apart** to opposite ends.\n4. A new nucleus forms at each end and the **cytoplasm divides**.\n\n**Cell numbers grow quickly:** one cell → 2 → 4 → 8; after n divisions there are **2ⁿ** cells."
      },
      {
        title: "Worked examples",
        body: "**Example 1: base percentages.** In a DNA molecule, 30% of the bases are adenine (A). Find the percentages of T, C and G.\n- A pairs with T, so **T = 30%**.\n- A + T = 60%, so C + G = 40%.\n- C pairs with G, so **C = 20%** and **G = 20%**.\n\n**Example 2: chromosome numbers.** A dog's body cells have 78 chromosomes.\n- A skin cell made by **mitosis**: **78** (diploid, identical).\n- A sperm cell made by **meiosis**: 78 ÷ 2 = **39** (haploid).\n- The zygote after fertilisation: 39 + 39 = **78**.\n\n**Example 3: counting cells.** A bacterium divides every 20 minutes. Starting with one cell, how many after 2 hours?\n- 2 hours = 120 minutes = 6 divisions\n- 2⁶ = **64 cells** (assuming none die and conditions stay ideal).\n\n**Example 4: a complementary strand.** One DNA strand reads **A A T G C C**. The matching strand reads **T T A C G G**. These six bases code for **two** amino acids (three bases each)."
      },
      {
        title: "Common mistakes",
        body: "- **Confusing gene, allele, chromosome and DNA.** DNA is the molecule; a chromosome is a long DNA thread; a gene is a section of it; alleles are versions of a gene.\n- **Saying meiosis makes \"two\" cells.** It makes **four** genetically different cells.\n- **Saying gametes are made by mitosis in humans.** Human gametes are made by **meiosis**.\n- **Pairing A with G.** The pairs are **A–T** and **C–G** only.\n- **Saying cells in different organs have different genes.** They have the **same** genes, but different genes are switched on.\n- **Saying the Y chromosome comes from the mother.** The mother gives an X; the **father's sperm** decides the sex.\n\n**Exam tips**\n- In compare questions, use a **table** or \"whereas\" sentences, one point per difference.\n- Always state chromosome numbers with the word **diploid** or **haploid**."
      }
    ],
    facts: [
      {
        name: "Gene",
        note: "A length of DNA on a chromosome that codes for a protein."
      },
      {
        name: "Diploid and haploid",
        note: "Diploid cells have two sets of chromosomes (46 in humans); haploid gametes have one set (23)."
      },
      {
        name: "Mitosis",
        note: "One division giving two genetically identical diploid cells; for growth, repair and asexual reproduction."
      },
      {
        name: "Meiosis",
        note: "Two divisions giving four genetically different haploid gametes."
      },
      {
        name: "Base pairing",
        note: "In DNA, A pairs with T and C pairs with G."
      },
      {
        name: "Protein synthesis",
        note: "A gene is copied to mRNA in the nucleus; ribosomes join amino acids in the order coded by the bases."
      },
      {
        name: "Triplet code",
        note: "Three bases code for one amino acid."
      }
    ],
    quiz: [
      {
        q: "How many chromosomes are in a human sperm cell?",
        options: [
          "46",
          "23",
          "92",
          "22"
        ],
        answer: 1,
        why: "Gametes are haploid: 23 chromosomes."
      },
      {
        q: "Which process repairs a cut in the skin?",
        options: [
          "Meiosis",
          "Fertilisation",
          "Mitosis",
          "Mutation"
        ],
        answer: 2,
        why: "Mitosis makes identical cells for growth and repair."
      },
      {
        q: "One strand of DNA reads A T G C. What is the matching strand?",
        options: [
          "T A C G",
          "A T G C",
          "G C A T",
          "C G T A"
        ],
        answer: 0,
        why: "A pairs with T and G pairs with C."
      },
      {
        q: "What is true of the cells produced by meiosis?",
        options: [
          "Two identical diploid cells",
          "Four identical diploid cells",
          "Two different haploid cells",
          "Four genetically different haploid cells"
        ],
        answer: 3,
        why: "Meiosis gives four haploid cells that differ genetically."
      },
      {
        q: "If 30% of the bases in a DNA molecule are adenine, what percentage are guanine?",
        options: [
          "30%",
          "70%",
          "20%",
          "40%"
        ],
        answer: 2,
        why: "T is also 30%, leaving 40% for C and G, which are equal at 20% each."
      },
      {
        q: "A dog's body cells have 78 chromosomes. How many are in a dog's egg cell?",
        options: [
          "78",
          "156",
          "23",
          "39"
        ],
        answer: 3,
        why: "Meiosis halves the number: 78 ÷ 2 = 39."
      },
      {
        q: "Where in a cell are proteins made?",
        options: [
          "Ribosomes",
          "Nucleus",
          "Cell membrane",
          "Vacuole"
        ],
        answer: 0,
        why: "Ribosomes join amino acids into proteins."
      },
      {
        q: "What carries a copy of a gene's code from the nucleus to the cytoplasm?",
        options: [
          "DNA",
          "mRNA",
          "An enzyme",
          "A chromosome pair"
        ],
        answer: 1,
        why: "Messenger RNA is a copy of the gene that leaves the nucleus."
      },
      {
        q: "A bacterium divides every 20 minutes. Starting from one cell, how many cells are there after 2 hours?",
        options: [
          "12",
          "32",
          "64",
          "128"
        ],
        answer: 2,
        why: "Six divisions give 2⁶ = 64 cells."
      },
      {
        q: "In a flowering plant, where does meiosis take place?",
        options: [
          "Root hair cells",
          "Leaf palisade cells",
          "Xylem vessels",
          "The anthers and ovules"
        ],
        answer: 3,
        why: "Meiosis happens where gametes are formed: in the anthers and ovules."
      }
    ],
    written: {
      prompt: "(a) Explain why gametes must be haploid. (b) Give three differences between mitosis and meiosis. (c) Explain why the chance of a baby being a girl is 50%. Use a genetic diagram.",
      outline: "(a) At fertilisation two gametes fuse; if each is haploid (23), the zygote is diploid (46), keeping the chromosome number constant each generation. (b) Any three: mitosis one division, meiosis two; mitosis 2 cells, meiosis 4; mitosis diploid, meiosis haploid; mitosis identical, meiosis genetically different; mitosis for growth/repair, meiosis for gametes. (c) Parents XX × XY; eggs all X; sperm X or Y in equal numbers; offspring XX, XX, XY, XY: 2 in 4 = 50% girls."
    },
    practice: [
      {
        prompt: "(a) A cat's body cells contain 38 chromosomes. How many are in its sperm cells? (b) One DNA strand reads G C A T T A. Write the complementary strand. (c) How many amino acids could this length of DNA code for?",
        outline: "(a) 19 (1), with reason: meiosis halves the number (1). (b) C G T A A T (2). (c) 6 bases ÷ 3 = 2 amino acids (1). Total 5."
      },
      {
        prompt: "(a) Outline how the base sequence of a gene controls the protein made in a cell. (b) Explain why a liver cell and a muscle cell make different proteins even though they contain the same genes. (c) Stem cells from bone marrow can be used to treat some blood diseases. Explain what stem cells are and why they are useful. (d) Explain how uncontrolled mitosis leads to a tumour. (e) A tumour cell divides every 24 hours. How many cells come from one cell after 10 days, assuming none die?",
        outline: "(a) Gene copied to mRNA in nucleus (1); mRNA to ribosome in cytoplasm (1); every three bases code for one amino acid, so base order sets amino-acid order (1); amino-acid order sets protein shape and function (1). (b) Different genes switched on/expressed in each cell type (1). (c) Unspecialised cells that can divide and differentiate into specialised cells (1); can replace damaged or diseased blood cells (1). (d) Control of the cell cycle is lost, so cells keep dividing (1) forming a mass of cells (1). (e) 2¹⁰ = 1 024 cells (2). Total 11."
      }
    ],
    cards: [
      [
        "Human diploid number",
        "46 (23 pairs)."
      ],
      [
        "Mitosis produces…",
        "Two genetically identical diploid cells."
      ],
      [
        "Meiosis produces…",
        "Four genetically different haploid gametes."
      ],
      [
        "Sex chromosomes of a male",
        "XY."
      ],
      [
        "Number of bases coding for one amino acid",
        "Three"
      ],
      [
        "What is mRNA for?",
        "Carries a copy of a gene to the ribosome"
      ],
      [
        "Same genes in every body cell?",
        "Yes, but each cell type switches on only some of them"
      ],
      [
        "Cells after n mitotic divisions from one cell",
        "2ⁿ"
      ]
    ]
  },
  {
    id: "variation-selection",
    grade: 11,
    title: "Variation and natural selection",
    summary: "The causes and kinds of variation, mutation, and how natural and artificial selection change populations.",
    sections: [
      {
        title: "Variation and mutation",
        body: "**Variation** is the differences between individuals of the same species.\n\n| | Continuous | Discontinuous |\n|---|---|---|\n| Values | any value in a range | a few distinct groups |\n| Examples | height, mass, leaf length | blood group, tongue rolling |\n| Graph | histogram, bell-shaped curve | bar chart |\n| Cause | many genes **and** the environment | usually one or a few genes |\n\n**Genetic** variation comes from genes (eye colour, blood group). **Environmental** variation comes from conditions (a scar, a language you speak, the size of a plant given more fertiliser). Many features depend on both: height depends on genes and on diet.\n\nA **mutation** is a **change in a gene or chromosome**. It is the **only source of new alleles**. Most mutations are harmless or harmful; a few are helpful. Mutations happen at random, but their rate is increased by **ionising radiation** (X-rays, gamma rays, UV) and some **chemicals**, such as those in tobacco smoke.\n\n**Example:** sickle-cell anaemia is caused by a mutation in the gene for haemoglobin."
      },
      {
        title: "Natural selection",
        body: "Charles Darwin explained how species change over time. The steps:\n\n1. **Variation:** individuals in a population differ, partly because of genes.\n2. **Overproduction:** more young are produced than the environment can support.\n3. **Struggle for survival:** they **compete** for food, space and mates, and face predators and disease.\n4. **Survival of the fittest:** individuals with features **better adapted** to the environment are more likely to survive.\n5. **Reproduction:** the survivors breed and pass on their **alleles**.\n6. Over many generations, the helpful alleles become **more common** in the population.\n\n**Antibiotic resistance** is natural selection we can watch. A random mutation makes one bacterium resistant. When an antibiotic is used, the other bacteria die but the resistant one survives and multiplies. Soon most of the population is resistant.\n\nTo slow this: take antibiotics **only when prescribed**, **finish the course**, and never use them for viral infections such as colds and flu."
      },
      {
        title: "Artificial selection",
        body: "In **artificial selection (selective breeding)**, **humans** choose which individuals breed, to bring out features useful to us.\n\n1. Choose parents with the desired feature.\n2. Breed them.\n3. Select the best offspring and breed them.\n4. Repeat for many generations.\n\n**Examples:**\n- **Sugar-cane** varieties bred in Mauritius for high sugar content, disease resistance and tolerance of drought or cyclone winds.\n- Dairy cattle that give more milk.\n- Wheat and rice with higher yields.\n- Dog breeds.\n\n| | Natural selection | Artificial selection |\n|---|---|---|\n| Who selects | the environment | humans |\n| Feature favoured | helps survival and reproduction | useful to humans |\n| Speed | usually slow | faster |\n\nA **drawback** of selective breeding is reduced genetic variation, which can leave a whole crop open to a new disease."
      },
      {
        title: "Adaptive features",
        body: "An **adaptive feature** is an **inherited** feature that helps an organism **survive and reproduce** in its environment. Natural selection explains how these features become common.\n\n**Plants adapted to dry places (xerophytes)**, such as cacti and aloes:\n- **thick waxy cuticle** to reduce water loss\n- **few stomata**, often sunk in pits or on the lower surface, surrounded by hairs that trap moist air\n- **rolled leaves** or leaves reduced to **spines**, giving a small surface area\n- **deep or widespread roots** to reach water; **fleshy stems** that store water\n\n**Plants adapted to water (hydrophytes)**, such as water lilies:\n- **stomata on the upper surface** of floating leaves\n- **large air spaces** in leaves and stems so they float and oxygen reaches the roots\n- **thin or absent cuticle**; little supporting xylem, since the water supports them\n\n**Animals:** a fish's streamlined body, a camel's ability to tolerate water loss, or the long beak of a nectar-feeding bird are all adaptive features.\n\n**Sickle-cell anaemia and malaria:** people with **two** sickle-cell alleles have the disease. People with **one** sickle-cell allele (heterozygous) have mild or no symptoms and are **less likely to die from malaria**. In regions where malaria is common, heterozygotes survive and reproduce more, so the sickle-cell allele stays common there. This shows that whether an allele is \"helpful\" depends on the environment.\n\n**Evolution** is the change in the adaptive features of a population over time as a result of natural selection."
      },
      {
        title: "Worked examples",
        body: "**Example 1: choosing a graph.** A class measures the heights of 30 students (continuous data).\n- Group heights into classes, e.g. 140–149 cm, 150–159 cm, and plot a **histogram** (bars touching).\n- Expect a **bell-shaped** distribution: most students near the middle, few very short or very tall.\n- For blood groups (discontinuous), use a **bar chart** with gaps.\n\n**Example 2: a model natural selection answer.** Rats in a sugar-cane store became resistant to a rat poison. Explain.\n1. There was **variation** in the rat population; a few rats had, by **random mutation**, an allele giving resistance.\n2. The poison killed the **non-resistant** rats.\n3. The resistant rats **survived**, with less competition for food.\n4. They **reproduced** and passed the resistance **allele** to their young.\n5. Over **many generations** the allele became common, so most rats were resistant.\n\n**Example 3: a calculation.** In a population of 400 bacteria, 4 are resistant to an antibiotic.\n- Percentage resistant = 4 ÷ 400 × 100 = **1%**.\n- After treatment, only resistant cells survive and multiply; if the population returns to 400, nearly **100%** may be resistant.\n\n**Example 4: classifying variation.** Leaf length in a sugar-cane field varies from 80 cm to 150 cm with every value in between → **continuous**, caused by **genes and environment** (water, fertiliser, light)."
      },
      {
        title: "Common mistakes",
        body: "- **Saying an organism \"decides\" or \"tries\" to adapt.** Individuals do not change on purpose; the **population** changes because better-adapted individuals leave more offspring.\n- **Saying antibiotics cause the mutation.** Mutations happen **at random**; the antibiotic only **selects** the resistant bacteria.\n- **Saying \"the bacteria become immune\".** Bacteria become **resistant**; immunity is about the body's own defences.\n- **Missing the word allele.** Say that the **allele** for the feature is passed on and becomes more frequent.\n- **Thinking environmental variation is inherited.** A scar or a big muscle from training is **not** passed to children.\n- **Drawing a bar chart with touching bars** for discontinuous data. Bars for categories should have **gaps**.\n\n**Exam tips**\n- A full natural selection answer has five links: variation → competition/selection pressure → survival of the better adapted → reproduction → allele passed on and more common over generations.\n- Name the **selection pressure** in context (the antibiotic, the poison, a predator)."
      }
    ],
    facts: [
      {
        name: "Continuous vs discontinuous variation",
        note: "Continuous: any value in a range (height), many genes plus environment. Discontinuous: distinct groups (blood group), few genes."
      },
      {
        name: "Mutation",
        note: "A change in a gene or chromosome; the source of new alleles; rate increased by ionising radiation and some chemicals."
      },
      {
        name: "Natural selection",
        note: "Variation, overproduction, competition, survival of the best adapted, reproduction, passing on alleles."
      },
      {
        name: "Antibiotic resistance",
        note: "A resistant mutant survives antibiotic treatment and multiplies, so resistance spreads."
      },
      {
        name: "Artificial selection",
        note: "Humans choose parents with desired features and breed them over many generations."
      },
      {
        name: "Adaptive feature",
        note: "An inherited feature that helps an organism to survive and reproduce in its environment."
      },
      {
        name: "Xerophyte adaptations",
        note: "Thick waxy cuticle, few or sunken stomata, small leaf surface area, deep roots, water storage."
      },
      {
        name: "Sickle-cell and malaria",
        note: "Heterozygotes are less likely to die of malaria, so the allele stays common where malaria is common."
      }
    ],
    quiz: [
      {
        q: "Which is an example of discontinuous variation?",
        options: [
          "Height",
          "Body mass",
          "Blood group",
          "Hand span"
        ],
        answer: 2,
        why: "Blood group falls into distinct groups (A, B, AB, O)."
      },
      {
        q: "What is the original source of new alleles?",
        options: [
          "Mutation",
          "Natural selection",
          "Mitosis",
          "Selective breeding"
        ],
        answer: 0,
        why: "Only mutation creates new alleles."
      },
      {
        q: "Why should a patient finish a course of antibiotics?",
        options: [
          "To kill viruses as well",
          "To make the antibiotic cheaper",
          "To cause mutations",
          "To kill all the bacteria so resistant ones are less likely to survive"
        ],
        answer: 3,
        why: "Stopping early leaves the toughest bacteria alive to multiply."
      },
      {
        q: "In selective breeding, who chooses which individuals reproduce?",
        options: [
          "The environment",
          "Humans",
          "Predators",
          "The offspring"
        ],
        answer: 1,
        why: "Humans pick parents with features useful to them."
      },
      {
        q: "Which is a feature of a xerophyte?",
        options: [
          "Thick waxy cuticle",
          "Large air spaces to help it float",
          "Stomata on the upper surface of floating leaves",
          "A very thin cuticle"
        ],
        answer: 0,
        why: "A thick waxy cuticle cuts water loss in dry conditions."
      },
      {
        q: "Which type of graph should be used for the heights of 30 students?",
        options: [
          "Bar chart",
          "Histogram",
          "Pie chart",
          "Line graph"
        ],
        answer: 1,
        why: "Height is continuous data, grouped into classes on a histogram."
      },
      {
        q: "In a population of 400 bacteria, 4 are resistant. What percentage are resistant?",
        options: [
          "4%",
          "0.4%",
          "1%",
          "10%"
        ],
        answer: 2,
        why: "4 ÷ 400 × 100 = 1%."
      },
      {
        q: "Why is the sickle-cell allele common in places where malaria is common?",
        options: [
          "Carriers cannot catch any disease",
          "Carriers have more red blood cells",
          "Mosquitoes avoid carriers",
          "Carriers are less likely to die of malaria, so they survive to pass on the allele"
        ],
        answer: 3,
        why: "Heterozygotes have a survival advantage where malaria is common."
      },
      {
        q: "What is an adaptive feature?",
        options: [
          "An inherited feature that helps an organism survive and reproduce",
          "Any skill learned during life",
          "A scar from an injury",
          "A change caused only by diet"
        ],
        answer: 0,
        why: "Adaptive features are inherited and improve survival and reproduction."
      },
      {
        q: "Which of these increases the rate of mutation?",
        options: [
          "Eating fruit",
          "Ionising radiation",
          "Regular exercise",
          "Drinking water"
        ],
        answer: 1,
        why: "Ionising radiation such as X-rays and gamma rays can damage DNA."
      }
    ],
    written: {
      prompt: "A new antibiotic was used to treat a bacterial infection in a hospital. After a few years it no longer worked against that bacterium. (a) Use the idea of natural selection to explain how the population became resistant. (b) Suggest two ways to slow the spread of resistance. (c) Explain why antibiotics should not be used to treat influenza.",
      outline: "(a) Variation in the population; a random mutation gave one/some bacteria resistance; antibiotic killed the non-resistant bacteria; resistant ones survived (less competition) and reproduced; passed the resistance allele to offspring; over many generations most bacteria were resistant. (b) Any two: only prescribe antibiotics when needed; patients finish the course; do not use them for viral infections; good hygiene/hand washing in hospitals; use different antibiotics in rotation. (c) Influenza is caused by a virus; antibiotics only act on bacteria; using them would not help and would encourage resistance."
    },
    practice: [
      {
        prompt: "(a) Classify each as continuous or discontinuous variation: body mass, blood group, ability to roll the tongue, hand span. (b) Which kind of graph would you use for hand span? (c) Give one example of variation caused only by the environment.",
        outline: "(a) Body mass continuous, blood group discontinuous, tongue rolling discontinuous, hand span continuous (2 for all four, 1 for three). (b) Histogram (1). (c) Any valid: a scar, a tattoo, language spoken, dyed hair (1). Total 4."
      },
      {
        prompt: "Cacti grow in deserts. (a) Describe three adaptive features of cacti and explain how each helps survival. (b) Water lilies grow in ponds. Give two adaptive features and explain them. (c) Rats in a warehouse have become resistant to a poison. Use natural selection to explain how this happened. (d) Explain why the sickle-cell allele is more common in parts of Africa where malaria is common than in places without malaria.",
        outline: "(a) Any three with explanation: spines (small surface area, less water loss; also deter animals); thick waxy cuticle (less evaporation); few/sunken stomata (less transpiration); fleshy stem stores water; deep/wide roots reach water (3 × 2 = 6). (b) Stomata on upper surface for gas exchange with air (1+1); large air spaces for buoyancy/oxygen to roots (1+1). (c) Variation; random mutation gave resistance; non-resistant rats killed; resistant survive and reproduce; allele passed on; more common over generations (4 for four links). (d) Heterozygotes are protected against malaria (1); they survive and reproduce more often, passing on the allele (1). Total 16."
      }
    ],
    cards: [
      [
        "Continuous variation is shown on a…",
        "Histogram."
      ],
      [
        "What is a mutation?",
        "A change in a gene or chromosome."
      ],
      [
        "Selective breeding is also called…",
        "Artificial selection."
      ],
      [
        "Do antibiotics kill viruses?",
        "No, only bacteria."
      ],
      [
        "Adaptive feature",
        "Inherited feature that helps survival and reproduction"
      ],
      [
        "Two xerophyte adaptations",
        "Thick waxy cuticle; few or sunken stomata (also spines, deep roots)"
      ],
      [
        "Hydrophyte stomata are found…",
        "On the upper surface of floating leaves"
      ],
      [
        "Does the antibiotic cause resistance mutations?",
        "No: mutations are random; the antibiotic selects resistant bacteria"
      ]
    ]
  },
  {
    id: "coordination",
    grade: 11,
    title: "Nerves, hormones and the eye",
    summary: "How the nervous system and hormones coordinate the body, how reflexes work, and how the eye focuses and controls light.",
    sections: [
      {
        title: "The nervous system and reflexes",
        body: "The **central nervous system (CNS)** is the **brain** and **spinal cord**. Nerves carry **electrical impulses** to and from it.\n\n**Three types of neurone:**\n- **sensory** neurones carry impulses from **receptors** to the CNS\n- **relay** neurones (in the CNS) connect sensory and motor neurones\n- **motor** neurones carry impulses from the CNS to **effectors** (muscles or glands)\n\nThe gap between two neurones is a **synapse**. An impulse arriving at the end of one neurone releases a **chemical (neurotransmitter)**, which **diffuses** across the gap and starts an impulse in the next neurone. Synapses make sure impulses go **one way only**.\n\nA **reflex action** is a **fast, automatic** response that protects the body, such as pulling your hand off a hot pan.\n\n**Reflex arc:** stimulus → **receptor** (in skin) → **sensory neurone** → **relay neurone** (spinal cord) → **motor neurone** → **effector** (muscle) → response.\n\nThe brain is told afterwards, which is why you feel the pain just after your hand has moved."
      },
      {
        title: "The eye",
        body: "| Part | Job |\n|---|---|\n| **Cornea** | transparent front; does most of the bending (refraction) of light |\n| **Iris** | coloured muscle; controls the size of the **pupil** |\n| **Lens** | fine focusing |\n| **Retina** | contains light receptors: **rods** (dim light, black and white) and **cones** (colour, bright light) |\n| **Fovea** | most cones; sharpest vision |\n| **Optic nerve** | carries impulses to the brain |\n| **Blind spot** | where the optic nerve leaves; no receptors |\n\n**Pupil reflex:** in **bright** light, the **circular** muscles of the iris contract and the radial muscles relax, so the pupil gets **smaller**, protecting the retina. In dim light the **radial** muscles contract and the pupil **widens**.\n\n**Accommodation (focusing):**\n- **Near object:** ciliary muscles **contract**, suspensory ligaments **slacken**, the lens becomes **fatter** and bends light more.\n- **Distant object:** ciliary muscles **relax**, ligaments are pulled **tight**, the lens becomes **thinner**."
      },
      {
        title: "Hormones",
        body: "A **hormone** is a **chemical** made by an **endocrine gland**, carried in the **blood plasma**, that changes the activity of **target organs**, and is then broken down by the liver.\n\n| Gland | Hormone | Effect |\n|---|---|---|\n| Adrenal | **adrenaline** | prepares the body for action |\n| Pancreas | **insulin** (and glucagon) | controls blood glucose |\n| Testes | **testosterone** | male secondary sexual characteristics |\n| Ovaries | **oestrogen** | female secondary sexual characteristics, menstrual cycle |\n\n**Adrenaline** is released in fear or excitement (say, just before a race). It increases **heart rate** and **breathing rate**, widens the pupils, and raises **blood glucose** so muscles have more fuel for respiration.\n\n| | Nervous system | Hormones |\n|---|---|---|\n| Signal | electrical impulse | chemical |\n| Carried by | neurones | blood |\n| Speed | very fast | slower |\n| Effect lasts | a short time | often longer |\n| Target | precise area | can affect many organs |"
      },
      {
        title: "Plant responses: tropisms",
        body: "Plants also respond to stimuli, more slowly, by **growing** in a particular direction. A growth response to the **direction** of a stimulus is a **tropism**.\n\n| Tropism | Stimulus | Shoots | Roots |\n|---|---|---|---|\n| **Phototropism** | light | grow **towards** light (positive) | grow away (negative), if anything |\n| **Gravitropism** | gravity | grow **upwards**, against gravity (negative) | grow **downwards** (positive) |\n\n**How phototropism works (auxin):**\n1. The plant hormone **auxin** is made in the **shoot tip**.\n2. It **diffuses** down the shoot.\n3. When light comes from one side, auxin collects on the **shaded side**.\n4. Auxin makes cells on the shaded side **elongate** (stretch) more.\n5. The shaded side grows faster, so the shoot **bends towards the light**.\n\n**Why it helps:** shoots that grow towards light can **photosynthesise** more; roots that grow down find **water** and anchor the plant.\n\n**Classic investigations:**\n- Cut off the shoot tip → no bending (no auxin made).\n- Cover the tip with foil → no bending (the tip cannot detect the light direction).\n- A **clinostat** turns seedlings slowly so gravity acts equally on all sides; the roots then grow sideways.\n\n**Voluntary and involuntary actions:** a **voluntary** action, such as picking up a pen, is controlled by the **brain** and involves a conscious decision. A **reflex** is **involuntary**: it happens without thinking and usually through the **spinal cord** (or the lower brain for reflexes such as blinking)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: naming a reflex arc.** A speck of dust touches your eye and you blink.\n- Stimulus: dust; receptor: touch receptors in the cornea/eyelid\n- Coordinator: relay neurones in the **brain** (a reflex can pass through the brain without conscious thought)\n- Effector: muscles of the eyelid; response: blinking, which protects the eye\n\n**Example 2: speed of a nerve impulse.** An impulse travels 1.2 m from toe to spinal cord at 100 m/s.\n- time = distance ÷ speed = 1.2 ÷ 100 = **0.012 s (12 ms)**\n- A hormone carried in the blood would take many seconds, which is why reflexes use nerves.\n\n**Example 3: walking into sunlight.** Explain the change in Aisha's pupils when she walks out of a dark cinema into sunshine.\n- Bright light is detected by the **retina**; impulses travel to the brain and back to the iris.\n- The **circular muscles contract** and the **radial muscles relax**.\n- The **pupil gets smaller**, letting in less light and protecting the retina from damage.\n\n**Example 4: a shoot investigation.** Three oat seedlings are lit from the left: A is untouched, B has its tip removed, C has its tip covered with foil.\n- A bends **left**, towards the light.\n- B grows straight up: no tip means **no auxin** made.\n- C grows straight up: the tip cannot **detect** the light, so auxin is not redistributed."
      },
      {
        title: "Common mistakes",
        body: "- **Saying impulses \"jump\" across synapses.** A **chemical** neurotransmitter **diffuses** across the gap.\n- **Mixing up the iris muscles.** Bright light: **circular** muscles contract, pupil **smaller**.\n- **Saying the lens \"moves\" to focus.** It changes **shape** (fatter for near, thinner for far).\n- **Saying auxin is destroyed by light on the lit side.** At this level, say auxin **collects on the shaded side** and causes more **cell elongation** there.\n- **Saying hormones travel in nerves.** Hormones are carried in the **blood plasma**.\n- **Calling the receptor the stimulus.** The stimulus is the change (heat); the receptor detects it.\n\n**Exam tips**\n- Describe pathways in order and use the correct names of all five parts of a reflex arc.\n- In tropism questions, use the words **auxin**, **shaded side**, **cell elongation**."
      }
    ],
    facts: [
      {
        name: "Reflex arc",
        note: "Receptor → sensory neurone → relay neurone → motor neurone → effector."
      },
      {
        name: "Synapse",
        note: "A gap between neurones; a chemical diffuses across it so impulses pass in one direction only."
      },
      {
        name: "Pupil reflex",
        note: "Bright light: circular muscles contract, pupil narrows. Dim light: radial muscles contract, pupil widens."
      },
      {
        name: "Accommodation",
        note: "Near object: ciliary muscles contract, ligaments slacken, lens fatter. Distant object: ciliary muscles relax, ligaments tight, lens thinner."
      },
      {
        name: "Hormone",
        note: "A chemical made by an endocrine gland, carried in the blood to target organs."
      },
      {
        name: "Tropism",
        note: "A growth response of a plant to the direction of a stimulus (phototropism: light; gravitropism: gravity)."
      },
      {
        name: "Auxin",
        note: "Plant hormone made in the shoot tip; collects on the shaded side and causes cell elongation, so shoots bend towards light."
      },
      {
        name: "Voluntary vs involuntary",
        note: "Voluntary actions are controlled consciously by the brain; reflexes are automatic."
      }
    ],
    quiz: [
      {
        q: "Which neurone carries impulses from a receptor to the spinal cord?",
        options: [
          "Motor neurone",
          "Relay neurone",
          "Optic neurone",
          "Sensory neurone"
        ],
        answer: 3,
        why: "Sensory neurones carry impulses from receptors to the CNS."
      },
      {
        q: "Which part of the eye does most of the refraction of light?",
        options: [
          "Cornea",
          "Lens",
          "Retina",
          "Iris"
        ],
        answer: 0,
        why: "The curved cornea bends light the most; the lens fine-tunes the focus."
      },
      {
        q: "When you look at a distant object, the ciliary muscles:",
        options: [
          "contract and the lens gets fatter",
          "relax and the lens gets thinner",
          "contract and the lens gets thinner",
          "relax and the lens gets fatter"
        ],
        answer: 1,
        why: "Relaxed ciliary muscles let the ligaments pull the lens thin."
      },
      {
        q: "Which hormone increases heart rate in a frightening situation?",
        options: [
          "Insulin",
          "Oestrogen",
          "Adrenaline",
          "Testosterone"
        ],
        answer: 2,
        why: "Adrenaline prepares the body for action."
      },
      {
        q: "A shoot is lit from one side. Where does auxin collect?",
        options: [
          "On the lit side",
          "In the roots",
          "On the shaded side",
          "Evenly all round the shoot"
        ],
        answer: 2,
        why: "Auxin moves to the shaded side, where it makes cells elongate more."
      },
      {
        q: "Which type of neurone is found only within the central nervous system?",
        options: [
          "Sensory neurone",
          "Motor neurone",
          "Receptor cell",
          "Relay neurone"
        ],
        answer: 3,
        why: "Relay neurones link sensory and motor neurones inside the brain and spinal cord."
      },
      {
        q: "Roots grow downwards. This response is:",
        options: [
          "positive gravitropism",
          "negative gravitropism",
          "positive phototropism",
          "negative phototropism"
        ],
        answer: 0,
        why: "Roots grow towards the pull of gravity."
      },
      {
        q: "A nerve impulse travels 1.2 m at 100 m/s. How long does it take?",
        options: [
          "120 s",
          "0.012 s",
          "0.12 s",
          "83 s"
        ],
        answer: 1,
        why: "1.2 ÷ 100 = 0.012 s."
      },
      {
        q: "Which is NOT an effect of adrenaline?",
        options: [
          "Faster heart rate",
          "Wider pupils",
          "Lower blood glucose",
          "Faster breathing"
        ],
        answer: 2,
        why: "Adrenaline raises blood glucose to supply muscles with fuel."
      },
      {
        q: "You look up from a distant view to read this page. Your lens becomes:",
        options: [
          "thinner as the ciliary muscles relax",
          "thinner as the ciliary muscles contract",
          "fatter as the ciliary muscles relax",
          "fatter as the ciliary muscles contract"
        ],
        answer: 3,
        why: "For near objects the ciliary muscles contract, the ligaments slacken and the lens becomes fatter."
      }
    ],
    written: {
      prompt: "Mila touches a hot iron and pulls her hand away before she feels pain. (a) Name this type of response and state two of its features. (b) Describe the pathway of the impulse from stimulus to response. (c) Explain how an impulse crosses a synapse. (d) Give two differences between nervous and hormonal control.",
      outline: "(a) Reflex action; fast, automatic/involuntary, protective. (b) Heat detected by receptors in skin; impulse along sensory neurone to spinal cord; relay neurone; motor neurone; effector muscle in arm contracts, pulling hand away. (c) Impulse reaches end of neurone; chemical (neurotransmitter) released; diffuses across the gap; binds to next neurone and starts a new impulse. (d) Any two: electrical vs chemical; neurones vs blood; faster vs slower; short-lived vs longer-lasting; precise vs widespread."
    },
    practice: [
      {
        prompt: "(a) Name the two parts of the central nervous system. (b) State the job of a motor neurone. (c) Explain why reflex actions are useful. (d) Describe what happens to the pupil in dim light.",
        outline: "(a) Brain and spinal cord (1). (b) Carries impulses from the CNS to an effector (muscle or gland) (1). (c) Fast and automatic (1), protecting the body from harm (1). (d) Radial muscles contract, circular relax (1), pupil widens to let in more light (1). Total 6."
      },
      {
        prompt: "Ryan sets up three bean seedlings in boxes lit from one side only. Seedling A is untreated, B has its shoot tip removed and C has a foil cap over its tip. (a) Predict the growth of each seedling after three days. (b) Explain the result for A in terms of auxin. (c) Explain the results for B and C. (d) Explain why phototropism helps a plant survive. (e) Give two ways a tropism differs from a reflex in a human.",
        outline: "(a) A bends towards light (1); B and C grow straight / do not bend (1). (b) Auxin made in tip (1); collects on shaded side (1); more cell elongation on shaded side (1), so shoot bends towards light. (c) B: no tip, so no auxin produced (1). C: tip cannot detect light direction, so auxin not redistributed (1). (d) More light reaches leaves for photosynthesis (1). (e) Any two: tropism is growth, reflex is muscle contraction; tropism is slow (hours/days), reflex very fast; tropism uses a hormone, reflex uses nerve impulses (2). Total 10."
      }
    ],
    cards: [
      [
        "Parts of the CNS",
        "Brain and spinal cord."
      ],
      [
        "What do rods and cones do?",
        "Rods: dim light; cones: colour vision."
      ],
      [
        "Pupil in bright light",
        "Circular muscles contract; pupil gets smaller."
      ],
      [
        "Three effects of adrenaline",
        "Faster heart rate, faster breathing, higher blood glucose."
      ],
      [
        "Phototropism",
        "Growth response towards (or away from) light"
      ],
      [
        "Where is auxin made?",
        "In the shoot tip"
      ],
      [
        "Shoot tip covered with foil, lit from one side",
        "Grows straight up: the tip cannot detect light"
      ],
      [
        "Voluntary action is controlled by…",
        "The brain, with a conscious decision"
      ]
    ]
  },
  {
    id: "homeostasis-g11",
    grade: 11,
    title: "Homeostasis and temperature control",
    summary: "How the body keeps its internal conditions steady by negative feedback, controlling temperature and blood glucose.",
    sections: [
      {
        title: "Homeostasis and negative feedback",
        body: "**Homeostasis** is the **maintenance of a constant internal environment**. Cells work best when conditions around them stay within narrow limits.\n\nThings the body keeps steady include:\n- **body temperature** (about **37 °C**), so enzymes work at their best\n- **blood glucose** concentration, so cells have fuel but water balance is not upset\n- **water content** of the blood (controlled by the kidneys)\n\nHomeostasis works by **negative feedback**:\n1. A **receptor** detects a change from the normal level.\n2. A **control centre** (in the brain or a gland) is alerted.\n3. **Effectors** act to bring the level **back** towards normal.\n4. When the level is normal again, the correction is switched off.\n\nThink of a water heater with a thermostat: when the water gets too hot the heater switches off; when it cools, it switches on again. The body works the same way, but with many receptors and effectors at once."
      },
      {
        title: "Temperature control",
        body: "The **hypothalamus** in the brain monitors the temperature of the blood. Skin receptors also send information.\n\n| Too hot (a summer afternoon in Port Louis) | Too cold (a winter night on the central plateau) |\n|---|---|\n| **Sweating**: water evaporates from the skin, taking heat away | Sweating stops |\n| **Vasodilation**: arterioles supplying the skin capillaries **widen**, so more blood flows near the surface and loses heat by radiation | **Vasoconstriction**: arterioles **narrow**, so less blood flows near the surface and heat is kept in |\n| Hairs lie flat | Hairs stand up (small effect in humans) |\n| Less activity | **Shivering**: muscles contract rapidly and respiration releases heat |\n\nThe skin's **fatty layer** insulates the body.\n\n**Note:** in vasodilation, the blood vessels do not move closer to the surface; more blood flows through the capillaries that are already there. Saying \"capillaries move\" loses the mark.\n\nIn very humid weather, sweat evaporates slowly, so cooling is less effective. That is why drinking water and resting in the shade matter during heat waves."
      },
      {
        title: "Blood glucose and diabetes",
        body: "The **pancreas** monitors blood glucose.\n\n- **Too high** (after a meal): the pancreas releases **insulin**. The **liver** converts glucose into **glycogen** for storage, and cells take up more glucose. Blood glucose falls.\n- **Too low** (after exercise or fasting): the pancreas releases **glucagon**. The liver converts glycogen back into **glucose**. Blood glucose rises.\n\n**Diabetes** is a condition in which blood glucose is not controlled properly. It is a **common condition in Mauritius**, so it is worth understanding.\n\n- **Type 1:** the pancreas makes little or no insulin. Treated with **insulin injections**, matched to diet and activity.\n- **Type 2:** the body's cells stop responding properly to insulin. Strongly linked to **excess body weight**, too little exercise and diets high in sugar. Managed by **healthy eating**, **exercise** and sometimes medicines.\n\nSigns include feeling very thirsty, passing urine often, tiredness and glucose in the urine. Untreated, it can damage the eyes, kidneys, nerves and blood vessels."
      },
      {
        title: "The skin as an organ of homeostasis",
        body: "The skin is the main **effector** in temperature control and also contains **receptors**.\n\n| Skin structure | Role in temperature control |\n|---|---|\n| **Sweat glands** | release sweat when hot; evaporation removes heat |\n| **Arterioles** to skin capillaries | widen (vasodilation) or narrow (vasoconstriction) to change blood flow near the surface |\n| **Hair erector muscles** | raise or flatten hairs (traps a layer of air in furry mammals) |\n| **Fatty tissue** | insulation, reducing heat loss |\n| **Temperature receptors** | send impulses to the hypothalamus |\n\n**The control loop for temperature:**\n- **Receptors:** in the hypothalamus (blood temperature) and in the skin.\n- **Coordinator:** the **hypothalamus**, which sends nerve impulses.\n- **Effectors:** sweat glands, arteriole muscles, skeletal muscles (shivering), hair erector muscles.\n\n**Heat stroke and hypothermia:** if the body gets too hot (over about 40 °C), enzymes stop working well and the person may collapse; drink water, rest in the shade and cool the skin. If the body cools too much (hypothermia), the person needs to be warmed gently. Both show why homeostasis matters.\n\n**Blood glucose control loop:** receptor and coordinator in the **pancreas**; hormones **insulin** and **glucagon**; effector mainly the **liver** (and muscles). Two hormones with **opposite effects** give finer control."
      },
      {
        title: "Worked examples",
        body: "**Example 1: reading a blood glucose graph.** After a meal, Dev's blood glucose rises from 5.0 to 8.0 mmol/dm³, then falls back to 5.0 over two hours.\n- Percentage rise = (8.0 − 5.0) ÷ 5.0 × 100 = **60%**\n- The rise is due to **glucose absorbed** from the digested meal.\n- The fall happens because the pancreas releases **insulin**: the liver converts glucose to **glycogen** and cells take up glucose.\n- In a person with untreated type 1 diabetes, the level would rise higher and stay high.\n\n**Example 2: water loss.** A footballer of mass 60 kg loses 1.5 kg of water as sweat in a match.\n- 1.5 ÷ 60 × 100 = **2.5%** of his body mass. He should drink to replace it, because losing water upsets the blood's water balance.\n\n**Example 3: a model answer, too cold.** Explain how the body responds on a cold night on the central plateau.\n- The **hypothalamus** detects a fall in blood temperature.\n- **Vasoconstriction**: arterioles to the skin narrow, so less blood flows to the surface and less heat is lost by radiation.\n- **Shivering**: muscles contract rapidly; **respiration** releases heat.\n- Sweating stops; hairs stand up.\n- These are **negative feedback**: once temperature returns to normal, the responses stop.\n\n**Example 4: comparing diabetes types.** Type 1: little or no insulin made → insulin injections. Type 2: cells respond poorly to insulin → diet, exercise, weight loss, sometimes medicines."
      },
      {
        title: "Common mistakes",
        body: "- **\"Capillaries move to the surface.\"** They do not move; **arterioles widen** so **more blood flows** through skin capillaries.\n- **Confusing glucagon and glycogen.** Glucagon is the **hormone**; glycogen is the **stored carbohydrate** in the liver.\n- **Saying sweat \"is cold\".** Sweat cools the skin because **evaporation** of water takes heat energy away.\n- **Saying insulin turns glucose into glycogen.** Insulin is a signal; the **liver** does the converting.\n- **Forgetting the receptor and effector** in feedback answers. Name them.\n- **Saying the hypothalamus produces sweat.** It **controls** the sweat glands through nerves.\n\n**Exam tips**\n- For temperature questions, cover **sweating**, **vasodilation/vasoconstriction** and **shivering**, using the exact terms.\n- A complete feedback answer: change detected → coordinator → effector → reverses the change → response switched off."
      }
    ],
    facts: [
      {
        name: "Homeostasis",
        note: "The maintenance of a constant internal environment."
      },
      {
        name: "Negative feedback",
        note: "A change from the normal level triggers a response that brings it back towards normal."
      },
      {
        name: "Cooling the body",
        note: "Sweating and vasodilation (arterioles to skin widen, more heat lost by radiation)."
      },
      {
        name: "Warming the body",
        note: "Shivering and vasoconstriction (arterioles to skin narrow, less heat lost)."
      },
      {
        name: "Insulin and glucagon",
        note: "Insulin lowers blood glucose (glucose → glycogen in liver); glucagon raises it (glycogen → glucose)."
      },
      {
        name: "Hypothalamus",
        note: "The part of the brain that monitors blood temperature and coordinates temperature control."
      },
      {
        name: "Glucagon vs glycogen",
        note: "Glucagon is a hormone from the pancreas; glycogen is the storage carbohydrate in the liver and muscles."
      }
    ],
    quiz: [
      {
        q: "Which part of the brain monitors blood temperature?",
        options: [
          "Cerebellum",
          "Medulla",
          "Cerebrum",
          "Hypothalamus"
        ],
        answer: 3,
        why: "The hypothalamus is the body's thermostat."
      },
      {
        q: "What happens to the arterioles in the skin when the body is too hot?",
        options: [
          "They narrow",
          "They widen",
          "They move closer to the surface",
          "They close completely"
        ],
        answer: 1,
        why: "Vasodilation lets more blood flow near the skin to lose heat."
      },
      {
        q: "Which hormone lowers blood glucose?",
        options: [
          "Insulin",
          "Glucagon",
          "Adrenaline",
          "Oestrogen"
        ],
        answer: 0,
        why: "Insulin causes the liver to store glucose as glycogen."
      },
      {
        q: "Why does shivering help warm the body?",
        options: [
          "It narrows blood vessels",
          "It stops sweating",
          "Muscle contractions release heat from respiration",
          "It traps air with hairs"
        ],
        answer: 2,
        why: "Rapid muscle contraction increases respiration, which releases heat."
      },
      {
        q: "Blood glucose rises from 5.0 to 8.0 mmol/dm³. What is the percentage increase?",
        options: [
          "60%",
          "30%",
          "37.5%",
          "160%"
        ],
        answer: 0,
        why: "(8.0 − 5.0) ÷ 5.0 × 100 = 60%."
      },
      {
        q: "Where is glycogen mainly stored?",
        options: [
          "Pancreas",
          "Liver and muscles",
          "Kidneys",
          "Skin"
        ],
        answer: 1,
        why: "The liver (and muscles) store glucose as glycogen."
      },
      {
        q: "Why does sweating cool the body less well on a very humid day?",
        options: [
          "Sweat glands stop working",
          "Blood stops flowing to the skin",
          "Sweat evaporates more slowly",
          "The hypothalamus switches off"
        ],
        answer: 2,
        why: "Humid air already holds a lot of water vapour, so less sweat evaporates."
      },
      {
        q: "Which structure in the skin produces sweat?",
        options: [
          "Hair follicle",
          "Fatty tissue",
          "Arteriole",
          "Sweat gland"
        ],
        answer: 3,
        why: "Sweat glands release sweat onto the skin surface."
      },
      {
        q: "A footballer of mass 60 kg loses 1.5 kg of water as sweat. What percentage of his body mass is this?",
        options: [
          "2.5%",
          "1.5%",
          "4.0%",
          "25%"
        ],
        answer: 0,
        why: "1.5 ÷ 60 × 100 = 2.5%."
      },
      {
        q: "Why must body temperature stay near 37 °C?",
        options: [
          "So the heart beats faster",
          "So enzymes work at their optimum",
          "So more sweat is made",
          "So the blood is thinner"
        ],
        answer: 1,
        why: "Enzymes work best near 37 °C and are denatured if too hot."
      }
    ],
    written: {
      prompt: "Ravi runs a race at midday in summer. (a) Explain how his body prevents his temperature rising too high. Refer to sweating and blood flow. (b) After the race his blood glucose is low. Explain how it is returned to normal. (c) Explain why this control is described as negative feedback.",
      outline: "(a) Hypothalamus detects rise in blood temperature; sweat glands produce more sweat; water evaporates, taking heat (latent heat) from skin; arterioles supplying skin capillaries dilate (vasodilation); more blood flows near the surface, losing heat by radiation. (b) Pancreas detects low glucose; releases glucagon; liver converts glycogen to glucose; released into blood; glucose rises. (c) A change from the normal level causes a response that reverses the change, returning the level to normal; the response then stops."
    },
    practice: [
      {
        prompt: "(a) Define homeostasis. (b) Name the organ that controls blood glucose and the two hormones it makes. (c) State one sign of diabetes and one way type 2 diabetes can be managed.",
        outline: "(a) Keeping the internal environment constant (within narrow limits) (1). (b) Pancreas (1); insulin and glucagon (1). (c) Sign: thirst, frequent urination, tiredness, glucose in urine (1); healthy diet, exercise, weight loss or medicines (1). Total 5."
      },
      {
        prompt: "A student's blood glucose was measured every 30 minutes after drinking a glucose drink: 0 min 5.0, 30 min 9.0, 60 min 7.0, 90 min 5.5, 120 min 5.0 mmol/dm³. (a) Calculate the percentage increase from 0 to 30 minutes. (b) Explain the changes from 30 to 120 minutes. (c) Sketch how the curve would differ for a person with untreated type 1 diabetes, and explain why. (d) During a run on a hot day the same student's body temperature starts to rise. Explain how the skin brings it back to normal. (e) Explain why both of these are examples of negative feedback.",
        outline: "(a) (9.0 − 5.0) ÷ 5.0 × 100 = 80% (2). (b) Pancreas detects high glucose and releases insulin (1); liver converts glucose to glycogen, cells take up glucose (1); level returns to normal (1). (c) Rises higher and stays high / falls slowly (1) because little or no insulin is made (1). (d) Sweating, evaporation removes heat (1); vasodilation, arterioles widen, more blood near surface loses heat by radiation (2). (e) A change from normal triggers a response that reverses it (1); response stops when normal (1). Total 12."
      }
    ],
    cards: [
      [
        "Normal human body temperature",
        "About 37 °C."
      ],
      [
        "What is vasoconstriction?",
        "Narrowing of arterioles to the skin, reducing heat loss."
      ],
      [
        "Glucagon effect",
        "Liver converts glycogen to glucose; blood glucose rises."
      ],
      [
        "Type 1 diabetes treatment",
        "Insulin injections, with diet control."
      ],
      [
        "Effectors in temperature control",
        "Sweat glands, arteriole muscles, skeletal muscles (shivering), hair erector muscles"
      ],
      [
        "Glycogen is…",
        "The storage carbohydrate in liver and muscles"
      ],
      [
        "Why does sweat cool you?",
        "Evaporation of water takes heat from the skin"
      ],
      [
        "Role of the fatty layer",
        "Insulation, reducing heat loss"
      ]
    ]
  },
  {
    id: "reproduction-plants-g11",
    grade: 11,
    title: "Reproduction in plants",
    summary: "Asexual and sexual reproduction in plants: flower structure, pollination, fertilisation, seeds and germination.",
    sections: [
      {
        title: "Asexual and sexual reproduction",
        body: "**Asexual reproduction** needs **one parent** and no gametes. The offspring are **clones**: genetically identical to the parent.\n- **Sugar cane** is planted from **stem cuttings** (setts).\n- Potatoes grow from **tubers**; strawberries send out **runners**; onions form **bulbs**.\n\n**Sexual reproduction** involves the fusion of **two gametes** (male and female) to form a zygote. The offspring show **variation**.\n\n| | Asexual | Sexual |\n|---|---|---|\n| Advantages | fast; one parent; good features kept exactly | variation, so some may survive disease or change; seeds spread to new places |\n| Disadvantages | no variation: one disease can wipe out the whole crop; overcrowding | slower; needs pollination, which may fail |\n\nFarmers often use asexual methods to keep the features of a good variety, but breeders use sexual reproduction to create new varieties."
      },
      {
        title: "Flowers and pollination",
        body: "| Part | Job |\n|---|---|\n| **Sepals** | protect the flower in bud |\n| **Petals** | attract insects (colour, scent) |\n| **Stamen** = anther + filament | the **anther** makes **pollen** (male gametes) |\n| **Carpel** = stigma + style + ovary | the **stigma** receives pollen; the **ovary** contains **ovules** (female gametes) |\n| **Nectary** | makes sugary nectar for insects |\n\n**Pollination** is the transfer of pollen from an **anther** to a **stigma**.\n- **Self-pollination:** within the same flower or plant; less variation.\n- **Cross-pollination:** to another plant of the same species; more variation.\n\n| Insect-pollinated (e.g. hibiscus) | Wind-pollinated (e.g. grasses, sugar cane, maize) |\n|---|---|\n| large, brightly coloured, scented petals | small, dull petals or none |\n| nectar | no nectar |\n| anthers and stigma inside the flower | anthers and feathery stigmas hang outside |\n| small amounts of sticky or spiky pollen | huge amounts of light, smooth pollen |"
      },
      {
        title: "Fertilisation, seeds and germination",
        body: "After pollination, a **pollen tube** grows from the pollen grain down through the **style** to the **ovule**. The male nucleus travels down it and **fuses** with the female nucleus in the ovule: this is **fertilisation**.\n\nAfterwards:\n- the **ovule** becomes the **seed**\n- the **ovary** becomes the **fruit**\n- petals and stamens wither and fall\n\nFruits help **disperse** seeds away from the parent, reducing competition: by animals (mango, litchi), wind (winged seeds) or water (coconut).\n\n**Germination** is when a seed starts to grow. It needs:\n1. **water**: to activate enzymes and swell the seed\n2. **oxygen**: for respiration, to release energy\n3. a **suitable temperature**: for enzymes to work\n\nLight is **not** needed for germination itself; the seed uses its **food store** until the first leaves can photosynthesise.\n\n**Experiment:** set up tubes of cress seeds with one condition missing in each (dry cotton wool; boiled cooled water with an oil layer to keep out oxygen; in a fridge). Only the control tube with all three germinates."
      },
      {
        title: "Seeds, self- and cross-pollination",
        body: "**Inside a seed** (e.g. a bean):\n\n| Part | Job |\n|---|---|\n| **Testa** | tough seed coat that protects the embryo |\n| **Micropyle** | small hole where water enters |\n| **Cotyledons** | **food store** (starch, protein) for the young plant |\n| **Radicle** | becomes the first **root** |\n| **Plumule** | becomes the first **shoot** |\n\nDuring germination, the seed absorbs water, **enzymes** become active and break down stored food (for example **amylase** turns starch into **maltose/sugar**), and this fuel is used in **respiration** for growth. The radicle grows out first, then the plumule.\n\n**Self-pollination vs cross-pollination:**\n\n| | Self | Cross |\n|---|---|---|\n| Pollen from | same flower or same plant | another plant of the same species |\n| Variation | less | more |\n| Reliability | does not depend on insects or wind | depends on pollinators; pollen may be wasted |\n| Long term | species may be less able to adapt | species better able to adapt to change |\n\n**Why pollinators matter:** many crops and fruits grown in Mauritius, such as litchis and many vegetables, depend on insects (especially **bees**) for pollination. Protecting bees helps food production.\n\n**Seed and fruit dispersal** spreads seeds away from the parent, which reduces **competition** for light, water and minerals, and lets the plant colonise new areas."
      },
      {
        title: "Worked examples",
        body: "**Example 1: a germination investigation.** Four tubes each contain 20 cress seeds.\n\n| Tube | Conditions | Seeds germinated |\n|---|---|---|\n| A | moist, air, 25 °C | 18 |\n| B | dry, air, 25 °C | 0 |\n| C | boiled water with oil layer, 25 °C | 0 |\n| D | moist, air, 4 °C (fridge) | 2 |\n\n- Percentage germination in A = 18 ÷ 20 × 100 = **90%**.\n- B shows **water** is needed; C shows **oxygen** is needed (boiling removes dissolved air, the oil stops more dissolving).\n- D shows a **suitable temperature** is needed: enzymes work very slowly at 4 °C, so few seeds germinated.\n- A is the **control**; using 20 seeds per tube makes the results more **reliable**.\n\n**Example 2: identifying the pollination type.** A flower has no petals, long filaments with anthers hanging outside, and large feathery stigmas. → **Wind-pollinated**: the anthers shed pollen into the wind and the feathery stigmas catch it.\n\n**Example 3: a model answer, pollination to seed.** Pollen lands on the **stigma** → a **pollen tube** grows down the **style** to the **ovule**, entering through the **micropyle** → the **male nucleus** passes down the tube → it **fuses** with the **female nucleus** (fertilisation) → a **zygote** forms and grows into the embryo → the ovule becomes the **seed** and the ovary becomes the **fruit**."
      },
      {
        title: "Common mistakes",
        body: "- **Confusing pollination and fertilisation.** Pollination is the **transfer of pollen**; fertilisation is the **fusion of nuclei**.\n- **Saying the pollen grain travels to the ovule.** Only the **male nucleus** travels, down the **pollen tube**.\n- **Saying seeds need light to germinate.** They need **water, oxygen and warmth**; light is needed later for photosynthesis.\n- **Swapping ovule and ovary.** Ovule → **seed**; ovary → **fruit**.\n- **Calling sugar-cane setts \"seeds\".** They are stem **cuttings**: asexual reproduction.\n- **Forgetting the control** in experiment descriptions. Always include a tube with all conditions present.\n\n**Exam tips**\n- For \"compare\" questions on flowers, give **matched pairs** (petals: large and bright vs small or absent).\n- In experiment questions, name the **independent variable**, the **controlled variables** and how you measure the result."
      }
    ],
    facts: [
      {
        name: "Asexual reproduction",
        note: "One parent, no gametes, offspring genetically identical (clones)."
      },
      {
        name: "Pollination",
        note: "Transfer of pollen from an anther to a stigma."
      },
      {
        name: "Fertilisation in plants",
        note: "A pollen tube grows to the ovule; the male nucleus fuses with the female nucleus."
      },
      {
        name: "After fertilisation",
        note: "Ovule becomes the seed; ovary becomes the fruit."
      },
      {
        name: "Conditions for germination",
        note: "Water, oxygen and a suitable temperature."
      },
      {
        name: "Seed parts",
        note: "Testa protects; cotyledons store food; radicle forms the root; plumule forms the shoot."
      },
      {
        name: "Self vs cross-pollination",
        note: "Cross-pollination gives more variation; self-pollination is more reliable but gives less variation."
      }
    ],
    quiz: [
      {
        q: "Which part of the flower produces pollen?",
        options: [
          "Stigma",
          "Ovary",
          "Anther",
          "Sepal"
        ],
        answer: 2,
        why: "The anther, at the top of the stamen, makes pollen."
      },
      {
        q: "After fertilisation, the ovary develops into the:",
        options: [
          "seed",
          "fruit",
          "pollen tube",
          "petal"
        ],
        answer: 1,
        why: "The ovary becomes the fruit; the ovule becomes the seed."
      },
      {
        q: "Which is a feature of a wind-pollinated flower?",
        options: [
          "Feathery stigmas hanging outside the flower",
          "Large, scented petals",
          "Plenty of nectar",
          "Sticky pollen"
        ],
        answer: 0,
        why: "Feathery stigmas trap pollen carried by the wind."
      },
      {
        q: "Which condition is NOT needed for germination?",
        options: [
          "Water",
          "Oxygen",
          "Warmth",
          "Light"
        ],
        answer: 3,
        why: "Seeds use their food store; light is not needed to germinate."
      },
      {
        q: "18 out of 20 seeds germinate. What is the percentage germination?",
        options: [
          "18%",
          "20%",
          "90%",
          "95%"
        ],
        answer: 2,
        why: "18 ÷ 20 × 100 = 90%."
      },
      {
        q: "Which part of the seed grows into the first root?",
        options: [
          "Plumule",
          "Testa",
          "Cotyledon",
          "Radicle"
        ],
        answer: 3,
        why: "The radicle is the embryonic root."
      },
      {
        q: "What is a disadvantage of self-pollination?",
        options: [
          "Less genetic variation in the offspring",
          "It needs insects",
          "It needs two plants",
          "It needs wind"
        ],
        answer: 0,
        why: "Pollen and ovule come from the same plant, so there is little variation."
      },
      {
        q: "What is the job of the cotyledons in a bean seed?",
        options: [
          "Protect the seed",
          "Store food for the seedling",
          "Take in water",
          "Make pollen"
        ],
        answer: 1,
        why: "Cotyledons hold the food store used until the leaves can photosynthesise."
      },
      {
        q: "Through which structure does the pollen tube grow to reach the ovule?",
        options: [
          "Filament",
          "Sepal",
          "Style",
          "Petal"
        ],
        answer: 2,
        why: "The pollen tube grows from the stigma down through the style."
      },
      {
        q: "Why is seed dispersal useful to a plant?",
        options: [
          "It makes the seeds bigger",
          "It speeds up photosynthesis",
          "It increases pollination",
          "It reduces competition with the parent plant"
        ],
        answer: 3,
        why: "Seeds spread away from the parent compete less for light, water and minerals."
      }
    ],
    written: {
      prompt: "Sugar cane is usually planted from stem cuttings, but plant breeders also grow it from seed. (a) Name the type of reproduction when cuttings are used and state one advantage and one disadvantage for a farmer. (b) Sugar-cane flowers are wind-pollinated. Give three features you would expect them to have. (c) Describe what happens from pollination to the formation of a seed.",
      outline: "(a) Asexual; advantage: quick / all plants identical, keeping the good features of the variety / no pollination needed. Disadvantage: no variation, so a disease could affect the whole crop. (b) Any three: small/no petals; no nectar or scent; anthers hanging outside; feathery stigmas outside; large amounts of light, smooth pollen. (c) Pollen lands on stigma; pollen tube grows down style to ovule; male nucleus passes down tube; fuses with female nucleus in ovule (fertilisation); zygote forms; ovule develops into seed (ovary into fruit)."
    },
    practice: [
      {
        prompt: "(a) Name the parts of the flower that form the stamen. (b) State the difference between self-pollination and cross-pollination. (c) Give one advantage of cross-pollination. (d) Name the part of the seed that stores food.",
        outline: "(a) Anther and filament (1). (b) Self: pollen to stigma of the same flower or plant; cross: to another plant of the same species (2). (c) More variation, so better able to adapt (1). (d) Cotyledon(s) (1). Total 5."
      },
      {
        prompt: "Kiran investigates germination with four tubes of 20 seeds each: A moist, air, 25 °C; B dry, air, 25 °C; C boiled cooled water with an oil layer, 25 °C; D moist, air, 4 °C. Results: A 19, B 0, C 0, D 3. (a) Calculate the percentage germination in A and D. (b) Explain the result in each of B, C and D. (c) Explain why the water in C was boiled and covered with oil. (d) Suggest two ways to make the investigation more reliable. (e) Explain how a germinating seed obtains the energy it needs before it has green leaves.",
        outline: "(a) A: 19 ÷ 20 × 100 = 95% (1); D: 3 ÷ 20 × 100 = 15% (1). (b) B: no water, so enzymes not activated (1); C: no oxygen, so no aerobic respiration (1); D: low temperature, enzymes work slowly (1). (c) Boiling removes dissolved oxygen (1); oil stops oxygen redissolving (1). (d) More seeds per tube; repeat the experiment; same type/age of seeds; same time (any two, 2). (e) Enzymes (e.g. amylase) break down stored starch in cotyledons to sugar (1); sugar used in respiration to release energy (1). Total 11."
      }
    ],
    cards: [
      [
        "Male parts of a flower",
        "Stamen: anther and filament."
      ],
      [
        "Female parts of a flower",
        "Carpel: stigma, style and ovary."
      ],
      [
        "Ovule becomes…",
        "The seed."
      ],
      [
        "Three needs for germination",
        "Water, oxygen, suitable temperature."
      ],
      [
        "Plumule becomes…",
        "The first shoot"
      ],
      [
        "Cotyledons store…",
        "Food for the germinating seedling"
      ],
      [
        "Pollination vs fertilisation",
        "Transfer of pollen vs fusion of male and female nuclei"
      ],
      [
        "Why boil the water in a germination experiment?",
        "To remove dissolved oxygen"
      ]
    ]
  },
  {
    id: "reproduction-humans-g11",
    grade: 11,
    title: "Reproduction in humans",
    summary: "The reproductive systems, the menstrual cycle and its hormones, fertilisation, pregnancy and protecting sexual health.",
    sections: [
      {
        title: "Reproductive systems and gametes",
        body: "**Male system:**\n- **testes**: make **sperm** and the hormone testosterone; held in the scrotum, slightly cooler than the body\n- **sperm duct**: carries sperm to the urethra\n- **prostate gland** and seminal vesicles: add fluid containing nutrients (semen)\n- **urethra** and **penis**\n\n**Female system:**\n- **ovaries**: release an **egg** (ovum) about once a month and make oestrogen and progesterone\n- **oviduct** (fallopian tube): where **fertilisation** happens; cilia move the egg along\n- **uterus**: where the fetus develops; muscular wall\n- **cervix** and **vagina**\n\n| | Sperm | Egg |\n|---|---|---|\n| Size | very small | much larger |\n| Number | millions | usually one a month |\n| Movement | swims with a **tail** (flagellum); mitochondria give energy | moved by cilia in the oviduct |\n| Special features | **acrosome** with enzymes to digest the egg's outer layer | **energy store** in the cytoplasm; jelly coat that changes after fertilisation so only one sperm enters |\n\nBoth are **haploid**, made by meiosis."
      },
      {
        title: "The menstrual cycle",
        body: "The cycle lasts about **28 days**, controlled by **hormones**.\n\n| Days (approx.) | What happens |\n|---|---|\n| 1–5 | **menstruation**: the uterus lining breaks down and leaves the body |\n| 6–13 | the lining **thickens** again |\n| about 14 | **ovulation**: an egg is released from an ovary |\n| 15–28 | the lining is kept thick, ready for a fertilised egg; if none arrives, the cycle starts again |\n\n**Hormones:**\n- **FSH** (from the pituitary gland): makes an egg **mature** in the ovary and stimulates oestrogen.\n- **Oestrogen** (ovaries): makes the uterus lining **thicken**.\n- **LH** (pituitary): triggers **ovulation**.\n- **Progesterone** (ovaries, after ovulation): **maintains** the lining. If no pregnancy occurs, progesterone falls and menstruation begins.\n\nAt **puberty**, testosterone and oestrogen cause **secondary sexual characteristics**: in boys a deeper voice and facial hair; in girls breast development and the start of periods; in both, growth of body hair and a growth spurt."
      },
      {
        title: "Fertilisation, pregnancy and health",
        body: "**Fertilisation** happens in the **oviduct** when a sperm nucleus fuses with the egg nucleus, forming a **zygote**. It divides by **mitosis** into a ball of cells (embryo) that **implants** in the uterus lining.\n\nThe **placenta** connects the fetus to the mother through the **umbilical cord**.\n- **Into the fetus:** oxygen, glucose, amino acids, water, antibodies.\n- **Out of the fetus:** carbon dioxide and urea.\n- The mother's and fetus's blood **do not mix**, protecting the fetus from her blood pressure and blood group differences.\n- Some harmful things can cross, such as nicotine, alcohol and some viruses, which is why pregnant women are advised not to smoke or drink.\n\nThe fetus is protected by **amniotic fluid** in the amniotic sac. Birth happens after about **9 months**: the muscles of the uterus contract and the cervix widens.\n\n**Sexual health:** **sexually transmitted infections (STIs)** such as HIV, which damages the immune system, are passed in body fluids. They can be prevented by using **condoms**, limiting partners, and getting tested. Other **birth control** methods include hormonal pills and implants; only condoms also protect against STIs."
      },
      {
        title: "Birth control, fertility and early life",
        body: "**Methods of birth control** (preventing pregnancy) work in different ways:\n\n| Type | Examples | How it works |\n|---|---|---|\n| **Natural** | avoiding sex around ovulation (rhythm method); abstinence | no sperm meets an egg; the rhythm method is unreliable because cycles vary |\n| **Barrier** | condom, diaphragm | stops sperm reaching the egg; **condoms also protect against STIs** |\n| **Hormonal** | contraceptive pill, implant, injection | hormones stop eggs maturing or being released |\n| **Surgical** | vasectomy (sperm ducts cut), female sterilisation (oviducts cut or tied) | permanent |\n\n**Fertility treatments** help couples who cannot conceive:\n- **Fertility drugs** containing FSH and LH can make eggs mature and be released.\n- **In vitro fertilisation (IVF):** eggs are collected, fertilised by sperm in a dish, and one or two embryos are placed in the uterus.\n- **Artificial insemination:** sperm are placed directly into the uterus.\n\nThese raise questions people discuss, such as cost, success rates and what happens to unused embryos.\n\n**After birth:** **breast milk** contains the right balance of nutrients, is at the right temperature, is free of germs, and contains **antibodies** from the mother that protect the baby from infections. Formula milk can be used when breastfeeding is not possible, but it lacks the antibodies and must be made with clean water and sterile bottles.\n\n**Healthy pregnancy:** a balanced diet with extra **iron** (for the baby's red blood cells), **calcium** (bones and teeth) and **folic acid**; no smoking or alcohol; regular check-ups at a clinic."
      },
      {
        title: "Worked examples",
        body: "**Example 1: cycle dates.** Mira's period starts on 3 March and her cycle is 28 days.\n- Day 1 = 3 March, so day 14 is **16 March**: ovulation is most likely around then.\n- Her next period would start on day 29, which is **31 March**, if she is not pregnant.\n- Cycles vary from person to person and month to month, so these dates are estimates.\n\n**Example 2: growth of a fetus.** A fetus has a mass of 1.0 kg at 28 weeks and 3.4 kg at birth (40 weeks).\n- Gain = 3.4 − 1.0 = 2.4 kg over 12 weeks\n- Average = 2.4 ÷ 12 = **0.2 kg per week**\n\n**Example 3: reading hormone levels.** A graph shows progesterone rising after day 14 and staying high instead of falling at day 28.\n- High progesterone **maintains the uterus lining**, so menstruation does not happen.\n- This suggests the woman is **pregnant**; later the **placenta** takes over making progesterone.\n\n**Example 4: a model answer on the placenta.** The placenta is adapted for exchange because it has **villi** giving a **large surface area**, a **thin barrier** so diffusion distances are short, and a **rich blood supply** on both sides that keeps the concentration gradients steep. It also keeps the two blood supplies **separate**."
      },
      {
        title: "Common mistakes",
        body: "- **Saying the fetus's and mother's blood mix.** They are **separate**; substances diffuse across the placenta.\n- **Mixing up oviduct and uterus.** Fertilisation is in the **oviduct**; the fetus grows in the **uterus**.\n- **Mixing up FSH and LH.** FSH: egg **matures**. LH: egg is **released** (ovulation).\n- **Saying the umbilical cord is the placenta.** The cord **connects** the fetus to the placenta.\n- **Saying all contraceptives prevent STIs.** Only **barrier** methods such as condoms reduce the risk of STIs.\n- **Saying sperm are made in the penis.** Sperm are made in the **testes**.\n\n**Exam tips**\n- Learn the four hormones with **where made** and **effect**; a table helps.\n- Placenta questions usually want **structure linked to function**: say what the feature is and why it helps."
      }
    ],
    facts: [
      {
        name: "Fertilisation in humans",
        note: "Fusion of sperm and egg nuclei in the oviduct, forming a diploid zygote."
      },
      {
        name: "Menstrual cycle hormones",
        note: "FSH matures an egg; oestrogen thickens the lining; LH triggers ovulation; progesterone maintains the lining."
      },
      {
        name: "Ovulation",
        note: "Release of an egg from an ovary, around day 14 of a 28-day cycle."
      },
      {
        name: "Placenta",
        note: "Exchanges oxygen and nutrients (to fetus) and CO₂ and urea (from fetus) without the bloods mixing."
      },
      {
        name: "Preventing STIs",
        note: "Condoms act as a barrier to body fluids and reduce the spread of HIV and other STIs."
      },
      {
        name: "Birth control methods",
        note: "Natural, barrier (condom, diaphragm), hormonal (pill, implant) and surgical; only condoms also protect against STIs."
      },
      {
        name: "IVF",
        note: "Eggs are fertilised by sperm outside the body, and an embryo is placed in the uterus."
      },
      {
        name: "Breast milk",
        note: "Correct nutrients, germ-free and contains the mother's antibodies."
      }
    ],
    quiz: [
      {
        q: "Where does fertilisation normally take place?",
        options: [
          "Uterus",
          "Ovary",
          "Vagina",
          "Oviduct"
        ],
        answer: 3,
        why: "The sperm meets the egg in the oviduct."
      },
      {
        q: "Which hormone triggers ovulation?",
        options: [
          "LH",
          "Progesterone",
          "Testosterone",
          "Insulin"
        ],
        answer: 0,
        why: "A surge of LH from the pituitary causes the egg to be released."
      },
      {
        q: "What passes from the fetus to the mother across the placenta?",
        options: [
          "Oxygen",
          "Glucose",
          "Carbon dioxide",
          "Antibodies"
        ],
        answer: 2,
        why: "Waste CO₂ (and urea) move from fetus to mother."
      },
      {
        q: "What is the acrosome of a sperm for?",
        options: [
          "Swimming",
          "Digesting a way into the egg",
          "Storing food",
          "Carrying oxygen"
        ],
        answer: 1,
        why: "The acrosome holds enzymes that break down the egg's outer layer."
      },
      {
        q: "A woman's period starts on 3 March and her cycle is 28 days. On about which date will she ovulate?",
        options: [
          "16 March",
          "3 March",
          "31 March",
          "10 March"
        ],
        answer: 0,
        why: "Ovulation is around day 14, and day 14 counted from 3 March is 16 March."
      },
      {
        q: "Which method of birth control also protects against sexually transmitted infections?",
        options: [
          "The contraceptive pill",
          "Condom",
          "Contraceptive implant",
          "The rhythm method"
        ],
        answer: 1,
        why: "A condom is a barrier that stops body fluids passing between partners."
      },
      {
        q: "Which gland releases FSH and LH?",
        options: [
          "Ovary",
          "Adrenal gland",
          "Pituitary gland",
          "Pancreas"
        ],
        answer: 2,
        why: "Both hormones come from the pituitary gland at the base of the brain."
      },
      {
        q: "A fetus grows from 1.0 kg at 28 weeks to 3.4 kg at 40 weeks. What is the average gain per week?",
        options: [
          "0.34 kg",
          "2.4 kg",
          "0.085 kg",
          "0.2 kg"
        ],
        answer: 3,
        why: "2.4 kg ÷ 12 weeks = 0.2 kg per week."
      },
      {
        q: "Which is an advantage of breast milk over formula milk?",
        options: [
          "It contains antibodies from the mother",
          "It contains no water",
          "It has fewer nutrients",
          "It must be sterilised first"
        ],
        answer: 0,
        why: "Antibodies in breast milk help protect the baby from infections."
      },
      {
        q: "What is the job of the amniotic fluid?",
        options: [
          "To feed the fetus",
          "To protect the fetus from knocks",
          "To carry oxygen to the fetus",
          "To make hormones"
        ],
        answer: 1,
        why: "The fluid cushions the fetus against bumps and pressure."
      }
    ],
    written: {
      prompt: "(a) Describe the roles of oestrogen and progesterone in the menstrual cycle. (b) Explain why menstruation does not happen during pregnancy. (c) Describe three ways in which the placenta is adapted to its function. (d) Explain why pregnant women are advised not to smoke.",
      outline: "(a) Oestrogen: causes repair/thickening of the uterus lining (and stimulates LH release). Progesterone: maintains the thick lining after ovulation. (b) Progesterone stays high in pregnancy (made by the placenta later), so the lining is maintained and does not break down. (c) Any three: large surface area (villi); thin barrier/short diffusion distance; good blood supply on both sides maintaining concentration gradients; keeps maternal and fetal blood separate. (d) Nicotine and carbon monoxide cross the placenta; less oxygen reaches the fetus; risk of low birth mass, premature birth or miscarriage."
    },
    practice: [
      {
        prompt: "(a) Name the organ where sperm are made. (b) Name the tube where fertilisation happens. (c) Give two ways a sperm cell is adapted to its function. (d) State what happens to a fertilised egg in the uterus.",
        outline: "(a) Testis (1). (b) Oviduct (1). (c) Any two: tail for swimming; many mitochondria for energy; acrosome with enzymes to digest into the egg; small and streamlined (2). (d) It implants in the uterus lining (and develops into an embryo) (1). Total 5."
      },
      {
        prompt: "(a) Copy and complete a table showing where FSH, LH, oestrogen and progesterone are made and one effect of each. (b) Explain how the contraceptive pill can prevent pregnancy. (c) A couple are having IVF treatment. Describe the main steps and give one reason why fertility drugs are given first. (d) A new mother asks whether to breastfeed. Give three advantages of breast milk. (e) Explain why a pregnant woman needs extra iron in her diet.",
        outline: "(a) FSH pituitary, egg matures (1); LH pituitary, ovulation (1); oestrogen ovaries, lining thickens (1); progesterone ovaries, maintains lining (1). (b) Contains hormones (oestrogen/progesterone) that stop FSH release, so eggs do not mature or are not released (2). (c) Fertility drugs so several eggs mature (1); eggs collected (1); fertilised with sperm in a dish (1); embryo(s) placed in uterus (1). (d) Any three: antibodies; correct balance of nutrients; germ-free; right temperature; free/convenient; helps bonding (3). (e) To make haemoglobin for the extra red blood cells of mother and fetus (1). Total 15."
      }
    ],
    cards: [
      [
        "Where are sperm made?",
        "In the testes."
      ],
      [
        "What happens at ovulation?",
        "An egg is released from an ovary."
      ],
      [
        "Job of FSH",
        "Matures an egg in the ovary."
      ],
      [
        "What does the umbilical cord do?",
        "Connects the fetus to the placenta, carrying blood."
      ],
      [
        "Where are FSH and LH made?",
        "The pituitary gland"
      ],
      [
        "Only birth control method that protects against STIs",
        "Condom (barrier method)"
      ],
      [
        "IVF stands for…",
        "In vitro fertilisation: fertilisation outside the body"
      ],
      [
        "Two advantages of breast milk",
        "Contains antibodies; correct nutrients and germ-free"
      ]
    ]
  },
  {
    id: "drugs",
    grade: 11,
    title: "Drugs and their effects",
    summary: "What drugs are, how medicines and antibiotics help, and the health effects of alcohol, tobacco and misused drugs.",
    sections: [
      {
        title: "Medicinal drugs",
        body: "A **drug** is any substance taken into the body that **changes or affects chemical reactions** in the body.\n\n**Medicinal drugs** relieve symptoms or treat disease. Examples: painkillers such as paracetamol, and **antibiotics**.\n\n**Antibiotics** kill **bacteria** or stop them growing, often by damaging their cell walls. They **do not work on viruses**, because viruses have no cell wall and reproduce inside our own cells. So antibiotics will not cure a cold, flu or dengue fever.\n\n**Antibiotic resistance** is a growing problem (see the natural selection lesson). Each of us can help:\n- use antibiotics **only when a doctor prescribes them**\n- take the **full course**, even if you feel better\n- never share antibiotics or use left-over tablets\n\n**Using medicines safely:**\n- follow the dose on the label or from the pharmacist\n- check the expiry date\n- tell the doctor about other medicines you take\n- keep medicines away from young children\n\nAn **overdose** of even a common medicine such as paracetamol can seriously damage the liver."
      },
      {
        title: "Alcohol and tobacco",
        body: "**Alcohol (ethanol)** is a **depressant**: it **slows down** the nervous system.\n- **Short term:** slower **reaction times**, poor coordination and judgement. This is why drink-driving causes road accidents and is against the law.\n- **Long term:** heavy drinking damages the **liver** (cirrhosis), the brain and the heart, and can lead to **addiction**.\n- The **liver** breaks alcohol down; this takes time, so coffee or a cold shower do not make a person sober.\n- Alcohol in pregnancy can harm the developing baby.\n\n**Tobacco smoke** contains:\n| Substance | Effect |\n|---|---|\n| **Nicotine** | highly **addictive**; raises heart rate and blood pressure |\n| **Tar** | causes **lung cancer** and other cancers; coats the airways |\n| **Carbon monoxide** | binds to **haemoglobin** so blood carries **less oxygen**; strains the heart |\n| Smoke particles | irritate airways |\n\nSmoking damages the **cilia** in the airways, so mucus and germs build up, causing a \"smoker's cough\" and **chronic bronchitis**. It causes **emphysema** (damaged alveoli, less surface area for gas exchange) and greatly raises the risk of **heart disease** and **stroke**. Passive smoking harms people nearby, especially children."
      },
      {
        title: "Misused drugs and getting help",
        body: "Some drugs are illegal because they are harmful and **addictive**. **Heroin** is a powerful **depressant** made from the opium poppy. Like other misused drugs, it affects the **synapses** in the brain, which is why the body comes to depend on it.\n\n**Addiction** means the person feels they **cannot manage without** the drug.\n- **Tolerance:** the body gets used to the drug, so the person needs more for the same effect.\n- **Withdrawal symptoms:** unpleasant physical and mental symptoms when the drug is stopped, which make it hard to quit.\n\n**Wider harms of misused drugs:**\n- risk of **overdose**, which can stop breathing\n- **sharing needles** spreads **HIV** and **hepatitis**\n- damage to health, schoolwork, jobs, relationships and family life\n- **unknown contents**: street drugs are often mixed with other dangerous substances, so the effects are unpredictable\n- links to crime and legal penalties\n\n**Protective choices:** it is fine to say no; spend time with friends who respect that; take part in sport and activities. Anyone worried about themselves or a friend should **talk to a trusted adult**, a doctor or a school counsellor. Addiction is a medical condition, and treatment and support services exist in Mauritius."
      },
      {
        title: "How scientists study the effects of drugs",
        body: "**Evidence linking smoking and lung cancer** came from large studies that compared groups of people:\n- Smokers were found to be **many times more likely** to develop lung cancer than non-smokers.\n- The more cigarettes smoked per day, and the more years of smoking, the **higher the risk**.\n- People who **stopped** smoking reduced their risk over time.\n- Chemicals in tar were shown in the laboratory to cause the mutations that lead to cancer.\n\nA **correlation** (two things rising together) does not by itself prove cause. Scientists became confident that smoking **causes** lung cancer because large studies, laboratory evidence and the effect of quitting all pointed the same way.\n\n**Testing antibiotics in the laboratory:** paper discs soaked in different antibiotics are placed on an agar plate spread with bacteria. After incubation, a **clear zone** appears where bacteria were killed. A **larger clear zone** means the antibiotic is **more effective** against that bacterium; **no clear zone** means the bacteria are **resistant**. This is done with safe, harmless bacteria in school, and plates are kept sealed.\n\n**Drugs in sport:** some athletes misuse **performance-enhancing drugs** such as **anabolic steroids**, which increase muscle growth. They are **banned** in sport because they give an unfair advantage and harm health (for example damage to the liver and heart, and hormone problems). Athletes are tested and can be banned from competing.\n\n**Medicines are tested before use:** new medicines are tested for **safety** and **effectiveness**, first in the laboratory and then in carefully controlled trials with volunteers, before doctors can prescribe them."
      },
      {
        title: "Worked examples",
        body: "**Example 1: interpreting smoking data.** An imaginary study gives yearly lung cancer deaths per 100 000 people:\n\n| Group | Deaths per 100 000 |\n|---|---|\n| Non-smokers | 10 |\n| Light smokers | 50 |\n| Heavy smokers | 250 |\n\n- Heavy smokers: 250 ÷ 10 = **25 times** the rate of non-smokers.\n- The trend: the **more** a person smokes, the **higher** the death rate.\n- Conclusion: the data support a link; together with laboratory evidence, they show smoking causes lung cancer.\n\n**Example 2: antibiotic discs.** Clear zones around three antibiotic discs: A 24 mm, B 10 mm, C 0 mm.\n- **A** is the most effective; **C** has no effect, so the bacteria are **resistant** to C.\n- A doctor would choose an antibiotic like A for this infection.\n\n**Example 3: reaction time and driving.** In a driving simulator, a group's mean reaction time was 0.25 s without alcohol and 0.40 s after drinking alcohol.\n- Increase = 0.15 s; percentage increase = 0.15 ÷ 0.25 × 100 = **60%**.\n- At 20 m/s, the car travels an extra 20 × 0.15 = **3 m** before the driver even starts braking, which is why drink-driving causes accidents.\n\n**Example 4: a model answer.** Why will antibiotics not help a person with flu? Flu is caused by a **virus**. Antibiotics act on **bacteria** (for example by damaging their cell walls); viruses have no cell wall and reproduce **inside our cells**, so the antibiotic has nothing to act on. Using them anyway encourages **resistance** in bacteria."
      },
      {
        title: "Common mistakes",
        body: "- **Saying antibiotics kill viruses.** They act only on **bacteria**.\n- **Saying nicotine causes cancer.** **Tar** contains the cancer-causing chemicals; nicotine is the **addictive** substance.\n- **Saying carbon monoxide \"blocks the lungs\".** It **binds to haemoglobin**, so the blood carries less oxygen.\n- **Mixing up tolerance and addiction.** Tolerance: needing **more** for the same effect. Addiction: feeling unable to **manage without** the drug.\n- **Calling alcohol a stimulant.** Alcohol is a **depressant**: it slows the nervous system, even if people feel livelier at first.\n- **Treating correlation as proof** in data questions without other evidence.\n\n**Exam tips**\n- In data questions, **quote figures** from the table or graph and describe the **trend**.\n- Link each substance in smoke to **one specific effect** on the body."
      }
    ],
    facts: [
      {
        name: "Drug",
        note: "Any substance taken into the body that modifies or affects chemical reactions in the body."
      },
      {
        name: "Antibiotics",
        note: "Kill bacteria or stop their growth; do not work against viruses. Take only when prescribed and finish the course."
      },
      {
        name: "Alcohol",
        note: "A depressant: slows reaction time and impairs judgement; long-term heavy use damages the liver (cirrhosis) and brain."
      },
      {
        name: "Tobacco smoke",
        note: "Nicotine is addictive; tar causes cancer and damages cilia; carbon monoxide reduces oxygen carried by haemoglobin."
      },
      {
        name: "Addiction",
        note: "Dependence on a drug, with tolerance (needing more) and withdrawal symptoms when it is stopped."
      },
      {
        name: "Antibiotic disc test",
        note: "A larger clear zone means a more effective antibiotic; no clear zone means the bacteria are resistant."
      },
      {
        name: "Anabolic steroids",
        note: "Banned performance-enhancing drugs that increase muscle growth and can damage health."
      }
    ],
    quiz: [
      {
        q: "Why do antibiotics not cure influenza?",
        options: [
          "Influenza is caused by a virus",
          "Influenza is caused by bacteria that are too small",
          "Antibiotics only work on fungi",
          "Influenza only lasts a few days"
        ],
        answer: 0,
        why: "Antibiotics act on bacteria; viruses are not affected."
      },
      {
        q: "Which substance in tobacco smoke reduces the oxygen-carrying capacity of the blood?",
        options: [
          "Tar",
          "Nicotine",
          "Smoke particles",
          "Carbon monoxide"
        ],
        answer: 3,
        why: "Carbon monoxide binds to haemoglobin in place of oxygen."
      },
      {
        q: "Alcohol is described as a depressant because it:",
        options: [
          "makes people sad",
          "slows down the nervous system",
          "speeds up reactions",
          "kills bacteria"
        ],
        answer: 1,
        why: "Depressants slow nerve activity, lengthening reaction times."
      },
      {
        q: "What is meant by tolerance to a drug?",
        options: [
          "Being allergic to it",
          "Feeling ill when it is stopped",
          "Needing more of it to get the same effect",
          "Being able to stop easily"
        ],
        answer: 2,
        why: "The body adapts, so a larger dose is needed for the same effect."
      },
      {
        q: "In an antibiotic disc test, which result shows the bacteria are resistant to the antibiotic?",
        options: [
          "A large clear zone around the disc",
          "A small clear zone around the disc",
          "No clear zone around the disc",
          "A clear zone at the edge of the dish only"
        ],
        answer: 2,
        why: "If bacteria grow right up to the disc, the antibiotic has not killed them."
      },
      {
        q: "A driver's reaction time increases from 0.25 s to 0.40 s. What is the percentage increase?",
        options: [
          "15%",
          "37.5%",
          "40%",
          "60%"
        ],
        answer: 3,
        why: "0.15 ÷ 0.25 × 100 = 60%."
      },
      {
        q: "Which disease is caused by damage to the alveolar walls by smoking?",
        options: [
          "Emphysema",
          "Diabetes",
          "Malaria",
          "Scurvy"
        ],
        answer: 0,
        why: "Emphysema reduces the surface area for gas exchange."
      },
      {
        q: "What are withdrawal symptoms?",
        options: [
          "Symptoms of an infection",
          "Unpleasant effects when a person stops taking a drug they depend on",
          "Side effects of a vaccine",
          "Signs of tolerance"
        ],
        answer: 1,
        why: "When an addicted person stops, the body reacts with unpleasant symptoms."
      },
      {
        q: "Why do smokers often have a persistent cough?",
        options: [
          "Nicotine makes muscles twitch",
          "Carbon monoxide irritates the throat",
          "Damaged cilia cannot clear mucus, so it must be coughed up",
          "Tar strengthens the airways"
        ],
        answer: 2,
        why: "Without working cilia, mucus builds up in the airways."
      },
      {
        q: "Which statement about heroin is correct?",
        options: [
          "It is a stimulant that speeds up the nervous system",
          "It is safe if it comes from a friend",
          "It is not addictive",
          "It is a depressant that affects synapses in the brain"
        ],
        answer: 3,
        why: "Heroin slows the nervous system and is highly addictive."
      }
    ],
    written: {
      prompt: "A health leaflet for teenagers says: \"Smoking harms your lungs, your heart and the people around you.\" (a) Explain how tar damages the gas exchange system. (b) Explain how carbon monoxide affects the body. (c) Explain why many smokers find it hard to stop. (d) Give one reason why smoking near children is harmful.",
      outline: "(a) Tar damages/paralyses cilia, so mucus and trapped particles and bacteria are not removed: smoker's cough, bronchitis and infections; tar contains carcinogens causing lung cancer; damage to alveolar walls (emphysema) reduces surface area for gas exchange, causing breathlessness. (b) Carbon monoxide combines with haemoglobin, so blood carries less oxygen; heart must work harder; raises risk of heart disease. (c) Nicotine is addictive; withdrawal symptoms (cravings, irritability) when stopping. (d) Passive smoking: children breathe in the same harmful chemicals, increasing risk of asthma and chest infections."
    },
    practice: [
      {
        prompt: "(a) Define the term drug. (b) Explain why alcohol is called a depressant. (c) Give two long-term effects of heavy drinking on the body. (d) Explain why drinking and driving is dangerous.",
        outline: "(a) A substance taken into the body that changes chemical reactions in the body (1). (b) It slows down the nervous system / synapses (1). (c) Any two: liver damage (cirrhosis), brain damage, heart damage, addiction (2). (d) Slower reaction times and poorer judgement/coordination (1), so more likely to cause an accident (1). Total 6."
      },
      {
        prompt: "A study followed groups of adults for 20 years. Lung cancer deaths per 100 000 people per year: non-smokers 10; smoked 1–14 cigarettes a day 50; 15–24 a day 120; 25 or more a day 250; ex-smokers who stopped 10 years earlier 30. (a) Describe the trend shown by the smokers. (b) How many times greater is the rate for the heaviest smokers than for non-smokers? (c) What do the ex-smoker figures suggest? (d) Explain how substances in tobacco smoke lead to lung cancer and to heart disease. (e) Explain why many smokers find it hard to stop, and suggest one source of help.",
        outline: "(a) The more cigarettes per day, the higher the death rate (1), with figures quoted (1). (b) 250 ÷ 10 = 25 times (1). (c) Stopping reduces the risk (1), though it stays above non-smokers (1). (d) Tar contains carcinogens that cause mutations / uncontrolled cell division in the lungs (2); carbon monoxide reduces oxygen carried so the heart works harder, and nicotine raises heart rate and blood pressure, increasing heart disease risk (2). (e) Nicotine is addictive; withdrawal symptoms such as cravings and irritability (2); help from a doctor, clinic, counsellor or trusted adult (1). Total 12."
      }
    ],
    cards: [
      [
        "Do antibiotics kill viruses?",
        "No: only bacteria."
      ],
      [
        "Addictive substance in tobacco",
        "Nicotine."
      ],
      [
        "Main organ damaged by heavy drinking",
        "The liver (cirrhosis)."
      ],
      [
        "Two features of addiction",
        "Tolerance and withdrawal symptoms."
      ],
      [
        "Antibiotic with the largest clear zone is…",
        "The most effective against that bacterium"
      ],
      [
        "Why are anabolic steroids banned in sport?",
        "Unfair advantage and harm to health"
      ],
      [
        "Substance in smoke that causes cancer",
        "Tar"
      ],
      [
        "Does correlation alone prove cause?",
        "No: more evidence is needed"
      ]
    ]
  },
  {
    id: "ecology-g11",
    grade: 11,
    title: "Energy flow, nutrient cycles and populations",
    summary: "How energy flows through food chains, how carbon and nitrogen are recycled, and how populations grow.",
    sections: [
      {
        title: "Energy flow and food chains",
        body: "Energy enters most ecosystems as **light**, captured by **producers** (plants, algae) in photosynthesis. It passes to **consumers** when they eat.\n\nseaweed → sea urchin → fish → shark\n\nEach stage is a **trophic level**. Interlinked food chains form a **food web**.\n\nOnly about **10%** of the energy at one level is passed to the next. The rest is lost through:\n- **respiration** (released as heat)\n- parts not eaten (roots, bones) or not digested (passed out in **faeces**)\n- **excretion** (urea)\n\n**Worked example:** grass captures 20 000 kJ. Grasshoppers get about 2 000 kJ, and birds about **200 kJ**.\n\nThis is why food chains rarely have more than **four or five** levels, and why it is more **efficient** for humans to eat plants than animals that ate plants: less energy is lost.\n\n**Pyramids:**\n- **Pyramid of numbers**: can be odd shapes (one tree supports thousands of insects).\n- **Pyramid of biomass**: the mass of living material at each level; usually a true pyramid.\n- **Pyramid of energy**: always a true pyramid."
      },
      {
        title: "The carbon and nitrogen cycles",
        body: "Unlike energy, **chemical elements are recycled**. **Decomposers** (bacteria and fungi) are essential.\n\n**Carbon cycle:**\n- **Photosynthesis** removes CO₂ from the air into plants.\n- **Feeding** passes carbon compounds to animals.\n- **Respiration** by plants, animals and decomposers returns CO₂ to the air.\n- **Decomposition** of dead matter and waste releases CO₂.\n- **Fossilisation**: some carbon is locked away in coal, oil and gas.\n- **Combustion** of fossil fuels and wood releases CO₂.\n\n**Nitrogen cycle:** plants need nitrogen to make **proteins**, but cannot use N₂ gas directly.\n- **Nitrogen-fixing bacteria** (in soil and in root nodules of **legumes** such as beans and peas) turn N₂ into compounds plants can use. Lightning also fixes some nitrogen.\n- **Decomposers** break down proteins in dead matter and urea into **ammonium** compounds.\n- **Nitrifying bacteria** convert ammonium into **nitrates**, which plants absorb through their roots.\n- **Denitrifying bacteria** in waterlogged, airless soils turn nitrates back into N₂.\n\nThis is why farmers rotate crops with legumes, and why waterlogged soil is less fertile."
      },
      {
        title: "Populations",
        body: "A **population** is all the organisms of **one species** in an area. A **community** is all the populations in an area. An **ecosystem** is the community plus its non-living environment.\n\nA population grows when births exceed deaths. Its size is limited by **food supply**, **predation**, **disease** and space.\n\n**Sigmoid (S-shaped) growth curve**, e.g. yeast in a flask:\n1. **Lag phase**: few individuals, slow growth while they adjust.\n2. **Log (exponential) phase**: plenty of food and space, rapid growth; numbers double regularly.\n3. **Stationary phase**: limiting factors take effect; births ≈ deaths.\n4. **Death phase**: food runs out or waste builds up; deaths exceed births.\n\n**Worked example:** bacteria double every 20 minutes. Starting with 100, after 1 hour (3 doublings) there are 100 × 2 × 2 × 2 = **800**.\n\nThe **human population** has grown very fast in the last two centuries, thanks to better food supply, medicine and sanitation, which have lowered death rates."
      },
      {
        title: "Food webs, the water cycle and sampling",
        body: "**Food webs:** most animals eat more than one food, so food chains link into **webs**. A change in one population affects others. If a predator is removed, its prey may **increase**, and then the prey's food may **decrease**.\n\n**Key words:**\n- **Producer**: makes its own food by photosynthesis.\n- **Primary consumer** (herbivore), **secondary** and **tertiary consumers** (carnivores).\n- **Decomposer**: breaks down dead material and waste (bacteria, fungi).\n- **Trophic level**: the position of an organism in a food chain.\n\n**Efficiency of energy transfer** = energy passed to next level ÷ energy in previous level × 100%.\n\n**The water cycle:**\n- **Evaporation** from the sea, lakes and soil, and **transpiration** from leaves, put water vapour into the air.\n- The vapour cools and **condenses** to form clouds.\n- **Precipitation** (rain) returns water to the land.\n- Water runs off into rivers and the sea, or soaks into the ground.\n- Forests matter here: trees take up water and release it by transpiration, and their roots help rain soak into the soil.\n\n**Estimating a population with quadrats** (for plants or slow-moving animals):\n1. Place square frames (**quadrats**, e.g. 1 m²) at **random** positions, for example using random numbers as coordinates.\n2. Count the organisms in each quadrat.\n3. Find the **mean number per m²**.\n4. Multiply by the **total area**.\n\nMore quadrats give a more **reliable** estimate."
      },
      {
        title: "Worked examples",
        body: "**Example 1: efficiency.** Grass captures 20 000 kJ; rabbits gain 1 800 kJ from eating it.\n- Efficiency = 1 800 ÷ 20 000 × 100 = **9%**.\n- The other 91% was not passed on: lost as heat from respiration, in uneaten parts, or in faeces.\n\n**Example 2: quadrat estimate.** Ten 1 m² quadrats on a 200 m² school lawn contain a total of 45 daisy plants.\n- Mean = 45 ÷ 10 = **4.5 per m²**\n- Estimate = 4.5 × 200 = **900 daisies**\n\n**Example 3: a change in a food web.** In a lagoon web, seaweed → sea urchins → certain reef fish. The reef fish are overfished.\n- With fewer predators, **sea urchins increase**.\n- More urchins eat more seaweed, so **seaweed decreases**.\n- Other animals that use the seaweed for food or shelter may also decline.\n\n**Example 4: a population calculation.** Yeast cells double every 2 hours in a flask. Starting with 500 cells, how many after 8 hours, if still in the log phase?\n- 8 ÷ 2 = 4 doublings → 500 × 2⁴ = 500 × 16 = **8 000 cells**.\n- Growth will slow when **food runs out** or **ethanol** builds up, giving the stationary and then death phases."
      },
      {
        title: "Common mistakes",
        body: "- **Saying energy is recycled.** Energy **flows** through an ecosystem and is lost as heat; **matter** (carbon, nitrogen, water) is recycled.\n- **Arrows the wrong way in food chains.** Arrows show the direction of **energy flow**: from the food to the eater.\n- **Saying \"energy is used up\" or \"made\".** Energy is **transferred**; much is **released as heat** in respiration.\n- **Mixing up nitrifying and nitrogen-fixing bacteria.** Fixing: N₂ → nitrogen compounds. Nitrifying: ammonium → nitrates.\n- **Choosing quadrat positions by eye.** This gives **biased** results; place them at random.\n- **Confusing population and community.** Population: **one species**; community: **all** the species in an area.\n\n**Exam tips**\n- Show the working for every energy calculation, with **units (kJ)**.\n- In cycle questions, name the **process** and the **organism** (for example, \"decomposers respire, releasing CO₂\")."
      }
    ],
    facts: [
      {
        name: "Energy transfer",
        note: "About 10% of energy passes from one trophic level to the next; most is lost as heat from respiration, in waste, or in uneaten parts."
      },
      {
        name: "Pyramid of energy",
        note: "Always a true pyramid; pyramids of numbers can be inverted."
      },
      {
        name: "Carbon cycle",
        note: "Photosynthesis removes CO₂; respiration, decomposition and combustion return it."
      },
      {
        name: "Nitrogen cycle bacteria",
        note: "Nitrogen-fixing: N₂ → nitrogen compounds; nitrifying: ammonium → nitrates; denitrifying: nitrates → N₂."
      },
      {
        name: "Sigmoid growth curve",
        note: "Lag, log (exponential), stationary and death phases."
      },
      {
        name: "Efficiency of energy transfer",
        note: "Energy passed on ÷ energy at the previous level × 100%; usually about 10%."
      },
      {
        name: "Quadrat estimate",
        note: "Mean number per quadrat area × total area, with quadrats placed at random."
      },
      {
        name: "Water cycle",
        note: "Evaporation and transpiration, condensation, precipitation, run-off."
      }
    ],
    quiz: [
      {
        q: "Producers capture 50 000 kJ. About how much reaches the secondary consumers?",
        options: [
          "5 000 kJ",
          "50 kJ",
          "500 kJ",
          "25 000 kJ"
        ],
        answer: 2,
        why: "10% of 50 000 = 5 000 for primary; 10% of that = 500 kJ."
      },
      {
        q: "Which process removes carbon dioxide from the air?",
        options: [
          "Photosynthesis",
          "Respiration",
          "Combustion",
          "Decomposition"
        ],
        answer: 0,
        why: "Plants take in CO₂ for photosynthesis."
      },
      {
        q: "What do nitrifying bacteria do?",
        options: [
          "Turn nitrates into nitrogen gas",
          "Fix nitrogen gas",
          "Break down proteins into amino acids",
          "Turn ammonium compounds into nitrates"
        ],
        answer: 3,
        why: "Nitrifying bacteria convert ammonium to nitrates for plants."
      },
      {
        q: "In which phase of a sigmoid curve are births roughly equal to deaths?",
        options: [
          "Lag",
          "Stationary",
          "Log",
          "Death"
        ],
        answer: 1,
        why: "Limiting factors balance births and deaths in the stationary phase."
      },
      {
        q: "Grass captures 20 000 kJ and rabbits gain 1 800 kJ. What is the efficiency of transfer?",
        options: [
          "9%",
          "11%",
          "18%",
          "90%"
        ],
        answer: 0,
        why: "1 800 ÷ 20 000 × 100 = 9%."
      },
      {
        q: "Ten 1 m² quadrats contain a total of 45 daisies. Estimate the number on a 200 m² lawn.",
        options: [
          "450",
          "900",
          "4 500",
          "9 000"
        ],
        answer: 1,
        why: "45 ÷ 10 = 4.5 per m², and 4.5 × 200 = 900."
      },
      {
        q: "Which process returns water vapour to the air from leaves?",
        options: [
          "Condensation",
          "Precipitation",
          "Transpiration",
          "Infiltration"
        ],
        answer: 2,
        why: "Water evaporates from leaves and leaves through the stomata."
      },
      {
        q: "Which organisms are at the start of almost every food chain?",
        options: [
          "Decomposers",
          "Herbivores",
          "Carnivores",
          "Producers"
        ],
        answer: 3,
        why: "Producers capture light energy by photosynthesis."
      },
      {
        q: "In a lagoon, the fish that eat sea urchins are overfished. What is most likely to happen to the seaweed?",
        options: [
          "It decreases because more urchins eat it",
          "It increases",
          "It stays the same",
          "It turns into coral"
        ],
        answer: 0,
        why: "Fewer predators mean more urchins, which graze more seaweed."
      },
      {
        q: "Why is a pyramid of numbers sometimes not pyramid-shaped?",
        options: [
          "Energy increases up the food chain",
          "One large producer, such as a tree, can feed many consumers",
          "Decomposers are included",
          "Top predators are always the most numerous"
        ],
        answer: 1,
        why: "A pyramid of numbers counts individuals, not their size."
      }
    ],
    written: {
      prompt: "In a lagoon food chain, phytoplankton → zooplankton → small fish → barracuda, the phytoplankton capture 100 000 kJ of energy per m² per year. (a) Calculate the energy reaching the barracuda if 10% is transferred at each stage. (b) Give three ways energy is lost between trophic levels. (c) Explain why the food chain has only four levels. (d) Describe the role of decomposers in the carbon cycle.",
      outline: "(a) 100 000 → 10 000 → 1 000 → 100 kJ per m² per year. (b) Any three: respiration releases heat; movement; not all parts eaten; not all food digested (faeces); excretion. (c) So much energy is lost at each level that too little remains to support another level. (d) Decomposers (bacteria, fungi) break down dead organisms and waste; they respire, releasing carbon as CO₂ into the air (or water), which producers can use again in photosynthesis."
    },
    practice: [
      {
        prompt: "In a food chain, maize → grasshopper → lizard, the maize captures 30 000 kJ. (a) Calculate the energy reaching the lizard if 10% is passed on at each stage. (b) Name the trophic level of the grasshopper. (c) Give one reason energy is lost between maize and grasshopper.",
        outline: "(a) 3 000 kJ to grasshopper (1), 300 kJ to lizard (1). (b) Primary consumer (herbivore) (1). (c) Any one: respiration releases heat; not all parts eaten; not all digested, lost in faeces; excretion (1). Total 4."
      },
      {
        prompt: "A class studies a patch of grassland of 500 m². (a) Describe how to estimate the number of dandelion plants using quadrats. (b) Twenty 0.25 m² quadrats contain a total of 30 dandelions. Estimate the population. (c) Describe the roles of decomposers and of nitrifying bacteria in recycling nitrogen from dead dandelions. (d) Explain why waterlogged soil is less fertile. (e) Explain how clearing a forest can change the local water cycle.",
        outline: "(a) Random positions using random numbers (1); count dandelions in each quadrat (1); find mean per quadrat and scale up to the area (1); use many quadrats (1). (b) 30 ÷ 20 = 1.5 per quadrat (1); 1.5 ÷ 0.25 = 6 per m² (1); 6 × 500 = 3 000 (1). (c) Decomposers break down proteins into ammonium compounds (1); nitrifying bacteria convert ammonium to nitrates (1), which plants absorb (1). (d) No oxygen, so denitrifying bacteria turn nitrates into nitrogen gas (1) and nitrifying bacteria cannot work (1). (e) Less transpiration so less water vapour and possibly less local rain (1); more run-off and less water soaks into soil (1). Total 14."
      }
    ],
    cards: [
      [
        "Fraction of energy passed on per level",
        "About 10%."
      ],
      [
        "Which bacteria live in legume root nodules?",
        "Nitrogen-fixing bacteria."
      ],
      [
        "Four phases of the sigmoid curve",
        "Lag, log, stationary, death."
      ],
      [
        "Define population",
        "All the organisms of one species in an area."
      ],
      [
        "Energy flows; matter…",
        "Is recycled"
      ],
      [
        "Efficiency formula",
        "Energy passed on ÷ energy in previous level × 100%"
      ],
      [
        "Why place quadrats randomly?",
        "To avoid bias"
      ],
      [
        "Processes that add water vapour to the air",
        "Evaporation and transpiration"
      ]
    ]
  },
  {
    id: "human-impact",
    grade: 11,
    title: "Human impact on ecosystems",
    summary: "How farming, deforestation, pollution and overfishing harm ecosystems, and how conservation protects species.",
    sections: [
      {
        title: "Food production and habitat loss",
        body: "Growing more food has benefits and costs.\n\n**Monocultures** (one crop over a large area, such as sugar cane) are efficient to farm but:\n- reduce **biodiversity**\n- let **pests** spread quickly, increasing pesticide use\n\n**Pesticides** kill pests but can harm other species. Some build up along food chains (**bioaccumulation**), reaching high levels in top predators.\n\n**Deforestation** clears forests for farming, building and timber. Effects:\n- **loss of habitats** and extinction of species\n- **soil erosion**: without roots, rain washes soil away, sometimes into rivers and lagoons\n- **flooding**, because less water is taken up and held\n- more **CO₂** in the air (less photosynthesis; trees are often burned)\n- disruption of the water cycle\n\nMauritius is a clear example: after people settled, most of the island's original forest was cleared, mainly for sugar cane. Only a small fraction of native forest remains today, much of it in the Black River Gorges National Park."
      },
      {
        title: "Pollution",
        body: "| Pollutant | Effect |\n|---|---|\n| **Fertiliser** run-off | **eutrophication**: algal bloom → plants die → decomposers use up oxygen → fish die |\n| **Untreated sewage** | adds nutrients (eutrophication) and harmful bacteria |\n| **Plastics** | non-biodegradable; entangle or are swallowed by turtles, seabirds and fish; microplastics enter food chains |\n| **Sulfur dioxide** | acid rain, which damages leaves and acidifies lakes |\n| **Carbon dioxide and methane** | enhanced greenhouse effect and climate change |\n\n**Climate change** threatens island ecosystems: warmer seas cause **coral bleaching** (corals expel the algae that feed them), and rising sea levels threaten beaches and coastal mangroves.\n\n**Oil spills** coat seabirds' feathers and smother coastal life. In 2020 the bulk carrier *MV Wakashio* ran aground off Pointe d'Esny in south-east Mauritius and spilled fuel oil near the lagoon and mangroves, showing how a single event can damage a sensitive ecosystem."
      },
      {
        title: "Conservation",
        body: "**Conservation** protects species and habitats so that biodiversity is kept for the future.\n\n**Why conserve?** To keep food webs stable, protect sources of food and medicines, keep the beauty that supports tourism, and because we have a responsibility to other species.\n\n**Methods:**\n- **protected areas**: national parks and marine parks (e.g. Blue Bay Marine Park)\n- **captive breeding** and **release** of endangered species\n- **removing invasive species** (such as strawberry guava and some introduced animals) and replanting **native** plants\n- **seed banks** to store seeds of rare plants\n- laws on **fishing**: quotas, closed seasons, larger net mesh so young fish escape\n- education, recycling and reducing waste\n\n**A Mauritian success story:** the **Mauritius kestrel**, the **pink pigeon** and the **echo parakeet** were all close to extinction. Captive breeding, protecting nesting sites and restoring habitat, such as on the islet of Île aux Aigrettes, have helped their numbers recover. The **dodo**, by contrast, became extinct in the 17th century after people arrived and introduced animals that raided its nests."
      },
      {
        title: "Sustainable use of resources",
        body: "**Sustainable development** means meeting the needs of people today **without** harming the ability of future generations to meet their own needs.\n\n**Sustainable resources** can be used without running out, if they are managed:\n\n| Resource | How it is managed sustainably |\n|---|---|\n| **Forests** | replant trees after felling; cut only selected trees; protect native forest areas |\n| **Fish stocks** | **quotas** (limits on catch); **closed seasons** during breeding; minimum **mesh size**; marine protected areas |\n| **Water** | reduce leaks and waste; collect rainwater; treat and reuse waste water |\n| **Paper and plastics** | **reduce, reuse, recycle**; recycling saves trees, energy and landfill space |\n\n**Endangered species** are at risk of extinction because of habitat loss, hunting, pollution, invasive species and climate change. Small populations also lose **genetic variation**, making them less able to survive disease or change; captive-breeding programmes try to keep variation by choosing which individuals breed.\n\n**Invasive species** are introduced species that spread and harm native ones. In Mauritius, introduced plants such as **strawberry guava** compete with native trees, and introduced animals such as rats, monkeys and mongooses eat eggs, chicks or fruit, which is why removing invasive species is such an important part of conservation.\n\n**Reasons for conserving coral reefs and lagoons:** they protect coasts from waves, are nurseries for fish, support fishing and tourism, and hold great biodiversity. Threats include warming seas, sediment and nutrient run-off, pollution, and damage from boats and trampling."
      },
      {
        title: "Worked examples",
        body: "**Example 1: bioaccumulation.** In a polluted lake (imaginary data), the concentration of a pesticide was: water 0.00005 ppm, plankton 0.04 ppm, small fish 0.5 ppm, large fish 2 ppm, fish-eating birds 25 ppm.\n- The bird has 25 ÷ 0.00005 = **500 000 times** the concentration in the water.\n- Explanation: the pesticide is **not broken down or excreted**, so it is stored in tissues; each consumer eats **many** organisms from the level below, so the amount **builds up** at each trophic level. Top predators may be poisoned or lay thin-shelled eggs.\n\n**Example 2: fish catch.** A fishery's yearly catch fell from 1 200 tonnes to 600 tonnes over ten years.\n- Percentage decrease = (1 200 − 600) ÷ 1 200 × 100 = **50%**.\n- Likely cause: **overfishing**, with too few adults left to breed. Solutions: quotas, closed seasons, larger mesh, protected areas.\n\n**Example 3: a model answer on eutrophication.** Fertiliser washes from fields into a river → nitrates and phosphates cause rapid growth of **algae** → algae block light, so plants below die → algae and plants die → **decomposers** (bacteria) feed on them and **respire**, using up **dissolved oxygen** → fish and other animals **suffocate**.\n\n**Example 4: deforestation on an imaginary island.** An island of 1 800 km² has 90 km² of native forest left. Percentage remaining = 90 ÷ 1 800 × 100 = **5%**."
      },
      {
        title: "Common mistakes",
        body: "- **Saying algae use up the oxygen in eutrophication.** It is mainly the **bacteria decomposing** the dead algae and plants that use up the oxygen.\n- **Saying the greenhouse effect is caused by the ozone hole.** They are different problems.\n- **Saying pesticides \"spread\" up the food chain.** Use the idea that the pesticide **accumulates** because it is not broken down and each animal eats many from the level below.\n- **Writing \"deforestation is bad for animals\".** Be specific: **loss of habitat and food**, leading to population decline or extinction.\n- **Thinking all introduced species are harmful.** Invasive species are those that **spread** and damage native ecosystems.\n- **Leaving out the human benefit** when asked \"why conserve\": mention food, medicines, tourism and coastal protection.\n\n**Exam tips**\n- For Mauritius examples, name real conservation sites carefully (Black River Gorges National Park, Île aux Aigrettes, Blue Bay Marine Park).\n- Explain **chains of cause and effect** step by step; each step usually earns a mark."
      }
    ],
    facts: [
      {
        name: "Effects of deforestation",
        note: "Habitat loss and extinction, soil erosion, flooding, more CO₂ in the air."
      },
      {
        name: "Eutrophication",
        note: "Nutrient run-off → algal bloom → death of plants → decomposers use up oxygen → aquatic animals die."
      },
      {
        name: "Monoculture",
        note: "One crop over a large area: efficient but reduces biodiversity and lets pests spread."
      },
      {
        name: "Conservation methods",
        note: "Protected areas, captive breeding, removing invasive species, seed banks, fishing quotas and education."
      },
      {
        name: "Overfishing control",
        note: "Quotas, closed seasons, protected areas and larger net mesh sizes."
      },
      {
        name: "Sustainable development",
        note: "Meeting today's needs without harming the ability of future generations to meet theirs."
      },
      {
        name: "Bioaccumulation",
        note: "A persistent chemical builds up at each trophic level because it is not broken down or excreted."
      },
      {
        name: "Invasive species",
        note: "Introduced species that spread and harm native species, e.g. strawberry guava in Mauritius."
      }
    ],
    quiz: [
      {
        q: "Why does deforestation increase soil erosion?",
        options: [
          "Trees make the soil acidic",
          "There are no roots to hold the soil when it rains",
          "Animals dig more",
          "It increases photosynthesis"
        ],
        answer: 1,
        why: "Roots bind soil; without them rain washes it away."
      },
      {
        q: "In eutrophication, what directly causes fish to die?",
        options: [
          "Lack of dissolved oxygen",
          "Poisonous fertiliser",
          "Too much light",
          "Too many fish"
        ],
        answer: 0,
        why: "Decomposers use up the oxygen in the water."
      },
      {
        q: "Which measure helps young fish escape fishing nets?",
        options: [
          "Shorter nets",
          "Fishing at night",
          "Larger net mesh size",
          "More boats"
        ],
        answer: 2,
        why: "Bigger holes let small, young fish swim through."
      },
      {
        q: "Which Mauritian bird has been saved from near-extinction by captive breeding?",
        options: [
          "The dodo",
          "The house sparrow",
          "The common myna",
          "The pink pigeon"
        ],
        answer: 3,
        why: "Captive breeding and habitat work helped the pink pigeon recover."
      },
      {
        q: "A fish catch falls from 1 200 tonnes to 600 tonnes. What is the percentage decrease?",
        options: [
          "600%",
          "200%",
          "50%",
          "100%"
        ],
        answer: 2,
        why: "600 ÷ 1 200 × 100 = 50%."
      },
      {
        q: "Which is an example of sustainable fishing?",
        options: [
          "Using nets with very small mesh",
          "Fishing heavily in breeding seasons",
          "Taking as many fish as possible each year",
          "Setting quotas so fish stocks can recover"
        ],
        answer: 3,
        why: "Quotas limit the catch so enough fish remain to breed."
      },
      {
        q: "Why are pesticide levels highest in top predators?",
        options: [
          "The pesticide builds up at each trophic level",
          "Top predators make the pesticide",
          "The pesticide is made in their bodies by bacteria",
          "Top predators eat only plants"
        ],
        answer: 0,
        why: "Each predator eats many prey, each carrying pesticide that is not broken down."
      },
      {
        q: "What causes coral bleaching?",
        options: [
          "Cold water",
          "Corals expelling their algae when the water is too warm",
          "Too few tourists",
          "Fish eating the coral"
        ],
        answer: 1,
        why: "Warm water stresses corals so they expel the algae that feed them."
      },
      {
        q: "What does sustainable development mean?",
        options: [
          "Using up resources as fast as possible",
          "Building on all farmland",
          "Meeting today's needs without harming future generations' ability to meet theirs",
          "Stopping all farming"
        ],
        answer: 2,
        why: "It balances present needs with protecting resources for the future."
      },
      {
        q: "Why does replanting native trees help endangered native birds?",
        options: [
          "Native trees grow faster than all others",
          "It increases pesticide use",
          "It removes all predators",
          "It restores their habitat and food sources"
        ],
        answer: 3,
        why: "Birds need native forest for nesting sites and food."
      }
    ],
    written: {
      prompt: "Much of the native forest of Mauritius was cleared for agriculture. (a) Give three effects of deforestation on the environment. (b) Explain how clearing forest can affect the lagoons downstream. (c) Describe three conservation measures that help endangered species in Mauritius.",
      outline: "(a) Any three: loss of habitat; extinction/loss of biodiversity; soil erosion; flooding; increased CO₂/less photosynthesis; disruption of water cycle. (b) Soil eroded from bare land washes into rivers and lagoons; water becomes cloudy so less light for coral and seagrass; sediment smothers coral; any fertiliser carried can cause eutrophication. (c) Any three: protected areas/national parks (e.g. Black River Gorges); captive breeding and release (pink pigeon, kestrel); removal of invasive plants/animals; replanting native species; restoration of islets (Île aux Aigrettes); laws against hunting/collecting; education."
    },
    practice: [
      {
        prompt: "(a) Define sustainable development. (b) Give two ways to manage fish stocks sustainably. (c) Explain why recycling paper helps the environment.",
        outline: "(a) Meeting present needs without harming the ability of future generations to meet their needs (1). (b) Any two: quotas, closed seasons, minimum mesh size, marine protected areas, banning certain methods (2). (c) Fewer trees cut down (1); saves energy and landfill space (1). Total 5."
      },
      {
        prompt: "The concentration of a pesticide in a lagoon food chain was: water 0.0001 ppm; plankton 0.05 ppm; small fish 0.6 ppm; large fish 3 ppm; fish-eating bird 30 ppm. (a) How many times greater is the concentration in the bird than in the water? (b) Explain why the concentration increases along the food chain. (c) Suggest one effect on the bird population. (d) The same lagoon receives fertiliser run-off from sugar-cane fields. Explain, step by step, how this can kill fish. (e) Describe three measures that would help protect this lagoon and its reef.",
        outline: "(a) 30 ÷ 0.0001 = 300 000 times (2). (b) Pesticide not broken down or excreted, so stored in tissues (1); each consumer eats many organisms from the level below (1), so it accumulates (1). (c) Birds poisoned / eggs fail, so population falls (1). (d) Nitrates/phosphates cause algal bloom (1); plants below die from lack of light (1); dead algae and plants decomposed by bacteria (1); bacteria use up dissolved oxygen (1); fish suffocate (1). (e) Any three: careful fertiliser use/buffer strips; sewage treatment; marine park/protected area; limiting boat anchoring and trampling; reducing plastic litter; replanting mangroves (3). Total 14."
      }
    ],
    cards: [
      [
        "What is bioaccumulation?",
        "Build-up of a toxic substance along a food chain."
      ],
      [
        "Three effects of deforestation",
        "Habitat loss, soil erosion, more CO₂."
      ],
      [
        "What causes coral bleaching?",
        "Warmer seas make corals expel their algae."
      ],
      [
        "Name two endangered Mauritian birds helped by conservation",
        "Mauritius kestrel and pink pigeon (also echo parakeet)."
      ],
      [
        "Sustainable development",
        "Meeting today's needs without harming future generations' ability to meet theirs"
      ],
      [
        "Three ways to conserve fish stocks",
        "Quotas, closed seasons, larger net mesh (also marine parks)"
      ],
      [
        "Invasive plant in Mauritian forests",
        "Strawberry guava"
      ],
      [
        "Which organisms use up oxygen in eutrophication?",
        "Bacteria decomposing dead algae and plants"
      ]
    ]
  },
  {
    id: "biotech",
    grade: 11,
    title: "Biotechnology and genetic engineering",
    summary: "How microorganisms are used to make food, fuel and medicines, and how genes can be moved between organisms.",
    sections: [
      {
        title: "Using microorganisms",
        body: "**Biotechnology** uses living organisms, especially **microorganisms**, to make useful products. Bacteria and yeast are ideal: they **reproduce quickly**, are easy to grow, and have **no ethical concerns** about using them.\n\n**Yeast** respires **anaerobically**: glucose → ethanol + carbon dioxide.\n- **Bread:** CO₂ makes the dough **rise**; the ethanol evaporates during baking.\n- **Ethanol (biofuel):** yeast ferments sugars, such as those in molasses from sugar cane; the ethanol is separated by distillation.\n\n**Bacteria** turn milk into **yoghurt**: they convert lactose into **lactic acid**, which thickens the milk and preserves it.\n\n**Enzymes from microorganisms:**\n- **Biological washing powders** contain **proteases** and **lipases**, which digest protein and fat stains at low temperatures, saving energy.\n- **Pectinase** breaks down cell walls in fruit, so **more juice** is extracted and it is clearer.\n- **Lactase** makes lactose-free milk.\n\n**Penicillin** is an antibiotic made by the fungus *Penicillium*, grown in large fermenters."
      },
      {
        title: "Industrial fermenters",
        body: "A **fermenter** is a large steel tank where conditions are controlled so microorganisms grow as fast as possible.\n\n| Feature | Purpose |\n|---|---|\n| **Nutrient inlet** | supplies glucose and other nutrients |\n| **Air supply** (sterile) | provides oxygen for aerobic respiration |\n| **Stirring paddles** | mix nutrients and microorganisms; spread heat evenly |\n| **Water jacket** | removes heat made by respiration, keeping the **optimum temperature** |\n| **pH and temperature probes** | monitor conditions so they can be adjusted |\n| **Sterilised by steam** before use | stops **contamination** by other microbes that would compete or make harmful products |\n| **Outlet / tap** | to collect the product |\n\n**Penicillin production:** the fungus grows first; penicillin is made once nutrients start to run low. The liquid is filtered off and the penicillin is purified.\n\nWhy temperature must be controlled: too cold, enzymes work slowly; too hot, enzymes are **denatured** and the microorganisms die."
      },
      {
        title: "Genetic engineering",
        body: "**Genetic engineering** means **changing the genetic material** of an organism by **removing, changing or inserting** genes, often from another species.\n\n**Making human insulin with bacteria:**\n1. The **human insulin gene** is cut from human DNA using **restriction enzymes**, leaving **sticky ends**.\n2. A **plasmid** (a small ring of DNA from a bacterium) is cut open with the **same** restriction enzyme.\n3. The gene is joined into the plasmid using **DNA ligase**. This is now **recombinant DNA**.\n4. The plasmid is put back into a bacterium.\n5. The bacteria multiply in a **fermenter** and each one makes **human insulin**, which is extracted and purified for people with diabetes.\n\n**Genetically modified (GM) crops** include crops resistant to insect pests, crops tolerant of herbicides, and **Golden Rice**, which makes a substance the body turns into **vitamin A**.\n\n| Possible benefits | Concerns |\n|---|---|\n| higher yields, less pesticide use | genes may spread to wild plants |\n| better nutrition | reduced biodiversity |\n| plentiful, cheap medicines | cost of seed to farmers; long-term effects need monitoring |"
      },
      {
        title: "Biotechnology investigations",
        body: "You can investigate biotechnology safely at home or in school.\n\n**Yeast and dough:** mix flour, water, sugar and yeast; place equal amounts in measuring cylinders at different temperatures and record the **volume** of dough every 10 minutes. The dough rises fastest at a warm temperature (around 30–40 °C), because the yeast's enzymes work best there; it rises slowly in the cold and not at all if the yeast has been killed by boiling water.\n\n**Pectinase and fruit juice:** two equal masses of apple pulp are set up, one with pectinase and one with an equal volume of water (the **control**). After the same time at the same temperature, the juice is filtered and its **volume** is measured. Pectinase breaks down **pectin** in plant cell walls, so more juice is released.\n\n**Biological washing powder:** pieces of cloth with the same egg or oil stain are washed at different temperatures. The stain disappears fastest at the enzymes' **optimum** temperature (often 30–40 °C); at high temperatures the enzymes are **denatured**.\n\n**Why bacteria are useful for genetic engineering:**\n- they reproduce very **quickly**, so large amounts of product can be made\n- they have **plasmids**, which are easy to cut and put back\n- they share the same **genetic code** as us, so they read the human gene and make the **same protein**\n- there are few ethical problems in growing them\n\n**Batch and continuous fermentation:** penicillin is made in **batches** (the fermenter is emptied and cleaned after each run), while some products are harvested **continuously** as fresh nutrients are added.\n\n**Growth in a fermenter** follows the sigmoid curve: lag, log, stationary and death phases. Products such as penicillin are harvested before the population declines."
      },
      {
        title: "Worked examples",
        body: "**Example 1: pectinase data.** 100 g of apple pulp gave 18 cm³ of juice without pectinase and 42 cm³ with pectinase.\n- Increase = 42 − 18 = 24 cm³\n- Percentage increase = 24 ÷ 18 × 100 = **133%** (to 3 significant figures)\n- Conclusion: pectinase greatly increases juice yield by breaking down cell walls.\n\n**Example 2: growth in a fermenter.** Bacteria divide every 30 minutes. Starting with 1 000 cells, how many after 5 hours (if still in the log phase)?\n- 5 hours = 10 divisions\n- 1 000 × 2¹⁰ = 1 000 × 1 024 = **1 024 000 cells**\n\n**Example 3: dough rate.** Dough rises from 50 cm³ to 80 cm³ in 40 minutes.\n- Mean rate = (80 − 50) ÷ 40 = **0.75 cm³ per minute**\n\n**Example 4: a model answer on sticky ends.** Explain why the same restriction enzyme is used to cut the human DNA and the plasmid.\n- A restriction enzyme cuts at a **specific base sequence**, leaving short single-stranded **sticky ends**.\n- Using the **same** enzyme gives **complementary** sticky ends on the gene and the plasmid.\n- The bases pair up, and **DNA ligase** joins the sugar-phosphate backbones, forming **recombinant DNA**."
      },
      {
        title: "Common mistakes",
        body: "- **Saying yeast \"breathes out\" alcohol.** Yeast **respires anaerobically**, producing ethanol and carbon dioxide.\n- **Saying ligase cuts DNA.** **Restriction enzymes** cut; **ligase** joins.\n- **Forgetting sterile conditions.** Contaminating microbes compete for nutrients and may make harmful products, so fermenters are **steam-sterilised**.\n- **Saying enzymes are \"killed\" by heat.** Enzymes are **denatured**: the active site changes shape.\n- **Saying the bacteria \"become human\".** They contain one human **gene** and make one human **protein**.\n- **No control in experiment answers.** Include a control, such as pulp with water instead of pectinase.\n\n**Exam tips**\n- Label fermenter diagrams with **purposes**, not just names (water jacket: removes heat to keep optimum temperature).\n- In GM crop questions, give a **balanced** answer: at least one benefit and one concern."
      }
    ],
    facts: [
      {
        name: "Why use microorganisms",
        note: "They reproduce quickly, are easy to grow, and raise few ethical concerns."
      },
      {
        name: "Anaerobic respiration in yeast",
        note: "Glucose → ethanol + carbon dioxide; used in bread and biofuel production."
      },
      {
        name: "Fermenter conditions",
        note: "Sterile, optimum temperature (water jacket), pH monitored, nutrients and oxygen supplied, stirred."
      },
      {
        name: "Genetic engineering",
        note: "Changing an organism's genetic material by removing, altering or inserting genes."
      },
      {
        name: "Enzymes in genetic engineering",
        note: "Restriction enzymes cut DNA leaving sticky ends; DNA ligase joins the gene into the plasmid."
      },
      {
        name: "Sticky ends",
        note: "Short single-stranded ends left by restriction enzymes; complementary ends pair up so ligase can join them."
      },
      {
        name: "Pectinase",
        note: "Breaks down pectin in plant cell walls, increasing the volume and clarity of fruit juice."
      }
    ],
    quiz: [
      {
        q: "Which enzyme joins a gene into a plasmid?",
        options: [
          "Restriction enzyme",
          "Amylase",
          "Protease",
          "DNA ligase"
        ],
        answer: 3,
        why: "Ligase joins the sticky ends of the gene and plasmid."
      },
      {
        q: "Why does bread dough rise?",
        options: [
          "Yeast makes carbon dioxide",
          "Yeast makes ethanol",
          "Bacteria make lactic acid",
          "Flour absorbs water"
        ],
        answer: 0,
        why: "CO₂ from yeast respiration forms bubbles in the dough."
      },
      {
        q: "Why does a fermenter have a water jacket?",
        options: [
          "To add nutrients",
          "To keep the pH constant",
          "To remove heat and keep the temperature at the optimum",
          "To sterilise the contents"
        ],
        answer: 2,
        why: "Respiration releases heat; the cooling water stops enzymes denaturing."
      },
      {
        q: "What is a plasmid?",
        options: [
          "A type of enzyme",
          "A small ring of DNA found in bacteria",
          "A protein made by yeast",
          "A type of fungus"
        ],
        answer: 1,
        why: "Plasmids are small circular DNA molecules used as vectors."
      },
      {
        q: "Apple pulp gives 18 cm³ of juice without pectinase and 42 cm³ with it. What is the percentage increase?",
        options: [
          "133%",
          "57%",
          "24%",
          "233%"
        ],
        answer: 0,
        why: "(42 − 18) ÷ 18 × 100 = 133%."
      },
      {
        q: "Why does biological washing powder not work well in very hot water?",
        options: [
          "The stains set harder",
          "The enzymes are denatured",
          "The water evaporates",
          "The powder dissolves too quickly"
        ],
        answer: 1,
        why: "High temperatures change the shape of the enzymes' active sites."
      },
      {
        q: "What makes milk thicken when yoghurt is made?",
        options: [
          "Carbon dioxide from yeast",
          "Ethanol",
          "Lactic acid made by bacteria",
          "Added starch"
        ],
        answer: 2,
        why: "Bacteria convert lactose into lactic acid, which thickens the milk."
      },
      {
        q: "Bread dough rises from 50 cm³ to 80 cm³ in 40 minutes. What is the mean rate of increase?",
        options: [
          "2.0 cm³/min",
          "1.25 cm³/min",
          "30 cm³/min",
          "0.75 cm³/min"
        ],
        answer: 3,
        why: "30 cm³ ÷ 40 min = 0.75 cm³/min."
      },
      {
        q: "What are sticky ends?",
        options: [
          "Short single-stranded lengths of DNA left after cutting with a restriction enzyme",
          "The ends of a chromosome",
          "A glue used to join plasmids",
          "Enzymes that join DNA"
        ],
        answer: 0,
        why: "Restriction enzymes leave unpaired bases that can pair with complementary ends."
      },
      {
        q: "Which enzyme is used to make lactose-free milk?",
        options: [
          "Protease",
          "Lactase",
          "Lipase",
          "Amylase"
        ],
        answer: 1,
        why: "Lactase breaks lactose down into simpler sugars."
      }
    ],
    written: {
      prompt: "Most insulin used by people with diabetes is now made by genetically modified bacteria. (a) Describe the steps used to produce these bacteria. (b) Explain why bacteria are suitable for this. (c) State two conditions that must be controlled in the fermenter and explain why. (d) Give one advantage of this insulin over insulin extracted from animals.",
      outline: "(a) Insulin gene cut from human DNA with restriction enzyme (sticky ends); plasmid cut with same restriction enzyme; gene inserted into plasmid and joined with DNA ligase (recombinant DNA); plasmid taken up by bacterium; bacteria grown in a fermenter; insulin extracted and purified. (b) Reproduce rapidly; easy to grow; plasmids are easy to modify; same genetic code so they make the human protein. (c) Any two: temperature (optimum for enzymes; too high denatures); pH (enzymes work best at optimum); oxygen supply (aerobic respiration); sterile conditions (avoid contamination); nutrient supply. (d) Identical to human insulin so fewer side effects/allergic reactions; can be made in large amounts; no ethical/religious concerns about animal sources."
    },
    practice: [
      {
        prompt: "(a) Write the word equation for anaerobic respiration in yeast. (b) Explain why bread dough rises. (c) Explain why dough does not rise if the yeast is mixed with boiling water.",
        outline: "(a) Glucose → ethanol + carbon dioxide (2). (b) Yeast respires and makes carbon dioxide gas (1), which is trapped in the dough (1). (c) Yeast is killed / its enzymes are denatured (1), so no respiration and no gas (1). Total 6."
      },
      {
        prompt: "A student investigates the effect of pectinase on apple juice. She sets up 50 g of apple pulp with 5 cm³ of pectinase and 50 g with 5 cm³ of water, both at 40 °C for 15 minutes, then filters each for 10 minutes. Results: with pectinase 21 cm³; with water 9 cm³. (a) Calculate the percentage increase in juice. (b) Explain the result. (c) Why was water added to the second beaker? (d) Name two variables kept the same. (e) Predict and explain the result if the experiment were done at 80 °C. (f) Pectinase is made by fungi grown in fermenters. Describe two conditions controlled in the fermenter and why.",
        outline: "(a) (21 − 9) ÷ 9 × 100 = 133% (2). (b) Pectinase breaks down pectin in cell walls (1), so more juice is released (1). (c) A control, keeping the volume the same, to show the effect is due to the enzyme (1). (d) Any two: mass of pulp, volume added, temperature, time, filtering time (2). (e) Little more juice than the control (1) because the enzyme is denatured at 80 °C (1). (f) Any two with reason: temperature (optimum for enzymes; water jacket removes heat); pH (optimum for enzymes); sterility (no contamination); oxygen (aerobic respiration); nutrients (growth) (4). Total 14."
      }
    ],
    cards: [
      [
        "Products of anaerobic respiration in yeast",
        "Ethanol and carbon dioxide."
      ],
      [
        "Job of restriction enzymes",
        "Cut DNA at specific places, leaving sticky ends."
      ],
      [
        "Enzymes in biological washing powder",
        "Proteases and lipases."
      ],
      [
        "What is Golden Rice?",
        "GM rice that provides a source of vitamin A."
      ],
      [
        "Sticky ends",
        "Single-stranded DNA ends left by restriction enzymes"
      ],
      [
        "Bacteria make lactose into…",
        "Lactic acid (in yoghurt making)"
      ],
      [
        "Why sterilise a fermenter?",
        "To stop contamination by other microorganisms"
      ],
      [
        "Control for a pectinase experiment",
        "Same pulp with water instead of pectinase"
      ]
    ]
  },
  {
    id: "revision-g11-biology",
    grade: 11,
    title: "SC revision",
    summary: "A final review of the key ideas of School Certificate biology, with tips for the long-answer and data questions.",
    sections: [
      {
        title: "Core ideas checklist",
        body: "**Cells and transport**\n- Plant cells have a **cell wall**, **chloroplasts** and a large **vacuole**; animal cells do not.\n- **Diffusion**: net movement from high to low concentration. **Osmosis**: water through a partially permeable membrane from dilute to concentrated solution. **Active transport**: against a concentration gradient, using energy from respiration.\n\n**Nutrition and respiration**\n- Enzymes are protein catalysts; they have an **optimum** temperature and pH and are **denatured** by heat.\n- Photosynthesis: carbon dioxide + water → glucose + oxygen (light, chlorophyll).\n- Aerobic respiration: glucose + oxygen → carbon dioxide + water (+ energy).\n- Anaerobic in muscles: glucose → lactic acid (oxygen debt).\n\n**Transport and gas exchange**\n- The heart: right side pumps to the lungs, left side (thicker wall) to the body.\n- Arteries: thick, elastic walls, high pressure. Veins: valves, low pressure. Capillaries: one cell thick for exchange.\n- Alveoli: large surface area, thin walls, good blood supply, moist.\n\n**Disease and immunity**\n- White blood cells: **phagocytes** engulf pathogens; **lymphocytes** make **antibodies**.\n- **Vaccination** gives immunity without the disease."
      },
      {
        title: "Exam skills",
        body: "**Reading data:**\n- Describe the **trend** first (\"as temperature rises, the rate increases\"), then quote **numbers with units** from the graph.\n- Mention the **peak** and where the pattern changes.\n- **Calculate** percentage change = (new − old) ÷ old × 100.\n\n**Worked example:** a plant's mass rose from 40 g to 50 g. Percentage change = (50 − 40) ÷ 40 × 100 = **25%**.\n\n**Explaining:** link the observation to a biological reason. Example: \"Above 40 °C the rate falls **because** the enzyme's active site changes shape (it is denatured), so the substrate no longer fits.\"\n\n**Experiments:** state the **independent** variable, the **dependent** variable, **control variables**, how to measure, repeats, and a **control** experiment.\n\n**Using the right words:** say \"**net movement**\" in diffusion, \"**partially permeable membrane**\" in osmosis, \"**active site**\" and \"**denatured**\" for enzymes, \"**alleles**\" in genetics. Never say an enzyme is \"killed\".\n\n**Drawing:** use a sharp pencil, clear single lines, no shading, label lines with a ruler, and give the magnification if asked: magnification = image size ÷ actual size."
      },
      {
        title: "Grade 11 topics at a glance",
        body: "| Topic | Must know |\n|---|---|\n| **Inheritance** | alleles, genotype/phenotype, Punnett squares, 3 : 1 and 1 : 1, codominance (ABO), sex linkage, test cross |\n| **Cell division** | mitosis (identical, growth) vs meiosis (four haploid, varied); DNA base pairing; protein synthesis |\n| **Variation and selection** | continuous vs discontinuous; mutation; natural and artificial selection; antibiotic resistance; adaptive features |\n| **Coordination** | reflex arc, synapse, eye (pupil reflex, accommodation), hormones, tropisms and auxin |\n| **Homeostasis** | negative feedback; temperature control; insulin and glucagon; diabetes |\n| **Plant reproduction** | flower parts, pollination, fertilisation, seeds, germination |\n| **Human reproduction** | systems, gametes, menstrual cycle hormones, placenta, birth control, STIs |\n| **Drugs** | antibiotics, alcohol, tobacco, misused drugs, addiction |\n| **Ecology** | energy flow (about 10%), pyramids, carbon/nitrogen/water cycles, populations, quadrats |\n| **Human impact** | deforestation, eutrophication, bioaccumulation, conservation in Mauritius, sustainability |\n| **Biotechnology** | yeast, enzymes in industry, fermenters, genetic engineering of insulin, GM crops |\n\n**Plants: nutrition and transport recap**\n- **Leaf adaptations:** large surface area, thin, stomata for gas exchange, palisade cells packed with chloroplasts.\n- **Limiting factors** for photosynthesis: light intensity, carbon dioxide concentration, temperature.\n- **Xylem** carries water and minerals up from the roots; **phloem** carries sugars (sucrose) and amino acids to where they are needed (**translocation**).\n- **Transpiration** is the loss of water vapour from leaves through the stomata; it is faster when it is hot, dry, windy and bright.\n\n**Human nutrition recap:** amylase digests starch to maltose; protease digests protein to amino acids; lipase digests fats to fatty acids and glycerol; bile emulsifies fats; the small intestine's **villi** absorb the products."
      },
      {
        title: "Worked examples",
        body: "**Example 1: magnification.** A cell is 0.05 mm long. Its image in a drawing is 25 mm long.\n- Magnification = image size ÷ actual size = 25 ÷ 0.05 = **× 500**.\n- To find the actual size of another cell whose image is 40 mm at × 500: 40 ÷ 500 = **0.08 mm (80 µm)**.\n\n**Example 2: rate of photosynthesis.** A pondweed gives off 24 bubbles in 2 minutes with the lamp 10 cm away, and 8 bubbles in 2 minutes at 40 cm.\n- Rates: 12 and 4 bubbles per minute.\n- The rate falls as the lamp moves further away because **light intensity** decreases, so **light is the limiting factor**.\n- Keep temperature constant (for example with a beaker of water as a heat shield) and use the same piece of pondweed.\n\n**Example 3: heart rate and exercise.** Resting heart rate 70 beats/min; after exercise 112 beats/min.\n- Percentage increase = (112 − 70) ÷ 70 × 100 = **60%**.\n- Reason: muscles need more **oxygen and glucose** for **respiration**, and more CO₂ must be removed.\n\n**Example 4: a genetics question.** Cystic fibrosis is caused by a recessive allele (f). Two carriers (Ff × Ff) have a child.\n- Offspring: FF, Ff, Ff, ff → probability of cystic fibrosis = **1/4 (25%)**; probability of a carrier = **1/2**."
      },
      {
        title: "Common mistakes",
        body: "- **Calling osmosis the diffusion of any substance.** Osmosis is the movement of **water** across a **partially permeable membrane**.\n- **Saying respiration is breathing.** Respiration is the **chemical reaction in cells** that releases energy; breathing is ventilation.\n- **Saying plants respire only at night.** Plants respire **all the time**; they photosynthesise only in light.\n- **Saying arteries carry oxygenated blood.** Usually, but the **pulmonary artery** carries deoxygenated blood to the lungs. Define arteries by direction: **away from the heart**.\n- **Saying antibodies kill pathogens directly.** Antibodies **attach** to antigens, marking pathogens for **phagocytes** or clumping them together.\n- **Forgetting units and magnification symbols.** Write \"× 500\", not \"500 mm\".\n\n**Exam tips**\n- Read command words: **state** (short answer), **describe** (what happens), **explain** (why), **suggest** (apply ideas to a new situation), **calculate** (show working).\n- Use the **number of marks** to decide how many points to make."
      },
      {
        title: "Key definitions to learn",
        body: "- **Diffusion:** the net movement of particles from a region of higher concentration to a region of lower concentration, down a concentration gradient.\n- **Osmosis:** the net movement of water molecules from a region of higher water potential (dilute solution) to lower water potential (concentrated solution) through a partially permeable membrane.\n- **Active transport:** movement of particles against a concentration gradient, using energy from respiration.\n- **Enzyme:** a protein that acts as a biological catalyst.\n- **Photosynthesis:** the process by which plants make carbohydrates from carbon dioxide and water using light energy absorbed by chlorophyll.\n- **Aerobic respiration:** the chemical reactions in cells that use oxygen to break down nutrients and release energy.\n- **Homeostasis:** maintaining a constant internal environment.\n- **Gene:** a length of DNA that codes for a protein. **Allele:** a version of a gene.\n- **Natural selection:** better-adapted individuals are more likely to survive and reproduce, passing on their alleles.\n- **Ecosystem:** a community and its non-living environment interacting together.\n\n**Revision routine:** cover one topic a day, test yourself with the flashcards of each lesson, then answer one written question and mark it strictly with the outline."
      }
    ],
    facts: [
      {
        name: "Osmosis",
        note: "Net movement of water molecules from a dilute to a more concentrated solution through a partially permeable membrane."
      },
      {
        name: "Aerobic respiration",
        note: "Glucose + oxygen → carbon dioxide + water, releasing energy."
      },
      {
        name: "Photosynthesis",
        note: "Carbon dioxide + water → glucose + oxygen, using light energy absorbed by chlorophyll."
      },
      {
        name: "Magnification",
        note: "Magnification = image size ÷ actual size."
      },
      {
        name: "Percentage change",
        note: "(new value − original value) ÷ original value × 100."
      },
      {
        name: "Limiting factors of photosynthesis",
        note: "Light intensity, carbon dioxide concentration and temperature."
      },
      {
        name: "Xylem and phloem",
        note: "Xylem carries water and minerals up; phloem carries sugars and amino acids (translocation)."
      },
      {
        name: "Command words",
        note: "State: brief; describe: what happens; explain: why; suggest: apply to a new situation."
      }
    ],
    quiz: [
      {
        q: "Which process needs energy from respiration?",
        options: [
          "Diffusion",
          "Osmosis",
          "Active transport",
          "Evaporation"
        ],
        answer: 2,
        why: "Active transport moves substances against a concentration gradient using energy."
      },
      {
        q: "A cell drawing is 60 mm long; the real cell is 0.02 mm. Magnification?",
        options: [
          "× 3 000",
          "× 1 200",
          "× 300",
          "× 30"
        ],
        answer: 0,
        why: "60 ÷ 0.02 = 3 000."
      },
      {
        q: "Why does the left ventricle have a thicker wall than the right?",
        options: [
          "It holds more blood",
          "It pumps deoxygenated blood",
          "It receives blood from the lungs",
          "It pumps blood all round the body at high pressure"
        ],
        answer: 3,
        why: "The left ventricle must push blood through the whole body."
      },
      {
        q: "Which white blood cells produce antibodies?",
        options: [
          "Phagocytes",
          "Lymphocytes",
          "Red blood cells",
          "Platelets"
        ],
        answer: 1,
        why: "Lymphocytes make antibodies specific to an antigen."
      },
      {
        q: "Which blood vessel has valves?",
        options: [
          "Artery",
          "Capillary",
          "Vein",
          "Aorta"
        ],
        answer: 2,
        why: "Veins have valves to stop low-pressure blood flowing backwards."
      },
      {
        q: "What is the product of anaerobic respiration in human muscles?",
        options: [
          "Ethanol",
          "Carbon dioxide and water",
          "Glucose",
          "Lactic acid"
        ],
        answer: 3,
        why: "Human muscles make lactic acid when short of oxygen."
      },
      {
        q: "Which enzyme digests starch?",
        options: [
          "Amylase",
          "Protease",
          "Lipase",
          "Lactase"
        ],
        answer: 0,
        why: "Amylase breaks starch down into maltose."
      },
      {
        q: "A cell is 0.05 mm long and its image is 25 mm long. What is the magnification?",
        options: [
          "× 50",
          "× 500",
          "× 1 250",
          "× 5 000"
        ],
        answer: 1,
        why: "25 ÷ 0.05 = 500."
      },
      {
        q: "Through which pores does a leaf lose most of its water vapour?",
        options: [
          "Xylem",
          "Phloem",
          "Stomata",
          "Root hairs"
        ],
        answer: 2,
        why: "Water vapour diffuses out through the stomata."
      },
      {
        q: "What does a vaccine contain?",
        options: [
          "Antibiotics",
          "Antibodies from another person",
          "White blood cells",
          "Dead or weakened pathogens, or their antigens"
        ],
        answer: 3,
        why: "The antigens trigger lymphocytes to make antibodies and memory cells."
      }
    ],
    written: {
      prompt: "Zoé places potato cylinders, each of mass 2.50 g, in sugar solutions of different concentration for one hour. In pure water the mass becomes 2.75 g; in a concentrated solution it becomes 2.20 g. (a) Calculate the percentage change in mass for each. (b) Explain both results using the term osmosis. (c) Name two variables she should control. (d) Suggest how she could find the concentration at which there is no change in mass.",
      outline: "(a) Water: (2.75 − 2.50) ÷ 2.50 × 100 = +10%. Concentrated: (2.20 − 2.50) ÷ 2.50 × 100 = −12%. (b) In water, the solution outside is more dilute than the cell contents, so water enters the cells by osmosis through the partially permeable membrane: mass increases. In concentrated solution, water leaves the cells by osmosis: mass decreases. (c) Any two: size/surface area of cylinders; time; temperature; volume of solution; same potato. (d) Use a range of concentrations, plot percentage change against concentration, and read where the line crosses zero change."
    },
    practice: [
      {
        prompt: "The rate of an enzyme reaction was measured at different temperatures: 10 °C 4, 20 °C 8, 30 °C 14, 40 °C 18, 50 °C 6, 60 °C 0 (units per minute). (a) Describe the pattern. (b) State the optimum temperature from the data. (c) Explain why the rate is zero at 60 °C.",
        outline: "(a) Rate rises from 10 °C to a peak at 40 °C (1) then falls sharply to zero at 60 °C (1), with figures quoted (1). (b) About 40 °C (1). (c) The enzyme is denatured (1): the active site changes shape so the substrate no longer fits (1). Total 6."
      },
      {
        prompt: "Leah investigates the effect of light intensity on photosynthesis in pondweed by counting bubbles in 2 minutes with a lamp at different distances: 10 cm 36; 20 cm 24; 30 cm 14; 40 cm 8. (a) Calculate the rate in bubbles per minute at each distance. (b) Describe and explain the trend. (c) Name two variables she should keep constant and say how. (d) Suggest why counting bubbles is not a very accurate measure, and a better method. (e) Write the balanced chemical equation for photosynthesis. (f) Explain why a sugar-cane field on a bright, warm day might be limited by carbon dioxide rather than light.",
        outline: "(a) 18, 12, 7, 4 bubbles per minute (2). (b) Rate decreases as the lamp moves further away (1); less light intensity, so less energy for photosynthesis; light is limiting (1). (c) Any two with method: temperature (water bath/heat shield); CO₂ (add same sodium hydrogencarbonate); same pondweed; same time (2). (d) Bubbles vary in size (1); collect gas in a gas syringe or measure volume in a capillary tube (1). (e) 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (2). (f) Light and temperature are high, so another factor limits the rate (1); CO₂ in air is only about 0.04% (1). Total 12."
      }
    ],
    cards: [
      [
        "Define diffusion",
        "Net movement of particles from high to low concentration."
      ],
      [
        "What does denatured mean?",
        "The enzyme's active site has changed shape so the substrate no longer fits."
      ],
      [
        "Job of phagocytes",
        "Engulf and digest pathogens."
      ],
      [
        "Magnification formula",
        "Image size ÷ actual size."
      ],
      [
        "Osmosis",
        "Net movement of water through a partially permeable membrane, from dilute to concentrated solution"
      ],
      [
        "Three limiting factors of photosynthesis",
        "Light intensity, CO₂ concentration, temperature"
      ],
      [
        "Xylem carries…",
        "Water and mineral ions up from the roots"
      ],
      [
        "Respiration is not breathing because…",
        "Respiration is a chemical reaction in cells that releases energy"
      ]
    ]
  }
];
