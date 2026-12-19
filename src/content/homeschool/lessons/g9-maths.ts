import type { HsLesson } from "../types";

// Grade 9 maths: the full year, one lesson per unit of the year plan, in order.

export const g9Maths: HsLesson[] = [
  {
    id: "simultaneous-g9",
    grade: 9,
    title: "Simultaneous equations",
    summary: "Solving two linear equations together by elimination, by substitution and by graph, and using them for word problems.",
    sections: [
      {
        title: "Elimination and substitution",
        body: "**Simultaneous equations** are two equations with two unknowns that are true at the same time. The solution is a pair of values, x and y.\n\n**Elimination:** add or subtract the equations so one unknown disappears.\n\n*Example 1:* 2x + 3y = 12 and 4x − 3y = 6. The y-terms have opposite signs, so **add**: 6x = 18, **x = 3**. Substitute: 6 + 3y = 12, so 3y = 6, **y = 2**.\n\n*Example 2:* 3x + 2y = 16 and x + 4y = 12. Multiply the first by 2: 6x + 4y = 32. Now **subtract** the second: 5x = 20, **x = 4**. Then 4 + 4y = 12, **y = 2**.\n\nRule: **same signs subtract, different signs add.**\n\n**Substitution:** use when one equation already gives one letter.\n\n*Example 3:* y = 2x − 1 and 3x + y = 14. Replace y: 3x + 2x − 1 = 14, so 5x = 15, **x = 3**, and y = 2(3) − 1 = **5**.\n\nAlways **check** in the equation you did not use: 3(3) + 5 = 14 ✓."
      },
      {
        title: "Graphs and word problems",
        body: "Each linear equation is a straight line. The solution of the pair is the point where the **two lines cross**. If the lines are parallel, there is **no solution**.\n\n*Example:* y = x + 1 and y = 5 − x cross at **(2, 3)**: check 3 = 2 + 1 ✓ and 3 = 5 − 2 ✓.\n\n**Word problems:** choose letters, write two equations, solve, then answer in words.\n\n*Example:* At a shop in Rose-Hill, 3 pens and 2 notebooks cost Rs 110, while 1 pen and 2 notebooks cost Rs 70. Find the price of each.\n\nLet a pen cost p and a notebook n.\n\n- 3p + 2n = 110\n- p + 2n = 70\n\nSubtract: 2p = 40, so **p = Rs 20**. Then 20 + 2n = 70, 2n = 50, **n = Rs 25**.\n\nCheck: 3(20) + 2(25) = 60 + 50 = 110 ✓.\n\n**Answer:** a pen costs Rs 20 and a notebook Rs 25."
      }
    ],
    facts: [
      {
        name: "Simultaneous equations",
        note: "Two equations in two unknowns, both true for the same pair of values."
      },
      {
        name: "Elimination",
        note: "Make the coefficients of one letter equal; same signs subtract, different signs add."
      },
      {
        name: "Substitution",
        note: "Replace one letter with its expression from the other equation."
      },
      {
        name: "Graphical solution",
        note: "The point where the two straight lines intersect."
      }
    ],
    quiz: [
      {
        q: "Solve x + y = 10 and x − y = 4.",
        options: [
          "x = 6, y = 4",
          "x = 7, y = 3",
          "x = 3, y = 7",
          "x = 8, y = 2"
        ],
        answer: 1,
        why: "Add: 2x = 14, x = 7; then y = 10 − 7 = 3."
      },
      {
        q: "Solve 2x + y = 11 and x + y = 7.",
        options: [
          "(4, 3)",
          "(3, 4)",
          "(5, 1)",
          "(2, 7)"
        ],
        answer: 0,
        why: "Subtract: x = 4; then y = 7 − 4 = 3."
      },
      {
        q: "If y = 3x and x + y = 20, what is y?",
        options: [
          "y = 5",
          "y = 10",
          "y = 15",
          "y = 20"
        ],
        answer: 2,
        why: "x + 3x = 20, so x = 5 and y = 15."
      },
      {
        q: "On a graph, the solution of two simultaneous equations is…",
        options: [
          "where each line meets the y-axis",
          "the gradient of each line",
          "the origin",
          "the point where the two lines cross"
        ],
        answer: 3,
        why: "That point lies on both lines, so it satisfies both equations."
      }
    ],
    written: {
      prompt: "For a school trip, 4 adult tickets and 10 child tickets cost Rs 1 900. Another group paid Rs 1 040 for 2 adult tickets and 6 child tickets. Form two equations and solve them to find the price of each ticket. Show your check.",
      outline: "Let a = adult price, c = child price. 4a + 10c = 1 900; 2a + 6c = 1 040. Double the second: 4a + 12c = 2 080. Subtract the first: 2c = 180, c = Rs 90. Then 2a + 540 = 1 040, 2a = 500, a = Rs 250. Check: 4(250) + 10(90) = 1 000 + 900 = 1 900 ✓. Answer in words with units."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "quadratic-expressions",
    grade: 9,
    title: "Quadratic expressions and factorising",
    summary: "Expanding two brackets, factorising quadratics and the difference of two squares, and solving simple quadratic equations.",
    sections: [
      {
        title: "Expanding brackets",
        body: "A **quadratic expression** has x² as its highest power, for example x² + 5x + 6.\n\nTo **expand** two brackets, multiply every term in the first by every term in the second (**FOIL**: First, Outer, Inner, Last).\n\n- (x + 3)(x + 5) = x² + 5x + 3x + 15 = **x² + 8x + 15**\n- (x − 4)(x + 2) = x² + 2x − 4x − 8 = **x² − 2x − 8**\n- (2x + 1)(x − 3) = 2x² − 6x + x − 3 = **2x² − 5x − 3**\n- (x + 5)² = (x + 5)(x + 5) = **x² + 10x + 25** (not x² + 25!)\n\n**Pattern:** (x + a)(x + b) = x² + (a + b)x + ab. The middle number is the **sum**, the last number is the **product**.\n\n**Special results:**\n- (a + b)² = a² + 2ab + b²\n- (a − b)² = a² − 2ab + b²\n- (a + b)(a − b) = a² − b²"
      },
      {
        title: "Factorising and solving",
        body: "**Factorising** is the reverse of expanding. Always look for a **common factor** first.\n\n- 6x² + 9x = **3x(2x + 3)**\n\n**Trinomials x² + bx + c:** find two numbers that **multiply to c** and **add to b**.\n\n- x² + 7x + 12: 3 × 4 = 12, 3 + 4 = 7 → **(x + 3)(x + 4)**\n- x² − x − 12: −4 × 3 = −12, −4 + 3 = −1 → **(x − 4)(x + 3)**\n\n**Difference of two squares:** a² − b² = (a − b)(a + b).\n\n- x² − 49 = **(x − 7)(x + 7)**\n- 2x² − 18 = 2(x² − 9) = **2(x − 3)(x + 3)**\n\n**When the x² coefficient is not 1:** 2x² + 7x + 3 = **(2x + 1)(x + 3)**. Check by expanding: 2x² + 6x + x + 3 ✓.\n\n**Solving quadratic equations:** make one side 0, factorise, then set each bracket to 0.\n\n- x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → **x = 2 or x = 3**\n\nA quadratic equation usually has **two** solutions."
      }
    ],
    facts: [
      {
        name: "Expanding (x + a)(x + b)",
        note: "x² + (a + b)x + ab."
      },
      {
        name: "Factorising x² + bx + c",
        note: "Find two numbers that multiply to c and add to b."
      },
      {
        name: "Difference of two squares",
        note: "a² − b² = (a − b)(a + b)."
      },
      {
        name: "Perfect square",
        note: "(a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²."
      },
      {
        name: "Solving by factorising",
        note: "Set to 0, factorise, then each bracket = 0."
      }
    ],
    quiz: [
      {
        q: "Expand (x + 2)(x + 6).",
        options: [
          "x² + 8x + 12",
          "x² + 12x + 8",
          "x² + 8x + 8",
          "2x + 8"
        ],
        answer: 0,
        why: "x² + 6x + 2x + 12 = x² + 8x + 12."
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
        why: "−4 × −5 = 20 and −4 + (−5) = −9."
      },
      {
        q: "Factorise x² − 64.",
        options: [
          "(x − 8)²",
          "(x − 8)(x + 8)",
          "(x − 32)(x + 32)",
          "x(x − 64)"
        ],
        answer: 1,
        why: "Difference of two squares: x² − 8²."
      },
      {
        q: "Solve x² + x − 6 = 0.",
        options: [
          "x = 3 or x = −2",
          "x = 6 or x = −1",
          "x = −6 or x = 1",
          "x = 2 or x = −3"
        ],
        answer: 3,
        why: "(x + 3)(x − 2) = 0, so x = −3 or x = 2."
      }
    ],
    written: {
      prompt: "(a) Expand and simplify (x + 4)(x − 3) − (x − 2)². (b) Factorise completely 2x² − 18. (c) A rectangle has length (x + 5) cm and width x cm. Its area is 84 cm². Show that x² + 5x − 84 = 0, solve it, and state the length and width.",
      outline: "(a) x² + x − 12 − (x² − 4x + 4) = 5x − 16. (b) 2(x² − 9) = 2(x − 3)(x + 3). (c) x(x + 5) = 84 → x² + 5x − 84 = 0 → (x + 12)(x − 7) = 0 → x = 7 or x = −12; a length cannot be negative, so x = 7: width 7 cm, length 12 cm. Check 7 × 12 = 84 ✓."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "formulae",
    grade: 9,
    title: "Changing the subject of a formula",
    summary: "Rearranging formulae with inverse operations, including powers, roots and the subject appearing twice.",
    sections: [
      {
        title: "Using inverse operations",
        body: "The **subject** of a formula is the letter on its own on one side. In v = u + at, v is the subject.\n\nTo **change the subject**, do the same thing to both sides, undoing operations in **reverse order** with **inverse operations** (+ and −, × and ÷, square and square root).\n\n*Example 1:* make t the subject of v = u + at.\n- Subtract u: v − u = at\n- Divide by a: **t = (v − u)/a**\n\n*Example 2:* make l the subject of P = 2(l + w).\n- Divide by 2: P/2 = l + w\n- Subtract w: **l = P/2 − w**\n\n*Example 3:* make C the subject of F = 9C/5 + 32.\n- Subtract 32: F − 32 = 9C/5\n- Multiply by 5: 5(F − 32) = 9C\n- Divide by 9: **C = 5(F − 32)/9**\n\nIf F = 95 °F, then C = 5 × 63 ÷ 9 = **35 °C**, a hot afternoon in Port Louis."
      },
      {
        title: "Powers, roots and the subject twice",
        body: "**Squares and roots:** undo a square with a square root, and a square root by squaring.\n\n- A = πr² → r² = A/π → **r = √(A/π)**\n- k = √(t/3) → k² = t/3 → **t = 3k²**\n- v² = u² + 2as → v² − u² = 2as → **a = (v² − u²)/(2s)**\n\n**Subject appears twice:** collect the terms with the subject on one side, then **factorise**.\n\n*Example:* make x the subject of ax + b = cx + d.\n- Collect x terms: ax − cx = d − b\n- Factorise: x(a − c) = d − b\n- Divide: **x = (d − b)/(a − c)**\n\n**Fractions:** multiply both sides by the denominator first.\n\n*Example:* s = (u + v)t/2, make v the subject.\n- Multiply by 2: 2s = (u + v)t\n- Divide by t: 2s/t = u + v\n- **v = 2s/t − u**\n\n**Tip:** check by substituting numbers into both versions; they should give the same result."
      }
    ],
    facts: [
      {
        name: "Subject",
        note: "The letter on its own on one side of a formula."
      },
      {
        name: "Inverse operations",
        note: "+ undoes −, × undoes ÷, square root undoes square."
      },
      {
        name: "Subject appearing twice",
        note: "Collect those terms on one side, factorise, then divide."
      },
      {
        name: "Order of undoing",
        note: "Undo operations in the reverse order to how they were applied."
      }
    ],
    quiz: [
      {
        q: "Make x the subject of y = 3x − 7.",
        options: [
          "x = (y + 7)/3",
          "x = (y − 7)/3",
          "x = 3y + 7",
          "x = y/3 − 7"
        ],
        answer: 0,
        why: "Add 7: y + 7 = 3x; divide by 3."
      },
      {
        q: "Make r the subject of C = 2πr.",
        options: [
          "r = 2πC",
          "r = C − 2π",
          "r = C/(2π)",
          "r = 2π/C"
        ],
        answer: 2,
        why: "Divide both sides by 2π."
      },
      {
        q: "Make a the subject of v² = u² + 2as.",
        options: [
          "a = v² − u² − 2s",
          "a = 2s(v² − u²)",
          "a = (v − u)/(2s)",
          "a = (v² − u²)/(2s)"
        ],
        answer: 3,
        why: "Subtract u², then divide by 2s."
      },
      {
        q: "Make t the subject of k = √(t/3).",
        options: [
          "t = √(3k)",
          "t = 3k²",
          "t = k²/3",
          "t = 9k"
        ],
        answer: 1,
        why: "Square: k² = t/3, then multiply by 3."
      }
    ],
    written: {
      prompt: "(a) Make h the subject of V = ⅓πr²h. (b) Make x the subject of 5x − a = bx + 4. (c) Make v the subject of s = (u + v)t/2, then find v when s = 60, u = 4 and t = 6.",
      outline: "(a) Multiply by 3: 3V = πr²h; divide: h = 3V/(πr²). (b) 5x − bx = 4 + a; x(5 − b) = a + 4; x = (a + 4)/(5 − b). (c) 2s = (u + v)t; 2s/t = u + v; v = 2s/t − u. Substitute: v = 120/6 − 4 = 20 − 4 = 16. Each step shown with the same operation on both sides."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "variation-g9",
    grade: 9,
    title: "Direct and inverse proportion",
    summary: "Recognising direct and inverse proportion, writing formulas with a constant k, and solving problems with them.",
    sections: [
      {
        title: "Direct proportion",
        body: "Two quantities are in **direct proportion** if, when one doubles, the other doubles. We write **y ∝ x**, which means **y = kx**, where k is the **constant of proportionality**.\n\nThe graph of y = kx is a **straight line through the origin**.\n\n*Unitary method:* 5 kg of rice costs Rs 225. 1 kg costs 225 ÷ 5 = Rs 45, so 8 kg costs 8 × 45 = **Rs 360**.\n\n*Using k:* y ∝ x and y = 12 when x = 4.\n1. Write y = kx.\n2. Substitute: 12 = 4k, so **k = 3**.\n3. Formula: **y = 3x**.\n4. When x = 10, y = **30**.\n\n**Other direct relationships:**\n- y ∝ x² means **y = kx²**. If y = 50 when x = 5, then 50 = 25k, k = 2, so y = 2x². When x = 3, y = 2 × 9 = **18**.\n- y ∝ √x means y = k√x.\n\nIn y ∝ x², doubling x makes y **four times** as big."
      },
      {
        title: "Inverse proportion",
        body: "Two quantities are in **inverse proportion** if, when one doubles, the other **halves**. We write **y ∝ 1/x**, so **y = k/x**, or **xy = k**.\n\n*Example:* 6 workers take 10 days to harvest a field. How long would 4 workers take?\n\nk = 6 × 10 = 60 worker-days. With 4 workers: 60 ÷ 4 = **15 days**.\n\nThe graph of y = k/x is a **curve** that gets closer to both axes but never touches them.\n\n**Inverse square:** y ∝ 1/x² means y = k/x². If y = 4 when x = 3, then 4 = k/9, so k = 36. When x = 6, y = 36/36 = **1**.\n\n**Quick test:**\n\n| Relationship | Check |\n|---|---|\n| Direct | y ÷ x is constant |\n| Inverse | x × y is constant |\n\n*Example:* speed and journey time for a fixed distance are inversely proportional. Metro Express trains running faster take less time."
      }
    ],
    facts: [
      {
        name: "Direct proportion",
        note: "y ∝ x means y = kx; graph is a straight line through the origin."
      },
      {
        name: "Inverse proportion",
        note: "y ∝ 1/x means y = k/x, so xy is constant."
      },
      {
        name: "Constant of proportionality",
        note: "k, found by substituting one known pair of values."
      },
      {
        name: "Square relationships",
        note: "y ∝ x² gives y = kx²; y ∝ 1/x² gives y = k/x²."
      }
    ],
    quiz: [
      {
        q: "y ∝ x and y = 18 when x = 6. Find y when x = 10.",
        options: [
          "24",
          "30",
          "60",
          "16"
        ],
        answer: 1,
        why: "k = 3, so y = 3 × 10 = 30."
      },
      {
        q: "5 taps fill a tank in 12 hours. How long would 3 taps take?",
        options: [
          "7.2 hours",
          "10 hours",
          "36 hours",
          "20 hours"
        ],
        answer: 3,
        why: "Inverse: 5 × 12 = 60 tap-hours; 60 ÷ 3 = 20."
      },
      {
        q: "y ∝ x² and y = 12 when x = 2. Find y when x = 4.",
        options: [
          "48",
          "24",
          "96",
          "36"
        ],
        answer: 0,
        why: "12 = 4k, k = 3; y = 3 × 16 = 48."
      },
      {
        q: "Which graph shows direct proportion?",
        options: [
          "A curve that never touches the axes",
          "A horizontal line",
          "A straight line through the origin",
          "A straight line crossing the y-axis at 5"
        ],
        answer: 2,
        why: "y = kx passes through (0, 0)."
      }
    ],
    written: {
      prompt: "The time t minutes for a journey is inversely proportional to the average speed v km/h. At 40 km/h the journey takes 36 minutes. (a) Find a formula for t in terms of v. (b) Find the time at 48 km/h. (c) What speed is needed to do the journey in 24 minutes?",
      outline: "(a) t = k/v; 36 = k/40, k = 1 440; t = 1 440/v. (b) t = 1 440 ÷ 48 = 30 minutes. (c) 24 = 1 440/v, v = 1 440 ÷ 24 = 60 km/h. Working shown; k found correctly; units given."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "pythagoras",
    grade: 9,
    title: "Angles, triangles and Pythagoras' theorem",
    summary: "Angle facts, angles in polygons, and finding missing sides in right-angled triangles.",
    sections: [
      {
        title: "Angle facts",
        body: "- Angles on a **straight line** add up to **180°**.\n- Angles **around a point** add up to **360°**.\n- **Vertically opposite** angles are equal.\n- Angles in a **triangle** add up to **180°**; in a **quadrilateral**, **360°**.\n- With **parallel lines**, alternate angles are equal (Z shape) and corresponding angles are equal (F shape).\n\nSum of interior angles of a polygon with n sides: **(n − 2) × 180°**."
      },
      {
        title: "Pythagoras' theorem",
        body: "In a **right-angled triangle**, the longest side (opposite the right angle) is the **hypotenuse**, c.\n\n**a² + b² = c²**\n\n**Finding the hypotenuse:** a = 6, b = 8. c² = 36 + 64 = 100, so **c = 10**.\n\n**Finding a shorter side:** c = 13, a = 5. b² = 169 − 25 = 144, so **b = 12**.\n\nAlways check: the hypotenuse must be the longest side."
      }
    ],
    facts: [
      {
        name: "Angles in a triangle",
        note: "Add up to 180°."
      },
      {
        name: "Interior angles of a polygon",
        note: "(n − 2) × 180°."
      },
      {
        name: "Pythagoras' theorem",
        note: "In a right-angled triangle, a² + b² = c², where c is the hypotenuse."
      }
    ],
    quiz: [
      {
        q: "Two angles of a triangle are 50° and 70°. The third is:",
        options: [
          "50°",
          "60°",
          "70°",
          "80°"
        ],
        answer: 1,
        why: "180 − 50 − 70 = 60."
      },
      {
        q: "Sum of interior angles of a hexagon (6 sides):",
        options: [
          "360°",
          "540°",
          "720°",
          "1080°"
        ],
        answer: 2,
        why: "(6 − 2) × 180 = 720°."
      },
      {
        q: "Right-angled triangle with sides 3 and 4. Hypotenuse?",
        options: [
          "5",
          "7",
          "12",
          "25"
        ],
        answer: 0,
        why: "9 + 16 = 25, √25 = 5."
      },
      {
        q: "Hypotenuse 10, one side 6. Other side?",
        options: [
          "4",
          "8",
          "16",
          "64"
        ],
        answer: 1,
        why: "100 − 36 = 64, √64 = 8."
      }
    ],
    written: {
      prompt: "A 5 m ladder leans against a wall. Its foot is 1.4 m from the wall. How high up the wall does it reach? Give your answer to 1 decimal place and show your working.",
      outline: "Hypotenuse 5, base 1.4. h² = 25 − 1.96 = 23.04. h = 4.8 m. Pythagoras stated, working shown, units."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "similarity",
    grade: 9,
    title: "Similar shapes and scale drawings",
    summary: "Recognising similar shapes, using scale factors to find lengths and areas, and working with scale drawings and maps.",
    sections: [
      {
        title: "Similar shapes",
        body: "Two shapes are **similar** if one is an **enlargement** of the other: corresponding **angles are equal** and corresponding **sides are in the same ratio**.\n\nThe **scale factor** k = new length ÷ original length.\n\n*Example:* a triangle has sides 4, 6, 8 cm; another has 6, 9, 12 cm. Ratios: 6/4 = 9/6 = 12/8 = **1.5**, so they are similar with k = 1.5.\n\n**Similar triangles:** two triangles are similar if **two pairs of angles are equal** (then the third pair must be too).\n\n*Finding a missing side:* a small triangle has base 5 cm and height 3 cm. A similar large triangle has base 15 cm. k = 15 ÷ 5 = 3, so its height is 3 × 3 = **9 cm**.\n\n*Shadows:* a 1.5 m stick casts a 2 m shadow. At the same time a tree casts a 12 m shadow. The sun's rays make similar triangles: k = 12 ÷ 2 = 6, so the tree is 1.5 × 6 = **9 m** tall.\n\n**Areas:** if lengths are multiplied by k, **areas are multiplied by k²**. A scale factor of 3 makes an area 9 times bigger."
      },
      {
        title: "Scale drawings and maps",
        body: "A **scale drawing** is an accurate drawing where every length is multiplied by the same scale.\n\nA scale **1 : n** means 1 unit on the drawing is n units in real life.\n\n*House plan at 1 : 100:* a room is 7.5 cm long on the plan → 7.5 × 100 = 750 cm = **7.5 m**.\n\n*Map at 1 : 50 000:* two villages are 3 cm apart → 3 × 50 000 = 150 000 cm = **1.5 km**.\n\n*Real to drawing:* a garden 12 m long drawn at 1 : 200 → 1 200 cm ÷ 200 = **6 cm**.\n\n**Unit reminders:** 100 cm = 1 m; 1 000 m = 1 km; so 100 000 cm = 1 km.\n\n**Steps for scale problems:**\n1. Write the scale as 1 : n.\n2. Multiply (drawing → real) or divide (real → drawing) by n.\n3. Convert units at the end.\n\n**Bearings and scale drawings:** a boat sails 4 km on a bearing of 060° from Grand Baie. At 1 : 100 000, draw a line of 4 cm at 60° clockwise from north."
      }
    ],
    facts: [
      {
        name: "Similar shapes",
        note: "Equal corresponding angles and sides in the same ratio."
      },
      {
        name: "Scale factor",
        note: "k = new length ÷ original length."
      },
      {
        name: "Area factor",
        note: "If lengths scale by k, areas scale by k²."
      },
      {
        name: "Similar triangles test",
        note: "Two pairs of equal angles."
      },
      {
        name: "Scale 1 : n",
        note: "Real length = drawing length × n."
      }
    ],
    quiz: [
      {
        q: "A 4 cm × 6 cm rectangle is similar to one with width 10 cm. What is its length?",
        options: [
          "12 cm",
          "15 cm",
          "8 cm",
          "24 cm"
        ],
        answer: 1,
        why: "k = 10 ÷ 4 = 2.5; 6 × 2.5 = 15 cm."
      },
      {
        q: "On a 1 : 200 plan, a wall is 4.5 cm long. Real length?",
        options: [
          "9 m",
          "90 m",
          "0.9 m",
          "45 m"
        ],
        answer: 0,
        why: "4.5 × 200 = 900 cm = 9 m."
      },
      {
        q: "A shape of area 5 cm² is enlarged by scale factor 3. New area?",
        options: [
          "15 cm²",
          "8 cm²",
          "45 cm²",
          "125 cm²"
        ],
        answer: 2,
        why: "Area factor is 3² = 9; 5 × 9 = 45."
      },
      {
        q: "Which is enough to show that two triangles are similar?",
        options: [
          "They have one equal side",
          "They have the same perimeter",
          "They are both drawn in pencil",
          "Two pairs of their angles are equal"
        ],
        answer: 3,
        why: "Equal angles mean one is an enlargement of the other."
      }
    ],
    written: {
      prompt: "Kavi is 1.8 m tall and casts a shadow 2.4 m long. At the same time a lamp post casts a shadow 8 m long. (a) Explain why the two triangles formed are similar. (b) Find the height of the lamp post. (c) A model of the lamp post is made at a scale of 1 : 40. How tall is the model, in cm?",
      outline: "(a) Both stand vertically on level ground (right angle) and the sun's rays hit at the same angle, so two pairs of angles are equal. (b) k = 8 ÷ 2.4 = 10/3; height = 1.8 × 10/3 = 6 m (or 1.8/2.4 = h/8, h = 6 m). (c) 6 m = 600 cm; 600 ÷ 40 = 15 cm."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "trig-intro",
    grade: 9,
    title: "Introduction to trigonometry",
    summary: "Labelling a right-angled triangle and using sine, cosine and tangent to find missing sides and angles.",
    sections: [
      {
        title: "SOH CAH TOA",
        body: "**Trigonometry** links the angles and sides of a **right-angled triangle**.\n\nLabel the sides from the angle θ you are using:\n- **Hypotenuse (H)**: the longest side, opposite the right angle.\n- **Opposite (O)**: the side facing θ.\n- **Adjacent (A)**: the side next to θ that is not the hypotenuse.\n\n**The three ratios:**\n- **sin θ = O/H**\n- **cos θ = A/H**\n- **tan θ = O/A**\n\nRemember: **SOH CAH TOA**.\n\n**Useful exact values:**\n\n| θ | 30° | 45° | 60° |\n|---|---|---|---|\n| sin θ | 0.5 | ≈ 0.707 | ≈ 0.866 |\n| cos θ | ≈ 0.866 | ≈ 0.707 | 0.5 |\n| tan θ | ≈ 0.577 | 1 | ≈ 1.732 |\n\nSet your calculator to **degrees (D)** before using sin, cos and tan."
      },
      {
        title: "Finding sides and angles",
        body: "**Finding a side:**\n1. Label O, A, H.\n2. Choose the ratio that uses the side you know and the one you want.\n3. Rearrange and calculate.\n\n*Example 1:* angle 30°, hypotenuse 12 cm, find the opposite. sin 30° = O/12, so O = 12 × 0.5 = **6 cm**.\n\n*Example 2:* angle 40°, hypotenuse 10 cm, find the adjacent. A = 10 × cos 40° ≈ 10 × 0.766 = **7.66 cm**.\n\n**Finding an angle:** use the **inverse** function (sin⁻¹, cos⁻¹, tan⁻¹).\n\n*Example 3:* opposite 3 cm, hypotenuse 6 cm. sin θ = 3/6 = 0.5, so θ = sin⁻¹(0.5) = **30°**.\n\n**Angles of elevation and depression:**\n- **Elevation**: measured **up** from the horizontal.\n- **Depression**: measured **down** from the horizontal.\n\n*Example 4:* Priya stands 20 m from a building in Ebène. The angle of elevation of the top is 35°. Height = 20 × tan 35° ≈ 20 × 0.700 = **14.0 m**."
      }
    ],
    facts: [
      {
        name: "SOH CAH TOA",
        note: "sin θ = O/H, cos θ = A/H, tan θ = O/A."
      },
      {
        name: "Hypotenuse",
        note: "The longest side, opposite the right angle."
      },
      {
        name: "Inverse functions",
        note: "Use sin⁻¹, cos⁻¹ or tan⁻¹ to find an angle from a ratio."
      },
      {
        name: "Exact values",
        note: "sin 30° = 0.5, cos 60° = 0.5, tan 45° = 1."
      },
      {
        name: "Angle of elevation",
        note: "Measured upwards from the horizontal; depression is measured downwards."
      }
    ],
    quiz: [
      {
        q: "Which ratio is opposite ÷ hypotenuse?",
        options: [
          "cos θ",
          "tan θ",
          "sin θ",
          "1/θ"
        ],
        answer: 2,
        why: "SOH: sin θ = O/H."
      },
      {
        q: "Angle 30°, hypotenuse 20 cm. Find the opposite side.",
        options: [
          "10 cm",
          "17.3 cm",
          "40 cm",
          "11.5 cm"
        ],
        answer: 0,
        why: "20 × sin 30° = 20 × 0.5 = 10."
      },
      {
        q: "Opposite = 7 and adjacent = 7. What is the angle?",
        options: [
          "30°",
          "60°",
          "90°",
          "45°"
        ],
        answer: 3,
        why: "tan θ = 7/7 = 1, so θ = 45°."
      },
      {
        q: "An 8 m ladder makes 60° with the ground. How far is its foot from the wall?",
        options: [
          "6.9 m",
          "4 m",
          "8 m",
          "16 m"
        ],
        answer: 1,
        why: "Adjacent = 8 × cos 60° = 8 × 0.5 = 4 m."
      }
    ],
    written: {
      prompt: "(a) Ravi stands 30 m from the foot of a tree on level ground. The angle of elevation of the top of the tree from the ground where he stands is 40°. Using tan 40° ≈ 0.839, find the height of the tree to 1 decimal place. (b) A wheelchair ramp is 4 m long and rises 2 m. Find the angle the ramp makes with the ground. (c) Explain why the angle of depression from the top of the tree to Ravi is also 40°.",
      outline: "(a) tan 40° = h/30, h = 30 × 0.839 = 25.17 ≈ 25.2 m. (b) sin θ = 2/4 = 0.5, θ = sin⁻¹(0.5) = 30°. (c) The horizontal at the top of the tree is parallel to the ground, so the angle of depression and the angle of elevation are alternate angles, which are equal. Sides labelled and the correct ratio chosen each time."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "circle-theorems-g9",
    grade: 9,
    title: "Properties of circles",
    summary: "The parts of a circle, circumference and area, and the key angle and chord properties of circles.",
    sections: [
      {
        title: "Parts, circumference and area",
        body: "**Parts of a circle:**\n- **Radius**: centre to the edge. **Diameter** = 2 × radius.\n- **Chord**: a line joining two points on the circle.\n- **Arc**: part of the circumference.\n- **Sector**: a slice between two radii (like a pizza slice).\n- **Segment**: the region between a chord and an arc.\n- **Tangent**: a line touching the circle at exactly one point.\n\n**Formulas:**\n- Circumference **C = πd = 2πr**\n- Area **A = πr²**\n\n*Example:* r = 7 cm, π ≈ 22/7.\n- C = 2 × 22/7 × 7 = **44 cm**\n- A = 22/7 × 49 = **154 cm²**\n\n*Example with π ≈ 3.14:* a round table in Curepipe has diameter 1.2 m. C ≈ 3.14 × 1.2 = **3.768 m**.\n\n**Arc length and sector area** are fractions of the whole circle: for an angle of 90°, take ¼ of C or of A."
      },
      {
        title: "Angle and chord properties",
        body: "1. **Angle in a semicircle** is **90°**.\n2. A **tangent** is **perpendicular** to the radius at the point of contact.\n3. **Two tangents** from an outside point are **equal** in length.\n4. The **angle at the centre** is **twice** the angle at the circumference standing on the same arc.\n5. **Angles in the same segment** (standing on the same chord, on the same side) are **equal**.\n6. **Opposite angles of a cyclic quadrilateral** (four corners on the circle) **add up to 180°**.\n7. The **perpendicular from the centre to a chord bisects the chord**.\n\n**Worked examples:**\n- Angle at the circumference is 35° → angle at the centre = **70°**.\n- A cyclic quadrilateral has an angle of 110° → the opposite angle is 180° − 110° = **70°**.\n- Radius 13 cm, chord 24 cm. Half the chord is 12 cm. Distance from centre to chord = √(13² − 12²) = √25 = **5 cm** (Pythagoras).\n\nAlways **give a reason** for each angle, using the names of the properties."
      }
    ],
    facts: [
      {
        name: "Circumference and area",
        note: "C = 2πr = πd; A = πr²."
      },
      {
        name: "Angle in a semicircle",
        note: "Always 90°."
      },
      {
        name: "Tangent and radius",
        note: "Meet at 90°."
      },
      {
        name: "Angle at the centre",
        note: "Twice the angle at the circumference on the same arc."
      },
      {
        name: "Cyclic quadrilateral",
        note: "Opposite angles add up to 180°."
      }
    ],
    quiz: [
      {
        q: "The angle at the centre is 140°. What is the angle at the circumference on the same arc?",
        options: [
          "70°",
          "140°",
          "280°",
          "40°"
        ],
        answer: 0,
        why: "The angle at the centre is twice the angle at the circumference."
      },
      {
        q: "One angle of a cyclic quadrilateral is 85°. The opposite angle is…",
        options: [
          "85°",
          "5°",
          "95°",
          "275°"
        ],
        answer: 2,
        why: "Opposite angles add to 180°: 180 − 85 = 95."
      },
      {
        q: "A tangent meets a radius at…",
        options: [
          "45°",
          "60°",
          "180°",
          "90°"
        ],
        answer: 3,
        why: "A tangent is perpendicular to the radius."
      },
      {
        q: "Area of a circle of radius 7 cm (π ≈ 22/7)?",
        options: [
          "44 cm²",
          "154 cm²",
          "49 cm²",
          "308 cm²"
        ],
        answer: 1,
        why: "22/7 × 7 × 7 = 154 cm²."
      }
    ],
    written: {
      prompt: "(a) AB is a diameter of a circle and C is a point on the circle. Angle CAB = 28°. Find angle ACB and angle ABC, giving reasons. (b) A circle has radius 10 cm. A chord is 16 cm long. Find the distance from the centre to the chord. (c) Find the circumference of this circle using π ≈ 3.14.",
      outline: "(a) Angle ACB = 90° (angle in a semicircle). Angle ABC = 180° − 90° − 28° = 62° (angles in a triangle). (b) The perpendicular from the centre bisects the chord, so half-chord = 8 cm; distance = √(10² − 8²) = √36 = 6 cm. (c) C = 2 × 3.14 × 10 = 62.8 cm. Reasons named."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "sets",
    grade: 9,
    title: "Sets and Venn diagrams",
    summary: "Set notation, union, intersection and complement, and solving problems with Venn diagrams.",
    sections: [
      {
        title: "Set notation",
        body: "A **set** is a collection of objects called **elements**, written in curly brackets.\n\n| Symbol | Meaning |\n|---|---|\n| ∈ | is an element of: 3 ∈ {1, 2, 3} |\n| ∉ | is not an element of |\n| ξ | the **universal set**: everything under discussion |\n| A ∩ B | **intersection**: in A **and** B |\n| A ∪ B | **union**: in A **or** B or both |\n| A′ | **complement**: in ξ but **not** in A |\n| n(A) | the **number** of elements in A |\n| ∅ or { } | the **empty set** |\n| A ⊂ B | A is a **subset** of B |\n\n*Example:* ξ = {1, 2, 3, …, 10}, A = even numbers = {2, 4, 6, 8, 10}, B = multiples of 3 = {3, 6, 9}.\n\n- A ∩ B = **{6}**\n- A ∪ B = **{2, 3, 4, 6, 8, 9, 10}**, so n(A ∪ B) = **7**\n- A′ = **{1, 3, 5, 7, 9}**"
      },
      {
        title: "Venn diagram problems",
        body: "A **Venn diagram** shows sets as circles inside a rectangle (ξ). The overlap is the intersection.\n\n**Key formula:** n(A ∪ B) = n(A) + n(B) − n(A ∩ B).\n\n*Example:* In a class of 30, 18 like football, 15 like volleyball and 5 like neither. How many like both?\n\n1. Number who like at least one: 30 − 5 = **25**.\n2. Both = 18 + 15 − 25 = **8**.\n3. Football only = 18 − 8 = **10**; volleyball only = 15 − 8 = **7**.\n4. Check: 10 + 8 + 7 + 5 = 30 ✓.\n\n**Method for any problem:**\n- Fill in the **intersection first**.\n- Then the ‘only’ parts.\n- Then the part outside both circles.\n- Check that everything adds up to n(ξ).\n\n**Shading regions:** A ∩ B is the overlap only; A ∪ B is both circles; A′ is everything outside A; A ∩ B′ is A only.\n\n**Using algebra:** if the intersection is unknown, call it x and form an equation."
      }
    ],
    facts: [
      {
        name: "Intersection A ∩ B",
        note: "Elements in both A and B."
      },
      {
        name: "Union A ∪ B",
        note: "Elements in A or B or both."
      },
      {
        name: "Complement A′",
        note: "Elements of the universal set not in A."
      },
      {
        name: "Counting formula",
        note: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)."
      }
    ],
    quiz: [
      {
        q: "A = {1, 2, 3, 4}, B = {3, 4, 5}. Find A ∩ B.",
        options: [
          "{1, 2, 3, 4, 5}",
          "{3, 4}",
          "{1, 2}",
          "{5}"
        ],
        answer: 1,
        why: "3 and 4 are in both sets."
      },
      {
        q: "n(A) = 12, n(B) = 9, n(A ∩ B) = 4. Find n(A ∪ B).",
        options: [
          "21",
          "25",
          "17",
          "13"
        ],
        answer: 2,
        why: "12 + 9 − 4 = 17."
      },
      {
        q: "ξ = {1, 2, 3, 4, 5, 6, 7, 8}, A = {2, 4, 6, 8}. Find A′.",
        options: [
          "{1, 3, 5, 7}",
          "{2, 4, 6, 8}",
          "{1, 2, 3, 4}",
          "∅"
        ],
        answer: 0,
        why: "A′ holds the elements of ξ not in A."
      },
      {
        q: "Which of these is the empty set?",
        options: [
          "{0}",
          "{prime numbers less than 3}",
          "{days of the week starting with S}",
          "{months with 32 days}"
        ],
        answer: 3,
        why: "No month has 32 days; {0} has one element and the primes less than 3 are {2}."
      }
    ],
    written: {
      prompt: "In a survey of 40 families in a village, 25 have a car (C), 18 have a motorbike (M) and 7 have both. (a) Draw a Venn diagram to show this. (b) How many families have neither? (c) Find n(C ∪ M). (d) Describe in words the set C′ ∩ M and state how many families are in it.",
      outline: "(a) Intersection 7; car only 25 − 7 = 18; motorbike only 18 − 7 = 11; outside 4; rectangle labelled ξ. (b) 40 − (18 + 7 + 11) = 4. (c) 18 + 7 + 11 = 36 (or 25 + 18 − 7 = 36). (d) Families with a motorbike but no car: 11."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "statistics-g9",
    grade: 9,
    title: "Averages, spread and grouped data",
    summary: "Mean, median, mode and range for lists and frequency tables, and estimating the mean of grouped data.",
    sections: [
      {
        title: "Averages and range",
        body: "- **Mean** = total of values ÷ number of values.\n- **Median** = the middle value when the data are in **order**. With an even number of values, take the mean of the middle two.\n- **Mode** = the most common value.\n- **Range** = largest − smallest: it measures **spread**.\n\n*Example:* 4, 7, 7, 8, 9, 12, 16\n- Mean = 63 ÷ 7 = **9**\n- Median = 4th value = **8**\n- Mode = **7**\n- Range = 16 − 4 = **12**\n\n**From a frequency table** (goals scored in 20 matches):\n\n| Goals x | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| Frequency f | 3 | 5 | 8 | 4 |\n| f × x | 0 | 5 | 16 | 12 |\n\n- Mean = Σfx ÷ Σf = 33 ÷ 20 = **1.65 goals**\n- Median: the 10th and 11th values. Running totals 3, 8, 16: both are 2, so median = **2**.\n- Mode = **2** (highest frequency).\n\n**Which average?** The median is better when there are **extreme values** (outliers), such as one very large salary."
      },
      {
        title: "Grouped data",
        body: "When data are in **classes**, we do not know the exact values, so we **estimate** the mean using the **midpoint** of each class.\n\n*Example:* time taken by 20 pupils to travel to school.\n\n| Time (min) | Frequency f | Midpoint x | f × x |\n|---|---|---|---|\n| 0–10 | 4 | 5 | 20 |\n| 10–20 | 9 | 15 | 135 |\n| 20–30 | 5 | 25 | 125 |\n| 30–40 | 2 | 35 | 70 |\n| **Total** | **20** | | **350** |\n\n- Estimated mean = 350 ÷ 20 = **17.5 minutes**\n- **Modal class** = **10–20** (highest frequency)\n- **Median class**: the 10th and 11th values. Running totals are 4, 13, …, so they lie in **10–20**.\n\n**Why only an estimate?** We assume every value in a class sits at the midpoint, which may not be true.\n\n**Comparing two sets of data:** compare an **average** (which group is typically higher?) **and** the **range** (which is more consistent?)."
      }
    ],
    facts: [
      {
        name: "Mean",
        note: "Sum of values ÷ number of values; for a table, Σfx ÷ Σf."
      },
      {
        name: "Median",
        note: "The middle value of ordered data."
      },
      {
        name: "Mode and modal class",
        note: "The most common value or class."
      },
      {
        name: "Range",
        note: "Largest value − smallest value; a measure of spread."
      },
      {
        name: "Grouped mean",
        note: "Estimate using class midpoints: Σ(f × midpoint) ÷ Σf."
      }
    ],
    quiz: [
      {
        q: "Mean of 3, 5, 8, 12?",
        options: [
          "8",
          "6.5",
          "7",
          "5"
        ],
        answer: 2,
        why: "28 ÷ 4 = 7."
      },
      {
        q: "Median of 2, 9, 4, 7, 5, 11?",
        options: [
          "6",
          "5.5",
          "7",
          "38"
        ],
        answer: 0,
        why: "In order: 2, 4, 5, 7, 9, 11; middle two are 5 and 7, so 6."
      },
      {
        q: "Range of 15, 22, 9, 30, 18?",
        options: [
          "15",
          "30",
          "9",
          "21"
        ],
        answer: 3,
        why: "30 − 9 = 21."
      },
      {
        q: "To estimate the mean of grouped data, you use…",
        options: [
          "the lowest value of each class",
          "the midpoint of each class",
          "the frequencies only",
          "the class width"
        ],
        answer: 1,
        why: "The midpoint stands for every value in the class."
      }
    ],
    written: {
      prompt: "Leena weighs 25 mangoes from her garden. 100–150 g: 3; 150–200 g: 7; 200–250 g: 10; 250–300 g: 5. (a) Estimate the mean mass. (b) State the modal class. (c) Which class contains the median? (d) Explain why your answer to (a) is only an estimate.",
      outline: "(a) Midpoints 125, 175, 225, 275; f × x = 375, 1 225, 2 250, 1 375; total 5 225; 5 225 ÷ 25 = 209 g. (b) 200–250 g. (c) The 13th value; running totals 3, 10, 20, so 200–250 g. (d) The exact masses are not known; each is assumed to be at its class midpoint."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "probability-g9",
    grade: 9,
    title: "Probability of combined events",
    summary: "Listing outcomes, sample space diagrams and tree diagrams, and using the AND and OR rules.",
    sections: [
      {
        title: "Outcomes and sample spaces",
        body: "**Probability** = number of favourable outcomes ÷ total number of equally likely outcomes. It goes from **0** (impossible) to **1** (certain).\n\n**P(not A) = 1 − P(A).** If P(rain) = 0.3, then P(no rain) = **0.7**.\n\n**Combined events:** list every outcome systematically.\n\n- Two coins: HH, HT, TH, TT. P(two heads) = **1/4**; P(one of each) = **2/4 = 1/2**.\n- Two dice: a **sample space diagram** (6 × 6 grid) has **36** outcomes. A total of 7 comes from (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): P(total 7) = 6/36 = **1/6**.\n\n**Expected frequency** = probability × number of trials. Roll a die 120 times: expect a six about 120 × 1/6 = **20 times**.\n\n**Two rules:**\n- **AND rule** (independent events): P(A and B) = P(A) × P(B).\n- **OR rule** (mutually exclusive events): P(A or B) = P(A) + P(B).\n\n**Independent** means one event does not affect the other. **Mutually exclusive** means they cannot happen together."
      },
      {
        title: "Tree diagrams",
        body: "A **tree diagram** shows two or more events in stages. **Multiply along** the branches; **add** the results of different paths.\n\n*A bag holds 3 red and 2 blue counters.*\n\n**With replacement** (put it back): the probabilities stay the same.\n- P(red, red) = 3/5 × 3/5 = **9/25**\n\n**Without replacement** (keep it): the second pick changes.\n- P(red, red) = 3/5 × 2/4 = 6/20 = **3/10**\n- P(blue, blue) = 2/5 × 1/4 = **2/20**\n- P(one of each) = P(R, B) + P(B, R) = 3/5 × 2/4 + 2/5 × 3/4 = 6/20 + 6/20 = **12/20 = 3/5**\n\nCheck: 6/20 + 2/20 + 12/20 = 20/20 = 1 ✓.\n\n**At least one** problems: use 1 − P(none).\n\n*Example:* P(Zoé's bus is late) = 0.2 each day, independently. P(not late on two days) = 0.8 × 0.8 = 0.64, so P(late at least once) = 1 − 0.64 = **0.36**.\n\n**Tip:** the branches from each point must add to 1."
      }
    ],
    facts: [
      {
        name: "Probability",
        note: "Favourable outcomes ÷ total equally likely outcomes; between 0 and 1."
      },
      {
        name: "Complement rule",
        note: "P(not A) = 1 − P(A)."
      },
      {
        name: "AND rule",
        note: "For independent events, P(A and B) = P(A) × P(B)."
      },
      {
        name: "OR rule",
        note: "For mutually exclusive events, P(A or B) = P(A) + P(B)."
      },
      {
        name: "Expected frequency",
        note: "Probability × number of trials."
      }
    ],
    quiz: [
      {
        q: "Two fair coins are tossed. P(two heads)?",
        options: [
          "1/2",
          "1/4",
          "1/3",
          "3/4"
        ],
        answer: 1,
        why: "HH is 1 of 4 equally likely outcomes."
      },
      {
        q: "Two fair dice are rolled. P(double six)?",
        options: [
          "1/6",
          "1/12",
          "1/18",
          "1/36"
        ],
        answer: 3,
        why: "1/6 × 1/6 = 1/36."
      },
      {
        q: "P(rain tomorrow) = 0.3. P(no rain)?",
        options: [
          "0.7",
          "0.3",
          "1.3",
          "0.03"
        ],
        answer: 0,
        why: "1 − 0.3 = 0.7."
      },
      {
        q: "A bag has 4 red and 6 green balls. Two are taken without replacement. P(both red)?",
        options: [
          "4/25",
          "2/5",
          "2/15",
          "1/5"
        ],
        answer: 2,
        why: "4/10 × 3/9 = 12/90 = 2/15."
      }
    ],
    written: {
      prompt: "On any school day, the probability that Mila's bus is late is 0.2 and the probability that it rains is 0.4. The two events are independent. (a) Draw a tree diagram. (b) Find P(late and rain). (c) Find P(neither late nor rain). (d) Find P(at least one of late or rain). (e) Over 50 school days, on how many days would you expect the bus to be late and it to rain?",
      outline: "(a) First branches late 0.2 / not late 0.8; second branches rain 0.4 / no rain 0.6 on each. (b) 0.2 × 0.4 = 0.08. (c) 0.8 × 0.6 = 0.48. (d) 1 − 0.48 = 0.52. (e) 0.08 × 50 = 4 days. Multiplying along branches, complement used correctly."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "revision-g9-maths",
    grade: 9,
    title: "End of lower secondary revision",
    summary: "A guided review of the key number, algebra, geometry and statistics skills from Grades 7 to 9, with exam technique.",
    sections: [
      {
        title: "Number and algebra",
        body: "**Percentages:** increase Rs 800 by 15%: 800 × 1.15 = **Rs 920**. Decrease by 15%: 800 × 0.85 = **Rs 680**.\n\n**Index laws:** aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1.\n- (3x²y)(4xy³) = **12x³y⁴**\n\n**Linear equations:** 3(x − 2) = 2x + 5 → 3x − 6 = 2x + 5 → **x = 11**.\n\n**Simultaneous equations:** 2x + y = 9 and x − y = 3. Add: 3x = 12, **x = 4**, **y = 1**.\n\n**Quadratics:** x² − 7x + 10 = 0 → (x − 2)(x − 5) = 0 → **x = 2 or 5**.\n\n**Changing the subject:** v = u + at → t = (v − u)/a.\n\n**Proportion:** direct y = kx; inverse y = k/x. Find k first from a known pair."
      },
      {
        title: "Geometry, statistics and probability",
        body: "**Geometry:**\n- Angles in a triangle 180°; polygon interior sum (n − 2) × 180°.\n- **Pythagoras:** a² + b² = c². Legs 9 and 12 → c = √(81 + 144) = √225 = **15**.\n- **Trigonometry:** SOH CAH TOA.\n- **Similar shapes:** scale factor k for lengths, k² for areas.\n- **Circles:** C = 2πr, A = πr²; angle in a semicircle 90°; tangent ⊥ radius; cyclic quadrilateral opposite angles add to 180°.\n\n**Statistics:** mean, median, mode, range; grouped mean uses midpoints.\n\n**Sets:** n(A ∪ B) = n(A) + n(B) − n(A ∩ B).\n\n**Probability:** multiply along tree branches; P(not A) = 1 − P(A).\n\n*Example:* a bag has 5 blue and 3 white beads. Two are taken without replacement. P(both blue) = 5/8 × 4/7 = 20/56 = **5/14**."
      },
      {
        title: "Exam technique",
        body: "1. **Read the whole question.** Underline key words and units.\n2. **Show your working.** Method marks are given even if the final answer is wrong.\n3. **Check the marks.** A 1-mark question needs a short answer; a 4-mark one needs several steps.\n4. **Estimate first.** 4.9 × 19.8 ≈ 5 × 20 = 100, so 970 is wrong.\n5. **Rounding:** give answers to 3 significant figures (or as asked), and do not round in the middle of a calculation.\n6. **Units:** cm, cm², m³, Rs, minutes.\n7. **Check answers:** substitute solutions back into equations; check probabilities are between 0 and 1.\n8. **Geometry reasons:** write the property, for example ‘angles on a straight line add to 180°’.\n\n**Revision plan:** make a list of topics, mark each green (confident), amber (unsure) or red (weak). Spend most time on red and amber, practise past-style questions, and review mistakes with a parent."
      }
    ],
    facts: [
      {
        name: "Percentage change",
        note: "Multiply by 1 + r/100 to increase, 1 − r/100 to decrease."
      },
      {
        name: "Index laws",
        note: "aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1."
      },
      {
        name: "Pythagoras' theorem",
        note: "a² + b² = c², c the hypotenuse."
      },
      {
        name: "SOH CAH TOA",
        note: "sin = O/H, cos = A/H, tan = O/A."
      },
      {
        name: "Tree diagrams",
        note: "Multiply along branches, add between paths."
      }
    ],
    quiz: [
      {
        q: "Solve 3(x − 2) = 2x + 5.",
        options: [
          "x = 11",
          "x = −1",
          "x = 3",
          "x = 7"
        ],
        answer: 0,
        why: "3x − 6 = 2x + 5, so x = 11."
      },
      {
        q: "Simplify (3x²y)(4xy³).",
        options: [
          "7x³y⁴",
          "12x²y³",
          "12x³y⁴",
          "12x³y³"
        ],
        answer: 2,
        why: "3 × 4 = 12; x² × x = x³; y × y³ = y⁴."
      },
      {
        q: "Increase Rs 800 by 15%.",
        options: [
          "Rs 815",
          "Rs 680",
          "Rs 1 200",
          "Rs 920"
        ],
        answer: 3,
        why: "800 × 1.15 = 920."
      },
      {
        q: "A right-angled triangle has shorter sides 9 cm and 12 cm. Hypotenuse?",
        options: [
          "21 cm",
          "15 cm",
          "13 cm",
          "108 cm"
        ],
        answer: 1,
        why: "81 + 144 = 225, √225 = 15."
      }
    ],
    written: {
      prompt: "(a) Solve the simultaneous equations 2x + y = 9 and x − y = 3. (b) Solve x² − 7x + 10 = 0 by factorising. (c) A bag has 5 blue and 3 white beads. Two beads are taken without replacement. Find the probability that both are blue. (d) A circle has radius 5 cm. Find its area using π ≈ 3.14.",
      outline: "(a) Add: 3x = 12, x = 4; y = 9 − 8 = 1; check 4 − 1 = 3 ✓. (b) (x − 2)(x − 5) = 0, x = 2 or x = 5. (c) 5/8 × 4/7 = 20/56 = 5/14. (d) 3.14 × 25 = 78.5 cm². Working shown for each part, units given."
    },
    cards: [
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
      ]
    ]
  }
];
