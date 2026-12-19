import type { HsLesson } from "../types";

// Grade 7 maths: the full year, one lesson per unit of the year plan, in order.

export const g7Maths: HsLesson[] = [
  {
    id: "integers",
    grade: 7,
    title: "Integers and the order of operations",
    summary: "Working with positive and negative whole numbers, and doing calculations in the right order.",
    sections: [
      {
        title: "Negative numbers on the number line",
        body: "**Integers** are the whole numbers and their negatives: … −3, −2, −1, 0, 1, 2, 3 …\n\nOn a number line, numbers get **bigger to the right** and **smaller to the left**, so −2 > −7 even though 7 is bigger than 2.\n\n**Adding and subtracting:**\n- Adding a positive number moves right: −4 + 6 = **2**\n- Subtracting a positive number moves left: 3 − 8 = **−5**\n- Subtracting a negative is the same as adding: 5 − (−3) = 5 + 3 = **8**\n- Adding a negative is the same as subtracting: 9 + (−4) = 9 − 4 = **5**\n\n**Real life:** temperatures, bank balances and heights below sea level. If a freezer is at −18 °C and the kitchen is at 27 °C, the difference is 27 − (−18) = **45 °C**."
      },
      {
        title: "Multiplying, dividing and BODMAS",
        body: "**Sign rules** for multiplying and dividing:\n\n| Signs | Answer | Example |\n|---|---|---|\n| same signs (+ +) or (− −) | positive | (−6) × (−4) = 24 |\n| different signs (+ −) or (− +) | negative | 20 ÷ (−5) = −4 |\n\nWith several operations, follow **BODMAS**: Brackets, Orders (powers), Division and Multiplication (left to right), Addition and Subtraction (left to right).\n\n**Worked example:** 12 − 3 × (2 − 6)\n1. Brackets: 2 − 6 = −4\n2. Multiply: 3 × (−4) = −12\n3. Subtract: 12 − (−12) = 12 + 12 = **24**\n\n**Watch out:** (−3)² = (−3) × (−3) = 9, but −3² means −(3 × 3) = −9. The brackets matter."
      }
    ],
    facts: [
      {
        name: "Integer",
        note: "A whole number that can be positive, negative or zero."
      },
      {
        name: "Subtracting a negative",
        note: "Subtracting a negative number is the same as adding: a − (−b) = a + b."
      },
      {
        name: "Sign rule",
        note: "Same signs multiply or divide to give a positive answer; different signs give a negative answer."
      },
      {
        name: "BODMAS",
        note: "Brackets, Orders, Division and Multiplication, Addition and Subtraction."
      }
    ],
    quiz: [
      {
        q: "What is −7 + 3?",
        options: [
          "−4",
          "−10",
          "4",
          "10"
        ],
        answer: 0,
        why: "Start at −7 and move 3 to the right: −4."
      },
      {
        q: "What is (−4) × (−5)?",
        options: [
          "−20",
          "20",
          "−9",
          "9"
        ],
        answer: 1,
        why: "Two negative signs multiply to give a positive: 20."
      },
      {
        q: "What is 18 − 3 × (2 − 5)?",
        options: [
          "−45",
          "9",
          "27",
          "45"
        ],
        answer: 2,
        why: "Brackets give −3; 3 × (−3) = −9; 18 − (−9) = 27."
      },
      {
        q: "The temperature rises from −3 °C to 5 °C. By how many degrees has it risen?",
        options: [
          "2",
          "−8",
          "−2",
          "8"
        ],
        answer: 3,
        why: "5 − (−3) = 5 + 3 = 8 degrees."
      }
    ],
    written: {
      prompt: "(a) Work out (−6) × 4 − (−10) ÷ 2, showing each step. (b) Ravi's bank balance is −Rs 350. He pays in Rs 1 200. What is his new balance?",
      outline: "(a) Multiply and divide first: (−6) × 4 = −24 and (−10) ÷ 2 = −5. Then −24 − (−5) = −24 + 5 = −19. (b) −350 + 1 200 = Rs 850. Each step shown and the sign rules used correctly."
    },
    cards: [
      [
        "5 − (−3) = ?",
        "8 (subtracting a negative means adding)."
      ],
      [
        "Negative × negative = ?",
        "Positive."
      ],
      [
        "Which is bigger: −2 or −9?",
        "−2 (it is further right on the number line)."
      ],
      [
        "(−3)² or −3²: which is 9?",
        "(−3)² = 9; −3² = −9."
      ]
    ]
  },
  {
    id: "powers-roots",
    grade: 7,
    title: "Powers, squares and square roots",
    summary: "Writing repeated multiplication as a power, and finding squares, cubes, square roots and cube roots.",
    sections: [
      {
        title: "Index notation, squares and cubes",
        body: "A **power** is a short way to write repeated multiplication.\n\n2 × 2 × 2 × 2 × 2 = **2⁵**. The 2 is the **base** and the 5 is the **index** (or power). 2⁵ = **32**.\n\n- **Square** numbers: n² = n × n → 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144…\n- **Cube** numbers: n³ = n × n × n → 1, 8, 27, 64, 125, 216, 343, 512, 729, 1 000…\n\n**Common mistake:** 3² is 3 × 3 = **9**, not 3 × 2 = 6.\n\n**Powers of 10:** 10² = 100, 10³ = 1 000, 10⁶ = 1 000 000 (one million).\n\nIn BODMAS, powers (Orders) come before multiplying and adding: 2 × 3² = 2 × 9 = **18**, not 6² = 36."
      },
      {
        title: "Square roots and cube roots",
        body: "The **square root** undoes squaring. √49 = **7** because 7² = 49.\n\nThe **cube root** undoes cubing. ∛125 = **5** because 5³ = 125.\n\n**Estimating a square root:** find the square numbers on either side.\n\n√50: 7² = 49 and 8² = 64, so √50 is between 7 and 8, and very close to 7 (about 7.07).\n\n**Using roots in problems:**\n\nA square field has an area of 225 m². Each side is √225 = **15 m**, so the perimeter is 4 × 15 = **60 m**.\n\n| n | 11 | 12 | 13 | 14 | 15 |\n|---|---|---|---|---|---|\n| n² | 121 | 144 | 169 | 196 | 225 |\n\nLearning the squares up to 15² makes these questions quick."
      }
    ],
    facts: [
      {
        name: "Power (index)",
        note: "aⁿ means a multiplied by itself n times; a is the base, n is the index."
      },
      {
        name: "Square and square root",
        note: "n² = n × n; √(n²) = n. Example: 12² = 144, √144 = 12."
      },
      {
        name: "Cube and cube root",
        note: "n³ = n × n × n; ∛(n³) = n. Example: 4³ = 64, ∛64 = 4."
      },
      {
        name: "Order",
        note: "Powers are worked out before multiplication, division, addition and subtraction (BODMAS)."
      }
    ],
    quiz: [
      {
        q: "What is 2⁵?",
        options: [
          "10",
          "32",
          "25",
          "64"
        ],
        answer: 1,
        why: "2 × 2 × 2 × 2 × 2 = 32."
      },
      {
        q: "What is √144?",
        options: [
          "72",
          "14",
          "12",
          "24"
        ],
        answer: 2,
        why: "12 × 12 = 144, so √144 = 12."
      },
      {
        q: "What is 3² + 4³?",
        options: [
          "73",
          "25",
          "49",
          "18"
        ],
        answer: 0,
        why: "3² = 9 and 4³ = 64, so 9 + 64 = 73."
      },
      {
        q: "Between which two whole numbers does √30 lie?",
        options: [
          "3 and 4",
          "15 and 16",
          "6 and 7",
          "5 and 6"
        ],
        answer: 3,
        why: "5² = 25 and 6² = 36, and 30 is between them."
      }
    ],
    written: {
      prompt: "Leena's square vegetable garden has an area of 196 m². (a) How long is each side? (b) She puts a fence all the way round. How many metres of fence does she need? (c) Fencing costs Rs 250 per metre. What is the total cost?",
      outline: "(a) √196 = 14 m. (b) Perimeter = 4 × 14 = 56 m. (c) 56 × 250 = Rs 14 000. Shows that the side is found with the square root and that perimeter is four sides."
    },
    cards: [
      [
        "5³ = ?",
        "125."
      ],
      [
        "√81 = ?",
        "9."
      ],
      [
        "What is the index in 7⁴?",
        "4 (the small raised number)."
      ],
      [
        "∛27 = ?",
        "3."
      ]
    ]
  },
  {
    id: "fractions-decimals-g7",
    grade: 7,
    title: "Fractions, decimals and percentages in problems",
    summary: "Changing between fractions, decimals and percentages, and using them to solve money and shopping problems.",
    sections: [
      {
        title: "Changing between the three forms",
        body: "Fractions, decimals and percentages are three ways to write the same amount. **Percent** means *out of 100*.\n\n| Fraction | Decimal | Percentage |\n|---|---|---|\n| 1/2 | 0.5 | 50% |\n| 1/4 | 0.25 | 25% |\n| 3/4 | 0.75 | 75% |\n| 1/5 | 0.2 | 20% |\n| 1/8 | 0.125 | 12.5% |\n\n**Fraction → decimal:** divide the top by the bottom. 3/8 = 3 ÷ 8 = **0.375**.\n\n**Decimal → percentage:** multiply by 100. 0.375 = **37.5%**.\n\n**Percentage → fraction:** write over 100 and simplify. 65% = 65/100 = **13/20**.\n\n**Comparing:** to put 0.6, 5/8 and 62% in order, change all to decimals: 0.6, 0.625, 0.62 → 0.6 < 62% < 5/8."
      },
      {
        title: "Percentages of amounts, increases and decreases",
        body: "**Percentage of an amount:** 15% of Rs 2 400. Find 10% (240) and 5% (120), then add: **Rs 360**. Or 0.15 × 2 400 = 360.\n\n**Fraction of an amount:** 3/8 of Rs 4 000 = 4 000 ÷ 8 × 3 = **Rs 1 500**.\n\n**Increase by a percentage:** a Rs 500 bus pass goes up by 20%. 20% of 500 = 100, so the new price is **Rs 600**. (Quick way: × 1.2.)\n\n**Decrease (discount):** a Rs 1 200 school bag has 25% off. 25% of 1 200 = 300, so it costs **Rs 900**. (Quick way: × 0.75.)\n\n**One amount as a percentage of another:** Mila scored 42 out of 60. 42 ÷ 60 = 0.7 = **70%**.\n\nAlways check: a discount should make the price smaller, an increase bigger."
      }
    ],
    facts: [
      {
        name: "Percent",
        note: "Means out of 100: 35% = 35/100 = 0.35."
      },
      {
        name: "Fraction to decimal",
        note: "Divide the numerator by the denominator: 3/8 = 0.375."
      },
      {
        name: "Percentage change",
        note: "Increase by p%: multiply by (1 + p/100). Decrease by p%: multiply by (1 − p/100)."
      },
      {
        name: "As a percentage",
        note: "To write a as a percentage of b: (a ÷ b) × 100."
      }
    ],
    quiz: [
      {
        q: "What is 3/8 as a decimal?",
        options: [
          "0.38",
          "0.83",
          "0.375",
          "0.325"
        ],
        answer: 2,
        why: "3 ÷ 8 = 0.375."
      },
      {
        q: "What is 15% of Rs 2 400?",
        options: [
          "Rs 160",
          "Rs 240",
          "Rs 300",
          "Rs 360"
        ],
        answer: 3,
        why: "10% is 240 and 5% is 120; 240 + 120 = 360."
      },
      {
        q: "A price of Rs 500 goes up by 20%. What is the new price?",
        options: [
          "Rs 600",
          "Rs 520",
          "Rs 700",
          "Rs 400"
        ],
        answer: 0,
        why: "20% of 500 is 100, and 500 + 100 = 600."
      },
      {
        q: "What is 0.65 as a fraction in its simplest form?",
        options: [
          "65/10",
          "13/20",
          "6/5",
          "13/25"
        ],
        answer: 1,
        why: "0.65 = 65/100; divide top and bottom by 5 to get 13/20."
      }
    ],
    written: {
      prompt: "Kavi earns Rs 8 000 a month. He spends 3/8 of it on food and 20% of it on transport. (a) How much does he spend on food? (b) How much on transport? (c) How much is left, and what percentage of his pay is that?",
      outline: "(a) 8 000 ÷ 8 × 3 = Rs 3 000. (b) 20% of 8 000 = Rs 1 600. (c) 8 000 − 3 000 − 1 600 = Rs 3 400; 3 400 ÷ 8 000 × 100 = 42.5%. Working shown for each part."
    },
    cards: [
      [
        "1/8 as a percentage?",
        "12.5%."
      ],
      [
        "Quick way to take 25% off?",
        "Multiply by 0.75."
      ],
      [
        "How to write 18 out of 24 as a percentage?",
        "18 ÷ 24 × 100 = 75%."
      ]
    ]
  },
  {
    id: "algebra-basics",
    grade: 7,
    title: "Algebra: expressions and simplifying",
    summary: "Using letters for numbers, collecting like terms, substituting values and expanding brackets.",
    sections: [
      {
        title: "Letters for numbers",
        body: "In algebra a letter stands for a number we do not know or that can change.\n\n- 3x means 3 × x\n- x² means x × x\n- a/2 means a ÷ 2\n\nAn **expression** is a group of terms, like 4x + 3y − 2. **Like terms** have the same letters and powers: 4x and 7x are like terms; 4x and 4y are not.\n\n**Simplify** by collecting like terms: 5a + 3b − 2a + b = **3a + 4b**."
      },
      {
        title: "Substituting and expanding",
        body: "**Substitute** means put a number in place of a letter. If x = 4: 3x + 5 = 3 × 4 + 5 = **17**.\n\nRemember the order of operations (**BODMAS**: Brackets, Orders, Division and Multiplication, Addition and Subtraction).\n\n**Expanding brackets**: multiply every term inside by the term outside.\n\n- 3(x + 4) = 3x + 12\n- 2(5y − 1) = 10y − 2\n- −(a − 3) = −a + 3"
      }
    ],
    facts: [
      {
        name: "Like terms",
        note: "Terms with exactly the same letters and powers, e.g. 4x and −2x."
      },
      {
        name: "BODMAS",
        note: "Brackets, Orders, Division/Multiplication, Addition/Subtraction."
      },
      {
        name: "Expanding",
        note: "Multiply each term inside the bracket by the term outside: a(b + c) = ab + ac."
      }
    ],
    quiz: [
      {
        q: "Simplify 6x + 2y − 4x + 5y",
        options: [
          "2x + 7y",
          "10x + 7y",
          "2x + 3y",
          "9xy"
        ],
        answer: 0,
        why: "6x − 4x = 2x and 2y + 5y = 7y."
      },
      {
        q: "If a = 3, what is 4a − 5?",
        options: [
          "7",
          "17",
          "−1",
          "12"
        ],
        answer: 0,
        why: "4 × 3 − 5 = 12 − 5 = 7."
      },
      {
        q: "Expand 5(2x − 3)",
        options: [
          "10x − 3",
          "10x − 15",
          "7x − 8",
          "10x + 15"
        ],
        answer: 1,
        why: "5 × 2x = 10x and 5 × −3 = −15."
      },
      {
        q: "Which pair are like terms?",
        options: [
          "3x and 3y",
          "x² and x",
          "5ab and −2ab",
          "4 and 4x"
        ],
        answer: 2,
        why: "Both have exactly ab."
      }
    ],
    written: {
      prompt: "A rectangle has length (2x + 3) cm and width x cm. Write and simplify an expression for its perimeter. Then find the perimeter when x = 5.",
      outline: "Perimeter = 2(2x + 3) + 2x = 4x + 6 + 2x = 6x + 6. When x = 5: 6 × 5 + 6 = 36 cm. Working and units shown."
    },
    cards: [
      [
        "What are like terms?",
        "Terms with the same letters and powers."
      ],
      [
        "Expand 4(x + 2)",
        "4x + 8"
      ],
      [
        "What does x² mean?",
        "x × x"
      ]
    ]
  },
  {
    id: "ratio-proportion",
    grade: 7,
    title: "Ratio and proportion",
    summary: "Simplifying ratios, sharing in a ratio, and direct proportion with the unitary method.",
    sections: [
      {
        title: "Ratio",
        body: "A **ratio** compares quantities. If a class has 12 boys and 18 girls, the ratio of boys to girls is 12 : 18, which simplifies (÷6) to **2 : 3**.\n\n**Sharing in a ratio:** Share Rs 500 between Ali and Bea in the ratio 2 : 3.\n- Total parts: 2 + 3 = 5\n- One part: 500 ÷ 5 = Rs 100\n- Ali gets 2 × 100 = **Rs 200**, Bea gets 3 × 100 = **Rs 300**."
      },
      {
        title: "Direct proportion",
        body: "Two quantities are in **direct proportion** when one doubles, the other doubles.\n\n**Unitary method:** find the value of **one**, then multiply.\n\n*5 pens cost Rs 75. How much do 8 pens cost?*\n- 1 pen: 75 ÷ 5 = Rs 15\n- 8 pens: 8 × 15 = **Rs 120**\n\nRecipes, maps and currency exchange all use proportion."
      }
    ],
    facts: [
      {
        name: "Simplifying a ratio",
        note: "Divide all parts by their highest common factor."
      },
      {
        name: "Sharing in a ratio",
        note: "Add the parts, find one part, multiply."
      },
      {
        name: "Unitary method",
        note: "Find the value of one, then multiply."
      }
    ],
    quiz: [
      {
        q: "Simplify 15 : 25",
        options: [
          "3 : 5",
          "5 : 3",
          "1 : 2",
          "15 : 5"
        ],
        answer: 0,
        why: "Divide both by 5."
      },
      {
        q: "Share 60 in the ratio 1 : 2",
        options: [
          "20 and 40",
          "30 and 30",
          "10 and 50",
          "15 and 45"
        ],
        answer: 0,
        why: "3 parts, 20 each: 20 and 40."
      },
      {
        q: "3 mangoes cost Rs 45. What do 7 cost?",
        options: [
          "Rs 90",
          "Rs 105",
          "Rs 115",
          "Rs 135"
        ],
        answer: 1,
        why: "One costs Rs 15; 7 × 15 = 105."
      },
      {
        q: "A recipe for 4 people uses 200 g of rice. For 6 people use:",
        options: [
          "250 g",
          "300 g",
          "400 g",
          "600 g"
        ],
        answer: 1,
        why: "50 g per person × 6 = 300 g."
      }
    ],
    written: {
      prompt: "To make 12 gâteaux piments you need 150 g of split peas. How much do you need for 30 gâteaux piments? Show your method.",
      outline: "One gâteau: 150 ÷ 12 = 12.5 g. 30 × 12.5 = 375 g. Or scale factor 30/12 = 2.5, 150 × 2.5 = 375 g. Method and units shown."
    },
    cards: [
      [
        "Share Rs 100 in ratio 3 : 2",
        "Rs 60 and Rs 40."
      ],
      [
        "What is the unitary method?",
        "Find the value of one, then multiply."
      ],
      [
        "Direct proportion means ...",
        "When one quantity doubles, so does the other."
      ]
    ]
  },
  {
    id: "sequences-g7",
    grade: 7,
    title: "Number patterns and sequences",
    summary: "Spotting the rule in a pattern, continuing it, and finding the nth term of a linear sequence.",
    sections: [
      {
        title: "Term-to-term rules",
        body: "A **sequence** is a list of numbers that follows a rule. Each number is a **term**.\n\nThe **term-to-term rule** tells you how to get from one term to the next.\n\n- 3, 7, 11, 15 … → **add 4** → next term 19\n- 40, 34, 28, 22 … → **subtract 6** → next term 16\n- 2, 6, 18, 54 … → **multiply by 3** → next term 162\n\nSome special sequences to know:\n- **Square numbers:** 1, 4, 9, 16, 25 … (the gaps go up by 2 each time: 3, 5, 7, 9)\n- **Triangular numbers:** 1, 3, 6, 10, 15 … (add 2, then 3, then 4 …)\n\nWhen the gap is always the same, the sequence is **linear** (also called arithmetic). Linear sequences make straight lines when drawn on a graph."
      },
      {
        title: "The nth term of a linear sequence",
        body: "The **nth term** is a formula that gives any term from its position *n*.\n\n**Example:** 5, 8, 11, 14 …\n1. The common difference is **3**, so the formula starts **3n**.\n2. 3n gives 3, 6, 9, 12. Each real term is **2 more**.\n3. nth term = **3n + 2**.\n\nCheck: n = 4 → 3 × 4 + 2 = 14 ✓\n\n**Using the nth term:**\n- The 10th term of 4n − 1 is 4 × 10 − 1 = **39**.\n- Is 50 in the sequence 3n + 2? Solve 3n + 2 = 50 → 3n = 48 → n = 16. A whole number, so **yes, it is the 16th term**.\n- Is 60 in 3n + 2? 3n = 58 → n = 19.33…, not a whole number, so **no**.\n\n**Patterns of shapes:** count the matchsticks or tiles in each picture, write the numbers as a sequence, then find the rule."
      }
    ],
    facts: [
      {
        name: "Sequence",
        note: "An ordered list of numbers that follows a rule; each number is a term."
      },
      {
        name: "Linear sequence",
        note: "The difference between terms is always the same (the common difference)."
      },
      {
        name: "nth term",
        note: "For a linear sequence: (common difference) × n + (first term − common difference)."
      },
      {
        name: "Is a number in the sequence?",
        note: "Set the nth term equal to the number and solve; it is a term only if n is a whole number."
      }
    ],
    quiz: [
      {
        q: "What is the next term of 3, 7, 11, 15, …?",
        options: [
          "18",
          "20",
          "21",
          "19"
        ],
        answer: 3,
        why: "The rule is add 4: 15 + 4 = 19."
      },
      {
        q: "What is the nth term of 5, 8, 11, 14, …?",
        options: [
          "3n + 2",
          "5n + 3",
          "n + 3",
          "3n + 5"
        ],
        answer: 0,
        why: "The difference is 3, and 3n + 2 gives 5 when n = 1."
      },
      {
        q: "What is the 10th term of the sequence 4n − 1?",
        options: [
          "41",
          "39",
          "36",
          "40"
        ],
        answer: 1,
        why: "4 × 10 − 1 = 39."
      },
      {
        q: "Which number is in the sequence 3n + 2?",
        options: [
          "60",
          "45",
          "50",
          "31"
        ],
        answer: 2,
        why: "3n + 2 = 50 gives n = 16, a whole number. The others give n that is not whole."
      }
    ],
    written: {
      prompt: "Zoé makes a row of squares with matchsticks. 1 square uses 4 matches, 2 squares use 7, and 3 squares use 10. (a) Find a formula for the number of matches needed for n squares. (b) How many matches are needed for 20 squares? (c) What is the longest row she can make with 100 matches?",
      outline: "(a) The difference is 3, and 3n + 1 gives 4, 7, 10, so matches = 3n + 1. (b) 3 × 20 + 1 = 61 matches. (c) 3n + 1 = 100 → 3n = 99 → n = 33 squares (exactly 100 matches). Formula checked against the given terms."
    },
    cards: [
      [
        "What is the common difference of 7, 12, 17, 22?",
        "5."
      ],
      [
        "nth term of 2, 4, 6, 8?",
        "2n."
      ],
      [
        "First four triangular numbers?",
        "1, 3, 6, 10."
      ]
    ]
  },
  {
    id: "angles-lines",
    grade: 7,
    title: "Angles and parallel lines",
    summary: "Using angle facts on straight lines, around a point and between parallel lines to find missing angles.",
    sections: [
      {
        title: "Basic angle facts",
        body: "**Types of angle:** acute (less than 90°), right (90°), obtuse (between 90° and 180°), reflex (between 180° and 360°).\n\n**Four facts to use every time:**\n- Angles on a **straight line** add up to **180°**.\n- Angles **around a point** add up to **360°**.\n- **Vertically opposite** angles (made where two lines cross) are **equal**.\n- Angles in a **triangle** add up to **180°**.\n\n**Example:** two angles on a straight line are 115° and *x*. Then *x* = 180° − 115° = **65°**.\n\n**Example:** three angles around a point are 90°, 140° and *y*. Then *y* = 360° − 90° − 140° = **130°**.\n\nAlways give a **reason** when you find an angle, e.g. *“angles on a straight line add up to 180°”*. In exams, reasons earn marks."
      },
      {
        title: "Parallel lines",
        body: "**Parallel lines** never meet (marked with arrows). A line that crosses them is a **transversal**. It makes three pairs of special angles:\n\n| Name | Shape to look for | Rule |\n|---|---|---|\n| **Corresponding** | F shape | equal |\n| **Alternate** | Z shape | equal |\n| **Co-interior** (allied) | C or U shape | add up to 180° |\n\n**Worked example:** a transversal crosses two parallel lines. One angle is 72°.\n- Its corresponding angle is **72°** (corresponding angles are equal).\n- Its alternate angle is **72°** (alternate angles are equal).\n- Its co-interior angle is 180° − 72° = **108°** (co-interior angles add up to 180°).\n\nThink of the railway lines of the Metro Express: the two rails are parallel, and a straight road crossing them makes these same angle pairs."
      }
    ],
    facts: [
      {
        name: "Straight line and point",
        note: "Angles on a straight line add to 180°; angles around a point add to 360°."
      },
      {
        name: "Vertically opposite angles",
        note: "Where two straight lines cross, opposite angles are equal."
      },
      {
        name: "Parallel lines",
        note: "Corresponding angles are equal (F), alternate angles are equal (Z), co-interior angles add to 180° (C)."
      },
      {
        name: "Triangle",
        note: "The three angles of a triangle add up to 180°."
      }
    ],
    quiz: [
      {
        q: "Two angles on a straight line are 115° and x. What is x?",
        options: [
          "65°",
          "75°",
          "245°",
          "115°"
        ],
        answer: 0,
        why: "Angles on a straight line add to 180°: 180 − 115 = 65°."
      },
      {
        q: "Two parallel lines are crossed by a transversal. One co-interior angle is 72°. What is the other?",
        options: [
          "72°",
          "18°",
          "108°",
          "288°"
        ],
        answer: 2,
        why: "Co-interior angles add up to 180°: 180 − 72 = 108°."
      },
      {
        q: "Which pair of angles is equal and makes a Z shape?",
        options: [
          "Co-interior",
          "Corresponding",
          "Angles on a line",
          "Alternate"
        ],
        answer: 3,
        why: "Alternate angles sit inside a Z shape and are equal."
      },
      {
        q: "A triangle has angles 47° and 68°. What is the third angle?",
        options: [
          "75°",
          "65°",
          "115°",
          "55°"
        ],
        answer: 1,
        why: "180 − 47 − 68 = 65°."
      }
    ],
    written: {
      prompt: "Two straight lines cross. One of the four angles formed is 38°. (a) Find the other three angles, giving a reason for each. (b) Explain why the four angles add up to 360°.",
      outline: "(a) The vertically opposite angle is 38° (vertically opposite angles are equal). Each of the other two is 180° − 38° = 142° (angles on a straight line add to 180°). (b) The four angles are around a point, so they add to 360°: 38 + 142 + 38 + 142 = 360. Reasons given in words."
    },
    cards: [
      [
        "Corresponding angles: equal or add to 180°?",
        "Equal (F shape)."
      ],
      [
        "Co-interior angles add up to…?",
        "180° (C shape)."
      ],
      [
        "Angles around a point add up to…?",
        "360°."
      ],
      [
        "What is a transversal?",
        "A line that crosses two or more other lines."
      ]
    ]
  },
  {
    id: "constructions",
    grade: 7,
    title: "Constructing triangles with ruler and compasses",
    summary: "Drawing accurate triangles from given sides and angles, and constructing perpendicular and angle bisectors.",
    sections: [
      {
        title: "Constructing triangles",
        body: "You need a **sharp pencil**, a **ruler**, a pair of **compasses** and a **protractor**. Leave construction arcs showing: they prove your method.\n\n**Three sides (SSS)** – triangle with sides 7 cm, 6 cm and 5 cm:\n1. Draw the base AB = 7 cm.\n2. Open the compasses to 6 cm, put the point on A and draw an arc above the line.\n3. Open them to 5 cm, put the point on B and draw an arc that crosses the first.\n4. Call the crossing point C. Join AC and BC.\n\n**Two sides and the angle between (SAS):** draw one side, measure the angle with a protractor at one end, draw the second side along that line, then join the ends.\n\n**Two angles and the side between (ASA):** draw the side, measure an angle at each end, and extend the lines until they meet.\n\n**Can it be drawn?** The two shorter sides must add up to **more** than the longest side. 3 cm, 4 cm and 8 cm cannot make a triangle, because 3 + 4 = 7 < 8."
      },
      {
        title: "Bisectors",
        body: "**Perpendicular bisector of a line AB** (cuts it in half at 90°):\n1. Open the compasses to more than half of AB.\n2. With the point on A, draw arcs above and below the line.\n3. Keep the same radius; repeat from B.\n4. Join the two crossing points with a straight line.\n\nEvery point on the perpendicular bisector is the **same distance from A and from B**.\n\n**Angle bisector** (cuts an angle in half):\n1. With the point on the vertex, draw an arc crossing both arms.\n2. From each crossing point, draw arcs (same radius) that meet inside the angle.\n3. Join the vertex to where these arcs meet.\n\nEvery point on the angle bisector is the **same distance from both arms**.\n\n**Accuracy:** lengths should be within **1 mm** and angles within **1°**. Check by measuring your finished drawing."
      }
    ],
    facts: [
      {
        name: "SSS construction",
        note: "Draw one side, then use compass arcs with the other two lengths from each end; the arcs meet at the third corner."
      },
      {
        name: "Triangle inequality",
        note: "The two shorter sides together must be longer than the longest side, or no triangle can be drawn."
      },
      {
        name: "Perpendicular bisector",
        note: "Cuts a line in half at right angles; every point on it is equally far from both ends."
      },
      {
        name: "Angle bisector",
        note: "Cuts an angle into two equal angles; every point on it is equally far from both arms."
      }
    ],
    quiz: [
      {
        q: "Which set of lengths can NOT make a triangle?",
        options: [
          "5 cm, 6 cm, 7 cm",
          "4 cm, 4 cm, 4 cm",
          "3 cm, 4 cm, 8 cm",
          "6 cm, 8 cm, 10 cm"
        ],
        answer: 2,
        why: "3 + 4 = 7, which is less than 8, so the two short sides cannot meet."
      },
      {
        q: "Which tool do you use to draw arcs of a set length?",
        options: [
          "Compasses",
          "Protractor",
          "Set square",
          "Ruler only"
        ],
        answer: 0,
        why: "Compasses keep a fixed radius, so the arc is the same distance from the point."
      },
      {
        q: "A perpendicular bisector meets the line at what angle?",
        options: [
          "45°",
          "180°",
          "60°",
          "90°"
        ],
        answer: 3,
        why: "Perpendicular means at right angles: 90°."
      },
      {
        q: "An angle of 84° is bisected. What is each half?",
        options: [
          "168°",
          "42°",
          "48°",
          "96°"
        ],
        answer: 1,
        why: "Bisecting cuts it into two equal parts: 84 ÷ 2 = 42°."
      }
    ],
    written: {
      prompt: "Describe, step by step, how to construct triangle PQR with PQ = 8 cm, PR = 6 cm and QR = 5 cm using a ruler and compasses. Then explain why a triangle with sides 8 cm, 2 cm and 5 cm cannot be drawn.",
      outline: "Draw PQ = 8 cm with a ruler. Set the compasses to 6 cm, point on P, draw an arc. Set them to 5 cm, point on Q, draw an arc crossing the first. Label the crossing R and join PR and QR. Leave arcs showing. Second part: 2 + 5 = 7, which is less than 8, so the arcs would not meet."
    },
    cards: [
      [
        "What does SSS mean?",
        "Three sides are given."
      ],
      [
        "Should you rub out construction arcs?",
        "No: leave them to show your method."
      ],
      [
        "Points on a perpendicular bisector are…?",
        "The same distance from both ends of the line."
      ]
    ]
  },
  {
    id: "perimeter-area-g7",
    grade: 7,
    title: "Area of triangles, parallelograms and circles",
    summary: "Using formulas to find the area of triangles and parallelograms, and the circumference and area of circles.",
    sections: [
      {
        title: "Triangles and parallelograms",
        body: "The **height** is always measured at **right angles (90°)** to the base, not along a sloping side.\n\n| Shape | Area formula |\n|---|---|\n| Rectangle | length × width |\n| Parallelogram | base × height |\n| Triangle | ½ × base × height |\n| Trapezium | ½ × (a + b) × height |\n\n**Why ½ for a triangle?** Two identical triangles fit together to make a parallelogram.\n\n**Examples:**\n- Triangle, base 10 cm, height 6 cm: ½ × 10 × 6 = **30 cm²**\n- Parallelogram, base 8 m, height 5 m: 8 × 5 = **40 m²**\n- Trapezium, parallel sides 6 cm and 10 cm, height 4 cm: ½ × 16 × 4 = **32 cm²**\n\n**Units:** area is in **square units** (cm², m²). Perimeter is a length (cm, m). Make sure all lengths use the same unit before you multiply."
      },
      {
        title: "Circles",
        body: "Parts of a circle: the **radius** (r) goes from the centre to the edge; the **diameter** (d) goes right across through the centre, so **d = 2r**. The **circumference** is the distance round the edge.\n\n**π (pi)** is about **3.14** or **22/7**.\n\n| Find | Formula |\n|---|---|\n| Circumference | C = πd = 2πr |\n| Area | A = πr² |\n\n**Example (π = 22/7):** a round table top has radius 7 dm.\n- Circumference = 2 × 22/7 × 7 = **44 dm**\n- Area = 22/7 × 7 × 7 = **154 dm²**\n\n**Example (π = 3.14):** a lawn is 12 m by 8 m with a circular pond of radius 2 m.\n- Lawn: 12 × 8 = 96 m²; pond: 3.14 × 2² = 12.56 m²\n- Grass left: 96 − 12.56 = **83.44 m²**\n\n**Common mistake:** r² means r × r, not 2 × r."
      }
    ],
    facts: [
      {
        name: "Area of a triangle",
        note: "½ × base × perpendicular height."
      },
      {
        name: "Area of a parallelogram",
        note: "base × perpendicular height."
      },
      {
        name: "Circumference",
        note: "C = πd = 2πr, with π ≈ 3.14 or 22/7."
      },
      {
        name: "Area of a circle",
        note: "A = πr²; r² means r × r."
      }
    ],
    quiz: [
      {
        q: "A triangle has base 10 cm and height 6 cm. What is its area?",
        options: [
          "60 cm²",
          "16 cm²",
          "32 cm²",
          "30 cm²"
        ],
        answer: 3,
        why: "½ × 10 × 6 = 30 cm²."
      },
      {
        q: "A parallelogram has base 8 m and height 5 m. What is its area?",
        options: [
          "40 m²",
          "20 m²",
          "26 m²",
          "13 m²"
        ],
        answer: 0,
        why: "Base × height = 8 × 5 = 40 m²."
      },
      {
        q: "Using π = 22/7, what is the area of a circle with radius 7 cm?",
        options: [
          "44 cm²",
          "154 cm²",
          "22 cm²",
          "308 cm²"
        ],
        answer: 1,
        why: "22/7 × 7 × 7 = 22 × 7 = 154 cm²."
      },
      {
        q: "Using π = 22/7, what is the circumference of a circle with diameter 14 cm?",
        options: [
          "154 cm",
          "88 cm",
          "44 cm",
          "22 cm"
        ],
        answer: 2,
        why: "C = πd = 22/7 × 14 = 44 cm."
      }
    ],
    written: {
      prompt: "A rectangular lawn measures 12 m by 8 m. In the middle is a circular pond of radius 2 m. Using π = 3.14: (a) find the area of the lawn including the pond; (b) find the area of the pond; (c) find the area of grass; (d) grass seed costs Rs 50 per m². How much does seed for the grass cost?",
      outline: "(a) 12 × 8 = 96 m². (b) 3.14 × 2 × 2 = 12.56 m². (c) 96 − 12.56 = 83.44 m². (d) 83.44 × 50 = Rs 4 172. Formulas written before numbers, units given."
    },
    cards: [
      [
        "Area of a circle?",
        "πr²."
      ],
      [
        "Circumference of a circle?",
        "πd or 2πr."
      ],
      [
        "Diameter and radius?",
        "Diameter = 2 × radius."
      ],
      [
        "Area of a triangle?",
        "½ × base × height."
      ]
    ]
  },
  {
    id: "coordinates",
    grade: 7,
    title: "Coordinates and plotting",
    summary: "Reading and plotting points in all four quadrants, and drawing simple straight-line graphs.",
    sections: [
      {
        title: "The four quadrants",
        body: "A grid has a horizontal **x-axis** and a vertical **y-axis**. They cross at the **origin** (0, 0).\n\nA point is written **(x, y)**: go **across** first, then **up or down**. Remember: *along the corridor, then up the stairs*.\n\n| Quadrant | x | y | Example |\n|---|---|---|---|\n| First (top right) | + | + | (3, 4) |\n| Second (top left) | − | + | (−3, 4) |\n| Third (bottom left) | − | − | (−3, −4) |\n| Fourth (bottom right) | + | − | (3, −4) |\n\n- A point on the **x-axis** has y = 0, e.g. (5, 0).\n- A point on the **y-axis** has x = 0, e.g. (0, −2).\n\n**Midpoint** of two points: add the x's and halve, add the y's and halve. Midpoint of (2, 3) and (8, 7) is ((2 + 8)/2, (3 + 7)/2) = **(5, 5)**."
      },
      {
        title: "Straight-line graphs",
        body: "**Lines parallel to the axes:**\n- **x = 3** is a vertical line (every point has x = 3).\n- **y = −2** is a horizontal line (every point has y = −2).\n\n**Drawing y = 2x + 1:** make a table of values, plot the points and join them with a ruler.\n\n| x | −1 | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|---|\n| y = 2x + 1 | −1 | 1 | 3 | 5 | 7 |\n\nPlot (−1, −1), (0, 1), (1, 3), (2, 5), (3, 7). They lie on a straight line.\n\n**Checking:** if one point is not on the line with the others, recalculate it.\n\n**Does a point lie on the line?** Put its x into the equation. For (4, 9): 2 × 4 + 1 = 9 ✓, so (4, 9) is on y = 2x + 1. For (4, 10): 9 ≠ 10, so it is not."
      }
    ],
    facts: [
      {
        name: "Coordinates",
        note: "(x, y): x is the distance across, y is the distance up or down from the origin."
      },
      {
        name: "Axes",
        note: "Points on the x-axis have y = 0; points on the y-axis have x = 0."
      },
      {
        name: "Midpoint",
        note: "((x₁ + x₂)/2, (y₁ + y₂)/2)."
      },
      {
        name: "Lines x = a and y = b",
        note: "x = a is a vertical line; y = b is a horizontal line."
      }
    ],
    quiz: [
      {
        q: "In which quadrant is the point (−3, 4)?",
        options: [
          "First",
          "Third",
          "Fourth",
          "Second"
        ],
        answer: 3,
        why: "x is negative and y is positive: top left, the second quadrant."
      },
      {
        q: "What is the midpoint of (2, 3) and (8, 7)?",
        options: [
          "(5, 5)",
          "(10, 10)",
          "(6, 4)",
          "(3, 2)"
        ],
        answer: 0,
        why: "(2 + 8) ÷ 2 = 5 and (3 + 7) ÷ 2 = 5."
      },
      {
        q: "On the line y = 2x + 1, what is y when x = 3?",
        options: [
          "6",
          "5",
          "7",
          "9"
        ],
        answer: 2,
        why: "2 × 3 + 1 = 7."
      },
      {
        q: "Which describes the line y = −2?",
        options: [
          "Vertical",
          "Horizontal",
          "Through the origin",
          "Sloping upwards"
        ],
        answer: 1,
        why: "Every point has y = −2, so the line is horizontal."
      }
    ],
    written: {
      prompt: "Three corners of a square are A(1, 1), B(5, 1) and C(5, 5). (a) Give the coordinates of the fourth corner D. (b) Find the length of one side, the perimeter and the area of the square. (c) Find the coordinates of the centre of the square.",
      outline: "(a) D(1, 5). (b) Side = 5 − 1 = 4 units; perimeter = 16 units; area = 16 square units. (c) Centre is the midpoint of AC: ((1 + 5)/2, (1 + 5)/2) = (3, 3). Coordinates written with x first."
    },
    cards: [
      [
        "Which comes first in (x, y)?",
        "x: across first, then up or down."
      ],
      [
        "Coordinates of the origin?",
        "(0, 0)."
      ],
      [
        "Is x = 4 vertical or horizontal?",
        "Vertical."
      ]
    ]
  },
  {
    id: "statistics-g7",
    grade: 7,
    title: "Collecting and showing data",
    summary: "Collecting data in tables, showing it in bar and pie charts, and summarising it with the mean, median, mode and range.",
    sections: [
      {
        title: "Collecting and showing data",
        body: "**Types of data:**\n- **Qualitative** (words): favourite fruit, type of transport\n- **Discrete** (counted): number of brothers and sisters\n- **Continuous** (measured): height, time, rainfall\n\nA **tally chart** and **frequency table** record how often each answer appears.\n\n| Favourite fruit | Frequency | Pie chart angle |\n|---|---|---|\n| Litchi | 12 | 12 × 10° = 120° |\n| Mango | 15 | 150° |\n| Banana | 6 | 60° |\n| Pineapple | 3 | 30° |\n| **Total** | **36** | **360°** |\n\n**Bar chart:** bars of equal width, gaps between them, a labelled scale starting at 0.\n\n**Pie chart:** the whole circle (360°) stands for the total. Angle for each group = frequency ÷ total × 360°. Here 360 ÷ 36 = 10° per person. Check the angles add up to 360°."
      },
      {
        title: "Averages and range",
        body: "**Mean:** add all the values and divide by how many there are.\n4, 7, 9, 10 → 30 ÷ 4 = **7.5**\n\n**Median:** put the values in order and take the middle one.\n3, 8, 5, 2, 9 → 2, 3, **5**, 8, 9 → median 5.\nWith an even number of values, take the halfway point of the middle two: 2, 4, 6, 10 → (4 + 6) ÷ 2 = **5**.\n\n**Mode:** the value that appears most often. 3, 5, 5, 6, 8 → mode **5**.\n\n**Range:** largest − smallest. It shows how **spread out** the data is. 3, 5, 5, 6, 8 → 8 − 3 = **5**.\n\n**Which average?**\n- Mode for words (most popular fruit).\n- Median when one value is very large or small (it is not pulled by extreme values).\n- Mean when you want to use every value."
      }
    ],
    facts: [
      {
        name: "Mean",
        note: "Sum of the values ÷ number of values."
      },
      {
        name: "Median",
        note: "Middle value when the data is in order; for an even number of values, halfway between the middle two."
      },
      {
        name: "Mode and range",
        note: "Mode: the most common value. Range: largest value − smallest value."
      },
      {
        name: "Pie chart angle",
        note: "Frequency ÷ total × 360°."
      }
    ],
    quiz: [
      {
        q: "What is the mean of 4, 7, 9 and 10?",
        options: [
          "7.5",
          "8",
          "7",
          "30"
        ],
        answer: 0,
        why: "4 + 7 + 9 + 10 = 30, and 30 ÷ 4 = 7.5."
      },
      {
        q: "What is the median of 3, 8, 5, 2, 9?",
        options: [
          "8",
          "5",
          "3",
          "5.4"
        ],
        answer: 1,
        why: "In order: 2, 3, 5, 8, 9. The middle value is 5."
      },
      {
        q: "In a survey of 120 people, 30 chose the bus. What angle does the bus get on a pie chart?",
        options: [
          "30°",
          "120°",
          "45°",
          "90°"
        ],
        answer: 3,
        why: "30 ÷ 120 × 360 = 90°."
      },
      {
        q: "What is the range of 12, 4, 19, 7, 15?",
        options: [
          "19",
          "11",
          "15",
          "4"
        ],
        answer: 2,
        why: "19 − 4 = 15."
      }
    ],
    written: {
      prompt: "Jean recorded the number of hours of sunshine on 7 days: 6, 9, 4, 9, 7, 10, 5. Find (a) the mean, (b) the median, (c) the mode and (d) the range. (e) Which average best describes a typical day, and why?",
      outline: "(a) Sum = 50; 50 ÷ 7 ≈ 7.1 hours. (b) In order 4, 5, 6, 7, 9, 9, 10 → median 7. (c) Mode 9. (d) 10 − 4 = 6. (e) Mean or median (about 7 hours) is sensible; the mode 9 is higher than most days. Any reasoned choice of mean or median accepted."
    },
    cards: [
      [
        "How do you find the median?",
        "Put the values in order and take the middle one."
      ],
      [
        "What do all the angles in a pie chart add up to?",
        "360°."
      ],
      [
        "Which average can be used for words?",
        "The mode."
      ],
      [
        "What does the range show?",
        "How spread out the data is."
      ]
    ]
  },
  {
    id: "revision-g7-maths",
    grade: 7,
    title: "Year revision: mixed problems",
    summary: "A mixed review of number, algebra, geometry and data from the Grade 7 year, with tips for answering exam questions.",
    sections: [
      {
        title: "Number and algebra checklist",
        body: "**Integers and BODMAS:** −5 × 3 + 20 = −15 + 20 = **5**.\n\n**Powers and roots:** 4³ = 64; √169 = 13.\n\n**Percentages:** 30% of Rs 1 500 = **Rs 450**. A Rs 800 shirt with 15% off costs 800 × 0.85 = **Rs 680**.\n\n**Ratio:** share Rs 600 in the ratio 2 : 3. Total parts 5, one part Rs 120 → **Rs 240 and Rs 360**.\n\n**Algebra:** simplify 3a + 2b − a + 4b = **2a + 6b**. Expand 4(x − 3) = **4x − 12**. If x = −2, then 5x + 1 = **−9**.\n\n**Sequences:** nth term of 6, 10, 14, 18 is **4n + 2**.\n\n**How to set out an answer:**\n1. Write what you are finding.\n2. Write the formula or method.\n3. Put in the numbers and work it out.\n4. Give units and check the answer is sensible."
      },
      {
        title: "Geometry and data checklist",
        body: "**Angles:** straight line 180°, point 360°, triangle 180°; with parallel lines, corresponding and alternate angles are equal, co-interior add to 180°.\n\n**Area:**\n- Triangle ½bh: base 9 cm, height 4 cm → **18 cm²**\n- Circle πr²: r = 10 cm, π = 3.14 → **314 cm²**\n\n**Coordinates:** (x, y), across then up. Midpoint of (−2, 4) and (6, 0) is **(2, 2)**.\n\n**Data:** for 2, 5, 5, 8, 10 → mean 6, median 5, mode 5, range 8.\n\n**Exam habits that save marks:**\n- Read the question twice and underline key words (*total*, *each*, *difference*).\n- Show working: a wrong answer with the right method still earns marks.\n- Estimate first: 49 × 21 is about 50 × 20 = 1 000.\n- Give angle **reasons** in words.\n- Leave construction arcs on the page.\n- Spend about one minute per mark."
      }
    ],
    facts: [
      {
        name: "Order of operations",
        note: "BODMAS: Brackets, Orders, Division and Multiplication, Addition and Subtraction."
      },
      {
        name: "Sharing in a ratio",
        note: "Add the parts, find one part, then multiply by each share."
      },
      {
        name: "Area formulas",
        note: "Rectangle l × w; parallelogram b × h; triangle ½ × b × h; circle πr²."
      },
      {
        name: "Averages",
        note: "Mean = total ÷ count; median = middle value in order; mode = most common; range = largest − smallest."
      }
    ],
    quiz: [
      {
        q: "What is −5 × 3 + 20?",
        options: [
          "−35",
          "5",
          "−5",
          "35"
        ],
        answer: 1,
        why: "Multiply first: −15, then −15 + 20 = 5."
      },
      {
        q: "Simplify 3a + 2b − a + 4b.",
        options: [
          "4a + 6b",
          "2a + 2b",
          "8ab",
          "2a + 6b"
        ],
        answer: 3,
        why: "3a − a = 2a and 2b + 4b = 6b."
      },
      {
        q: "Share Rs 600 in the ratio 2 : 3. What is the larger share?",
        options: [
          "Rs 360",
          "Rs 400",
          "Rs 240",
          "Rs 300"
        ],
        answer: 0,
        why: "5 parts, so one part is Rs 120; the larger share is 3 × 120 = Rs 360."
      },
      {
        q: "A triangle has base 9 cm and height 4 cm. What is its area?",
        options: [
          "36 cm²",
          "13 cm²",
          "18 cm²",
          "26 cm²"
        ],
        answer: 2,
        why: "½ × 9 × 4 = 18 cm²."
      }
    ],
    written: {
      prompt: "A family drives from Curepipe to the coast. The car uses fuel costing Rs 70 per litre. (a) The trip uses 6 litres. How much does the fuel cost? (b) Two families share a total fuel bill of Rs 840 in the ratio 3 : 4. How much does each family pay? (c) Fuel prices rise by 10%. What is the new price per litre?",
      outline: "(a) 6 × 70 = Rs 420. (b) 7 parts; one part = 840 ÷ 7 = Rs 120; shares Rs 360 and Rs 480. (c) 10% of 70 = 7, so Rs 77 per litre. Method and units shown in each part."
    },
    cards: [
      [
        "Mean of 2, 5, 5, 8, 10?",
        "30 ÷ 5 = 6."
      ],
      [
        "Expand 4(x − 3).",
        "4x − 12."
      ],
      [
        "Rs 800 with 15% off?",
        "800 × 0.85 = Rs 680."
      ],
      [
        "Angles in a triangle add up to…?",
        "180°."
      ]
    ]
  }
];
