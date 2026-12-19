import type { HsLesson } from "../types";

// Grade 11 maths: the full year, one lesson per unit of the year plan, in order.

export const g11Maths: HsLesson[] = [
  {
    id: "sequences-g11",
    grade: 11,
    title: "Sequences and patterns",
    summary: "Finding and using the nth term of linear, quadratic and geometric sequences.",
    sections: [
      {
        title: "Linear sequences",
        body: "A **linear** sequence goes up or down by the **same amount** each time (the **common difference**).\n\n5, 8, 11, 14, … has common difference **3**, so its nth term starts with **3n**.\n\n| n | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| 3n | 3 | 6 | 9 | 12 |\n| term | 5 | 8 | 11 | 14 |\n\nEach term is 2 more than 3n, so the **nth term = 3n + 2**.\n\n**Is 100 a term?** Solve 3n + 2 = 100 → 3n = 98 → n = 32.67. Not a whole number, so **100 is not a term**.\n\n**Is 101 a term?** 3n + 2 = 101 → n = 33. Yes, it is the **33rd term**.\n\nA decreasing sequence has a negative difference: 20, 17, 14, … has nth term **23 − 3n**."
      },
      {
        title: "Quadratic sequences",
        body: "If the **first differences** change but the **second differences** are constant, the sequence is **quadratic**: nth term = an² + bn + c.\n\n**Rule:** a = second difference ÷ 2.\n\nExample: 4, 9, 16, 25, 36…\n- First differences: 5, 7, 9, 11\n- Second differences: 2, 2, 2 → a = 1, so start with **n²**.\n\n| n | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| term | 4 | 9 | 16 | 25 |\n| n² | 1 | 4 | 9 | 16 |\n| term − n² | 3 | 5 | 7 | 9 |\n\nThe leftover 3, 5, 7, 9 is linear: **2n + 1**. So the nth term is **n² + 2n + 1** (which is (n + 1)²).\n\nAlways **check** with one term: n = 3 gives 9 + 6 + 1 = 16 ✓."
      },
      {
        title: "Geometric sequences and patterns",
        body: "A **geometric** sequence is **multiplied** by the same number (the **common ratio, r**) each time.\n\n3, 6, 12, 24, … has first term a = 3 and r = 2. **nth term = a × rⁿ⁻¹ = 3 × 2ⁿ⁻¹**.\n\n- 6th term = 3 × 2⁵ = **96**\n- 81, 27, 9, 3, … has r = 1/3, so the terms get smaller.\n\n**Growing patterns:** count the shapes (dots, tiles, matchsticks) in the first few diagrams, write the sequence, then find the rule.\n\nRavi builds squares in a row from matchsticks: 4, 7, 10, 13, … The difference is 3, so **3n + 1** matchsticks are needed for n squares. For 50 squares: 3 × 50 + 1 = **151 matchsticks**.\n\nIn an exam, always say *how* you found the rule: a short table of differences earns the method marks."
      },
      {
        title: "Special sequences and finding terms",
        body: "Some sequences appear so often that you should recognise them at sight:\n\n| Sequence | Terms | nth term |\n|---|---|---|\n| Square numbers | 1, 4, 9, 16, 25, … | **n²** |\n| Cube numbers | 1, 8, 27, 64, 125, … | **n³** |\n| Triangular numbers | 1, 3, 6, 10, 15, … | **½n(n + 1)** |\n| Powers of 2 | 2, 4, 8, 16, 32, … | **2ⁿ** |\n| Fibonacci-type | 1, 1, 2, 3, 5, 8, … | each term = sum of the two before |\n\nMany exam sequences are built from these. For example 2, 5, 10, 17, 26, … is **n² + 1**, and 0, 3, 8, 15, 24, … is **n² − 1**. Spotting \"one more than the squares\" saves a lot of working.\n\n**Cubic sequences** (Extended level) have constant **third** differences. 2, 9, 28, 65, 126, … is **n³ + 1**. If you see a sequence that is not linear or quadratic, compare it with the cubes.\n\n**Using an nth term:**\n- To find a term, **substitute**: if the nth term is 2n² − 3, the 5th term is 2 × 25 − 3 = **47**.\n- To find which term has a given value, **set up an equation and solve**. If the answer is not a positive whole number, the value is not in the sequence.\n- To find **the first term over** a value, solve the equation and round **up**: 4n + 3 > 100 gives n > 24.25, so the 25th term (103) is the first one above 100.\n\n**Combining sequences:** the nth term of the fractions 1/3, 2/5, 3/7, 4/9, … is found by working on the tops (n) and the bottoms (2n + 1) separately, giving **n/(2n + 1)**."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (linear).** Find the nth term of 17, 13, 9, 5, … and the first negative term.\n- Difference = −4, so start with −4n.\n- n = 1: −4 + ? = 17 → add 21. nth term = **21 − 4n**.\n- 21 − 4n < 0 → 4n > 21 → n > 5.25, so n = 6. The 6th term is 21 − 24 = **−3**.\n\n**Example 2 (quadratic, with a ≠ 1).** Find the nth term of 5, 14, 27, 44, 65, …\n- First differences: 9, 13, 17, 21. Second differences: 4, 4, 4. So a = 4 ÷ 2 = **2**: start with 2n².\n- 2n²: 2, 8, 18, 32, 50. Term − 2n²: 3, 6, 9, 12, 15, which is **3n**.\n- nth term = **2n² + 3n**. Check n = 3: 18 + 9 = 27 ✓.\n\n**Example 3 (geometric).** A geometric sequence has 2nd term 12 and 5th term 324. Find the first term and the common ratio.\n- ar = 12 and ar⁴ = 324. Divide: r³ = 27, so **r = 3**.\n- a = 12 ÷ 3 = **4**. The sequence is 4, 12, 36, 108, 324, …\n\n**Example 4 (pattern problem).** Square tables are pushed together in a row for a wedding: 1 table seats 6, 2 tables seat 10, 3 tables seat 14.\n- Difference 4, so chairs = **4n + 2**.\n- How many tables for 90 guests? 4n + 2 ≥ 90 → n ≥ 22, so **22 tables** (exactly 90 seats)."
      },
      {
        title: "Common mistakes",
        body: "- **Writing n + 3 instead of 3n + …** The difference goes in front of n, not added to it. Test your rule with n = 1 and n = 2.\n- **Forgetting to halve the second difference.** If the second difference is 6, the sequence starts with **3n²**, not 6n².\n- **Using rⁿ instead of rⁿ⁻¹** for geometric sequences. The first term is a × r⁰ = a, so the power is always one less than the term number.\n- **Answering \"Is 100 a term?\" with just \"no\".** You must show the equation and that n is not a whole number.\n- **Rounding the wrong way** when asked for the first term above a value: always round **up** to the next whole number and check that term.\n- **Subtracting n² from the wrong row** in a quadratic table. Line up the term, the an² row and the leftover row carefully."
      },
      {
        title: "Exam tips",
        body: "- Show a **difference table** even when you can see the answer; it earns the method mark.\n- After finding a formula, **check it against two terms** you were given.\n- In \"show that\" pattern questions, explain in words why the rule works, e.g. *each new square adds 3 matchsticks to the 1 we started with*.\n- Questions often chain: (a) next term, (b) nth term, (c) solve an equation with it. Use your part (b) answer in part (c) even if you are unsure; you can still earn the method marks."
      }
    ],
    facts: [
      {
        name: "Linear nth term",
        note: "nth term = dn + (first term − d), where d is the common difference."
      },
      {
        name: "Quadratic sequence",
        note: "Constant second difference; the coefficient of n² is half the second difference."
      },
      {
        name: "Geometric nth term",
        note: "nth term = a × rⁿ⁻¹, where a is the first term and r the common ratio."
      },
      {
        name: "Is it a term?",
        note: "Set the nth term equal to the number and solve: it is a term only if n is a positive whole number."
      },
      {
        name: "Triangular numbers",
        note: "1, 3, 6, 10, 15, …; nth term ½n(n + 1)."
      },
      {
        name: "First term above a value",
        note: "Solve nth term > value and round n up to the next whole number."
      }
    ],
    quiz: [
      {
        q: "What is the nth term of 5, 8, 11, 14, …?",
        options: [
          "n + 3",
          "5n",
          "3n + 2",
          "3n + 5"
        ],
        answer: 2,
        why: "The difference is 3, and 3n + 2 gives 5 when n = 1."
      },
      {
        q: "What is the next term of 2, 6, 12, 20, 30, …?",
        options: [
          "42",
          "40",
          "36",
          "44"
        ],
        answer: 0,
        why: "The differences are 4, 6, 8, 10, so the next difference is 12: 30 + 12 = 42."
      },
      {
        q: "What is the nth term of 2, 6, 12, 20, 30, …?",
        options: [
          "2n²",
          "n² + 2",
          "4n − 2",
          "n² + n"
        ],
        answer: 3,
        why: "The second difference is 2, so start with n²; the leftover 1, 2, 3, 4 is n, giving n² + n."
      },
      {
        q: "What is the 10th term of 3, 6, 12, 24, …?",
        options: [
          "768",
          "1536",
          "3072",
          "60"
        ],
        answer: 1,
        why: "3 × 2⁹ = 3 × 512 = 1536."
      },
      {
        q: "What is the nth term of 17, 13, 9, 5, …?",
        options: [
          "21 − 4n",
          "4n + 13",
          "17 − 4n",
          "13 − 4n"
        ],
        answer: 0,
        why: "The difference is −4, and 21 − 4 = 17 for the first term."
      },
      {
        q: "The second differences of a quadratic sequence are all 6. What is the coefficient of n²?",
        options: [
          "6",
          "3",
          "12",
          "2"
        ],
        answer: 1,
        why: "The coefficient of n² is half the second difference: 6 ÷ 2 = 3."
      },
      {
        q: "What is the nth term of 2, 5, 10, 17, 26, …?",
        options: [
          "3n − 1",
          "n² + 2",
          "n² + 1",
          "2n² − 1"
        ],
        answer: 2,
        why: "Each term is one more than a square number."
      },
      {
        q: "A geometric sequence has a = 4 and r = 3. What is the 5th term?",
        options: [
          "972",
          "108",
          "60",
          "324"
        ],
        answer: 3,
        why: "4 × 3⁴ = 4 × 81 = 324."
      },
      {
        q: "The nth term of a sequence is 4n + 3. Which is the first term greater than 100?",
        options: [
          "103",
          "99",
          "100",
          "107"
        ],
        answer: 0,
        why: "4n + 3 > 100 gives n > 24.25, so n = 25 and the term is 103."
      },
      {
        q: "What is the 10th triangular number?",
        options: [
          "45",
          "55",
          "100",
          "50"
        ],
        answer: 1,
        why: "½ × 10 × 11 = 55."
      }
    ],
    written: {
      prompt: "Mila makes a pattern of tiles. The numbers of tiles in the first five patterns are 3, 8, 15, 24, 35. (a) Write down the next two terms. (b) Find an expression for the nth term. (c) Which pattern uses exactly 168 tiles? Show your working.",
      outline: "(a) Differences 5, 7, 9, 11, so the next terms are 35 + 13 = 48 and 48 + 15 = 63. (b) Second difference 2, so a = 1; term − n² gives 2, 4, 6, 8, 10 = 2n; nth term = n² + 2n. Check n = 2: 4 + 4 = 8. (c) n² + 2n = 168 → n² + 2n − 168 = 0 → (n + 14)(n − 12) = 0 → n = 12 (n = −14 rejected). The 12th pattern."
    },
    cards: [
      [
        "How do you know a sequence is quadratic?",
        "The second differences are constant."
      ],
      [
        "Coefficient of n² in a quadratic sequence",
        "Half the second difference."
      ],
      [
        "nth term of a geometric sequence",
        "a × rⁿ⁻¹"
      ],
      [
        "nth term of 7, 11, 15, 19, …",
        "4n + 3"
      ],
      [
        "nth term of the triangular numbers",
        "½n(n + 1)"
      ],
      [
        "nth term of 2, 5, 10, 17, …",
        "n² + 1"
      ],
      [
        "A geometric sequence has ar = 12 and ar⁴ = 324. Find r.",
        "r³ = 27, so r = 3."
      ]
    ],
    practice: [
      {
        prompt: "The nth term of a sequence is 5n − 2. (a) Write down the first three terms. (b) Find the 20th term. (c) Show that 150 is not a term of the sequence.",
        outline: "(a) 3, 8, 13 [1]. (b) 5 × 20 − 2 = 98 [1]. (c) 5n − 2 = 150 → 5n = 152 → n = 30.4 [1], not a whole number, so 150 is not a term [1]."
      },
      {
        prompt: "The first four terms of a sequence are 7, 16, 29, 46. (a) Find the nth term. (b) Find the 10th term. (c) Which term is equal to 277?",
        outline: "(a) First differences 9, 13, 17; second difference 4, so the coefficient of n² is 2 [1]. Term − 2n²: 5, 8, 11, 14, which is 3n + 2 [1]. nth term = 2n² + 3n + 2 [1]. (b) 200 + 30 + 2 = 232 [1]. (c) 2n² + 3n + 2 = 277 → 2n² + 3n − 275 = 0 [1] → (2n + 25)(n − 11) = 0 [1] → n = 11 (n = −12.5 rejected), so it is the 11th term [1]."
      }
    ]
  },
  {
    id: "inequalities-g11",
    grade: 11,
    title: "Linear programming with inequalities",
    summary: "Solving inequalities, showing them as regions on a graph, and using the region to find the best (maximum or minimum) result.",
    sections: [
      {
        title: "Solving and graphing inequalities",
        body: "Solve inequalities like equations, with one extra rule: **multiplying or dividing by a negative number reverses the sign**.\n\n- 3x − 5 < 7 → 3x < 12 → **x < 4**\n- −2x ≥ 6 → **x ≤ −3** (sign reversed)\n- −3 < 2x + 1 ≤ 7 → −4 < 2x ≤ 6 → **−2 < x ≤ 3**; the integers are −1, 0, 1, 2, 3.\n\n**On a graph**, each inequality is a **region**:\n1. Draw the boundary line (y = 2x + 1, x + y = 6…).\n2. Use a **solid line** for ≤ or ≥, and a **broken (dashed) line** for < or >.\n3. Test a point not on the line, such as (0, 0). If it satisfies the inequality, that side is wanted.\n\nIn Cambridge papers you are usually told whether to **shade the unwanted region** (leaving the answer region clear) or the wanted one. Read the instruction carefully."
      },
      {
        title: "Setting up a linear programming problem",
        body: "Linear programming turns a real situation into inequalities.\n\n**Example:** Kavi's stall sells x small and y large boxes of samoussas each morning.\n- He sells **at least 2 small** boxes: x ≥ 2\n- He sells **at least 1 large** box: y ≥ 1\n- He has room for **at most 10 boxes**: x + y ≤ 10\n- He has enough pastry for 2x + y ≤ 14\n\nThe **feasible region** is where all four are true. Its corners (vertices) are found by solving pairs of boundary equations. For x + y = 10 and 2x + y = 14, subtracting gives x = 4, y = 6.\n\nThe corners are (2, 1), (2, 8), (4, 6) and (6.5, 1). Because boxes are whole numbers, only points with **integer coordinates** count."
      },
      {
        title: "Finding the best value",
        body: "The quantity to make as large (or small) as possible is the **objective**, e.g. profit P = 30x + 50y rupees.\n\nThe best value always lies at or near a **corner** of the region. Test the corners with whole-number coordinates:\n\n| Point | P = 30x + 50y |\n|---|---|\n| (2, 8) | 60 + 400 = **Rs 460** |\n| (4, 6) | 120 + 300 = Rs 420 |\n| (6, 1) | 180 + 50 = Rs 230 |\n\nKavi's best plan is **2 small and 8 large** boxes, for Rs 460.\n\n**Search line method:** draw a line such as 30x + 50y = 300 and slide it parallel across the region; the last point it touches gives the maximum.\n\nAlways answer in **context**: say how many of each item, and the profit."
      },
      {
        title: "Describing a region with inequalities",
        body: "Sometimes the region is drawn for you and **you** must write the inequalities.\n\n**Method for each boundary line:**\n1. Find the equation of the line (vertical lines are x = …, horizontal lines are y = …, others y = mx + c).\n2. Pick a point **inside** the region, such as (1, 2).\n3. Substitute it to decide between < and >. Use ≤ or ≥ if the line is solid.\n\n**Example:** a triangle is bounded by the y-axis, the line y = x and the line x + y = 6, and the region is above y = x.\n- Point (1, 3) is inside. 1 ≥ 0, so **x ≥ 0**.\n- 3 ≥ 1, so **y ≥ x**.\n- 1 + 3 = 4 ≤ 6, so **x + y ≤ 6**.\n\n**Quadratic inequalities (Extended):** x² < 10 means −√10 < x < √10, about −3.16 < x < 3.16. The integers are −3, −2, −1, 0, 1, 2, 3. Remember that a **square has two roots**, one positive and one negative.\n\n**Key words to inequalities:**\n\n| Words | Inequality |\n|---|---|\n| at least 5 | ≥ 5 |\n| at most 12 / no more than 12 | ≤ 12 |\n| more than 3 | > 3 |\n| fewer than 8 | < 8 |\n| twice as many x as y, at least | x ≥ 2y |"
      },
      {
        title: "Worked examples",
        body: "**Example 1.** Solve 5 − 2x ≤ 11.\n- Subtract 5: −2x ≤ 6.\n- Divide by −2 and **reverse** the sign: **x ≥ −3**.\n\n**Example 2.** The region R is defined by x ≥ 0, y ≥ x and x + y ≤ 6. Find the greatest value of 2x + y in R.\n- Vertices: (0, 0); (0, 6) where x = 0 meets x + y = 6; and (3, 3) where y = x meets x + y = 6.\n- Test: (0, 0) → 0; (0, 6) → 6; (3, 3) → 6 + 3 = **9**.\n- The greatest value is **9**, at (3, 3).\n\n**Example 3 (minimising cost).** A school needs transport for at least 120 students. A minibus seats 15 and costs Rs 3 000; a van seats 8 and costs Rs 1 800. Only 6 minibuses and 8 vans are available. Let x = minibuses, y = vans.\n- Inequalities: **15x + 8y ≥ 120**, **0 ≤ x ≤ 6**, **0 ≤ y ≤ 8**.\n- Cost C = 3 000x + 1 800y, to be **minimised**.\n- Test whole-number points on the edge of the region:\n\n| x | smallest y | Cost (Rs) |\n|---|---|---|\n| 6 | 4 (90 + 32 = 122) | 18 000 + 7 200 = **25 200** |\n| 5 | 6 (75 + 48 = 123) | 15 000 + 10 800 = 25 800 |\n| 4 | 8 (60 + 64 = 124) | 12 000 + 14 400 = 26 400 |\n\nWith x = 3 even 8 vans are not enough (45 + 64 = 109). Cheapest: **6 minibuses and 4 vans, Rs 25 200**."
      },
      {
        title: "Common mistakes",
        body: "- **Not reversing the sign** when dividing by a negative. Check with a number: if x ≥ −3, then x = 0 should work in 5 − 2x ≤ 11 (5 ≤ 11 ✓).\n- **Wrong line style.** Solid for ≤ and ≥, broken for < and >.\n- **Shading the wrong side.** Always test a point; do not guess from \"below\" or \"above\" for lines like x + 2y ≤ 8.\n- **Giving a vertex with fractions** as the answer when the items must be whole numbers. Check nearby whole-number points that are inside the region.\n- **Forgetting x ≥ 0 and y ≥ 0**: you cannot make a negative number of cakes.\n- **Not answering in context.** Write \"8 large boxes and 2 small boxes, profit Rs 460\", not just (2, 8)."
      },
      {
        title: "Exam tips",
        body: "- Draw boundary lines across the **whole** grid with a ruler; plot two or three points on each line first.\n- Label each line with its equation so the examiner can follow you.\n- If you are told to **leave the required region unshaded**, shade the side you do **not** want.\n- For \"maximum\" or \"minimum\" questions, a small table of vertices and values is quick and earns method marks."
      }
    ],
    facts: [
      {
        name: "Reversing the sign",
        note: "Multiplying or dividing both sides by a negative number reverses the inequality sign."
      },
      {
        name: "Solid or broken line",
        note: "Solid for ≤ and ≥ (boundary included); broken for < and > (boundary not included)."
      },
      {
        name: "Feasible region",
        note: "The region where all the inequalities are true at the same time."
      },
      {
        name: "Optimum",
        note: "The maximum or minimum of the objective is found at or near a vertex of the feasible region."
      },
      {
        name: "Words to symbols",
        note: "At least → ≥; at most / no more than → ≤; more than → >; fewer than → <."
      },
      {
        name: "Whole-number answers",
        note: "When the variables count objects, test whole-number points inside the region near the best vertex."
      }
    ],
    quiz: [
      {
        q: "Solve 3x − 5 < 7.",
        options: [
          "x < 2/3",
          "x < 4",
          "x > 4",
          "x < 12"
        ],
        answer: 1,
        why: "Add 5: 3x < 12, then divide by 3: x < 4."
      },
      {
        q: "Solve −2x ≥ 6.",
        options: [
          "x ≥ −3",
          "x ≥ 3",
          "x ≤ 3",
          "x ≤ −3"
        ],
        answer: 3,
        why: "Dividing by −2 reverses the sign: x ≤ −3."
      },
      {
        q: "Which point satisfies both x + y ≤ 5 and y > x?",
        options: [
          "(1, 3)",
          "(3, 1)",
          "(2, 4)",
          "(4, 4)"
        ],
        answer: 0,
        why: "1 + 3 = 4 ≤ 5 and 3 > 1; each other point fails one inequality."
      },
      {
        q: "How many integers n satisfy −3 < 2n + 1 ≤ 7?",
        options: [
          "3",
          "4",
          "5",
          "6"
        ],
        answer: 2,
        why: "−4 < 2n ≤ 6 gives −2 < n ≤ 3: the integers −1, 0, 1, 2, 3."
      },
      {
        q: "Solve 5 − 2x ≤ 11.",
        options: [
          "x ≤ −3",
          "x ≥ 3",
          "x ≥ −3",
          "x ≤ 8"
        ],
        answer: 2,
        why: "−2x ≤ 6; dividing by −2 reverses the sign, giving x ≥ −3."
      },
      {
        q: "Which inequality describes the region below the solid line y = 2, including the line?",
        options: [
          "y < 2",
          "y ≥ 2",
          "x ≤ 2",
          "y ≤ 2"
        ],
        answer: 3,
        why: "Below means smaller y-values, and a solid line means the line is included."
      },
      {
        q: "A van can carry at most 12 boxes of x apples and y pears. Which inequality fits?",
        options: [
          "x + y ≤ 12",
          "x + y ≥ 12",
          "x + y < 12",
          "xy ≤ 12"
        ],
        answer: 0,
        why: "\"At most 12\" means the total is 12 or fewer."
      },
      {
        q: "The vertices of a feasible region are (0, 6), (4, 4) and (7, 0). Where is P = 20x + 30y greatest?",
        options: [
          "(0, 6)",
          "(4, 4)",
          "(7, 0)",
          "(0, 0)"
        ],
        answer: 1,
        why: "P is 180 at (0, 6), 200 at (4, 4) and 140 at (7, 0)."
      },
      {
        q: "How many integers satisfy x² < 10?",
        options: [
          "3",
          "4",
          "7",
          "6"
        ],
        answer: 2,
        why: "x can be −3, −2, −1, 0, 1, 2 or 3, because 4² = 16 is too big."
      },
      {
        q: "When is (0, 0) not a good test point for a boundary line?",
        options: [
          "When the line is solid",
          "When the line is horizontal",
          "When the inequality uses ≥",
          "When the line passes through the origin"
        ],
        answer: 3,
        why: "A point on the line cannot tell you which side is wanted."
      }
    ],
    written: {
      prompt: "Leena bakes x cakes and y tarts for a school fair. Her oven holds at most 10 items, so x + y ≤ 10. She has 16 kg of flour; a cake uses 1 kg and a tart 2 kg. (a) Write the flour inequality. (b) Find the vertices of the feasible region (with x ≥ 0, y ≥ 0). (c) The profit is Rs 40 per cake and Rs 60 per tart. How many of each should she bake for the greatest profit, and what is it?",
      outline: "(a) x + 2y ≤ 16. (b) Solving x + y = 10 and x + 2y = 16: y = 6, x = 4. Vertices (0, 0), (10, 0), (4, 6), (0, 8). (c) P = 40x + 60y: (10, 0) gives 400; (4, 6) gives 160 + 360 = 520; (0, 8) gives 480. Best: 4 cakes and 6 tarts, profit Rs 520. Answer stated in context."
    },
    cards: [
      [
        "When does an inequality sign reverse?",
        "When you multiply or divide by a negative number."
      ],
      [
        "Line style for y < 3",
        "Broken (dashed): the line itself is not included."
      ],
      [
        "Where is the maximum in linear programming?",
        "At or near a vertex of the feasible region."
      ],
      [
        "\"At least 5\" as an inequality",
        "≥ 5"
      ],
      [
        "How do you find a vertex of the feasible region?",
        "Solve the two boundary equations simultaneously."
      ],
      [
        "Integers satisfying x² < 10",
        "−3, −2, −1, 0, 1, 2, 3"
      ]
    ],
    practice: [
      {
        prompt: "(a) Solve 4x + 3 > 2x − 9. (b) List the integers that satisfy −1 ≤ 3x + 2 < 11.",
        outline: "(a) 2x > −12 [1], x > −6 [1]. (b) −3 ≤ 3x < 9 [1], −1 ≤ x < 3 [1], integers −1, 0, 1, 2 [1]."
      },
      {
        prompt: "A school needs transport for at least 120 students. A minibus seats 15 and costs Rs 3 000 to hire; a van seats 8 and costs Rs 1 800. At most 6 minibuses and 8 vans are available. The school hires x minibuses and y vans. (a) Write down three inequalities (other than x ≥ 0, y ≥ 0). (b) Find the cheapest way to transport the students and its cost.",
        outline: "(a) 15x + 8y ≥ 120 [1], x ≤ 6 [1], y ≤ 8 [1]. (b) Cost C = 3 000x + 1 800y [1]. Testing points: (6, 4) costs Rs 25 200; (5, 6) Rs 25 800; (4, 8) Rs 26 400; x = 3 is impossible because 45 + 64 < 120 [2]. Cheapest: 6 minibuses and 4 vans, Rs 25 200 [1]."
      }
    ]
  },
  {
    id: "graphs-g11",
    grade: 11,
    title: "Curved graphs, gradients and areas",
    summary: "Drawing quadratic, cubic, reciprocal and exponential graphs, estimating gradients with tangents, and finding areas under graphs.",
    sections: [
      {
        title: "Drawing curved graphs",
        body: "Make a **table of values**, plot the points accurately and join them with a **smooth curve** (no ruler, no straight segments).\n\n| Type | Example | Shape |\n|---|---|---|\n| Quadratic | y = x² − 2x − 3 | ∪ shape (∩ if x² is negative) |\n| Cubic | y = x³ − 4x | S-shaped curve |\n| Reciprocal | y = 4/x | two separate branches; never touches the axes |\n| Exponential | y = 2ˣ | grows faster and faster; always above the x-axis |\n\nTable for y = x² − 2x − 3:\n\n| x | −2 | −1 | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|---|---|\n| y | 5 | 0 | −3 | −4 | −3 | 0 | 5 |\n\nThe curve crosses the x-axis at x = −1 and x = 3: these are the **solutions of x² − 2x − 3 = 0**. Its lowest point (the **turning point**) is (1, −4).\n\nTo solve x² − 2x − 3 = 2, read off where the curve meets the line **y = 2**."
      },
      {
        title: "Gradient of a curve",
        body: "A curve's steepness changes, so its **gradient at a point** is the gradient of the **tangent** there: a straight line that just touches the curve.\n\n1. Draw the tangent carefully with a ruler.\n2. Choose two points far apart on the tangent.\n3. Gradient = **change in y ÷ change in x**.\n\nExample: a tangent passes through (1, 2) and (3, 10). Gradient = (10 − 2) ÷ (3 − 1) = 8 ÷ 2 = **4**.\n\nA tangent sloping **down** to the right has a **negative** gradient. At a turning point the gradient is **0**.\n\n**What the gradient means:**\n- distance–time graph → **speed**\n- speed–time graph → **acceleration**\n- cost–quantity graph → cost per item\n\nAnswers from tangents are estimates, so examiners accept a range of values."
      },
      {
        title: "Area under a graph",
        body: "The **area under a speed–time graph** gives the **distance travelled**.\n\nSplit the area into rectangles, triangles and trapezia:\n- triangle: ½ × base × height\n- trapezium: ½ × (a + b) × h\n\n**Example:** a car accelerates from rest to 20 m/s in 10 s, then travels at 20 m/s for 30 s.\n- Triangle: ½ × 10 × 20 = 100 m\n- Rectangle: 30 × 20 = 600 m\n- **Total distance = 700 m**\n\nAcceleration in the first part = 20 ÷ 10 = **2 m/s²** (the gradient).\n\nFor a **curved** speed–time graph, estimate the area by splitting it into strips (trapezia) of equal width, or by counting squares. Say whether your estimate is an over- or under-estimate: if the curve bends away from the straight edges, the trapezia miss some area.\n\nAverage speed = **total distance ÷ total time**."
      },
      {
        title: "Solving equations with graphs",
        body: "The **x-coordinates of the points where two graphs cross** are the solutions of the equation formed by setting them equal.\n\n- Roots of x² − 2x − 3 = 0: where y = x² − 2x − 3 crosses the **x-axis** (y = 0): **x = −1 and x = 3**.\n- Solutions of x² − 2x − 3 = x + 1: where the curve meets the **line y = x + 1**. Algebra check: x² − 3x − 4 = 0 → (x − 4)(x + 1) = 0 → **x = −1 or x = 4**.\n\n**Choosing the line to draw.** You have the graph of y = x² − 2x − 3 and need to solve x² − 4x + 1 = 0.\n1. Rearrange so the left side is the curve: x² − 2x − 3 = **2x − 4** (add 2x − 4 to both sides of x² − 4x + 1 = 0).\n2. Draw **y = 2x − 4** on the same axes.\n3. Read the x-coordinates of the crossing points: about **x = 0.3 and x = 3.7** (exact values 2 ± √3).\n\n**Exponential graphs** show growth and decay. y = 2ˣ gives:\n\n| x | −1 | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|---|\n| y | 0.5 | 1 | 2 | 4 | 8 |\n\nIt passes through **(0, 1)** and never goes below the x-axis. A graph like y = 50 × 0.8ˣ shows **decay**, for example the value of a phone losing 20% each year.\n\n**Recognising graphs from their shape:** straight line (linear), ∪ or ∩ (quadratic), S-shape (cubic), two branches in opposite quadrants (reciprocal), steep rise from near the x-axis (exponential)."
      },
      {
        title: "Worked examples",
        body: "**Example 1.** Use the graph of y = x² − 2x − 3 to solve x² − 2x − 3 = 2.\n- Draw the horizontal line **y = 2**.\n- It meets the curve at about **x = −1.4 and x = 3.4** (exact: 1 ± √6 ≈ −1.45 and 3.45).\n\n**Example 2 (gradient).** A tangent drawn to a curve at x = 3 passes through (2, 1) and (5, 10).\n- Gradient = (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = **3**.\n\n**Example 3 (area under a curve).** A cyclist's speed v m/s is recorded every 2 seconds:\n\n| t (s) | 0 | 2 | 4 | 6 |\n|---|---|---|---|---|\n| v (m/s) | 0 | 6 | 10 | 12 |\n\nUse three trapezia of width 2:\n- ½ × 2 × (0 + 6) = 6\n- ½ × 2 × (6 + 10) = 16\n- ½ × 2 × (10 + 12) = 22\n- Estimated distance = **44 m**.\n\nThe curve bends **above** the straight tops of the trapezia (it is rising but flattening), so the trapezia sit under it and 44 m is an **underestimate**.\n\n**Example 4 (deceleration).** A bus slows from 18 m/s to rest in 12 s. Gradient = (0 − 18) ÷ 12 = −1.5, so the **deceleration is 1.5 m/s²**. Distance = ½ × 12 × 18 = **108 m**."
      },
      {
        title: "Common mistakes",
        body: "- **Joining points with straight lines** or drawing a flat bottom on a parabola. Use one smooth curve through all the points.\n- **Squaring negatives wrongly** in tables: for x = −2, x² = **+4**, and −2x = **+4**.\n- **Drawing a tangent that cuts the curve.** It should touch the curve at one point and lie along it there.\n- **Reading the gradient from the grid squares** instead of the scales. Always use the axis values.\n- **Forgetting units**: an area under a speed–time graph in m/s × s gives **metres**.\n- **Joining the two branches** of a reciprocal graph across the y-axis. The curve is not defined at x = 0."
      },
      {
        title: "Exam tips",
        body: "- Fill in the table carefully first: one wrong value spoils the curve. If a point looks out of line, recalculate it.\n- Plot points with small, neat crosses and use a sharp pencil.\n- When asked to \"use your graph\", show the lines you drew (e.g. a dashed line at y = 2) so the examiner can see your method.\n- Give answers read from graphs to a sensible accuracy, usually to the nearest small square."
      }
    ],
    facts: [
      {
        name: "Gradient of a curve",
        note: "Draw the tangent at the point; gradient = change in y ÷ change in x."
      },
      {
        name: "Area under speed–time graph",
        note: "Equals the distance travelled."
      },
      {
        name: "Gradient of speed–time graph",
        note: "Equals the acceleration; a negative gradient is a deceleration."
      },
      {
        name: "Reciprocal graph y = k/x",
        note: "Two branches that approach but never touch the axes."
      },
      {
        name: "Solving with two graphs",
        note: "The solutions of f(x) = g(x) are the x-coordinates of the points where y = f(x) and y = g(x) intersect."
      },
      {
        name: "Exponential graph y = aˣ",
        note: "Passes through (0, 1), always above the x-axis; grows if a > 1, decays if 0 < a < 1."
      },
      {
        name: "Trapezium rule estimate",
        note: "Split the area into trapezia of equal width; it under- or overestimates depending on which way the curve bends."
      }
    ],
    quiz: [
      {
        q: "For y = x² − 2x − 3, what is y when x = −1?",
        options: [
          "−4",
          "−6",
          "2",
          "0"
        ],
        answer: 3,
        why: "(−1)² − 2(−1) − 3 = 1 + 2 − 3 = 0."
      },
      {
        q: "A tangent to a curve passes through (1, 2) and (3, 10). What is its gradient?",
        options: [
          "2",
          "4",
          "6",
          "8"
        ],
        answer: 1,
        why: "(10 − 2) ÷ (3 − 1) = 8 ÷ 2 = 4."
      },
      {
        q: "A car accelerates uniformly from rest to 20 m/s in 10 s. How far does it travel?",
        options: [
          "200 m",
          "20 m",
          "100 m",
          "2 m"
        ],
        answer: 2,
        why: "Area of the triangle: ½ × 10 × 20 = 100 m."
      },
      {
        q: "Which graph has two separate branches that never touch the axes?",
        options: [
          "y = 4/x",
          "y = x²",
          "y = x³",
          "y = 2ˣ"
        ],
        answer: 0,
        why: "A reciprocal graph is undefined at x = 0 and never reaches y = 0."
      },
      {
        q: "What is the value of y = 2ˣ when x = −1?",
        options: [
          "0.5",
          "−2",
          "2",
          "0"
        ],
        answer: 0,
        why: "2⁻¹ = 1/2 = 0.5."
      },
      {
        q: "You have the graph of y = x² − 2x − 3. Which line should you draw to solve x² − 2x − 3 = x + 1?",
        options: [
          "y = x − 1",
          "y = x + 1",
          "y = 0",
          "x = 1"
        ],
        answer: 1,
        why: "Draw y = right-hand side; the crossing points give the solutions."
      },
      {
        q: "A trapezium under a speed–time graph has parallel sides 6 m/s and 10 m/s and width 2 s. What distance does it show?",
        options: [
          "32 m",
          "8 m",
          "16 m",
          "60 m"
        ],
        answer: 2,
        why: "½ × 2 × (6 + 10) = 16 m."
      },
      {
        q: "What does the gradient of a distance–time graph give?",
        options: [
          "The acceleration",
          "The distance",
          "The time taken",
          "The speed"
        ],
        answer: 3,
        why: "Gradient = change in distance ÷ change in time = speed."
      },
      {
        q: "Where does y = x² − 2x − 3 cross the y-axis?",
        options: [
          "(0, −3)",
          "(−3, 0)",
          "(0, 3)",
          "(3, 0)"
        ],
        answer: 0,
        why: "At x = 0, y = 0 − 0 − 3 = −3."
      },
      {
        q: "A bus slows from 18 m/s to rest in 12 s. What is its deceleration?",
        options: [
          "6 m/s²",
          "1.5 m/s²",
          "216 m/s²",
          "0.67 m/s²"
        ],
        answer: 1,
        why: "18 ÷ 12 = 1.5 m/s²."
      }
    ],
    written: {
      prompt: "A Metro Express tram starts from rest and accelerates uniformly to 15 m/s in 20 s. It travels at 15 m/s for 60 s, then slows uniformly to rest in 20 s. (a) Sketch the speed–time graph. (b) Find the acceleration in the first 20 s. (c) Find the total distance travelled. (d) Find the average speed for the journey.",
      outline: "(a) Graph rising from (0, 0) to (20, 15), flat to (80, 15), down to (100, 0), axes labelled. (b) 15 ÷ 20 = 0.75 m/s². (c) ½ × 20 × 15 = 150 m; 60 × 15 = 900 m; ½ × 20 × 15 = 150 m; total 1200 m (or trapezium ½ × (100 + 60) × 15 = 1200 m). (d) 1200 ÷ 100 = 12 m/s."
    },
    cards: [
      [
        "What does the area under a speed–time graph give?",
        "The distance travelled."
      ],
      [
        "Gradient at a turning point",
        "Zero."
      ],
      [
        "Shape of y = x³ − 4x",
        "S-shaped cubic curve."
      ],
      [
        "How do you find the gradient of a curve at a point?",
        "Draw the tangent and find its gradient."
      ],
      [
        "To solve f(x) = g(x) with graphs…",
        "Read the x-coordinates where the two graphs cross."
      ],
      [
        "Point every graph y = aˣ passes through",
        "(0, 1)"
      ],
      [
        "Units of area under a speed–time graph (m/s against s)",
        "Metres (a distance)."
      ]
    ],
    practice: [
      {
        prompt: "(a) Complete a table of values for y = x² − x − 2 for x = −2, −1, 0, 1, 2, 3. (b) Write down the solutions of x² − x − 2 = 0. (c) Write down the equation of the line of symmetry and the minimum value of y.",
        outline: "(a) y = 4, 0, −2, −2, 0, 4 [2; 1 for 4 or 5 correct]. (b) x = −1 and x = 2 [1]. (c) x = 0.5 [1]; minimum y = 0.25 − 0.5 − 2 = −2.25 [1]."
      },
      {
        prompt: "The speed of a car, v m/s, is recorded every 10 seconds: t = 0, 10, 20, 30, 40 and v = 0, 8, 12, 14, 15. (a) Use four trapezia to estimate the distance travelled in the 40 seconds. (b) Is your answer an overestimate or an underestimate? Explain. (c) Describe how you would estimate the acceleration at t = 20 s from a graph.",
        outline: "(a) 5 × (0 + 8) + 5 × (8 + 12) + 5 × (12 + 14) + 5 × (14 + 15) [2] = 40 + 100 + 130 + 145 = 415 m [1]. (b) Underestimate [1]: the curve bends above the straight tops of the trapezia (speed rising but levelling off) [1]. (c) Draw the tangent to the curve at t = 20 [1]; find its gradient using two points far apart on the tangent; that gradient is the acceleration in m/s² [1]."
      }
    ]
  },
  {
    id: "variation-g11",
    grade: 11,
    title: "Variation",
    summary: "Direct and inverse proportion, including with squares, cubes and square roots, using a constant k.",
    sections: [
      {
        title: "Direct variation",
        body: "**y varies directly as x** (y ∝ x) means **y = kx** for some constant k. When x doubles, y doubles.\n\nOther direct variations:\n- y ∝ x² → **y = kx²**\n- y ∝ x³ → **y = kx³**\n- y ∝ √x → **y = k√x**\n\n**Method (always the same):**\n1. Write the equation with k.\n2. Substitute the given pair of values to find k.\n3. Rewrite the formula with the value of k.\n4. Use it to find the unknown.\n\n**Example:** the area A of a rangoli design varies as the square of its width w. A = 18 when w = 3.\n- A = kw² → 18 = k × 9 → **k = 2**\n- So **A = 2w²**. When w = 5, A = 2 × 25 = **50**.\n\nIf y ∝ x² and x is **multiplied by 3**, y is multiplied by 3² = **9**."
      },
      {
        title: "Inverse variation",
        body: "**y varies inversely as x** (y ∝ 1/x) means **y = k/x**. When x doubles, y **halves**.\n\nOther inverse variations: y ∝ 1/x² → **y = k/x²**; y ∝ 1/√x → y = k/√x.\n\n**Example:** the time t hours to harvest a field of sugar cane is inversely proportional to the number of workers n. 6 workers take 10 hours.\n- t = k/n → 10 = k/6 → **k = 60**\n- With 15 workers: t = 60/15 = **4 hours**.\n\n**Example with a square:** light intensity I is inversely proportional to the square of the distance d. I = 36 when d = 2.\n- I = k/d² → 36 = k/4 → **k = 144**\n- When d = 6: I = 144/36 = **4**.\n\n**Recognising from a table:** if x × y is always the same, y ∝ 1/x. If y ÷ x is always the same, y ∝ x."
      },
      {
        title: "Variation with percentages and graphs",
        body: "**Percentage changes.** If y ∝ x² and x increases by 10%, then x is multiplied by 1.1, so y is multiplied by 1.1² = **1.21**: y increases by **21%**, not 10%.\n\nIf y ∝ 1/x and x increases by 25%, then y is multiplied by 1 ÷ 1.25 = **0.8**: y decreases by **20%**.\n\n**Graphs of variation:**\n\n| Relationship | Graph of y against x |\n|---|---|\n| y ∝ x | straight line through the origin |\n| y ∝ x² | ∪-shaped half-parabola through the origin (for x ≥ 0) |\n| y ∝ 1/x | reciprocal curve, never touching the axes |\n\nA useful trick: if y ∝ x², then a graph of **y against x²** is a straight line through the origin with gradient k.\n\n**Testing a table.** For each pair, work out y ÷ x, y ÷ x², x × y, and so on. The one that stays **constant** tells you the relationship, and its value is k.\n\n| x | 1 | 2 | 3 |\n|---|---|---|---|\n| y | 5 | 20 | 45 |\n\ny ÷ x² = 5, 5, 5, so **y = 5x²**."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (cube).** y varies directly as the cube of x. y = 54 when x = 3.\n- y = kx³ → 54 = k × 27 → **k = 2**, so y = 2x³.\n- When x = 5: y = 2 × 125 = **250**.\n- When y = 16: 2x³ = 16 → x³ = 8 → **x = 2**.\n\n**Example 2 (inverse square).** The force F between two magnets is inversely proportional to the square of the distance d cm between them. F = 20 when d = 3.\n- F = k/d² → 20 = k ÷ 9 → **k = 180**.\n- When F = 5: 5 = 180 ÷ d² → d² = 36 → **d = 6 cm** (distance must be positive).\n\n**Example 3 (square root).** y is inversely proportional to √x, and y = 3 when x = 16.\n- y = k/√x → 3 = k ÷ 4 → **k = 12**.\n- When x = 9: y = 12 ÷ 3 = **4**.\n\n**Example 4 (scaling).** The cost of painting a circular sign varies as the square of its diameter. A 50 cm sign costs Rs 400. What does a 1 m (100 cm) sign cost?\n- The diameter is multiplied by 2, so the cost is multiplied by 2² = 4: **Rs 1 600**."
      },
      {
        title: "Common mistakes",
        body: "- **Forgetting the power** when substituting: if y = kx² and x = 3, use 9, not 3.\n- **Mixing up direct and inverse.** \"Inversely\" or \"the larger…, the smaller…\" means divide by x; direct means multiply.\n- **Not writing the final formula.** Many questions give a mark for writing y = 2x³ with the value of k.\n- **Keeping a negative root by mistake.** Lengths and times are positive, so reject the negative square root, and say why.\n- **Treating a percentage change in x as the same change in y.** Use the multiplier and raise it to the power.\n- **Rounding k** before using it. Keep k exact (as a fraction if needed)."
      },
      {
        title: "Exam tips",
        body: "- Always start with the **proportion statement** and the **equation with k**: y ∝ 1/x² → y = k/x². This line usually earns a mark by itself.\n- Check that your formula gives back the original pair of values.\n- If units are mixed (cm and m), convert first."
      }
    ],
    facts: [
      {
        name: "Direct variation",
        note: "y ∝ x means y = kx; similarly y ∝ x² means y = kx²."
      },
      {
        name: "Inverse variation",
        note: "y ∝ 1/x means y = k/x; similarly y ∝ 1/x² means y = k/x²."
      },
      {
        name: "Finding k",
        note: "Substitute one known pair of values into the equation, then solve for k."
      },
      {
        name: "Scaling",
        note: "If y ∝ xⁿ and x is multiplied by m, y is multiplied by mⁿ."
      },
      {
        name: "Percentage change and variation",
        note: "If y ∝ xⁿ and x changes by a multiplier m, y changes by mⁿ (e.g. x up 10% → y ∝ x² up 21%)."
      },
      {
        name: "Graph of direct proportion",
        note: "y ∝ x gives a straight line through the origin with gradient k."
      }
    ],
    quiz: [
      {
        q: "y ∝ x and y = 12 when x = 3. Find y when x = 5.",
        options: [
          "20",
          "15",
          "36",
          "4"
        ],
        answer: 0,
        why: "k = 12 ÷ 3 = 4, so y = 4 × 5 = 20."
      },
      {
        q: "y ∝ 1/x and y = 6 when x = 4. Find y when x = 8.",
        options: [
          "12",
          "48",
          "3",
          "2"
        ],
        answer: 2,
        why: "k = 6 × 4 = 24, so y = 24 ÷ 8 = 3."
      },
      {
        q: "y ∝ x². If x is doubled, what happens to y?",
        options: [
          "It doubles",
          "It is multiplied by 4",
          "It halves",
          "It is multiplied by 8"
        ],
        answer: 1,
        why: "2² = 4, so y is multiplied by 4."
      },
      {
        q: "y ∝ √x and y = 10 when x = 25. Find x when y = 8.",
        options: [
          "4",
          "64",
          "20",
          "16"
        ],
        answer: 3,
        why: "k = 10 ÷ 5 = 2; 8 = 2√x gives √x = 4, so x = 16."
      },
      {
        q: "y ∝ x³ and y = 54 when x = 3. Find y when x = 5.",
        options: [
          "90",
          "125",
          "250",
          "150"
        ],
        answer: 2,
        why: "k = 54 ÷ 27 = 2, so y = 2 × 125 = 250."
      },
      {
        q: "F is inversely proportional to the square of d. If d is doubled, what happens to F?",
        options: [
          "It is doubled",
          "It is halved",
          "It is multiplied by 4",
          "It is divided by 4"
        ],
        answer: 3,
        why: "F = k/d², so doubling d divides F by 2² = 4."
      },
      {
        q: "y ∝ x² and x increases by 10%. By what percentage does y increase?",
        options: [
          "21%",
          "10%",
          "20%",
          "100%"
        ],
        answer: 0,
        why: "1.1² = 1.21, an increase of 21%."
      },
      {
        q: "In a table, x = 1, 2, 3 and y = 5, 20, 45. Which formula fits?",
        options: [
          "y = 5x",
          "y = 5x²",
          "y = 15x − 10",
          "y = 20/x"
        ],
        answer: 1,
        why: "y ÷ x² is always 5."
      },
      {
        q: "y is inversely proportional to √x, and y = 3 when x = 16. Find y when x = 9.",
        options: [
          "2.25",
          "6",
          "4",
          "9"
        ],
        answer: 2,
        why: "k = 3 × 4 = 12, so y = 12 ÷ √9 = 4."
      },
      {
        q: "What does the graph of y against x look like when y ∝ x?",
        options: [
          "A straight line not through the origin",
          "A ∪-shaped curve",
          "A curve that never touches the axes",
          "A straight line through the origin"
        ],
        answer: 3,
        why: "y = kx is a straight line with gradient k through (0, 0)."
      }
    ],
    written: {
      prompt: "The distance d metres that a stone falls from rest is directly proportional to the square of the time t seconds. A stone falls 20 m in 2 s. (a) Find a formula for d in terms of t. (b) Find d when t = 3. (c) Find t when d = 125.",
      outline: "(a) d = kt²; 20 = k × 4, so k = 5 and d = 5t². (b) d = 5 × 9 = 45 m. (c) 125 = 5t² → t² = 25 → t = 5 s (positive root only). Formula with k shown before substituting."
    },
    cards: [
      [
        "Write y ∝ 1/x² as an equation",
        "y = k/x²"
      ],
      [
        "y ∝ x³ and x doubles: y is multiplied by…",
        "8"
      ],
      [
        "Table test for inverse proportion",
        "x × y is constant."
      ],
      [
        "y ∝ x² and x up 10%: y up by…",
        "21% (1.1² = 1.21)"
      ],
      [
        "Write y ∝ 1/√x as an equation",
        "y = k/√x"
      ],
      [
        "Graph of y ∝ x",
        "Straight line through the origin."
      ]
    ],
    practice: [
      {
        prompt: "y is inversely proportional to x. When x = 3, y = 8. (a) Find a formula for y in terms of x. (b) Find y when x = 6. (c) Find x when y = 12.",
        outline: "(a) y = k/x [1], k = 24, so y = 24/x [1]. (b) y = 4 [1]. (c) 12 = 24/x, x = 2 [1]."
      },
      {
        prompt: "The mass m grams of a metal ball varies directly as the cube of its radius r cm. A ball of radius 5 cm has mass 500 g. (a) Find a formula for m in terms of r. (b) Find the mass of a ball of radius 7.5 cm. (c) Find the radius of a ball of mass 4 000 g. (d) The radius of a ball is increased by 20%. Find the percentage increase in its mass.",
        outline: "(a) m = kr³ [1]; 500 = 125k, k = 4, m = 4r³ [1]. (b) 4 × 7.5³ = 4 × 421.875 = 1 687.5 g [1]. (c) r³ = 1 000 [1], r = 10 cm [1]. (d) 1.2³ = 1.728 [1], so the mass increases by 72.8% [1]."
      }
    ]
  },
  {
    id: "probability",
    grade: 11,
    title: "Probability",
    summary: "Probability scale, combined events, tree diagrams and expected frequency.",
    sections: [
      {
        title: "Single events",
        body: "**Probability = number of favourable outcomes ÷ total number of outcomes**, on a scale from **0** (impossible) to **1** (certain).\n\nA bag has 3 red and 5 blue counters. P(red) = **3/8**. P(not red) = 1 − 3/8 = **5/8**.\n\n**Expected frequency = probability × number of trials**. Roll a fair die 120 times: expect 120 × 1/6 = **20** sixes.\n\n**Relative frequency** (experimental probability) = number of times it happened ÷ number of trials."
      },
      {
        title: "Combined events",
        body: "For **independent** events, **multiply**: P(A and B) = P(A) × P(B).\nFor **mutually exclusive** events, **add**: P(A or B) = P(A) + P(B).\n\n**Tree diagrams**: multiply **along** the branches, add **between** outcomes.\n\nTwo coins: P(two heads) = ½ × ½ = **¼**. P(one head and one tail) = ½ × ½ + ½ × ½ = **½**.\n\n**Without replacement**, the second probability changes: from 3 red and 5 blue, P(red then red) = 3/8 × 2/7 = **6/56 = 3/28**."
      },
      {
        title: "Possibility diagrams and listing outcomes",
        body: "When two things happen together, list **every** outcome in a **possibility diagram** (sample space).\n\n**Two fair dice, scores added:**\n\n| + | 1 | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|---|\n| **1** | 2 | 3 | 4 | 5 | 6 | 7 |\n| **2** | 3 | 4 | 5 | 6 | 7 | 8 |\n| **3** | 4 | 5 | 6 | 7 | 8 | 9 |\n| **4** | 5 | 6 | 7 | 8 | 9 | 10 |\n| **5** | 6 | 7 | 8 | 9 | 10 | 11 |\n| **6** | 7 | 8 | 9 | 10 | 11 | 12 |\n\nThere are 36 equally likely outcomes.\n- P(total 7) = 6/36 = **1/6** (the most likely total).\n- P(total 10) = 3/36 = **1/12**.\n- P(total more than 9) = 6/36 = **1/6**.\n\n**\"At least one\" questions:** use **1 − P(none)**. Roll a die twice: P(no six) = 5/6 × 5/6 = 25/36, so P(at least one six) = 1 − 25/36 = **11/36**.\n\n**Relative frequency and fairness.** A drawing pin is dropped 120 times and lands point up 36 times. Relative frequency = 36/120 = **0.3**. In 500 drops you would expect about 0.3 × 500 = **150**. The more trials, the more reliable the estimate. If a die gives far more sixes than 1/6 of the rolls over **many** trials, it may be **biased**."
      },
      {
        title: "Venn diagrams and conditional probability",
        body: "A **Venn diagram** shows how two groups overlap. Fill it from the **middle** (the overlap) outwards.\n\n**Example:** in a class of 30, 18 play football (F), 12 play basketball (B) and 5 play both.\n- F only = 18 − 5 = **13**; B only = 12 − 5 = **7**; both = **5**.\n- Neither = 30 − (13 + 5 + 7) = **5**.\n\n**Set notation:**\n\n| Symbol | Meaning | Here |\n|---|---|---|\n| F ∩ B | in F **and** B | 5 |\n| F ∪ B | in F **or** B (or both) | 25 |\n| F′ | **not** in F | 12 |\n| n(F) | number in F | 18 |\n\nP(a student plays at least one of the sports) = P(F ∪ B) = 25/30 = **5/6**.\n\n**Conditional probability** means \"given that we already know something\". The known group becomes the new total.\n- P(plays basketball **given** plays football) = 5/18 (only the 18 footballers count).\n- In a tree diagram, the second-stage branches are **conditional**: they depend on what happened first, as in \"without replacement\" questions."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (without replacement).** A bag holds 5 red and 3 blue sweets. Two are taken without replacement. Find P(different colours).\n- P(red then blue) = 5/8 × 3/7 = 15/56\n- P(blue then red) = 3/8 × 5/7 = 15/56\n- Add: **30/56 = 15/28**.\n\n**Example 2 (tree diagram with conditions).** In a Mauritian town in summer, P(rain on Monday) = 0.3. If it rains on Monday, P(rain on Tuesday) = 0.6; if not, P(rain on Tuesday) = 0.2.\n- P(rain both days) = 0.3 × 0.6 = **0.18**.\n- P(rain on Tuesday) = 0.3 × 0.6 + 0.7 × 0.2 = 0.18 + 0.14 = **0.32**.\n- P(rain on exactly one day) = 0.3 × 0.4 + 0.7 × 0.2 = 0.12 + 0.14 = **0.26**.\n- Check: the four end results 0.18 + 0.12 + 0.14 + 0.56 = **1** ✓.\n\n**Example 3 (expected frequency).** A spinner has P(red) = 0.25 and P(blue) = 0.4; the rest is green. P(green) = 1 − 0.65 = **0.35**. In 200 spins, expect 0.35 × 200 = **70** greens."
      },
      {
        title: "Common mistakes",
        body: "- **Adding along branches** instead of multiplying. Multiply along a path; add the results of different paths.\n- **Forgetting to change the second fraction** when there is no replacement: both the top and the bottom go down by one when the same colour is taken again.\n- **Missing an order.** \"One red and one blue\" can happen as RB **or** BR.\n- **Probabilities greater than 1**, or branches from one point that do not add up to 1. Always check.\n- **Using the whole class as the total** in a conditional question. \"Given that\" shrinks the total to that group.\n- **Writing probabilities as ratios or words** (\"3 : 8\", \"3 in 8 chance\"). Use fractions, decimals or percentages."
      },
      {
        title: "Exam tips",
        body: "- Leave fractions unsimplified until the end if it makes adding easier (keep a common denominator such as 56).\n- Draw the full tree and label every branch, even if only one path is asked for; later parts often need the others.\n- For \"at least one\", think **1 − P(none)** first; it is usually the shortest route."
      }
    ],
    facts: [
      {
        name: "Probability",
        note: "Favourable outcomes ÷ total outcomes, from 0 to 1."
      },
      {
        name: "Independent events",
        note: "P(A and B) = P(A) × P(B)."
      },
      {
        name: "Expected frequency",
        note: "Probability × number of trials."
      },
      {
        name: "Mutually exclusive events",
        note: "Cannot happen together: P(A or B) = P(A) + P(B)."
      },
      {
        name: "At least one",
        note: "P(at least one) = 1 − P(none)."
      },
      {
        name: "Conditional probability",
        note: "P(A given B): only the outcomes in B count as the total."
      },
      {
        name: "Relative frequency",
        note: "Number of times the event happened ÷ number of trials; more trials give a better estimate."
      }
    ],
    quiz: [
      {
        q: "P(rain) = 0.3. P(no rain) = ?",
        options: [
          "0.3",
          "0.7",
          "1.3",
          "0"
        ],
        answer: 1,
        why: "1 − 0.3 = 0.7."
      },
      {
        q: "Probability of rolling a 4 on a fair die:",
        options: [
          "1/4",
          "1/6",
          "4/6",
          "1/2"
        ],
        answer: 1,
        why: "One favourable outcome out of six."
      },
      {
        q: "P(two sixes with two dice):",
        options: [
          "1/6",
          "2/6",
          "1/36",
          "1/12"
        ],
        answer: 2,
        why: "1/6 × 1/6."
      },
      {
        q: "P(event) = 0.2, 50 trials. Expected number?",
        options: [
          "2",
          "10",
          "25",
          "0.2"
        ],
        answer: 1,
        why: "0.2 × 50 = 10."
      },
      {
        q: "Two fair dice are rolled and the scores added. What is P(total of 7)?",
        options: [
          "1/6",
          "1/12",
          "7/36",
          "1/36"
        ],
        answer: 0,
        why: "6 of the 36 outcomes give 7, and 6/36 = 1/6."
      },
      {
        q: "A fair die is rolled twice. What is P(at least one six)?",
        options: [
          "1/3",
          "11/36",
          "1/36",
          "25/36"
        ],
        answer: 1,
        why: "1 − P(no six) = 1 − 25/36 = 11/36."
      },
      {
        q: "In a class of 30, 18 play football, 12 play basketball and 5 play both. How many play neither?",
        options: [
          "0",
          "10",
          "5",
          "13"
        ],
        answer: 2,
        why: "13 + 5 + 7 = 25 play at least one, so 30 − 25 = 5 play neither."
      },
      {
        q: "In the same class, a footballer is chosen at random. What is P(they also play basketball)?",
        options: [
          "5/12",
          "5/30",
          "12/30",
          "5/18"
        ],
        answer: 3,
        why: "Given football, the total is 18, and 5 of them play basketball."
      },
      {
        q: "A bag has 5 red and 3 blue sweets. Two are taken without replacement. What is P(both blue)?",
        options: [
          "3/28",
          "9/64",
          "6/64",
          "2/8"
        ],
        answer: 0,
        why: "3/8 × 2/7 = 6/56 = 3/28."
      },
      {
        q: "A drawing pin lands point up 36 times in 120 drops. About how many times would you expect it to land point up in 500 drops?",
        options: [
          "36",
          "150",
          "180",
          "120"
        ],
        answer: 1,
        why: "Relative frequency 0.3 × 500 = 150."
      }
    ],
    written: {
      prompt: "A box has 4 green and 6 yellow balls. Two are taken out without replacement. Draw a tree diagram and find the probability that both are the same colour.",
      outline: "First: G 4/10, Y 6/10. Second given G: G 3/9, Y 6/9; given Y: G 4/9, Y 5/9. P(GG) = 12/90, P(YY) = 30/90. Same colour = 42/90 = 7/15."
    },
    cards: [
      [
        "Tree diagrams: along or between?",
        "Multiply along, add between."
      ],
      [
        "P(not A) =",
        "1 − P(A)"
      ],
      [
        "Relative frequency",
        "Times it happened ÷ number of trials."
      ],
      [
        "P(at least one)",
        "1 − P(none)"
      ],
      [
        "Meaning of A ∩ B",
        "In A and in B (the overlap)."
      ],
      [
        "Meaning of A ∪ B",
        "In A or B or both."
      ],
      [
        "\"Given that\" in probability",
        "Use the given group as the new total."
      ]
    ],
    practice: [
      {
        prompt: "A spinner can land on red, blue or green. P(red) = 0.25 and P(blue) = 0.4. (a) Find P(green). (b) Find P(not blue). (c) The spinner is spun 200 times. How many times would you expect it to land on green?",
        outline: "(a) 1 − 0.25 − 0.4 = 0.35 [1]. (b) 1 − 0.4 = 0.6 [1]. (c) 0.35 × 200 = 70 [1]."
      },
      {
        prompt: "P(rain on Monday) = 0.3. If it rains on Monday, P(rain on Tuesday) = 0.6; if it does not, P(rain on Tuesday) = 0.2. (a) Draw a tree diagram. (b) Find P(rain on both days). (c) Find P(rain on exactly one day). (d) Find P(rain on Tuesday). (e) Given that it rained on Tuesday, find the probability that it rained on Monday.",
        outline: "(a) First branches 0.3 rain, 0.7 no rain; second branches 0.6/0.4 after rain and 0.2/0.8 after no rain [2]. (b) 0.3 × 0.6 = 0.18 [1]. (c) 0.3 × 0.4 + 0.7 × 0.2 [1] = 0.12 + 0.14 = 0.26 [1]. (d) 0.18 + 0.14 = 0.32 [1]. (e) 0.18 ÷ 0.32 [1] = 0.5625 or 9/16 [1]."
      }
    ]
  },
  {
    id: "statistics-g11",
    grade: 11,
    title: "Cumulative frequency and histograms",
    summary: "Drawing cumulative frequency curves to estimate the median and quartiles, and drawing histograms with unequal class widths.",
    sections: [
      {
        title: "Cumulative frequency",
        body: "**Cumulative frequency** is the running total of the frequencies.\n\nMarks of 80 students:\n\n| Mark | Frequency | Cumulative frequency |\n|---|---|---|\n| 0 < m ≤ 20 | 6 | 6 |\n| 20 < m ≤ 40 | 18 | 24 |\n| 40 < m ≤ 60 | 32 | 56 |\n| 60 < m ≤ 80 | 16 | 72 |\n| 80 < m ≤ 100 | 8 | 80 |\n\n**Plot** each cumulative frequency at the **upper end** of its class: (20, 6), (40, 24), (60, 56)… Start at (0, 0). Join with a smooth S-shaped curve (or straight lines if told).\n\nThe last cumulative frequency must equal the **total** (80): a quick check."
      },
      {
        title: "Median, quartiles and percentiles",
        body: "Read across from the cumulative frequency axis, then down to the value axis. With **n = 80** values:\n\n- **Median**: ½n → the **40th** value\n- **Lower quartile (LQ)**: ¼n → the **20th** value\n- **Upper quartile (UQ)**: ¾n → the **60th** value\n- **Interquartile range (IQR) = UQ − LQ**\n\nIf LQ = 34 and UQ = 52, then IQR = 52 − 34 = **18**.\n\nThe IQR measures the spread of the **middle half** of the data, so it is not affected by extreme values.\n\n**Percentiles:** the 90th percentile is read at 90% of n, here the 72nd value.\n\n**\"How many scored more than 70?\"** Read up from 70 to the curve, across to the cumulative frequency (say 64), then subtract from the total: 80 − 64 = **16 students**.\n\nTo compare two groups, compare the **medians** (which group did better on average) and the **IQRs** (which group was more consistent)."
      },
      {
        title: "Histograms with unequal widths",
        body: "When classes have **different widths**, a histogram uses **frequency density** on the vertical axis:\n\n**Frequency density = frequency ÷ class width**\n\nThe **area** of each bar (not its height) shows the frequency.\n\n| Time (min) | Frequency | Width | Frequency density |\n|---|---|---|---|\n| 0 < t ≤ 10 | 8 | 10 | 0.8 |\n| 10 < t ≤ 15 | 12 | 5 | 2.4 |\n| 15 < t ≤ 30 | 21 | 15 | 1.4 |\n| 30 < t ≤ 60 | 9 | 30 | 0.3 |\n\nBars touch, with no gaps. The tallest bar is not always the biggest group: here the 15–30 class has the most people, but the 10–15 bar is tallest.\n\n**Reading back:** frequency = frequency density × class width."
      },
      {
        title: "Estimating the mean and comparing distributions",
        body: "**Estimated mean from grouped data.** The exact values are not known, so use the **midpoint** of each class:\n\n| Mark | Frequency f | Midpoint x | fx |\n|---|---|---|---|\n| 0 < m ≤ 20 | 6 | 10 | 60 |\n| 20 < m ≤ 40 | 18 | 30 | 540 |\n| 40 < m ≤ 60 | 32 | 50 | 1 600 |\n| 60 < m ≤ 80 | 16 | 70 | 1 120 |\n| 80 < m ≤ 100 | 8 | 90 | 720 |\n| **Total** | **80** | | **4 040** |\n\n**Estimated mean = Σfx ÷ Σf = 4 040 ÷ 80 = 50.5**. The **modal class** is 40 < m ≤ 60.\n\n**Comparing two distributions.** Always make **two** comparisons, in context:\n1. an **average** (median or mean): which group is generally higher?\n2. a **spread** (IQR or range): which group is more consistent?\n\n*Class A: median 54, IQR 20. Class B: median 61, IQR 32.*\n- \"On average, Class B scored higher, because its median is higher.\"\n- \"Class A's marks were more consistent, because its IQR is smaller.\"\n\n**Estimating within a class.** If 21 people took between 15 and 30 minutes, about how many took between 20 and 30? Assume they are spread evenly: 21 × 10/15 = **14**."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (reading a histogram).** A bar for 20 < t ≤ 25 has frequency density 3.2. Frequency = 3.2 × 5 = **16**.\n\n**Example 2 (cumulative frequency).** For the 80 marks above (cumulative frequencies 6, 24, 56, 72, 80):\n- How many scored more than 60? 80 − 56 = **24**, which is 24/80 = **30%**.\n- The median is the 40th value. It lies in the 40 < m ≤ 60 class (between cumulative frequencies 24 and 56). A curve gives about **50**.\n\n**Example 3 (histogram from a table).** Masses of 50 parcels:\n\n| Mass (kg) | f | Width | Frequency density |\n|---|---|---|---|\n| 0 < m ≤ 2 | 8 | 2 | 4 |\n| 2 < m ≤ 4 | 20 | 2 | 10 |\n| 4 < m ≤ 6 | 15 | 2 | 7.5 |\n| 6 < m ≤ 10 | 7 | 4 | 1.75 |\n\nEstimated mean = (8 × 1 + 20 × 3 + 15 × 5 + 7 × 8) ÷ 50 = (8 + 60 + 75 + 56) ÷ 50 = 199 ÷ 50 = **3.98 kg**."
      },
      {
        title: "Common mistakes",
        body: "- **Plotting cumulative frequency at the midpoint.** Plot at the **upper** class boundary.\n- **Using frequency, not frequency density,** as the bar height when widths differ.\n- **Dividing Σfx by the number of classes** instead of the total frequency.\n- **Calling a grouped mean exact.** It is an **estimate**, because midpoints are used.\n- **Reading the median at the wrong place,** e.g. at 50 on the value axis instead of at n/2 on the cumulative frequency axis.\n- **Comparing without context** (\"A's IQR is smaller\"). Say what it means: the marks in A are more consistent."
      },
      {
        title: "Exam tips",
        body: "- Show the fx column; it gets the method mark even if you slip in adding.\n- Draw the reading lines on the cumulative frequency graph (across, then down) so the examiner can see your method.\n- Label the vertical axis of a histogram **\"Frequency density\"**."
      }
    ],
    facts: [
      {
        name: "Plotting cumulative frequency",
        note: "Plot at the upper class boundary; the last value equals the total frequency."
      },
      {
        name: "Median and quartiles from a curve",
        note: "Read at ½n (median), ¼n (lower quartile) and ¾n (upper quartile)."
      },
      {
        name: "Interquartile range",
        note: "IQR = upper quartile − lower quartile: the spread of the middle half."
      },
      {
        name: "Frequency density",
        note: "Frequency ÷ class width; in a histogram the area of a bar is the frequency."
      },
      {
        name: "Estimated mean from grouped data",
        note: "Σfx ÷ Σf using class midpoints; it is an estimate."
      },
      {
        name: "Modal class",
        note: "The class with the highest frequency (in a histogram with unequal widths, compare frequencies, not bar heights)."
      },
      {
        name: "Comparing distributions",
        note: "Compare an average and a spread, and explain each in context."
      }
    ],
    quiz: [
      {
        q: "The class 10 < x ≤ 30 has frequency 40. What is its frequency density?",
        options: [
          "40",
          "20",
          "2",
          "0.5"
        ],
        answer: 2,
        why: "40 ÷ 20 = 2."
      },
      {
        q: "In a histogram with unequal class widths, what shows the frequency?",
        options: [
          "The area of each bar",
          "The height of each bar",
          "The width of each bar",
          "The number of bars"
        ],
        answer: 0,
        why: "Frequency = frequency density × width, which is the area."
      },
      {
        q: "A cumulative frequency curve shows 80 values. At which cumulative frequency do you read the median?",
        options: [
          "80",
          "20",
          "60",
          "40"
        ],
        answer: 3,
        why: "The median is at half of 80, the 40th value."
      },
      {
        q: "The lower quartile is 34 and the upper quartile is 52. What is the interquartile range?",
        options: [
          "86",
          "18",
          "43",
          "9"
        ],
        answer: 1,
        why: "52 − 34 = 18."
      },
      {
        q: "Classes 0 < x ≤ 10 (frequency 4) and 10 < x ≤ 20 (frequency 6). What is the estimated mean?",
        options: [
          "10",
          "15",
          "11",
          "7.5"
        ],
        answer: 2,
        why: "(4 × 5 + 6 × 15) ÷ 10 = 110 ÷ 10 = 11."
      },
      {
        q: "Why is a mean found from grouped data only an estimate?",
        options: [
          "The frequencies are rounded",
          "Some classes are wider",
          "The median is not known",
          "Midpoints are used because the exact values are unknown"
        ],
        answer: 3,
        why: "Each value is replaced by its class midpoint."
      },
      {
        q: "A histogram bar for 20 < t ≤ 25 has frequency density 3.2. What is its frequency?",
        options: [
          "16",
          "3.2",
          "6.4",
          "80"
        ],
        answer: 0,
        why: "Frequency = 3.2 × 5 = 16."
      },
      {
        q: "A cumulative frequency curve shows 120 values. At which cumulative frequency do you read the upper quartile?",
        options: [
          "30",
          "90",
          "60",
          "100"
        ],
        answer: 1,
        why: "¾ × 120 = 90."
      },
      {
        q: "Group A has IQR 12 and group B has IQR 25. What can you say?",
        options: [
          "Group A has a higher average",
          "Group B's data are more consistent",
          "Group A's data are more consistent",
          "Group B has a higher median"
        ],
        answer: 2,
        why: "A smaller IQR means the middle half is less spread out."
      },
      {
        q: "21 people took between 15 and 30 minutes. About how many took between 20 and 30 minutes?",
        options: [
          "7",
          "10",
          "21",
          "14"
        ],
        answer: 3,
        why: "Assume an even spread: 21 × 10/15 = 14."
      }
    ],
    written: {
      prompt: "The table shows the times, in minutes, that 60 students take to travel to school: 0 < t ≤ 10: 12; 10 < t ≤ 20: 18; 20 < t ≤ 30: 15; 30 < t ≤ 50: 9; 50 < t ≤ 70: 6. (a) Make a cumulative frequency table. (b) Estimate the median time. (c) Calculate the frequency densities for a histogram. (d) How many students take more than 30 minutes?",
      outline: "(a) Cumulative frequencies 12, 30, 45, 54, 60, plotted at 10, 20, 30, 50, 70. (b) Median is the 30th value; cumulative frequency 30 is reached at t = 20, so median ≈ 20 minutes. (c) 12 ÷ 10 = 1.2; 18 ÷ 10 = 1.8; 15 ÷ 10 = 1.5; 9 ÷ 20 = 0.45; 6 ÷ 20 = 0.3. (d) 9 + 6 = 15 students (or 60 − 45)."
    },
    cards: [
      [
        "Frequency density formula",
        "Frequency ÷ class width."
      ],
      [
        "Where do you plot cumulative frequency?",
        "At the upper end of each class."
      ],
      [
        "Why use the IQR rather than the range?",
        "Extreme values do not affect it."
      ],
      [
        "Median position for n = 200 on a curve",
        "The 100th value."
      ],
      [
        "Estimated mean from a grouped table",
        "Σfx ÷ Σf with class midpoints."
      ],
      [
        "Two things to compare between distributions",
        "An average and a spread, in context."
      ],
      [
        "Frequency from a histogram bar",
        "Frequency density × class width."
      ]
    ],
    practice: [
      {
        prompt: "The masses of 50 parcels are: 0 < m ≤ 2: 8; 2 < m ≤ 4: 20; 4 < m ≤ 6: 15; 6 < m ≤ 10: 7. (a) Write down the modal class. (b) Calculate an estimate of the mean mass. (c) Calculate the frequency densities for a histogram.",
        outline: "(a) 2 < m ≤ 4 [1]. (b) Midpoints 1, 3, 5, 8 [1]; Σfx = 8 + 60 + 75 + 56 = 199 [1]; mean = 199 ÷ 50 = 3.98 kg [1]. (c) 4, 10, 7.5, 1.75 [2; 1 for three correct]."
      },
      {
        prompt: "A histogram shows the waiting times of patients at a clinic. The bars are: 0 < t ≤ 10, frequency density 1.2; 10 < t ≤ 15, 3.6; 15 < t ≤ 30, 2; 30 < t ≤ 60, 0.4. (a) Find the frequency of each class and the total number of patients. (b) Calculate an estimate of the mean waiting time. (c) Another clinic has median 18 minutes and IQR 9 minutes; this clinic has median 20 minutes and IQR 14 minutes. Make two comparisons.",
        outline: "(a) 12, 18, 30, 12 [2]; total 72 [1]. (b) Midpoints 5, 12.5, 22.5, 45 [1]; Σfx = 60 + 225 + 675 + 540 = 1 500 [1]; mean = 1 500 ÷ 72 ≈ 20.8 minutes [1]. (c) This clinic's waiting times are longer on average (higher median) [1]; they are less consistent / more spread out (larger IQR) [1]."
      }
    ]
  },
  {
    id: "bearings-3d",
    grade: 11,
    title: "Bearings and 3-D trigonometry",
    summary: "Using three-figure bearings and applying Pythagoras and trigonometry to problems in three dimensions.",
    sections: [
      {
        title: "Bearings",
        body: "A **bearing** is an angle measured **clockwise from North**, written with **three figures**: 045°, 160°, 300°.\n\n| Direction | Bearing |\n|---|---|\n| North-east | 045° |\n| South-east | 135° |\n| South-west | 225° |\n| North-west | 315° |\n\n**Back bearing:** if the bearing of B from A is θ, the bearing of A from B is **θ + 180°** (or θ − 180° if θ is more than 180°).\n- Bearing of B from A = 070° → bearing of A from B = **250°**.\n\n**Tips:**\n- The word after **from** tells you where to stand and draw the North line.\n- Draw a clear sketch with North arrows at each point.\n- North lines are parallel, so use **co-interior angles** (adding to 180°) and **alternate angles** to find missing angles.\n- Then use right-angled trigonometry, or the sine and cosine rules from Grade 10, to find distances."
      },
      {
        title: "Pythagoras and trigonometry in 3-D",
        body: "In three dimensions, find a **right-angled triangle** inside the solid, draw it flat, and solve it.\n\n**Cuboid 8 cm long, 6 cm wide and 5 cm high:**\n1. Diagonal of the base: √(8² + 6²) = √100 = **10 cm**.\n2. Space diagonal (corner to opposite corner): √(10² + 5²) = √125 ≈ **11.2 cm**.\n   Shortcut: d = √(a² + b² + c²).\n3. Angle between the space diagonal and the base: tan θ = 5 ÷ 10, so θ = tan⁻¹(0.5) ≈ **26.6°**.\n\n**Angle between a line and a plane:** drop a perpendicular from the top of the line onto the plane. The angle is between the line and its **projection** (shadow) on the plane.\n\n**Angles of elevation and depression:** elevation is measured **up** from the horizontal; depression is measured **down**. From the top of Le Pouce looking down at a village, you use an angle of depression; from the village looking up, an angle of elevation of the same size."
      },
      {
        title: "Sine rule, cosine rule and angles of elevation",
        body: "Many bearing problems make triangles **without** a right angle. Then use:\n\n| Rule | Formula | Use when you know |\n|---|---|---|\n| **Sine rule** | a/sin A = b/sin B = c/sin C | a side and its opposite angle, plus one more |\n| **Cosine rule** (side) | a² = b² + c² − 2bc cos A | two sides and the angle **between** them |\n| **Cosine rule** (angle) | cos A = (b² + c² − a²) ÷ 2bc | all three sides |\n| **Area** | ½ab sin C | two sides and the angle between them |\n\n**Finding the angle inside a bearings triangle:** draw a North line at each point. Use the fact that **co-interior angles between parallel North lines add up to 180°**, or use back bearings.\n\n*Example:* A to B is on a bearing of 030°, and B to C is on 110°. At B, the bearing back to A is 210°. The angle ABC = 210° − 110° = **100°**.\n\n**Angles of elevation and depression** are measured from the **horizontal**:\n- **elevation**: looking **up** from the horizontal;\n- **depression**: looking **down** from the horizontal.\n\nThe angle of depression from P to Q equals the angle of elevation from Q to P (alternate angles between horizontal lines)."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (right angle in a bearings problem).** A boat sails 7 km from A to B on 060°, then 5 km from B to C on 150°.\n- Back bearing at B to A is 240°; 240° − 150° = **90°**, so angle ABC is a right angle.\n- AC = √(7² + 5²) = √74 ≈ **8.60 km**.\n- Angle BAC = tan⁻¹(5/7) ≈ 35.5°, so the bearing of C from A is 060° + 35.5° = **095.5°**.\n\n**Example 2 (cosine rule).** A to B is 10 km on 030°; B to C is 6 km on 110°. Find AC.\n- Angle ABC = 100° (above).\n- AC² = 10² + 6² − 2 × 10 × 6 × cos 100° = 136 + 20.84 = 156.84.\n- **AC ≈ 12.5 km**.\n\n**Example 3 (3-D pyramid).** A pyramid has a square base of side 6 cm and its top is 4 cm vertically above the centre of the base.\n- Base diagonal = √(6² + 6²) = √72 ≈ 8.485 cm; half of it ≈ 4.243 cm.\n- Sloping edge = √(4² + 4.243²) = √(16 + 18) = √34 ≈ **5.83 cm**.\n- Angle between the sloping edge and the base: tan θ = 4 ÷ 4.243, so **θ ≈ 43.3°**.\n\n**Example 4 (depression).** From the top of a cliff 45 m high at Le Morne, the angle of depression of a boat is 20°. Horizontal distance = 45 ÷ tan 20° ≈ **124 m**."
      },
      {
        title: "Common mistakes",
        body: "- **Measuring bearings anticlockwise or from the wrong point.** Clockwise, from North, at the point after the word \"from\".\n- **Writing 95° instead of 095°.** Bearings always have three figures.\n- **Using the full diagonal** of the base in a pyramid instead of half of it.\n- **Angle of depression measured from the vertical.** It is always from the horizontal.\n- **Cosine rule order errors.** Work out 2bc cos A first, then subtract; with an obtuse angle, cos A is negative, so the side gets longer.\n- **Calculator in radians.** Check it is in degrees: sin 30 must give 0.5."
      },
      {
        title: "Exam tips",
        body: "- Draw a large sketch with North arrows and mark every angle you find.\n- In 3-D, redraw each right-angled triangle flat and label its sides before calculating.\n- Keep unrounded values in your calculator memory between steps; round only the final answer (3 s.f., angles to 1 d.p.)."
      }
    ],
    facts: [
      {
        name: "Bearing",
        note: "Angle measured clockwise from North, written with three figures (e.g. 045°)."
      },
      {
        name: "Back bearing",
        note: "Add 180° to the bearing, or subtract 180° if the bearing is more than 180°."
      },
      {
        name: "Space diagonal of a cuboid",
        note: "d = √(a² + b² + c²)."
      },
      {
        name: "Angle between a line and a plane",
        note: "The angle between the line and its projection on the plane."
      },
      {
        name: "Sine rule",
        note: "a/sin A = b/sin B = c/sin C."
      },
      {
        name: "Cosine rule",
        note: "a² = b² + c² − 2bc cos A."
      },
      {
        name: "Angle of depression",
        note: "Measured down from the horizontal; equals the angle of elevation from the other point."
      }
    ],
    quiz: [
      {
        q: "The bearing of A from B is 070°. What is the bearing of B from A?",
        options: [
          "110°",
          "250°",
          "290°",
          "070°"
        ],
        answer: 1,
        why: "070° + 180° = 250°."
      },
      {
        q: "A cuboid measures 3 cm by 4 cm by 12 cm. How long is its space diagonal?",
        options: [
          "19 cm",
          "12.6 cm",
          "15 cm",
          "13 cm"
        ],
        answer: 3,
        why: "√(9 + 16 + 144) = √169 = 13 cm."
      },
      {
        q: "What is the bearing of a point due south-west?",
        options: [
          "225°",
          "135°",
          "315°",
          "045°"
        ],
        answer: 0,
        why: "South is 180°; south-west is 45° further clockwise: 225°."
      },
      {
        q: "From 20 m away on level ground, the angle of elevation of the top of a tower is 45°. How tall is the tower?",
        options: [
          "10 m",
          "28.3 m",
          "20 m",
          "40 m"
        ],
        answer: 2,
        why: "tan 45° = 1, so the height equals the distance: 20 m."
      },
      {
        q: "What is the three-figure bearing of due east?",
        options: [
          "090°",
          "90°",
          "270°",
          "180°"
        ],
        answer: 0,
        why: "East is a quarter turn clockwise from North, written with three figures."
      },
      {
        q: "Which is the cosine rule for side a?",
        options: [
          "a² = b² + c² + 2bc cos A",
          "a² = b² + c² − 2bc cos A",
          "a² = b² − c² − 2bc cos A",
          "a = b cos A + c cos A"
        ],
        answer: 1,
        why: "This is the standard cosine rule; it reduces to Pythagoras when A = 90°."
      },
      {
        q: "What is the length of the space diagonal of a cuboid 2 cm by 3 cm by 6 cm?",
        options: [
          "11 cm",
          "6.7 cm",
          "7 cm",
          "49 cm"
        ],
        answer: 2,
        why: "√(4 + 9 + 36) = √49 = 7."
      },
      {
        q: "From a cliff top 45 m high, the angle of depression of a boat is 20°. How far is the boat from the foot of the cliff?",
        options: [
          "About 16.4 m",
          "About 47.9 m",
          "About 131.6 m",
          "About 124 m"
        ],
        answer: 3,
        why: "Distance = 45 ÷ tan 20° ≈ 123.6 m."
      },
      {
        q: "In triangle ABC, a = 5, A = 30° and B = 90°. Find b.",
        options: [
          "10",
          "2.5",
          "5",
          "8.66"
        ],
        answer: 0,
        why: "b = 5 × sin 90° ÷ sin 30° = 5 ÷ 0.5 = 10."
      },
      {
        q: "The angle of elevation of a cliff top from a boat is 20°. What is the angle of depression of the boat from the cliff top?",
        options: [
          "70°",
          "20°",
          "160°",
          "110°"
        ],
        answer: 1,
        why: "They are alternate angles between horizontal lines."
      }
    ],
    written: {
      prompt: "A boat leaves Mahébourg and sails 12 km on a bearing of 090°, then 5 km on a bearing of 180°. (a) How far is the boat from its starting point? (b) Find the bearing of the boat from the starting point, to 1 decimal place. (c) Find the bearing of the starting point from the boat.",
      outline: "(a) Right-angled triangle with sides 12 and 5: √(144 + 25) = √169 = 13 km. (b) Angle below East: tan θ = 5/12, θ ≈ 22.6°; bearing = 090° + 22.6° = 112.6°. (c) Back bearing: 112.6° + 180° = 292.6°. Sketch with North lines shown."
    },
    cards: [
      [
        "Bearing of north-west",
        "315°"
      ],
      [
        "Bearing of B from A is 300°. Bearing of A from B?",
        "120°"
      ],
      [
        "First step in a 3-D problem",
        "Find a right-angled triangle and draw it flat."
      ],
      [
        "Sine rule",
        "a/sin A = b/sin B = c/sin C"
      ],
      [
        "Cosine rule",
        "a² = b² + c² − 2bc cos A"
      ],
      [
        "Angle of elevation vs depression",
        "Up from horizontal vs down from horizontal; they are equal for the same two points."
      ]
    ],
    practice: [
      {
        prompt: "Arjun stands 30 m from the foot of a vertical tree on level ground. The angle of elevation of the top is 35°. (a) Find the height of the tree. (b) Arjun walks back until he is 50 m from the tree. Find the new angle of elevation.",
        outline: "(a) h = 30 × tan 35° [1] ≈ 21.0 m [1]. (b) tan θ = 21.0 ÷ 50 [1], θ ≈ 22.8° [1]."
      },
      {
        prompt: "A ship sails 10 km from A to B on a bearing of 030°, then 6 km from B to C on a bearing of 110°. (a) Show that angle ABC = 100°. (b) Calculate AC. (c) Calculate the bearing of C from A.",
        outline: "(a) Bearing of A from B = 210° [1]; 210° − 110° = 100° [1]. (b) AC² = 100 + 36 − 120 cos 100° [1] = 156.84 [1]; AC ≈ 12.5 km [1]. (c) sin BAC = 6 sin 100° ÷ 12.52 [1], angle BAC ≈ 28.2° [1]; bearing = 030° + 28.2° = 058.2° [1]."
      }
    ]
  },
  {
    id: "circle-theorems",
    grade: 11,
    title: "Circle theorems",
    summary: "The angle and tangent properties of circles, and how to use them with clear reasons.",
    sections: [
      {
        title: "Angles in circles",
        body: "Learn each theorem with its **reason** in words: marks are given for the reasons.\n\n1. **Angle at the centre is twice the angle at the circumference** (standing on the same arc). If ∠AOB = 140°, then ∠ACB = **70°**.\n2. **Angle in a semicircle is 90°.** If AB is a diameter and C is on the circle, ∠ACB = 90°.\n3. **Angles in the same segment are equal.** Angles standing on the same chord, on the same side, are equal.\n4. **Opposite angles of a cyclic quadrilateral add up to 180°.** If one angle is 105°, the opposite one is **75°**.\n\nA **cyclic quadrilateral** has all four corners on the circle.\n\n**Example:** AB is a diameter, C is on the circle and ∠CAB = 35°. Then ∠ACB = 90° (angle in a semicircle), so ∠CBA = 180° − 90° − 35° = **55°** (angles in a triangle)."
      },
      {
        title: "Tangents and chords",
        body: "5. **A tangent is perpendicular to the radius** at the point of contact (90°).\n6. **Tangents from an external point are equal in length.** The figure they make with the centre is a kite.\n7. **The perpendicular from the centre to a chord bisects the chord.**\n8. **Alternate segment theorem:** the angle between a tangent and a chord equals the angle in the **alternate segment** (the angle at the circumference on the other side of the chord).\n\n**Isosceles triangles:** two radii make an isosceles triangle, so its base angles are equal. Look for these in every diagram.\n\n**Example:** a tangent at A makes an angle of 62° with chord AB. By the alternate segment theorem, any angle ACB in the other segment is **62°**. The angle at the centre ∠AOB is 2 × 62° = **124°**. Triangle OAB is isosceles, so ∠OAB = (180° − 124°) ÷ 2 = **28°**. Check: 90° − 62° = 28° (tangent ⟂ radius) ✓."
      },
      {
        title: "Writing reasons and spotting the theorems",
        body: "In circle questions, **each angle needs a reason** written in proper words. Short, accepted wordings:\n\n| Theorem | Words to write |\n|---|---|\n| Angle at centre | angle at centre = 2 × angle at circumference |\n| Semicircle | angle in a semicircle = 90° |\n| Same segment | angles in the same segment are equal |\n| Cyclic quadrilateral | opposite angles of a cyclic quadrilateral add to 180° |\n| Tangent and radius | tangent ⟂ radius |\n| Two tangents | tangents from an external point are equal |\n| Alternate segment | alternate segment theorem |\n| Chord | perpendicular from centre bisects chord |\n\nYou also need the basic facts: angles on a straight line (180°), angles in a triangle (180°), angles round a point (360°), **base angles of an isosceles triangle are equal**.\n\n**What to look for in a diagram:**\n- **Two radii** → isosceles triangle.\n- A line **through the centre** to the circumference twice → diameter → 90° at the circumference.\n- **Four points on the circle** joined up → cyclic quadrilateral.\n- A line **touching** the circle → tangent → 90° with the radius; look for the alternate segment.\n- Two angles **from the same chord** to the circumference → same segment.\n\n**Pythagoras in circles:** a perpendicular from the centre to a chord makes a right-angled triangle. A chord of 16 cm in a circle of radius 10 cm is √(10² − 8²) = **6 cm** from the centre."
      },
      {
        title: "Worked examples",
        body: "**Example 1.** A, B and C lie on a circle with centre O, and ∠ACB = 48°. Find ∠AOB and ∠OAB.\n- ∠AOB = 2 × 48° = **96°** (angle at centre = 2 × angle at circumference).\n- OA = OB (radii), so triangle OAB is isosceles: ∠OAB = (180° − 96°) ÷ 2 = **42°**.\n\n**Example 2.** ABCD is a cyclic quadrilateral with ∠A = 3x and ∠C = x + 20°. Find x.\n- 3x + x + 20 = 180 (opposite angles of a cyclic quadrilateral) → 4x = 160 → **x = 40°**. So ∠A = 120° and ∠C = 60°.\n\n**Example 3.** TA and TB are tangents from T to a circle with centre O, and ∠ATB = 50°. C is on the major arc.\n- ∠OAT = ∠OBT = 90° (tangent ⟂ radius).\n- ∠AOB = 360° − 90° − 90° − 50° = **130°** (angles in quadrilateral OATB).\n- ∠ACB = 130° ÷ 2 = **65°** (angle at centre = 2 × angle at circumference).\n- Check with the alternate segment theorem: triangle TAB is isosceles (equal tangents), so ∠TAB = (180° − 50°) ÷ 2 = 65° = ∠ACB ✓.\n\n**Example 4.** AB is a diameter of length 10 cm and C is on the circle with AC = 6 cm. ∠ACB = 90° (angle in a semicircle), so BC = √(10² − 6²) = **8 cm**."
      },
      {
        title: "Common mistakes",
        body: "- **Halving the wrong way.** The angle at the **centre** is the bigger one: centre = 2 × circumference.\n- **Using the cyclic quadrilateral rule on adjacent angles.** Only **opposite** angles add to 180°, and all four corners must be on the circle.\n- **Assuming a line is a diameter** because it looks like one. It must pass through the centre O.\n- **Giving no reasons, or only \"circle theorem\".** Name the specific theorem.\n- **Mixing up which angle is in the alternate segment.** It is on the **other side** of the chord from the tangent angle.\n- **Measuring with a protractor.** Diagrams are not drawn to scale; calculate every angle."
      },
      {
        title: "Exam tips",
        body: "- Mark each angle on the diagram as you find it, then write the calculation and reason underneath.\n- If you are stuck, look for isosceles triangles made by radii or equal tangents.\n- Check that the angles in every triangle you used add to 180°."
      }
    ],
    facts: [
      {
        name: "Angle at the centre",
        note: "Twice the angle at the circumference standing on the same arc."
      },
      {
        name: "Angle in a semicircle",
        note: "An angle subtended by a diameter at the circumference is 90°."
      },
      {
        name: "Cyclic quadrilateral",
        note: "Opposite angles add up to 180°."
      },
      {
        name: "Tangent and radius",
        note: "A tangent is perpendicular to the radius at the point of contact."
      },
      {
        name: "Alternate segment theorem",
        note: "The angle between a tangent and a chord equals the angle in the alternate segment."
      },
      {
        name: "Angles in the same segment",
        note: "Angles at the circumference standing on the same chord, on the same side, are equal."
      },
      {
        name: "Equal tangents",
        note: "Two tangents drawn from one external point are equal in length."
      },
      {
        name: "Chord bisector",
        note: "The perpendicular from the centre to a chord bisects the chord."
      }
    ],
    quiz: [
      {
        q: "The angle at the centre is 140°. What is the angle at the circumference on the same arc?",
        options: [
          "140°",
          "280°",
          "40°",
          "70°"
        ],
        answer: 3,
        why: "The angle at the circumference is half the angle at the centre."
      },
      {
        q: "One angle of a cyclic quadrilateral is 105°. What is the opposite angle?",
        options: [
          "105°",
          "75°",
          "85°",
          "255°"
        ],
        answer: 1,
        why: "Opposite angles add up to 180°: 180° − 105° = 75°."
      },
      {
        q: "AB is a diameter, C is on the circle and ∠CAB = 35°. Find ∠CBA.",
        options: [
          "35°",
          "90°",
          "55°",
          "145°"
        ],
        answer: 2,
        why: "∠ACB = 90° (semicircle), so ∠CBA = 180° − 90° − 35° = 55°."
      },
      {
        q: "What is the angle between a tangent and the radius at the point of contact?",
        options: [
          "90°",
          "45°",
          "180°",
          "It depends on the circle"
        ],
        answer: 0,
        why: "A tangent is always perpendicular to the radius."
      },
      {
        q: "∠ACB = 48°, where C is on the circumference and O is the centre. What is ∠AOB?",
        options: [
          "24°",
          "48°",
          "96°",
          "132°"
        ],
        answer: 2,
        why: "The angle at the centre is twice the angle at the circumference."
      },
      {
        q: "With ∠AOB = 96° and OA = OB, what is ∠OAB?",
        options: [
          "48°",
          "84°",
          "96°",
          "42°"
        ],
        answer: 3,
        why: "Triangle OAB is isosceles: (180° − 96°) ÷ 2 = 42°."
      },
      {
        q: "TA and TB are tangents from T to a circle with centre O, and ∠ATB = 50°. What is ∠AOB?",
        options: [
          "130°",
          "50°",
          "100°",
          "65°"
        ],
        answer: 0,
        why: "360° − 90° − 90° − 50° = 130°."
      },
      {
        q: "In cyclic quadrilateral ABCD, ∠A = 3x and ∠C = x + 20°. Find x.",
        options: [
          "20°",
          "40°",
          "45°",
          "60°"
        ],
        answer: 1,
        why: "3x + x + 20 = 180, so 4x = 160 and x = 40°."
      },
      {
        q: "AB is a diameter of length 10 cm, C is on the circle and AC = 6 cm. Find BC.",
        options: [
          "4 cm",
          "11.7 cm",
          "8 cm",
          "16 cm"
        ],
        answer: 2,
        why: "∠ACB = 90°, so BC = √(100 − 36) = 8 cm."
      },
      {
        q: "A chord of length 16 cm is in a circle of radius 10 cm. How far is the chord from the centre?",
        options: [
          "8 cm",
          "10 cm",
          "12.8 cm",
          "6 cm"
        ],
        answer: 3,
        why: "The perpendicular bisects the chord: √(10² − 8²) = 6 cm."
      }
    ],
    written: {
      prompt: "A, B and C lie on a circle with centre O. TA is a tangent at A, and the angle between TA and chord AB is 62°. C lies on the major arc. Find, giving a reason for each step: (a) ∠ACB, (b) ∠AOB, (c) ∠OAB.",
      outline: "(a) ∠ACB = 62°, alternate segment theorem. (b) ∠AOB = 2 × 62° = 124°, angle at the centre is twice the angle at the circumference. (c) OA = OB (radii) so triangle OAB is isosceles: ∠OAB = (180° − 124°) ÷ 2 = 28°; or ∠OAT = 90° (tangent ⟂ radius), 90° − 62° = 28°. Each step has a reason."
    },
    cards: [
      [
        "Angle in a semicircle",
        "90°"
      ],
      [
        "Opposite angles of a cyclic quadrilateral",
        "Add up to 180°."
      ],
      [
        "Two tangents from the same point",
        "Are equal in length."
      ],
      [
        "Alternate segment theorem",
        "Tangent–chord angle = angle in the alternate segment."
      ],
      [
        "Two radii in a diagram suggest…",
        "An isosceles triangle."
      ],
      [
        "Distance from centre to a chord",
        "Use Pythagoras with the radius and half the chord."
      ],
      [
        "Angle between two radii to the ends of a tangent pair, if the tangents meet at angle T",
        "180° − T"
      ]
    ],
    practice: [
      {
        prompt: "AB is a diameter of a circle with centre O. C is a point on the circle and ∠CAB = 28°. Find, giving reasons, (a) ∠ACB, (b) ∠ABC, (c) ∠OCB.",
        outline: "(a) 90°, angle in a semicircle [1]. (b) 180° − 90° − 28° = 62°, angles in a triangle [1]. (c) OC = OB (radii), so triangle OCB is isosceles [1] and ∠OCB = ∠OBC = 62° [1]."
      },
      {
        prompt: "TA and TB are tangents from T to a circle with centre O. ∠ATB = 40°. C is a point on the major arc AB. Find, giving a reason for each step, (a) ∠OAT, (b) ∠AOB, (c) ∠ACB, (d) ∠TAB, and show that your answers to (c) and (d) agree with the alternate segment theorem.",
        outline: "(a) 90°, tangent ⟂ radius [1]. (b) 360° − 90° − 90° − 40° = 140°, angles in a quadrilateral [2]. (c) 70°, angle at centre = 2 × angle at circumference [1]. (d) TA = TB (equal tangents), so ∠TAB = (180° − 40°) ÷ 2 = 70° [2]. The tangent–chord angle TAB equals the angle ACB in the alternate segment, both 70° [1]."
      }
    ]
  },
  {
    id: "transformations-g11",
    grade: 11,
    title: "Combined transformations",
    summary: "Describing reflections, rotations, translations and enlargements fully, and finding the single transformation equal to two in a row.",
    sections: [
      {
        title: "Describing a transformation fully",
        body: "Each transformation needs specific details for full marks:\n\n| Transformation | Give |\n|---|---|\n| Reflection | the **mirror line** (e.g. y = x, x = 2) |\n| Rotation | **centre**, **angle**, **direction** (clockwise or anticlockwise) |\n| Translation | the **column vector** |\n| Enlargement | **centre** and **scale factor** |\n\n**Useful rules about the origin:**\n- Reflection in the x-axis: (x, y) → (x, −y)\n- Reflection in the y-axis: (x, y) → (−x, y)\n- Reflection in y = x: (x, y) → (y, x)\n- Reflection in y = −x: (x, y) → (−y, −x)\n- Rotation 90° clockwise: (x, y) → (y, −x)\n- Rotation 90° anticlockwise: (x, y) → (−y, x)\n- Rotation 180°: (x, y) → (−x, −y)\n\n**Negative scale factor:** the image is on the **other side** of the centre and upside down. Scale factor −2 about the origin takes (1, 3) to (−2, −6).\n\n**Area:** an enlargement with scale factor k multiplies area by **k²**."
      },
      {
        title: "Combining transformations",
        body: "**Combined** means one transformation, then another applied to the image. Work in order, labelling each image.\n\n**Example:** triangle A has vertices (1, 1), (3, 1), (1, 2).\n1. Reflect A in the **y-axis** → B: (−1, 1), (−3, 1), (−1, 2).\n2. Rotate B **90° anticlockwise about O** → C: (−1, −1), (−1, −3), (−2, −1).\n\nCompare A with C: (1, 1) → (−1, −1), (3, 1) → (−1, −3), (1, 2) → (−2, −1). Every point follows (x, y) → (−y, −x), so the single transformation is a **reflection in y = −x**.\n\n**Known results:**\n- Reflection in the x-axis then the y-axis = **rotation 180°** about the origin.\n- Two reflections in **parallel** lines = a **translation**.\n- Two translations = one translation (add the vectors).\n\n**Inverse:** the transformation that undoes another. The inverse of a 90° clockwise rotation is a 90° anticlockwise rotation about the same centre; a reflection is its own inverse."
      },
      {
        title: "Enlargements, inverses and finding centres",
        body: "**Enlargement with a fractional scale factor** makes the shape **smaller**. With centre (0, 0) and scale factor ½, multiply every coordinate by ½: (4, 2) → (2, 1).\n\n**Negative scale factor:** the image is on the **opposite side** of the centre and **upside down**. Use vectors from the centre:\n- Centre (1, 1), scale factor −2, point (2, 2).\n- Vector from centre to point = (1, 1). Multiply by −2: (−2, −2).\n- Image = (1, 1) + (−2, −2) = **(−1, −1)**.\n\nLengths are multiplied by the size of the scale factor (|k|) and areas by **k²**, whether k is positive or negative.\n\n**Finding the centre of an enlargement:** draw straight lines through each pair of matching points (A to A′, B to B′, …). They all meet at the centre.\n\n**Finding the centre of a rotation:** use tracing paper and try likely centres, or draw the perpendicular bisectors of AA′ and BB′; they meet at the centre.\n\n**Inverse transformations** (the one that takes the image back):\n\n| Transformation | Inverse |\n|---|---|\n| Translation by (a, b) | translation by (−a, −b) |\n| Rotation θ clockwise about C | rotation θ anticlockwise about C |\n| Reflection in a line | the same reflection |\n| Enlargement, scale factor k, centre C | enlargement, scale factor 1/k, centre C |\n\n**Two translations** combine by adding the vectors: (3, −1) followed by (−1, 4) is the translation **(2, 3)**."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (describe fully).** Triangle P has vertices (1, 2), (3, 2), (1, 3); its image Q has vertices (−2, 1), (−2, 3), (−3, 1).\n- Test (x, y) → (−y, x): (1, 2) → (−2, 1) ✓, (3, 2) → (−2, 3) ✓, (1, 3) → (−3, 1) ✓.\n- So Q is a **rotation of 90° anticlockwise about (0, 0)**.\n\n**Example 2 (fractional enlargement).** Enlarge (4, 2), (8, 2), (4, 6) by scale factor ½, centre (0, 0).\n- Image: **(2, 1), (4, 1), (2, 3)**. The base shrinks from 4 to 2 and the area from 8 to **2** (× ¼).\n\n**Example 3 (two reflections).** Reflect a point in the line x = 1, then in x = 4.\n- (0, 0) → (2, 0) → (6, 0).\n- The lines are 3 units apart, so the combination is a **translation by (6, 0)**: twice the distance between the mirrors.\n\n**Example 4 (combined).** P has vertices (2, 1), (4, 1), (2, 4). Reflect P in the x-axis to get Q, then rotate Q 90° anticlockwise about O to get R.\n- Q: (2, −1), (4, −1), (2, −4).\n- R: rule (x, y) → (−y, x) gives (1, 2), (1, 4), (4, 2).\n- P → R follows (x, y) → (y, x): a **reflection in the line y = x**."
      },
      {
        title: "Common mistakes",
        body: "- **Leaving out details.** \"A rotation of 90°\" scores little; give the centre, the angle and the direction.\n- **Giving two transformations** when asked for a **single** one.\n- **Mixing up y = x and y = −x**, or x = 2 and y = 2. Sketch the mirror line before reflecting.\n- **Writing a translation as a coordinate**, e.g. (3, −1) instead of a column vector with 3 on top and −1 below.\n- **Measuring an enlargement from the origin** when the centre is somewhere else. Count from the centre.\n- **Calling an enlargement with scale factor ½ a \"reduction\" only.** In the exam, describe it as an enlargement with its scale factor and centre."
      },
      {
        title: "Exam tips",
        body: "- Label every image clearly (B, C, …) and use a ruler.\n- Check your single transformation on **all three vertices**, not just one.\n- Use tracing paper for rotations; you may ask for it in the exam."
      }
    ],
    facts: [
      {
        name: "Full description",
        note: "Reflection: mirror line. Rotation: centre, angle, direction. Translation: vector. Enlargement: centre, scale factor."
      },
      {
        name: "Reflection in y = x",
        note: "(x, y) → (y, x)."
      },
      {
        name: "Rotation 90° clockwise about the origin",
        note: "(x, y) → (y, −x)."
      },
      {
        name: "Area after enlargement",
        note: "Area is multiplied by the square of the scale factor."
      },
      {
        name: "Negative scale factor",
        note: "The image is on the other side of the centre and inverted; lengths are multiplied by |k| and areas by k²."
      },
      {
        name: "Two translations",
        note: "Add the column vectors."
      },
      {
        name: "Two reflections in parallel lines",
        note: "A translation of twice the distance between the lines, perpendicular to them."
      }
    ],
    quiz: [
      {
        q: "Reflection in y = x maps (2, 5) to:",
        options: [
          "(5, 2)",
          "(−2, −5)",
          "(−5, −2)",
          "(2, −5)"
        ],
        answer: 0,
        why: "Reflection in y = x swaps the coordinates."
      },
      {
        q: "A rotation of 90° clockwise about the origin maps (3, 1) to:",
        options: [
          "(−1, 3)",
          "(−3, −1)",
          "(1, −3)",
          "(3, −1)"
        ],
        answer: 2,
        why: "(x, y) → (y, −x) gives (1, −3)."
      },
      {
        q: "A reflection in the x-axis followed by a reflection in the y-axis is the same as:",
        options: [
          "a reflection in y = x",
          "a rotation of 180° about the origin",
          "a translation",
          "an enlargement with scale factor 2"
        ],
        answer: 1,
        why: "(x, y) → (x, −y) → (−x, −y), which is a half-turn about the origin."
      },
      {
        q: "A shape is enlarged with scale factor 3. How many times bigger is its area?",
        options: [
          "3",
          "6",
          "27",
          "9"
        ],
        answer: 3,
        why: "Area is multiplied by 3² = 9."
      },
      {
        q: "An enlargement with scale factor ½ and centre (0, 0) maps (4, 6) to:",
        options: [
          "(2, 3)",
          "(8, 12)",
          "(4.5, 6.5)",
          "(−2, −3)"
        ],
        answer: 0,
        why: "Multiply each coordinate by ½."
      },
      {
        q: "A reflection in the line y = −x maps (2, 5) to:",
        options: [
          "(5, 2)",
          "(−5, −2)",
          "(−2, −5)",
          "(2, −5)"
        ],
        answer: 1,
        why: "y = −x sends (x, y) to (−y, −x)."
      },
      {
        q: "A translation by (3, −1) followed by a translation by (−1, 4) is the same as a translation by:",
        options: [
          "(4, −5)",
          "(−3, −4)",
          "(2, 3)",
          "(2, −3)"
        ],
        answer: 2,
        why: "Add the vectors: 3 + (−1) = 2 and −1 + 4 = 3."
      },
      {
        q: "Reflecting in x = 1 and then in x = 4 is the same as:",
        options: [
          "A translation of 3 units to the right",
          "A rotation of 180°",
          "A reflection in x = 5",
          "A translation of 6 units to the right"
        ],
        answer: 3,
        why: "Two parallel mirrors 3 units apart give a translation of twice that distance."
      },
      {
        q: "A rotation of 180° about the origin maps (3, −2) to:",
        options: [
          "(−3, 2)",
          "(2, 3)",
          "(3, 2)",
          "(−2, −3)"
        ],
        answer: 0,
        why: "A half turn about O sends (x, y) to (−x, −y)."
      },
      {
        q: "What is the inverse of a rotation of 90° clockwise about the point C?",
        options: [
          "A rotation of 90° clockwise about C",
          "A rotation of 90° anticlockwise about C",
          "A reflection in a line through C",
          "A rotation of 180° about C"
        ],
        answer: 1,
        why: "Turning back the same amount in the opposite direction undoes it."
      }
    ],
    written: {
      prompt: "Triangle A has vertices (1, 1), (3, 1) and (1, 2). (a) Reflect A in the y-axis and label the image B; give its vertices. (b) Rotate B 90° anticlockwise about the origin and label the image C; give its vertices. (c) Describe fully the single transformation that maps A onto C.",
      outline: "(a) B: (−1, 1), (−3, 1), (−1, 2). (b) Using (x, y) → (−y, x): C: (−1, −1), (−1, −3), (−2, −1). (c) A → C follows (x, y) → (−y, −x): a reflection in the line y = −x. Mirror line named for full marks."
    },
    cards: [
      [
        "Three facts to describe a rotation",
        "Centre, angle, direction."
      ],
      [
        "Two reflections in parallel lines give…",
        "A translation."
      ],
      [
        "Inverse of a reflection",
        "The same reflection."
      ],
      [
        "Inverse of translation (a, b)",
        "Translation (−a, −b)."
      ],
      [
        "Enlargement scale factor −2: what happens to the area?",
        "It is multiplied by 4."
      ],
      [
        "How do you find the centre of an enlargement?",
        "Draw lines through matching points; they meet at the centre."
      ]
    ],
    practice: [
      {
        prompt: "Triangle T has vertices (2, 1), (4, 1) and (4, 3). (a) Reflect T in the line y = x and give the vertices of the image. (b) Translate T by the vector (−3, 2) and give the vertices of the image.",
        outline: "(a) (1, 2), (1, 4), (3, 4) [2; 1 for two correct]. (b) (−1, 3), (1, 3), (1, 5) [2; 1 for two correct]."
      },
      {
        prompt: "Triangle P has vertices (2, 1), (4, 1) and (2, 4). (a) Enlarge P with scale factor −½ and centre (0, 0); give the vertices of the image. (b) Reflect P in the x-axis to give Q, then rotate Q 90° anticlockwise about the origin to give R. Give the vertices of Q and R. (c) Describe fully the single transformation that maps P onto R. (d) Find the area of P and of the image in part (a).",
        outline: "(a) (−1, −0.5), (−2, −0.5), (−1, −2) [2]. (b) Q: (2, −1), (4, −1), (2, −4) [1]; R: (1, 2), (1, 4), (4, 2) [2]. (c) Reflection [1] in the line y = x [1]. (d) Area of P = ½ × 2 × 3 = 3 square units [1]; image area = 3 × ¼ = 0.75 square units [1]."
      }
    ]
  },
  {
    id: "financial-maths",
    grade: 11,
    title: "Compound interest, hire purchase and tax",
    summary: "Calculating simple and compound interest, depreciation, the true cost of hire purchase, and income and sales tax using given rates.",
    sections: [
      {
        title: "Simple and compound interest",
        body: "**Simple interest** is paid on the original amount only: **I = PRT ÷ 100** (P = principal, R = rate % per year, T = years).\n- Rs 10 000 at 5% for 3 years: I = 10 000 × 5 × 3 ÷ 100 = **Rs 1 500**.\n\n**Compound interest** is paid on the original amount **plus the interest already earned**:\n\n**Amount = P × (1 + r/100)ⁿ**\n\n- Rs 10 000 at 5% compound for 2 years: 10 000 × 1.05² = **Rs 11 025**. The interest is Rs 1 025.\n\n**Depreciation** is a loss of value, so use a multiplier **less than 1**:\n- A car bought for Rs 400 000 loses 10% of its value each year. After 2 years: 400 000 × 0.9² = **Rs 324 000**.\n\n**Reverse percentages:** if a price after a 20% increase is Rs 360, the original is 360 ÷ 1.2 = **Rs 300** (not 360 − 20%)."
      },
      {
        title: "Hire purchase",
        body: "**Hire purchase (HP)** lets you take an item home by paying a **deposit** now and **monthly instalments** later. It usually costs more than paying cash.\n\n**Total HP cost = deposit + (number of instalments × instalment)**\n\n**Example:** a fridge costs Rs 7 000 cash, or Rs 2 000 deposit and 12 payments of Rs 500.\n- HP total = 2 000 + 12 × 500 = **Rs 8 000**\n- Extra cost = 8 000 − 7 000 = **Rs 1 000**\n- Extra as a percentage of the cash price = 1 000 ÷ 7 000 × 100 ≈ **14.3%**\n\n**Deposit as a percentage:** a 20% deposit on a cash price of Rs 18 000 is 0.2 × 18 000 = Rs 3 600.\n\nWhen comparing offers, work out the **total paid** for each and compare like with like."
      },
      {
        title: "Tax (with made-up rates)",
        body: "Exam questions always **give** the tax rates, so learn the method, not the numbers. The rates below are **invented for practice** and are not real Mauritian rates.\n\n**Income tax:** usually part of the income is **tax-free** (an allowance) and the rest, the **taxable income**, is taxed.\n\n*Practice system:* the first Rs 25 000 a month is tax-free; the rest is taxed at 10%.\n- Jean earns Rs 45 000 a month. Taxable income = 45 000 − 25 000 = Rs 20 000. Tax = 10% × 20 000 = **Rs 2 000**.\n\n**Sales tax (like VAT):** added to the price.\n\n*Practice rate:* 12%.\n- A phone costs Rs 8 000 before tax. Tax = 0.12 × 8 000 = Rs 960; price paid = **Rs 8 960** (or 8 000 × 1.12).\n- If a price **including** 12% tax is Rs 5 600, the price before tax is 5 600 ÷ 1.12 = **Rs 5 000**.\n\nAlways show which amount the percentage is taken **of**."
      },
      {
        title: "Reverse percentages, profit, wages and exchange",
        body: "**Reverse percentages:** you know the amount **after** a change and want the original. Divide by the multiplier.\n- After a 15% discount a mixer costs Rs 6 800. Original = 6 800 ÷ 0.85 = **Rs 8 000**.\n- Including a practice tax of 15%, a bill is Rs 4 600. Before tax = 4 600 ÷ 1.15 = **Rs 4 000**.\n\n**Profit and loss:**\n- Profit = selling price − cost price.\n- **Percentage profit = profit ÷ cost price × 100** (always divide by the **cost**).\n- A trader buys a pineapple for Rs 25 and sells it for Rs 32: profit Rs 7, percentage profit = 7 ÷ 25 × 100 = **28%**.\n\n**Wages and salaries:**\n- Hourly pay × hours; **overtime** is often \"time and a half\" (1.5 × the normal rate).\n- Normal rate Rs 150 an hour: 40 hours + 6 hours overtime = 40 × 150 + 6 × 225 = 6 000 + 1 350 = **Rs 7 350**.\n\n**Currency exchange** (rates are always given in the question; this one is made up): **€1 = Rs 50**.\n- Rs 12 500 → 12 500 ÷ 50 = **€250**.\n- €36 → 36 × 50 = **Rs 1 800**.\n\n**Finding a rate or a time for compound interest:** use trial and improvement or a table of values. Rs 50 000 at 6%: after 3 years 50 000 × 1.06³ = Rs 59 550.80; after 4 years Rs 63 123.85. So it first exceeds Rs 60 000 after **4 years**."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (compound vs simple).** Rs 50 000 for 3 years: Bank A pays 6.5% simple interest; Bank B pays 6% compound interest.\n- A: interest = 50 000 × 6.5 × 3 ÷ 100 = **Rs 9 750**.\n- B: amount = 50 000 × 1.06³ = 59 550.80, interest = **Rs 9 550.80**.\n- Bank A pays Rs 199.20 more.\n\n**Example 2 (finding the depreciation rate).** A car falls in value from Rs 600 000 to Rs 486 000 in 2 years, losing the same percentage each year.\n- Multiplier² = 486 000 ÷ 600 000 = 0.81, so the multiplier = √0.81 = 0.9.\n- The car loses **10%** of its value each year.\n\n**Example 3 (hire purchase as a percentage).** A sofa costs Rs 24 000 cash. HP: 25% deposit and 18 payments of Rs 1 200.\n- Deposit = 0.25 × 24 000 = Rs 6 000. HP total = 6 000 + 18 × 1 200 = **Rs 27 600**.\n- Extra = Rs 3 600, which is 3 600 ÷ 24 000 × 100 = **15%** of the cash price.\n\n**Example 4 (income tax, practice rates).** Annual income Rs 600 000. Allowance Rs 390 000; tax 10% on the rest.\n- Taxable income = Rs 210 000; tax = **Rs 21 000**."
      },
      {
        title: "Common mistakes",
        body: "- **Reverse percentage by subtracting**: 15% of 6 800 added back gives Rs 7 820, which is wrong. Divide by 0.85.\n- **Profit percentage on the selling price.** Divide by the **cost price**.\n- **Using simple interest when compound is asked**, or n − 1 as the power. After n years the power is n.\n- **Giving the amount when the interest is asked** (or the other way round).\n- **Forgetting the deposit** in the total hire purchase price.\n- **Rounding money too early** in compound interest; keep full values and round to the nearest cent or rupee at the end."
      },
      {
        title: "Exam tips",
        body: "- Write the multiplier first (1.06, 0.85, 1.15): it keeps the method clear.\n- Show a short table when finding the number of years.\n- Read whether the question wants the **value**, the **interest**, the **extra cost** or a **percentage**."
      }
    ],
    facts: [
      {
        name: "Simple interest",
        note: "I = PRT ÷ 100."
      },
      {
        name: "Compound interest",
        note: "Amount = P × (1 + r/100)ⁿ; interest = amount − P."
      },
      {
        name: "Depreciation",
        note: "Value = P × (1 − r/100)ⁿ."
      },
      {
        name: "Hire purchase",
        note: "Total cost = deposit + number of instalments × instalment; extra = HP total − cash price."
      },
      {
        name: "Taxable income",
        note: "Income minus the tax-free allowance; tax is a percentage of the taxable income only."
      },
      {
        name: "Reverse percentage",
        note: "Original = new amount ÷ multiplier (e.g. after a 15% cut, divide by 0.85)."
      },
      {
        name: "Percentage profit",
        note: "Profit ÷ cost price × 100."
      },
      {
        name: "Overtime",
        note: "Time and a half = 1.5 × normal hourly rate."
      }
    ],
    quiz: [
      {
        q: "Rs 10 000 is invested at 5% compound interest per year. What is it worth after 2 years?",
        options: [
          "Rs 11 000",
          "Rs 10 500",
          "Rs 11 025",
          "Rs 11 050"
        ],
        answer: 2,
        why: "10 000 × 1.05² = 10 000 × 1.1025 = Rs 11 025."
      },
      {
        q: "A car worth Rs 400 000 depreciates by 10% each year. What is it worth after 2 years?",
        options: [
          "Rs 324 000",
          "Rs 320 000",
          "Rs 360 000",
          "Rs 328 000"
        ],
        answer: 0,
        why: "400 000 × 0.9 × 0.9 = Rs 324 000."
      },
      {
        q: "Cash price Rs 7 000, or Rs 2 000 deposit plus 12 payments of Rs 500. How much extra does hire purchase cost?",
        options: [
          "Rs 500",
          "Rs 6 000",
          "Rs 8 000",
          "Rs 1 000"
        ],
        answer: 3,
        why: "2 000 + 6 000 = Rs 8 000; 8 000 − 7 000 = Rs 1 000."
      },
      {
        q: "In a practice tax system, the first Rs 25 000 a month is tax-free and the rest is taxed at 10%. What is the tax on Rs 45 000?",
        options: [
          "Rs 4 500",
          "Rs 2 000",
          "Rs 2 500",
          "Rs 20 000"
        ],
        answer: 1,
        why: "Taxable income is Rs 20 000, and 10% of 20 000 is Rs 2 000."
      },
      {
        q: "Rs 50 000 is invested at 6% compound interest per year. After how many complete years is it first worth more than Rs 60 000?",
        options: [
          "3",
          "5",
          "4",
          "2"
        ],
        answer: 2,
        why: "After 3 years it is Rs 59 550.80; after 4 years Rs 63 123.85."
      },
      {
        q: "After a 15% discount, a mixer costs Rs 6 800. What was the original price?",
        options: [
          "Rs 7 820",
          "Rs 5 780",
          "Rs 8 500",
          "Rs 8 000"
        ],
        answer: 3,
        why: "6 800 ÷ 0.85 = 8 000."
      },
      {
        q: "A trader buys an item for Rs 250 and sells it for Rs 320. What is the percentage profit?",
        options: [
          "28%",
          "21.9%",
          "70%",
          "32%"
        ],
        answer: 0,
        why: "Profit 70 ÷ cost 250 × 100 = 28%."
      },
      {
        q: "What is the simple interest on Rs 8 000 at 4% per year for 5 years?",
        options: [
          "Rs 320",
          "Rs 1 600",
          "Rs 1 733",
          "Rs 9 600"
        ],
        answer: 1,
        why: "8 000 × 4 × 5 ÷ 100 = 1 600."
      },
      {
        q: "The normal rate of pay is Rs 150 an hour. What is the overtime rate at time and a half?",
        options: [
          "Rs 75",
          "Rs 300",
          "Rs 225",
          "Rs 165"
        ],
        answer: 2,
        why: "1.5 × 150 = 225."
      },
      {
        q: "Using a practice rate of €1 = Rs 50, how many euros do you get for Rs 12 500?",
        options: [
          "€625 000",
          "€2 500",
          "€25",
          "€250"
        ],
        answer: 3,
        why: "12 500 ÷ 50 = 250."
      }
    ],
    written: {
      prompt: "(a) Priya invests Rs 20 000 at 4% compound interest per year. Find the value after 3 years and the interest earned. (b) A television costs Rs 18 000 cash. On hire purchase, the deposit is 20% of the cash price, followed by 12 monthly payments of Rs 1 350. Find the total hire purchase price and the extra cost as a percentage of the cash price.",
      outline: "(a) 20 000 × 1.04³ = 20 000 × 1.124864 = Rs 22 497.28; interest Rs 2 497.28. (b) Deposit 0.2 × 18 000 = Rs 3 600; instalments 12 × 1 350 = Rs 16 200; total Rs 19 800. Extra Rs 1 800; 1 800 ÷ 18 000 × 100 = 10%."
    },
    cards: [
      [
        "Compound interest multiplier for 6% per year",
        "1.06"
      ],
      [
        "Depreciation multiplier for 15% per year",
        "0.85"
      ],
      [
        "Price before a 12% tax, given the price with tax",
        "Divide by 1.12."
      ],
      [
        "Hire purchase total",
        "Deposit + all the instalments."
      ],
      [
        "Price after a 15% discount is known: find the original",
        "Divide by 0.85."
      ],
      [
        "Percentage profit formula",
        "Profit ÷ cost price × 100"
      ],
      [
        "Finding an annual rate from a 2-year change",
        "Square-root the overall multiplier."
      ]
    ],
    practice: [
      {
        prompt: "(a) Find the simple interest on Rs 12 000 at 3.5% per year for 4 years. (b) A price including a practice sales tax of 15% is Rs 4 600. Find the price before tax.",
        outline: "(a) 12 000 × 3.5 × 4 ÷ 100 [1] = Rs 1 680 [1]. (b) 4 600 ÷ 1.15 [1] = Rs 4 000 [1]."
      },
      {
        prompt: "Nadia has Rs 50 000 to save for 3 years. (a) Find its value after 3 years at 6% compound interest. (b) Find the least number of complete years for the value to exceed Rs 60 000. (c) Another bank offers 6.5% simple interest. Which bank pays more interest over 3 years, and by how much? (d) Nadia's car falls in value from Rs 600 000 to Rs 486 000 in 2 years. Find the yearly percentage depreciation.",
        outline: "(a) 50 000 × 1.06³ [1] = Rs 59 550.80 [1]. (b) After 4 years: Rs 63 123.85 > 60 000, after 3 years less, so 4 years [2]. (c) Simple: 50 000 × 6.5 × 3 ÷ 100 = Rs 9 750 [1]; compound interest Rs 9 550.80 [1]; the simple-interest bank pays Rs 199.20 more [1]. (d) 486 000 ÷ 600 000 = 0.81 [1], √0.81 = 0.9 [1], so 10% per year [1]."
      }
    ]
  },
  {
    id: "exam-technique-maths",
    grade: 11,
    title: "Exam technique: Paper 1 and Paper 2",
    summary: "How to earn every mark you can: showing working, accuracy, checking, calculator use and managing time in both papers.",
    sections: [
      {
        title: "The two papers",
        body: "The SC Mathematics exam has two written papers. Check the current timetable and syllabus for exact times and marks.\n\n- **Paper 1: no calculator.** Many shorter questions. You need quick, reliable arithmetic with fractions, decimals, negative numbers, powers and estimates.\n- **Paper 2: calculator allowed.** Longer, structured questions with several parts that build on each other.\n\n**Non-calculator skills to practise:**\n- 0.3 × 0.02: 3 × 2 = 6, with 1 + 2 = 3 decimal places → **0.006**\n- 3/4 ÷ 1½ = 3/4 × 2/3 = **1/2**\n- 2.4 ÷ 0.06 = 240 ÷ 6 = **40**\n- Estimate: (49.7 × 3.08) ÷ 0.498 ≈ (50 × 3) ÷ 0.5 = **300**\n\nIn Paper 2, use the **π button** and keep full calculator values in the memory until the final answer."
      },
      {
        title: "Earning the marks",
        body: "**The marks in brackets** tell you how much work is expected: [1] is a quick answer; [4] needs several steps.\n\n**Show your working.** A wrong final answer with correct working can still earn **method marks**. A bare wrong answer earns nothing.\n\n**Accuracy (unless the question says otherwise):**\n- give non-exact answers to **3 significant figures**: 0.0045678 → **0.00457**\n- give angles in degrees to **1 decimal place**: 26.565° → **26.6°**\n- money to the nearest cent or rupee as appropriate\n\n**Do not round too early.** Rounding in the middle of a calculation can push your final answer outside the accepted range.\n\n**Units:** include them (cm², m/s, Rs) and convert where needed (1 m² = 10 000 cm²).\n\n**Read the command words:** *write down* (little or no working), *calculate* or *find* (show working), *show that* (every step, ending in the given answer), *sketch* (shape and key points, not an accurate plot)."
      },
      {
        title: "Time and checking",
        body: "**Pace yourself:** divide the time by the total marks to get roughly how long one mark is worth. If a question is taking much longer, leave a gap, move on and come back.\n\n**Order:** work through in order, but do not let one hard question steal time from easy marks later.\n\n**Checking:**\n- Does the answer make sense? A probability above 1, a negative length or a bus fare of Rs 4 000 means a slip.\n- Substitute solutions back into equations.\n- Check the question asked for what you found (the **perimeter**, not the area; the **interest**, not the total amount).\n- Re-read diagrams: \"not drawn to scale\" means do not measure.\n\n**Instruments:** bring a pencil, ruler, compasses, protractor and a calculator you know well. Draw graphs in pencil with a smooth curve.\n\nIn the last weeks, practise **full past papers under timed conditions** and mark them honestly with the mark scheme."
      },
      {
        title: "Command words and calculator skills",
        body: "**Command words** tell you how much to write:\n\n| Word | What to do |\n|---|---|\n| Write down / state | answer only, little or no working |\n| Calculate / work out / find | show the method and the answer |\n| Show that | prove the given answer with every step; give more accuracy than the given value |\n| Estimate | round to 1 significant figure first, then calculate |\n| Explain / give a reason | a short sentence using a mathematical fact |\n| Sketch | a neat shape with key points labelled, not to scale |\n| Construct | ruler and compasses; leave the arcs showing |\n\n**Calculator skills for Paper 2:**\n- Use **brackets** for fractions with sums on top or bottom: (3.2 + 4.75) ÷ (2.1² − 1.3) = 7.95 ÷ 3.11 = 2.556… → **2.56**.\n- Write down **more digits** than you need from the display, then round: this shows the examiner your value.\n- Store intermediate answers in memory (Ans or STO) instead of copying rounded values.\n- Check the calculator is in **degrees** for trigonometry.\n- Use the standard form key (×10ˣ or EXP): (4.2 × 10⁵) × (3 × 10⁻²) = 12 600 = **1.26 × 10⁴**.\n\n**Non-calculator strategies:**\n- Dividing by a decimal: multiply both numbers by 10 or 100 first: 5.6 ÷ 0.08 = 560 ÷ 8 = **70**.\n- Fractions: use a common denominator for + and −; flip and multiply for ÷.\n- Know squares to 15², cubes to 5³, and simple roots."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (estimate).** Estimate √48.6 × 9.87 ÷ 2.03.\n- Round: √49 × 10 ÷ 2 = 7 × 10 ÷ 2 = **35**.\n\n**Example 2 (show that).** Show that a triangle with sides 5 cm, 5 cm and 6 cm has area 12 cm².\n- It is isosceles; the height bisects the base of 6 cm into 3 cm and 3 cm.\n- Height = √(5² − 3²) = √16 = 4 cm.\n- Area = ½ × 6 × 4 = **12 cm²** ✓ (every step shown, ending with the given answer).\n\n**Example 3 (premature rounding).** A circle has circumference 50 cm. Find its area.\n- r = 50 ÷ 2π = 7.9577… (keep it in the calculator).\n- Area = π × 7.9577…² = 198.94… ≈ **199 cm²**.\n- If r is rounded to 8 first, the area becomes 201 cm², outside the accepted range.\n\n**Example 4 (non-calculator fractions).** 2⅓ − 1¾ = 7/3 − 7/4 = 28/12 − 21/12 = **7/12**."
      },
      {
        title: "Common mistakes",
        body: "- **Writing only the answer** to a multi-mark question. If it is wrong, you get nothing.\n- **Rounding in the middle** of a calculation, or copying a value from the screen wrongly.\n- **Not giving the units** (cm², Rs, m/s) or giving the wrong ones.\n- **Answering a different question**: finding the area when the perimeter was asked, or giving x when the question wants the angle 2x.\n- **Showing that by working backwards** from the given answer. Start from the facts given.\n- **Leaving blanks.** A sensible attempt may earn a method mark; an empty space cannot."
      },
      {
        title: "Going further: the night before and the day",
        body: "- Pack two pens, pencils, a ruler, compasses, a protractor, an eraser and a calculator you know well (with a fresh battery).\n- Sleep well; do a few easy questions, not new topics.\n- In the exam, read the whole question once before starting it; underline key words such as **exact**, **nearest**, **in terms of π**.\n- If you have time at the end, re-check the questions worth the most marks first."
      }
    ],
    facts: [
      {
        name: "Default accuracy",
        note: "Non-exact answers to 3 significant figures; angles in degrees to 1 decimal place, unless told otherwise."
      },
      {
        name: "Method marks",
        note: "Correct working can earn marks even when the final answer is wrong."
      },
      {
        name: "Show that",
        note: "Give every step and end with the given result; do not just verify it."
      },
      {
        name: "Premature rounding",
        note: "Keep full values during working and round only the final answer."
      },
      {
        name: "Estimate",
        note: "Round each number to 1 significant figure, then calculate."
      },
      {
        name: "Exact answers",
        note: "\"In terms of π\" or \"exact\" means leave π or surds in the answer."
      }
    ],
    quiz: [
      {
        q: "Your final answer is wrong but your working is clearly shown. What can happen?",
        options: [
          "You get no marks at all",
          "You can still earn method marks",
          "You lose marks on the whole paper",
          "The examiner skips the question"
        ],
        answer: 1,
        why: "Mark schemes give marks for correct method."
      },
      {
        q: "Round 0.0045678 to 3 significant figures.",
        options: [
          "0.005",
          "0.00456",
          "0.0046",
          "0.00457"
        ],
        answer: 3,
        why: "The first significant figure is 4; keep 4, 5, 6 and round up because the next digit is 7."
      },
      {
        q: "Without a calculator, what is 0.3 × 0.02?",
        options: [
          "0.006",
          "0.06",
          "0.0006",
          "0.6"
        ],
        answer: 0,
        why: "3 × 2 = 6, with three decimal places in total: 0.006."
      },
      {
        q: "Unless told otherwise, how accurately should you give an angle in degrees?",
        options: [
          "To the nearest whole degree",
          "To 3 significant figures",
          "To 1 decimal place",
          "To 2 decimal places"
        ],
        answer: 2,
        why: "The usual Cambridge instruction is angles to 1 decimal place."
      },
      {
        q: "Estimate √48.6 × 9.87 ÷ 2.03.",
        options: [
          "35",
          "25",
          "49",
          "70"
        ],
        answer: 0,
        why: "√49 × 10 ÷ 2 = 7 × 10 ÷ 2 = 35."
      },
      {
        q: "Work out (3.2 + 4.75) ÷ (2.1² − 1.3), correct to 3 significant figures.",
        options: [
          "2.55",
          "2.56",
          "3.79",
          "0.391"
        ],
        answer: 1,
        why: "7.95 ÷ 3.11 = 2.556…, which rounds to 2.56."
      },
      {
        q: "Write (4.2 × 10⁵) × (3 × 10⁻²) in standard form.",
        options: [
          "12.6 × 10³",
          "1.26 × 10³",
          "1.26 × 10⁴",
          "1.26 × 10⁻¹⁰"
        ],
        answer: 2,
        why: "4.2 × 3 = 12.6 and 10⁵ × 10⁻² = 10³, giving 12.6 × 10³ = 1.26 × 10⁴."
      },
      {
        q: "Without a calculator, work out 5.6 ÷ 0.08.",
        options: [
          "7",
          "0.7",
          "700",
          "70"
        ],
        answer: 3,
        why: "Multiply both by 100: 560 ÷ 8 = 70."
      },
      {
        q: "A paper lasts 2 hours and has 100 marks. Roughly how long should a 5-mark question take?",
        options: [
          "6 minutes",
          "2 minutes",
          "5 minutes",
          "10 minutes"
        ],
        answer: 0,
        why: "120 minutes ÷ 100 marks = 1.2 minutes per mark; 5 × 1.2 = 6."
      },
      {
        q: "What does \"give your answer in terms of π\" mean?",
        options: [
          "Use π = 3.14",
          "Leave π in the answer, e.g. 90π",
          "Use π = 22/7",
          "Round to 3 significant figures"
        ],
        answer: 1,
        why: "An answer in terms of π is exact, with π left as a symbol."
      }
    ],
    written: {
      prompt: "Answer without a calculator, showing all working. (a) Work out 3/4 ÷ 1½. (b) Work out 2.4 × 0.5. (c) By rounding each number to 1 significant figure, estimate (49.7 × 3.08) ÷ 0.498. (d) Explain one reason why you should not round in the middle of a long calculation on Paper 2.",
      outline: "(a) 3/4 × 2/3 = 6/12 = 1/2. (b) 1.2. (c) (50 × 3) ÷ 0.5 = 150 ÷ 0.5 = 300. (d) Early rounding builds up errors, so the final answer may fall outside the accepted range and lose the accuracy mark."
    },
    cards: [
      [
        "Default accuracy for answers",
        "3 significant figures (angles to 1 d.p.)."
      ],
      [
        "What does [4] next to a question tell you?",
        "It needs several steps of working."
      ],
      [
        "Write down vs calculate",
        "Write down: little working. Calculate: show working."
      ],
      [
        "Command word \"Estimate\"",
        "Round to 1 s.f. first, then calculate."
      ],
      [
        "Command word \"Sketch\"",
        "A neat shape with key points labelled, not to scale."
      ],
      [
        "Before trigonometry on a calculator…",
        "Check it is in degrees."
      ]
    ],
    practice: [
      {
        prompt: "Without a calculator, work out (a) 0.4 × 0.07, (b) 2⅓ − 1¾, (c) 5.6 ÷ 0.08.",
        outline: "(a) 0.028 [1]. (b) 28/12 − 21/12 [1] = 7/12 [1]. (c) 560 ÷ 8 = 70 [1]."
      },
      {
        prompt: "With a calculator: (a) Work out (3.2 + 4.75) ÷ (2.1² − 1.3), writing down all the figures on your display, then give the answer to 3 significant figures. (b) A circle has circumference 50 cm. Find its area, giving your answer to 3 significant figures. (c) Explain why rounding the radius to 8 cm before finding the area would lose marks. (d) Show that a triangle with sides 5 cm, 5 cm and 6 cm has area 12 cm².",
        outline: "(a) 2.556270… [1], 2.56 [1]. (b) r = 50 ÷ 2π = 7.957… [1]; area = π × 7.957…² = 198.9… ≈ 199 cm² [1]. (c) Rounding early gives 201 cm², which is outside the accepted answer; keep full values until the end [1]. (d) Height = √(25 − 9) = 4 cm [1]; area = ½ × 6 × 4 = 12 cm² with all steps shown [1]."
      }
    ]
  },
  {
    id: "revision-g11-maths",
    grade: 11,
    title: "SC revision",
    summary: "A structured plan for the final weeks before the School Certificate, with mixed practice across number, algebra, geometry and statistics.",
    sections: [
      {
        title: "Planning your revision",
        body: "**Make a topic checklist** and rate each topic: green (confident), amber (shaky), red (weak). Spend most time on amber and red, but keep green topics fresh with quick questions.\n\n| Area | Key topics |\n|---|---|\n| Number | fractions, percentages, standard form, bounds, ratio, money |\n| Algebra | expanding, factorising, equations, inequalities, sequences, variation, functions, graphs |\n| Geometry | angles, circle theorems, transformations, vectors, mensuration, trigonometry |\n| Statistics and probability | averages, charts, cumulative frequency, histograms, tree diagrams |\n\n**A good revision session (about an hour):**\n1. 10 minutes: re-read notes and the formula list for one topic.\n2. 35 minutes: past-paper questions on that topic, without looking at answers.\n3. 15 minutes: mark with the mark scheme and write down each mistake and its fix.\n\nKeep a **mistakes notebook**; re-read it every week."
      },
      {
        title: "Mixed practice: number and algebra",
        body: "**Standard form:** 0.00052 = **5.2 × 10⁻⁴**; 3.4 × 10⁵ = 340 000.\n\n**Factorising:**\n- common factor: 6x² − 9x = **3x(2x − 3)**\n- difference of two squares: x² − 9 = **(x − 3)(x + 3)**\n- quadratic: x² + 5x + 6 = **(x + 2)(x + 3)**\n\n**Simultaneous equations:** x + y = 7 and x − y = 1. Add: 2x = 8, so **x = 4, y = 3**.\n\n**Quadratic equation:** 2x² − 5x − 3 = 0 → (2x + 1)(x − 3) = 0 → **x = −½ or x = 3**.\n\n**Changing the subject:** v = u + at → **t = (v − u) ÷ a**.\n\n**Bounds:** a length of 12 cm to the nearest cm lies between **11.5 cm and 12.5 cm**."
      },
      {
        title: "Mixed practice: shape and data",
        body: "**Polygons:** interior angle sum = (n − 2) × 180°. A hexagon: 4 × 180° = **720°**; each angle of a regular hexagon = **120°**.\n\n**Circles:** area = πr², circumference = 2πr. With π = 22/7 and r = 7: area = **154 cm²**, circumference = **44 cm**.\n\n**Trigonometry (SOH CAH TOA):** in a right-angled triangle with hypotenuse 10 cm and an angle of 30°, the opposite side = 10 × sin 30° = **5 cm**.\n\n**Similar shapes:** length scale factor k → area × k², volume × k³.\n\n**Averages from a frequency table:** mean = Σfx ÷ Σf. For scores 1, 2, 3 with frequencies 2, 5, 3: Σfx = 2 + 10 + 9 = 21; Σf = 10; **mean = 2.1**.\n\n**Probability:** P(not A) = 1 − P(A); multiply along tree branches, add between outcomes."
      },
      {
        title: "Mixed practice: functions, vectors and mensuration",
        body: "**Functions:** f(x) = 2x + 3 and g(x) = x².\n- f(4) = **11**.\n- **fg(x)** means do g first, then f: fg(2) = f(4) = **11**.\n- gf(2) = g(7) = **49**.\n- **Inverse:** y = 2x + 3 → x = (y − 3) ÷ 2, so **f⁻¹(x) = (x − 3)/2**.\n\n**Vectors:** a = (3, −4) as a column vector.\n- 2a = (6, −8).\n- Magnitude |a| = √(3² + (−4)²) = **5**.\n- If AB = b − a, then the midpoint M of AB has OM = a + ½(b − a) = ½(a + b).\n\n**Mensuration (r = 3 cm):**\n\n| Solid | Formula | Value |\n|---|---|---|\n| Cylinder, h = 10 | V = πr²h | 90π ≈ 282.7 cm³ |\n| Sphere | V = 4/3 πr³ | 36π ≈ 113.1 cm³ |\n| Cone, h = 4 | V = 1/3 πr²h | 12π ≈ 37.7 cm³ |\n\n**Bounds in calculations:** a rectangle is 12 cm by 8 cm, each to the nearest cm. Upper bound of the area = 12.5 × 8.5 = **106.25 cm²**; lower bound = 11.5 × 7.5 = 86.25 cm².\n\n**A four-week plan before the exam:**\n1. Week 1: number and algebra (one past-style paper section each day).\n2. Week 2: geometry, mensuration and trigonometry.\n3. Week 3: statistics, probability, and your red topics again.\n4. Week 4: full timed papers, alternating Paper 1 and Paper 2, then mark and fix errors."
      },
      {
        title: "Worked examples",
        body: "**Example 1 (simultaneous, one quadratic).** Solve y = x + 1 and x² + y² = 13.\n- Substitute: x² + (x + 1)² = 13 → 2x² + 2x + 1 = 13 → 2x² + 2x − 12 = 0 → x² + x − 6 = 0.\n- (x + 3)(x − 2) = 0 → x = 2, y = 3 **or** x = −3, y = −2.\n\n**Example 2 (quadratic formula).** Solve 2x² + 3x − 4 = 0, giving answers to 2 decimal places.\n- x = (−3 ± √(9 + 32)) ÷ 4 = (−3 ± √41) ÷ 4.\n- √41 ≈ 6.403, so **x ≈ 0.85 or x ≈ −2.35**.\n\n**Example 3 (reverse percentage).** After a 20% increase, a bag costs Rs 360. Original = 360 ÷ 1.2 = **Rs 300**.\n\n**Example 4 (regular polygon).** Interior angle 150° → exterior angle 30° → 360 ÷ 30 = **12 sides**."
      },
      {
        title: "Common mistakes",
        body: "- **fg(x) done in the wrong order.** The function next to x acts first.\n- **Sign errors in the quadratic formula**: −b with b = 3 is −3, and b² is always positive.\n- **Forgetting the second solution** of a quadratic, or not pairing x and y values correctly in simultaneous equations.\n- **Using the diameter for r** in volume formulas.\n- **Upper bound of a difference**: use the upper bound of the first value minus the **lower** bound of the second.\n- **Revising only the topics you already like.** Your red topics give the biggest improvement."
      },
      {
        title: "Exam tips",
        body: "- After each practice paper, write down every error in a \"mistakes book\" and re-do those questions a week later.\n- Learn the formulas that are **not** given on the paper; check the current syllabus for the formula list.\n- In the last week, practise under timed conditions and with the exact equipment you will use."
      }
    ],
    facts: [
      {
        name: "Difference of two squares",
        note: "a² − b² = (a − b)(a + b)."
      },
      {
        name: "Interior angle sum",
        note: "(n − 2) × 180° for a polygon with n sides."
      },
      {
        name: "Similar shapes",
        note: "Length scale factor k: area × k², volume × k³."
      },
      {
        name: "Mean from a frequency table",
        note: "Σfx ÷ Σf."
      },
      {
        name: "Composite function",
        note: "fg(x) means apply g first, then f."
      },
      {
        name: "Inverse function",
        note: "Write y = f(x), make x the subject, then swap to get f⁻¹(x)."
      },
      {
        name: "Quadratic formula",
        note: "x = (−b ± √(b² − 4ac)) ÷ 2a."
      },
      {
        name: "Magnitude of a vector",
        note: "|(x, y)| = √(x² + y²)."
      }
    ],
    quiz: [
      {
        q: "Factorise x² − 9.",
        options: [
          "(x − 3)(x + 3)",
          "(x − 9)(x + 1)",
          "(x − 3)²",
          "x(x − 9)"
        ],
        answer: 0,
        why: "x² − 9 is a difference of two squares: (x − 3)(x + 3)."
      },
      {
        q: "Write 0.00052 in standard form.",
        options: [
          "52 × 10⁻⁵",
          "5.2 × 10⁴",
          "5.2 × 10⁻⁴",
          "0.52 × 10⁻³"
        ],
        answer: 2,
        why: "The first number must be between 1 and 10, and the point moves 4 places: 5.2 × 10⁻⁴."
      },
      {
        q: "Solve x + y = 7 and x − y = 1.",
        options: [
          "x = 3, y = 4",
          "x = 4, y = 3",
          "x = 5, y = 2",
          "x = 6, y = 1"
        ],
        answer: 1,
        why: "Adding gives 2x = 8, so x = 4 and y = 3."
      },
      {
        q: "What is the sum of the interior angles of a hexagon?",
        options: [
          "360°",
          "540°",
          "1080°",
          "720°"
        ],
        answer: 3,
        why: "(6 − 2) × 180° = 720°."
      },
      {
        q: "f(x) = 2x + 3 and g(x) = x². Find fg(2).",
        options: [
          "49",
          "7",
          "11",
          "14"
        ],
        answer: 2,
        why: "g(2) = 4, then f(4) = 11."
      },
      {
        q: "f(x) = 2x + 3. What is f⁻¹(x)?",
        options: [
          "(x + 3)/2",
          "2x − 3",
          "1/(2x + 3)",
          "(x − 3)/2"
        ],
        answer: 3,
        why: "y = 2x + 3 gives x = (y − 3)/2."
      },
      {
        q: "What is the magnitude of the vector (3, −4)?",
        options: [
          "5",
          "1",
          "7",
          "25"
        ],
        answer: 0,
        why: "√(9 + 16) = √25 = 5."
      },
      {
        q: "What is the volume of a cylinder with radius 3 cm and height 10 cm, in terms of π?",
        options: [
          "30π cm³",
          "90π cm³",
          "60π cm³",
          "900π cm³"
        ],
        answer: 1,
        why: "πr²h = π × 9 × 10 = 90π."
      },
      {
        q: "A rectangle is 12 cm by 8 cm, each to the nearest cm. What is the upper bound of its area?",
        options: [
          "96 cm²",
          "86.25 cm²",
          "106.25 cm²",
          "100 cm²"
        ],
        answer: 2,
        why: "12.5 × 8.5 = 106.25."
      },
      {
        q: "Solve x² + x − 6 = 0.",
        options: [
          "x = −2 or x = 3",
          "x = 1 or x = −6",
          "x = 6 or x = −1",
          "x = 2 or x = −3"
        ],
        answer: 3,
        why: "(x + 3)(x − 2) = 0."
      }
    ],
    written: {
      prompt: "(a) Solve 2x² − 5x − 3 = 0. (b) After a 20% increase, a school bag costs Rs 360. What was the price before the increase? (c) A regular polygon has interior angles of 150°. How many sides does it have?",
      outline: "(a) (2x + 1)(x − 3) = 0, so x = −½ or x = 3. (b) 360 ÷ 1.2 = Rs 300 (not 360 × 0.8). (c) Exterior angle = 180° − 150° = 30°; 360° ÷ 30° = 12 sides."
    },
    cards: [
      [
        "Regular polygon: number of sides from exterior angle",
        "360° ÷ exterior angle."
      ],
      [
        "Bounds of 12 cm to the nearest cm",
        "11.5 cm ≤ length < 12.5 cm"
      ],
      [
        "Rearrange v = u + at for t",
        "t = (v − u) ÷ a"
      ],
      [
        "fg(x): which function first?",
        "g first, then f."
      ],
      [
        "Upper bound of a product",
        "Multiply the upper bounds."
      ],
      [
        "Volume of a sphere",
        "4/3 πr³"
      ]
    ],
    practice: [
      {
        prompt: "f(x) = 3x − 1. (a) Find f(4). (b) Find f⁻¹(x). (c) Expand and simplify (x + 4)(x − 2).",
        outline: "(a) 11 [1]. (b) (x + 1)/3 [2: 1 for y = 3x − 1 rearranged]. (c) x² + 2x − 8 [2: 1 for three correct terms]."
      },
      {
        prompt: "(a) Solve the simultaneous equations y = x + 1 and x² + y² = 13. (b) Solve 2x² + 3x − 4 = 0, giving your answers to 2 decimal places. (c) A cylinder has radius 3 cm and height 10 cm, both to the nearest cm. Find the upper bound of its volume, to 3 significant figures.",
        outline: "(a) x² + (x + 1)² = 13 [1] → x² + x − 6 = 0 [1] → x = 2, y = 3 and x = −3, y = −2 [2]. (b) x = (−3 ± √41) ÷ 4 [2], x = 0.85 or −2.35 [1]. (c) π × 3.5² × 10.5 [1] = 128.625π ≈ 404 cm³ [1]."
      }
    ]
  }
];
