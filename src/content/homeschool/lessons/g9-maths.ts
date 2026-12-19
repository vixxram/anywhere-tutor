import type { HsLesson } from "../types";

// Grade 9 maths: the full year, one lesson per unit of the year plan, in order.

export const g9Maths: HsLesson[] = [
  {
    "id": "simultaneous-g9",
    "grade": 9,
    "title": "Simultaneous equations",
    "summary": "Solving two linear equations together by elimination, by substitution and by graph, and using them for word problems.",
    "sections": [
      {
        "title": "Elimination and substitution",
        "body": "**Simultaneous equations** are two equations with two unknowns that are true at the same time. The solution is a pair of values, x and y.\n\n**Elimination:** add or subtract the equations so one unknown disappears.\n\n*Example 1:* 2x + 3y = 12 and 4x − 3y = 6. The y-terms have opposite signs, so **add**: 6x = 18, **x = 3**. Substitute: 6 + 3y = 12, so 3y = 6, **y = 2**.\n\n*Example 2:* 3x + 2y = 16 and x + 4y = 12. Multiply the first by 2: 6x + 4y = 32. Now **subtract** the second: 5x = 20, **x = 4**. Then 4 + 4y = 12, **y = 2**.\n\nRule: **same signs subtract, different signs add.**\n\n**Substitution:** use when one equation already gives one letter.\n\n*Example 3:* y = 2x − 1 and 3x + y = 14. Replace y: 3x + 2x − 1 = 14, so 5x = 15, **x = 3**, and y = 2(3) − 1 = **5**.\n\nAlways **check** in the equation you did not use: 3(3) + 5 = 14 ✓."
      },
      {
        "title": "Graphs and word problems",
        "body": "Each linear equation is a straight line. The solution of the pair is the point where the **two lines cross**. If the lines are parallel, there is **no solution**.\n\n*Example:* y = x + 1 and y = 5 − x cross at **(2, 3)**: check 3 = 2 + 1 ✓ and 3 = 5 − 2 ✓.\n\n**Word problems:** choose letters, write two equations, solve, then answer in words.\n\n*Example:* At a shop in Rose-Hill, 3 pens and 2 notebooks cost Rs 110, while 1 pen and 2 notebooks cost Rs 70. Find the price of each.\n\nLet a pen cost p and a notebook n.\n\n- 3p + 2n = 110\n- p + 2n = 70\n\nSubtract: 2p = 40, so **p = Rs 20**. Then 20 + 2n = 70, 2n = 50, **n = Rs 25**.\n\nCheck: 3(20) + 2(25) = 60 + 50 = 110 ✓.\n\n**Answer:** a pen costs Rs 20 and a notebook Rs 25."
      },
      {
        "title": "When both equations need multiplying",
        "body": "Sometimes no coefficient matches, so you multiply **both** equations to make one pair equal (use the **lowest common multiple**).\n\n*Example:* 3x + 4y = 26 and 2x − 3y = −11.\n\nTo eliminate x (LCM of 3 and 2 is 6):\n- First × 2: 6x + 8y = 52\n- Second × 3: 6x − 9y = −33\n- Same signs on 6x, so **subtract**: 8y − (−9y) = 52 − (−33), so 17y = 85, **y = 5**.\n- Substitute: 3x + 20 = 26, 3x = 6, **x = 2**.\n- Check in the second: 2(2) − 3(5) = 4 − 15 = −11 ✓.\n\n**Tidy the equations first.** Line the letters up in the same order, with the numbers on the right: rewrite y = 7 − 2x as **2x + y = 7**.\n\n**Fractions:** multiply through by the denominator first. x/2 + y = 5 becomes **x + 2y = 10**.\n\n**Going further: one linear and one quadratic.** Substitute the linear one into the quadratic.\n\n*Example:* y = x² and y = x + 2. Then x² = x + 2, so x² − x − 2 = 0, (x − 2)(x + 1) = 0, giving **x = 2, y = 4** or **x = −1, y = 1**. The line cuts the curve at **two** points."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 (elimination, one multiplication).** Solve 5x + 2y = 19 and 3x − 4y = 1.\n\n1. Multiply the first by 2: 10x + 4y = 38.\n2. The y-terms are +4y and −4y (different signs), so **add**: 13x = 39, **x = 3**.\n3. Substitute into the first: 15 + 2y = 19, 2y = 4, **y = 2**.\n4. Check in the second: 9 − 8 = 1 ✓.\n\n**Example 2 (substitution).** Solve y = 3x − 5 and 2x + 3y = 7.\n\n1. Replace y: 2x + 3(3x − 5) = 7, so 2x + 9x − 15 = 7.\n2. 11x = 22, **x = 2**; y = 3(2) − 5 = **1**.\n3. Check: 4 + 3 = 7 ✓.\n\n**Example 3 (word problem).** A farmer near Bel Air has hens and goats. There are 30 heads and 84 legs. How many of each?\n\n- Let h = hens, g = goats. Heads: h + g = 30. Legs: 2h + 4g = 84.\n- Double the first: 2h + 2g = 60. Subtract from the legs equation: 2g = 24, **g = 12**, so **h = 18**.\n- Check: 2(18) + 4(12) = 36 + 48 = 84 ✓. **Answer:** 18 hens and 12 goats.\n\n**Example 4 (graphs).** Solve y = 2x − 1 and y = 5 − x.\n\n- Both equal y, so 2x − 1 = 5 − x, 3x = 6, **x = 2**, y = 3.\n- On a graph the lines cross at **(2, 3)**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Subtracting negatives wrongly.** 8y − (−9y) = **17y**, not −y. Put brackets round what you subtract.\n2. **Multiplying only one side.** When you multiply an equation by 2, multiply **every term**, including the number on the right.\n3. **Adding when you should subtract.** Same signs **subtract**; different signs **add**.\n4. **Stopping after one letter.** You need **both** x and y.\n5. **Not checking.** Substitute into the equation you did **not** use to find the second value.\n6. **Word problems with no sentence.** Finish with a sentence and units: \"A pen costs Rs 20.\""
      },
      {
        "title": "Exam tips",
        "body": "- Label the equations **(1)** and **(2)** and say what you do: \"(1) × 2 − (2)\".\n- If one equation already has **y = …** or **x = …**, substitution is usually quickest.\n- Answers are often whole numbers; a messy fraction is a hint to **recheck** your arithmetic.\n- In graph questions, read the crossing point carefully and state it as **x = …, y = …**.\n- Word problems: **define your letters** clearly (\"let c be the price of a coconut in rupees\")."
      }
    ],
    "facts": [
      {
        "name": "Simultaneous equations",
        "note": "Two equations in two unknowns, both true for the same pair of values."
      },
      {
        "name": "Elimination",
        "note": "Make the coefficients of one letter equal; same signs subtract, different signs add."
      },
      {
        "name": "Substitution",
        "note": "Replace one letter with its expression from the other equation."
      },
      {
        "name": "Graphical solution",
        "note": "The point where the two straight lines intersect."
      },
      {
        "name": "Multiplying both equations",
        "note": "Use the lowest common multiple of the coefficients to make one pair of terms equal before eliminating."
      },
      {
        "name": "Checking a solution",
        "note": "Substitute both values into the equation not used for the final step; both sides must match."
      },
      {
        "name": "Linear with quadratic",
        "note": "Substitute the linear equation into the quadratic, then solve; there can be two solution pairs."
      }
    ],
    "quiz": [
      {
        "q": "Solve x + y = 10 and x − y = 4.",
        "options": [
          "x = 6, y = 4",
          "x = 7, y = 3",
          "x = 3, y = 7",
          "x = 8, y = 2"
        ],
        "answer": 1,
        "why": "Add: 2x = 14, x = 7; then y = 10 − 7 = 3."
      },
      {
        "q": "Solve 2x + y = 11 and x + y = 7.",
        "options": [
          "(4, 3)",
          "(3, 4)",
          "(5, 1)",
          "(2, 7)"
        ],
        "answer": 0,
        "why": "Subtract: x = 4; then y = 7 − 4 = 3."
      },
      {
        "q": "If y = 3x and x + y = 20, what is y?",
        "options": [
          "y = 5",
          "y = 10",
          "y = 15",
          "y = 20"
        ],
        "answer": 2,
        "why": "x + 3x = 20, so x = 5 and y = 15."
      },
      {
        "q": "On a graph, the solution of two simultaneous equations is…",
        "options": [
          "where each line meets the y-axis",
          "the gradient of each line",
          "the origin",
          "the point where the two lines cross"
        ],
        "answer": 3,
        "why": "That point lies on both lines, so it satisfies both equations."
      },
      {
        "q": "Solve 3x + y = 14 and x + y = 6.",
        "options": [
          "x = 4, y = 2",
          "x = 2, y = 4",
          "x = 5, y = −1",
          "x = 3, y = 3"
        ],
        "answer": 0,
        "why": "Subtract: 2x = 8, x = 4; then y = 6 − 4 = 2."
      },
      {
        "q": "To eliminate y from 2x + 3y = 7 and 5x − 2y = 8, you could multiply…",
        "options": [
          "the first by 5 and the second by 2",
          "the first by 2 and the second by 3",
          "the first by 3 and the second by 2",
          "both by 6"
        ],
        "answer": 1,
        "why": "This gives +6y and −6y, which cancel when you add."
      },
      {
        "q": "Two numbers add up to 25 and their difference is 7. What is the larger number?",
        "options": [
          "9",
          "18",
          "16",
          "32"
        ],
        "answer": 2,
        "why": "x + y = 25, x − y = 7; add: 2x = 32, x = 16."
      },
      {
        "q": "How many solutions do y = 2x + 1 and y = 2x − 3 have?",
        "options": [
          "One",
          "Two",
          "Infinitely many",
          "None"
        ],
        "answer": 3,
        "why": "Both have gradient 2, so the lines are parallel and never meet."
      },
      {
        "q": "Solve y = x + 4 and 2x + y = 13.",
        "options": [
          "(3, 7)",
          "(7, 3)",
          "(4, 5)",
          "(2, 6)"
        ],
        "answer": 0,
        "why": "2x + x + 4 = 13, so 3x = 9, x = 3 and y = 7."
      },
      {
        "q": "2 coconuts and 3 pineapples cost Rs 190; 2 coconuts and 1 pineapple cost Rs 110. What does a pineapple cost?",
        "options": [
          "Rs 35",
          "Rs 40",
          "Rs 80",
          "Rs 25"
        ],
        "answer": 1,
        "why": "Subtract: 2 pineapples cost Rs 80, so one costs Rs 40."
      }
    ],
    "written": {
      "prompt": "For a school trip, 4 adult tickets and 10 child tickets cost Rs 1 900. Another group paid Rs 1 040 for 2 adult tickets and 6 child tickets. Form two equations and solve them to find the price of each ticket. Show your check.",
      "outline": "Let a = adult price, c = child price. 4a + 10c = 1 900; 2a + 6c = 1 040. Double the second: 4a + 12c = 2 080. Subtract the first: 2c = 180, c = Rs 90. Then 2a + 540 = 1 040, 2a = 500, a = Rs 250. Check: 4(250) + 10(90) = 1 000 + 900 = 1 900 ✓. Answer in words with units."
    },
    "cards": [
      [
        "Elimination rule for signs",
        "Same signs subtract, different signs add."
      ],
      [
        "When is substitution easiest?",
        "When one equation already gives y = … or x = …"
      ],
      [
        "Parallel lines as simultaneous equations?",
        "No solution: they never meet."
      ],
      [
        "Neither coefficient matches: what do you do?",
        "Multiply both equations to make one pair equal (use the LCM)."
      ],
      [
        "Rewrite y = 7 − 2x for elimination",
        "2x + y = 7."
      ],
      [
        "Line meets curve: method?",
        "Substitute the line into the curve and solve the quadratic."
      ]
    ],
    "practice": [
      {
        "prompt": "Solve the simultaneous equations 4x + y = 17 and 2x + y = 9. Show your check.",
        "outline": "Subtract: 2x = 8, so x = 4. Substitute: 2(4) + y = 9, y = 1. Check in the first: 16 + 1 = 17 ✓. 1 mark method, 1 mark x, 1 mark y, 1 mark check."
      },
      {
        "prompt": "A shop in Quatre Bornes sells T-shirts at Rs x each and caps at Rs y each. 3 T-shirts and 2 caps cost Rs 1 550. 2 T-shirts and 5 caps cost Rs 1 675. (a) Write two equations. (b) Solve them to find the price of each item. (c) How much would 4 T-shirts and 4 caps cost?",
        "outline": "(a) 3x + 2y = 1 550; 2x + 5y = 1 675. (b) First × 2: 6x + 4y = 3 100; second × 3: 6x + 15y = 5 025; subtract: 11y = 1 925, y = 175; 3x + 350 = 1 550, 3x = 1 200, x = 400. Check: 800 + 875 = 1 675 ✓. T-shirt Rs 400, cap Rs 175. (c) 4 × 400 + 4 × 175 = 1 600 + 700 = Rs 2 300."
      }
    ]
  },
  {
    "id": "quadratic-expressions",
    "grade": 9,
    "title": "Quadratic expressions and factorising",
    "summary": "Expanding two brackets, factorising quadratics and the difference of two squares, and solving simple quadratic equations.",
    "sections": [
      {
        "title": "Expanding brackets",
        "body": "A **quadratic expression** has x² as its highest power, for example x² + 5x + 6.\n\nTo **expand** two brackets, multiply every term in the first by every term in the second (**FOIL**: First, Outer, Inner, Last).\n\n- (x + 3)(x + 5) = x² + 5x + 3x + 15 = **x² + 8x + 15**\n- (x − 4)(x + 2) = x² + 2x − 4x − 8 = **x² − 2x − 8**\n- (2x + 1)(x − 3) = 2x² − 6x + x − 3 = **2x² − 5x − 3**\n- (x + 5)² = (x + 5)(x + 5) = **x² + 10x + 25** (not x² + 25!)\n\n**Pattern:** (x + a)(x + b) = x² + (a + b)x + ab. The middle number is the **sum**, the last number is the **product**.\n\n**Special results:**\n- (a + b)² = a² + 2ab + b²\n- (a − b)² = a² − 2ab + b²\n- (a + b)(a − b) = a² − b²"
      },
      {
        "title": "Factorising and solving",
        "body": "**Factorising** is the reverse of expanding. Always look for a **common factor** first.\n\n- 6x² + 9x = **3x(2x + 3)**\n\n**Trinomials x² + bx + c:** find two numbers that **multiply to c** and **add to b**.\n\n- x² + 7x + 12: 3 × 4 = 12, 3 + 4 = 7 → **(x + 3)(x + 4)**\n- x² − x − 12: −4 × 3 = −12, −4 + 3 = −1 → **(x − 4)(x + 3)**\n\n**Difference of two squares:** a² − b² = (a − b)(a + b).\n\n- x² − 49 = **(x − 7)(x + 7)**\n- 2x² − 18 = 2(x² − 9) = **2(x − 3)(x + 3)**\n\n**When the x² coefficient is not 1:** 2x² + 7x + 3 = **(2x + 1)(x + 3)**. Check by expanding: 2x² + 6x + x + 3 ✓.\n\n**Solving quadratic equations:** make one side 0, factorise, then set each bracket to 0.\n\n- x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → **x = 2 or x = 3**\n\nA quadratic equation usually has **two** solutions."
      },
      {
        "title": "Factorising when the x² coefficient is not 1",
        "body": "For **ax² + bx + c**, use the **\"ac method\"** (splitting the middle term):\n\n1. Multiply **a × c**.\n2. Find two numbers that **multiply to ac** and **add to b**.\n3. **Split** the middle term using those numbers.\n4. Factorise **in pairs**, then take out the common bracket.\n\n*Example:* 3x² + 10x + 8. Here ac = 3 × 8 = 24. Numbers: **6 and 4** (6 × 4 = 24, 6 + 4 = 10).\n\n- 3x² + 6x + 4x + 8\n- = 3x(x + 2) + 4(x + 2)\n- = **(3x + 4)(x + 2)**\n\n*Example with negatives:* 2x² − x − 15. ac = −30. Numbers: **−6 and 5** (product −30, sum −1).\n\n- 2x² − 6x + 5x − 15 = 2x(x − 3) + 5(x − 3) = **(2x + 5)(x − 3)**\n\n**Sign clues** for x² + bx + c:\n\n| c | b | Signs in the brackets |\n|---|---|---|\n| positive | positive | both + |\n| positive | negative | both − |\n| negative | either | one +, one − |\n\n**Factorise completely:** take out the common factor first, then look again. 3x² − 12 = 3(x² − 4) = **3(x − 2)(x + 2)**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Expand (3x − 2)(2x + 5).**\n\n- First: 3x × 2x = 6x²; Outer: 3x × 5 = 15x; Inner: −2 × 2x = −4x; Last: −2 × 5 = −10.\n- **6x² + 11x − 10**.\n\n**Example 2: Solve x² = 5x.**\n\n- Rearrange to 0: x² − 5x = 0.\n- Common factor: x(x − 5) = 0.\n- **x = 0 or x = 5**. (Do **not** divide by x: you would lose the solution x = 0.)\n\n**Example 3: Solve 2x² − x − 15 = 0.**\n\n- From above, (2x + 5)(x − 3) = 0.\n- 2x + 5 = 0 gives **x = −5/2 = −2.5**; x − 3 = 0 gives **x = 3**.\n- Check x = 3: 18 − 3 − 15 = 0 ✓.\n\n**Example 4: Problem solving.** The product of two consecutive whole numbers is 132. Find them.\n\n- Let the numbers be n and n + 1: n(n + 1) = 132, so n² + n − 132 = 0.\n- Two numbers multiplying to −132 and adding to 1: 12 and −11. (n + 12)(n − 11) = 0.\n- n = 11 or n = −12. Positive numbers: **11 and 12** (11 × 12 = 132 ✓). (−12 and −11 also work if negatives are allowed.)"
      },
      {
        "title": "Common mistakes",
        "body": "1. **(x + 5)² = x² + 25.** Wrong! Write the brackets twice: (x + 5)(x + 5) = **x² + 10x + 25**.\n2. **Sign errors in the last term.** (x − 4)(x + 2): −4 × 2 = **−8**.\n3. **Forgetting the common factor.** 2x² − 18 is 2(x − 3)(x + 3); stopping at 2(x² − 9) loses marks.\n4. **Solving without making one side 0.** x² + 3x = 10 must become x² + 3x − 10 = 0 before factorising.\n5. **Dividing by x.** This throws away the solution x = 0.\n6. **Keeping impossible answers.** A length cannot be negative; reject that solution and **say why**."
      },
      {
        "title": "Exam tips",
        "body": "- **Always expand your factorised answer** in your head to check it.\n- \"Factorise **completely**\" means a common factor is hiding: look for it first.\n- \"Show that…\" questions: start from the information and reach the given equation **exactly**, line by line.\n- Give both solutions of a quadratic unless the context rules one out.\n- In area problems, write the area as length × width **before** expanding."
      }
    ],
    "facts": [
      {
        "name": "Expanding (x + a)(x + b)",
        "note": "x² + (a + b)x + ab."
      },
      {
        "name": "Factorising x² + bx + c",
        "note": "Find two numbers that multiply to c and add to b."
      },
      {
        "name": "Difference of two squares",
        "note": "a² − b² = (a − b)(a + b)."
      },
      {
        "name": "Perfect square",
        "note": "(a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²."
      },
      {
        "name": "Solving by factorising",
        "note": "Set to 0, factorise, then each bracket = 0."
      },
      {
        "name": "ac method",
        "note": "For ax² + bx + c, find two numbers that multiply to ac and add to b, split the middle term and factorise in pairs."
      },
      {
        "name": "Zero product rule",
        "note": "If A × B = 0, then A = 0 or B = 0; this is why we set each bracket to 0."
      },
      {
        "name": "Factorise completely",
        "note": "Take out the highest common factor first, then factorise what is left."
      }
    ],
    "quiz": [
      {
        "q": "Expand (x + 2)(x + 6).",
        "options": [
          "x² + 8x + 12",
          "x² + 12x + 8",
          "x² + 8x + 8",
          "2x + 8"
        ],
        "answer": 0,
        "why": "x² + 6x + 2x + 12 = x² + 8x + 12."
      },
      {
        "q": "Factorise x² − 9x + 20.",
        "options": [
          "(x + 4)(x + 5)",
          "(x − 2)(x − 10)",
          "(x − 4)(x − 5)",
          "(x − 4)(x + 5)"
        ],
        "answer": 2,
        "why": "−4 × −5 = 20 and −4 + (−5) = −9."
      },
      {
        "q": "Factorise x² − 64.",
        "options": [
          "(x − 8)²",
          "(x − 8)(x + 8)",
          "(x − 32)(x + 32)",
          "x(x − 64)"
        ],
        "answer": 1,
        "why": "Difference of two squares: x² − 8²."
      },
      {
        "q": "Solve x² + x − 6 = 0.",
        "options": [
          "x = 3 or x = −2",
          "x = 6 or x = −1",
          "x = −6 or x = 1",
          "x = 2 or x = −3"
        ],
        "answer": 3,
        "why": "(x + 3)(x − 2) = 0, so x = −3 or x = 2."
      },
      {
        "q": "Expand (x − 3)².",
        "options": [
          "x² − 9",
          "x² + 9",
          "x² − 6x + 9",
          "x² − 3x + 9"
        ],
        "answer": 2,
        "why": "(x − 3)(x − 3) = x² − 3x − 3x + 9 = x² − 6x + 9."
      },
      {
        "q": "Factorise 4x² − 25.",
        "options": [
          "(4x − 5)(x + 5)",
          "(2x − 5)²",
          "(4x − 25)(x + 1)",
          "(2x − 5)(2x + 5)"
        ],
        "answer": 3,
        "why": "It is a difference of two squares: (2x)² − 5²."
      },
      {
        "q": "Solve x² − 4x = 0.",
        "options": [
          "x = 0 or x = 4",
          "x = 4 only",
          "x = 2 or x = −2",
          "x = −4 or x = 0"
        ],
        "answer": 0,
        "why": "x(x − 4) = 0, so x = 0 or x = 4."
      },
      {
        "q": "Factorise 2x² + 5x + 3.",
        "options": [
          "(2x + 1)(x + 3)",
          "(2x + 3)(x + 1)",
          "(2x + 5)(x + 3)",
          "(x + 3)(x + 1)"
        ],
        "answer": 1,
        "why": "ac = 6: 3 and 2 split 5x, giving 2x(x + 1) + 3(x + 1) = (2x + 3)(x + 1)."
      },
      {
        "q": "What is the first step in solving x² + 3x = 10?",
        "options": [
          "Divide by x",
          "Take the square root of both sides",
          "Rearrange to x² + 3x − 10 = 0",
          "Add 3x to both sides"
        ],
        "answer": 2,
        "why": "You must have 0 on one side before factorising."
      },
      {
        "q": "The product of two consecutive positive whole numbers is 72. What is the smaller one?",
        "options": [
          "6",
          "9",
          "7",
          "8"
        ],
        "answer": 3,
        "why": "n(n + 1) = 72 gives (n + 9)(n − 8) = 0, so n = 8 (8 × 9 = 72)."
      }
    ],
    "written": {
      "prompt": "(a) Expand and simplify (x + 4)(x − 3) − (x − 2)². (b) Factorise completely 2x² − 18. (c) A rectangle has length (x + 5) cm and width x cm. Its area is 84 cm². Show that x² + 5x − 84 = 0, solve it, and state the length and width.",
      "outline": "(a) x² + x − 12 − (x² − 4x + 4) = 5x − 16. (b) 2(x² − 9) = 2(x − 3)(x + 3). (c) x(x + 5) = 84 → x² + 5x − 84 = 0 → (x + 12)(x − 7) = 0 → x = 7 or x = −12; a length cannot be negative, so x = 7: width 7 cm, length 12 cm. Check 7 × 12 = 84 ✓."
    },
    "cards": [
      [
        "(a + b)(a − b) = ?",
        "a² − b²."
      ],
      [
        "Factorise x² + 7x + 12",
        "(x + 3)(x + 4)."
      ],
      [
        "First step in any factorising",
        "Take out a common factor."
      ],
      [
        "(x + 5)² expanded",
        "x² + 10x + 25."
      ],
      [
        "ac method: what two numbers do you look for?",
        "Two numbers that multiply to ac and add to b."
      ],
      [
        "Why not divide x² = 5x by x?",
        "You would lose the solution x = 0."
      ],
      [
        "Zero product rule",
        "If AB = 0, then A = 0 or B = 0."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Expand and simplify (x + 7)(x − 2). (b) Factorise x² − 10x + 21. (c) Hence solve x² − 10x + 21 = 0.",
        "outline": "(a) x² − 2x + 7x − 14 = x² + 5x − 14. (b) Two numbers multiplying to 21 and adding to −10: −3 and −7, so (x − 3)(x − 7). (c) x = 3 or x = 7. 2 + 2 + 1 marks."
      },
      {
        "prompt": "(a) The length of a rectangular vegetable plot is 4 m more than its width, w m. Its area is 96 m². Form and solve an equation to find its dimensions. (b) Factorise 3x² − 11x − 4 and hence solve 3x² − 11x − 4 = 0. (c) Show that (n + 1)² − n² is always an odd number when n is a whole number.",
        "outline": "(a) w(w + 4) = 96 → w² + 4w − 96 = 0 → (w + 12)(w − 8) = 0 → w = 8 (w = −12 rejected, length cannot be negative); width 8 m, length 12 m; check 8 × 12 = 96 ✓. (b) ac = −12; −12 and 1; 3x² − 12x + x − 4 = 3x(x − 4) + 1(x − 4) = (3x + 1)(x − 4); x = 4 or x = −1/3. (c) n² + 2n + 1 − n² = 2n + 1; 2n is even, so 2n + 1 is odd."
      }
    ]
  },
  {
    "id": "formulae",
    "grade": 9,
    "title": "Changing the subject of a formula",
    "summary": "Rearranging formulae with inverse operations, including powers, roots and the subject appearing twice.",
    "sections": [
      {
        "title": "Using inverse operations",
        "body": "The **subject** of a formula is the letter on its own on one side. In v = u + at, v is the subject.\n\nTo **change the subject**, do the same thing to both sides, undoing operations in **reverse order** with **inverse operations** (+ and −, × and ÷, square and square root).\n\n*Example 1:* make t the subject of v = u + at.\n- Subtract u: v − u = at\n- Divide by a: **t = (v − u)/a**\n\n*Example 2:* make l the subject of P = 2(l + w).\n- Divide by 2: P/2 = l + w\n- Subtract w: **l = P/2 − w**\n\n*Example 3:* make C the subject of F = 9C/5 + 32.\n- Subtract 32: F − 32 = 9C/5\n- Multiply by 5: 5(F − 32) = 9C\n- Divide by 9: **C = 5(F − 32)/9**\n\nIf F = 95 °F, then C = 5 × 63 ÷ 9 = **35 °C**, a hot afternoon in Port Louis."
      },
      {
        "title": "Powers, roots and the subject twice",
        "body": "**Squares and roots:** undo a square with a square root, and a square root by squaring.\n\n- A = πr² → r² = A/π → **r = √(A/π)**\n- k = √(t/3) → k² = t/3 → **t = 3k²**\n- v² = u² + 2as → v² − u² = 2as → **a = (v² − u²)/(2s)**\n\n**Subject appears twice:** collect the terms with the subject on one side, then **factorise**.\n\n*Example:* make x the subject of ax + b = cx + d.\n- Collect x terms: ax − cx = d − b\n- Factorise: x(a − c) = d − b\n- Divide: **x = (d − b)/(a − c)**\n\n**Fractions:** multiply both sides by the denominator first.\n\n*Example:* s = (u + v)t/2, make v the subject.\n- Multiply by 2: 2s = (u + v)t\n- Divide by t: 2s/t = u + v\n- **v = 2s/t − u**\n\n**Tip:** check by substituting numbers into both versions; they should give the same result."
      },
      {
        "title": "Substituting into formulae",
        "body": "**Substitution** means replacing letters with numbers, then working out the value using the correct **order of operations** (BIDMAS: Brackets, Indices, Division and Multiplication, Addition and Subtraction).\n\n*Example:* v² = u² + 2as with u = 3, a = 2, s = 4.\n- v² = 9 + 2 × 2 × 4 = 9 + 16 = 25, so **v = 5** (taking the positive root for a speed).\n\n*Example with negatives:* y = 3x² − 2x when x = −2.\n- 3 × (−2)² − 2 × (−2) = 3 × 4 + 4 = **16**. Square the **−2 in brackets** first.\n\n**Rearrange first or substitute first?**\n- If you need one answer, it is often easier to **substitute first**, then solve the equation.\n- If you need many answers, or the question asks for a new formula, **rearrange first**.\n\n*Example:* A = ½(a + b)h. Find h when A = 40, a = 6, b = 10.\n- Substitute: 40 = ½ × 16 × h = 8h, so **h = 5**.\n\n**Formulae from words:** a taxi in Grand Baie charges Rs 150 plus Rs 12 per km. **C = 150 + 12n**, where C is the cost in rupees and n the distance in km."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Make r the subject of V = (4/3)πr³.**\n\n1. Multiply by 3: 3V = 4πr³.\n2. Divide by 4π: r³ = 3V/(4π).\n3. Cube root: **r = ∛(3V/(4π))**.\n\n**Example 2: Subject appears twice.** Make x the subject of y = (x + 3)/(x − 2).\n\n1. Multiply by (x − 2): y(x − 2) = x + 3, so yx − 2y = x + 3.\n2. Collect x terms on the left: yx − x = 3 + 2y.\n3. Factorise: x(y − 1) = 2y + 3.\n4. Divide: **x = (2y + 3)/(y − 1)**.\n5. Check with x = 4: y = 7/2 = 3.5; new formula gives (7 + 3)/2.5 = 4 ✓.\n\n**Example 3: A pendulum.** Make L the subject of T = 2π√(L/g).\n\n1. Divide by 2π: T/(2π) = √(L/g).\n2. Square: T²/(4π²) = L/g.\n3. Multiply by g: **L = gT²/(4π²)**.\n\n**Example 4: Taxi fare.** Using C = 150 + 12n, how far can you go for Rs 390?\n\n- n = (C − 150)/12 = (390 − 150)/12 = 240/12 = **20 km**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Undoing in the wrong order.** In F = 9C/5 + 32, subtract 32 **before** dealing with the fraction.\n2. **Dividing only one term.** From 2s = (u + v)t, dividing by t gives 2s/t = u + v; do not write 2s = u + v/t.\n3. **Square-rooting term by term.** √(a² + b²) is **not** a + b.\n4. **Forgetting to factorise** when the subject appears twice: you cannot divide until x appears once.\n5. **Sign slips when moving terms.** Moving +2y across makes it **−2y**; do the same to both sides and write each step.\n6. **Squaring negatives without brackets.** (−3)² = 9, but −3² on many calculators gives −9."
      },
      {
        "title": "Exam tips",
        "body": "- Write **one operation per line**, saying what you did (\"÷ 4π\").\n- **Check** your new formula with simple numbers: put values into the old formula, then see whether the new one gives back what you started with.\n- When the subject is under a square root, **isolate the root first**, then square.\n- Leave answers in simplest form: write **(2y + 3)/(y − 1)** rather than (−2y − 3)/(1 − y) (both are correct, but the first is neater)."
      }
    ],
    "facts": [
      {
        "name": "Subject",
        "note": "The letter on its own on one side of a formula."
      },
      {
        "name": "Inverse operations",
        "note": "+ undoes −, × undoes ÷, square root undoes square."
      },
      {
        "name": "Subject appearing twice",
        "note": "Collect those terms on one side, factorise, then divide."
      },
      {
        "name": "Order of undoing",
        "note": "Undo operations in the reverse order to how they were applied."
      },
      {
        "name": "Substitution",
        "note": "Replace each letter with its value and follow BIDMAS; put negative numbers in brackets."
      },
      {
        "name": "Root before or after",
        "note": "To remove a square root, isolate it then square both sides; to remove a square, take the square root."
      },
      {
        "name": "Taxi-type formula",
        "note": "Cost = fixed charge + rate × quantity, e.g. C = 150 + 12n, so n = (C − 150)/12."
      }
    ],
    "quiz": [
      {
        "q": "Make x the subject of y = 3x − 7.",
        "options": [
          "x = (y + 7)/3",
          "x = (y − 7)/3",
          "x = 3y + 7",
          "x = y/3 − 7"
        ],
        "answer": 0,
        "why": "Add 7: y + 7 = 3x; divide by 3."
      },
      {
        "q": "Make r the subject of C = 2πr.",
        "options": [
          "r = 2πC",
          "r = C − 2π",
          "r = C/(2π)",
          "r = 2π/C"
        ],
        "answer": 2,
        "why": "Divide both sides by 2π."
      },
      {
        "q": "Make a the subject of v² = u² + 2as.",
        "options": [
          "a = v² − u² − 2s",
          "a = 2s(v² − u²)",
          "a = (v − u)/(2s)",
          "a = (v² − u²)/(2s)"
        ],
        "answer": 3,
        "why": "Subtract u², then divide by 2s."
      },
      {
        "q": "Make t the subject of k = √(t/3).",
        "options": [
          "t = √(3k)",
          "t = 3k²",
          "t = k²/3",
          "t = 9k"
        ],
        "answer": 1,
        "why": "Square: k² = t/3, then multiply by 3."
      },
      {
        "q": "Make x the subject of y = mx + c.",
        "options": [
          "x = (y − c)/m",
          "x = y/m − c",
          "x = (y + c)/m",
          "x = m(y − c)"
        ],
        "answer": 0,
        "why": "Subtract c, then divide by m."
      },
      {
        "q": "Make r the subject of V = πr²h.",
        "options": [
          "r = V/(πh)²",
          "r = √(V/(πh))",
          "r = √V/πh",
          "r = V − πh"
        ],
        "answer": 1,
        "why": "Divide by πh to get r², then square-root."
      },
      {
        "q": "Make u the subject of v = u + at.",
        "options": [
          "u = v + at",
          "u = at − v",
          "u = v − at",
          "u = v/at"
        ],
        "answer": 2,
        "why": "Subtract at from both sides."
      },
      {
        "q": "Make x the subject of p = (x − 4)/3.",
        "options": [
          "x = p/3 + 4",
          "x = 3p − 4",
          "x = (p + 4)/3",
          "x = 3p + 4"
        ],
        "answer": 3,
        "why": "Multiply by 3: 3p = x − 4, then add 4."
      },
      {
        "q": "C = 150 + 12n. Find n when C = 450.",
        "options": [
          "25",
          "50",
          "37.5",
          "12"
        ],
        "answer": 0,
        "why": "450 − 150 = 300 and 300 ÷ 12 = 25."
      },
      {
        "q": "Make x the subject of ax = bx + c.",
        "options": [
          "x = c/(a + b)",
          "x = c/(a − b)",
          "x = (c − b)/a",
          "x = c − a + b"
        ],
        "answer": 1,
        "why": "ax − bx = c, so x(a − b) = c and x = c/(a − b)."
      }
    ],
    "written": {
      "prompt": "(a) Make h the subject of V = ⅓πr²h. (b) Make x the subject of 5x − a = bx + 4. (c) Make v the subject of s = (u + v)t/2, then find v when s = 60, u = 4 and t = 6.",
      "outline": "(a) Multiply by 3: 3V = πr²h; divide: h = 3V/(πr²). (b) 5x − bx = 4 + a; x(5 − b) = a + 4; x = (a + 4)/(5 − b). (c) 2s = (u + v)t; 2s/t = u + v; v = 2s/t − u. Substitute: v = 120/6 − 4 = 20 − 4 = 16. Each step shown with the same operation on both sides."
    },
    "cards": [
      [
        "Make t the subject of v = u + at",
        "t = (v − u)/a."
      ],
      [
        "Make r the subject of A = πr²",
        "r = √(A/π)."
      ],
      [
        "Subject appears twice: key step?",
        "Collect terms, then factorise."
      ],
      [
        "Make r the subject of V = (4/3)πr³",
        "r = ∛(3V/(4π))."
      ],
      [
        "Substitute x = −2 into 3x²",
        "3 × (−2)² = 12."
      ],
      [
        "Make L the subject of T = 2π√(L/g)",
        "L = gT²/(4π²)."
      ]
    ],
    "practice": [
      {
        "prompt": "The perimeter of a rectangle is P = 2l + 2w. (a) Make w the subject. (b) Find w when P = 30 and l = 9.",
        "outline": "(a) P − 2l = 2w, so w = (P − 2l)/2 (or w = P/2 − l). (b) w = (30 − 18)/2 = 6. 2 + 1 marks."
      },
      {
        "prompt": "(a) Make x the subject of y = (2x + 1)/(x − 3), and find x when y = 3. (b) The time T seconds for a pendulum of length L m is T = 2π√(L/10). Make L the subject and find L when T = π.",
        "outline": "(a) y(x − 3) = 2x + 1 → yx − 3y = 2x + 1 → yx − 2x = 3y + 1 → x(y − 2) = 3y + 1 → x = (3y + 1)/(y − 2). When y = 3: x = 10/1 = 10; check (21)/(7) = 3 ✓. (b) T/(2π) = √(L/10) → T²/(4π²) = L/10 → L = 10T²/(4π²) = 5T²/(2π²). With T = π: L = 10π²/(4π²) = 2.5 m. Each step shown."
      }
    ]
  },
  {
    "id": "variation-g9",
    "grade": 9,
    "title": "Direct and inverse proportion",
    "summary": "Recognising direct and inverse proportion, writing formulas with a constant k, and solving problems with them.",
    "sections": [
      {
        "title": "Direct proportion",
        "body": "Two quantities are in **direct proportion** if, when one doubles, the other doubles. We write **y ∝ x**, which means **y = kx**, where k is the **constant of proportionality**.\n\nThe graph of y = kx is a **straight line through the origin**.\n\n*Unitary method:* 5 kg of rice costs Rs 225. 1 kg costs 225 ÷ 5 = Rs 45, so 8 kg costs 8 × 45 = **Rs 360**.\n\n*Using k:* y ∝ x and y = 12 when x = 4.\n1. Write y = kx.\n2. Substitute: 12 = 4k, so **k = 3**.\n3. Formula: **y = 3x**.\n4. When x = 10, y = **30**.\n\n**Other direct relationships:**\n- y ∝ x² means **y = kx²**. If y = 50 when x = 5, then 50 = 25k, k = 2, so y = 2x². When x = 3, y = 2 × 9 = **18**.\n- y ∝ √x means y = k√x.\n\nIn y ∝ x², doubling x makes y **four times** as big."
      },
      {
        "title": "Inverse proportion",
        "body": "Two quantities are in **inverse proportion** if, when one doubles, the other **halves**. We write **y ∝ 1/x**, so **y = k/x**, or **xy = k**.\n\n*Example:* 6 workers take 10 days to harvest a field. How long would 4 workers take?\n\nk = 6 × 10 = 60 worker-days. With 4 workers: 60 ÷ 4 = **15 days**.\n\nThe graph of y = k/x is a **curve** that gets closer to both axes but never touches them.\n\n**Inverse square:** y ∝ 1/x² means y = k/x². If y = 4 when x = 3, then 4 = k/9, so k = 36. When x = 6, y = 36/36 = **1**.\n\n**Quick test:**\n\n| Relationship | Check |\n|---|---|\n| Direct | y ÷ x is constant |\n| Inverse | x × y is constant |\n\n*Example:* speed and journey time for a fixed distance are inversely proportional. Metro Express trains running faster take less time."
      },
      {
        "title": "How changes in x affect y",
        "body": "Once you know the type of proportion, you can find the effect of a change **without finding k**.\n\n| Relationship | x is doubled | x is multiplied by 3 |\n|---|---|---|\n| y ∝ x | y × 2 | y × 3 |\n| y ∝ x² | y × 4 | y × 9 |\n| y ∝ x³ | y × 8 | y × 27 |\n| y ∝ √x | y × √2 ≈ 1.41 | y × √3 ≈ 1.73 |\n| y ∝ 1/x | y ÷ 2 | y ÷ 3 |\n| y ∝ 1/x² | y ÷ 4 | y ÷ 9 |\n\n**Percentage changes:** if y ∝ x² and x increases by 10%, then x is multiplied by 1.1, so y is multiplied by 1.1² = 1.21: an increase of **21%**.\n\n**Recognising proportion from a table:**\n- Find y ÷ x for each pair: if it is always the same, y ∝ x.\n- Find x × y for each pair: if it is always the same, y ∝ 1/x.\n- Try y ÷ x² or x² × y for square relationships.\n\n**Graphs:**\n- y = kx: straight line through the origin, gradient k.\n- y = kx²: a curve (half a parabola for positive x) through the origin.\n- y = k/x: a curve (hyperbola) that never touches the axes.\n\n**Real-life examples:** cost of fuel ∝ litres bought; area of a circle ∝ r²; time ∝ 1/speed for a fixed distance; brightness of a lamp falls with the square of the distance."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: A cube relationship.** y ∝ x³ and y = 16 when x = 2. Find y when x = 3.\n\n1. y = kx³. Substitute: 16 = k × 8, so **k = 2**.\n2. y = 2x³. When x = 3: y = 2 × 27 = **54**.\n\n**Example 2: Square root.** y ∝ √x and y = 12 when x = 9. Find x when y = 20.\n\n1. y = k√x: 12 = k × 3, so **k = 4**.\n2. 20 = 4√x, so √x = 5, **x = 25**.\n\n**Example 3: Inverse square.** The force F between two magnets is inversely proportional to the square of their distance d cm. F = 20 when d = 3. Find F when d = 6.\n\n1. F = k/d²: 20 = k/9, **k = 180**.\n2. F = 180/36 = **5**. (Distance doubled, force ÷ 4 ✓.)\n\n**Example 4: Which kind?**\n\n| x | 2 | 4 | 6 |\n|---|---|---|---|\n| y | 15 | 7.5 | 5 |\n\n- y ÷ x: 7.5, 1.875, 0.83… not constant.\n- x × y: 30, 30, 30 ✓. So **y ∝ 1/x** and **y = 30/x**.\n\n**Example 5: Shopping.** 3.5 kg of dholl costs Rs 157.50. How much does Rs 405 buy?\n\n- 1 kg costs 157.50 ÷ 3.5 = **Rs 45**. Rs 405 ÷ 45 = **9 kg**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Forgetting to square (or cube) when finding k.** For y ∝ x², use y = k**x²**: 50 = k × 25, not k × 5.\n2. **Treating inverse like direct.** More workers means **fewer** days. Ask: \"should the answer be bigger or smaller?\"\n3. **Writing y ∝ x as y = x + k.** Proportion always multiplies: **y = kx**.\n4. **Using the wrong pair to find k.** Use the pair of values given **together**.\n5. **Assuming any straight line is direct proportion.** It must pass through the **origin**: y = 2x + 3 is not.\n6. **Rounding k early.** Keep k exact (as a fraction if needed) until the end."
      },
      {
        "title": "Exam tips",
        "body": "Follow the same four steps every time:\n1. Write the **proportion statement** (y ∝ x²).\n2. Write the **equation with k** (y = kx²).\n3. **Substitute** the known pair to find k, and write the **formula** (y = 2x²).\n4. **Use** the formula to answer the question.\n\nQuestions often say \"**find a formula for y in terms of x**\": the formula with the value of k is worth a mark on its own."
      }
    ],
    "facts": [
      {
        "name": "Direct proportion",
        "note": "y ∝ x means y = kx; graph is a straight line through the origin."
      },
      {
        "name": "Inverse proportion",
        "note": "y ∝ 1/x means y = k/x, so xy is constant."
      },
      {
        "name": "Constant of proportionality",
        "note": "k, found by substituting one known pair of values."
      },
      {
        "name": "Square relationships",
        "note": "y ∝ x² gives y = kx²; y ∝ 1/x² gives y = k/x²."
      },
      {
        "name": "Effect of changes",
        "note": "If y ∝ xⁿ and x is multiplied by m, then y is multiplied by mⁿ; if y ∝ 1/xⁿ, y is divided by mⁿ."
      },
      {
        "name": "Recognising proportion",
        "note": "Direct: y ÷ x constant. Inverse: x × y constant."
      },
      {
        "name": "Four-step method",
        "note": "Statement, equation with k, find k, use the formula."
      }
    ],
    "quiz": [
      {
        "q": "y ∝ x and y = 18 when x = 6. Find y when x = 10.",
        "options": [
          "24",
          "30",
          "60",
          "16"
        ],
        "answer": 1,
        "why": "k = 3, so y = 3 × 10 = 30."
      },
      {
        "q": "5 taps fill a tank in 12 hours. How long would 3 taps take?",
        "options": [
          "7.2 hours",
          "10 hours",
          "36 hours",
          "20 hours"
        ],
        "answer": 3,
        "why": "Inverse: 5 × 12 = 60 tap-hours; 60 ÷ 3 = 20."
      },
      {
        "q": "y ∝ x² and y = 12 when x = 2. Find y when x = 4.",
        "options": [
          "48",
          "24",
          "96",
          "36"
        ],
        "answer": 0,
        "why": "12 = 4k, k = 3; y = 3 × 16 = 48."
      },
      {
        "q": "Which graph shows direct proportion?",
        "options": [
          "A curve that never touches the axes",
          "A horizontal line",
          "A straight line through the origin",
          "A straight line crossing the y-axis at 5"
        ],
        "answer": 2,
        "why": "y = kx passes through (0, 0)."
      },
      {
        "q": "y ∝ 1/x and y = 8 when x = 3. Find y when x = 12.",
        "options": [
          "32",
          "6",
          "2",
          "0.5"
        ],
        "answer": 2,
        "why": "k = 8 × 3 = 24, so y = 24 ÷ 12 = 2."
      },
      {
        "q": "y ∝ x³ and y = 16 when x = 2. Find y when x = 3.",
        "options": [
          "24",
          "36",
          "27",
          "54"
        ],
        "answer": 3,
        "why": "k = 16 ÷ 8 = 2, so y = 2 × 27 = 54."
      },
      {
        "q": "y ∝ √x and y = 12 when x = 9. Find y when x = 25.",
        "options": [
          "20",
          "15",
          "100",
          "36"
        ],
        "answer": 0,
        "why": "k = 12 ÷ 3 = 4, so y = 4 × 5 = 20."
      },
      {
        "q": "y ∝ 1/x². If x is doubled, y is…",
        "options": [
          "doubled",
          "divided by 4",
          "halved",
          "multiplied by 4"
        ],
        "answer": 1,
        "why": "y is divided by 2² = 4."
      },
      {
        "q": "Which table shows inverse proportion?",
        "options": [
          "x: 1, 2, 3; y: 4, 8, 12",
          "x: 1, 2, 3; y: 5, 6, 7",
          "x: 2, 4, 6; y: 15, 7.5, 5",
          "x: 1, 2, 4; y: 1, 4, 16"
        ],
        "answer": 2,
        "why": "x × y = 30 every time."
      },
      {
        "q": "y ∝ x². If x increases by 10%, y increases by…",
        "options": [
          "10%",
          "20%",
          "1%",
          "21%"
        ],
        "answer": 3,
        "why": "1.1² = 1.21, an increase of 21%."
      }
    ],
    "written": {
      "prompt": "The time t minutes for a journey is inversely proportional to the average speed v km/h. At 40 km/h the journey takes 36 minutes. (a) Find a formula for t in terms of v. (b) Find the time at 48 km/h. (c) What speed is needed to do the journey in 24 minutes?",
      "outline": "(a) t = k/v; 36 = k/40, k = 1 440; t = 1 440/v. (b) t = 1 440 ÷ 48 = 30 minutes. (c) 24 = 1 440/v, v = 1 440 ÷ 24 = 60 km/h. Working shown; k found correctly; units given."
    },
    "cards": [
      [
        "y ∝ x as a formula",
        "y = kx."
      ],
      [
        "Inverse proportion: what stays constant?",
        "The product x × y."
      ],
      [
        "y ∝ x²: x doubles, y…?",
        "Multiplies by 4."
      ],
      [
        "y ∝ x³: x doubles, y…?",
        "Is multiplied by 8."
      ],
      [
        "Test for inverse proportion in a table",
        "x × y is the same for every pair."
      ],
      [
        "Is y = 2x + 3 direct proportion?",
        "No: the line does not pass through the origin."
      ]
    ],
    "practice": [
      {
        "prompt": "8 m of fabric costs Rs 1 200. (a) Find the cost of 13 m. (b) How much fabric can be bought for Rs 2 250?",
        "outline": "Cost per metre = 1 200 ÷ 8 = Rs 150. (a) 13 × 150 = Rs 1 950. (b) 2 250 ÷ 150 = 15 m. 1 mark for unit cost, 1 each for (a) and (b)."
      },
      {
        "prompt": "(a) The distance d m that a stone falls is directly proportional to the square of the time t s. It falls 45 m in 3 s. Find a formula for d, the distance fallen in 4 s, and the time to fall 125 m. (b) The number of days N to dig a drain is inversely proportional to the number of workers w. 8 workers take 15 days. How many workers are needed to finish in 6 days?",
        "outline": "(a) d = kt²; 45 = 9k, k = 5; d = 5t². t = 4: d = 80 m. d = 125: t² = 25, t = 5 s. (b) N = k/w; 15 = k/8, k = 120; 6 = 120/w, w = 20 workers. Formula with k stated earns its own mark."
      }
    ]
  },
  {
    "id": "pythagoras",
    "grade": 9,
    "title": "Angles, triangles and Pythagoras' theorem",
    "summary": "Angle facts, angles in polygons, and finding missing sides in right-angled triangles.",
    "sections": [
      {
        "title": "Angle facts",
        "body": "- Angles on a **straight line** add up to **180°**.\n- Angles **around a point** add up to **360°**.\n- **Vertically opposite** angles are equal.\n- Angles in a **triangle** add up to **180°**; in a **quadrilateral**, **360°**.\n- With **parallel lines**, alternate angles are equal (Z shape) and corresponding angles are equal (F shape).\n\nSum of interior angles of a polygon with n sides: **(n − 2) × 180°**.\n\n**More angle facts:**\n- **Co-interior** angles between parallel lines (C or U shape) **add up to 180°**.\n- An **isosceles** triangle has two equal sides and two equal **base angles**.\n- The **exterior angle of a triangle** equals the **sum of the two interior opposite angles**.\n- The **exterior angles** of any polygon add up to **360°**.\n\n**Regular polygons** (all sides and angles equal):\n- Each exterior angle = **360° ÷ n**.\n- Each interior angle = **180° − exterior angle**.\n\n| Polygon | n | Interior sum | Each interior (regular) | Each exterior (regular) |\n|---|---|---|---|---|\n| Triangle | 3 | 180° | 60° | 120° |\n| Square | 4 | 360° | 90° | 90° |\n| Pentagon | 5 | 540° | 108° | 72° |\n| Hexagon | 6 | 720° | 120° | 60° |\n| Octagon | 8 | 1 080° | 135° | 45° |\n\n*Example:* a regular polygon has exterior angles of 24°. Number of sides = 360 ÷ 24 = **15**.\n\n**Always give reasons** using the correct names: \"alternate angles are equal\", \"angles on a straight line add to 180°\"."
      },
      {
        "title": "Pythagoras' theorem",
        "body": "In a **right-angled triangle**, the longest side (opposite the right angle) is the **hypotenuse**, c.\n\n**a² + b² = c²**\n\n**Finding the hypotenuse:** a = 6, b = 8. c² = 36 + 64 = 100, so **c = 10**.\n\n**Finding a shorter side:** c = 13, a = 5. b² = 169 − 25 = 144, so **b = 12**.\n\nAlways check: the hypotenuse must be the longest side.\n\n**The converse:** if a² + b² = c² for the three sides, the triangle **is** right-angled. 5, 12, 13: 25 + 144 = 169 ✓.\n\n**Pythagorean triples** (whole-number right triangles): 3-4-5, 5-12-13, 8-15-17, 7-24-25, and their multiples such as 6-8-10.\n\n**Distance between two points:** draw a right triangle under the line. The distance from (x₁, y₁) to (x₂, y₂) is **√((x₂ − x₁)² + (y₂ − y₁)²)**.\n\n**Non-exact answers:** leave as a square root or round sensibly. √50 ≈ 7.07, so give **7.07 cm (3 s.f.)** or **7.1 cm (1 d.p.)**.\n\n**Going further, 3D:** the longest diagonal of a cuboid l × w × h is **√(l² + w² + h²)**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Regular octagon.** Find each interior angle.\n\n- Exterior = 360° ÷ 8 = 45°, so interior = 180° − 45° = **135°**.\n- Check: interior sum = (8 − 2) × 180° = 1 080°, and 1 080° ÷ 8 = 135° ✓.\n\n**Example 2: Distance between points.** A(1, 2) and B(7, 10).\n\n- Across: 7 − 1 = 6; up: 10 − 2 = 8.\n- AB = √(6² + 8²) = √(36 + 64) = √100 = **10 units**.\n\n**Example 3: Isosceles triangle.** Sides 13 cm, 13 cm and base 10 cm. Find its height and area.\n\n- The height bisects the base: half-base = 5 cm.\n- h = √(13² − 5²) = √(169 − 25) = √144 = **12 cm**.\n- Area = ½ × 10 × 12 = **60 cm²**.\n\n**Example 4: TV screen.** A screen is 80 cm wide and 45 cm high. Find the diagonal.\n\n- d² = 80² + 45² = 6 400 + 2 025 = 8 425.\n- d = √8 425 ≈ **91.8 cm** (1 d.p.).\n\n**Example 5: Is it right-angled?** Sides 7, 24, 25. 7² + 24² = 49 + 576 = 625 = 25² ✓, so **yes**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Adding when finding a shorter side.** For a shorter side, **subtract**: b² = c² − a².\n2. **Forgetting the square root.** c² = 100 means c = **10**, not 100.\n3. **Using Pythagoras on a triangle without a right angle.** Check for the right-angle mark first.\n4. **Choosing the wrong hypotenuse.** It is **opposite the right angle** and always the **longest** side.\n5. **Rounding too early.** Keep the full value of c² and round only the final answer.\n6. **Angle answers with no reasons.** In geometry, each step needs a property name."
      },
      {
        "title": "Exam tips",
        "body": "- **Sketch** the triangle and label the hypotenuse c before any calculation.\n- Ask yourself: \"Am I finding the **longest** side (add) or a **shorter** side (subtract)?\"\n- Sense-check: the hypotenuse must be longer than each other side but shorter than their sum.\n- In multi-step problems (ladders, ramps, ships), write the units at every stage.\n- For polygon questions, the **exterior angle** route (360 ÷ n) is usually quickest."
      }
    ],
    "facts": [
      {
        "name": "Angles in a triangle",
        "note": "Add up to 180°."
      },
      {
        "name": "Interior angles of a polygon",
        "note": "(n − 2) × 180°."
      },
      {
        "name": "Pythagoras' theorem",
        "note": "In a right-angled triangle, a² + b² = c², where c is the hypotenuse."
      },
      {
        "name": "Exterior angles of a polygon",
        "note": "Add up to 360°; for a regular polygon each is 360° ÷ n."
      },
      {
        "name": "Converse of Pythagoras",
        "note": "If a² + b² = c², the triangle is right-angled."
      },
      {
        "name": "Distance between two points",
        "note": "√((x₂ − x₁)² + (y₂ − y₁)²)."
      },
      {
        "name": "Co-interior angles",
        "note": "Between parallel lines they add up to 180°."
      }
    ],
    "quiz": [
      {
        "q": "Two angles of a triangle are 50° and 70°. The third is:",
        "options": [
          "50°",
          "60°",
          "70°",
          "80°"
        ],
        "answer": 1,
        "why": "180 − 50 − 70 = 60."
      },
      {
        "q": "Sum of interior angles of a hexagon (6 sides):",
        "options": [
          "360°",
          "540°",
          "720°",
          "1080°"
        ],
        "answer": 2,
        "why": "(6 − 2) × 180 = 720°."
      },
      {
        "q": "Right-angled triangle with sides 3 and 4. Hypotenuse?",
        "options": [
          "5",
          "7",
          "12",
          "25"
        ],
        "answer": 0,
        "why": "9 + 16 = 25, √25 = 5."
      },
      {
        "q": "Hypotenuse 10, one side 6. Other side?",
        "options": [
          "4",
          "8",
          "16",
          "64"
        ],
        "answer": 1,
        "why": "100 − 36 = 64, √64 = 8."
      },
      {
        "q": "What is each exterior angle of a regular pentagon?",
        "options": [
          "72°",
          "108°",
          "60°",
          "540°"
        ],
        "answer": 0,
        "why": "360° ÷ 5 = 72°."
      },
      {
        "q": "What is the distance between (0, 0) and (5, 12)?",
        "options": [
          "17",
          "13",
          "7",
          "169"
        ],
        "answer": 1,
        "why": "√(25 + 144) = √169 = 13."
      },
      {
        "q": "Which set of sides makes a right-angled triangle?",
        "options": [
          "4, 5, 6",
          "5, 6, 7",
          "8, 15, 17",
          "6, 7, 9"
        ],
        "answer": 2,
        "why": "64 + 225 = 289 = 17²."
      },
      {
        "q": "Co-interior angles between parallel lines add up to…",
        "options": [
          "90°",
          "360°",
          "270°",
          "180°"
        ],
        "answer": 3,
        "why": "Co-interior (C-shape) angles are supplementary."
      },
      {
        "q": "What is each interior angle of a regular hexagon?",
        "options": [
          "120°",
          "60°",
          "720°",
          "135°"
        ],
        "answer": 0,
        "why": "Exterior = 60°, so interior = 180° − 60° = 120°."
      },
      {
        "q": "A square has side 5 cm. How long is its diagonal, to 1 decimal place?",
        "options": [
          "10.0 cm",
          "7.1 cm",
          "25.0 cm",
          "5.0 cm"
        ],
        "answer": 1,
        "why": "√(25 + 25) = √50 ≈ 7.07, so 7.1 cm."
      }
    ],
    "written": {
      "prompt": "A 5 m ladder leans against a wall. Its foot is 1.4 m from the wall. How high up the wall does it reach? Give your answer to 1 decimal place and show your working.",
      "outline": "Hypotenuse 5, base 1.4. h² = 25 − 1.96 = 23.04. h = 4.8 m. Pythagoras stated, working shown, units."
    },
    "cards": [
      [
        "Pythagoras' theorem",
        "a² + b² = c² (c is the hypotenuse)."
      ],
      [
        "Angles on a straight line",
        "Add up to 180°."
      ],
      [
        "Interior angles of a quadrilateral",
        "360°."
      ],
      [
        "Exterior angle of a regular polygon",
        "360° ÷ n."
      ],
      [
        "Four Pythagorean triples",
        "3-4-5, 5-12-13, 8-15-17, 7-24-25."
      ],
      [
        "Finding a shorter side",
        "Subtract: b² = c² − a²."
      ],
      [
        "Exterior angle of a triangle",
        "Equals the sum of the two interior opposite angles."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) An isosceles triangle has an angle of 40° between its two equal sides. Find the other two angles, giving a reason. (b) A right-angled triangle has shorter sides 9 cm and 40 cm. Find the hypotenuse.",
        "outline": "(a) Base angles are equal (isosceles): (180° − 40°) ÷ 2 = 70° each; angles in a triangle add to 180°. (b) c² = 81 + 1 600 = 1 681, c = 41 cm. 2 + 2 marks."
      },
      {
        "prompt": "(a) A boat leaves Port Louis and sails 12 km due north, then 9 km due east. How far is it from Port Louis? (b) Each interior angle of a regular polygon is 156°. How many sides does it have? (c) A box is a cuboid 12 cm by 4 cm by 3 cm. Find the length of the longest pencil that fits inside it.",
        "outline": "(a) √(12² + 9²) = √(144 + 81) = √225 = 15 km. (b) Exterior = 180° − 156° = 24°; n = 360 ÷ 24 = 15 sides. (c) Base diagonal² = 12² + 4² = 160; space diagonal = √(160 + 3²) = √169 = 13 cm. Working and units shown."
      }
    ]
  },
  {
    "id": "similarity",
    "grade": 9,
    "title": "Similar shapes and scale drawings",
    "summary": "Recognising similar shapes, using scale factors to find lengths and areas, and working with scale drawings and maps.",
    "sections": [
      {
        "title": "Similar shapes",
        "body": "Two shapes are **similar** if one is an **enlargement** of the other: corresponding **angles are equal** and corresponding **sides are in the same ratio**.\n\nThe **scale factor** k = new length ÷ original length.\n\n*Example:* a triangle has sides 4, 6, 8 cm; another has 6, 9, 12 cm. Ratios: 6/4 = 9/6 = 12/8 = **1.5**, so they are similar with k = 1.5.\n\n**Similar triangles:** two triangles are similar if **two pairs of angles are equal** (then the third pair must be too).\n\n*Finding a missing side:* a small triangle has base 5 cm and height 3 cm. A similar large triangle has base 15 cm. k = 15 ÷ 5 = 3, so its height is 3 × 3 = **9 cm**.\n\n*Shadows:* a 1.5 m stick casts a 2 m shadow. At the same time a tree casts a 12 m shadow. The sun's rays make similar triangles: k = 12 ÷ 2 = 6, so the tree is 1.5 × 6 = **9 m** tall.\n\n**Areas:** if lengths are multiplied by k, **areas are multiplied by k²**. A scale factor of 3 makes an area 9 times bigger."
      },
      {
        "title": "Scale drawings and maps",
        "body": "A **scale drawing** is an accurate drawing where every length is multiplied by the same scale.\n\nA scale **1 : n** means 1 unit on the drawing is n units in real life.\n\n*House plan at 1 : 100:* a room is 7.5 cm long on the plan → 7.5 × 100 = 750 cm = **7.5 m**.\n\n*Map at 1 : 50 000:* two villages are 3 cm apart → 3 × 50 000 = 150 000 cm = **1.5 km**.\n\n*Real to drawing:* a garden 12 m long drawn at 1 : 200 → 1 200 cm ÷ 200 = **6 cm**.\n\n**Unit reminders:** 100 cm = 1 m; 1 000 m = 1 km; so 100 000 cm = 1 km.\n\n**Steps for scale problems:**\n1. Write the scale as 1 : n.\n2. Multiply (drawing → real) or divide (real → drawing) by n.\n3. Convert units at the end.\n\n**Bearings and scale drawings:** a boat sails 4 km on a bearing of 060° from Grand Baie. At 1 : 100 000, draw a line of 4 cm at 60° clockwise from north."
      },
      {
        "title": "Lengths, areas and volumes of similar shapes",
        "body": "If two shapes are similar with **length** scale factor **k**:\n\n| Measure | Multiplied by |\n|---|---|\n| Lengths (sides, perimeters, heights) | **k** |\n| Areas (faces, surface area) | **k²** |\n| Volumes (capacity, and mass if made of the same material) | **k³** |\n\n*Example:* scale factor 2: lengths × 2, areas × 4, volumes × 8.\n\n**Working backwards:** if the areas are in the ratio 9 : 16, the lengths are in the ratio **√9 : √16 = 3 : 4**. If the volumes are in the ratio 8 : 27, the lengths are in the ratio **∛8 : ∛27 = 2 : 3**.\n\n**Similar triangles inside each other (the \"A\" shape):** if DE is parallel to BC in triangle ABC, with D on AB and E on AC, then triangle ADE is similar to triangle ABC (corresponding angles are equal). Compare **whole sides**: AD with **AB**, not with DB.\n\n**Map areas:** on a 1 : 50 000 map, 1 cm = 500 m = 0.5 km, so 1 cm² = 0.5 × 0.5 = **0.25 km²**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: The \"A\" shape.** In triangle ABC, DE ∥ BC with D on AB and E on AC. AD = 4 cm, AB = 10 cm, DE = 6 cm. Find BC.\n\n- Triangles ADE and ABC are similar (corresponding angles).\n- k = AB ÷ AD = 10 ÷ 4 = 2.5.\n- BC = 6 × 2.5 = **15 cm**.\n\n**Example 2: Area.** Two similar photos have widths 10 cm and 25 cm. The small one has area 60 cm². Find the area of the large one.\n\n- k = 25 ÷ 10 = 2.5, so area factor = 2.5² = 6.25.\n- Area = 60 × 6.25 = **375 cm²**.\n\n**Example 3: Volume.** Two similar bottles are 10 cm and 20 cm tall. The small one holds 250 ml. How much does the large one hold?\n\n- k = 2, volume factor = 2³ = 8. Capacity = 250 × 8 = **2 000 ml = 2 litres**.\n\n**Example 4: Map area.** A lake covers 4 cm² on a 1 : 50 000 map. What is its real area?\n\n- 1 cm² = 0.25 km², so 4 × 0.25 = **1 km²**.\n\n**Example 5: From area to length.** Two similar logos have areas 18 cm² and 50 cm². The small one is 6 cm wide. Find the width of the large one.\n\n- Area factor = 50 ÷ 18 = 25/9, so k = √(25/9) = 5/3.\n- Width = 6 × 5/3 = **10 cm**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Using k for areas.** If lengths are doubled, area is **× 4**, not × 2.\n2. **Matching the wrong sides.** Match sides opposite **equal angles**; redraw the triangles the same way round.\n3. **In the \"A\" shape, using DB instead of AB.** Compare the whole side of the big triangle with the side of the small one.\n4. **Dividing the wrong way.** k = **new ÷ original**; if the shape gets smaller, k is less than 1.\n5. **Forgetting unit conversions with scales.** Convert cm to m or km at the end; for areas, square the conversion too.\n6. **Assuming all rectangles are similar.** Only shapes with equal angles **and** sides in the same ratio are similar; any two squares or circles are, but not any two rectangles."
      },
      {
        "title": "Exam tips",
        "body": "- Write the **scale factor** clearly before using it: \"k = 15 ÷ 5 = 3\".\n- For triangles, state **why** they are similar: \"two pairs of equal angles (vertically opposite, alternate)\".\n- In area or volume questions, check whether you are given a **length**, **area** or **volume** ratio, and convert it to a length ratio first.\n- For scale drawings, measure carefully to the nearest **millimetre** and state the scale used."
      }
    ],
    "facts": [
      {
        "name": "Similar shapes",
        "note": "Equal corresponding angles and sides in the same ratio."
      },
      {
        "name": "Scale factor",
        "note": "k = new length ÷ original length."
      },
      {
        "name": "Area factor",
        "note": "If lengths scale by k, areas scale by k²."
      },
      {
        "name": "Similar triangles test",
        "note": "Two pairs of equal angles."
      },
      {
        "name": "Scale 1 : n",
        "note": "Real length = drawing length × n."
      },
      {
        "name": "Volume factor",
        "note": "If lengths scale by k, volumes (and capacities) scale by k³."
      },
      {
        "name": "Area to length ratio",
        "note": "Square-root an area ratio, or cube-root a volume ratio, to get the length ratio."
      },
      {
        "name": "Map area on 1 : 50 000",
        "note": "1 cm² on the map = 0.25 km² on the ground."
      }
    ],
    "quiz": [
      {
        "q": "A 4 cm × 6 cm rectangle is similar to one with width 10 cm. What is its length?",
        "options": [
          "12 cm",
          "15 cm",
          "8 cm",
          "24 cm"
        ],
        "answer": 1,
        "why": "k = 10 ÷ 4 = 2.5; 6 × 2.5 = 15 cm."
      },
      {
        "q": "On a 1 : 200 plan, a wall is 4.5 cm long. Real length?",
        "options": [
          "9 m",
          "90 m",
          "0.9 m",
          "45 m"
        ],
        "answer": 0,
        "why": "4.5 × 200 = 900 cm = 9 m."
      },
      {
        "q": "A shape of area 5 cm² is enlarged by scale factor 3. New area?",
        "options": [
          "15 cm²",
          "8 cm²",
          "45 cm²",
          "125 cm²"
        ],
        "answer": 2,
        "why": "Area factor is 3² = 9; 5 × 9 = 45."
      },
      {
        "q": "Which is enough to show that two triangles are similar?",
        "options": [
          "They have one equal side",
          "They have the same perimeter",
          "They are both drawn in pencil",
          "Two pairs of their angles are equal"
        ],
        "answer": 3,
        "why": "Equal angles mean one is an enlargement of the other."
      },
      {
        "q": "Two similar cylinders have length scale factor 2. The large volume is how many times the small?",
        "options": [
          "2",
          "4",
          "8",
          "6"
        ],
        "answer": 2,
        "why": "Volume factor = k³ = 2³ = 8."
      },
      {
        "q": "The areas of two similar shapes are in the ratio 9 : 25. What is the ratio of their lengths?",
        "options": [
          "9 : 25",
          "81 : 625",
          "4.5 : 12.5",
          "3 : 5"
        ],
        "answer": 3,
        "why": "Square-root the area ratio: √9 : √25 = 3 : 5."
      },
      {
        "q": "In triangle ABC, DE ∥ BC with AD = 3, AB = 9 and DE = 4. Find BC.",
        "options": [
          "12",
          "7",
          "36",
          "10"
        ],
        "answer": 0,
        "why": "k = 9 ÷ 3 = 3, so BC = 4 × 3 = 12."
      },
      {
        "q": "On a 1 : 50 000 map, a forest covers 8 cm². What is its real area?",
        "options": [
          "4 km²",
          "2 km²",
          "0.4 km²",
          "400 km²"
        ],
        "answer": 1,
        "why": "1 cm² = 0.25 km², so 8 × 0.25 = 2 km²."
      },
      {
        "q": "Which statement is always true?",
        "options": [
          "Any two rectangles are similar",
          "Any two triangles are similar",
          "Any two squares are similar",
          "Any two right-angled triangles are similar"
        ],
        "answer": 2,
        "why": "All squares have equal angles and sides in the same ratio."
      },
      {
        "q": "A model car is made to a scale of 1 : 20 and is 21 cm long. How long is the real car?",
        "options": [
          "42 m",
          "2.1 m",
          "0.42 m",
          "4.2 m"
        ],
        "answer": 3,
        "why": "21 × 20 = 420 cm = 4.2 m."
      }
    ],
    "written": {
      "prompt": "Kavi is 1.8 m tall and casts a shadow 2.4 m long. At the same time a lamp post casts a shadow 8 m long. (a) Explain why the two triangles formed are similar. (b) Find the height of the lamp post. (c) A model of the lamp post is made at a scale of 1 : 40. How tall is the model, in cm?",
      "outline": "(a) Both stand vertically on level ground (right angle) and the sun's rays hit at the same angle, so two pairs of angles are equal. (b) k = 8 ÷ 2.4 = 10/3; height = 1.8 × 10/3 = 6 m (or 1.8/2.4 = h/8, h = 6 m). (c) 6 m = 600 cm; 600 ÷ 40 = 15 cm."
    },
    "cards": [
      [
        "Scale factor 2: area multiplies by?",
        "4."
      ],
      [
        "1 : 50 000 map, 2 cm = ? km",
        "1 km."
      ],
      [
        "What makes two shapes similar?",
        "Equal angles and sides in the same ratio."
      ],
      [
        "Scale factor k: volumes multiply by?",
        "k³."
      ],
      [
        "Area ratio 4 : 9 → length ratio?",
        "2 : 3."
      ],
      [
        "1 : 50 000 map: 1 cm² = ?",
        "0.25 km²."
      ]
    ],
    "practice": [
      {
        "prompt": "Two triangles are similar. The smaller has sides 3 cm, 5 cm and 6 cm. The shortest side of the larger triangle is 7.5 cm. Find the scale factor and the other two sides of the larger triangle.",
        "outline": "k = 7.5 ÷ 3 = 2.5. Other sides: 5 × 2.5 = 12.5 cm; 6 × 2.5 = 15 cm. 1 mark for k, 1 mark each side."
      },
      {
        "prompt": "Two water tanks are mathematically similar. The small tank is 60 cm tall and the large tank is 90 cm tall. (a) Find the length scale factor. (b) The small tank has a surface area of 2 m². Find the surface area of the large tank. (c) The large tank holds 1 350 litres. How much does the small tank hold? (d) The large tank is drawn on a plan at a scale of 1 : 50. How tall is it on the plan?",
        "outline": "(a) k = 90 ÷ 60 = 1.5. (b) Area factor 1.5² = 2.25; 2 × 2.25 = 4.5 m². (c) Volume factor 1.5³ = 3.375; 1 350 ÷ 3.375 = 400 litres. (d) 90 ÷ 50 = 1.8 cm. Correct use of k, k² and k³ is essential."
      }
    ]
  },
  {
    "id": "trig-intro",
    "grade": 9,
    "title": "Introduction to trigonometry",
    "summary": "Labelling a right-angled triangle and using sine, cosine and tangent to find missing sides and angles.",
    "sections": [
      {
        "title": "SOH CAH TOA",
        "body": "**Trigonometry** links the angles and sides of a **right-angled triangle**.\n\nLabel the sides from the angle θ you are using:\n- **Hypotenuse (H)**: the longest side, opposite the right angle.\n- **Opposite (O)**: the side facing θ.\n- **Adjacent (A)**: the side next to θ that is not the hypotenuse.\n\n**The three ratios:**\n- **sin θ = O/H**\n- **cos θ = A/H**\n- **tan θ = O/A**\n\nRemember: **SOH CAH TOA**.\n\n**Useful exact values:**\n\n| θ | 30° | 45° | 60° |\n|---|---|---|---|\n| sin θ | 0.5 | ≈ 0.707 | ≈ 0.866 |\n| cos θ | ≈ 0.866 | ≈ 0.707 | 0.5 |\n| tan θ | ≈ 0.577 | 1 | ≈ 1.732 |\n\nSet your calculator to **degrees (D)** before using sin, cos and tan."
      },
      {
        "title": "Finding sides and angles",
        "body": "**Finding a side:**\n1. Label O, A, H.\n2. Choose the ratio that uses the side you know and the one you want.\n3. Rearrange and calculate.\n\n*Example 1:* angle 30°, hypotenuse 12 cm, find the opposite. sin 30° = O/12, so O = 12 × 0.5 = **6 cm**.\n\n*Example 2:* angle 40°, hypotenuse 10 cm, find the adjacent. A = 10 × cos 40° ≈ 10 × 0.766 = **7.66 cm**.\n\n**Finding an angle:** use the **inverse** function (sin⁻¹, cos⁻¹, tan⁻¹).\n\n*Example 3:* opposite 3 cm, hypotenuse 6 cm. sin θ = 3/6 = 0.5, so θ = sin⁻¹(0.5) = **30°**.\n\n**Angles of elevation and depression:**\n- **Elevation**: measured **up** from the horizontal.\n- **Depression**: measured **down** from the horizontal.\n\n*Example 4:* Priya stands 20 m from a building in Ebène. The angle of elevation of the top is 35°. Height = 20 × tan 35° ≈ 20 × 0.700 = **14.0 m**."
      },
      {
        "title": "Choosing the right method",
        "body": "**Which tool?**\n\n| You know… | You want… | Use |\n|---|---|---|\n| Two sides | The third side | **Pythagoras** |\n| Two sides | An angle | **sin⁻¹, cos⁻¹ or tan⁻¹** |\n| One side and an angle | Another side | **sin, cos or tan** |\n\n**Picking the ratio:** cross out the side you neither know nor want. The two sides left tell you the ratio:\n- O and H → **sin**\n- A and H → **cos**\n- O and A → **tan**\n\n**When the unknown is on the bottom** of the fraction, rearrange: sin 35° = 6/H gives **H = 6 ÷ sin 35°**.\n\n**Bearings with trigonometry:** a walk of d km on a bearing θ (measured clockwise from north) can be split into\n- distance **east** = d × sin θ,\n- distance **north** = d × cos θ (for bearings between 000° and 090°).\n\n**Exact values from triangles:**\n- A right isosceles triangle with legs 1 gives tan 45° = 1 and sin 45° = cos 45° = 1/√2.\n- Half an equilateral triangle of side 2 (height √3) gives sin 30° = ½, cos 60° = ½, tan 60° = √3."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Finding the hypotenuse.** Angle 35°, opposite 6 cm. Find H.\n\n- O and H → sin. sin 35° = 6/H.\n- H = 6 ÷ sin 35° = 6 ÷ 0.5736 ≈ **10.5 cm** (3 s.f.).\n\n**Example 2: Finding an angle.** Opposite 5 cm, adjacent 12 cm.\n\n- O and A → tan. tan θ = 5/12 ≈ 0.4167.\n- θ = tan⁻¹(0.4167) ≈ **22.6°**.\n\n**Example 3: Angle of depression.** From the top of a cliff at Gris Gris, 40 m above the sea, the angle of depression of a boat is 25°. How far is the boat from the foot of the cliff?\n\n- The angle of elevation from the boat to the top is also 25° (alternate angles).\n- tan 25° = 40/d, so d = 40 ÷ tan 25° = 40 ÷ 0.4663 ≈ **85.8 m**.\n\n**Example 4: Bearings.** A hiker walks 5 km on a bearing of 070°. How far east and how far north has she gone?\n\n- East = 5 × sin 70° = 5 × 0.9397 ≈ **4.70 km**.\n- North = 5 × cos 70° = 5 × 0.3420 ≈ **1.71 km**.\n- Check with Pythagoras: 4.70² + 1.71² ≈ 22.1 + 2.9 = 25 = 5² ✓."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Calculator in radians.** sin 30 should give 0.5; if it gives −0.988, switch to **degrees**.\n2. **Mislabelling O and A.** Labels depend on **which angle** you use. The hypotenuse never changes.\n3. **Multiplying when you should divide.** If the unknown is the denominator, **divide**: H = O ÷ sin θ.\n4. **Using sin instead of sin⁻¹ to find an angle.** For an angle, use the **inverse** function.\n5. **Rounding in the middle.** Keep full calculator values and round at the end.\n6. **Using trigonometry on non-right triangles.** SOH CAH TOA only works when there is a **right angle**."
      },
      {
        "title": "Exam tips",
        "body": "- Draw a **clear diagram**, mark the right angle, the angle you are using, and label O, A, H.\n- Write the ratio **in words first**: \"tan θ = O/A = 5/12\".\n- Give angles to **1 decimal place** and lengths to **3 significant figures** unless told otherwise.\n- In elevation and depression questions, the angle is always measured from the **horizontal**, never from the vertical.\n- Check your answer is sensible: the hypotenuse must be the longest side; an angle in a right triangle must be less than 90°."
      }
    ],
    "facts": [
      {
        "name": "SOH CAH TOA",
        "note": "sin θ = O/H, cos θ = A/H, tan θ = O/A."
      },
      {
        "name": "Hypotenuse",
        "note": "The longest side, opposite the right angle."
      },
      {
        "name": "Inverse functions",
        "note": "Use sin⁻¹, cos⁻¹ or tan⁻¹ to find an angle from a ratio."
      },
      {
        "name": "Exact values",
        "note": "sin 30° = 0.5, cos 60° = 0.5, tan 45° = 1."
      },
      {
        "name": "Angle of elevation",
        "note": "Measured upwards from the horizontal; depression is measured downwards."
      },
      {
        "name": "Choosing a ratio",
        "note": "O and H → sin; A and H → cos; O and A → tan."
      },
      {
        "name": "Bearings and trigonometry",
        "note": "For a distance d on bearing θ (0° to 90°): east = d sin θ, north = d cos θ."
      },
      {
        "name": "Unknown in the denominator",
        "note": "If sin θ = O/H and H is unknown, H = O ÷ sin θ."
      }
    ],
    "quiz": [
      {
        "q": "Which ratio is opposite ÷ hypotenuse?",
        "options": [
          "cos θ",
          "tan θ",
          "sin θ",
          "1/θ"
        ],
        "answer": 2,
        "why": "SOH: sin θ = O/H."
      },
      {
        "q": "Angle 30°, hypotenuse 20 cm. Find the opposite side.",
        "options": [
          "10 cm",
          "17.3 cm",
          "40 cm",
          "11.5 cm"
        ],
        "answer": 0,
        "why": "20 × sin 30° = 20 × 0.5 = 10."
      },
      {
        "q": "Opposite = 7 and adjacent = 7. What is the angle?",
        "options": [
          "30°",
          "60°",
          "90°",
          "45°"
        ],
        "answer": 3,
        "why": "tan θ = 7/7 = 1, so θ = 45°."
      },
      {
        "q": "An 8 m ladder makes 60° with the ground. How far is its foot from the wall?",
        "options": [
          "6.9 m",
          "4 m",
          "8 m",
          "16 m"
        ],
        "answer": 1,
        "why": "Adjacent = 8 × cos 60° = 8 × 0.5 = 4 m."
      },
      {
        "q": "You know the adjacent side and want the opposite side. Which ratio do you use?",
        "options": [
          "tan",
          "sin",
          "cos",
          "Pythagoras"
        ],
        "answer": 0,
        "why": "tan θ links the opposite and adjacent sides."
      },
      {
        "q": "The opposite side is 5 and the hypotenuse is 10. What is the angle?",
        "options": [
          "60°",
          "30°",
          "45°",
          "26.6°"
        ],
        "answer": 1,
        "why": "sin θ = 0.5, so θ = 30°."
      },
      {
        "q": "Angle 60°, hypotenuse 14. What is the adjacent side?",
        "options": [
          "12.1",
          "14",
          "7",
          "28"
        ],
        "answer": 2,
        "why": "14 × cos 60° = 14 × 0.5 = 7."
      },
      {
        "q": "Angle 45°, adjacent side 9. What is the opposite side?",
        "options": [
          "4.5",
          "12.7",
          "6.4",
          "9"
        ],
        "answer": 3,
        "why": "tan 45° = 1, so the opposite equals the adjacent: 9."
      },
      {
        "q": "The angle of depression from the top of a 30 m tower to a point on level ground is 45°. How far is the point from the base?",
        "options": [
          "30 m",
          "15 m",
          "42.4 m",
          "60 m"
        ],
        "answer": 0,
        "why": "tan 45° = 30/d = 1, so d = 30 m."
      },
      {
        "q": "An angle is 40° and the opposite side is 8 cm. To find the hypotenuse you calculate…",
        "options": [
          "8 × sin 40°",
          "8 ÷ sin 40°",
          "8 ÷ cos 40°",
          "8 × tan 40°"
        ],
        "answer": 1,
        "why": "sin 40° = 8/H, so H = 8 ÷ sin 40°."
      }
    ],
    "written": {
      "prompt": "(a) Ravi stands 30 m from the foot of a tree on level ground. The angle of elevation of the top of the tree from the ground where he stands is 40°. Using tan 40° ≈ 0.839, find the height of the tree to 1 decimal place. (b) A wheelchair ramp is 4 m long and rises 2 m. Find the angle the ramp makes with the ground. (c) Explain why the angle of depression from the top of the tree to Ravi is also 40°.",
      "outline": "(a) tan 40° = h/30, h = 30 × 0.839 = 25.17 ≈ 25.2 m. (b) sin θ = 2/4 = 0.5, θ = sin⁻¹(0.5) = 30°. (c) The horizontal at the top of the tree is parallel to the ground, so the angle of depression and the angle of elevation are alternate angles, which are equal. Sides labelled and the correct ratio chosen each time."
    },
    "cards": [
      [
        "tan θ = ?",
        "Opposite ÷ adjacent."
      ],
      [
        "sin 30° = ?",
        "0.5."
      ],
      [
        "To find an angle from a ratio, use…",
        "The inverse: sin⁻¹, cos⁻¹ or tan⁻¹."
      ],
      [
        "Know two sides, want the third",
        "Use Pythagoras."
      ],
      [
        "Know O and A, want the angle",
        "θ = tan⁻¹(O/A)."
      ],
      [
        "Distance east on bearing θ (0°–90°)",
        "d × sin θ."
      ]
    ],
    "practice": [
      {
        "prompt": "A right-angled triangle has a hypotenuse of 20 cm and an angle of 25°. Find the side opposite and the side adjacent to the 25° angle, to 3 significant figures.",
        "outline": "Opposite = 20 × sin 25° = 20 × 0.4226 ≈ 8.45 cm. Adjacent = 20 × cos 25° = 20 × 0.9063 ≈ 18.1 cm. Check: 8.45² + 18.13² ≈ 400 ✓. 2 marks each (ratio + answer)."
      },
      {
        "prompt": "(a) From the top of a cliff 40 m high, the angles of depression of two boats directly out to sea, one behind the other, are 30° and 20°. Find the distance between the boats. (b) A walker goes 6 km on a bearing of 120°. How far east and how far south of the start is the walker?",
        "outline": "(a) Near boat: 40 ÷ tan 30° = 40 ÷ 0.5774 ≈ 69.3 m. Far boat: 40 ÷ tan 20° = 40 ÷ 0.3640 ≈ 109.9 m. Distance ≈ 109.9 − 69.3 = 40.6 m. (b) The angle with the south line is 180° − 120° = 60°. East = 6 sin 60° ≈ 5.20 km; south = 6 cos 60° = 3 km. Diagram with angles from the horizontal/north line; working shown."
      }
    ]
  },
  {
    "id": "circle-theorems-g9",
    "grade": 9,
    "title": "Properties of circles",
    "summary": "The parts of a circle, circumference and area, and the key angle and chord properties of circles.",
    "sections": [
      {
        "title": "Parts, circumference and area",
        "body": "**Parts of a circle:**\n- **Radius**: centre to the edge. **Diameter** = 2 × radius.\n- **Chord**: a line joining two points on the circle.\n- **Arc**: part of the circumference.\n- **Sector**: a slice between two radii (like a pizza slice).\n- **Segment**: the region between a chord and an arc.\n- **Tangent**: a line touching the circle at exactly one point.\n\n**Formulas:**\n- Circumference **C = πd = 2πr**\n- Area **A = πr²**\n\n*Example:* r = 7 cm, π ≈ 22/7.\n- C = 2 × 22/7 × 7 = **44 cm**\n- A = 22/7 × 49 = **154 cm²**\n\n*Example with π ≈ 3.14:* a round table in Curepipe has diameter 1.2 m. C ≈ 3.14 × 1.2 = **3.768 m**.\n\n**Arc length and sector area** are fractions of the whole circle: for an angle of 90°, take ¼ of C or of A.\n\n**Arc length and sector area formulas** (θ is the angle at the centre):\n\n- Arc length = **(θ/360) × 2πr**\n- Sector area = **(θ/360) × πr²**\n- Perimeter of a sector = arc length + **2r**\n\n*Example:* r = 6 cm, θ = 60°. Arc = (60/360) × 12π = **2π ≈ 6.28 cm**. Sector area = (60/360) × 36π = **6π ≈ 18.8 cm²**.\n\n**Working backwards:** a circular track has circumference 88 m. Using π ≈ 22/7, d = 88 ÷ 22/7 = 88 × 7/22 = **28 m**, so r = **14 m**."
      },
      {
        "title": "Angle and chord properties",
        "body": "1. **Angle in a semicircle** is **90°**.\n2. A **tangent** is **perpendicular** to the radius at the point of contact.\n3. **Two tangents** from an outside point are **equal** in length.\n4. The **angle at the centre** is **twice** the angle at the circumference standing on the same arc.\n5. **Angles in the same segment** (standing on the same chord, on the same side) are **equal**.\n6. **Opposite angles of a cyclic quadrilateral** (four corners on the circle) **add up to 180°**.\n7. The **perpendicular from the centre to a chord bisects the chord**.\n\n**Worked examples:**\n- Angle at the circumference is 35° → angle at the centre = **70°**.\n- A cyclic quadrilateral has an angle of 110° → the opposite angle is 180° − 110° = **70°**.\n- Radius 13 cm, chord 24 cm. Half the chord is 12 cm. Distance from centre to chord = √(13² − 12²) = √25 = **5 cm** (Pythagoras).\n\nAlways **give a reason** for each angle, using the names of the properties."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Tangent length.** A point P is 13 cm from the centre O of a circle of radius 5 cm. PT is a tangent touching the circle at T. Find PT.\n\n- Tangent ⊥ radius, so angle OTP = 90°.\n- PT = √(13² − 5²) = √(169 − 25) = √144 = **12 cm**.\n\n**Example 2: Angle at the centre.** A, B and C lie on a circle with centre O. Angle ACB = 48°. Find angle AOB and angle OAB.\n\n- Angle AOB = 2 × 48° = **96°** (angle at the centre is twice the angle at the circumference).\n- OA = OB (radii), so triangle OAB is **isosceles**: angle OAB = (180° − 96°) ÷ 2 = **42°**.\n\n**Example 3: Cyclic quadrilateral with algebra.** In cyclic quadrilateral ABCD, angle A = 3x and angle C = x + 20°. Find x.\n\n- Opposite angles add to 180°: 3x + x + 20 = 180, so 4x = 160, **x = 40°**.\n- Angle A = 120°, angle C = 60° (check: 120 + 60 = 180 ✓).\n\n**Example 4: Same segment.** Angles ADB and ACB stand on the same chord AB, on the same side. If angle ADB = 37°, then angle ACB = **37°** (angles in the same segment are equal)."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Halving instead of doubling.** The angle at the **centre** is the **bigger** one: centre = 2 × circumference.\n2. **Using the cyclic quadrilateral rule on any quadrilateral.** All **four** vertices must be **on** the circle.\n3. **Adding neighbouring angles of a cyclic quadrilateral.** It is **opposite** angles that add to 180°.\n4. **Forgetting isosceles triangles.** Two radii make an isosceles triangle; its base angles are equal.\n5. **Mixing up radius and diameter in formulas.** C = πd = 2πr; A = πr² uses the **radius**.\n6. **No reasons.** Each step needs the property: \"angle in a semicircle = 90°\"."
      },
      {
        "title": "Exam tips",
        "body": "- **Mark the centre O** and draw in any radii: they often reveal isosceles triangles.\n- Look for a **diameter**: it gives a right angle at the circumference.\n- Look for a **tangent**: it gives a right angle with the radius, so Pythagoras or trigonometry may follow.\n- Write each angle on the diagram as you find it, then write the **reason** beside each line of working.\n- Leave answers in terms of **π** if the question says \"exact\", e.g. 6π cm²."
      }
    ],
    "facts": [
      {
        "name": "Circumference and area",
        "note": "C = 2πr = πd; A = πr²."
      },
      {
        "name": "Angle in a semicircle",
        "note": "Always 90°."
      },
      {
        "name": "Tangent and radius",
        "note": "Meet at 90°."
      },
      {
        "name": "Angle at the centre",
        "note": "Twice the angle at the circumference on the same arc."
      },
      {
        "name": "Cyclic quadrilateral",
        "note": "Opposite angles add up to 180°."
      },
      {
        "name": "Arc length",
        "note": "(θ/360) × 2πr, where θ is the angle at the centre."
      },
      {
        "name": "Sector area",
        "note": "(θ/360) × πr²."
      },
      {
        "name": "Two radii",
        "note": "Two radii and a chord make an isosceles triangle, so its base angles are equal."
      }
    ],
    "quiz": [
      {
        "q": "The angle at the centre is 140°. What is the angle at the circumference on the same arc?",
        "options": [
          "70°",
          "140°",
          "280°",
          "40°"
        ],
        "answer": 0,
        "why": "The angle at the centre is twice the angle at the circumference."
      },
      {
        "q": "One angle of a cyclic quadrilateral is 85°. The opposite angle is…",
        "options": [
          "85°",
          "5°",
          "95°",
          "275°"
        ],
        "answer": 2,
        "why": "Opposite angles add to 180°: 180 − 85 = 95."
      },
      {
        "q": "A tangent meets a radius at…",
        "options": [
          "45°",
          "60°",
          "180°",
          "90°"
        ],
        "answer": 3,
        "why": "A tangent is perpendicular to the radius."
      },
      {
        "q": "Area of a circle of radius 7 cm (π ≈ 22/7)?",
        "options": [
          "44 cm²",
          "154 cm²",
          "49 cm²",
          "308 cm²"
        ],
        "answer": 1,
        "why": "22/7 × 7 × 7 = 154 cm²."
      },
      {
        "q": "Find the arc length of a 90° sector of radius 14 cm (π ≈ 22/7).",
        "options": [
          "44 cm",
          "11 cm",
          "22 cm",
          "154 cm"
        ],
        "answer": 2,
        "why": "¼ × 2 × 22/7 × 14 = ¼ × 88 = 22 cm."
      },
      {
        "q": "Two tangents from a point P touch a circle at A and B. PA = 7 cm. What is PB?",
        "options": [
          "14 cm",
          "3.5 cm",
          "49 cm",
          "7 cm"
        ],
        "answer": 3,
        "why": "Tangents from an outside point are equal in length."
      },
      {
        "q": "A point is 13 cm from the centre of a circle of radius 5 cm. How long is the tangent from the point?",
        "options": [
          "12 cm",
          "8 cm",
          "18 cm",
          "√194 cm"
        ],
        "answer": 0,
        "why": "Tangent ⊥ radius, so √(169 − 25) = 12 cm."
      },
      {
        "q": "Angles in the same segment are…",
        "options": [
          "supplementary",
          "equal",
          "always 90°",
          "double each other"
        ],
        "answer": 1,
        "why": "Angles standing on the same chord, on the same side, are equal."
      },
      {
        "q": "Opposite angles of a cyclic quadrilateral are 3x and x + 20°. What is x?",
        "options": [
          "20°",
          "50°",
          "40°",
          "45°"
        ],
        "answer": 2,
        "why": "4x + 20 = 180, so x = 40°."
      },
      {
        "q": "Find the exact area of a 60° sector of radius 6 cm.",
        "options": [
          "36π cm²",
          "12π cm²",
          "2π cm²",
          "6π cm²"
        ],
        "answer": 3,
        "why": "(60/360) × π × 36 = 6π cm²."
      }
    ],
    "written": {
      "prompt": "(a) AB is a diameter of a circle and C is a point on the circle. Angle CAB = 28°. Find angle ACB and angle ABC, giving reasons. (b) A circle has radius 10 cm. A chord is 16 cm long. Find the distance from the centre to the chord. (c) Find the circumference of this circle using π ≈ 3.14.",
      "outline": "(a) Angle ACB = 90° (angle in a semicircle). Angle ABC = 180° − 90° − 28° = 62° (angles in a triangle). (b) The perpendicular from the centre bisects the chord, so half-chord = 8 cm; distance = √(10² − 8²) = √36 = 6 cm. (c) C = 2 × 3.14 × 10 = 62.8 cm. Reasons named."
    },
    "cards": [
      [
        "Angle in a semicircle",
        "90°."
      ],
      [
        "Opposite angles of a cyclic quadrilateral",
        "Add up to 180°."
      ],
      [
        "Circumference formula",
        "C = 2πr."
      ],
      [
        "What does the perpendicular from the centre do to a chord?",
        "Bisects it (cuts it in half)."
      ],
      [
        "Arc length formula",
        "(θ/360) × 2πr."
      ],
      [
        "Sector area formula",
        "(θ/360) × πr²."
      ],
      [
        "Two tangents from one point",
        "Are equal in length."
      ]
    ],
    "practice": [
      {
        "prompt": "A circle has diameter 21 cm. Using π ≈ 22/7, find (a) its circumference and (b) its area.",
        "outline": "(a) C = πd = 22/7 × 21 = 66 cm. (b) r = 10.5 cm; A = 22/7 × 10.5² = 22/7 × 110.25 = 346.5 cm². 2 + 2 marks."
      },
      {
        "prompt": "A, B and C lie on a circle with centre O and radius 8 cm. Angle AOB = 130°, and C is on the major arc. (a) Find angle ACB. (b) Find angle OAB. (c) The tangent at A is drawn. Find the angle between the tangent and the chord AB. (d) Find the length of the minor arc AB to 3 significant figures. Give reasons.",
        "outline": "(a) 65° (angle at centre is twice the angle at circumference). (b) Triangle OAB is isosceles (OA = OB radii): (180° − 130°) ÷ 2 = 25°. (c) Tangent ⊥ radius, so 90° − 25° = 65° (equal to angle ACB, as the alternate segment theorem predicts). (d) (130/360) × 2π × 8 ≈ 18.2 cm. Reasons named for each angle."
      }
    ]
  },
  {
    "id": "sets",
    "grade": 9,
    "title": "Sets and Venn diagrams",
    "summary": "Set notation, union, intersection and complement, and solving problems with Venn diagrams.",
    "sections": [
      {
        "title": "Set notation",
        "body": "A **set** is a collection of objects called **elements**, written in curly brackets.\n\n| Symbol | Meaning |\n|---|---|\n| ∈ | is an element of: 3 ∈ {1, 2, 3} |\n| ∉ | is not an element of |\n| ξ | the **universal set**: everything under discussion |\n| A ∩ B | **intersection**: in A **and** B |\n| A ∪ B | **union**: in A **or** B or both |\n| A′ | **complement**: in ξ but **not** in A |\n| n(A) | the **number** of elements in A |\n| ∅ or { } | the **empty set** |\n| A ⊂ B | A is a **subset** of B |\n\n*Example:* ξ = {1, 2, 3, …, 10}, A = even numbers = {2, 4, 6, 8, 10}, B = multiples of 3 = {3, 6, 9}.\n\n- A ∩ B = **{6}**\n- A ∪ B = **{2, 3, 4, 6, 8, 9, 10}**, so n(A ∪ B) = **7**\n- A′ = **{1, 3, 5, 7, 9}**"
      },
      {
        "title": "Venn diagram problems",
        "body": "A **Venn diagram** shows sets as circles inside a rectangle (ξ). The overlap is the intersection.\n\n**Key formula:** n(A ∪ B) = n(A) + n(B) − n(A ∩ B).\n\n*Example:* In a class of 30, 18 like football, 15 like volleyball and 5 like neither. How many like both?\n\n1. Number who like at least one: 30 − 5 = **25**.\n2. Both = 18 + 15 − 25 = **8**.\n3. Football only = 18 − 8 = **10**; volleyball only = 15 − 8 = **7**.\n4. Check: 10 + 8 + 7 + 5 = 30 ✓.\n\n**Method for any problem:**\n- Fill in the **intersection first**.\n- Then the ‘only’ parts.\n- Then the part outside both circles.\n- Check that everything adds up to n(ξ).\n\n**Shading regions:** A ∩ B is the overlap only; A ∪ B is both circles; A′ is everything outside A; A ∩ B′ is A only.\n\n**Using algebra:** if the intersection is unknown, call it x and form an equation."
      },
      {
        "title": "Subsets, three sets and describing regions",
        "body": "**Subsets:** A ⊂ B means every element of A is also in B. {2, 4} ⊂ {1, 2, 3, 4}. The empty set is a subset of every set.\n\nA set with **n** elements has **2ⁿ** subsets. {a, b, c} has 2³ = **8**: ∅, {a}, {b}, {c}, {a, b}, {a, c}, {b, c}, {a, b, c}.\n\n**Equal sets** have exactly the same elements; order does not matter: {1, 2, 3} = {3, 1, 2}.\n\n**Describing sets:**\n- Listing: A = {2, 4, 6, 8}.\n- In words: A = {even numbers between 1 and 9}.\n- Set-builder: A = {x : x is even, 1 < x < 9}.\n\n**Regions in a two-set Venn diagram:**\n\n| Region | Meaning |\n|---|---|\n| A ∩ B | In both |\n| A ∩ B′ | In A only |\n| A′ ∩ B | In B only |\n| (A ∪ B)′ | In neither |\n| A ∪ B | In at least one |\n\n**Three sets:** three overlapping circles make **8 regions**. Fill in the **centre** (all three) first, then the three \"two only\" regions, then the \"one only\" regions, then the outside.\n\n**Venn diagrams and probability:** P(A) = n(A) ÷ n(ξ). If 9 of 32 pupils are in A ∩ B, then P(A ∩ B) = **9/32**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Using algebra.** In a class of 32, 18 play football (F), 20 play basketball (B) and 3 play neither. How many play both?\n\n- Let x play both. Then F only = 18 − x, B only = 20 − x.\n- Total: (18 − x) + x + (20 − x) + 3 = 32, so 41 − x = 32, **x = 9**.\n- Regions: F only 9, both 9, B only 11, neither 3. Check: 9 + 9 + 11 + 3 = 32 ✓.\n\n**Example 2: Listing.** ξ = {1, 2, …, 12}, A = {multiples of 2}, B = {multiples of 3}.\n\n- A = {2, 4, 6, 8, 10, 12}; B = {3, 6, 9, 12}.\n- A ∩ B = **{6, 12}** (multiples of 6).\n- A′ ∩ B = **{3, 9}** (multiples of 3 that are odd).\n- (A ∪ B)′ = **{1, 5, 7, 11}**.\n\n**Example 3: Probability from a Venn diagram.** Using Example 1, a pupil is chosen at random.\n\n- P(plays both) = 9/32.\n- P(plays exactly one) = (9 + 11)/32 = 20/32 = **5/8**.\n\n**Example 4: Subsets.** How many subsets does {red, blue, green, white} have? 2⁴ = **16**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Counting the overlap twice.** n(A ∪ B) is **not** n(A) + n(B) when there is an overlap: subtract n(A ∩ B).\n2. **Writing the total of A in the \"A only\" region.** If 18 play football and 9 play both, \"football only\" is **9**, not 18.\n3. **Forgetting the region outside the circles.** People in **neither** set still belong to ξ.\n4. **Listing an element twice in a union.** {1, 2} ∪ {2, 3} = {1, 2, 3}.\n5. **Confusing ∩ and ∪.** Think: ∩ looks like an \"n\" for \"a**n**d\"; ∪ looks like a cup that holds **everything**.\n6. **Confusing ∈ and ⊂.** 3 ∈ {1, 2, 3} (an element); {3} ⊂ {1, 2, 3} (a set inside a set)."
      },
      {
        "title": "Exam tips",
        "body": "- Always draw and **label** the rectangle ξ and the circles.\n- When a number is missing, call it **x** and write an equation for the **total**.\n- After filling the diagram, **add all regions** to check they make n(ξ).\n- Read carefully: \"only\", \"both\", \"neither\", \"at least one\", \"not\".\n- Use **curly brackets** for sets and write n(…) for a count; {6} and 6 are not the same thing."
      }
    ],
    "facts": [
      {
        "name": "Intersection A ∩ B",
        "note": "Elements in both A and B."
      },
      {
        "name": "Union A ∪ B",
        "note": "Elements in A or B or both."
      },
      {
        "name": "Complement A′",
        "note": "Elements of the universal set not in A."
      },
      {
        "name": "Counting formula",
        "note": "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)."
      },
      {
        "name": "Subset",
        "note": "A ⊂ B means every element of A is also in B."
      },
      {
        "name": "Number of subsets",
        "note": "A set with n elements has 2ⁿ subsets, including ∅ and the set itself."
      },
      {
        "name": "Venn diagram with x",
        "note": "Put x in the intersection, write the other regions in terms of x, and set the total equal to n(ξ)."
      }
    ],
    "quiz": [
      {
        "q": "A = {1, 2, 3, 4}, B = {3, 4, 5}. Find A ∩ B.",
        "options": [
          "{1, 2, 3, 4, 5}",
          "{3, 4}",
          "{1, 2}",
          "{5}"
        ],
        "answer": 1,
        "why": "3 and 4 are in both sets."
      },
      {
        "q": "n(A) = 12, n(B) = 9, n(A ∩ B) = 4. Find n(A ∪ B).",
        "options": [
          "21",
          "25",
          "17",
          "13"
        ],
        "answer": 2,
        "why": "12 + 9 − 4 = 17."
      },
      {
        "q": "ξ = {1, 2, 3, 4, 5, 6, 7, 8}, A = {2, 4, 6, 8}. Find A′.",
        "options": [
          "{1, 3, 5, 7}",
          "{2, 4, 6, 8}",
          "{1, 2, 3, 4}",
          "∅"
        ],
        "answer": 0,
        "why": "A′ holds the elements of ξ not in A."
      },
      {
        "q": "Which of these is the empty set?",
        "options": [
          "{0}",
          "{prime numbers less than 3}",
          "{days of the week starting with S}",
          "{months with 32 days}"
        ],
        "answer": 3,
        "why": "No month has 32 days; {0} has one element and the primes less than 3 are {2}."
      },
      {
        "q": "How many subsets does {p, q, r} have?",
        "options": [
          "8",
          "6",
          "3",
          "9"
        ],
        "answer": 0,
        "why": "2³ = 8, including ∅ and the whole set."
      },
      {
        "q": "A ⊂ B means…",
        "options": [
          "A and B have no elements in common",
          "every element of A is in B",
          "A has more elements than B",
          "A is the empty set"
        ],
        "answer": 1,
        "why": "A is a subset of B when all of A's elements are in B."
      },
      {
        "q": "A Venn diagram shows: A only 6, both 4, B only 5, neither 3. What is n(A′)?",
        "options": [
          "13",
          "9",
          "8",
          "3"
        ],
        "answer": 2,
        "why": "A′ is everything outside A: 5 + 3 = 8."
      },
      {
        "q": "Which region does A ∩ B′ describe?",
        "options": [
          "Outside both circles",
          "The overlap",
          "Everything in B",
          "In A but not in B"
        ],
        "answer": 3,
        "why": "In A and not in B means A only."
      },
      {
        "q": "30 pupils: 17 like maths, 15 like science and 4 like neither. How many like both?",
        "options": [
          "6",
          "2",
          "4",
          "11"
        ],
        "answer": 0,
        "why": "26 like at least one; 17 + 15 − 26 = 6."
      },
      {
        "q": "ξ = {1, 2, …, 10} and P = {prime numbers}. What is n(P)?",
        "options": [
          "5",
          "4",
          "3",
          "6"
        ],
        "answer": 1,
        "why": "P = {2, 3, 5, 7}, so n(P) = 4 (1 is not prime)."
      }
    ],
    "written": {
      "prompt": "In a survey of 40 families in a village, 25 have a car (C), 18 have a motorbike (M) and 7 have both. (a) Draw a Venn diagram to show this. (b) How many families have neither? (c) Find n(C ∪ M). (d) Describe in words the set C′ ∩ M and state how many families are in it.",
      "outline": "(a) Intersection 7; car only 25 − 7 = 18; motorbike only 18 − 7 = 11; outside 4; rectangle labelled ξ. (b) 40 − (18 + 7 + 11) = 4. (c) 18 + 7 + 11 = 36 (or 25 + 18 − 7 = 36). (d) Families with a motorbike but no car: 11."
    },
    "cards": [
      [
        "∩ means…",
        "Intersection: in both."
      ],
      [
        "∪ means…",
        "Union: in either or both."
      ],
      [
        "n(A ∪ B) formula",
        "n(A) + n(B) − n(A ∩ B)."
      ],
      [
        "Number of subsets of a set with n elements",
        "2ⁿ."
      ],
      [
        "A ∩ B′ in words",
        "In A but not in B (A only)."
      ],
      [
        "∈ vs ⊂",
        "∈: an element belongs to a set. ⊂: a set is inside another set."
      ]
    ],
    "practice": [
      {
        "prompt": "ξ = {1, 2, 3, …, 12}, A = {factors of 12} and B = {odd numbers}. List the elements of (a) A, (b) A ∩ B, (c) A ∪ B, and (d) find n(B′).",
        "outline": "(a) A = {1, 2, 3, 4, 6, 12}. (b) A ∩ B = {1, 3}. (c) A ∪ B = {1, 2, 3, 4, 5, 6, 7, 9, 11, 12}. (d) B′ = {2, 4, 6, 8, 10, 12}, so n(B′) = 6. 1 mark each."
      },
      {
        "prompt": "50 tourists stayed at a hotel in Flic en Flac. 28 went snorkelling (S), 22 went on a catamaran trip (C), x did both and 9 did neither. (a) Draw a Venn diagram showing the number in each region in terms of x. (b) Form an equation and solve it to find x. (c) Find n(S ∩ C′). (d) A tourist is chosen at random. Find the probability that they did exactly one activity.",
        "outline": "(a) S only 28 − x, both x, C only 22 − x, outside 9. (b) 28 − x + x + 22 − x + 9 = 50 → 59 − x = 50 → x = 9. (c) 28 − 9 = 19. (d) C only = 13; (19 + 13)/50 = 32/50 = 16/25. Check: 19 + 9 + 13 + 9 = 50 ✓."
      }
    ]
  },
  {
    "id": "statistics-g9",
    "grade": 9,
    "title": "Averages, spread and grouped data",
    "summary": "Mean, median, mode and range for lists and frequency tables, and estimating the mean of grouped data.",
    "sections": [
      {
        "title": "Averages and range",
        "body": "- **Mean** = total of values ÷ number of values.\n- **Median** = the middle value when the data are in **order**. With an even number of values, take the mean of the middle two.\n- **Mode** = the most common value.\n- **Range** = largest − smallest: it measures **spread**.\n\n*Example:* 4, 7, 7, 8, 9, 12, 16\n- Mean = 63 ÷ 7 = **9**\n- Median = 4th value = **8**\n- Mode = **7**\n- Range = 16 − 4 = **12**\n\n**From a frequency table** (goals scored in 20 matches):\n\n| Goals x | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| Frequency f | 3 | 5 | 8 | 4 |\n| f × x | 0 | 5 | 16 | 12 |\n\n- Mean = Σfx ÷ Σf = 33 ÷ 20 = **1.65 goals**\n- Median: the 10th and 11th values. Running totals 3, 8, 16: both are 2, so median = **2**.\n- Mode = **2** (highest frequency).\n\n**Which average?** The median is better when there are **extreme values** (outliers), such as one very large salary."
      },
      {
        "title": "Grouped data",
        "body": "When data are in **classes**, we do not know the exact values, so we **estimate** the mean using the **midpoint** of each class.\n\n*Example:* time taken by 20 pupils to travel to school.\n\n| Time (min) | Frequency f | Midpoint x | f × x |\n|---|---|---|---|\n| 0–10 | 4 | 5 | 20 |\n| 10–20 | 9 | 15 | 135 |\n| 20–30 | 5 | 25 | 125 |\n| 30–40 | 2 | 35 | 70 |\n| **Total** | **20** | | **350** |\n\n- Estimated mean = 350 ÷ 20 = **17.5 minutes**\n- **Modal class** = **10–20** (highest frequency)\n- **Median class**: the 10th and 11th values. Running totals are 4, 13, …, so they lie in **10–20**.\n\n**Why only an estimate?** We assume every value in a class sits at the midpoint, which may not be true.\n\n**Comparing two sets of data:** compare an **average** (which group is typically higher?) **and** the **range** (which is more consistent?)."
      },
      {
        "title": "Displaying data and comparing distributions",
        "body": "**Pie charts:** each item's angle = (frequency ÷ total) × 360°.\n\n*Example:* 60 pupils travel to school: bus 25, car 15, walk 20. Each pupil is 360 ÷ 60 = 6°. Angles: bus **150°**, car **90°**, walk **120°** (total 360° ✓).\n\n**Stem-and-leaf diagrams** keep the actual values in order. Stem = tens, leaf = units, with a **key** (2 | 3 means 23).\n\n| Stem | Leaves |\n|---|---|\n| 1 | 2 5 |\n| 2 | 1 3 3 7 |\n| 3 | 0 4 8 |\n\nKey: 2 | 3 = 23. Nine values: median = 5th = **23**; mode = **23**; range = 38 − 12 = **26**.\n\n**Frequency polygons** for grouped data: plot each frequency at the **class midpoint** and join the points with straight lines. Two polygons on the same axes make comparison easy.\n\n**Comparing two groups** always needs **two** comments:\n1. An **average** (mean or median): which group is typically higher?\n2. The **spread** (range): which group is more **consistent** (smaller range)?\n\n*Example:* Team A: mean 1.8 goals, range 4. Team B: mean 1.5 goals, range 2. Team A scores **more on average**; Team B is **more consistent**.\n\n**Combined mean:** find each group's **total**, add the totals and divide by the total number."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: Missing value.** The mean of five numbers is 12. Four of them are 10, 15, 9 and 14. Find the fifth.\n\n- Total of five = 5 × 12 = 60. Total of four = 48.\n- Fifth = 60 − 48 = **12**.\n\n**Example 2: Combined mean.** Class A has 20 pupils with a mean mark of 65; class B has 30 pupils with a mean of 70.\n\n- Totals: 20 × 65 = 1 300 and 30 × 70 = 2 100.\n- Combined mean = 3 400 ÷ 50 = **68**. (Not 67.5: the larger class counts more.)\n\n**Example 3: Median from a frequency table.** Number of people in 15 cars: 1 person: 6 cars; 2 people: 5 cars; 3 people: 3 cars; 4 people: 1 car.\n\n- The median is the 8th value. Running totals: 6, 11, … so the 8th value is **2 people**.\n- Mean = (6 + 10 + 9 + 4) ÷ 15 = 29 ÷ 15 ≈ **1.93**.\n\n**Example 4: Choosing an average.** Salaries in a small firm: Rs 18 000, 19 000, 20 000, 21 000, 150 000.\n\n- Mean = 228 000 ÷ 5 = Rs 45 600, which is higher than four of the five salaries.\n- Median = **Rs 20 000**, which represents a typical worker better because the median is not pulled by the extreme value."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Forgetting to order the data** before finding the median.\n2. **Dividing Σfx by the number of classes** instead of by the **total frequency** Σf.\n3. **Giving the median position as the median.** \"The 10.5th value\" is a position; find the value there.\n4. **Using class boundaries instead of midpoints** for a grouped mean.\n5. **Averaging two means** without weighting by group size.\n6. **Comparing only averages.** Always comment on the **spread** too, in context."
      },
      {
        "title": "Exam tips",
        "body": "- Add an **f × x column** to the table; it organises your working and earns method marks.\n- Check the mean is **sensible**: it must lie between the smallest and largest values.\n- In comparisons, write sentences **in context**: \"On average, girls took less time to get to school than boys.\"\n- Give a key on every stem-and-leaf diagram and label pie chart sectors.\n- For grouped data, say the answer is an **estimate**."
      }
    ],
    "facts": [
      {
        "name": "Mean",
        "note": "Sum of values ÷ number of values; for a table, Σfx ÷ Σf."
      },
      {
        "name": "Median",
        "note": "The middle value of ordered data."
      },
      {
        "name": "Mode and modal class",
        "note": "The most common value or class."
      },
      {
        "name": "Range",
        "note": "Largest value − smallest value; a measure of spread."
      },
      {
        "name": "Grouped mean",
        "note": "Estimate using class midpoints: Σ(f × midpoint) ÷ Σf."
      },
      {
        "name": "Pie chart angle",
        "note": "Angle = (frequency ÷ total) × 360°."
      },
      {
        "name": "Combined mean",
        "note": "Add the group totals and divide by the total number of values."
      },
      {
        "name": "Comparing distributions",
        "note": "Compare an average (which is higher) and the range (which is more consistent), in context."
      }
    ],
    "quiz": [
      {
        "q": "Mean of 3, 5, 8, 12?",
        "options": [
          "8",
          "6.5",
          "7",
          "5"
        ],
        "answer": 2,
        "why": "28 ÷ 4 = 7."
      },
      {
        "q": "Median of 2, 9, 4, 7, 5, 11?",
        "options": [
          "6",
          "5.5",
          "7",
          "38"
        ],
        "answer": 0,
        "why": "In order: 2, 4, 5, 7, 9, 11; middle two are 5 and 7, so 6."
      },
      {
        "q": "Range of 15, 22, 9, 30, 18?",
        "options": [
          "15",
          "30",
          "9",
          "21"
        ],
        "answer": 3,
        "why": "30 − 9 = 21."
      },
      {
        "q": "To estimate the mean of grouped data, you use…",
        "options": [
          "the lowest value of each class",
          "the midpoint of each class",
          "the frequencies only",
          "the class width"
        ],
        "answer": 1,
        "why": "The midpoint stands for every value in the class."
      },
      {
        "q": "The mean of five numbers is 12. Four of them are 10, 15, 9 and 14. What is the fifth?",
        "options": [
          "10",
          "11",
          "12",
          "13"
        ],
        "answer": 2,
        "why": "5 × 12 = 60 and 60 − 48 = 12."
      },
      {
        "q": "20 pupils have a mean of 65 and 30 pupils a mean of 70. What is the mean of all 50?",
        "options": [
          "67.5",
          "67",
          "69",
          "68"
        ],
        "answer": 3,
        "why": "(1 300 + 2 100) ÷ 50 = 68."
      },
      {
        "q": "In a pie chart of 60 pupils, 25 come by bus. What is the angle for bus?",
        "options": [
          "150°",
          "25°",
          "125°",
          "90°"
        ],
        "answer": 0,
        "why": "Each pupil is 6°, so 25 × 6 = 150°."
      },
      {
        "q": "Which average is affected most by one extreme value?",
        "options": [
          "Median",
          "Mean",
          "Mode",
          "Modal class"
        ],
        "answer": 1,
        "why": "The mean uses every value, so an outlier pulls it strongly."
      },
      {
        "q": "Values 1, 2 and 3 have frequencies 4, 5 and 1. What is the mean?",
        "options": [
          "2",
          "1.5",
          "1.7",
          "3"
        ],
        "answer": 2,
        "why": "Σfx = 4 + 10 + 3 = 17 and 17 ÷ 10 = 1.7."
      },
      {
        "q": "Team A: mean 2 goals, range 6. Team B: mean 2 goals, range 2. Which statement is correct?",
        "options": [
          "A scores more on average",
          "B scores more on average",
          "A is more consistent",
          "B is more consistent"
        ],
        "answer": 3,
        "why": "The means are equal; B's smaller range shows more consistency."
      }
    ],
    "written": {
      "prompt": "Leena weighs 25 mangoes from her garden. 100–150 g: 3; 150–200 g: 7; 200–250 g: 10; 250–300 g: 5. (a) Estimate the mean mass. (b) State the modal class. (c) Which class contains the median? (d) Explain why your answer to (a) is only an estimate.",
      "outline": "(a) Midpoints 125, 175, 225, 275; f × x = 375, 1 225, 2 250, 1 375; total 5 225; 5 225 ÷ 25 = 209 g. (b) 200–250 g. (c) The 13th value; running totals 3, 10, 20, so 200–250 g. (d) The exact masses are not known; each is assumed to be at its class midpoint."
    },
    "cards": [
      [
        "Which average is best with an outlier?",
        "The median."
      ],
      [
        "Mean from a frequency table",
        "Σfx ÷ Σf."
      ],
      [
        "Range measures…",
        "Spread (how varied the data are)."
      ],
      [
        "Pie chart angle",
        "(frequency ÷ total) × 360°."
      ],
      [
        "Combined mean",
        "Add the totals, divide by the total number."
      ],
      [
        "Two things to compare in two data sets",
        "An average and the spread (range)."
      ]
    ],
    "practice": [
      {
        "prompt": "The ages of seven children are 8, 12, 9, 12, 15, 10 and 11. Find the mean, median, mode and range.",
        "outline": "Ordered: 8, 9, 10, 11, 12, 12, 15. Mean = 77 ÷ 7 = 11. Median = 4th value = 11. Mode = 12. Range = 15 − 8 = 7. 1 mark each."
      },
      {
        "prompt": "The heights of 40 plants were: 0–10 cm: 5; 10–20 cm: 12; 20–30 cm: 15; 30–40 cm: 8. (a) Estimate the mean height. (b) State the modal class. (c) Which class contains the median? (d) Find the angle for the 20–30 cm class in a pie chart. (e) Another group of plants has an estimated mean of 24.0 cm and a smaller range. Compare the two groups.",
        "outline": "(a) Midpoints 5, 15, 25, 35; fx = 25, 180, 375, 280; Σfx = 860; 860 ÷ 40 = 21.5 cm. (b) 20–30 cm. (c) 20th/21st values; running totals 5, 17, 32, so 20–30 cm. (d) 15 ÷ 40 × 360° = 135°. (e) The second group is taller on average (24.0 > 21.5 cm) and more consistent (smaller range). Comments in context."
      }
    ]
  },
  {
    "id": "probability-g9",
    "grade": 9,
    "title": "Probability of combined events",
    "summary": "Listing outcomes, sample space diagrams and tree diagrams, and using the AND and OR rules.",
    "sections": [
      {
        "title": "Outcomes and sample spaces",
        "body": "**Probability** = number of favourable outcomes ÷ total number of equally likely outcomes. It goes from **0** (impossible) to **1** (certain).\n\n**P(not A) = 1 − P(A).** If P(rain) = 0.3, then P(no rain) = **0.7**.\n\n**Combined events:** list every outcome systematically.\n\n- Two coins: HH, HT, TH, TT. P(two heads) = **1/4**; P(one of each) = **2/4 = 1/2**.\n- Two dice: a **sample space diagram** (6 × 6 grid) has **36** outcomes. A total of 7 comes from (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): P(total 7) = 6/36 = **1/6**.\n\n**Expected frequency** = probability × number of trials. Roll a die 120 times: expect a six about 120 × 1/6 = **20 times**.\n\n**Two rules:**\n- **AND rule** (independent events): P(A and B) = P(A) × P(B).\n- **OR rule** (mutually exclusive events): P(A or B) = P(A) + P(B).\n\n**Independent** means one event does not affect the other. **Mutually exclusive** means they cannot happen together."
      },
      {
        "title": "Tree diagrams",
        "body": "A **tree diagram** shows two or more events in stages. **Multiply along** the branches; **add** the results of different paths.\n\n*A bag holds 3 red and 2 blue counters.*\n\n**With replacement** (put it back): the probabilities stay the same.\n- P(red, red) = 3/5 × 3/5 = **9/25**\n\n**Without replacement** (keep it): the second pick changes.\n- P(red, red) = 3/5 × 2/4 = 6/20 = **3/10**\n- P(blue, blue) = 2/5 × 1/4 = **2/20**\n- P(one of each) = P(R, B) + P(B, R) = 3/5 × 2/4 + 2/5 × 3/4 = 6/20 + 6/20 = **12/20 = 3/5**\n\nCheck: 6/20 + 2/20 + 12/20 = 20/20 = 1 ✓.\n\n**At least one** problems: use 1 − P(none).\n\n*Example:* P(Zoé's bus is late) = 0.2 each day, independently. P(not late on two days) = 0.8 × 0.8 = 0.64, so P(late at least once) = 1 − 0.64 = **0.36**.\n\n**Tip:** the branches from each point must add to 1."
      },
      {
        "title": "Experimental probability and two-way tables",
        "body": "**Relative frequency** (experimental probability) = number of times the event happened ÷ number of trials.\n\n*Example:* a drawing pin lands point up 36 times in 120 throws. Relative frequency = 36 ÷ 120 = **0.3**. In 500 throws we would expect about 500 × 0.3 = **150** point-up landings.\n\nThe more trials, the **closer** the relative frequency usually gets to the true probability. A relative frequency very different from the theoretical value may suggest a **biased** (unfair) dice, coin or spinner.\n\n**Probabilities that add to 1:** if a spinner can only show red, blue or green, and P(red) = 0.25, P(blue) = 0.4, then P(green) = 1 − 0.65 = **0.35**.\n\n**Two-way tables** organise two categories at once.\n\n| | Wears glasses | No glasses | Total |\n|---|---|---|---|\n| Boys | 7 | 11 | 18 |\n| Girls | 5 | 17 | 22 |\n| Total | 12 | 28 | 40 |\n\n- P(a pupil chosen at random is a girl with glasses) = 5/40 = **1/8**.\n- **Going further:** P(wears glasses, *given* the pupil is a boy) = 7/18: the \"given\" shrinks the total to the boys only.\n\n**Sample spaces for two spinners:** a 3-sided spinner (1–3) and a 4-sided spinner (1–4) give 3 × 4 = **12** outcomes. A total of 5 comes from (1, 4), (2, 3), (3, 2): P = 3/12 = **1/4**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: At least one, without replacement.** A bag has 4 red and 3 green sweets. Two are taken without replacement. Find P(at least one green).\n\n- P(no green) = P(red, red) = 4/7 × 3/6 = 12/42 = 2/7.\n- P(at least one green) = 1 − 2/7 = **5/7**.\n\n**Example 2: Three independent events.** P(Zoé's bus is late) = 0.1 each day, independently. Find P(it is on time on all three days).\n\n- 0.9 × 0.9 × 0.9 = **0.729**. So P(late at least once) = 1 − 0.729 = **0.271**.\n\n**Example 3: Mutually exclusive events.** One die is rolled. Are \"rolling a 2\" and \"rolling a 5\" mutually exclusive? **Yes**, they cannot both happen, so P(2 or 5) = 1/6 + 1/6 = **1/3**. Are \"even\" and \"prime\" mutually exclusive? **No**, 2 is both.\n\n**Example 4: Expected frequency from a tree.** A seed germinates with probability 0.8. Two seeds are planted in each of 50 pots.\n\n- P(both germinate) = 0.8 × 0.8 = 0.64.\n- Expected number of pots with both germinating = 50 × 0.64 = **32**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Adding when you should multiply.** \"A **and** B\" (independent) → multiply; \"A **or** B\" (mutually exclusive) → add.\n2. **Forgetting to change the second branch** when there is **no replacement**: both the top and the bottom of the fraction change.\n3. **Counting only one order.** \"One of each\" means red then blue **or** blue then red: add both paths.\n4. **Probabilities greater than 1.** Any answer above 1 (or below 0) is wrong; recheck.\n5. **Using 1 − P for \"at least one\" wrongly.** It is 1 − P(**none**), not 1 − P(one).\n6. **Writing probabilities as ratios or with \"in\".** Write 1/4, 0.25 or 25%, not \"1 : 4\" or \"1 in 4\" in exams."
      },
      {
        "title": "Exam tips",
        "body": "- Draw the **tree diagram** even if not asked; label every branch with its probability.\n- Check that branches from each point **add to 1**, and that all final paths add to 1.\n- Leave fractions **unsimplified while multiplying**, then simplify at the end.\n- For \"expected number\", multiply probability by the number of trials, and give a sensible whole-number answer when appropriate.\n- Underline key words: **and**, **or**, **at least**, **without replacement**, **given**."
      }
    ],
    "facts": [
      {
        "name": "Probability",
        "note": "Favourable outcomes ÷ total equally likely outcomes; between 0 and 1."
      },
      {
        "name": "Complement rule",
        "note": "P(not A) = 1 − P(A)."
      },
      {
        "name": "AND rule",
        "note": "For independent events, P(A and B) = P(A) × P(B)."
      },
      {
        "name": "OR rule",
        "note": "For mutually exclusive events, P(A or B) = P(A) + P(B)."
      },
      {
        "name": "Expected frequency",
        "note": "Probability × number of trials."
      },
      {
        "name": "Relative frequency",
        "note": "Number of successes ÷ number of trials; gets closer to the true probability with more trials."
      },
      {
        "name": "At least one",
        "note": "P(at least one) = 1 − P(none)."
      },
      {
        "name": "Mutually exclusive",
        "note": "Events that cannot happen at the same time; their probabilities can be added."
      }
    ],
    "quiz": [
      {
        "q": "Two fair coins are tossed. P(two heads)?",
        "options": [
          "1/2",
          "1/4",
          "1/3",
          "3/4"
        ],
        "answer": 1,
        "why": "HH is 1 of 4 equally likely outcomes."
      },
      {
        "q": "Two fair dice are rolled. P(double six)?",
        "options": [
          "1/6",
          "1/12",
          "1/18",
          "1/36"
        ],
        "answer": 3,
        "why": "1/6 × 1/6 = 1/36."
      },
      {
        "q": "P(rain tomorrow) = 0.3. P(no rain)?",
        "options": [
          "0.7",
          "0.3",
          "1.3",
          "0.03"
        ],
        "answer": 0,
        "why": "1 − 0.3 = 0.7."
      },
      {
        "q": "A bag has 4 red and 6 green balls. Two are taken without replacement. P(both red)?",
        "options": [
          "4/25",
          "2/5",
          "2/15",
          "1/5"
        ],
        "answer": 2,
        "why": "4/10 × 3/9 = 12/90 = 2/15."
      },
      {
        "q": "A drawing pin lands point up 36 times in 120 throws. What is the relative frequency of point up?",
        "options": [
          "0.36",
          "36",
          "0.3",
          "0.12"
        ],
        "answer": 2,
        "why": "36 ÷ 120 = 0.3."
      },
      {
        "q": "A spinner shows only red, blue or green. P(red) = 0.25 and P(blue) = 0.4. What is P(green)?",
        "options": [
          "0.65",
          "0.25",
          "0.4",
          "0.35"
        ],
        "answer": 3,
        "why": "1 − 0.25 − 0.4 = 0.35."
      },
      {
        "q": "How many outcomes are there for a 3-sided spinner and a 4-sided spinner spun together?",
        "options": [
          "12",
          "7",
          "9",
          "16"
        ],
        "answer": 0,
        "why": "3 × 4 = 12 equally likely outcomes."
      },
      {
        "q": "A bag has 4 red and 3 green sweets. Two are taken without replacement. What is P(no green)?",
        "options": [
          "16/49",
          "2/7",
          "4/7",
          "1/7"
        ],
        "answer": 1,
        "why": "4/7 × 3/6 = 12/42 = 2/7."
      },
      {
        "q": "One die is rolled. Which pair of events is mutually exclusive?",
        "options": [
          "Even and a six",
          "Odd and less than 4",
          "A two and a five",
          "Prime and even"
        ],
        "answer": 2,
        "why": "You cannot roll a 2 and a 5 at the same time."
      },
      {
        "q": "P(late) = 0.1 each day, independently. What is P(not late on any of 3 days)?",
        "options": [
          "0.3",
          "0.7",
          "0.001",
          "0.729"
        ],
        "answer": 3,
        "why": "0.9 × 0.9 × 0.9 = 0.729."
      }
    ],
    "written": {
      "prompt": "On any school day, the probability that Mila's bus is late is 0.2 and the probability that it rains is 0.4. The two events are independent. (a) Draw a tree diagram. (b) Find P(late and rain). (c) Find P(neither late nor rain). (d) Find P(at least one of late or rain). (e) Over 50 school days, on how many days would you expect the bus to be late and it to rain?",
      "outline": "(a) First branches late 0.2 / not late 0.8; second branches rain 0.4 / no rain 0.6 on each. (b) 0.2 × 0.4 = 0.08. (c) 0.8 × 0.6 = 0.48. (d) 1 − 0.48 = 0.52. (e) 0.08 × 50 = 4 days. Multiplying along branches, complement used correctly."
    },
    "cards": [
      [
        "AND rule for independent events",
        "Multiply the probabilities."
      ],
      [
        "How many outcomes for two dice?",
        "36."
      ],
      [
        "P(at least one) shortcut",
        "1 − P(none)."
      ],
      [
        "Relative frequency",
        "Successes ÷ trials."
      ],
      [
        "Mutually exclusive",
        "Cannot happen at the same time; add their probabilities."
      ],
      [
        "Without replacement: what changes?",
        "Both the numerator and the denominator on the second pick."
      ]
    ],
    "practice": [
      {
        "prompt": "A fair coin is tossed and a fair six-sided die is rolled. (a) How many possible outcomes are there? (b) Find P(head and a 6). (c) Find P(tail and an even number).",
        "outline": "(a) 2 × 6 = 12. (b) 1/2 × 1/6 = 1/12. (c) 1/2 × 3/6 = 3/12 = 1/4. 1 + 1 + 2 marks."
      },
      {
        "prompt": "A box holds 10 mangoes, 3 of which are bad. Two mangoes are taken at random without replacement. (a) Draw a tree diagram. (b) Find P(both bad). (c) Find P(exactly one bad). (d) Find P(at least one bad). (e) If this is repeated 300 times (refilling the box each time), how many times would you expect both mangoes to be bad?",
        "outline": "(a) First: bad 3/10, good 7/10; second after bad: bad 2/9, good 7/9; after good: bad 3/9, good 6/9. (b) 3/10 × 2/9 = 6/90 = 1/15. (c) 3/10 × 7/9 + 7/10 × 3/9 = 21/90 + 21/90 = 42/90 = 7/15. (d) 1 − P(both good) = 1 − 42/90 = 48/90 = 8/15. Check: 1/15 + 7/15 + 7/15 = 1 ✓. (e) 300 × 1/15 = 20."
      }
    ]
  },
  {
    "id": "revision-g9-maths",
    "grade": 9,
    "title": "End of lower secondary revision",
    "summary": "A guided review of the key number, algebra, geometry and statistics skills from Grades 7 to 9, with exam technique.",
    "sections": [
      {
        "title": "Number and algebra",
        "body": "**Percentages:** increase Rs 800 by 15%: 800 × 1.15 = **Rs 920**. Decrease by 15%: 800 × 0.85 = **Rs 680**.\n\n**Index laws:** aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1.\n- (3x²y)(4xy³) = **12x³y⁴**\n\n**Linear equations:** 3(x − 2) = 2x + 5 → 3x − 6 = 2x + 5 → **x = 11**.\n\n**Simultaneous equations:** 2x + y = 9 and x − y = 3. Add: 3x = 12, **x = 4**, **y = 1**.\n\n**Quadratics:** x² − 7x + 10 = 0 → (x − 2)(x − 5) = 0 → **x = 2 or 5**.\n\n**Changing the subject:** v = u + at → t = (v − u)/a.\n\n**Proportion:** direct y = kx; inverse y = k/x. Find k first from a known pair."
      },
      {
        "title": "Geometry, statistics and probability",
        "body": "**Geometry:**\n- Angles in a triangle 180°; polygon interior sum (n − 2) × 180°.\n- **Pythagoras:** a² + b² = c². Legs 9 and 12 → c = √(81 + 144) = √225 = **15**.\n- **Trigonometry:** SOH CAH TOA.\n- **Similar shapes:** scale factor k for lengths, k² for areas.\n- **Circles:** C = 2πr, A = πr²; angle in a semicircle 90°; tangent ⊥ radius; cyclic quadrilateral opposite angles add to 180°.\n\n**Statistics:** mean, median, mode, range; grouped mean uses midpoints.\n\n**Sets:** n(A ∪ B) = n(A) + n(B) − n(A ∩ B).\n\n**Probability:** multiply along tree branches; P(not A) = 1 − P(A).\n\n*Example:* a bag has 5 blue and 3 white beads. Two are taken without replacement. P(both blue) = 5/8 × 4/7 = 20/56 = **5/14**."
      },
      {
        "title": "Exam technique",
        "body": "1. **Read the whole question.** Underline key words and units.\n2. **Show your working.** Method marks are given even if the final answer is wrong.\n3. **Check the marks.** A 1-mark question needs a short answer; a 4-mark one needs several steps.\n4. **Estimate first.** 4.9 × 19.8 ≈ 5 × 20 = 100, so 970 is wrong.\n5. **Rounding:** give answers to 3 significant figures (or as asked), and do not round in the middle of a calculation.\n6. **Units:** cm, cm², m³, Rs, minutes.\n7. **Check answers:** substitute solutions back into equations; check probabilities are between 0 and 1.\n8. **Geometry reasons:** write the property, for example ‘angles on a straight line add to 180°’.\n\n**Revision plan:** make a list of topics, mark each green (confident), amber (unsure) or red (weak). Spend most time on red and amber, practise past-style questions, and review mistakes with a parent."
      },
      {
        "title": "Ratio, percentages, inequalities and standard form",
        "body": "**Ratio:** share Rs 1 200 in the ratio 3 : 5. Total parts = 8; one part = Rs 150; shares **Rs 450** and **Rs 750**.\n\n**Reverse percentages:** after a 20% discount a fan costs Rs 2 400. The sale price is 80% of the original, so original = 2 400 ÷ 0.8 = **Rs 3 000**. (Not 2 400 × 1.2 = 2 880!)\n\n**Simple interest:** I = PRT/100. Rs 20 000 at 5% per year for 3 years: 20 000 × 5 × 3 ÷ 100 = **Rs 3 000**.\n\n**Inequalities:** solve like equations, but **reverse the sign** when you multiply or divide by a negative.\n- 3x − 5 < 13 → 3x < 18 → **x < 6**.\n- −2x ≥ 8 → **x ≤ −4**.\n- On a number line: open circle for < or >, filled circle for ≤ or ≥.\n\n**Standard form** A × 10ⁿ with 1 ≤ A < 10:\n- 52 000 = **5.2 × 10⁴**; 0.000 52 = **5.2 × 10⁻⁴**.\n- (3 × 10⁴) × (2 × 10³) = **6 × 10⁷**.\n\n**Straight-line graphs:** y = mx + c has gradient m and y-intercept c. The line through (0, 1) and (2, 7) has gradient 6 ÷ 2 = 3, so **y = 3x + 1**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1 (geometry, two steps).** In triangle ABC, angle B = 90°, AB = 8 cm and BC = 15 cm. Find AC and angle BAC.\n\n- AC = √(8² + 15²) = √(64 + 225) = √289 = **17 cm**.\n- tan(BAC) = opposite/adjacent = 15/8 = 1.875, so angle BAC = tan⁻¹(1.875) ≈ **61.9°**.\n\n**Example 2 (reverse percentage).** A phone's price rose by 15% to Rs 9 200. What was it before?\n\n- 9 200 ÷ 1.15 = **Rs 8 000**. Check: 8 000 × 1.15 = 9 200 ✓.\n\n**Example 3 (quadratic, a ≠ 1).** Solve 2x² + 7x − 4 = 0.\n\n- ac = −8: numbers 8 and −1. 2x² + 8x − x − 4 = 2x(x + 4) − 1(x + 4) = (2x − 1)(x + 4).\n- **x = 1/2 or x = −4**.\n\n**Example 4 (probability by listing).** Three fair coins are tossed. P(exactly two heads)?\n\n- 8 outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT. Exactly two heads: HHT, HTH, THH.\n- P = **3/8**.\n\n**Example 5 (sets).** 40 pupils: 22 take art, 25 take music, 4 take neither. Both = 22 + 25 − 36 = **11**."
      },
      {
        "title": "Common mistakes",
        "body": "1. **Reverse percentage by adding the percentage back.** Divide by the multiplier (0.8, 1.15), do not multiply by 1.2.\n2. **Inequality sign not reversed** when dividing by a negative number.\n3. **Standard form with A ≥ 10**, such as 52 × 10³; it must be 5.2 × 10⁴.\n4. **(a + b)² = a² + b².** Always expand both brackets.\n5. **Calculator in radians** in trigonometry questions.\n6. **Answers without units or reasons.** Write cm, Rs, °; give geometric reasons by name."
      }
    ],
    "facts": [
      {
        "name": "Percentage change",
        "note": "Multiply by 1 + r/100 to increase, 1 − r/100 to decrease."
      },
      {
        "name": "Index laws",
        "note": "aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1."
      },
      {
        "name": "Pythagoras' theorem",
        "note": "a² + b² = c², c the hypotenuse."
      },
      {
        "name": "SOH CAH TOA",
        "note": "sin = O/H, cos = A/H, tan = O/A."
      },
      {
        "name": "Tree diagrams",
        "note": "Multiply along branches, add between paths."
      },
      {
        "name": "Reverse percentage",
        "note": "Original = new amount ÷ multiplier, e.g. after a 20% cut, divide by 0.8."
      },
      {
        "name": "Inequalities",
        "note": "Solve like equations, but reverse the sign when multiplying or dividing by a negative."
      },
      {
        "name": "Standard form",
        "note": "A × 10ⁿ with 1 ≤ A < 10."
      }
    ],
    "quiz": [
      {
        "q": "Solve 3(x − 2) = 2x + 5.",
        "options": [
          "x = 11",
          "x = −1",
          "x = 3",
          "x = 7"
        ],
        "answer": 0,
        "why": "3x − 6 = 2x + 5, so x = 11."
      },
      {
        "q": "Simplify (3x²y)(4xy³).",
        "options": [
          "7x³y⁴",
          "12x²y³",
          "12x³y⁴",
          "12x³y³"
        ],
        "answer": 2,
        "why": "3 × 4 = 12; x² × x = x³; y × y³ = y⁴."
      },
      {
        "q": "Increase Rs 800 by 15%.",
        "options": [
          "Rs 815",
          "Rs 680",
          "Rs 1 200",
          "Rs 920"
        ],
        "answer": 3,
        "why": "800 × 1.15 = 920."
      },
      {
        "q": "A right-angled triangle has shorter sides 9 cm and 12 cm. Hypotenuse?",
        "options": [
          "21 cm",
          "15 cm",
          "13 cm",
          "108 cm"
        ],
        "answer": 1,
        "why": "81 + 144 = 225, √225 = 15."
      },
      {
        "q": "After a 20% discount a fan costs Rs 2 400. What was the original price?",
        "options": [
          "Rs 3 000",
          "Rs 2 880",
          "Rs 2 000",
          "Rs 2 900"
        ],
        "answer": 0,
        "why": "2 400 ÷ 0.8 = Rs 3 000."
      },
      {
        "q": "Solve 3x − 5 < 13.",
        "options": [
          "x > 6",
          "x < 6",
          "x < 8/3",
          "x < 18"
        ],
        "answer": 1,
        "why": "3x < 18, so x < 6."
      },
      {
        "q": "Share Rs 1 200 in the ratio 3 : 5. What is the larger share?",
        "options": [
          "Rs 450",
          "Rs 720",
          "Rs 750",
          "Rs 800"
        ],
        "answer": 2,
        "why": "One part = 1 200 ÷ 8 = 150; 5 × 150 = 750."
      },
      {
        "q": "Write 0.000 52 in standard form.",
        "options": [
          "52 × 10⁻⁵",
          "5.2 × 10⁴",
          "0.52 × 10⁻³",
          "5.2 × 10⁻⁴"
        ],
        "answer": 3,
        "why": "Move the decimal point 4 places right: 5.2 × 10⁻⁴."
      },
      {
        "q": "y ∝ x and y = 15 when x = 5. Find y when x = 8.",
        "options": [
          "24",
          "40",
          "18",
          "3"
        ],
        "answer": 0,
        "why": "k = 3, so y = 3 × 8 = 24."
      },
      {
        "q": "In a right-angled triangle, the angle is 30° and the opposite side is 6 cm. What is the hypotenuse?",
        "options": [
          "3 cm",
          "12 cm",
          "10.4 cm",
          "6.9 cm"
        ],
        "answer": 1,
        "why": "H = 6 ÷ sin 30° = 6 ÷ 0.5 = 12 cm."
      }
    ],
    "written": {
      "prompt": "(a) Solve the simultaneous equations 2x + y = 9 and x − y = 3. (b) Solve x² − 7x + 10 = 0 by factorising. (c) A bag has 5 blue and 3 white beads. Two beads are taken without replacement. Find the probability that both are blue. (d) A circle has radius 5 cm. Find its area using π ≈ 3.14.",
      "outline": "(a) Add: 3x = 12, x = 4; y = 9 − 8 = 1; check 4 − 1 = 3 ✓. (b) (x − 2)(x − 5) = 0, x = 2 or x = 5. (c) 5/8 × 4/7 = 20/56 = 5/14. (d) 3.14 × 25 = 78.5 cm². Working shown for each part, units given."
    },
    "cards": [
      [
        "Multiplier to increase by 15%",
        "1.15."
      ],
      [
        "a⁰ = ?",
        "1."
      ],
      [
        "Why show working?",
        "Method marks are given even if the final answer is wrong."
      ],
      [
        "Reverse a 20% discount",
        "Divide by 0.8."
      ],
      [
        "Solve −2x ≥ 8",
        "x ≤ −4 (sign reverses)."
      ],
      [
        "Simple interest formula",
        "I = PRT/100."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Find the simple interest on Rs 20 000 at 5% per year for 3 years. (b) Share Rs 900 in the ratio 2 : 7. (c) Solve 5x + 3 = 2x + 18.",
        "outline": "(a) 20 000 × 5 × 3 ÷ 100 = Rs 3 000. (b) 9 parts; one part Rs 100; Rs 200 and Rs 700. (c) 3x = 15, x = 5. 2 + 2 + 2 marks."
      },
      {
        "prompt": "(a) Triangle ABC has angle B = 90°, AB = 8 cm and BC = 15 cm. Find AC and angle BAC. (b) The price of a phone rose by 15% to Rs 9 200. Find the original price. (c) Solve 2x² + 7x − 4 = 0. (d) Three fair coins are tossed. Find the probability of exactly two heads.",
        "outline": "(a) AC = √(64 + 225) = √289 = 17 cm; tan(BAC) = 15/8, angle ≈ 61.9°. (b) 9 200 ÷ 1.15 = Rs 8 000. (c) (2x − 1)(x + 4) = 0, x = 1/2 or x = −4. (d) 3 of 8 outcomes: 3/8. Working shown for each part."
      }
    ]
  }
];
