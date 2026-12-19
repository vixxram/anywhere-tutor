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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    ]
  }
];
