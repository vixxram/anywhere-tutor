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
      ]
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
      ]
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
        body: "An **equation** says two things are equal. To solve it, find the value of the letter. Whatever you do to one side, **do the same to the other**.\n\n**Example:** 3x + 5 = 20\n- Subtract 5 from both sides: 3x = 15\n- Divide both sides by 3: **x = 5**\n- Check: 3 × 5 + 5 = 20 ✓"
      },
      {
        title: "Harder equations",
        body: "**Unknowns on both sides:** 5x − 4 = 2x + 11\n- Subtract 2x: 3x − 4 = 11\n- Add 4: 3x = 15\n- **x = 5**\n\n**With brackets:** 2(x + 3) = 18\n- Expand: 2x + 6 = 18\n- 2x = 12, **x = 6**\n\n**Word problems:** turn the words into an equation. *I think of a number, double it and add 7. The answer is 31.* 2n + 7 = 31, so 2n = 24 and **n = 12**."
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    ]
  }
];
