import type { HsLesson } from "../types";

// Grade 8 maths: the full year, one lesson per unit of the year plan, in order.

export const g8Maths: HsLesson[] = [
  {
    id: "indices-g8",
    grade: 8,
    title: "Indices and standard form",
    summary: "Using the laws of indices to simplify powers, including zero and negative indices, and writing very large and very small numbers in standard form.",
    sections: [
      {
        title: "The laws of indices",
        body: "In **2⁵**, 2 is the **base** and 5 is the **index** (power): 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.\n\nWhen the bases are the **same**:\n\n| Law | Rule | Example |\n|---|---|---|\n| Multiply | **add** the indices: aᵐ × aⁿ = aᵐ⁺ⁿ | 2³ × 2⁴ = 2⁷ = 128 |\n| Divide | **subtract** the indices: aᵐ ÷ aⁿ = aᵐ⁻ⁿ | x⁵ ÷ x² = x³ |\n| Power of a power | **multiply** the indices: (aᵐ)ⁿ = aᵐⁿ | (x³)² = x⁶ |\n| Zero index | a⁰ = 1 | 7⁰ = 1 |\n| Negative index | a⁻ⁿ = 1 ÷ aⁿ | 2⁻³ = 1/8 |\n\n**Why a⁰ = 1:** 5³ ÷ 5³ = 5⁰, but any number divided by itself is 1.\n\n**With numbers in front:** multiply the numbers, add the indices. 3x² × 4x⁵ = **12x⁷**. Divide: 15y⁶ ÷ 5y² = **3y⁴**.\n\n**Careful:** the laws only work for the **same base**. 2³ × 3² cannot be combined: it is 8 × 9 = 72."
      },
      {
        title: "Standard form",
        body: "**Standard form** writes a number as **A × 10ⁿ**, where **1 ≤ A < 10** and n is a whole number.\n\n**Large numbers** (n positive): count how many places the decimal point moves.\n\n- 45 000 = **4.5 × 10⁴**\n- The population of Mauritius, about 1 260 000 = **1.26 × 10⁶**\n\n**Small numbers** (n negative):\n\n- 0.000 72 = **7.2 × 10⁻⁴** (the point moves 4 places right)\n- 0.05 = **5 × 10⁻²**\n\n**Calculating:** multiply or divide the numbers, then use the index laws on the powers of 10.\n\n- (3 × 10⁴) × (2 × 10⁵) = 6 × 10⁹\n- (4 × 10³) × (5 × 10²) = 20 × 10⁵ = **2 × 10⁶** (20 is not between 1 and 10, so adjust)\n- (8 × 10⁶) ÷ (2 × 10²) = **4 × 10⁴**\n\nA number like 32 × 10³ is **not** in standard form; it should be 3.2 × 10⁴."
      },
      {
        title: "Comparing, ordering and using a calculator",
        body: "**Comparing numbers in standard form**\n\n1. First look at the **power of 10**. The bigger the power, the bigger the number: 2.1 × 10⁶ is bigger than 9.8 × 10⁵.\n2. If the powers are the **same**, compare the numbers in front: 4.3 × 10⁻³ > 3.9 × 10⁻³.\n3. With negative powers, remember that −3 is **bigger** than −5, so 1.2 × 10⁻³ (0.0012) is bigger than 8 × 10⁻⁵ (0.000 08).\n\n**Ordering example:** put in order, smallest first: 3.2 × 10⁴, 5 × 10³, 1.1 × 10⁵, 7.5 × 10³.\nAnswer: **5 × 10³, 7.5 × 10³, 3.2 × 10⁴, 1.1 × 10⁵**.\n\n**Converting back to ordinary numbers**\n\n- 6.05 × 10³ = 6 050 (move the point 3 places right)\n- 2.4 × 10⁻⁵ = 0.000 024 (move the point 5 places left)\n\n**On a calculator** use the **×10ˣ** (or EXP) key. To enter 3.5 × 10⁷ press 3.5, ×10ˣ, 7. Some calculators show an answer like **4.2E8**: this means 4.2 × 10⁸, and you must write it properly in your answer.\n\n**Adding and subtracting:** you cannot simply add the powers. Change the numbers to ordinary form first (or make the powers the same):\n(5 × 10⁴) + (3 × 10³) = 50 000 + 3 000 = 53 000 = **5.3 × 10⁴**.\n\n**Where you meet standard form:** distances in space (the Earth is about 1.5 × 10⁸ km from the Sun), the size of cells and bacteria, and the mass of tiny particles."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Simplify (3a⁴b²)³ ÷ 9a⁵b**\n\n- Power of a power: (3a⁴b²)³ = 3³ × a¹² × b⁶ = 27a¹²b⁶\n- Divide: 27 ÷ 9 = 3; a¹² ÷ a⁵ = a⁷; b⁶ ÷ b¹ = b⁵\n- **Answer: 3a⁷b⁵**\n\n**Example 2: Evaluate 4⁻² and (2/3)⁻²**\n\n- 4⁻² = 1 ÷ 4² = **1/16**\n- A negative power of a fraction turns it upside down: (2/3)⁻² = (3/2)² = **9/4** (= 2¼)\n\n**Example 3: Calculate (4.5 × 10⁷) ÷ (9 × 10³), in standard form**\n\n- Numbers: 4.5 ÷ 9 = 0.5\n- Powers: 10⁷ ÷ 10³ = 10⁴\n- 0.5 × 10⁴ is not in standard form (0.5 is less than 1). 0.5 = 5 × 10⁻¹, so the answer is 5 × 10⁻¹ × 10⁴ = **5 × 10³**\n\n**Example 4: A problem in context**\n\nA grain of sand has a mass of about 6 × 10⁻⁵ g. What is the mass of 2 000 000 grains?\n\n- 2 000 000 = 2 × 10⁶\n- (6 × 10⁻⁵) × (2 × 10⁶) = 12 × 10¹ = 120 g\n- In standard form: **1.2 × 10² g**"
      },
      {
        title: "Common mistakes",
        body: "- **Multiplying the bases.** 3² × 3³ is 3⁵, not 9⁵. The base stays the same; only the indices change.\n- **Thinking a negative index makes a negative number.** 2⁻³ = 1/8, which is positive. The minus sign means \"one over\".\n- **Saying a⁰ = 0.** Any non-zero number to the power 0 is **1**.\n- **Forgetting the number in front when raising to a power.** (2y³)² = 4y⁶, not 2y⁶. Square the 2 as well.\n- **Leaving A outside 1 to 10.** 18 × 10³ and 0.5 × 10⁴ are not standard form. Adjust: 1.8 × 10⁴ and 5 × 10³.\n- **Getting the sign of the power wrong.** Big numbers (10 or more) have a positive power; numbers between 0 and 1 have a negative power. Check by converting back."
      }
    ],
    facts: [
      {
        name: "Index laws",
        note: "aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ (same base only)."
      },
      {
        name: "Zero and negative indices",
        note: "a⁰ = 1; a⁻ⁿ = 1 ÷ aⁿ, e.g. 10⁻² = 1/100."
      },
      {
        name: "Standard form",
        note: "A × 10ⁿ with 1 ≤ A < 10 and n a whole number."
      },
      {
        name: "Calculating in standard form",
        note: "Work with the numbers and the powers of 10 separately, then adjust so A is between 1 and 10."
      },
      {
        name: "Negative power of a fraction",
        note: "(a/b)⁻ⁿ = (b/a)ⁿ, e.g. (2/3)⁻² = 9/4."
      },
      {
        name: "Comparing standard form",
        note: "Compare the powers of 10 first; if equal, compare the numbers in front."
      }
    ],
    quiz: [
      {
        q: "Simplify 3² × 3³.",
        options: [
          "9⁵",
          "3⁶",
          "3⁵",
          "6⁵"
        ],
        answer: 2,
        why: "Same base, so add the indices: 3²⁺³ = 3⁵ (= 243)."
      },
      {
        q: "What is 5⁰?",
        options: [
          "1",
          "0",
          "5",
          "50"
        ],
        answer: 0,
        why: "Any non-zero number to the power 0 is 1."
      },
      {
        q: "Write 0.000 36 in standard form.",
        options: [
          "36 × 10⁻⁵",
          "3.6 × 10⁴",
          "0.36 × 10⁻³",
          "3.6 × 10⁻⁴"
        ],
        answer: 3,
        why: "Move the point 4 places right to get 3.6, so the index is −4."
      },
      {
        q: "Calculate (6 × 10³) × (5 × 10⁴) in standard form.",
        options: [
          "30 × 10⁷",
          "3 × 10⁸",
          "3 × 10⁷",
          "11 × 10⁷"
        ],
        answer: 1,
        why: "6 × 5 = 30 and 10³ × 10⁴ = 10⁷; 30 × 10⁷ = 3 × 10⁸."
      },
      {
        q: "Simplify (x³)⁴.",
        options: [
          "x¹²",
          "x⁷",
          "x⁸¹",
          "4x³"
        ],
        answer: 0,
        why: "For a power of a power, multiply the indices: 3 × 4 = 12."
      },
      {
        q: "What is 10⁻³ as a decimal?",
        options: [
          "0.0001",
          "0.001",
          "−1000",
          "−0.001"
        ],
        answer: 1,
        why: "10⁻³ = 1/10³ = 1/1000 = 0.001."
      },
      {
        q: "Simplify 12x⁸ ÷ 4x².",
        options: [
          "8x⁶",
          "3x⁴",
          "3x⁶",
          "48x¹⁰"
        ],
        answer: 2,
        why: "Divide the numbers (12 ÷ 4 = 3) and subtract the indices (8 − 2 = 6)."
      },
      {
        q: "Which number is the largest?",
        options: [
          "9.9 × 10⁴",
          "8 × 10⁴",
          "1.5 × 10⁻⁶",
          "2.1 × 10⁵"
        ],
        answer: 3,
        why: "The highest power of 10 is 10⁵, so 2.1 × 10⁵ = 210 000 is the largest."
      },
      {
        q: "Write 7.08 × 10⁴ as an ordinary number.",
        options: [
          "70 800",
          "7 080",
          "708 000",
          "0.000 708"
        ],
        answer: 0,
        why: "Move the decimal point 4 places to the right: 70 800."
      },
      {
        q: "Evaluate (3/4)⁻¹.",
        options: [
          "−3/4",
          "4/3",
          "3/4",
          "−4/3"
        ],
        answer: 1,
        why: "A power of −1 turns the fraction upside down: 4/3."
      }
    ],
    written: {
      prompt: "(a) Simplify (x⁴ × x⁵) ÷ x³. (b) Simplify (2y³)². (c) Write 0.000 56 in standard form. (d) Calculate (6 × 10⁵) × (3 × 10⁻²), giving your answer in standard form. (e) Calculate (8 × 10⁶) ÷ (2 × 10²).",
      outline: "(a) x⁹ ÷ x³ = x⁶ (2). (b) 2² × y⁶ = 4y⁶ (2; 1 for y⁶ alone). (c) 5.6 × 10⁻⁴ (1). (d) 18 × 10³ = 1.8 × 10⁴ (2; 1 for 18 × 10³ not adjusted). (e) 4 × 10⁴ (1)."
    },
    cards: [
      [
        "aᵐ × aⁿ = ?",
        "aᵐ⁺ⁿ (add the indices)."
      ],
      [
        "(aᵐ)ⁿ = ?",
        "aᵐⁿ (multiply the indices)."
      ],
      [
        "What is 2⁻²?",
        "1/4."
      ],
      [
        "Standard form rule for A?",
        "1 ≤ A < 10."
      ],
      [
        "What is a⁰?",
        "1 (for any non-zero a)."
      ],
      [
        "Write 0.006 in standard form.",
        "6 × 10⁻³."
      ],
      [
        "Calculator shows 3.7E9. Meaning?",
        "3.7 × 10⁹."
      ],
      [
        "(a/b)⁻¹ = ?",
        "b/a (turn the fraction upside down)."
      ]
    ],
    practice: [
      {
        prompt: "(a) Simplify a⁷ × a². (b) Evaluate 3⁻². (c) Write 52 000 in standard form. (d) Write 4.1 × 10⁻³ as an ordinary number.",
        outline: "(a) a⁹ (1). (b) 1/9 (1). (c) 5.2 × 10⁴ (1). (d) 0.0041 (1). Total 4."
      },
      {
        prompt: "Light travels about 3 × 10⁵ km every second. (a) How far does it travel in one minute? Give your answer in standard form. (b) The Sun is about 1.5 × 10⁸ km from the Earth. How many seconds does sunlight take to reach the Earth? (c) Simplify (4x³y)² ÷ 8xy².",
        outline: "(a) 60 = 6 × 10¹; (3 × 10⁵) × (6 × 10¹) = 18 × 10⁶ = 1.8 × 10⁷ km (2; 1 for 18 × 10⁶). (b) (1.5 × 10⁸) ÷ (3 × 10⁵) = 0.5 × 10³ = 500 seconds (2; accept 5 × 10²). (c) 16x⁶y² ÷ 8xy² = 2x⁵ (3: 1 for 16x⁶y², 1 for 2, 1 for x⁵ with y cancelled). Total 7."
      }
    ]
  },
  {
    id: "expanding-factorising",
    grade: 8,
    title: "Expanding brackets and factorising",
    summary: "Multiplying out single and double brackets, and doing the reverse: taking out common factors and factorising simple quadratics.",
    sections: [
      {
        title: "Expanding brackets",
        body: "**Single brackets:** multiply **every** term inside by the term outside.\n\n- 3(x + 4) = **3x + 12**\n- −2(x − 5) = **−2x + 10** (negative × negative = positive)\n- x(x + 3) = **x² + 3x**\n\n**Expand and simplify:** 2(x + 3) + 3(x − 1) = 2x + 6 + 3x − 3 = **5x + 3**\n\n**Double brackets:** every term in the first bracket multiplies every term in the second. A grid helps:\n\n**(x + 3)(x + 5)**\n\n| × | x | +5 |\n|---|---|---|\n| **x** | x² | 5x |\n| **+3** | 3x | 15 |\n\nAdd them: x² + 5x + 3x + 15 = **x² + 8x + 15**\n\nMore examples:\n\n- (x − 2)(x + 6) = x² + 6x − 2x − 12 = **x² + 4x − 12**\n- (x + 4)² = (x + 4)(x + 4) = **x² + 8x + 16** (not x² + 16!)"
      },
      {
        title: "Factorising",
        body: "**Factorising** is the reverse of expanding: put an expression **into** brackets.\n\n**Common factors:** find the HCF of all the terms and take it outside.\n\n- 6x + 15 = **3(2x + 5)**\n- x² − 7x = **x(x − 7)**\n- 8ab + 12a = **4a(2b + 3)** (take out both the 4 and the a: this is factorising **fully**)\n\nCheck by expanding: 4a × 2b = 8ab ✓, 4a × 3 = 12a ✓\n\n**Quadratics x² + bx + c:** find two numbers that **multiply to c** and **add to b**.\n\n- x² + 7x + 12: 3 × 4 = 12 and 3 + 4 = 7, so **(x + 3)(x + 4)**\n- x² − x − 6: −3 × 2 = −6 and −3 + 2 = −1, so **(x − 3)(x + 2)**\n- x² − 8x + 15: −3 × −5 = 15 and −3 + −5 = −8, so **(x − 3)(x − 5)**\n\nAlways check your answer by expanding it again."
      },
      {
        title: "Difference of two squares and harder expansions",
        body: "**Difference of two squares**\n\nExpand (x + 5)(x − 5): x² − 5x + 5x − 25 = **x² − 25**. The middle terms cancel.\n\nSo any expression of the form **a² − b²** factorises as **(a + b)(a − b)**:\n\n- x² − 49 = (x + 7)(x − 7)\n- y² − 1 = (y + 1)(y − 1)\n- 4x² − 9 = (2x + 3)(2x − 3), because 4x² = (2x)² and 9 = 3²\n\n**Expanding with a number in front of x**\n\n(2x + 3)(x + 4): use the grid.\n\n| × | x | +4 |\n|---|---|---|\n| **2x** | 2x² | 8x |\n| **+3** | 3x | 12 |\n\nTotal: **2x² + 11x + 12**\n\n**Squaring a bracket:** (x − 3)² = (x − 3)(x − 3) = x² − 3x − 3x + 9 = **x² − 6x + 9**. The pattern is (a − b)² = a² − 2ab + b².\n\n**Which method should I try when factorising?**\n\n1. Is there a **common factor**? Take it out first.\n2. Two terms with a minus between two squares? **Difference of two squares.**\n3. Three terms x² + bx + c? Find the **pair of numbers**.\n4. **Expand to check.**"
      },
      {
        title: "Worked examples",
        body: "**Example 1: Expand and simplify 3(2x − 5) − 2(x − 4)**\n\n- 3(2x − 5) = 6x − 15\n- −2(x − 4) = −2x + 8 (the −2 multiplies both terms)\n- 6x − 15 − 2x + 8 = **4x − 7**\n\n**Example 2: Expand (x − 4)(x − 7)**\n\n- x × x = x², x × −7 = −7x, −4 × x = −4x, −4 × −7 = +28\n- x² − 7x − 4x + 28 = **x² − 11x + 28**\n\n**Example 3: Factorise fully 6x²y − 9xy²**\n\n- HCF of 6 and 9 is 3; both terms contain x and y, so the HCF is **3xy**\n- 6x²y ÷ 3xy = 2x and 9xy² ÷ 3xy = 3y\n- **Answer: 3xy(2x − 3y)**. Check: 3xy × 2x = 6x²y ✓\n\n**Example 4: Factorise x² + 2x − 15**\n\n- Need two numbers that multiply to −15 and add to +2\n- Pairs for −15: (1, −15), (−1, 15), (3, −5), (−3, 5). Only −3 + 5 = 2\n- **Answer: (x − 3)(x + 5)**. Check: x² + 5x − 3x − 15 = x² + 2x − 15 ✓"
      },
      {
        title: "Common mistakes",
        body: "- **Only multiplying the first term.** 3(x + 4) is 3x + 12, not 3x + 4.\n- **Sign errors with a negative outside.** −2(x − 5) = −2x **+** 10. A negative times a negative is positive.\n- **Writing (x + 4)² = x² + 16.** You must multiply out (x + 4)(x + 4), which gives x² + 8x + 16.\n- **Not factorising fully.** 12x − 18 = 2(6x − 9) is not finished; the HCF is 6, so the answer is 6(2x − 3).\n- **Mixing up the pair of numbers.** For x² + bx + c the numbers must **multiply** to c and **add** to b. Check both conditions.\n- **Not checking.** Always expand your factorised answer to see you get back to the start."
      }
    ],
    facts: [
      {
        name: "Expanding a single bracket",
        note: "Multiply every term inside by the term outside: a(b + c) = ab + ac."
      },
      {
        name: "Expanding double brackets",
        note: "Each term in the first bracket multiplies each term in the second: (x + a)(x + b) = x² + (a + b)x + ab."
      },
      {
        name: "Factorising fully",
        note: "Take out the highest common factor of all the terms, including letters."
      },
      {
        name: "Factorising x² + bx + c",
        note: "Find two numbers that multiply to c and add to b."
      },
      {
        name: "Difference of two squares",
        note: "a² − b² = (a + b)(a − b), e.g. x² − 49 = (x + 7)(x − 7)."
      },
      {
        name: "Squaring a bracket",
        note: "(a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²."
      }
    ],
    quiz: [
      {
        q: "Expand (x + 2)(x + 7).",
        options: [
          "x² + 9x + 14",
          "x² + 14x + 9",
          "x² + 9x + 9",
          "2x + 9"
        ],
        answer: 0,
        why: "x² + 7x + 2x + 14 = x² + 9x + 14."
      },
      {
        q: "Factorise fully 12x − 18.",
        options: [
          "2(6x − 9)",
          "3(4x − 6)",
          "12(x − 18)",
          "6(2x − 3)"
        ],
        answer: 3,
        why: "The HCF of 12 and 18 is 6: 6(2x − 3)."
      },
      {
        q: "Expand −3(2x − 4).",
        options: [
          "−6x − 12",
          "−6x + 12",
          "6x − 12",
          "−6x + 4"
        ],
        answer: 1,
        why: "−3 × 2x = −6x and −3 × −4 = +12."
      },
      {
        q: "Factorise x² + 5x + 6.",
        options: [
          "(x + 1)(x + 6)",
          "(x + 5)(x + 1)",
          "(x + 2)(x + 3)",
          "(x − 2)(x − 3)"
        ],
        answer: 2,
        why: "2 × 3 = 6 and 2 + 3 = 5."
      },
      {
        q: "Factorise x² − 36.",
        options: [
          "(x − 6)²",
          "(x + 6)²",
          "(x + 6)(x − 6)",
          "x(x − 36)"
        ],
        answer: 2,
        why: "x² − 36 is a difference of two squares: (x + 6)(x − 6)."
      },
      {
        q: "Expand (x − 5)².",
        options: [
          "x² − 25",
          "x² + 25",
          "x² − 10x − 25",
          "x² − 10x + 25"
        ],
        answer: 3,
        why: "(x − 5)(x − 5) = x² − 5x − 5x + 25 = x² − 10x + 25."
      },
      {
        q: "Factorise x² − 2x − 8.",
        options: [
          "(x − 4)(x + 2)",
          "(x + 4)(x − 2)",
          "(x − 8)(x + 1)",
          "(x − 4)(x − 2)"
        ],
        answer: 0,
        why: "−4 × 2 = −8 and −4 + 2 = −2."
      },
      {
        q: "Expand and simplify 2(x + 3) − (x − 4).",
        options: [
          "x + 2",
          "x + 10",
          "3x + 10",
          "x − 1"
        ],
        answer: 1,
        why: "2x + 6 − x + 4 = x + 10; the minus sign changes −4 into +4."
      },
      {
        q: "Factorise fully 4x² + 8x.",
        options: [
          "4(x² + 2x)",
          "x(4x + 8)",
          "4x(x + 2)",
          "2x(2x + 4)"
        ],
        answer: 2,
        why: "The HCF of 4x² and 8x is 4x, leaving x + 2 in the bracket."
      },
      {
        q: "Expand (2x + 1)(x + 3).",
        options: [
          "2x² + 6x + 3",
          "3x² + 7x + 3",
          "2x² + 4x + 3",
          "2x² + 7x + 3"
        ],
        answer: 3,
        why: "2x² + 6x + x + 3 = 2x² + 7x + 3."
      }
    ],
    written: {
      prompt: "(a) Expand and simplify 4(2x − 1) − 3(x − 5). (b) Expand and simplify (x + 5)(x − 3). (c) Factorise fully 10x² + 15x. (d) Factorise x² + 9x + 20 and check your answer by expanding.",
      outline: "(a) 8x − 4 − 3x + 15 = 5x + 11 (2; 1 for correct expansion with sign error in one term). (b) x² − 3x + 5x − 15 = x² + 2x − 15 (2). (c) 5x(2x + 3) (2; 1 for 5(2x² + 3x) or x(10x + 15)). (d) (x + 4)(x + 5), since 4 × 5 = 20 and 4 + 5 = 9 (2); check x² + 5x + 4x + 20 = x² + 9x + 20 (1)."
    },
    cards: [
      [
        "Expand (x + 3)²",
        "x² + 6x + 9."
      ],
      [
        "Factorise 9x + 12",
        "3(3x + 4)."
      ],
      [
        "To factorise x² + bx + c, find two numbers that…",
        "multiply to c and add to b."
      ],
      [
        "How do you check a factorisation?",
        "Expand it and see if you get back the original."
      ],
      [
        "Factorise a² − b².",
        "(a + b)(a − b)."
      ],
      [
        "Expand (x − 3)².",
        "x² − 6x + 9."
      ],
      [
        "First step in any factorising?",
        "Look for a common factor."
      ],
      [
        "Factorise x² − 16.",
        "(x + 4)(x − 4)."
      ]
    ],
    practice: [
      {
        prompt: "(a) Expand 5(x − 3). (b) Factorise 7x + 21. (c) Expand (x + 1)(x + 6).",
        outline: "(a) 5x − 15 (1). (b) 7(x + 3) (1). (c) x² + 7x + 6 (2; 1 for any three terms correct). Total 4."
      },
      {
        prompt: "(a) Expand and simplify (x + 4)(x − 4) + (x − 2)². (b) Factorise fully 3x² − 12. (c) A rectangle has area x² + 7x + 10 cm². Factorise to find expressions for its length and width, then find the area when x = 3.",
        outline: "(a) x² − 16 + x² − 4x + 4 = 2x² − 4x − 12 (3: 1 each expansion, 1 for simplifying). (b) 3(x² − 4) = 3(x + 2)(x − 2) (2; 1 for 3(x² − 4) only). (c) (x + 2)(x + 5) (2); when x = 3: 5 × 8 = 40 cm² (1; also 9 + 21 + 10 = 40). Total 8."
      }
    ]
  },
  {
    id: "linear-equations",
    grade: 8,
    title: "Solving linear equations",
    summary: "Balancing both sides to solve equations, including unknowns on both sides and brackets.",
    sections: [
      {
        title: "Keep it balanced",
        body: "An **equation** says two things are equal. To solve it, find the value of the letter. Whatever you do to one side, **do the same to the other**.\n\n**Example:** 3x + 5 = 20\n- Subtract 5 from both sides: 3x = 15\n- Divide both sides by 3: **x = 5**\n- Check: 3 × 5 + 5 = 20 ✓\n\n**One-step and two-step equations**\n\nThink of the equation as a pair of scales. To get x on its own, **undo** what has been done to it, in reverse order, using **inverse operations**:\n\n| Equation | Undo | Answer |\n|---|---|---|\n| x + 9 = 14 | subtract 9 | x = 5 |\n| x − 6 = 2 | add 6 | x = 8 |\n| 7x = 42 | divide by 7 | x = 6 |\n| x/4 = 3 | multiply by 4 | x = 12 |\n\n**Two steps:** in 4x − 3 = 25, first undo the −3 (add 3: 4x = 28), then undo the ×4 (divide by 4: **x = 7**).\n\n**Answers do not have to be whole numbers.** 2x = 7 gives x = 3.5 (or 7/2). Answers can also be negative: x + 10 = 4 gives **x = −6**."
      },
      {
        title: "Harder equations",
        body: "**Unknowns on both sides:** 5x − 4 = 2x + 11\n- Subtract 2x: 3x − 4 = 11\n- Add 4: 3x = 15\n- **x = 5**\n\n**With brackets:** 2(x + 3) = 18\n- Expand: 2x + 6 = 18\n- 2x = 12, **x = 6**\n\n**Word problems:** turn the words into an equation. *I think of a number, double it and add 7. The answer is 31.* 2n + 7 = 31, so 2n = 24 and **n = 12**.\n\n**Equations with fractions**\n\nMultiply every term by the denominator to clear the fraction.\n\n- x/3 + 2 = 6 → subtract 2: x/3 = 4 → multiply by 3: **x = 12**\n- (x + 5)/2 = 9 → multiply both sides by 2: x + 5 = 18 → **x = 13**\n\n**Brackets on both sides:** 3(x − 1) = 2(x + 4) → 3x − 3 = 2x + 8 → x − 3 = 8 → **x = 11**\n\n**Tip:** when x is on both sides, take away the **smaller** number of x's from both sides. This keeps the x term positive."
      },
      {
        title: "Forming equations from problems",
        body: "Many questions are given in words. Follow these steps:\n\n1. **Choose a letter** for the unknown and say what it means (\"Let n be the number of ...\").\n2. **Write an expression** for each quantity in terms of that letter.\n3. **Form the equation** using the information that says two things are equal.\n4. **Solve** it, then **answer the question in words** with units.\n\n**Useful translations**\n\n| Words | Algebra |\n|---|---|\n| 5 more than x | x + 5 |\n| 3 less than x | x − 3 |\n| twice x | 2x |\n| half of x | x/2 |\n| the sum of x and 4, times 3 | 3(x + 4) |\n\n**Perimeter problems:** a rectangle has length (x + 6) cm and width x cm. Its perimeter is 40 cm. So 2(x + 6) + 2x = 40, 4x + 12 = 40, 4x = 28, x = 7. The rectangle is **13 cm by 7 cm**.\n\n**Angle problems:** angles on a straight line add up to 180°. If they are 2x and x + 30, then 3x + 30 = 180, so 3x = 150 and **x = 50**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Solve 7x + 4 = 3x − 12**\n\n- Subtract 3x from both sides: 4x + 4 = −12\n- Subtract 4: 4x = −16\n- Divide by 4: **x = −4**\n- Check: 7 × (−4) + 4 = −24; 3 × (−4) − 12 = −24 ✓\n\n**Example 2: Solve 5(2x − 3) = 4x + 9**\n\n- Expand: 10x − 15 = 4x + 9\n- Subtract 4x: 6x − 15 = 9\n- Add 15: 6x = 24\n- **x = 4**. Check: 5 × (8 − 3) = 25 and 16 + 9 = 25 ✓\n\n**Example 3: Solve (3x − 1)/4 = 5**\n\n- Multiply both sides by 4: 3x − 1 = 20\n- Add 1: 3x = 21\n- **x = 7**\n\n**Example 4: A word problem**\n\nA pen costs Rs 15 more than a pencil. Three pencils and two pens cost Rs 230. Find the cost of each.\n\n- Let a pencil cost Rs p. A pen costs Rs (p + 15).\n- 3p + 2(p + 15) = 230\n- 3p + 2p + 30 = 230, so 5p = 200 and p = 40\n- **A pencil costs Rs 40 and a pen costs Rs 55.** Check: 120 + 110 = 230 ✓"
      },
      {
        title: "Common mistakes",
        body: "- **Doing an operation to one side only.** Every step must be done to **both** sides.\n- **Using the wrong inverse.** To remove \"+ 5\" you subtract 5; to remove \"× 3\" you divide by 3.\n- **Expanding brackets wrongly.** 3(x − 2) = 3x − 6, not 3x − 2.\n- **Losing the negative sign.** If 4x = −16 then x = −4, not 4.\n- **Dividing only part of a side.** From 2x + 6 = 18 you cannot divide by 2 to get x + 6 = 9. Subtract 6 first, or divide **every** term (x + 3 = 9).\n- **Forgetting to answer the question.** In a word problem, say what x means, e.g. \"Aisha is 14\"."
      }
    ],
    facts: [
      {
        name: "Balancing",
        note: "Do the same operation to both sides of an equation."
      },
      {
        name: "Inverse operations",
        note: "Undo + with −, × with ÷, and the other way round."
      },
      {
        name: "Check",
        note: "Substitute the answer back into the original equation."
      },
      {
        name: "Unknowns on both sides",
        note: "Subtract the smaller x term from both sides, then solve as normal."
      },
      {
        name: "Fractions in equations",
        note: "Multiply every term by the denominator to clear the fraction."
      },
      {
        name: "Forming equations",
        note: "Choose a letter, write expressions, set equal, solve, answer in words."
      }
    ],
    quiz: [
      {
        q: "Solve x − 7 = 12",
        options: [
          "5",
          "19",
          "−5",
          "84"
        ],
        answer: 1,
        why: "Add 7 to both sides: x = 19."
      },
      {
        q: "Solve 4x = 28",
        options: [
          "24",
          "32",
          "7",
          "112"
        ],
        answer: 2,
        why: "Divide both sides by 4."
      },
      {
        q: "Solve 2x + 9 = 3",
        options: [
          "−3",
          "3",
          "6",
          "−6"
        ],
        answer: 0,
        why: "2x = −6, so x = −3."
      },
      {
        q: "Solve 3(x − 2) = 15",
        options: [
          "3",
          "5",
          "7",
          "17/3"
        ],
        answer: 2,
        why: "3x − 6 = 15, 3x = 21, x = 7."
      },
      {
        q: "Solve x/5 = 3.",
        options: [
          "x = 15",
          "x = 3/5",
          "x = 8",
          "x = −2"
        ],
        answer: 0,
        why: "Multiply both sides by 5: x = 15."
      },
      {
        q: "Solve 6x − 4 = 2x + 16.",
        options: [
          "x = 3",
          "x = 5",
          "x = 2.5",
          "x = 4"
        ],
        answer: 1,
        why: "Subtract 2x: 4x − 4 = 16, so 4x = 20 and x = 5."
      },
      {
        q: "Solve 2(x + 4) = 3x + 1.",
        options: [
          "x = 9",
          "x = 3",
          "x = 7",
          "x = −7"
        ],
        answer: 2,
        why: "2x + 8 = 3x + 1, so 8 − 1 = x, giving x = 7."
      },
      {
        q: "Solve x + 12 = 5.",
        options: [
          "x = 7",
          "x = 17",
          "x = −17",
          "x = −7"
        ],
        answer: 3,
        why: "Subtract 12 from both sides: x = 5 − 12 = −7."
      },
      {
        q: "Three consecutive numbers add up to 48. What is the smallest?",
        options: [
          "15",
          "16",
          "14",
          "12"
        ],
        answer: 0,
        why: "n + (n + 1) + (n + 2) = 48, so 3n + 3 = 48 and n = 15."
      },
      {
        q: "Solve (x + 3)/2 = 7.",
        options: [
          "x = 17",
          "x = 11",
          "x = 5.5",
          "x = 2"
        ],
        answer: 1,
        why: "Multiply by 2: x + 3 = 14, so x = 11."
      }
    ],
    written: {
      prompt: "Aisha is 3 years older than her brother. The sum of their ages is 25. Write an equation and solve it to find both ages.",
      outline: "Let brother = b. b + (b + 3) = 25 → 2b + 3 = 25 → 2b = 22 → b = 11. Aisha is 14. Equation stated, steps shown, both ages given and checked."
    },
    cards: [
      [
        "Golden rule of equations",
        "Do the same to both sides."
      ],
      [
        "Solve 5x = 35",
        "x = 7"
      ],
      [
        "How do you check a solution?",
        "Substitute it back into the equation."
      ],
      [
        "Solve 3x + 2 = 17.",
        "x = 5."
      ],
      [
        "Clearing a fraction in x/4 = 6?",
        "Multiply both sides by 4: x = 24."
      ],
      [
        "'Twice a number, minus 3' in algebra?",
        "2n − 3."
      ],
      [
        "Unknowns on both sides: first step?",
        "Subtract the smaller x term from both sides."
      ]
    ],
    practice: [
      {
        prompt: "Solve: (a) 4x − 9 = 15 (b) 3(x + 2) = 27 (c) x/2 + 5 = 11.",
        outline: "(a) 4x = 24, x = 6 (2). (b) 3x + 6 = 27, 3x = 21, x = 7 (2; accept x + 2 = 9). (c) x/2 = 6, x = 12 (2). Total 6."
      },
      {
        prompt: "A rectangle has length (2x + 5) cm and width (x − 1) cm. Its perimeter is 50 cm. (a) Write an equation and solve it to find x. (b) Find the area of the rectangle. (c) Solve 4(x − 3) − 2(x + 1) = x + 5.",
        outline: "(a) 2(2x + 5) + 2(x − 1) = 50 → 6x + 8 = 50 → 6x = 42 → x = 7 (3: equation 1, simplify 1, answer 1). (b) Length 19 cm, width 6 cm, area 114 cm² (2). (c) 4x − 12 − 2x − 2 = x + 5 → 2x − 14 = x + 5 → x = 19 (3). Total 8."
      }
    ]
  },
  {
    id: "inequalities-g8",
    grade: 8,
    title: "Inequalities and the number line",
    summary: "Reading and writing inequalities, showing them on a number line, solving them like equations, and listing integer solutions.",
    sections: [
      {
        title: "Symbols and the number line",
        body: "| Symbol | Meaning |\n|---|---|\n| < | less than |\n| > | greater than |\n| ≤ | less than or equal to |\n| ≥ | greater than or equal to |\n\n**x > 3** means x can be any number bigger than 3 (3.1, 4, 100…), but not 3 itself.\n\n**On a number line:**\n\n- an **open circle ○** means the number is **not** included (< or >)\n- a **filled circle ●** means it **is** included (≤ or ≥)\n- an arrow shows the direction of the solutions\n\nSo x ≥ −2 is drawn with ● at −2 and an arrow to the right.\n\n**Two-sided inequalities:** −1 < x ≤ 3 means x is between −1 and 3, including 3 but not −1: ○ at −1, ● at 3, joined by a line.\n\n**Integer solutions** are the whole numbers that fit: for −1 < x ≤ 3 they are **0, 1, 2, 3**."
      },
      {
        title: "Solving inequalities",
        body: "Solve them just like equations, doing the same to both sides.\n\n**Example 1:** 3x − 4 < 11\n- Add 4: 3x < 15\n- Divide by 3: **x < 5**\n\n**Example 2:** 2x + 5 ≥ 13 → 2x ≥ 8 → **x ≥ 4**\n\n**The one special rule:** if you **multiply or divide by a negative number**, **reverse** the inequality sign.\n\n**Example 3:** −2x > 6 → divide by −2 and flip: **x < −3**. Check with x = −4: −2 × −4 = 8, and 8 > 6 ✓\n\n**Two-sided:** 1 ≤ 2x + 3 < 11\n- Subtract 3 from every part: −2 ≤ 2x < 8\n- Divide every part by 2: **−1 ≤ x < 4**\n- Integers: −1, 0, 1, 2, 3\n\n**Word problem:** Kavi has Rs 500. He buys a pen for Rs 50 and some notebooks at Rs 45 each. 45n + 50 ≤ 500 → 45n ≤ 450 → **n ≤ 10**. He can buy at most **10** notebooks."
      },
      {
        title: "Double inequalities and problems in words",
        body: "**Double inequalities** have two signs, such as **−3 ≤ 2x + 1 < 7**. Do the same thing to **all three parts**:\n\n- Subtract 1 from each part: −4 ≤ 2x < 6\n- Divide each part by 2: **−2 ≤ x < 3**\n- Integers: **−2, −1, 0, 1, 2** (−2 is included because of ≤; 3 is not, because of <)\n\nOn a number line, draw a **filled** circle at −2, an **open** circle at 3, and join them with a line.\n\n**Reading a number line:** if you see an open circle at 1 and a filled circle at 5 joined by a line, the inequality is **1 < x ≤ 5**.\n\n**Inequalities in words**\n\n| Words | Symbol |\n|---|---|\n| at least 18 | x ≥ 18 |\n| at most Rs 500 | x ≤ 500 |\n| more than 4 | x > 4 |\n| fewer than 30 | x < 30 |\n\n**Problems:** a lift can carry at most 600 kg. A worker weighs 80 kg and each box weighs 40 kg. How many boxes can he take with him?\n80 + 40b ≤ 600 → 40b ≤ 520 → b ≤ 13. He can take **at most 13 boxes**.\n\nWhen the answer must be a whole number (people, boxes, tickets), choose the **greatest whole number** that fits, and think about whether to round down."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Solve 3x − 5 < 13 and show it on a number line**\n\n- Add 5: 3x < 18\n- Divide by 3: **x < 6**\n- Number line: an **open** circle at 6 with an arrow pointing **left**.\n\n**Example 2: Solve 7 − 2x ≥ 1**\n\n- Subtract 7: −2x ≥ −6\n- Divide by −2 and **flip** the sign: **x ≤ 3**\n- Check with x = 0: 7 − 0 = 7, and 7 ≥ 1 ✓. Check with x = 4: 7 − 8 = −1, which is not ≥ 1 ✓ (4 is correctly excluded).\n\n**Example 3: Solve 2x + 9 > 5x − 6**\n\n- Subtract 2x: 9 > 3x − 6\n- Add 6: 15 > 3x\n- Divide by 3: 5 > x, which is the same as **x < 5**\n\n**Example 4: List the integers n with −1 < n + 3 ≤ 4**\n\n- Subtract 3 from each part: −4 < n ≤ 1\n- Integers: **−3, −2, −1, 0, 1**"
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting to flip the sign** when you multiply or divide by a **negative** number. −3x ≤ 12 gives x ≥ −4.\n- **Flipping when you should not.** Adding or subtracting a negative number, or dividing by a positive number, does **not** flip the sign.\n- **Wrong circle.** Use a **filled** circle for ≤ and ≥ (the number is included) and an **open** circle for < and >.\n- **Including the end points wrongly** when listing integers. For −2 < x ≤ 2, −2 is **not** included but 2 is.\n- **Giving the answer as an equation.** The answer to an inequality is an inequality, e.g. x > 4, not x = 4.\n- **Doing only two parts** of a double inequality. Every step must be done to all three parts."
      }
    ],
    facts: [
      {
        name: "Inequality symbols",
        note: "< less than, > greater than, ≤ less than or equal to, ≥ greater than or equal to."
      },
      {
        name: "Number line circles",
        note: "Open circle: value not included (<, >). Filled circle: value included (≤, ≥)."
      },
      {
        name: "Solving",
        note: "Do the same to both sides, as with equations."
      },
      {
        name: "Negative rule",
        note: "Multiplying or dividing both sides by a negative number reverses the inequality sign."
      },
      {
        name: "Double inequality",
        note: "Do the same operation to all three parts, e.g. −4 ≤ 2x < 6 gives −2 ≤ x < 3."
      },
      {
        name: "Words to symbols",
        note: "At least → ≥; at most → ≤; more than → >; fewer than → <."
      }
    ],
    quiz: [
      {
        q: "Solve 4x + 3 > 19.",
        options: [
          "x > 4",
          "x < 4",
          "x > 5.5",
          "x ≥ 4"
        ],
        answer: 0,
        why: "4x > 16, so x > 4."
      },
      {
        q: "How many integers satisfy −2 < x ≤ 2?",
        options: [
          "5",
          "3",
          "4",
          "2"
        ],
        answer: 2,
        why: "They are −1, 0, 1 and 2: four integers (−2 is not included)."
      },
      {
        q: "Solve −3x ≤ 12.",
        options: [
          "x ≤ −4",
          "x ≥ 4",
          "x ≤ 4",
          "x ≥ −4"
        ],
        answer: 3,
        why: "Divide by −3 and reverse the sign: x ≥ −4."
      },
      {
        q: "A filled circle at 2 with an arrow to the right shows…",
        options: [
          "x > 2",
          "x ≥ 2",
          "x < 2",
          "x ≤ 2"
        ],
        answer: 1,
        why: "Filled means 2 is included; right means greater: x ≥ 2."
      },
      {
        q: "Solve x − 4 ≤ 9.",
        options: [
          "x ≤ 5",
          "x ≥ 13",
          "x ≤ 13",
          "x < 13"
        ],
        answer: 2,
        why: "Add 4 to both sides: x ≤ 13."
      },
      {
        q: "Solve 10 − 3x > 1.",
        options: [
          "x > 3",
          "x < −3",
          "x > −3",
          "x < 3"
        ],
        answer: 3,
        why: "−3x > −9; dividing by −3 flips the sign: x < 3."
      },
      {
        q: "Which inequality is shown by an open circle at −1 and an arrow to the right?",
        options: [
          "x > −1",
          "x ≥ −1",
          "x < −1",
          "x ≤ −1"
        ],
        answer: 0,
        why: "Open means −1 is not included, and right means greater than."
      },
      {
        q: "'You must be at least 16 to enter.' Using a for age:",
        options: [
          "a > 16",
          "a ≥ 16",
          "a ≤ 16",
          "a < 16"
        ],
        answer: 1,
        why: "At least 16 means 16 or more."
      },
      {
        q: "List the integers with 1 ≤ x < 4.",
        options: [
          "2, 3",
          "1, 2, 3, 4",
          "1, 2, 3",
          "2, 3, 4"
        ],
        answer: 2,
        why: "1 is included (≤) but 4 is not (<)."
      },
      {
        q: "Solve 2x + 1 < x + 6.",
        options: [
          "x < 7",
          "x > 5",
          "x < 2",
          "x < 5"
        ],
        answer: 3,
        why: "Subtract x: x + 1 < 6, so x < 5."
      }
    ],
    written: {
      prompt: "(a) Solve 5x − 7 ≥ 2x + 8 and show the solution on a number line. (b) List the integers that satisfy −3 ≤ 2x + 1 < 7. (c) A taxi charges Rs 100 plus Rs 25 per km. Mila has Rs 600. Write and solve an inequality to find the greatest distance she can travel.",
      outline: "(a) 3x − 7 ≥ 8, 3x ≥ 15, x ≥ 5 (2); number line with filled circle at 5 and arrow to the right (1). (b) −4 ≤ 2x < 6, so −2 ≤ x < 3 (1); integers −2, −1, 0, 1, 2 (1). (c) 100 + 25k ≤ 600 (1); 25k ≤ 500, k ≤ 20 (1); at most 20 km (1)."
    },
    cards: [
      [
        "Open or filled circle for x < 7?",
        "Open: 7 is not included."
      ],
      [
        "When do you flip the inequality sign?",
        "When multiplying or dividing by a negative number."
      ],
      [
        "Integers satisfying 0 < x < 4?",
        "1, 2, 3."
      ],
      [
        "What does ≥ mean?",
        "Greater than or equal to."
      ],
      [
        "Solve −2x > 8.",
        "x < −4 (flip the sign)."
      ],
      [
        "'At most' in symbols?",
        "≤ (less than or equal to)."
      ],
      [
        "Integers with −1 < x ≤ 2?",
        "0, 1, 2."
      ],
      [
        "How do you solve a double inequality?",
        "Do the same to all three parts."
      ]
    ],
    practice: [
      {
        prompt: "(a) Solve 2x + 3 < 15. (b) Show your answer on a number line. (c) List the positive integers that satisfy it.",
        outline: "(a) 2x < 12, x < 6 (2). (b) Open circle at 6, arrow left (1). (c) 1, 2, 3, 4, 5 (1). Total 4."
      },
      {
        prompt: "(a) Solve 4 − 3x ≥ 2x − 11. (b) Solve −5 < 3x + 4 ≤ 13 and list the integer solutions. (c) A minibus can carry at most 1 200 kg. The driver weighs 75 kg and each passenger with luggage is taken as 90 kg. Write and solve an inequality to find the greatest number of passengers.",
        outline: "(a) 15 ≥ 5x, so x ≤ 3 (3). (b) −9 < 3x ≤ 9, so −3 < x ≤ 3; integers −2, −1, 0, 1, 2, 3 (3). (c) 75 + 90p ≤ 1 200 → 90p ≤ 1 125 → p ≤ 12.5, so at most 12 passengers (3; 1 for rounding down with a reason). Total 9."
      }
    ]
  },
  {
    id: "linear-graphs",
    grade: 8,
    title: "Straight-line graphs",
    summary: "Plotting straight lines from a table of values, finding gradients and intercepts, and using y = mx + c to describe and compare lines.",
    sections: [
      {
        title: "Plotting a straight line",
        body: "A straight-line graph comes from an equation such as **y = 2x + 1**. Make a **table of values**, plot the points and join them with a ruler.\n\n| x | −1 | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|---|\n| y = 2x + 1 | −1 | 1 | 3 | 5 | 7 |\n\nPlot (−1, −1), (0, 1), (1, 3), (2, 5), (3, 7). If one point is off the line, recheck that value.\n\n**Special lines:**\n\n- **y = 3** is a **horizontal** line through 3 on the y-axis.\n- **x = −2** is a **vertical** line through −2 on the x-axis.\n- **y = x** goes through the origin at 45°.\n\nTo check whether a point lies on a line, **substitute**: is (4, 9) on y = 2x + 1? 2 × 4 + 1 = 9 ✓ yes."
      },
      {
        title: "Gradient and y = mx + c",
        body: "The **gradient** measures steepness:\n\n**gradient = change in y ÷ change in x** (\"rise over run\")\n\nBetween (1, 3) and (4, 12): gradient = (12 − 3) ÷ (4 − 1) = 9 ÷ 3 = **3**.\n\n- positive gradient: the line goes **up** from left to right\n- negative gradient: it goes **down**\n- gradient 0: horizontal\n\nEvery straight line (except vertical ones) can be written as **y = mx + c**:\n\n- **m** is the **gradient**\n- **c** is the **y-intercept**, where the line crosses the y-axis\n\ny = −2x + 5 has gradient **−2** and crosses the y-axis at **5**.\n\nA line with gradient 3 through (0, −2) is **y = 3x − 2**.\n\n**Parallel lines have the same gradient:** y = 3x + 1 and y = 3x − 4 are parallel.\n\n**Real life:** a taxi charges Rs 100 plus Rs 25 per km, so **C = 25d + 100**. The gradient 25 is the **cost per km**; the intercept 100 is the **fixed charge**."
      },
      {
        title: "Finding the equation of a line, and real-life graphs",
        body: "**Finding the equation from two points**\n\n1. Find the gradient m = change in y ÷ change in x.\n2. Put m and one point into y = mx + c and solve for c.\n\nLine through (1, 5) and (3, 11): m = (11 − 5) ÷ (3 − 1) = 3. Using (1, 5): 5 = 3 × 1 + c, so c = 2. The line is **y = 3x + 2**.\n\n**Rearranging into y = mx + c**\n\n2y = 6x − 4 → divide every term by 2: y = 3x − 2 (gradient 3).\ny + 4x = 7 → subtract 4x: y = −4x + 7 (gradient −4).\n\n**Finding where a line crosses the axes**\n\n- It crosses the **y-axis** when x = 0.\n- It crosses the **x-axis** when y = 0.\n\nFor y = 2x − 6: when x = 0, y = −6; when y = 0, 2x = 6 so x = 3. The line passes through **(0, −6)** and **(3, 0)**.\n\n**Real-life graphs**\n\n| Graph | Gradient means | Intercept means |\n|---|---|---|\n| Cost against distance | cost per km | fixed charge |\n| Distance against time | speed | starting distance |\n| Water in a tank against time | rate of filling or emptying | starting amount |\n\nA horizontal section on a distance–time graph means the object has **stopped**."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Draw y = −x + 4 for x from −1 to 3**\n\n| x | −1 | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|---|\n| y | 5 | 4 | 3 | 2 | 1 |\n\nPlot (−1, 5), (0, 4), (1, 3), (2, 2), (3, 1) and join with a ruler. The line goes **down** to the right because the gradient is −1.\n\n**Example 2: Gradient between (−2, 7) and (4, −5)**\n\n- Change in y = −5 − 7 = −12\n- Change in x = 4 − (−2) = 6\n- Gradient = −12 ÷ 6 = **−2**\n\n**Example 3: Equation of the line parallel to y = 5x − 1 through (2, 13)**\n\n- Parallel, so m = 5\n- 13 = 5 × 2 + c, so c = 3\n- **y = 5x + 3**\n\n**Example 4: Does (4, 9) lie on y = 3x − 2?**\n\n- Substitute x = 4: y = 3 × 4 − 2 = 10\n- 10 ≠ 9, so **the point is not on the line**."
      },
      {
        title: "Common mistakes",
        body: "- **Dividing the wrong way.** Gradient is change in **y** ÷ change in **x**, not the other way round.\n- **Sign errors with negative coordinates.** 4 − (−2) = 6, not 2. Write the brackets.\n- **Mixing up m and c.** In y = 7 − 2x the gradient is **−2** and the intercept is **7**; rewrite it as y = −2x + 7 first.\n- **Forgetting to divide every term** when rearranging. 2y = 6x − 4 gives y = 3x − 2, not y = 3x − 4.\n- **Plotting (x, y) the wrong way round.** The x-coordinate (across) comes first, then y (up).\n- **Joining with a curve or not using a ruler.** A linear graph is a straight line through all the points; if one point is off the line, recheck that calculation."
      }
    ],
    facts: [
      {
        name: "Gradient",
        note: "Change in y ÷ change in x; positive slopes up, negative slopes down."
      },
      {
        name: "y = mx + c",
        note: "m is the gradient and c is the y-intercept."
      },
      {
        name: "Parallel lines",
        note: "Parallel lines have equal gradients."
      },
      {
        name: "Horizontal and vertical lines",
        note: "y = k is horizontal; x = k is vertical."
      },
      {
        name: "Equation from two points",
        note: "Find m from the two points, then substitute one point into y = mx + c to find c."
      },
      {
        name: "Axis crossings",
        note: "Put x = 0 to find where a line crosses the y-axis; put y = 0 for the x-axis."
      }
    ],
    quiz: [
      {
        q: "What is the gradient of y = 4x − 7?",
        options: [
          "−7",
          "4x",
          "−4",
          "4"
        ],
        answer: 3,
        why: "In y = mx + c the gradient is m = 4."
      },
      {
        q: "Where does y = −2x + 5 cross the y-axis?",
        options: [
          "(0, 5)",
          "(5, 0)",
          "(0, −2)",
          "(−2, 0)"
        ],
        answer: 0,
        why: "The y-intercept is c = 5, at the point (0, 5)."
      },
      {
        q: "Find the gradient of the line through (2, 1) and (6, 9).",
        options: [
          "8",
          "4",
          "2",
          "0.5"
        ],
        answer: 2,
        why: "(9 − 1) ÷ (6 − 2) = 8 ÷ 4 = 2."
      },
      {
        q: "Which line is parallel to y = 3x + 1?",
        options: [
          "y = x + 3",
          "y = 3x − 4",
          "y = −3x + 1",
          "y = 1"
        ],
        answer: 1,
        why: "Parallel lines have the same gradient, 3."
      },
      {
        q: "Which line has a negative gradient?",
        options: [
          "y = 6 − 2x",
          "y = 2x − 6",
          "y = x + 6",
          "y = 6x"
        ],
        answer: 0,
        why: "y = 6 − 2x is y = −2x + 6, so its gradient is −2."
      },
      {
        q: "Rearrange 3y = 9x + 6 into y = mx + c.",
        options: [
          "y = 9x + 2",
          "y = 3x + 2",
          "y = 3x + 6",
          "y = 6x + 3"
        ],
        answer: 1,
        why: "Divide every term by 3."
      },
      {
        q: "Where does y = 4x − 8 cross the x-axis?",
        options: [
          "(0, −8)",
          "(−2, 0)",
          "(2, 0)",
          "(8, 0)"
        ],
        answer: 2,
        why: "Put y = 0: 4x = 8, so x = 2."
      },
      {
        q: "The line through (0, −1) and (3, 5) is…",
        options: [
          "y = 3x − 1",
          "y = 2x + 5",
          "y = −x + 2",
          "y = 2x − 1"
        ],
        answer: 3,
        why: "Gradient = 6 ÷ 3 = 2 and the intercept is −1."
      },
      {
        q: "On a cost–distance graph, C = 30d + 150. What does 150 represent?",
        options: [
          "The fixed charge in rupees",
          "The cost per km",
          "The distance travelled",
          "The total cost for 30 km"
        ],
        answer: 0,
        why: "150 is the y-intercept: the cost when the distance is 0."
      },
      {
        q: "What is the gradient of the line through (1, 8) and (5, 0)?",
        options: [
          "2",
          "−2",
          "−0.5",
          "8"
        ],
        answer: 1,
        why: "(0 − 8) ÷ (5 − 1) = −8 ÷ 4 = −2."
      }
    ],
    written: {
      prompt: "(a) Complete a table of values for y = 2x − 3 for x = −1, 0, 1, 2, 3 and draw the graph. (b) State the gradient and y-intercept. (c) Does the point (5, 7) lie on the line? Show how you know. (d) Find the equation of the line through (0, 4) and (2, 10).",
      outline: "(a) y values −5, −3, −1, 1, 3 (2); points plotted and joined with a ruler (1). (b) Gradient 2, y-intercept −3 (1). (c) 2 × 5 − 3 = 7, so yes (1). (d) Gradient = (10 − 4) ÷ (2 − 0) = 3 (1); intercept 4, so y = 3x + 4 (1)."
    },
    cards: [
      [
        "Formula for gradient?",
        "Change in y ÷ change in x."
      ],
      [
        "In y = mx + c, what is c?",
        "The y-intercept."
      ],
      [
        "Gradient of a horizontal line?",
        "0."
      ],
      [
        "Equation of the vertical line through 5 on the x-axis?",
        "x = 5."
      ],
      [
        "How to find where a line crosses the x-axis?",
        "Put y = 0 and solve."
      ],
      [
        "Gradient of y = 9 − 4x?",
        "−4."
      ],
      [
        "On a distance–time graph, the gradient is…",
        "the speed."
      ],
      [
        "Two lines with gradient 3: what are they?",
        "Parallel."
      ]
    ],
    practice: [
      {
        prompt: "(a) Write down the gradient and y-intercept of y = 5x − 2. (b) Find the gradient of the line through (0, 3) and (4, 11). (c) Write the equation of that line.",
        outline: "(a) gradient 5, intercept −2 (2). (b) 8 ÷ 4 = 2 (1). (c) y = 2x + 3 (1). Total 4."
      },
      {
        prompt: "A plumber charges a call-out fee plus an hourly rate. A 2-hour job costs Rs 1 400 and a 5-hour job costs Rs 2 900. (a) Find the hourly rate (the gradient). (b) Find the call-out fee. (c) Write a formula for the cost C of a job lasting h hours. (d) A job cost Rs 3 900. How long did it take? (e) Find where 2y − 4x = 10 crosses both axes.",
        outline: "(a) (2 900 − 1 400) ÷ (5 − 2) = 1 500 ÷ 3 = Rs 500 per hour (2). (b) 1 400 = 500 × 2 + c, c = Rs 400 (1). (c) C = 500h + 400 (1). (d) 500h = 3 500, h = 7 hours (2). (e) y = 2x + 5: crosses y-axis at (0, 5) and x-axis at (−2.5, 0) (2). Total 8."
      }
    ]
  },
  {
    id: "percentages-g8",
    grade: 8,
    title: "Percentage change, profit and loss, simple interest",
    summary: "Calculating percentage increases and decreases, using multipliers, finding profit and loss percentages, and working out simple interest.",
    sections: [
      {
        title: "Percentage change and multipliers",
        body: "**Percentage change = change ÷ original × 100**\n\n- A school fee rises from Rs 800 to Rs 920. Change = 120. 120 ÷ 800 × 100 = **15 % increase**.\n- A phone falls from Rs 2 500 to Rs 2 000. Change = 500. 500 ÷ 2 500 × 100 = **20 % decrease**.\n\nAlways divide by the **original** amount.\n\n**Multipliers** do it in one step:\n\n| Change | Multiplier |\n|---|---|\n| increase by 12 % | × 1.12 |\n| increase by 15 % | × 1.15 |\n| decrease by 30 % | × 0.70 |\n| decrease by 5 % | × 0.95 |\n\n- Rs 450 increased by 12 %: 450 × 1.12 = **Rs 504**\n- In Mauritius **VAT is 15 %**. A blender costs Rs 2 000 before VAT: 2 000 × 1.15 = **Rs 2 300**.\n- A Rs 3 600 dress reduced by 25 % in a sale: 3 600 × 0.75 = **Rs 2 700**."
      },
      {
        title: "Profit and loss",
        body: "- **Cost price (CP)**: what the seller paid.\n- **Selling price (SP)**: what the buyer pays.\n- **Profit** = SP − CP (when SP > CP); **loss** = CP − SP (when SP < CP).\n\n**Profit % = profit ÷ cost price × 100** (always divide by the cost price).\n\n**Example 1:** a stall at the Port Louis market buys a basket for Rs 400 and sells it for Rs 500. Profit = Rs 100. Profit % = 100 ÷ 400 × 100 = **25 %**.\n\n**Example 2:** Ravi buys a used bicycle for Rs 1 200 and sells it for Rs 900. Loss = Rs 300. Loss % = 300 ÷ 1 200 × 100 = **25 %**.\n\n**Finding the selling price:** to make 20 % profit on an item that cost Rs 650: 650 × 1.20 = **Rs 780**."
      },
      {
        title: "Simple interest",
        body: "When you save or borrow, **interest** is paid for the use of the money. With **simple interest** it is the same amount every year.\n\n**I = P × R × T ÷ 100**\n\nwhere **P** = principal (amount saved or borrowed), **R** = rate (% per year), **T** = time in years.\n\n**Example:** Leena saves Rs 20 000 at 4 % per year for 3 years.\n\nI = 20 000 × 4 × 3 ÷ 100 = **Rs 2 400**\n\nTotal amount = 20 000 + 2 400 = **Rs 22 400**.\n\nIf the time is in months, change it to years first: 6 months = 0.5 years."
      },
      {
        title: "Reverse percentages and repeated change",
        body: "**Finding one amount as a percentage of another**\n\nDivide, then multiply by 100: 18 out of 24 = 18 ÷ 24 × 100 = **75 %**.\n\n**Reverse percentages: finding the original**\n\nAfter a 20 % increase a price is Rs 960. What was it before? The new price is **120 %** of the original, so the multiplier is 1.20.\n\noriginal × 1.20 = 960 → original = 960 ÷ 1.20 = **Rs 800**\n\nAfter a 25 % reduction a bag costs Rs 1 500. The sale price is **75 %** of the original:\noriginal = 1 500 ÷ 0.75 = **Rs 2 000**\n\n**Do not** take 20 % of the new price. 20 % of 960 is 192, and 960 − 192 = 768, which is wrong.\n\n**Selling price from a profit percentage**\n\nA shopkeeper buys a fan for Rs 1 200 and wants a 30 % profit. Selling price = 1 200 × 1.30 = **Rs 1 560**.\n\n**Finding P, R or T in simple interest**\n\nRearrange I = PRT ÷ 100. For example, Rs 4 000 earns Rs 720 in 3 years. Then 720 = 4 000 × R × 3 ÷ 100 = 120R, so **R = 6 %**.\n\n**Repeated percentage change:** apply the multipliers one after the other. A price of Rs 1 000 rises by 10 % and then by another 10 %: 1 000 × 1.1 × 1.1 = **Rs 1 210**, not Rs 1 200."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Percentage increase**\n\nA family's monthly electricity bill goes up from Rs 1 600 to Rs 1 840.\n\n- Increase = 1 840 − 1 600 = 240\n- 240 ÷ 1 600 × 100 = **15 % increase**\n\n**Example 2: Loss percentage**\n\nA trader buys 50 kg of tomatoes for Rs 2 500 and, because some are bruised, sells them for Rs 2 200 in total.\n\n- Loss = 2 500 − 2 200 = Rs 300\n- Loss % = 300 ÷ 2 500 × 100 = **12 %** (divide by the cost price)\n\n**Example 3: Simple interest and amount**\n\nAnjali puts Rs 12 000 in a savings account at 3.5 % simple interest per year for 4 years.\n\n- I = 12 000 × 3.5 × 4 ÷ 100 = **Rs 1 680**\n- Total amount = 12 000 + 1 680 = **Rs 13 680**\n\n**Example 4: Reverse percentage**\n\nIn a sale with 15 % off, a pair of trainers costs Rs 2 040. Find the original price.\n\n- Sale price = 85 % of original, multiplier 0.85\n- Original = 2 040 ÷ 0.85 = **Rs 2 400**\n- Check: 2 400 × 0.85 = 2 040 ✓"
      },
      {
        title: "Common mistakes",
        body: "- **Dividing by the new amount.** Percentage change always divides by the **original** amount.\n- **Profit % on the selling price.** Profit and loss percentages are worked out on the **cost price**.\n- **Wrong multiplier.** A 5 % increase is × 1.05, not × 1.5. A 30 % decrease is × 0.70, not × 0.30.\n- **Reverse percentage done forwards.** To undo a 20 % rise, divide by 1.20; do not subtract 20 % of the new price.\n- **Forgetting to add the interest.** \"How much will she have?\" means principal + interest.\n- **Adding percentages for repeated changes.** Two 10 % rises make 21 %, not 20 %, because the second rise is on the bigger amount."
      }
    ],
    facts: [
      {
        name: "Percentage change",
        note: "Change ÷ original × 100."
      },
      {
        name: "Multiplier",
        note: "Increase by r %: × (1 + r/100). Decrease by r %: × (1 − r/100)."
      },
      {
        name: "Profit or loss %",
        note: "Profit (or loss) ÷ cost price × 100."
      },
      {
        name: "Simple interest",
        note: "I = P × R × T ÷ 100; amount = P + I."
      },
      {
        name: "VAT in Mauritius",
        note: "15 %: multiply the pre-VAT price by 1.15."
      },
      {
        name: "Reverse percentage",
        note: "Original = new amount ÷ multiplier, e.g. after a 20 % rise divide by 1.20."
      },
      {
        name: "Simple interest amount",
        note: "Amount = principal + interest = P + PRT ÷ 100."
      }
    ],
    quiz: [
      {
        q: "Increase Rs 60 by 25 %.",
        options: [
          "Rs 85",
          "Rs 15",
          "Rs 45",
          "Rs 75"
        ],
        answer: 3,
        why: "60 × 1.25 = 75."
      },
      {
        q: "A trader buys a lamp for Rs 250 and sells it for Rs 300. What is the profit percentage?",
        options: [
          "20 %",
          "50 %",
          "16.7 %",
          "25 %"
        ],
        answer: 0,
        why: "Profit 50 ÷ cost 250 × 100 = 20 %."
      },
      {
        q: "Find the simple interest on Rs 5 000 at 6 % per year for 2 years.",
        options: [
          "Rs 300",
          "Rs 600",
          "Rs 5 600",
          "Rs 60"
        ],
        answer: 1,
        why: "5 000 × 6 × 2 ÷ 100 = 600."
      },
      {
        q: "A price falls from Rs 80 to Rs 60. What is the percentage decrease?",
        options: [
          "20 %",
          "33.3 %",
          "25 %",
          "75 %"
        ],
        answer: 2,
        why: "Change 20 ÷ original 80 × 100 = 25 %."
      },
      {
        q: "After a 10 % increase, a price is Rs 660. What was the original price?",
        options: [
          "Rs 594",
          "Rs 650",
          "Rs 600",
          "Rs 726"
        ],
        answer: 2,
        why: "660 ÷ 1.10 = 600."
      },
      {
        q: "What is 45 as a percentage of 180?",
        options: [
          "40 %",
          "45 %",
          "4 %",
          "25 %"
        ],
        answer: 3,
        why: "45 ÷ 180 × 100 = 25 %."
      },
      {
        q: "Which multiplier reduces an amount by 8 %?",
        options: [
          "0.92",
          "0.08",
          "1.08",
          "0.8"
        ],
        answer: 0,
        why: "100 % − 8 % = 92 %, so multiply by 0.92."
      },
      {
        q: "How long does Rs 2 000 take to earn Rs 400 at 5 % simple interest?",
        options: [
          "2 years",
          "4 years",
          "5 years",
          "8 years"
        ],
        answer: 1,
        why: "Interest per year = 2 000 × 5 ÷ 100 = Rs 100, so 400 ÷ 100 = 4 years."
      },
      {
        q: "A shirt costs a shop Rs 400 and is sold at a loss of 15 %. What is the selling price?",
        options: [
          "Rs 385",
          "Rs 460",
          "Rs 340",
          "Rs 60"
        ],
        answer: 2,
        why: "400 × 0.85 = Rs 340."
      },
      {
        q: "A price of Rs 500 rises by 20 % and then falls by 20 %. What is the final price?",
        options: [
          "Rs 500",
          "Rs 520",
          "Rs 400",
          "Rs 480"
        ],
        answer: 3,
        why: "500 × 1.2 = 600, then 600 × 0.8 = 480."
      }
    ],
    written: {
      prompt: "(a) Ravi buys a bicycle for Rs 6 000 and later sells it for Rs 7 500. Find his percentage profit. (b) He saves the Rs 7 500 in a bank at 4 % simple interest per year. How much will he have after 5 years? (c) A television priced at Rs 18 000 is reduced by 15 % in a sale. Find the sale price using a multiplier.",
      outline: "(a) Profit = 1 500 (1); 1 500 ÷ 6 000 × 100 = 25 % (1). (b) I = 7 500 × 4 × 5 ÷ 100 = Rs 1 500 (2); total Rs 9 000 (1). (c) Multiplier 0.85 (1); 18 000 × 0.85 = Rs 15 300 (1)."
    },
    cards: [
      [
        "Multiplier for a 7 % increase?",
        "1.07."
      ],
      [
        "Profit % divides by which price?",
        "The cost price."
      ],
      [
        "Simple interest formula?",
        "I = P × R × T ÷ 100."
      ],
      [
        "Multiplier for a 40 % decrease?",
        "0.6."
      ],
      [
        "Find the original after a 25 % rise to Rs 500.",
        "500 ÷ 1.25 = Rs 400."
      ],
      [
        "Amount with simple interest?",
        "Principal + interest."
      ],
      [
        "Two rises of 10 % make…",
        "21 % overall (× 1.1 × 1.1 = × 1.21)."
      ],
      [
        "Loss % formula?",
        "Loss ÷ cost price × 100."
      ]
    ],
    practice: [
      {
        prompt: "(a) Increase Rs 2 400 by 5 %. (b) A book bought for Rs 320 is sold for Rs 400. Find the percentage profit. (c) Find the simple interest on Rs 8 000 at 5 % per year for 3 years.",
        outline: "(a) 2 400 × 1.05 = Rs 2 520 (1). (b) 80 ÷ 320 × 100 = 25 % (2). (c) 8 000 × 5 × 3 ÷ 100 = Rs 1 200 (1). Total 4."
      },
      {
        prompt: "(a) After a 12 % pay rise, Mrs Bhujun earns Rs 33 600 a month. What did she earn before? (b) A car bought for Rs 450 000 loses 20 % of its value in the first year and 15 % of its new value in the second year. Find its value after two years and the overall percentage loss. (c) What principal earns Rs 2 100 in 5 years at 3 % simple interest?",
        outline: "(a) 33 600 ÷ 1.12 = Rs 30 000 (2). (b) 450 000 × 0.8 × 0.85 = Rs 306 000 (2); loss 144 000 ÷ 450 000 × 100 = 32 % (2). (c) 2 100 = P × 3 × 5 ÷ 100 = 0.15P, P = Rs 14 000 (2). Total 8."
      }
    ]
  },
  {
    id: "polygons",
    grade: 8,
    title: "Angles in polygons",
    summary: "Finding the sum of the interior angles of any polygon, using exterior angles, and working out the number of sides of a regular polygon.",
    sections: [
      {
        title: "Interior angles",
        body: "A **polygon** is a flat shape with straight sides. A **regular** polygon has all sides and all angles equal.\n\nFrom one corner you can split a polygon with n sides into **(n − 2) triangles**. Each triangle has 180°, so:\n\n**Sum of interior angles = (n − 2) × 180°**\n\n| Polygon | Sides | Sum of interior angles | Each angle if regular |\n|---|---|---|---|\n| Triangle | 3 | 180° | 60° |\n| Quadrilateral | 4 | 360° | 90° |\n| Pentagon | 5 | 540° | 108° |\n| Hexagon | 6 | 720° | 120° |\n| Octagon | 8 | 1 080° | 135° |\n| Decagon | 10 | 1 440° | 144° |\n\n**Missing angle:** a pentagon has angles 100°, 110°, 95°, 120° and x. The sum is 540°, so x = 540 − 425 = **115°**."
      },
      {
        title: "Exterior angles",
        body: "An **exterior angle** is made by extending one side. At each corner:\n\n**interior angle + exterior angle = 180°** (angles on a straight line)\n\nWalking all the way round any polygon you turn through one full turn, so:\n\n**The exterior angles of any polygon add up to 360°.**\n\nFor a **regular** polygon with n sides:\n\n- each exterior angle = **360° ÷ n**\n- number of sides **n = 360° ÷ exterior angle**\n\n**Examples:**\n\n- Regular octagon: exterior = 360 ÷ 8 = **45°**, interior = 180 − 45 = **135°**.\n- A regular polygon has exterior angles of 24°: n = 360 ÷ 24 = **15 sides**.\n- A regular polygon has interior angles of 150°: exterior = 30°, so n = 360 ÷ 30 = **12 sides**.\n\n**Tessellation:** regular polygons fit together with no gaps only if the interior angle divides exactly into 360°. Triangles (60°), squares (90°) and hexagons (120°) tessellate; regular pentagons (108°) do not. Look for hexagons in honeycomb and floor tiles."
      },
      {
        title: "Angle facts you need, and polygon names",
        body: "**Basic angle facts used in polygon problems**\n\n- Angles on a **straight line** add up to **180°**.\n- Angles **around a point** add up to **360°**.\n- **Vertically opposite** angles are equal.\n- Angles in a **triangle** add up to **180°**; in a **quadrilateral** to **360°**.\n- An **interior** angle and its **exterior** angle lie on a straight line, so **interior + exterior = 180°**.\n\n**Polygon names**\n\n| Sides | Name | Interior angle sum |\n|---|---|---|\n| 3 | triangle | 180° |\n| 4 | quadrilateral | 360° |\n| 5 | pentagon | 540° |\n| 6 | hexagon | 720° |\n| 7 | heptagon | 900° |\n| 8 | octagon | 1 080° |\n| 9 | nonagon | 1 260° |\n| 10 | decagon | 1 440° |\n\nEach extra side adds another **180°**, because the polygon can be split into one more triangle from a single vertex.\n\n**Regular polygons:** all sides equal **and** all angles equal. A rhombus has equal sides but not always equal angles, so it is not regular (unless it is a square).\n\n**Tessellation:** regular polygons tessellate on their own only if the interior angle divides exactly into 360°. Equilateral triangles (60°), squares (90°) and regular hexagons (120°) do; you see hexagons in honeycombs and in many tiled floors."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Interior angle of a regular 12-sided polygon**\n\n- Sum = (12 − 2) × 180° = 1 800°\n- Each angle = 1 800° ÷ 12 = **150°**\n- Check with exterior angles: 360° ÷ 12 = 30°, and 180° − 30° = 150° ✓\n\n**Example 2: Finding a missing angle in a pentagon**\n\nA pentagon has angles 100°, 115°, 95°, 120° and x.\n\n- Sum = (5 − 2) × 180° = 540°\n- 100 + 115 + 95 + 120 = 430\n- x = 540° − 430° = **110°**\n\n**Example 3: How many sides?**\n\nEach interior angle of a regular polygon is 144°.\n\n- Exterior angle = 180° − 144° = 36°\n- Number of sides = 360° ÷ 36° = **10** (a decagon)\n\n**Example 4: Using algebra**\n\nA hexagon has angles 2x, 2x, 3x, 3x, 4x and 6x.\n\n- Sum = 720°, so 20x = 720 and x = 36\n- The angles are **72°, 72°, 108°, 108°, 144° and 216°** (the 216° angle is a **reflex** angle, so this hexagon is not convex)"
      },
      {
        title: "Common mistakes",
        body: "- **Using n instead of n − 2.** The interior sum is (n − 2) × 180°, so a hexagon gives 4 × 180 = 720°, not 6 × 180°.\n- **Thinking the exterior sum changes.** The exterior angles of **any** polygon add up to **360°**, however many sides it has.\n- **Dividing by the number of sides for an irregular polygon.** Only a **regular** polygon has all angles equal.\n- **Mixing up interior and exterior.** The exterior angle is outside, between one side and the next side extended. Use interior + exterior = 180°.\n- **Getting a non-whole number of sides.** If 360 ÷ exterior angle is not a whole number, that regular polygon cannot exist. Check your working.\n- **Not showing the method.** Write the formula and the numbers, not just the answer."
      }
    ],
    facts: [
      {
        name: "Interior angle sum",
        note: "(n − 2) × 180° for a polygon with n sides."
      },
      {
        name: "Exterior angle sum",
        note: "The exterior angles of any polygon add up to 360°."
      },
      {
        name: "Regular polygon",
        note: "Each exterior angle = 360° ÷ n; interior + exterior = 180°."
      },
      {
        name: "Tessellation",
        note: "A regular polygon tessellates if its interior angle divides exactly into 360°."
      },
      {
        name: "Interior + exterior",
        note: "At each vertex, interior angle + exterior angle = 180°."
      },
      {
        name: "Angle facts",
        note: "Straight line 180°; around a point 360°; triangle 180°; quadrilateral 360°."
      }
    ],
    quiz: [
      {
        q: "What is the sum of the interior angles of a hexagon?",
        options: [
          "540°",
          "1 080°",
          "720°",
          "360°"
        ],
        answer: 2,
        why: "(6 − 2) × 180 = 720°."
      },
      {
        q: "What is each exterior angle of a regular octagon?",
        options: [
          "45°",
          "135°",
          "40°",
          "60°"
        ],
        answer: 0,
        why: "360 ÷ 8 = 45°."
      },
      {
        q: "Each exterior angle of a regular polygon is 20°. How many sides does it have?",
        options: [
          "20",
          "9",
          "36",
          "18"
        ],
        answer: 3,
        why: "360 ÷ 20 = 18 sides."
      },
      {
        q: "What is each interior angle of a regular decagon?",
        options: [
          "36°",
          "144°",
          "160°",
          "108°"
        ],
        answer: 1,
        why: "Exterior = 360 ÷ 10 = 36°, so interior = 180 − 36 = 144°."
      },
      {
        q: "What is the sum of the interior angles of an octagon?",
        options: [
          "1 080°",
          "1 440°",
          "900°",
          "720°"
        ],
        answer: 0,
        why: "(8 − 2) × 180° = 6 × 180° = 1 080°."
      },
      {
        q: "A quadrilateral has angles 85°, 95° and 110°. What is the fourth angle?",
        options: [
          "80°",
          "70°",
          "90°",
          "60°"
        ],
        answer: 1,
        why: "360° − (85 + 95 + 110)° = 360° − 290° = 70°."
      },
      {
        q: "Which regular polygon tessellates on its own?",
        options: [
          "Pentagon",
          "Octagon",
          "Hexagon",
          "Decagon"
        ],
        answer: 2,
        why: "Its interior angle, 120°, divides exactly into 360°."
      },
      {
        q: "The exterior angle of a regular polygon is 40°. What is each interior angle?",
        options: [
          "40°",
          "320°",
          "50°",
          "140°"
        ],
        answer: 3,
        why: "Interior = 180° − 40° = 140°."
      },
      {
        q: "How many sides has a regular polygon with interior angles of 108°?",
        options: [
          "5",
          "6",
          "8",
          "4"
        ],
        answer: 0,
        why: "Exterior = 72°, and 360 ÷ 72 = 5."
      },
      {
        q: "Can a regular polygon have exterior angles of 50°?",
        options: [
          "Yes, it has 7 sides",
          "No, because 360 ÷ 50 is not a whole number",
          "Yes, it has 5 sides",
          "No, because exterior angles must be under 45°"
        ],
        answer: 1,
        why: "360 ÷ 50 = 7.2, which is not a whole number of sides."
      }
    ],
    written: {
      prompt: "(a) Find the sum of the interior angles of a heptagon (7 sides). (b) A heptagon has six angles of 120°, 130°, 140°, 125°, 135° and 110°. Find the seventh angle. (c) Each interior angle of a regular polygon is 160°. How many sides does it have? (d) Explain why regular pentagons cannot tessellate.",
      outline: "(a) (7 − 2) × 180 = 900° (2). (b) Sum of six = 760° (1); 900 − 760 = 140° (1). (c) Exterior = 180 − 160 = 20° (1); 360 ÷ 20 = 18 sides (1). (d) Interior angle 108°; 360 ÷ 108 is not a whole number (3.33…), so they leave gaps or overlap at a point (2)."
    },
    cards: [
      [
        "Sum of interior angles of a pentagon?",
        "540°."
      ],
      [
        "Exterior angles of any polygon add up to…?",
        "360°."
      ],
      [
        "Interior angle of a regular hexagon?",
        "120°."
      ],
      [
        "Formula for number of sides of a regular polygon?",
        "n = 360° ÷ exterior angle."
      ],
      [
        "Interior angle sum of a decagon?",
        "1 440°."
      ],
      [
        "Interior + exterior angle = ?",
        "180°."
      ],
      [
        "Which regular polygons tessellate?",
        "Triangles, squares and hexagons."
      ],
      [
        "Exterior angle of a regular hexagon?",
        "60°."
      ]
    ],
    practice: [
      {
        prompt: "(a) Find the sum of the interior angles of a nonagon (9 sides). (b) Find each exterior angle of a regular nonagon. (c) Find each interior angle of a regular nonagon.",
        outline: "(a) 7 × 180° = 1 260° (1). (b) 360° ÷ 9 = 40° (1). (c) 1 260 ÷ 9 = 140° or 180 − 40 = 140° (1). Total 3."
      },
      {
        prompt: "(a) A pentagon has angles x, 2x, 2x, 3x − 30° and 2x + 30°. Find x and the largest angle. (b) The interior angle of a regular polygon is 7 times its exterior angle. How many sides does it have? (c) Explain, using angles, why regular octagons and squares can fit together round a point to tile a floor.",
        outline: "(a) Sum 10x = 540°, x = 54° (2); angles 54°, 108°, 108°, 132°, 138°, so the largest is 138° (1). (b) Exterior + 7 × exterior = 180°, so exterior = 22.5° (2); sides = 360 ÷ 22.5 = 16 (1). (c) Interior angle of a regular octagon = 135° (1); 135° + 135° + 90° = 360°, so two octagons and a square fill the space round a point with no gaps (2). Total 9."
      }
    ]
  },
  {
    id: "transformations",
    grade: 8,
    title: "Reflections, rotations and translations",
    summary: "Carrying out and fully describing reflections, rotations and translations on a coordinate grid.",
    sections: [
      {
        title: "Reflections and translations",
        body: "A **transformation** moves a shape (the **object**) to a new position (the **image**). Points on the image are often labelled with a dash: A becomes A′.\n\n**Reflection** in a **mirror line**: each point of the image is the same distance from the mirror line as the object, on the other side.\n\n| Mirror line | Rule | Example |\n|---|---|---|\n| x-axis | (x, y) → (x, −y) | (3, 5) → (3, −5) |\n| y-axis | (x, y) → (−x, y) | (3, 5) → (−3, 5) |\n| y = x | (x, y) → (y, x) | (3, 5) → (5, 3) |\n\nTo describe a reflection fully, give the **equation of the mirror line**.\n\n**Translation** slides a shape without turning it. It is described by a **column vector**: the top number is the move **right** (negative = left), the bottom is the move **up** (negative = down).\n\nTranslating (2, 3) by the vector with top 4 and bottom −1 gives (2 + 4, 3 − 1) = **(6, 2)**."
      },
      {
        title: "Rotations",
        body: "A **rotation** turns a shape about a fixed point, the **centre of rotation**. To describe one fully you need **three things**:\n\n1. the **centre** (e.g. the origin (0, 0))\n2. the **angle** (90°, 180°, 270°)\n3. the **direction** (clockwise or anticlockwise; not needed for 180°)\n\n**About the origin:**\n\n| Rotation | Rule | (2, 1) becomes |\n|---|---|---|\n| 90° clockwise | (x, y) → (y, −x) | (1, −2) |\n| 180° | (x, y) → (−x, −y) | (−2, −1) |\n| 90° anticlockwise | (x, y) → (−y, x) | (−1, 2) |\n\n**Tracing paper** helps: trace the shape, hold the centre with a pencil point and turn the paper.\n\n**Congruence:** reflections, rotations and translations keep the shape's **size and angles** the same, so the image is always **congruent** to the object. Only its position (and, for reflections and rotations, its orientation) changes.\n\nYou can see these in Mauritian life: the reflection symmetry of a sega dancer's skirt pattern, the rotation of a ceiling fan, the translation of a lift going up a building."
      },
      {
        title: "More mirror lines, and describing a transformation",
        body: "**Reflection in other lines**\n\n| Mirror line | Rule | Example |\n|---|---|---|\n| x-axis (y = 0) | (x, y) → (x, −y) | (3, 5) → (3, −5) |\n| y-axis (x = 0) | (x, y) → (−x, y) | (3, 5) → (−3, 5) |\n| y = x | (x, y) → (y, x) | (3, 5) → (5, 3) |\n| y = −x | (x, y) → (−y, −x) | (3, 5) → (−5, −3) |\n\nFor a **vertical line** such as x = 2, measure the horizontal distance to the line and go the same distance the other side: (5, 1) is 3 to the right of x = 2, so its image is 3 to the left: **(−1, 1)**. For a horizontal line such as y = 1, measure up and down instead.\n\n**Translations as column vectors:** a translation of 4 right and 2 down can be written as a **column vector** with 4 on top and −2 underneath. Positive top number = right, negative = left; positive bottom number = up, negative = down.\n\n**Describing a transformation fully**\n\n- **Reflection:** the word *reflection* and the **equation of the mirror line**.\n- **Rotation:** the word *rotation*, the **angle**, the **direction** (clockwise or anticlockwise) and the **centre**.\n- **Translation:** the word *translation* and the **vector** (or \"3 left and 2 up\").\n\n**Finding the mirror line:** join a point to its image; the mirror line is exactly halfway and at right angles to that join.\n\n**Finding the centre of rotation:** use tracing paper, or try likely points until the rotated shape lands on the image.\n\n**Symmetry link:** a shape has **rotational symmetry of order n** if it looks the same n times during a full turn. A regular hexagon has order 6."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Reflect triangle P(1, 2), Q(4, 2), R(4, 5) in the line y = x**\n\n- Swap the coordinates: P′(2, 1), Q′(2, 4), R′(5, 4)\n\n**Example 2: Rotate the point (3, 1) through 90° anticlockwise about the origin**\n\n- The rule for 90° anticlockwise is (x, y) → (−y, x)\n- (3, 1) → **(−1, 3)**\n- Check on a grid: (3, 1) is in the first quadrant; a quarter turn anticlockwise moves it to the second quadrant ✓\n\n**Example 3: Describe the single transformation that maps A(2, 3), B(5, 3), C(5, 4) onto A′(−1, 0), B′(2, 0), C′(2, 1)**\n\n- Every point moves 3 left (x decreases by 3) and 3 down (y decreases by 3)\n- The shape is the same way round and the same way up, so it is a **translation by 3 left and 3 down** (vector −3 over −3)\n\n**Example 4: Reflect the point (6, −2) in the line x = 4**\n\n- (6, −2) is 2 units to the right of x = 4\n- Go 2 units to the left of the line: x = 2\n- Image: **(2, −2)**. The y-coordinate does not change for a vertical mirror line."
      },
      {
        title: "Common mistakes",
        body: "- **Incomplete descriptions.** \"A rotation of 90°\" is not enough: give the **direction** and the **centre** too.\n- **Mixing up the axes.** Reflecting in the **x-axis** changes the sign of **y**, not x.\n- **Confusing \"x = 3\" and \"y = 3\".** x = 3 is a **vertical** line; y = 3 is **horizontal**.\n- **Mixing up clockwise and anticlockwise.** Clockwise is the way the hands of a clock turn. Use tracing paper to check.\n- **Translating only some vertices.** Move **every** vertex by the same amount, then join them.\n- **Describing two transformations** when the question asks for a **single** transformation."
      }
    ],
    facts: [
      {
        name: "Describing a reflection",
        note: "Give the equation of the mirror line, e.g. 'reflection in the line y = x'."
      },
      {
        name: "Describing a rotation",
        note: "Give the centre, the angle and the direction (clockwise or anticlockwise)."
      },
      {
        name: "Describing a translation",
        note: "Give a column vector: top = right/left, bottom = up/down."
      },
      {
        name: "Congruence",
        note: "Reflections, rotations and translations give an image congruent to the object (same size and shape)."
      },
      {
        name: "Reflection in y = x",
        note: "(x, y) → (y, x): swap the coordinates."
      },
      {
        name: "Rotation 90° anticlockwise about the origin",
        note: "(x, y) → (−y, x)."
      },
      {
        name: "Translation vector",
        note: "Top number: right (+) or left (−); bottom number: up (+) or down (−)."
      }
    ],
    quiz: [
      {
        q: "Reflect the point (3, 5) in the x-axis.",
        options: [
          "(3, −5)",
          "(−3, 5)",
          "(5, 3)",
          "(−3, −5)"
        ],
        answer: 0,
        why: "Reflecting in the x-axis changes the sign of y."
      },
      {
        q: "Translate (−2, 4) by 5 right and 3 down.",
        options: [
          "(3, 7)",
          "(−7, 1)",
          "(7, 1)",
          "(3, 1)"
        ],
        answer: 3,
        why: "−2 + 5 = 3 and 4 − 3 = 1."
      },
      {
        q: "Rotate (2, 1) through 180° about the origin.",
        options: [
          "(1, 2)",
          "(−2, −1)",
          "(−1, −2)",
          "(2, −1)"
        ],
        answer: 1,
        why: "A 180° rotation about the origin changes both signs."
      },
      {
        q: "Which information fully describes a rotation?",
        options: [
          "A vector only",
          "A mirror line",
          "Centre, angle and direction",
          "Only the angle"
        ],
        answer: 2,
        why: "A rotation needs its centre, angle and direction."
      },
      {
        q: "Reflect (4, −1) in the line y = x.",
        options: [
          "(4, 1)",
          "(−4, −1)",
          "(−1, 4)",
          "(1, −4)"
        ],
        answer: 2,
        why: "Reflecting in y = x swaps the coordinates."
      },
      {
        q: "Which line is the mirror line x = 2?",
        options: [
          "A horizontal line through 2 on the y-axis",
          "The line through the origin with gradient 2",
          "The y-axis",
          "A vertical line through 2 on the x-axis"
        ],
        answer: 3,
        why: "All points on x = 2 have x-coordinate 2, so it is vertical."
      },
      {
        q: "A translation moves (1, 5) to (−2, 7). Describe it.",
        options: [
          "3 left and 2 up",
          "3 right and 2 up",
          "2 left and 3 up",
          "3 left and 2 down"
        ],
        answer: 0,
        why: "x changes by −3 (left 3) and y by +2 (up 2)."
      },
      {
        q: "Rotate (2, 5) through 90° anticlockwise about the origin.",
        options: [
          "(5, −2)",
          "(−5, 2)",
          "(−2, −5)",
          "(5, 2)"
        ],
        answer: 1,
        why: "Use (x, y) → (−y, x)."
      },
      {
        q: "Reflect (7, 3) in the line x = 5.",
        options: [
          "(7, −3)",
          "(−7, 3)",
          "(3, 3)",
          "(5, 3)"
        ],
        answer: 2,
        why: "7 is 2 to the right of x = 5, so the image is 2 to the left, at x = 3."
      },
      {
        q: "What is the order of rotational symmetry of a square?",
        options: [
          "2",
          "1",
          "8",
          "4"
        ],
        answer: 3,
        why: "A square looks the same 4 times in a full turn."
      }
    ],
    written: {
      prompt: "Triangle A has vertices (1, 1), (3, 1) and (1, 4). (a) Give the vertices of the image after a reflection in the y-axis. (b) Give the vertices after a translation of 2 right and 5 down. (c) Give the vertices after a rotation of 90° clockwise about the origin. (d) Explain why all three images are congruent to triangle A.",
      outline: "(a) (−1, 1), (−3, 1), (−1, 4) (2). (b) (3, −4), (5, −4), (3, −1) (2). (c) (1, −1), (1, −3), (4, −1) (2; 1 if two correct). (d) These transformations do not change lengths or angles, only position/orientation, so the images are the same size and shape (1)."
    },
    cards: [
      [
        "Reflect (x, y) in the y-axis.",
        "(−x, y)."
      ],
      [
        "Three things to describe a rotation?",
        "Centre, angle, direction."
      ],
      [
        "What describes a translation?",
        "A column vector."
      ],
      [
        "Rotate (x, y) 90° clockwise about the origin.",
        "(y, −x)."
      ],
      [
        "Reflect (x, y) in y = x.",
        "(y, x)."
      ],
      [
        "Is x = 4 vertical or horizontal?",
        "Vertical."
      ],
      [
        "Rotate (x, y) 90° anticlockwise about O.",
        "(−y, x)."
      ],
      [
        "What two things describe a reflection?",
        "The word reflection and the equation of the mirror line."
      ]
    ],
    practice: [
      {
        prompt: "The point A is (3, −2). Write down its image after: (a) a reflection in the x-axis; (b) a reflection in the y-axis; (c) a translation 4 left and 5 up.",
        outline: "(a) (3, 2) (1). (b) (−3, −2) (1). (c) (−1, 3) (1). Total 3."
      },
      {
        prompt: "Triangle T has vertices (2, 1), (4, 1) and (4, 2). (a) Reflect T in the line y = 3 and give the image vertices. (b) Rotate T through 180° about the origin and give the image vertices. (c) Triangle U has vertices (−1, 2), (−1, 4) and (−2, 4). Describe fully the single transformation that maps T onto U. (d) Explain why a translation never changes the orientation of a shape.",
        outline: "(a) (2, 5), (4, 5), (4, 4) (2). (b) (−2, −1), (−4, −1), (−4, −2) (2). (c) Rotation (1), 90° anticlockwise (1), about the origin (1); check: (x, y) → (−y, x) maps (2, 1) to (−1, 2). (d) Every point moves the same distance in the same direction, so the shape slides without turning or flipping (1). Total 8."
      }
    ]
  },
  {
    id: "circles-g8",
    grade: 8,
    title: "Circumference and area of circles",
    summary: "The parts of a circle, and how to calculate its circumference and area, including semicircles and reverse problems.",
    sections: [
      {
        title: "Parts of a circle and circumference",
        body: "**Parts of a circle:**\n\n- **centre**: the middle point\n- **radius (r)**: centre to edge\n- **diameter (d)**: right across through the centre; **d = 2r**\n- **circumference (C)**: the distance all the way round\n- **chord**: a straight line joining two points on the circle\n- **arc**: part of the circumference; **sector**: a 'pizza slice'\n- **tangent**: a line that touches the circle at one point\n\nFor every circle, circumference ÷ diameter is the same number, **π (pi) ≈ 3.142**. We often use **3.14** or **22/7**.\n\n**C = πd = 2πr**\n\n- d = 10 cm: C = 3.14 × 10 = **31.4 cm**\n- r = 7 cm: C = 2 × 22/7 × 7 = **44 cm**\n\n**Reverse:** a circle has C = 62.8 cm, so d = 62.8 ÷ 3.14 = **20 cm**.\n\n**Wheels:** each turn moves the wheel forward by one circumference. A wheel of diameter 70 cm has C = 22/7 × 70 = 220 cm. To travel 2.2 km = 220 000 cm it turns 220 000 ÷ 220 = **1 000 times**."
      },
      {
        title: "Area of a circle",
        body: "**A = πr²** (square the **radius** first, then multiply by π)\n\n- r = 7 cm: A = 22/7 × 49 = **154 cm²**\n- r = 10 cm: A = 3.14 × 100 = **314 cm²**\n- d = 8 cm, so r = 4 cm: A = 3.14 × 16 = **50.24 cm²**\n\n**Common mistake:** using the diameter instead of the radius. Always halve the diameter first.\n\n**Semicircles:**\n\n- area = half of πr²\n- perimeter = half the circumference **+ the diameter** (the straight edge)\n\nA semicircle with diameter 14 cm: curved part = ½ × 22/7 × 14 = 22 cm; perimeter = 22 + 14 = **36 cm**; area = ½ × 22/7 × 49 = **77 cm²**.\n\nCircumference is a length (cm, m); area is in **square units** (cm², m²)."
      },
      {
        title: "Working backwards, answers in terms of π, and compound shapes",
        body: "**Working backwards**\n\n- From the **circumference** to the diameter: d = C ÷ π. If C = 88 cm and π = 22/7, d = 88 × 7 ÷ 22 = **28 cm**, so r = 14 cm.\n- From the **area** to the radius: r² = A ÷ π, then take the square root. If A = 154 cm² and π = 22/7, r² = 154 × 7 ÷ 22 = 49, so **r = 7 cm**.\n\n**Answers in terms of π**\n\nSometimes a question says \"leave your answer in terms of π\". Then do not multiply by 3.14; keep π as a letter.\n\n- Circumference of a circle of radius 6 cm = 2 × π × 6 = **12π cm**\n- Area of the same circle = π × 6² = **36π cm²**\n\nThis is exact, and it avoids rounding errors.\n\n**Which value of π?**\n\n- Use **22/7** when the radius or diameter is a multiple of 7 (7, 14, 21, 35 ...).\n- Use **3.14** when the question says so, or the numbers are decimals or multiples of 10.\n- With a calculator, use the **π key** and round at the end (usually to 3 significant figures or 1 decimal place).\n\n**Compound shapes**\n\nSplit the shape into parts you know: rectangles, triangles, semicircles and quarter circles.\n\n- A **quarter circle** has area ¼πr². Its perimeter is ¼ × 2πr + r + r.\n- A **ring** (annulus) has area = area of the big circle − area of the small circle.\n\n**Units:** lengths (circumference, perimeter) are in cm or m; areas are in cm² or m²."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Circumference of a circle with radius 21 cm (π = 22/7)**\n\n- C = 2πr = 2 × 22/7 × 21\n- 21 ÷ 7 = 3, so C = 2 × 22 × 3 = **132 cm**\n\n**Example 2: A circular path**\n\nA round pond of radius 7 m in a park is surrounded by a path. The outer edge of the path is a circle of radius 10 m. Find the area of the path (π = 3.14).\n\n- Big circle: 3.14 × 10² = 314 m²\n- Pond: 3.14 × 7² = 3.14 × 49 = 153.86 m²\n- Path = 314 − 153.86 = **160.14 m²**\n\n**Example 3: A rectangle with a semicircle on the end**\n\nA window is a rectangle 10 cm by 6 cm with a semicircle on one 6 cm side (π = 3.14).\n\n- Area: rectangle 10 × 6 = 60 cm²; semicircle ½ × 3.14 × 3² = 14.13 cm²; total **74.13 cm²**\n- Perimeter: three straight sides 10 + 6 + 10 = 26 cm; curved edge ½ × 3.14 × 6 = 9.42 cm; total **35.42 cm** (the side under the semicircle is not on the outside)\n\n**Example 4: How many turns?**\n\nA bicycle wheel has diameter 70 cm. How many complete turns does it make in 220 m? (π = 22/7)\n\n- One turn = circumference = 22/7 × 70 = 220 cm = 2.2 m\n- 220 ÷ 2.2 = **100 turns**"
      },
      {
        title: "Common mistakes",
        body: "- **Using the diameter in the area formula.** A = πr²; halve the diameter first.\n- **Squaring after multiplying by π.** In πr², only r is squared: π × 5² = 3.14 × 25, not (3.14 × 5)².\n- **Mixing up formulas.** Circumference πd or 2πr (a length); area πr² (an area, in square units).\n- **Forgetting the straight edge** of a semicircle when finding its perimeter.\n- **Wrong units.** Area answers need square units (cm², m²).\n- **Rounding too early.** Keep full values (or π) until the last step."
      }
    ],
    facts: [
      {
        name: "Circumference",
        note: "C = πd = 2πr."
      },
      {
        name: "Area",
        note: "A = πr²; use the radius, not the diameter."
      },
      {
        name: "Pi",
        note: "π ≈ 3.142; use 3.14 or 22/7 as the question says."
      },
      {
        name: "Semicircle perimeter",
        note: "Half the circumference plus the diameter."
      },
      {
        name: "Radius from area",
        note: "r = √(A ÷ π)."
      },
      {
        name: "Ring (annulus)",
        note: "Area = πR² − πr² (big circle minus small circle)."
      },
      {
        name: "In terms of π",
        note: "Keep π as a letter: radius 6 gives C = 12π and A = 36π."
      }
    ],
    quiz: [
      {
        q: "Find the circumference of a circle with diameter 20 cm (π = 3.14).",
        options: [
          "31.4 cm",
          "125.6 cm",
          "62.8 cm",
          "314 cm"
        ],
        answer: 2,
        why: "C = πd = 3.14 × 20 = 62.8 cm."
      },
      {
        q: "Find the area of a circle with radius 14 cm (π = 22/7).",
        options: [
          "616 cm²",
          "88 cm²",
          "44 cm²",
          "154 cm²"
        ],
        answer: 0,
        why: "22/7 × 14² = 22/7 × 196 = 616 cm²."
      },
      {
        q: "A circle has circumference 31.4 cm. What is its diameter (π = 3.14)?",
        options: [
          "5 cm",
          "15.7 cm",
          "100 cm",
          "10 cm"
        ],
        answer: 3,
        why: "d = 31.4 ÷ 3.14 = 10 cm."
      },
      {
        q: "Find the area of a semicircle of radius 10 cm (π = 3.14).",
        options: [
          "314 cm²",
          "157 cm²",
          "31.4 cm²",
          "78.5 cm²"
        ],
        answer: 1,
        why: "Half of 3.14 × 100 = 157 cm²."
      },
      {
        q: "Find the circumference of a circle with radius 7 cm (π = 22/7).",
        options: [
          "44 cm",
          "22 cm",
          "154 cm",
          "88 cm"
        ],
        answer: 0,
        why: "2 × 22/7 × 7 = 44 cm."
      },
      {
        q: "A circle has area 154 cm². What is its radius (π = 22/7)?",
        options: [
          "14 cm",
          "7 cm",
          "49 cm",
          "3.5 cm"
        ],
        answer: 1,
        why: "r² = 154 × 7 ÷ 22 = 49, so r = 7 cm."
      },
      {
        q: "Find the area of a circle with diameter 10 cm (π = 3.14).",
        options: [
          "314 cm²",
          "31.4 cm²",
          "78.5 cm²",
          "15.7 cm²"
        ],
        answer: 2,
        why: "r = 5, so 3.14 × 25 = 78.5 cm²."
      },
      {
        q: "Find the perimeter of a semicircle with radius 7 cm (π = 22/7).",
        options: [
          "22 cm",
          "29 cm",
          "44 cm",
          "36 cm"
        ],
        answer: 3,
        why: "Curved part 22 cm plus the diameter 14 cm = 36 cm."
      },
      {
        q: "What is the area of a circle of radius 4 cm, in terms of π?",
        options: [
          "16π cm²",
          "8π cm²",
          "4π cm²",
          "64π cm²"
        ],
        answer: 0,
        why: "π × 4² = 16π."
      },
      {
        q: "A wheel of circumference 2 m turns 150 times. How far does it travel?",
        options: [
          "150 m",
          "300 m",
          "75 m",
          "600 m"
        ],
        answer: 1,
        why: "Each turn moves it one circumference: 150 × 2 = 300 m."
      }
    ],
    written: {
      prompt: "Zoé's family has a circular garden pond with radius 3.5 m. Use π = 22/7. (a) Find the circumference of the pond. (b) Find the area of the pond's surface. (c) Fencing costs Rs 150 per metre. How much does it cost to fence round the pond? (d) A cover for the pond costs Rs 40 per m². How much is the cover?",
      outline: "(a) C = 2 × 22/7 × 3.5 = 22 m (2). (b) A = 22/7 × 3.5² = 22/7 × 12.25 = 38.5 m² (2). (c) 22 × 150 = Rs 3 300 (1). (d) 38.5 × 40 = Rs 1 540 (1). Units correct throughout (1)."
    },
    cards: [
      [
        "Circumference formulas?",
        "C = πd or C = 2πr."
      ],
      [
        "Area of a circle?",
        "A = πr²."
      ],
      [
        "Diameter and radius link?",
        "d = 2r."
      ],
      [
        "What is a chord?",
        "A straight line joining two points on a circle."
      ],
      [
        "Radius from circumference?",
        "r = C ÷ (2π)."
      ],
      [
        "When is π = 22/7 handy?",
        "When the radius or diameter is a multiple of 7."
      ],
      [
        "Area of a ring?",
        "Big circle area − small circle area."
      ],
      [
        "Circumference of radius 5, in terms of π?",
        "10π."
      ]
    ],
    practice: [
      {
        prompt: "A circle has radius 5 cm. Use π = 3.14. (a) Find its circumference. (b) Find its area. (c) Write the area in terms of π.",
        outline: "(a) 2 × 3.14 × 5 = 31.4 cm (1). (b) 3.14 × 25 = 78.5 cm² (1). (c) 25π cm² (1). Total 3."
      },
      {
        prompt: "Use π = 22/7. (a) A circular flower bed has radius 4.2 m and a path 0.7 m wide all round it. Find the area of the path. (b) A wheel of radius 35 cm rolls 1.1 km. How many complete turns does it make? (c) A circle has area 616 cm². Find its circumference.",
        outline: "(a) Outer radius 4.9 m (1); 22/7 × (4.9² − 4.2²) = 22/7 × (24.01 − 17.64) = 22/7 × 6.37 = 20.02 m² (3). (b) C = 2 × 22/7 × 35 = 220 cm (1); 1.1 km = 110 000 cm; 110 000 ÷ 220 = 500 turns (2). (c) r² = 616 × 7 ÷ 22 = 196, r = 14 cm (2); C = 2 × 22/7 × 14 = 88 cm (1). Total 10."
      }
    ]
  },
  {
    id: "volume-g8",
    grade: 8,
    title: "Volume and surface area of prisms and cylinders",
    summary: "Finding the volume and surface area of cuboids, triangular prisms and cylinders, and converting between cm³, litres and m³.",
    sections: [
      {
        title: "Volume of prisms and cylinders",
        body: "A **prism** has the same **cross-section** all the way along its length.\n\n**Volume of a prism = area of cross-section × length**\n\n- **Cuboid:** V = l × w × h. A box 5 cm × 4 cm × 3 cm: V = **60 cm³**.\n- **Triangular prism:** a triangle with base 6 cm and height 4 cm has area ½ × 6 × 4 = 12 cm². If the prism is 10 cm long, V = 12 × 10 = **120 cm³**.\n- **Cylinder:** the cross-section is a circle, so **V = πr²h**. With r = 7 cm and h = 10 cm (π = 22/7): V = 22/7 × 49 × 10 = **1 540 cm³**.\n\n**Units of capacity:**\n\n- 1 cm³ = 1 mL\n- 1 000 cm³ = **1 litre**\n- 1 m³ = **1 000 litres**\n\nSo the cylinder above holds 1 540 cm³ = **1.54 litres**.\n\n**Water tanks** on Mauritian roofs are often cylinders. A tank with radius 0.7 m and height 2 m holds 22/7 × 0.49 × 2 = **3.08 m³** = **3 080 litres**."
      },
      {
        title: "Surface area",
        body: "**Surface area** is the total area of all the faces: how much card or paint you need. It is in **square units**.\n\n**Cuboid:** six rectangles in three matching pairs.\n\nSA = 2(lw + lh + wh). For 5 × 4 × 3: 2(20 + 15 + 12) = 2 × 47 = **94 cm²**.\n\n**Triangular prism:** two triangles + three rectangles. Draw the **net** to make sure you include every face.\n\n**Cylinder:** two circles plus the curved surface. Unrolled, the curved surface is a **rectangle** whose length is the circumference 2πr and whose width is the height h.\n\n**SA = 2πr² + 2πrh**\n\nWith r = 7 cm and h = 10 cm (π = 22/7):\n\n- two circles: 2 × 22/7 × 49 = 308 cm²\n- curved surface: 2 × 22/7 × 7 × 10 = 440 cm²\n- total = **748 cm²**\n\nAn **open** tin or tank has only **one** circle."
      },
      {
        title: "Units, capacity and working backwards",
        body: "**Converting units of volume**\n\nBecause volume has three dimensions, the conversion factor is cubed:\n\n| | |\n|---|---|\n| 1 cm³ | = 1 000 mm³ (10 × 10 × 10) |\n| 1 m³ | = 1 000 000 cm³ (100 × 100 × 100) |\n| 1 litre | = 1 000 cm³ |\n| 1 ml | = 1 cm³ |\n| 1 m³ | = 1 000 litres |\n\nSo a tank of 2.4 m³ holds 2.4 × 1 000 = **2 400 litres**. Always change all lengths into the **same unit** before you multiply.\n\n**Working backwards**\n\nIf you know the volume, divide to find a missing length.\n\n- Cuboid: height = volume ÷ (length × width). A box of volume 360 cm³ with base 8 cm × 5 cm has height 360 ÷ 40 = **9 cm**.\n- Prism: length = volume ÷ cross-section area.\n- Cylinder: height = volume ÷ (πr²). A tin of 3 080 cm³ and radius 7 cm has base area 22/7 × 49 = 154 cm², so height = 3 080 ÷ 154 = **20 cm**.\n\n**Surface area of a prism**\n\nAdd the areas of all the faces: **2 × cross-section + perimeter of the cross-section × length**.\n\n**Total surface area of a closed cylinder** = two circles + curved surface = **2πr² + 2πrh**. If the cylinder is open at the top (like a glass), there is only **one** circle.\n\nA **net** (the flat shape that folds into the solid) helps you see every face so none is missed."
      },
      {
        title: "Worked examples",
        body: "**Example 1: A triangular prism**\n\nThe cross-section is a right-angled triangle with sides 6 cm, 8 cm and 10 cm (the right angle between 6 and 8). The prism is 15 cm long.\n\n- Cross-section area = ½ × 6 × 8 = 24 cm²\n- Volume = 24 × 15 = **360 cm³**\n- Surface area = 2 × 24 + (6 + 8 + 10) × 15 = 48 + 360 = **408 cm²**\n\n**Example 2: A cylinder (π = 22/7)**\n\nRadius 14 cm, height 20 cm.\n\n- Base area = 22/7 × 14² = 616 cm²\n- Volume = 616 × 20 = **12 320 cm³ = 12.32 litres**\n- Curved surface = 2 × 22/7 × 14 × 20 = 1 760 cm²\n- Total surface (closed) = 2 × 616 + 1 760 = **2 992 cm²**\n\n**Example 3: Finding a missing length**\n\nA triangular prism has volume 600 cm³ and length 20 cm. The triangle has base 6 cm. Find its height.\n\n- Cross-section area = 600 ÷ 20 = 30 cm²\n- ½ × 6 × h = 30, so 3h = 30 and **h = 10 cm**\n\n**Example 4: Capacity of a tank**\n\nA cuboid tank is 2 m long, 1.5 m wide and 0.8 m deep.\n\n- Volume = 2 × 1.5 × 0.8 = 2.4 m³\n- Capacity = 2.4 × 1 000 = **2 400 litres**"
      },
      {
        title: "Common mistakes",
        body: "- **Using the slanted side as the height** of a triangle. The height must be at right angles to the base.\n- **Mixing units.** Change 1.5 m and 40 cm into the same unit before multiplying.\n- **Wrong conversion.** 1 m³ is 1 000 000 cm³, not 100 cm³; 1 litre is 1 000 cm³.\n- **Using the diameter in πr².** Halve it first.\n- **Missing faces** in a surface area. List the faces (or sketch the net) and tick them off; a closed cylinder has two circles.\n- **Square units for volume.** Volume is in **cubic** units (cm³, m³); surface area is in **square** units."
      }
    ],
    facts: [
      {
        name: "Volume of a prism",
        note: "Area of cross-section × length."
      },
      {
        name: "Cylinder",
        note: "Volume = πr²h; surface area = 2πr² + 2πrh (curved surface 2πrh)."
      },
      {
        name: "Capacity",
        note: "1 cm³ = 1 mL; 1 000 cm³ = 1 litre; 1 m³ = 1 000 litres."
      },
      {
        name: "Surface area of a cuboid",
        note: "2(lw + lh + wh)."
      },
      {
        name: "Volume conversions",
        note: "1 m³ = 1 000 000 cm³ = 1 000 litres; 1 litre = 1 000 cm³; 1 ml = 1 cm³."
      },
      {
        name: "Surface area of a closed cylinder",
        note: "2πr² + 2πrh."
      },
      {
        name: "Surface area of a prism",
        note: "2 × cross-section area + perimeter of cross-section × length."
      }
    ],
    quiz: [
      {
        q: "Find the volume of a cuboid 8 cm by 5 cm by 2 cm.",
        options: [
          "15 cm³",
          "80 cm³",
          "40 cm³",
          "132 cm³"
        ],
        answer: 1,
        why: "8 × 5 × 2 = 80 cm³."
      },
      {
        q: "Find the volume of a cylinder with radius 10 cm and height 5 cm (π = 3.14).",
        options: [
          "157 cm³",
          "314 cm³",
          "1 570 cm³",
          "3 140 cm³"
        ],
        answer: 2,
        why: "3.14 × 100 × 5 = 1 570 cm³."
      },
      {
        q: "A triangular prism has a triangle of base 8 cm and height 5 cm, and length 12 cm. Its volume is…",
        options: [
          "480 cm³",
          "120 cm³",
          "25 cm³",
          "240 cm³"
        ],
        answer: 3,
        why: "Triangle area = ½ × 8 × 5 = 20 cm²; 20 × 12 = 240 cm³."
      },
      {
        q: "How many cm³ are in 2.5 litres?",
        options: [
          "2 500 cm³",
          "250 cm³",
          "25 cm³",
          "25 000 cm³"
        ],
        answer: 0,
        why: "1 litre = 1 000 cm³, so 2.5 × 1 000 = 2 500 cm³."
      },
      {
        q: "A prism has cross-section area 24 cm² and length 10 cm. What is its volume?",
        options: [
          "34 cm³",
          "2 400 cm³",
          "240 cm³",
          "120 cm³"
        ],
        answer: 2,
        why: "Volume = cross-section × length = 24 × 10."
      },
      {
        q: "A cuboid has volume 360 cm³ and a base 8 cm by 5 cm. What is its height?",
        options: [
          "7 cm",
          "12 cm",
          "45 cm",
          "9 cm"
        ],
        answer: 3,
        why: "360 ÷ (8 × 5) = 360 ÷ 40 = 9 cm."
      },
      {
        q: "What is the total surface area of a cube with edges 4 cm?",
        options: [
          "96 cm²",
          "64 cm²",
          "16 cm²",
          "48 cm²"
        ],
        answer: 0,
        why: "6 faces × 16 cm² = 96 cm²."
      },
      {
        q: "How many cm³ are in 1 m³?",
        options: [
          "1 000",
          "1 000 000",
          "100",
          "10 000"
        ],
        answer: 1,
        why: "100 × 100 × 100 = 1 000 000."
      },
      {
        q: "Find the volume of a cylinder with radius 7 cm and height 10 cm (π = 22/7).",
        options: [
          "440 cm³",
          "220 cm³",
          "1 540 cm³",
          "15 400 cm³"
        ],
        answer: 2,
        why: "22/7 × 49 × 10 = 154 × 10 = 1 540 cm³."
      },
      {
        q: "Find the curved surface area of a cylinder with radius 7 cm and height 10 cm (π = 22/7).",
        options: [
          "1 540 cm²",
          "220 cm²",
          "748 cm²",
          "440 cm²"
        ],
        answer: 3,
        why: "2πrh = 2 × 22/7 × 7 × 10 = 440 cm²."
      }
    ],
    written: {
      prompt: "Jean's family has a cylindrical water tank with radius 0.7 m and height 1.5 m. Use π = 22/7. (a) Find the volume of the tank in m³. (b) How many litres does it hold when full? (c) The family uses 330 litres a day. How many days will a full tank last? (d) The curved side of the tank is to be painted. Find its area.",
      outline: "(a) V = 22/7 × 0.7² × 1.5 = 22/7 × 0.49 × 1.5 = 2.31 m³ (2). (b) 2.31 × 1 000 = 2 310 litres (1). (c) 2 310 ÷ 330 = 7 days (1). (d) Curved area = 2 × 22/7 × 0.7 × 1.5 = 6.6 m² (2). Units shown (1)."
    },
    cards: [
      [
        "Volume of a cylinder?",
        "πr²h."
      ],
      [
        "Curved surface area of a cylinder?",
        "2πrh."
      ],
      [
        "How many litres in 1 m³?",
        "1 000 litres."
      ],
      [
        "Volume of any prism?",
        "Cross-section area × length."
      ],
      [
        "1 m³ = how many cm³?",
        "1 000 000."
      ],
      [
        "Height of a cuboid from its volume?",
        "Volume ÷ (length × width)."
      ],
      [
        "Total surface area of a closed cylinder?",
        "2πr² + 2πrh."
      ],
      [
        "Units of volume?",
        "Cubic units: cm³, m³."
      ]
    ],
    practice: [
      {
        prompt: "A cuboid box measures 10 cm by 6 cm by 4 cm. (a) Find its volume. (b) Find its total surface area. (c) How many litres does it hold?",
        outline: "(a) 240 cm³ (1). (b) 2(60 + 40 + 24) = 248 cm² (2). (c) 240 ÷ 1 000 = 0.24 litres (1). Total 4."
      },
      {
        prompt: "Use π = 22/7. (a) A cylindrical glass has radius 3.5 cm and height 12 cm. Find its volume. (b) A jug holds 2.31 litres of fresh lime juice. How many full glasses can be poured from it? (c) Find the total surface area of a closed cylindrical tin with the same size as the glass. (d) A triangular prism has volume 600 cm³ and length 20 cm, and its triangle has base 6 cm. Find the height of the triangle.",
        outline: "(a) 22/7 × 3.5² × 12 = 38.5 × 12 = 462 cm³ (2). (b) 2 310 ÷ 462 = 5 glasses (2). (c) 2 × 38.5 + 2 × 22/7 × 3.5 × 12 = 77 + 264 = 341 cm² (3). (d) Area 600 ÷ 20 = 30 cm²; ½ × 6 × h = 30, h = 10 cm (2). Total 9."
      }
    ]
  },
  {
    id: "probability-g8",
    grade: 8,
    title: "Simple probability",
    summary: "Measuring chance on a scale from 0 to 1, calculating probabilities of equally likely outcomes, and using expected and relative frequency.",
    sections: [
      {
        title: "The probability scale and calculating probability",
        body: "**Probability** measures how likely something is, from **0** (impossible) to **1** (certain).\n\n| 0 | | 0.5 | | 1 |\n|---|---|---|---|---|\n| impossible | unlikely | even chance | likely | certain |\n\nWrite probabilities as **fractions, decimals or percentages**, never as \"1 in 4\" or \"1 : 4\".\n\nWhen all outcomes are **equally likely**:\n\n**P(event) = number of favourable outcomes ÷ total number of outcomes**\n\n**A fair dice:** P(6) = 1/6; P(even) = 3/6 = **1/2**; P(more than 4) = 2/6 = **1/3**.\n\n**A bag** has 5 red, 3 blue and 2 green counters (10 in total). P(blue) = **3/10**.\n\n**Events not happening:** P(not A) = **1 − P(A)**. P(not green) = 1 − 2/10 = 8/10 = **4/5**. If the chance of rain in Curepipe tomorrow is 0.35, the chance of no rain is **0.65**."
      },
      {
        title: "Sample spaces and frequency",
        body: "A **sample space** lists all possible outcomes.\n\n**Two coins:** HH, HT, TH, TT. P(two heads) = **1/4**; P(one head and one tail) = 2/4 = **1/2**.\n\n**Two dice:** a 6 × 6 grid gives 36 outcomes. Six of them total 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1), so P(total of 7) = 6/36 = **1/6**.\n\n**Expected frequency** = probability × number of trials. Roll a dice 120 times: expect about 1/6 × 120 = **20** sixes.\n\n**Relative frequency** (experimental probability) = number of times it happened ÷ number of trials. Mila drops a drawing pin 50 times and it lands point-up 30 times: relative frequency = 30/50 = **0.6**.\n\nResults vary by chance. The **more trials** you do, the closer the relative frequency usually gets to the true probability. If results stay far from what you expect after many trials, the dice or spinner may be **biased**."
      },
      {
        title: "Mutually exclusive events and sample space diagrams",
        body: "**All the probabilities add up to 1**\n\nIf the only possible results are red, blue and green, then P(red) + P(blue) + P(green) = 1. So if P(red) = 0.3 and P(blue) = 0.45, then P(green) = 1 − 0.75 = **0.25**.\n\n**Mutually exclusive events** cannot happen at the same time (a dice cannot show 2 and 5 at once). For mutually exclusive events:\n\n**P(A or B) = P(A) + P(B)**\n\nP(rolling a 2 or a 5) = 1/6 + 1/6 = **2/6 = 1/3**.\n\n**Sample space diagrams** list every outcome of two events. For two dice, a 6 × 6 grid of totals gives **36** equally likely outcomes:\n\n| + | 1 | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|---|\n| **1** | 2 | 3 | 4 | 5 | 6 | 7 |\n| **2** | 3 | 4 | 5 | 6 | 7 | 8 |\n| **3** | 4 | 5 | 6 | 7 | 8 | 9 |\n| **4** | 5 | 6 | 7 | 8 | 9 | 10 |\n| **5** | 6 | 7 | 8 | 9 | 10 | 11 |\n| **6** | 7 | 8 | 9 | 10 | 11 | 12 |\n\nA total of 7 appears 6 times, so P(7) = 6/36 = **1/6**. It is the most likely total.\n\n**Fair or biased?** A fair dice should give each number about 1/6 of the time **over many throws**. If one number comes up far more often in a large experiment, the dice may be **biased**. Small experiments can vary a lot by chance, so the more trials, the more reliable the estimate."
      },
      {
        title: "Worked examples",
        body: "**Example 1: A bag of beads**\n\nA bag has 3 red, 5 green and 2 white beads. One is picked at random.\n\n- Total = 10 beads\n- P(green) = 5/10 = **1/2**\n- P(red or white) = 3/10 + 2/10 = **1/2**\n- P(black) = 0/10 = **0** (impossible)\n\n**Example 2: Two dice**\n\nUsing the table above, find P(total of 8) and P(a double).\n\n- Totals of 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2), which is 5 outcomes. P(8) = **5/36**\n- Doubles: (1, 1) to (6, 6), which is 6 outcomes. P(double) = 6/36 = **1/6**\n\n**Example 3: A probability table**\n\n| Colour | Red | Blue | Green | Yellow |\n|---|---|---|---|---|\n| Probability | 0.2 | 0.35 | x | 0.15 |\n\n- x = 1 − (0.2 + 0.35 + 0.15) = 1 − 0.7 = **0.3**\n- P(red or green) = 0.2 + 0.3 = **0.5**\n- In 200 spins, expected greens = 0.3 × 200 = **60**\n\n**Example 4: Relative frequency**\n\nA drawing pin is dropped 50 times and lands point-up 37 times.\n\n- Relative frequency = 37/50 = **0.74**\n- Estimate for 400 drops: 0.74 × 400 = **296** times point-up"
      },
      {
        title: "Common mistakes",
        body: "- **Probabilities bigger than 1 or negative.** Every probability is between 0 and 1; check your answer.\n- **Forgetting the total.** Probability = number of favourable outcomes ÷ **total** number of outcomes.\n- **Treating outcomes as equally likely when they are not.** A spinner with a large red part is not 50–50 red.\n- **Listing outcomes incompletely.** For two coins, HT and TH are **different** outcomes, so there are 4, not 3.\n- **Adding events that can happen together.** P(A or B) = P(A) + P(B) only when A and B are mutually exclusive.\n- **Expecting an experiment to match exactly.** Expected frequency is an average; real results vary."
      }
    ],
    facts: [
      {
        name: "Probability scale",
        note: "From 0 (impossible) to 1 (certain), written as a fraction, decimal or percentage."
      },
      {
        name: "Equally likely outcomes",
        note: "P(event) = favourable outcomes ÷ total outcomes."
      },
      {
        name: "Complement",
        note: "P(not A) = 1 − P(A)."
      },
      {
        name: "Expected frequency",
        note: "Probability × number of trials."
      },
      {
        name: "Relative frequency",
        note: "Times the event happened ÷ number of trials; closer to the true probability with more trials."
      },
      {
        name: "Sum of probabilities",
        note: "The probabilities of all possible outcomes add up to 1."
      },
      {
        name: "Mutually exclusive",
        note: "Events that cannot happen together: P(A or B) = P(A) + P(B)."
      },
      {
        name: "Two dice",
        note: "36 equally likely outcomes; 7 is the most likely total, with probability 1/6."
      }
    ],
    quiz: [
      {
        q: "A fair dice is rolled. What is P(a prime number)?",
        options: [
          "1/3",
          "2/3",
          "1/6",
          "1/2"
        ],
        answer: 3,
        why: "The primes are 2, 3 and 5: 3 out of 6 = 1/2."
      },
      {
        q: "The probability of rain tomorrow is 0.35. What is the probability of no rain?",
        options: [
          "0.65",
          "0.35",
          "0.75",
          "1.35"
        ],
        answer: 0,
        why: "1 − 0.35 = 0.65."
      },
      {
        q: "A spinner lands on red with probability 0.2. In 50 spins, how many reds would you expect?",
        options: [
          "20",
          "5",
          "10",
          "25"
        ],
        answer: 2,
        why: "0.2 × 50 = 10."
      },
      {
        q: "Two fair coins are tossed. What is P(one head and one tail)?",
        options: [
          "1/4",
          "1/2",
          "3/4",
          "1/3"
        ],
        answer: 1,
        why: "HT and TH are 2 of the 4 equally likely outcomes: 2/4 = 1/2."
      },
      {
        q: "A spinner can land on red (0.3), blue (0.45) or green. What is P(green)?",
        options: [
          "0.25",
          "0.75",
          "0.15",
          "0.3"
        ],
        answer: 0,
        why: "1 − 0.3 − 0.45 = 0.25."
      },
      {
        q: "Two fair dice are rolled. What is P(total of 7)?",
        options: [
          "7/36",
          "1/6",
          "1/12",
          "1/7"
        ],
        answer: 1,
        why: "There are 6 ways to make 7 out of 36 outcomes."
      },
      {
        q: "A letter is chosen at random from the word MAURITIUS. What is P(U)?",
        options: [
          "1/9",
          "2/8",
          "2/9",
          "1/3"
        ],
        answer: 2,
        why: "There are 9 letters and 2 of them are U."
      },
      {
        q: "A card is picked from cards numbered 1 to 20. What is P(a multiple of 4)?",
        options: [
          "1/5",
          "4/20",
          "1/20",
          "1/4"
        ],
        answer: 3,
        why: "4, 8, 12, 16 and 20 make 5 out of 20 = 1/4."
      },
      {
        q: "What does 'mutually exclusive' mean?",
        options: [
          "The events cannot happen at the same time",
          "The events are equally likely",
          "The events always happen together",
          "The events have probability 0"
        ],
        answer: 0,
        why: "Mutually exclusive events cannot both happen on the same trial."
      },
      {
        q: "A coin is tossed 200 times and lands heads 90 times. What is the relative frequency of heads?",
        options: [
          "0.5",
          "0.45",
          "0.9",
          "0.55"
        ],
        answer: 1,
        why: "90 ÷ 200 = 0.45."
      }
    ],
    written: {
      prompt: "A bag contains 4 red, 6 blue and 10 yellow sweets. One sweet is taken at random. (a) Find P(blue). (b) Find P(not yellow). (c) A sweet is taken and replaced 60 times. How many times would you expect a red sweet? (d) Leena does this and gets red 18 times. Work out the relative frequency and explain why it differs from your answer to (c).",
      outline: "(a) 6/20 = 3/10 (1). (b) 10/20 = 1/2, or 1 − 10/20 (1). (c) P(red) = 4/20 = 1/5 (1); 1/5 × 60 = 12 (1). (d) 18/60 = 0.3 (1); results vary by chance; with more trials the relative frequency should get closer to 0.2 (1); a big difference after many trials could suggest the selection is not random (1)."
    },
    cards: [
      [
        "P(not A) = ?",
        "1 − P(A)."
      ],
      [
        "Expected frequency formula?",
        "Probability × number of trials."
      ],
      [
        "Probability of a certain event?",
        "1."
      ],
      [
        "How many outcomes for two dice?",
        "36."
      ],
      [
        "All probabilities of the outcomes add to…",
        "1."
      ],
      [
        "P(A or B) for mutually exclusive events?",
        "P(A) + P(B)."
      ],
      [
        "Most likely total with two dice?",
        "7."
      ],
      [
        "When is relative frequency more reliable?",
        "When there are more trials."
      ]
    ],
    practice: [
      {
        prompt: "A fair spinner has 8 equal sections numbered 1 to 8. Find: (a) P(an even number); (b) P(a number greater than 6); (c) P(9).",
        outline: "(a) 4/8 = 1/2 (1). (b) 7 and 8: 2/8 = 1/4 (1). (c) 0, it is impossible (1). Total 3."
      },
      {
        prompt: "Spinner A is numbered 1, 2, 3 and spinner B is numbered 1, 2, 3, 4. Both are fair. The two numbers are multiplied. (a) Draw a sample space diagram showing all the products. (b) Find P(the product is even). (c) Find P(the product is greater than 6). (d) The game is played 90 times. How many even products would you expect? (e) Explain whether 'odd' and 'greater than 6' are mutually exclusive.",
        outline: "(a) Table of 12 products: 1, 2, 3, 4 / 2, 4, 6, 8 / 3, 6, 9, 12 (2). (b) Even: 2, 4, 2, 4, 6, 8, 6, 12, so 8/12 = 2/3 (2). (c) 8, 9, 12: 3/12 = 1/4 (2). (d) 2/3 × 90 = 60 (1). (e) Not mutually exclusive, because 9 is both odd and greater than 6 (2). Total 9."
      }
    ]
  },
  {
    id: "revision-g8-maths",
    grade: 8,
    title: "Year revision: mixed problems",
    summary: "A review of the Grade 8 year: number, algebra, graphs, geometry and probability, with strategies for multi-step problems.",
    sections: [
      {
        title: "Number and algebra recap",
        body: "**Indices:** add when multiplying, subtract when dividing, multiply for a power of a power; a⁰ = 1; standard form A × 10ⁿ with 1 ≤ A < 10.\n\n**Algebra:**\n\n- Expand: (x + 4)(x − 1) = x² + 3x − 4\n- Factorise: 14x − 21 = 7(2x − 3); x² + 6x + 8 = (x + 2)(x + 4)\n- Solve: 3(x − 2) = x + 8 → 3x − 6 = x + 8 → 2x = 14 → **x = 7**\n- Inequalities: like equations, but **flip** the sign when multiplying or dividing by a negative.\n\n**Graphs:** y = mx + c, gradient = change in y ÷ change in x.\n\n**Percentages:** change ÷ original × 100; multipliers (× 1.15 adds 15 % VAT); profit % uses the cost price; I = PRT ÷ 100.\n\n**Worked example:** a phone costs Rs 8 000 before VAT. With 15 % VAT: 8 000 × 1.15 = **Rs 9 200**."
      },
      {
        title: "Geometry, probability and problem-solving",
        body: "**Polygons:** interior sum (n − 2) × 180°; exterior angles sum to 360°; regular: exterior = 360 ÷ n.\n\n**Transformations:** reflection (mirror line), rotation (centre, angle, direction), translation (vector).\n\n**Circles:** C = πd, A = πr². **Prisms:** V = cross-section × length; cylinder V = πr²h.\n\n**Probability:** P = favourable ÷ total; P(not A) = 1 − P(A); expected frequency = P × trials.\n\n**Strategies for multi-step problems:**\n\n1. **Read** twice and underline what is asked.\n2. **Draw** a diagram or write down the formula.\n3. **Show every step** with units; marks are given for method.\n4. **Check**: is the answer sensible? Estimate first: a circle of radius 5 cm has area about 3 × 25 = 75 cm², so 78.5 cm² is sensible.\n5. **Round** only at the end, to the accuracy asked."
      },
      {
        title: "How to revise and how to tackle mixed problems",
        body: "**A revision plan**\n\n1. **List the topics** of the year: indices and standard form; expanding and factorising; equations; inequalities; straight-line graphs; percentages; angles in polygons; transformations; circles; volume and surface area; probability.\n2. **Rate yourself** on each: green (confident), amber (unsure), red (weak). Spend most time on amber and red.\n3. **Learn the key facts** with flashcards: formulas for circles, volume, simple interest, polygon angles and the index laws.\n4. **Practise questions**, then mark them honestly. Redo any you got wrong a few days later.\n5. **Mix the topics**, because tests do not tell you which method to use.\n\n**Reading a problem**\n\n- **Underline** the numbers and the question words (find, show, explain, give your answer in ...).\n- Ask: *which topic is this?* A price change means percentages; a straight line means y = mx + c; \"at most\" means an inequality.\n- **Estimate** before you calculate so you can spot a silly answer.\n- **Show every step.** Method marks are given even if the final answer is wrong.\n- **Check units** and **rounding** at the end, and **answer the question asked** in a sentence when it is a word problem.\n\n**Before the test**\n\nPack a pen, pencil, ruler, protractor, compasses, eraser and calculator. Read every question once before you start, and leave time to check."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (indices): Simplify (2x³)² × 3x**\n\n- (2x³)² = 4x⁶\n- 4x⁶ × 3x = **12x⁷**\n\n**Example 2 (equations): Solve (2x + 1)/3 = x − 1**\n\n- Multiply both sides by 3: 2x + 1 = 3x − 3\n- Subtract 2x: 1 = x − 3\n- **x = 4**. Check: (8 + 1)/3 = 3 and 4 − 1 = 3 ✓\n\n**Example 3 (polygons): A regular polygon has interior angles of 156°. How many sides?**\n\n- Exterior angle = 180° − 156° = 24°\n- Sides = 360 ÷ 24 = **15**\n\n**Example 4 (percentages): Simple interest**\n\nKevin invests Rs 25 000 at 4 % simple interest per year for 3 years.\n\n- I = 25 000 × 4 × 3 ÷ 100 = Rs 3 000\n- Total = **Rs 28 000**\n\n**Example 5 (probability and graphs together)**\n\nA line passes through (0, 2) and (4, 10). Gradient = 8 ÷ 4 = 2, so **y = 2x + 2**. If x is chosen at random from 1, 2, 3, 4, 5, the y-values are 4, 6, 8, 10, 12, so P(y > 7) = **3/5**."
      },
      {
        title: "Common mistakes",
        body: "- **Choosing the wrong method.** Decide the topic first, then the formula; write the formula down before using it.\n- **Not showing working.** A correct answer with no method can lose marks; a wrong answer with a good method can still earn marks.\n- **Mixing up radius and diameter,** or area and circumference.\n- **Forgetting to flip the inequality** when dividing by a negative.\n- **Dividing by the new amount** in a percentage change instead of the original.\n- **Running out of time.** Do not spend too long on one question; come back to it at the end."
      }
    ],
    facts: [
      {
        name: "Key algebra",
        note: "Expand every term; factorise by the HCF; solve by doing the same to both sides."
      },
      {
        name: "Key geometry",
        note: "(n − 2) × 180°; exterior sum 360°; C = πd; A = πr²; V = πr²h."
      },
      {
        name: "Key percentages",
        note: "Change ÷ original × 100; multipliers; I = PRT ÷ 100."
      },
      {
        name: "Key probability",
        note: "P = favourable ÷ total; P(not A) = 1 − P(A)."
      },
      {
        name: "Key circles and volume",
        note: "C = 2πr; A = πr²; cylinder volume πr²h; prism volume = cross-section × length."
      },
      {
        name: "Key transformations",
        note: "Reflection: mirror line; rotation: angle, direction, centre; translation: vector."
      }
    ],
    quiz: [
      {
        q: "Solve 3(x − 2) = x + 8.",
        options: [
          "x = 5",
          "x = 3",
          "x = 7",
          "x = 1"
        ],
        answer: 2,
        why: "3x − 6 = x + 8, so 2x = 14 and x = 7."
      },
      {
        q: "What is each exterior angle of a regular pentagon?",
        options: [
          "72°",
          "108°",
          "60°",
          "540°"
        ],
        answer: 0,
        why: "360 ÷ 5 = 72°."
      },
      {
        q: "Write 3 400 000 in standard form.",
        options: [
          "34 × 10⁵",
          "3.4 × 10⁵",
          "0.34 × 10⁷",
          "3.4 × 10⁶"
        ],
        answer: 3,
        why: "Move the point 6 places: 3.4 × 10⁶."
      },
      {
        q: "Find the area of a circle with radius 5 cm (π = 3.14).",
        options: [
          "31.4 cm²",
          "78.5 cm²",
          "15.7 cm²",
          "314 cm²"
        ],
        answer: 1,
        why: "3.14 × 25 = 78.5 cm²."
      },
      {
        q: "Factorise x² − 9x + 20.",
        options: [
          "(x + 4)(x + 5)",
          "(x − 2)(x − 10)",
          "(x − 4)(x − 5)",
          "(x − 4)(x + 5)"
        ],
        answer: 2,
        why: "−4 × −5 = 20 and −4 + −5 = −9."
      },
      {
        q: "Find the gradient of the line through (−1, 2) and (3, 14).",
        options: [
          "4",
          "12",
          "1/3",
          "3"
        ],
        answer: 3,
        why: "(14 − 2) ÷ (3 − (−1)) = 12 ÷ 4 = 3."
      },
      {
        q: "Solve 5 − 2x > 11.",
        options: [
          "x < −3",
          "x > −3",
          "x < 3",
          "x > 8"
        ],
        answer: 0,
        why: "−2x > 6; dividing by −2 flips the sign: x < −3."
      },
      {
        q: "A Rs 1 500 item is reduced by 20 %. What is the new price?",
        options: [
          "Rs 1 300",
          "Rs 1 200",
          "Rs 1 480",
          "Rs 300"
        ],
        answer: 1,
        why: "1 500 × 0.8 = 1 200."
      },
      {
        q: "Find the volume of a cylinder with radius 10 cm and height 7 cm (π = 22/7).",
        options: [
          "440 cm³",
          "1 540 cm³",
          "2 200 cm³",
          "220 cm³"
        ],
        answer: 2,
        why: "22/7 × 100 × 7 = 2 200 cm³."
      },
      {
        q: "A fair dice is rolled. What is P(not a 6)?",
        options: [
          "1/6",
          "1/5",
          "6/5",
          "5/6"
        ],
        answer: 3,
        why: "P(not 6) = 1 − 1/6 = 5/6."
      }
    ],
    written: {
      prompt: "A shop in Rose Hill sells school shirts. (a) A shirt costs Rs 800 before 15 % VAT. Find the price with VAT. (b) The shop bought each shirt for Rs 640 and sells it for Rs 800 before VAT. Find the percentage profit. (c) Jean has Rs 5 000. Write and solve an inequality to find the greatest number of shirts, at the VAT price, that he can buy. (d) The shop also sells cylindrical pencil tins of radius 3.5 cm and height 10 cm. Find the volume of a tin (π = 22/7).",
      outline: "(a) 800 × 1.15 = Rs 920 (1). (b) Profit 160 (1); 160 ÷ 640 × 100 = 25 % (1). (c) 920n ≤ 5 000 (1); n ≤ 5.43… so 5 shirts (1). (d) V = 22/7 × 3.5² × 10 = 22/7 × 12.25 × 10 = 385 cm³ (2). Clear working and units (1)."
    },
    cards: [
      [
        "Interior angle sum formula?",
        "(n − 2) × 180°."
      ],
      [
        "Multiplier to add 15 % VAT?",
        "1.15."
      ],
      [
        "Gradient of y = −3x + 2?",
        "−3."
      ],
      [
        "Why estimate first?",
        "To check the final answer is sensible."
      ],
      [
        "Volume of a cylinder?",
        "πr²h."
      ],
      [
        "Simple interest formula?",
        "I = PRT ÷ 100."
      ],
      [
        "Index law for dividing?",
        "Subtract the indices."
      ],
      [
        "Exterior angle sum of any polygon?",
        "360°."
      ]
    ],
    practice: [
      {
        prompt: "(a) Write 2.5 × 10⁻³ as an ordinary number. (b) Expand and simplify 3(x − 4) + 2x. (c) Find the area of a circle of radius 7 cm (π = 22/7).",
        outline: "(a) 0.0025 (1). (b) 3x − 12 + 2x = 5x − 12 (2). (c) 22/7 × 49 = 154 cm² (1). Total 4."
      },
      {
        prompt: "A cylindrical water tank has radius 0.5 m and height 1.4 m. Use π = 22/7. (a) Find its capacity in litres. (b) It is filled by a hose at 25 litres per minute. How long does it take to fill? (c) When full, water is used at 50 litres per minute. Write a formula for the volume V litres left after t minutes, and find when the tank is empty. (d) The family wants at least 300 litres left for the evening. Write and solve an inequality for t. (e) Explain what the gradient of the graph of V against t means.",
        outline: "(a) 22/7 × 0.25 × 1.4 = 1.1 m³ = 1 100 litres (3). (b) 1 100 ÷ 25 = 44 minutes (1). (c) V = 1 100 − 50t (1); empty when t = 22 minutes (1). (d) 1 100 − 50t ≥ 300 → 50t ≤ 800 → t ≤ 16 minutes (2). (e) The gradient −50 means the volume falls by 50 litres every minute (1). Total 9."
      }
    ]
  }
];
