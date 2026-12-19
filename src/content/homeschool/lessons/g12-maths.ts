import type { HsLesson } from "../types";

// Grade 12 maths: the full year, one lesson per unit of the year plan, in order.

export const g12Maths: HsLesson[] = [
  {
    "id": "quadratics-as",
    "grade": 12,
    "title": "Quadratics: completing the square and the discriminant",
    "summary": "Writing quadratics in completed-square form, using the discriminant to count roots, and solving quadratic inequalities and line–curve problems.",
    "sections": [
      {
        "title": "Completing the square",
        "body": "Any quadratic can be written as **a(x + p)² + q**. This form shows the **vertex** (turning point) at **(−p, q)** straight away.\n\n**Method when a = 1:** halve the coefficient of x, square the bracket, then subtract the extra.\n\n- x² − 6x + 11 = (x − 3)² − 9 + 11 = **(x − 3)² + 2**. Minimum point **(3, 2)**; the least value of the expression is 2.\n\n**Method when a ≠ 1:** take a out of the x terms first.\n\n- 2x² + 8x + 3 = 2(x² + 4x) + 3 = 2[(x + 2)² − 4] + 3 = **2(x + 2)² − 5**. Minimum point (−2, −5).\n\nIf a < 0 the curve is ∩-shaped and the vertex is a **maximum**.\n\n**Solving with it:** (x − 3)² + 2 = 6 gives (x − 3)² = 4, so x − 3 = ±2 and **x = 1 or x = 5**.\n\n**Disguised quadratics:** x⁴ − 5x² + 4 = 0. Let u = x²: u² − 5u + 4 = 0, so u = 1 or 4, giving **x = ±1 or ±2**."
      },
      {
        "title": "The discriminant and inequalities",
        "body": "For ax² + bx + c = 0 the **discriminant** is **b² − 4ac**.\n\n| b² − 4ac | Roots | Graph |\n|---|---|---|\n| > 0 | two distinct real roots | crosses the x-axis twice |\n| = 0 | one repeated root | touches the x-axis |\n| < 0 | no real roots | misses the x-axis |\n\n**Example:** for what k does x² + kx + 9 = 0 have equal roots? k² − 36 = 0, so **k = ±6**.\n\n**Quadratic inequalities:** find the critical values, sketch, then read off.\n\nx² − x − 12 < 0 → (x − 4)(x + 3) < 0. The ∪-shaped curve is below the axis **between** the roots: **−3 < x < 4**.\n\nFor > 0 the answer is the two **outside** regions: x < −3 or x > 4.\n\n**Line and curve:** substitute the line into the curve to get one quadratic. The discriminant then tells you if the line **cuts** (> 0), is a **tangent** (= 0) or **misses** (< 0).\n\nExample: y = mx + 1 and y = x² + 2x + 5 give x² + (2 − m)x + 4 = 0. Tangent when (2 − m)² = 16, so **m = 6 or m = −2**."
      },
      {
        "title": "Sketching, substitution and simultaneous equations",
        "body": "**Sketching a quadratic** y = ax² + bx + c: show three things.\n- the **shape**: ∪ if a > 0, ∩ if a < 0\n- the **y-intercept** (0, c)\n- the **roots** (from factorising or the formula) and the **vertex** (from the completed square)\n\nIf b² − 4ac < 0 there are no roots: the whole curve is above the axis (a > 0) or below it (a < 0). Such a quadratic is **always positive** (or always negative), which is what \"show that x² − 4x + 7 > 0 for all x\" questions test: (x − 2)² + 3 ≥ 3 > 0.\n\n**The quadratic formula** works every time: x = [−b ± √(b² − 4ac)] / 2a. Use it when the quadratic will not factorise, and leave surds in exact answers.\n\n**More substitutions:**\n- x − 5√x + 6 = 0: let u = √x, so u² − 5u + 6 = 0, u = 2 or 3, and **x = 4 or 9**.\n- 2^(2x) − 6 × 2^x + 8 = 0: let u = 2^x, so u² − 6u + 8 = 0, u = 2 or 4, and x = 1 or 2.\nAlways go back to x, and reject impossible values (√x and 2^x cannot be negative).\n\n**One linear and one quadratic equation:** make one letter the subject of the **linear** equation and substitute.\nx + y = 5 and x² + y² = 13: y = 5 − x, so x² + (5 − x)² = 13, giving 2x² − 10x + 12 = 0, x² − 5x + 6 = 0, x = 2 or 3.\nThe solutions come **in pairs**: **(2, 3) and (3, 2)**. Geometrically, these are the two points where the line cuts the circle."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: range from the completed square.** f(x) = 3x² − 12x + 5.\n- Take out 3: 3(x² − 4x) + 5.\n- Complete the square inside: 3[(x − 2)² − 4] + 5.\n- Expand the bracket: 3(x − 2)² − 12 + 5 = **3(x − 2)² − 7**.\n- Minimum point **(2, −7)**, so the range of f(x) for x ∈ ℝ is **f(x) ≥ −7**.\n\n**Example 2: \"show that\" with the discriminant.** Show that kx² + (k + 3)x + 1 = 0 has real roots for every value of k ≠ 0.\n- b² − 4ac = (k + 3)² − 4k = k² + 6k + 9 − 4k = k² + 2k + 9.\n- Complete the square: (k + 1)² + 8.\n- A square is never negative, so this is at least 8 > 0. The discriminant is always positive, so there are always two distinct real roots. ✓\n\n**Example 3: a tangent line.** Find c so that y = 2x + c is a tangent to y = x² − 4x + 10, and find the point of contact.\n- Equate: x² − 4x + 10 = 2x + c, so x² − 6x + (10 − c) = 0.\n- Tangent: b² − 4ac = 0, so 36 − 4(10 − c) = 0, giving 4c = 4 and **c = 1**.\n- Then x² − 6x + 9 = 0, so (x − 3)² = 0, x = 3 and y = 2(3) + 1 = 7. Point of contact **(3, 7)**.\n\n**Example 4: an inequality with a ≠ 1.** Solve 2x² + 5x − 3 ≥ 0.\n- Factorise: (2x − 1)(x + 3) ≥ 0. Critical values x = ½ and x = −3.\n- The ∪-shaped curve is on or above the axis **outside** the roots.\n- Answer: **x ≤ −3 or x ≥ ½** (the \"or equal to\" is kept because of ≥)."
      },
      {
        "title": "Common mistakes",
        "body": "- **Forgetting to multiply back** when a ≠ 1: 2[(x + 2)² − 4] + 3 is 2(x + 2)² − 8 + 3, not 2(x + 2)² − 4 + 3.\n- **Sign of the vertex:** (x + 5)² − 18 has its vertex at (−5, −18), not (5, −18).\n- **Dividing an inequality by an unknown** or by x: you may lose solutions or flip signs wrongly. Collect everything on one side and factorise instead.\n- **Writing \"−3 > x > 4\"** for the outside regions. This is impossible; write \"x < −3 or x > 4\".\n- **Using > 0 when the question says \"meets\"**: a line that meets a curve may touch it, so use **b² − 4ac ≥ 0**. \"Two distinct points\" needs > 0.\n- **Not returning to x** after a substitution such as u = √x, or keeping negative values of √x."
      },
      {
        "title": "Exam tips",
        "body": "- A quick sketch of the parabola is the safest way to choose \"between\" or \"outside\" for an inequality.\n- In \"find the set of values of k\" questions, the final step is itself a quadratic inequality in k: solve it the same way.\n- When a question says **\"hence\"** after a completed square, use the vertex or the least value you have just found.\n- Check roots by substituting them back: it takes seconds and catches sign slips."
      }
    ],
    "facts": [
      {
        "name": "Completed square",
        "note": "ax² + bx + c = a(x + p)² + q; the vertex is at (−p, q)."
      },
      {
        "name": "Discriminant",
        "note": "b² − 4ac: > 0 two distinct real roots; = 0 one repeated root; < 0 no real roots."
      },
      {
        "name": "Quadratic inequality",
        "note": "For a positive x² term: < 0 means between the roots; > 0 means outside the roots."
      },
      {
        "name": "Line meets curve",
        "note": "Substitute to get one quadratic; discriminant > 0 cuts twice, = 0 tangent, < 0 no meeting."
      },
      {
        "name": "Quadratic formula",
        "note": "x = [−b ± √(b² − 4ac)] / 2a."
      },
      {
        "name": "Line and curve simultaneous",
        "note": "Make one letter the subject of the linear equation and substitute into the quadratic; solutions come in pairs (x, y)."
      }
    ],
    "quiz": [
      {
        "q": "Write x² + 10x + 7 in completed-square form.",
        "options": [
          "(x + 5)² + 7",
          "(x + 10)² − 93",
          "(x + 5)² − 18",
          "(x − 5)² − 18"
        ],
        "answer": 2,
        "why": "(x + 5)² = x² + 10x + 25, so subtract 25 and add 7: (x + 5)² − 18."
      },
      {
        "q": "How many real roots does 2x² − 3x + 5 = 0 have?",
        "options": [
          "Two",
          "None",
          "One",
          "Three"
        ],
        "answer": 1,
        "why": "b² − 4ac = 9 − 40 = −31, which is negative, so there are no real roots."
      },
      {
        "q": "Solve x² − 2x − 15 > 0.",
        "options": [
          "−3 < x < 5",
          "x < −5 or x > 3",
          "−5 < x < 3",
          "x < −3 or x > 5"
        ],
        "answer": 3,
        "why": "(x − 5)(x + 3) > 0; the curve is above the axis outside the roots −3 and 5."
      },
      {
        "q": "For which k does x² + kx + 9 = 0 have equal roots?",
        "options": [
          "k = ±6",
          "k = 6 only",
          "k = ±3",
          "k = 36"
        ],
        "answer": 0,
        "why": "Equal roots need k² − 4(1)(9) = 0, so k² = 36 and k = ±6."
      },
      {
        "q": "What is the minimum value of x² − 6x + 14?",
        "options": [
          "5",
          "14",
          "−5",
          "3"
        ],
        "answer": 0,
        "why": "x² − 6x + 14 = (x − 3)² + 5, so the least value is 5, when x = 3."
      },
      {
        "q": "The curve y = −2(x − 1)² + 8 has a turning point that is a…",
        "options": [
          "minimum at (1, 8)",
          "maximum at (1, 8)",
          "maximum at (−1, 8)",
          "minimum at (−1, −8)"
        ],
        "answer": 1,
        "why": "a = −2 < 0 gives a ∩ shape, and the vertex of a(x − 1)² + 8 is (1, 8)."
      },
      {
        "q": "Solve 2x² + 5x − 3 ≥ 0.",
        "options": [
          "−3 ≤ x ≤ ½",
          "x ≤ −½ or x ≥ 3",
          "x ≤ −3 or x ≥ ½",
          "−½ ≤ x ≤ 3"
        ],
        "answer": 2,
        "why": "(2x − 1)(x + 3) ≥ 0 and the ∪-shaped curve is on or above the axis outside the roots −3 and ½."
      },
      {
        "q": "The line y = 2x + c is a tangent to y = x² − 4x + 10. Find c.",
        "options": [
          "10",
          "−1",
          "6",
          "1"
        ],
        "answer": 3,
        "why": "x² − 6x + 10 − c = 0 has b² − 4ac = 36 − 4(10 − c) = 0, so c = 1."
      },
      {
        "q": "Solve x − 5√x + 6 = 0.",
        "options": [
          "x = 4 or x = 9",
          "x = 2 or x = 3",
          "x = −2 or x = −3",
          "x = 16 or x = 81"
        ],
        "answer": 0,
        "why": "With u = √x, u² − 5u + 6 = 0 gives u = 2 or 3, so x = 4 or 9."
      },
      {
        "q": "For which values of k does x² + 4x + k = 0 have no real roots?",
        "options": [
          "k < 4",
          "k > 4",
          "k > 16",
          "k ≥ 4"
        ],
        "answer": 1,
        "why": "No real roots needs 16 − 4k < 0, so k > 4."
      }
    ],
    "written": {
      "prompt": "(a) Express x² − 8x + 21 in the form (x − a)² + b and state the coordinates of the minimum point of y = x² − 8x + 21. (b) Find the set of values of k for which the line y = kx − 1 meets the curve y = x² + 3 at two distinct points.",
      "outline": "(a) (x − 4)² − 16 + 21 = (x − 4)² + 5; minimum point (4, 5). (b) x² + 3 = kx − 1 → x² − kx + 4 = 0. Two distinct points: k² − 16 > 0 → (k − 4)(k + 4) > 0 → k < −4 or k > 4. Marks for forming the quadratic, using the discriminant > 0, and the correct outside regions."
    },
    "cards": [
      [
        "Vertex of y = a(x + p)² + q",
        "(−p, q)"
      ],
      [
        "Discriminant formula",
        "b² − 4ac"
      ],
      [
        "Line is a tangent to the curve when…",
        "the discriminant of the combined quadratic is 0."
      ],
      [
        "(x − 2)(x − 7) < 0 gives…",
        "2 < x < 7 (between the roots)."
      ],
      [
        "Least value of a(x + p)² + q when a > 0",
        "q, when x = −p."
      ],
      [
        "Line 'meets' the curve: which discriminant condition?",
        "b² − 4ac ≥ 0 (two distinct points needs > 0)."
      ],
      [
        "Substitution for x − 5√x + 6 = 0",
        "u = √x, giving u² − 5u + 6 = 0."
      ],
      [
        "Solve a line and a curve together",
        "Substitute the linear equation into the quadratic; give answers as (x, y) pairs."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Express 2x² − 12x + 23 in the form a(x + b)² + c. (b) State the minimum value of 2x² − 12x + 23 and the value of x where it occurs. (c) Solve the inequality 2x² − 12x + 23 < 15, giving exact answers.",
        "outline": "(a) 2(x² − 6x) + 23 = 2[(x − 3)² − 9] + 23 = 2(x − 3)² + 5 (a = 2, b = −3, c = 5). (b) Minimum value 5 when x = 3. (c) 2x² − 12x + 8 < 0 → x² − 6x + 4 < 0; roots x = 3 ± √5 (formula or completed square: (x − 3)² = 5). Between the roots: 3 − √5 < x < 3 + √5. Marks: correct a, b, c; minimum and x; critical values; 'between' region."
      },
      {
        "prompt": "The line y = mx + 2 and the curve y = x² − 2x + 6 are drawn on the same axes. (a) Show that the x-coordinates of any meeting points satisfy x² − (m + 2)x + 4 = 0. (b) Find the two values of m for which the line is a tangent to the curve, and the point of contact in each case. (c) Find the set of values of m for which the line does not meet the curve.",
        "outline": "(a) x² − 2x + 6 = mx + 2 → x² − 2x − mx + 4 = 0 → x² − (m + 2)x + 4 = 0 ✓. (b) Tangent: (m + 2)² − 16 = 0 → m + 2 = ±4 → m = 2 or m = −6. m = 2: x² − 4x + 4 = 0 → x = 2, y = 6, point (2, 6). m = −6: x² + 4x + 4 = 0 → x = −2, y = 14, point (−2, 14). (c) No meeting: (m + 2)² < 16 → −4 < m + 2 < 4 → −6 < m < 2. Marks: equating, discriminant condition, both m values, both points, final inequality."
      }
    ]
  },
  {
    "id": "functions-as",
    "grade": 12,
    "title": "Functions: domain, range, inverse and composite",
    "summary": "Describing functions by their domain and range, combining them into composite functions, finding inverses, and transforming graphs.",
    "sections": [
      {
        "title": "Domain, range and composite functions",
        "body": "A **function** maps each input in its **domain** to exactly one output. The set of outputs is the **range**.\n\n- f(x) = x² + 5, x ∈ ℝ has range **f(x) ≥ 5**.\n- g(x) = 2x + 3, x ≥ 0 has range **g(x) ≥ 3**.\n\nA function is **one-one** if no two inputs give the same output. x² for all real x is **many-one** (f(2) = f(−2)), but x² for x ≥ 0 is one-one.\n\n**Composite functions:** fg(x) means **do g first, then f**: fg(x) = f(g(x)).\n\nWith f(x) = 2x + 3 and g(x) = x²:\n- fg(x) = 2x² + 3, so fg(2) = **11**\n- gf(x) = (2x + 3)², so gf(2) = **49**\n\nUsually fg ≠ gf. For fg to exist, the **range of g must lie inside the domain of f**."
      },
      {
        "title": "Inverse functions",
        "body": "Only a **one-one** function has an inverse f⁻¹, which undoes f. The domain of f⁻¹ is the range of f, and the range of f⁻¹ is the domain of f.\n\n**Method:** write y = f(x), make x the subject, then swap x and y.\n\n**Example 1:** f(x) = 2x + 3. y = 2x + 3 → x = (y − 3)/2, so **f⁻¹(x) = (x − 3)/2**.\n\n**Example 2:** f(x) = (x − 1)² + 2 for x ≥ 1. The range is f(x) ≥ 2.\n\ny − 2 = (x − 1)² → x = 1 + √(y − 2) (positive root because x ≥ 1).\n\nSo **f⁻¹(x) = 1 + √(x − 2), for x ≥ 2**.\n\n**Graphs:** y = f⁻¹(x) is the **reflection of y = f(x) in the line y = x**. Also ff⁻¹(x) = x.\n\n**Tip:** a completed-square form tells you where to restrict the domain to make a quadratic one-one: either side of the vertex."
      },
      {
        "title": "Transformations of graphs",
        "body": "Starting from y = f(x):\n\n| New graph | Transformation |\n|---|---|\n| y = f(x) + a | translation **a up** |\n| y = f(x + a) | translation **a to the left** |\n| y = af(x) | stretch **parallel to the y-axis**, factor a |\n| y = f(ax) | stretch **parallel to the x-axis**, factor 1/a |\n| y = −f(x) | reflection in the **x-axis** |\n| y = f(−x) | reflection in the **y-axis** |\n\nChanges **inside** the bracket act on x and work 'backwards': f(x − 2) moves the graph 2 units to the **right**.\n\n**Example:** y = x² becomes y = 3(x − 1)² + 4 by: translation 1 right, stretch factor 3 parallel to the y-axis, then translation 4 up. The vertex moves from (0, 0) to **(1, 4)**.\n\nWhen describing a transformation in an exam, name it fully: 'translation by the vector (2, 0)', 'stretch, factor 3, parallel to the y-axis'."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: restricting a domain and finding an inverse.** f(x) = x² − 4x + 1 for x ≥ k.\n- Complete the square: f(x) = (x − 2)² − 3. The vertex is at x = 2.\n- f is one-one only on one side of the vertex, so the **least value of k is 2**.\n- With x ≥ 2 the range is **f(x) ≥ −3**.\n- Inverse: y = (x − 2)² − 3 → (x − 2)² = y + 3 → x = 2 + √(y + 3) (positive root because x ≥ 2).\n- So **f⁻¹(x) = 2 + √(x + 3)**, with domain **x ≥ −3**.\n\n**Example 2: a reciprocal function.** f(x) = 3/(x − 1) for x > 1.\n- Range: for x > 1, x − 1 > 0, so **f(x) > 0**.\n- y = 3/(x − 1) → x − 1 = 3/y → x = 1 + 3/y.\n- **f⁻¹(x) = 1 + 3/x, for x > 0.**\n- Check: f⁻¹(f(4)) = f⁻¹(1) = 1 + 3 = 4 ✓.\n\n**Example 3: composite equations.** f(x) = 2x − 1. Solve ff(x) = 9.\n- ff(x) = f(2x − 1) = 2(2x − 1) − 1 = 4x − 3.\n- 4x − 3 = 9, so **x = 3**. Check: f(3) = 5, f(5) = 9 ✓.\n\n**Example 4: combining transformations.** Describe how y = x² maps onto y = 2(x − 3)² + 1.\n- Translation by the vector (3, 0): y = (x − 3)².\n- Stretch parallel to the y-axis, factor 2: y = 2(x − 3)².\n- Translation by the vector (0, 1): y = 2(x − 3)² + 1.\n- The vertex moves from (0, 0) to **(3, 1)**.\n\n**Order matters** when a stretch and a translation act in the same direction: y = 2f(x) + 1 is \"stretch, then up 1\", but y = 2[f(x) + 1] is \"up 1, then stretch\", which moves the graph up 2 in total. A point (a, b) on y = f(x) maps to (a, 2b + 1) on y = 2f(x) + 1."
      },
      {
        "title": "Common mistakes",
        "body": "- **Doing fg in the wrong order.** fg(x) means g first. Read it from the right.\n- **Writing f⁻¹(x) as 1/f(x).** The inverse undoes f; the reciprocal is something different.\n- **Forgetting the domain of the inverse.** It is the range of f, and examiners usually give a mark for stating it.\n- **Taking ± in an inverse.** When the domain is restricted, choose the sign that matches it: x ≥ 2 needs +√, x ≤ 2 needs −√.\n- **Moving f(x + 3) to the right.** Inside the bracket works backwards: f(x + 3) moves 3 to the **left**.\n- **Describing a transformation loosely** (\"it moves up\"). Name the type, the direction and the size: \"translation by the vector (0, 4)\", \"stretch, factor ½, parallel to the x-axis\"."
      },
      {
        "title": "Exam tips",
        "body": "- Sketching f and f⁻¹ on the same axes? Draw the line y = x first; the two graphs are mirror images in it and meet, if at all, **on** that line. So f(x) = f⁻¹(x) can often be solved as f(x) = x.\n- For \"state the range\", think about the graph: find the vertex or the end value, then decide whether it is included (≥) or not (>).\n- If a question says \"explain why f has no inverse\", say that f is **not one-one** and give two inputs with the same output, e.g. f(0) = f(4).\n- Always check a found inverse with one number: f⁻¹(f(a)) should give a back."
      }
    ],
    "facts": [
      {
        "name": "Composite function",
        "note": "fg(x) = f(g(x)): apply g first, then f. Needs the range of g inside the domain of f."
      },
      {
        "name": "Inverse function",
        "note": "Exists only for a one-one function; domain of f⁻¹ = range of f. Graph is the reflection of y = f(x) in y = x."
      },
      {
        "name": "Finding an inverse",
        "note": "Write y = f(x), make x the subject, then swap x and y."
      },
      {
        "name": "Transformations",
        "note": "f(x) + a up a; f(x + a) left a; af(x) stretch y-direction factor a; f(ax) stretch x-direction factor 1/a; −f(x) reflect in x-axis; f(−x) reflect in y-axis."
      },
      {
        "name": "One-one function",
        "note": "Each output comes from exactly one input; only one-one functions have inverses. Restrict a quadratic to one side of its vertex."
      },
      {
        "name": "f and f⁻¹ meet on y = x",
        "note": "Where the graphs of f and f⁻¹ cross, they lie on the line y = x, so f(x) = f⁻¹(x) can be solved as f(x) = x."
      }
    ],
    "quiz": [
      {
        "q": "f(x) = 3x − 4. Find f⁻¹(x).",
        "options": [
          "3x + 4",
          "(x − 4)/3",
          "1/(3x − 4)",
          "(x + 4)/3"
        ],
        "answer": 3,
        "why": "y = 3x − 4 → x = (y + 4)/3, so f⁻¹(x) = (x + 4)/3."
      },
      {
        "q": "f(x) = x + 1 and g(x) = 2x². Find gf(1).",
        "options": [
          "8",
          "3",
          "5",
          "4"
        ],
        "answer": 0,
        "why": "f(1) = 2 first, then g(2) = 2 × 4 = 8."
      },
      {
        "q": "What is the range of f(x) = x² + 5, x ∈ ℝ?",
        "options": [
          "f(x) > 0",
          "f(x) ≥ 5",
          "f(x) ≤ 5",
          "All real numbers"
        ],
        "answer": 1,
        "why": "x² ≥ 0, so x² + 5 ≥ 5."
      },
      {
        "q": "The graph of y = f(x − 2) is the graph of y = f(x)…",
        "options": [
          "translated 2 units down",
          "translated 2 units left",
          "translated 2 units right",
          "stretched by factor 2"
        ],
        "answer": 2,
        "why": "Replacing x by x − 2 moves the graph 2 units in the positive x-direction."
      },
      {
        "q": "f(x) = x² − 4x + 1 for x ≥ k. What is the least value of k for which f has an inverse?",
        "options": [
          "−3",
          "0",
          "2",
          "4"
        ],
        "answer": 2,
        "why": "f(x) = (x − 2)² − 3 has its vertex at x = 2, so f is one-one for x ≥ 2."
      },
      {
        "q": "f(x) = 2x − 1. Find ff(x).",
        "options": [
          "4x − 1",
          "4x² − 1",
          "2x − 2",
          "4x − 3"
        ],
        "answer": 3,
        "why": "ff(x) = 2(2x − 1) − 1 = 4x − 3."
      },
      {
        "q": "The point (2, 5) lies on y = f(x). Which point lies on y = 3f(x)?",
        "options": [
          "(2, 15)",
          "(6, 5)",
          "(2, 8)",
          "(⅔, 5)"
        ],
        "answer": 0,
        "why": "y = 3f(x) is a stretch parallel to the y-axis, factor 3, so y-coordinates are multiplied by 3."
      },
      {
        "q": "f(x) = √(x − 2) + 1 for x ≥ 2. What is the domain of f⁻¹?",
        "options": [
          "x ≥ 2",
          "x ≥ 1",
          "x ≥ 0",
          "All real x"
        ],
        "answer": 1,
        "why": "The domain of f⁻¹ is the range of f, and √(x − 2) ≥ 0 gives f(x) ≥ 1."
      },
      {
        "q": "Which of these functions is one-one?",
        "options": [
          "f(x) = (x − 1)², x ∈ ℝ",
          "f(x) = x² + 3, x ∈ ℝ",
          "f(x) = x³, x ∈ ℝ",
          "f(x) = cos x, 0 ≤ x ≤ 2π"
        ],
        "answer": 2,
        "why": "x³ always increases, so no two inputs share an output; the others repeat outputs."
      },
      {
        "q": "Which single transformation maps y = x² onto y = (x + 3)² − 5?",
        "options": [
          "Translation by the vector (3, −5)",
          "Translation by the vector (−3, 5)",
          "Translation by the vector (3, 5)",
          "Translation by the vector (−3, −5)"
        ],
        "answer": 3,
        "why": "x + 3 moves the graph 3 to the left and − 5 moves it 5 down."
      }
    ],
    "written": {
      "prompt": "f(x) = 2x + 1 for x ∈ ℝ and g(x) = x² − 3 for x ≥ 0. (a) Find fg(x) and gf(2). (b) Find f⁻¹(x), and find g⁻¹(x) stating its domain. (c) Solve fg(x) = 13.",
      "outline": "(a) fg(x) = 2(x² − 3) + 1 = 2x² − 5; f(2) = 5, g(5) = 22. (b) f⁻¹(x) = (x − 1)/2; g⁻¹(x) = √(x + 3), domain x ≥ −3 (the range of g). (c) 2x² − 5 = 13 → x² = 9 → x = 3 (x = −3 rejected because the domain of g is x ≥ 0)."
    },
    "cards": [
      [
        "fg(x): which function first?",
        "g first, then f."
      ],
      [
        "Domain of f⁻¹",
        "The range of f."
      ],
      [
        "Graph of the inverse",
        "Reflection of y = f(x) in the line y = x."
      ],
      [
        "y = f(2x) compared with y = f(x)",
        "Stretch parallel to the x-axis, factor ½."
      ],
      [
        "Condition for fg to exist",
        "The range of g must lie within the domain of f."
      ],
      [
        "ff⁻¹(x) = ",
        "x"
      ],
      [
        "y = f(x) + a compared with y = f(x + a)",
        "f(x) + a: up a. f(x + a): left a."
      ],
      [
        "How to make a quadratic one-one",
        "Restrict its domain to one side of the vertex."
      ]
    ],
    "practice": [
      {
        "prompt": "f(x) = 4x − 5 for x ∈ ℝ and g(x) = 6/(x + 2) for x ≥ 0. (a) Find fg(1). (b) Find f⁻¹(x). (c) Solve f(x) = f⁻¹(x).",
        "outline": "(a) g(1) = 6/3 = 2; f(2) = 8 − 5 = 3. (b) y = 4x − 5 → x = (y + 5)/4, so f⁻¹(x) = (x + 5)/4. (c) 4x − 5 = (x + 5)/4 → 16x − 20 = x + 5 → 15x = 25 → x = 5/3 (also found from 4x − 5 = x). Marks: g first then f; inverse method; forming and solving the equation."
      },
      {
        "prompt": "f(x) = 2x² − 8x + 5 for x ≥ 3. (a) Express f(x) in the form a(x + b)² + c. (b) Find the range of f. (c) Find an expression for f⁻¹(x) and state its domain. (d) Explain why the function with the same rule but domain x ≥ 1 has no inverse. (e) Describe a sequence of transformations that maps y = x² onto y = 2x² − 8x + 5.",
        "outline": "(a) 2(x² − 4x) + 5 = 2[(x − 2)² − 4] + 5 = 2(x − 2)² − 3. (b) For x ≥ 3, the least value is f(3) = 2(1) − 3 = −1, so f(x) ≥ −1. (c) y = 2(x − 2)² − 3 → (x − 2)² = (y + 3)/2 → x = 2 + √((y + 3)/2) (positive root as x ≥ 3); f⁻¹(x) = 2 + √((x + 3)/2), domain x ≥ −1. (d) The vertex is at x = 2, inside x ≥ 1, so f is not one-one there, e.g. f(1) = f(3) = −1. (e) Translation by (2, 0); stretch parallel to the y-axis, factor 2; translation by (0, −3) (the stretch must come before the downward translation)."
      }
    ]
  },
  {
    "id": "coordinate-geometry-as",
    "grade": 12,
    "title": "Coordinate geometry of lines and circles",
    "summary": "Gradients, midpoints, distances and equations of straight lines, and the equation of a circle with its tangents.",
    "sections": [
      {
        "title": "Straight lines",
        "body": "For points A(x₁, y₁) and B(x₂, y₂):\n\n- **gradient** m = (y₂ − y₁)/(x₂ − x₁)\n- **midpoint** = ((x₁ + x₂)/2, (y₁ + y₂)/2)\n- **length** AB = √[(x₂ − x₁)² + (y₂ − y₁)²]\n\nEquation of a line through (x₁, y₁) with gradient m: **y − y₁ = m(x − x₁)**.\n\n**Parallel** lines have equal gradients. **Perpendicular** lines have gradients that multiply to −1: m₁m₂ = −1.\n\n**Example:** A(1, 2) and B(7, 10).\n- gradient = 8/6 = **4/3**\n- midpoint = **(4, 6)**\n- length = √(36 + 64) = **10**\n\n**Perpendicular bisector** of AB: gradient −3/4 through (4, 6).\n\ny − 6 = −¾(x − 4) → 4y − 24 = −3x + 12 → **3x + 4y = 36**.\n\nTo find where two lines meet, solve their equations **simultaneously**."
      },
      {
        "title": "Circles and tangents",
        "body": "A circle with centre (a, b) and radius r: **(x − a)² + (y − b)² = r²**.\n\nIf the equation is expanded, **complete the square** in x and in y:\n\nx² + y² − 6x + 4y − 12 = 0\n→ (x − 3)² − 9 + (y + 2)² − 4 − 12 = 0\n→ (x − 3)² + (y + 2)² = **25**: centre **(3, −2)**, radius **5**.\n\n**Useful circle facts:**\n- a **tangent** is perpendicular to the radius at the point of contact\n- the perpendicular bisector of a chord passes through the centre\n- the angle in a semicircle is 90°\n\n**Tangent example:** P(6, 2) lies on the circle above since 3² + 4² = 25. Radius gradient from (3, −2) to (6, 2) = 4/3, so the tangent gradient is −3/4.\n\ny − 2 = −¾(x − 6) → **3x + 4y = 26**.\n\n**Line and circle:** substitute the line into the circle; the discriminant of the resulting quadratic shows whether the line cuts, touches or misses."
      },
      {
        "title": "More circle techniques",
        "body": "**Expanded form.** Any circle can be written x² + y² + 2gx + 2fy + c = 0. Completing the square gives **centre (−g, −f)** and **radius √(g² + f² − c)**. If g² + f² − c ≤ 0 the equation is not a real circle.\n\n**Circle from a diameter.** If AB is a diameter, the centre is the **midpoint of AB** and the radius is **half of AB**.\n\n**Circle through three points.** The centre lies on the perpendicular bisector of every chord, so find the perpendicular bisectors of two chords and solve them simultaneously. If the triangle has a right angle, the hypotenuse is a diameter (angle in a semicircle), which is quicker.\n\n**Inside, on or outside?** Find the distance d from the point to the centre:\n- d < r: inside\n- d = r: on the circle\n- d > r: outside\n\n**Line and circle.** Substitute the line into the circle to get a quadratic in x:\n- two roots: the line cuts the circle at two points (a **chord**)\n- one repeated root: the line is a **tangent**\n- no real roots: the line misses the circle\n\n**Foot of a perpendicular.** The shortest distance from a point P to a line is along the perpendicular. Write the perpendicular line through P, solve it with the given line to get the foot F, then find PF."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: circle from a diameter.** A(−1, 2) and B(5, 10) are ends of a diameter.\n- Centre = midpoint = ((−1 + 5)/2, (2 + 10)/2) = **(2, 6)**.\n- AB = √(6² + 8²) = 10, so the radius is **5**.\n- Equation: **(x − 2)² + (y − 6)² = 25**.\n\n**Example 2: where a line meets that circle.** Line y = x + 3.\n- Substitute: (x − 2)² + (x + 3 − 6)² = 25 → (x − 2)² + (x − 3)² = 25.\n- Expand: x² − 4x + 4 + x² − 6x + 9 = 25 → 2x² − 10x − 12 = 0 → x² − 5x − 6 = 0.\n- (x − 6)(x + 1) = 0, so x = 6 or x = −1.\n- Points: **(6, 9) and (−1, 2)**. Check (6, 9): 4² + 3² = 25 ✓.\n\n**Example 3: circle through three points.** A(1, 1), B(7, 1), C(1, 9).\n- AB is horizontal, so its perpendicular bisector is **x = 4**.\n- AC is vertical, so its perpendicular bisector is **y = 5**.\n- Centre (4, 5); radius = distance to A = √(3² + 4²) = 5.\n- Equation: **(x − 4)² + (y − 5)² = 25**. (Angle BAC = 90°, so BC is a diameter, which agrees.)\n\n**Example 4: shortest distance from a point to a line.** P(7, 1) and the line y = 2x − 3.\n- Perpendicular gradient −½. Line through P: y − 1 = −½(x − 7), so y = −½x + 4.5.\n- Solve with y = 2x − 3: 2x − 3 = −½x + 4.5 → 2.5x = 7.5 → x = 3, y = 3. Foot **F(3, 3)**.\n- PF = √(4² + 2²) = √20 = **2√5 ≈ 4.47**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Wrong sign for the centre:** (x + 4)² + (y − 1)² = 49 has centre (−4, 1).\n- **Forgetting to square-root:** the right-hand side is r², so 49 means r = 7.\n- **Losing the constant** when completing the square: x² − 6x becomes (x − 3)² − 9, and the −9 must be moved across.\n- **Using the radius gradient for the tangent.** The tangent is perpendicular to the radius: take the negative reciprocal.\n- **Subtracting coordinates in different orders** in the gradient: keep the same point first on top and bottom.\n- **Giving only x-values** for intersection points: the question wants coordinates (x, y)."
      },
      {
        "title": "Exam tips",
        "body": "- Draw a rough sketch, even when not asked. It shows quickly whether an answer such as a centre or a tangent is sensible.\n- \"Show that P lies on the circle\" needs substitution with the arithmetic written out and a conclusion.\n- Give equations in the form the question asks, e.g. ax + by = c with integers.\n- Many questions chain: centre and radius, then a tangent, then where the tangent meets an axis. Keep earlier answers exact so later parts stay accurate."
      }
    ],
    "facts": [
      {
        "name": "Gradient, midpoint, distance",
        "note": "m = (y₂ − y₁)/(x₂ − x₁); midpoint ((x₁ + x₂)/2, (y₁ + y₂)/2); distance √[(x₂ − x₁)² + (y₂ − y₁)²]."
      },
      {
        "name": "Equation of a line",
        "note": "y − y₁ = m(x − x₁)."
      },
      {
        "name": "Perpendicular gradients",
        "note": "m₁ × m₂ = −1."
      },
      {
        "name": "Equation of a circle",
        "note": "(x − a)² + (y − b)² = r², centre (a, b), radius r."
      },
      {
        "name": "Tangent to a circle",
        "note": "Perpendicular to the radius at the point of contact."
      },
      {
        "name": "Expanded circle",
        "note": "x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius √(g² + f² − c)."
      },
      {
        "name": "Centre from chords",
        "note": "The perpendicular bisector of any chord passes through the centre; a diameter subtends 90° at the circle."
      }
    ],
    "quiz": [
      {
        "q": "What is the gradient of a line perpendicular to y = 2x − 7?",
        "options": [
          "2",
          "−2",
          "1/2",
          "−1/2"
        ],
        "answer": 3,
        "why": "m₁m₂ = −1, so the perpendicular gradient is −1/2."
      },
      {
        "q": "Find the distance between (−1, 3) and (5, 11).",
        "options": [
          "10",
          "14",
          "√50",
          "8"
        ],
        "answer": 0,
        "why": "√(6² + 8²) = √100 = 10."
      },
      {
        "q": "Centre and radius of (x + 4)² + (y − 1)² = 49?",
        "options": [
          "(4, −1), 7",
          "(−4, 1), 49",
          "(−4, 1), 7",
          "(4, 1), 7"
        ],
        "answer": 2,
        "why": "Compare with (x − a)² + (y − b)² = r²: a = −4, b = 1, r = √49 = 7."
      },
      {
        "q": "Midpoint of (2, −3) and (8, 5)?",
        "options": [
          "(3, 4)",
          "(5, 1)",
          "(6, 8)",
          "(5, −1)"
        ],
        "answer": 1,
        "why": "((2 + 8)/2, (−3 + 5)/2) = (5, 1)."
      },
      {
        "q": "Find the centre and radius of x² + y² − 6x + 10y + 9 = 0.",
        "options": [
          "(3, −5), radius 5",
          "(−3, 5), radius 5",
          "(3, −5), radius 25",
          "(6, −10), radius 3"
        ],
        "answer": 0,
        "why": "(x − 3)² + (y + 5)² = 9 + 25 − 9 = 25, so the centre is (3, −5) and the radius is 5."
      },
      {
        "q": "The line through (2, 3) with gradient −2 is:",
        "options": [
          "y = −2x − 1",
          "y = −2x + 7",
          "y = 2x − 1",
          "y = −2x + 3"
        ],
        "answer": 1,
        "why": "y − 3 = −2(x − 2) gives y = −2x + 7."
      },
      {
        "q": "A(−1, 2) and B(5, 10) are the ends of a diameter. The circle's equation is:",
        "options": [
          "(x − 2)² + (y − 6)² = 100",
          "(x + 2)² + (y + 6)² = 25",
          "(x − 2)² + (y − 6)² = 25",
          "(x − 3)² + (y − 4)² = 25"
        ],
        "answer": 2,
        "why": "Centre is the midpoint (2, 6); AB = 10, so the radius is 5 and r² = 25."
      },
      {
        "q": "The lines 2x + 3y = 6 and 3x − 2y = 1 are:",
        "options": [
          "parallel",
          "the same line",
          "neither parallel nor perpendicular",
          "perpendicular"
        ],
        "answer": 3,
        "why": "Their gradients are −⅔ and 3/2, which multiply to −1."
      },
      {
        "q": "Where is the point (4, 5) relative to the circle (x − 1)² + (y − 1)² = 16?",
        "options": [
          "Outside the circle",
          "Inside the circle",
          "On the circle",
          "At the centre"
        ],
        "answer": 0,
        "why": "Its distance from (1, 1) is √(9 + 16) = 5, which is more than the radius 4."
      },
      {
        "q": "The line y = k is a tangent to (x − 3)² + (y − 2)² = 9. One possible value of k is:",
        "options": [
          "3",
          "5",
          "2",
          "9"
        ],
        "answer": 1,
        "why": "A horizontal tangent is one radius (3) above or below the centre's y = 2, so k = 5 or k = −1."
      }
    ],
    "written": {
      "prompt": "A circle has equation x² + y² − 4x − 2y − 20 = 0. (a) Find its centre and radius. (b) Show that P(5, 5) lies on the circle. (c) Find the equation of the tangent at P in the form ax + by = c.",
      "outline": "(a) (x − 2)² + (y − 1)² = 4 + 1 + 20 = 25: centre (2, 1), radius 5. (b) (5 − 2)² + (5 − 1)² = 9 + 16 = 25 ✓. (c) Radius gradient (5 − 1)/(5 − 2) = 4/3, tangent gradient −3/4; y − 5 = −¾(x − 5) → 4y − 20 = −3x + 15 → 3x + 4y = 35."
    },
    "cards": [
      [
        "Gradients of perpendicular lines",
        "Multiply to −1."
      ],
      [
        "Circle centre (a, b), radius r",
        "(x − a)² + (y − b)² = r²"
      ],
      [
        "Tangent and radius meet at…",
        "90°."
      ],
      [
        "How to find where two lines meet",
        "Solve their equations simultaneously."
      ],
      [
        "Centre and radius of x² + y² + 2gx + 2fy + c = 0",
        "Centre (−g, −f), radius √(g² + f² − c)."
      ],
      [
        "The perpendicular bisector of a chord passes through…",
        "the centre of the circle."
      ],
      [
        "Circle on diameter AB",
        "Centre = midpoint of AB; radius = ½AB."
      ],
      [
        "Is a point inside a circle?",
        "Compare its distance from the centre with the radius."
      ]
    ],
    "practice": [
      {
        "prompt": "The points A(2, 1) and B(8, 9) are given. (a) Find the length of AB and the coordinates of its midpoint. (b) Find the equation of the perpendicular bisector of AB in the form ax + by = c. (c) Find where the perpendicular bisector crosses the x-axis.",
        "outline": "(a) AB = √(6² + 8²) = 10; midpoint (5, 5). (b) Gradient AB = 8/6 = 4/3, so perpendicular gradient −3/4; y − 5 = −¾(x − 5) → 4y − 20 = −3x + 15 → 3x + 4y = 35. (c) y = 0: 3x = 35 → x = 35/3, point (35/3, 0). Marks: length, midpoint, perpendicular gradient, equation, intercept."
      },
      {
        "prompt": "The circle C has equation x² + y² − 8x − 4y − 5 = 0. (a) Find the centre and radius of C. (b) The line y = x + 3 meets C at P and Q. Find the coordinates of P and Q. (c) Find the equations of the tangents to C at P and at Q, and the point where these tangents meet. (d) Find the exact length of the chord PQ.",
        "outline": "(a) (x − 4)² + (y − 2)² = 16 + 4 + 5 = 25: centre (4, 2), radius 5. (b) (x − 4)² + (x + 1)² = 25 → 2x² − 6x + 17 = 25 → x² − 3x − 4 = 0 → x = 4 or −1; points (4, 7) and (−1, 2). (c) At (4, 7) the radius is vertical, so the tangent is horizontal: y = 7. At (−1, 2) the radius is horizontal, so the tangent is x = −1. They meet at (−1, 7). (d) PQ = √(5² + 5²) = 5√2. Marks: completing the square, substitution and solving, tangent perpendicular to radius, meeting point, exact chord length."
      }
    ]
  },
  {
    "id": "circular-measure",
    "grade": 12,
    "title": "Circular measure: radians, arcs and sectors",
    "summary": "Measuring angles in radians and using them to find arc lengths, sector areas and segment areas.",
    "sections": [
      {
        "title": "Radians",
        "body": "A **radian** is the angle at the centre of a circle when the arc length equals the radius.\n\nA full turn is 2π radians, so **π rad = 180°** and 1 rad ≈ 57.3°.\n\n**Converting:**\n- degrees → radians: multiply by π/180\n- radians → degrees: multiply by 180/π\n\n| Degrees | 30° | 45° | 60° | 90° | 120° | 135° | 180° | 360° |\n|---|---|---|---|---|---|---|---|---|\n| Radians | π/6 | π/4 | π/3 | π/2 | 2π/3 | 3π/4 | π | 2π |\n\nIn questions on arcs and sectors, **always work in radians** and make sure your calculator is in radian mode when you take sin or cos of a radian angle.\n\nExact values still apply: sin(π/6) = ½, cos(π/3) = ½, tan(π/4) = 1."
      },
      {
        "title": "Arcs, sectors and segments",
        "body": "For a sector of radius r and angle θ **in radians**:\n\n- **arc length s = rθ**\n- **sector area A = ½r²θ**\n- **perimeter of sector = 2r + rθ**\n\n**Example:** r = 6 cm, θ = 1.2 rad. Arc = 7.2 cm; area = ½ × 36 × 1.2 = **21.6 cm²**; perimeter = 12 + 7.2 = 19.2 cm.\n\nA **segment** is the region between a chord and its arc:\n\n**segment area = ½r²θ − ½r² sin θ = ½r²(θ − sin θ)**\n\n**Example:** r = 10 cm, θ = π/3.\n- sector = ½ × 100 × π/3 = 52.36 cm²\n- triangle = ½ × 100 × sin(π/3) = 43.30 cm²\n- segment = **9.06 cm²**\n\n**Chord length** = 2r sin(θ/2), useful when a question asks for the perimeter of a segment.\n\nMany exam questions combine these with triangles: split the shape into sectors, triangles and segments, then add or subtract."
      },
      {
        "title": "Shapes built from sectors",
        "body": "Most exam questions on circular measure are really about **splitting a shape** into pieces you know:\n\n| Piece | Area | Edge lengths |\n|---|---|---|\n| sector | ½r²θ | two radii + arc rθ |\n| triangle with two sides r and angle θ between | ½r² sin θ | third side by the cosine rule or 2r sin(θ/2) |\n| segment | ½r²(θ − sin θ) | chord + arc |\n| right-angled triangle (tangent meets radius) | ½ × base × height | use tan, sin, cos or Pythagoras |\n\n**Tangents and radii.** A tangent meets the radius at 90°, so a shape formed by two tangents and two radii is a **kite** made of two right-angled triangles.\n\n**Exact answers.** If θ is a simple multiple of π, give answers in terms of π and surds unless told otherwise. For example, r = 12 cm and θ = 5π/6 give arc length **10π cm** and sector area **60π cm²**.\n\n**Unknown r and θ.** If you know two facts (such as area and perimeter), write two equations and solve them simultaneously. Check that θ < 2π for every answer you keep.\n\n**Mauritian context:** a round **sega drum** skin, a curved section of a running track, or a sector-shaped field of sugar cane all lead to the same calculations."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: perimeter and area of a segment.** r = 8 cm, θ = π/3.\n- Arc = 8 × π/3 = 8.378 cm.\n- Chord = 2 × 8 × sin(π/6) = 8 cm (the triangle is equilateral).\n- Perimeter of segment = 8.378 + 8 = **16.4 cm**.\n- Area = ½ × 64 × (π/3 − sin(π/3)) = 32 × (1.0472 − 0.8660) = **5.80 cm²**.\n\n**Example 2: finding r and θ.** A sector has area 30 cm² and perimeter 22 cm.\n- Perimeter: 2r + rθ = 22, so rθ = 22 − 2r.\n- Area: ½r²θ = ½r(rθ) = ½r(22 − 2r) = 30.\n- 11r − r² = 30 → r² − 11r + 30 = 0 → (r − 5)(r − 6) = 0.\n- **r = 5, θ = 12/5 = 2.4 rad** or **r = 6, θ = 10/6 = 5/3 rad**. Both are less than 2π, so both are valid.\n\n**Example 3: two tangents and a minor arc.** Tangents from T touch a circle (centre O, radius 6 cm) at A and B, and angle AOB = 2π/3.\n- By symmetry angle AOT = π/3, and angle OAT = π/2.\n- AT = 6 tan(π/3) = 6√3 cm.\n- Kite OATB = 2 × ½ × 6 × 6√3 = 36√3 cm².\n- Sector OAB = ½ × 36 × 2π/3 = 12π cm².\n- Region between the tangents and the arc = **36√3 − 12π ≈ 24.7 cm²**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using degrees in s = rθ or ½r²θ.** These formulas are only true with θ in radians.\n- **Calculator in the wrong mode.** sin(π/3) in degree mode gives nonsense; switch to radians.\n- **Leaving out the two radii** when asked for the perimeter of a sector.\n- **Confusing the segment with the sector:** the segment is the sector minus the triangle.\n- **Rounding too early.** Keep full calculator values until the last line, then give 3 significant figures.\n- **Rejecting a valid second solution** (or keeping an impossible one) when solving for r and θ."
      },
      {
        "title": "Exam tips",
        "body": "- Label every length and angle on the diagram as you find it: marks are often given for intermediate values such as a chord or a tangent length.\n- \"Exact\" means leave π and surds in the answer.\n- When the angle is given in degrees, convert it first and write the conversion down.\n- Check that answers are sensible: a segment's area must be less than its sector's area."
      }
    ],
    "facts": [
      {
        "name": "Radian conversion",
        "note": "π rad = 180°."
      },
      {
        "name": "Arc length",
        "note": "s = rθ, with θ in radians."
      },
      {
        "name": "Sector area",
        "note": "A = ½r²θ, with θ in radians."
      },
      {
        "name": "Segment area",
        "note": "½r²(θ − sin θ)."
      },
      {
        "name": "Chord length",
        "note": "Chord = 2r sin(θ/2) for angle θ at the centre."
      },
      {
        "name": "Sector from arc",
        "note": "Sector area = ½ × r × arc length."
      }
    ],
    "quiz": [
      {
        "q": "Convert 135° to radians.",
        "options": [
          "3π/4",
          "2π/3",
          "5π/6",
          "3π/2"
        ],
        "answer": 0,
        "why": "135 × π/180 = 3π/4."
      },
      {
        "q": "Arc length when r = 5 cm and θ = 0.8 rad?",
        "options": [
          "2 cm",
          "10 cm",
          "4 cm",
          "20 cm"
        ],
        "answer": 2,
        "why": "s = rθ = 5 × 0.8 = 4 cm."
      },
      {
        "q": "Area of a sector with r = 4 and θ = π/2?",
        "options": [
          "8π",
          "2π",
          "16π",
          "4π"
        ],
        "answer": 3,
        "why": "½ × 16 × π/2 = 4π."
      },
      {
        "q": "A sector of radius 6 cm has perimeter 20 cm. Find θ in radians.",
        "options": [
          "3/4",
          "4/3",
          "10/3",
          "2"
        ],
        "answer": 1,
        "why": "Arc = 20 − 12 = 8 cm, so θ = 8/6 = 4/3."
      },
      {
        "q": "Convert 2.5 radians to degrees, to 1 decimal place.",
        "options": [
          "450.0°",
          "71.6°",
          "143.2°",
          "0.04°"
        ],
        "answer": 2,
        "why": "2.5 × 180/π ≈ 143.2°."
      },
      {
        "q": "Find the area of a sector with r = 10 cm and θ = 0.6 rad.",
        "options": [
          "6 cm²",
          "60 cm²",
          "18.8 cm²",
          "30 cm²"
        ],
        "answer": 3,
        "why": "½ × 10² × 0.6 = 30 cm²."
      },
      {
        "q": "A circle has radius 8 cm. Find the length of the chord that subtends π/3 at the centre.",
        "options": [
          "8 cm",
          "4 cm",
          "8√3 cm",
          "16 cm"
        ],
        "answer": 0,
        "why": "2r sin(θ/2) = 16 × sin(π/6) = 8 cm; the triangle is equilateral."
      },
      {
        "q": "A sector of radius 6 cm has arc length 9 cm. Find its area.",
        "options": [
          "54 cm²",
          "27 cm²",
          "13.5 cm²",
          "81 cm²"
        ],
        "answer": 1,
        "why": "Area = ½ × r × arc = ½ × 6 × 9 = 27 cm²."
      },
      {
        "q": "Which angle in radians equals 210°?",
        "options": [
          "5π/6",
          "7π/4",
          "7π/6",
          "4π/3"
        ],
        "answer": 2,
        "why": "210 × π/180 = 7π/6."
      },
      {
        "q": "Find the exact area of the segment cut off by a right angle at the centre of a circle of radius 6 cm.",
        "options": [
          "18π − 36 cm²",
          "9π − 36 cm²",
          "36π − 18 cm²",
          "9π − 18 cm²"
        ],
        "answer": 3,
        "why": "½ × 36 × (π/2 − sin(π/2)) = 18(π/2 − 1) = 9π − 18."
      }
    ],
    "written": {
      "prompt": "Kavi designs a flower bed in the shape of a sector of a circle with radius 5 m and angle 1.4 radians. (a) Find the perimeter of the bed. (b) Find its area. (c) Edging costs Rs 150 per metre; find the cost of edging the whole perimeter. (d) Find the area between the arc and the chord, to 3 significant figures.",
      "outline": "(a) Arc = 5 × 1.4 = 7 m; perimeter = 5 + 5 + 7 = 17 m. (b) ½ × 25 × 1.4 = 17.5 m². (c) 17 × 150 = Rs 2 550. (d) ½ × 25 × (1.4 − sin 1.4) = 12.5 × (1.4 − 0.9854) = 12.5 × 0.4146 ≈ 5.18 m². Calculator in radian mode."
    },
    "cards": [
      [
        "π radians in degrees",
        "180°"
      ],
      [
        "Arc length formula",
        "s = rθ (θ in radians)"
      ],
      [
        "Sector area formula",
        "½r²θ"
      ],
      [
        "Segment area formula",
        "½r²(θ − sin θ)"
      ],
      [
        "1 radian in degrees (approx.)",
        "57.3°"
      ],
      [
        "Chord length for angle θ at the centre",
        "2r sin(θ/2)"
      ],
      [
        "Two tangents meet the radii at…",
        "90°, making a kite of two right-angled triangles."
      ],
      [
        "Calculator mode for sin θ with θ in radians",
        "Radian mode."
      ]
    ],
    "practice": [
      {
        "prompt": "A sector of a circle has radius 9 cm and angle 2π/9 radians. (a) Find the exact arc length. (b) Find the exact area. (c) Find the perimeter of the sector to 3 significant figures.",
        "outline": "(a) s = rθ = 9 × 2π/9 = 2π cm. (b) ½ × 81 × 2π/9 = 9π cm². (c) 9 + 9 + 2π = 18 + 6.283 = 24.3 cm. Marks: each formula with θ in radians and the correct exact answer; perimeter includes both radii."
      },
      {
        "prompt": "A sector OAB of a circle has perimeter 20 cm and area 24 cm². (a) Show that the radius r satisfies r² − 10r + 24 = 0. (b) Find the two possible pairs of values of r and θ. (c) For the sector with the larger radius, find the area of the segment between the chord AB and the arc, to 3 significant figures.",
        "outline": "(a) 2r + rθ = 20 → rθ = 20 − 2r; ½r²θ = ½r(20 − 2r) = 24 → 10r − r² = 24 → r² − 10r + 24 = 0 ✓. (b) (r − 4)(r − 6) = 0: r = 4, θ = 12/4 = 3 rad; r = 6, θ = 8/6 = 4/3 rad (both less than 2π). (c) ½ × 36 × (4/3 − sin(4/3)) = 18 × (1.3333 − 0.9719) = 18 × 0.3614 ≈ 6.51 cm². Calculator in radian mode."
      }
    ]
  },
  {
    "id": "trig-as",
    "grade": 12,
    "title": "Trigonometric graphs, identities and equations",
    "summary": "The graphs of sine, cosine and tangent, exact values, the two key identities, and solving trigonometric equations in a given interval.",
    "sections": [
      {
        "title": "Graphs and exact values",
        "body": "| Graph | Period | Range |\n|---|---|---|\n| y = sin x | 360° (2π) | −1 to 1 |\n| y = cos x | 360° (2π) | −1 to 1 |\n| y = tan x | 180° (π) | all reals; asymptotes at 90°, 270° |\n\n**Transformations:** y = a sin bx + c has amplitude a, period 360°/b, and is shifted c up. For example, y = sin 3x has period **120°**.\n\n**Exact values:**\n\n| θ | 30° | 45° | 60° |\n|---|---|---|---|\n| sin | ½ | √2/2 | √3/2 |\n| cos | √3/2 | √2/2 | ½ |\n| tan | √3/3 | 1 | √3 |\n\n**Inverse functions:** sin⁻¹ gives an angle from −90° to 90°, cos⁻¹ from 0° to 180°, tan⁻¹ from −90° to 90°. These are the **principal values**; other solutions come from the graphs."
      },
      {
        "title": "Identities",
        "body": "Two identities are true for every angle:\n\n- **tan θ ≡ sin θ / cos θ**\n- **sin²θ + cos²θ ≡ 1**\n\nFrom the second: sin²θ = 1 − cos²θ and cos²θ = 1 − sin²θ.\n\n**Proving an identity:** start from one side and work to the other. Do not treat it as an equation.\n\n**Example:** show (1 − cos²θ)/sin θ ≡ sin θ.\nLHS = sin²θ / sin θ = **sin θ** = RHS.\n\n**Example:** show (sin θ + cos θ)² ≡ 1 + 2 sin θ cos θ.\nLHS = sin²θ + 2 sin θ cos θ + cos²θ = 1 + 2 sin θ cos θ. ✓\n\nIdentities are mostly used to turn an equation with both sin and cos into one with **a single trig function**, which you can then solve as a quadratic."
      },
      {
        "title": "Solving equations",
        "body": "1. Rearrange to sin x = k, cos x = k or tan x = k.\n2. Find the principal value with the calculator.\n3. Use the symmetry of the graph to find every solution in the interval.\n\n| Equation | Second solution (0°–360°) |\n|---|---|\n| sin x = k | 180° − x |\n| cos x = k | 360° − x |\n| tan x = k | x + 180° |\n\n**Example 1:** cos x = −0.5 → x = **120°, 240°**.\n\n**Example 2:** tan 2x = 1 for 0° ≤ x ≤ 180°. Let 2x run from 0° to 360°: 2x = 45°, 225°, so **x = 22.5°, 112.5°**. Always widen the interval before halving.\n\n**Example 3:** 2cos²x + 3 sin x − 3 = 0.\nReplace cos²x: 2 − 2sin²x + 3 sin x − 3 = 0 → 2sin²x − 3 sin x + 1 = 0 → (2 sin x − 1)(sin x − 1) = 0.\nsin x = ½ gives 30°, 150°; sin x = 1 gives 90°. So **x = 30°, 90°, 150°**."
      },
      {
        "title": "Harder equations and radians",
        "body": "**Equations with sin and cos to the first power.** If sin x = k cos x, divide by cos x to get **tan x = k**. Example: 3 sin x = 4 cos x gives tan x = 4/3.\n\n**Compound angles inside the function.** For sin(2x − 30°) = k, solve for the whole angle first over the **transformed interval**, then undo the inside. If 0° ≤ x ≤ 180°, then −30° ≤ 2x − 30° ≤ 330°.\n\n**Never divide by a function that could be zero.** In sin x = 2 sin x cos x, dividing by sin x loses the solutions where sin x = 0. Instead factorise: sin x(1 − 2 cos x) = 0.\n\n**Radians.** When the interval is written with π (for example 0 ≤ x ≤ 2π), give answers in radians. The symmetry rules become:\n\n| Equation | Second solution (0 to 2π) |\n|---|---|\n| sin x = k | π − x |\n| cos x = k | 2π − x |\n| tan x = k | x + π |\n\n**Using a CAST check.** In the first quadrant all ratios are positive; in the second only sin; in the third only tan; in the fourth only cos. This tells you where the solutions lie before you calculate them.\n\n**Finding other ratios.** If sin θ = 3/5 and θ is obtuse, use sin²θ + cos²θ = 1: cos²θ = 16/25, and cos is negative in the second quadrant, so cos θ = −4/5 and tan θ = −3/4."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: tan from sin and cos.** Solve 3 sin x = 4 cos x for 0° ≤ x ≤ 360°.\n- Divide by cos x: tan x = 4/3.\n- Principal value: x = 53.1°. Add 180°: 233.1°.\n- **x = 53.1°, 233.1°**.\n\n**Example 2: a compound angle.** Solve sin(2x − 30°) = 0.5 for 0° ≤ x ≤ 180°.\n- Let A = 2x − 30°, with −30° ≤ A ≤ 330°.\n- sin A = 0.5 gives A = 30° or 150°.\n- 2x = 60° or 180°, so **x = 30° or 90°**.\n\n**Example 3: a quadratic in sin, in radians.** Solve 2cos²x = 1 + sin x for 0 ≤ x ≤ 2π.\n- Replace cos²x: 2(1 − sin²x) = 1 + sin x → 2sin²x + sin x − 1 = 0.\n- (2 sin x − 1)(sin x + 1) = 0.\n- sin x = ½: x = π/6 or 5π/6. sin x = −1: x = 3π/2.\n- **x = π/6, 5π/6, 3π/2**.\n\n**Example 4: proving an identity.** Prove 1/cos θ − cos θ ≡ sin θ tan θ.\n- LHS = (1 − cos²θ)/cos θ = sin²θ/cos θ.\n- = sin θ × (sin θ/cos θ) = sin θ tan θ = RHS ✓.\n\n**Example 5: a transformed graph.** y = 3 cos 2x − 1 has amplitude 3, period 360° ÷ 2 = **180°**, and range **−4 ≤ y ≤ 2**. Its maximum is at x = 0° and its minimum at x = 90°."
      },
      {
        "title": "Common mistakes",
        "body": "- **Not widening the interval** for sin 2x or tan(x + 45°), so solutions are missed.\n- **Dividing by sin x or cos x** and losing solutions: factorise instead.\n- **Stopping at the calculator value** when it lies outside the interval (for example −19.5°): use the graph to find the solutions inside it.\n- **Degree/radian mix-ups:** give answers in the units of the interval and set the calculator to match.\n- **Treating an identity like an equation**, working on both sides at once. Start from one side and finish at the other.\n- **Writing sin²x as sin x²**: sin²x means (sin x)².\n\n**Exam tips**\n\n- Sketch the graph over the interval and draw the line y = k: the number of crossings tells you how many solutions to find.\n- Give angles in degrees to **1 decimal place** and radians to **3 significant figures**, unless exact values are possible.\n- If a question says \"show that the equation can be written as…\", then \"hence solve\", the shown equation is the one to solve.\n- Reject impossible values such as sin x = 2 with a short reason: \"no solutions, since −1 ≤ sin x ≤ 1\"."
      }
    ],
    "facts": [
      {
        "name": "Identity 1",
        "note": "tan θ ≡ sin θ / cos θ."
      },
      {
        "name": "Identity 2",
        "note": "sin²θ + cos²θ ≡ 1."
      },
      {
        "name": "Exact values",
        "note": "sin 30° = ½, cos 60° = ½, sin 60° = cos 30° = √3/2, tan 45° = 1, tan 60° = √3."
      },
      {
        "name": "Second solutions",
        "note": "sin: 180° − x; cos: 360° − x; tan: x + 180°."
      },
      {
        "name": "Principal ranges",
        "note": "sin⁻¹ and tan⁻¹: −90° to 90° (−π/2 to π/2); cos⁻¹: 0° to 180° (0 to π)."
      },
      {
        "name": "Second solutions in radians",
        "note": "sin: π − x; cos: 2π − x; tan: x + π."
      }
    ],
    "quiz": [
      {
        "q": "What is the period of y = sin 3x (in degrees)?",
        "options": [
          "360°",
          "1080°",
          "120°",
          "3°"
        ],
        "answer": 2,
        "why": "Period = 360° ÷ 3 = 120°."
      },
      {
        "q": "Exact value of sin 60°?",
        "options": [
          "√3/2",
          "1/2",
          "√2/2",
          "√3"
        ],
        "answer": 0,
        "why": "From the 30–60–90 triangle, sin 60° = √3/2."
      },
      {
        "q": "Solve cos x = −0.5 for 0° ≤ x ≤ 360°.",
        "options": [
          "60°, 300°",
          "120°, 240°",
          "120°, 300°",
          "150°, 210°"
        ],
        "answer": 1,
        "why": "Principal value 120°; the other is 360° − 120° = 240°."
      },
      {
        "q": "Simplify (1 − cos²θ)/sin θ.",
        "options": [
          "cos θ",
          "tan θ",
          "1",
          "sin θ"
        ],
        "answer": 3,
        "why": "1 − cos²θ = sin²θ, and sin²θ ÷ sin θ = sin θ."
      },
      {
        "q": "What is the range of y = 3 cos 2x − 1?",
        "options": [
          "−4 ≤ y ≤ 2",
          "−3 ≤ y ≤ 3",
          "−1 ≤ y ≤ 3",
          "−4 ≤ y ≤ 3"
        ],
        "answer": 0,
        "why": "3 cos 2x runs from −3 to 3; subtracting 1 gives −4 to 2."
      },
      {
        "q": "Solve 3 sin x = 4 cos x for 0° ≤ x ≤ 360°.",
        "options": [
          "53.1°, 126.9°",
          "53.1°, 233.1°",
          "36.9°, 216.9°",
          "53.1°, 306.9°"
        ],
        "answer": 1,
        "why": "Dividing by cos x gives tan x = 4/3, so x = 53.1° and 53.1° + 180° = 233.1°."
      },
      {
        "q": "What is the exact value of cos(5π/6)?",
        "options": [
          "√3/2",
          "−½",
          "−√3/2",
          "½"
        ],
        "answer": 2,
        "why": "5π/6 = 150°, in the second quadrant where cos is negative, and cos 30° = √3/2."
      },
      {
        "q": "What is the principal value of cos⁻¹(−0.5)?",
        "options": [
          "−60°",
          "60°",
          "240°",
          "120°"
        ],
        "answer": 3,
        "why": "cos⁻¹ gives angles from 0° to 180°, and cos 120° = −0.5."
      },
      {
        "q": "How many solutions has sin 2x = 0.3 for 0° ≤ x ≤ 360°?",
        "options": [
          "4",
          "2",
          "1",
          "8"
        ],
        "answer": 0,
        "why": "2x runs from 0° to 720°, two full cycles, each giving two solutions."
      },
      {
        "q": "sin θ = 3/5 and θ is obtuse. What is cos θ?",
        "options": [
          "4/5",
          "−4/5",
          "−3/4",
          "5/3"
        ],
        "answer": 1,
        "why": "cos²θ = 1 − 9/25 = 16/25, and cos is negative for an obtuse angle."
      }
    ],
    "written": {
      "prompt": "(a) Show that the equation 3 sin²x − cos x − 1 = 0 can be written as 3cos²x + cos x − 2 = 0. (b) Hence solve 3 sin²x − cos x − 1 = 0 for 0° ≤ x ≤ 360°, giving answers to 1 decimal place.",
      "outline": "(a) 3(1 − cos²x) − cos x − 1 = 0 → 2 − 3cos²x − cos x = 0 → 3cos²x + cos x − 2 = 0. (b) (3 cos x − 2)(cos x + 1) = 0. cos x = 2/3 → x = 48.2° or 360° − 48.2° = 311.8°. cos x = −1 → x = 180°. Answers: 48.2°, 180°, 311.8°."
    },
    "cards": [
      [
        "sin²θ + cos²θ =",
        "1"
      ],
      [
        "tan θ in terms of sin and cos",
        "sin θ / cos θ"
      ],
      [
        "Period of tan x",
        "180° (π radians)"
      ],
      [
        "If sin x = k has solution α, the other solution in 0°–360° is…",
        "180° − α"
      ],
      [
        "Principal range of cos⁻¹",
        "0° to 180° (0 to π)."
      ],
      [
        "sin x = 2 sin x cos x: first step",
        "Factorise: sin x(1 − 2 cos x) = 0. Never divide by sin x."
      ],
      [
        "Period of y = sin bx",
        "360° ÷ b"
      ],
      [
        "sin x = k cos x becomes…",
        "tan x = k"
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Solve 2 sin x + 1 = 0 for 0° ≤ x ≤ 360°. (b) For y = 2 sin 3x + 1, state the amplitude, the period and the range.",
        "outline": "(a) sin x = −½; principal value −30°, so in the interval x = 180° + 30° = 210° and 360° − 30° = 330°. (b) Amplitude 2; period 360° ÷ 3 = 120°; range −1 ≤ y ≤ 3. Marks: rearranging, both angles, each of amplitude, period and range."
      },
      {
        "prompt": "(a) Prove the identity (sin θ + cos θ)² + (sin θ − cos θ)² ≡ 2. (b) Solve 6cos²θ + sin θ − 5 = 0 for 0° ≤ θ ≤ 360°, giving answers to 1 decimal place where needed. (c) Hence solve 6cos²2x + sin 2x − 5 = 0 for 0° ≤ x ≤ 180°.",
        "outline": "(a) LHS = (sin²θ + 2 sin θ cos θ + cos²θ) + (sin²θ − 2 sin θ cos θ + cos²θ) = 2(sin²θ + cos²θ) = 2 ✓. (b) 6(1 − sin²θ) + sin θ − 5 = 0 → 6sin²θ − sin θ − 1 = 0 → (2 sin θ − 1)(3 sin θ + 1) = 0. sin θ = ½: 30°, 150°. sin θ = −⅓: principal −19.5°, so 199.5° and 340.5°. (c) 2x = 30°, 150°, 199.5°, 340.5° (2x from 0° to 360°), so x = 15°, 75°, 99.7°, 170.3°. Marks: identity substitution, factorising, all four angles in (b), halving in (c)."
      }
    ]
  },
  {
    "id": "binomial",
    "grade": 12,
    "title": "The binomial expansion",
    "summary": "Expanding (a + b)ⁿ for a positive whole number n using binomial coefficients, and finding particular terms.",
    "sections": [
      {
        "title": "Binomial coefficients and the expansion",
        "body": "For a positive integer n:\n\n**(a + b)ⁿ = aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + bⁿ**\n\nThe coefficients **ⁿCᵣ = n! / (r!(n − r)!)** can be read from **Pascal's triangle**:\n\n| n | coefficients |\n|---|---|\n| 3 | 1 3 3 1 |\n| 4 | 1 4 6 4 1 |\n| 5 | 1 5 10 10 5 1 |\n| 6 | 1 6 15 20 15 6 1 |\n\nThere are **n + 1 terms**; the powers of a fall from n to 0 while the powers of b rise from 0 to n.\n\n**Example:** (2 + x)⁴\n= 2⁴ + 4(2³)x + 6(2²)x² + 4(2)x³ + x⁴\n= **16 + 32x + 24x² + 8x³ + x⁴**\n\n**Watch the signs and the brackets:** in (1 − 3x)⁵ the b term is (−3x), so the x² term is ⁵C₂(−3x)² = 10 × 9x² = **90x²**. The first three terms are 1 − 15x + 90x²."
      },
      {
        "title": "Finding a particular term",
        "body": "The **general term** of (a + b)ⁿ is **ⁿCᵣ aⁿ⁻ʳ bʳ**.\n\n**Example 1:** coefficient of x³ in (1 + 2x)⁶. Take r = 3: ⁶C₃ × (2x)³ = 20 × 8x³, so the coefficient is **160**.\n\n**Example 2:** the term independent of x in (x + 2/x)⁶.\nGeneral term: ⁶Cᵣ x⁶⁻ʳ (2/x)ʳ = ⁶Cᵣ 2ʳ x⁶⁻²ʳ.\nIndependent of x when 6 − 2r = 0, so r = 3: 20 × 8 = **160**.\n\n**Example 3 (product of brackets):** coefficient of x in (1 + 4x)(1 − x)⁵.\n(1 − x)⁵ = 1 − 5x + …\nx terms: 1 × (−5x) + 4x × 1 = −x. Coefficient **−1**.\n\n**Approximations:** use the first few terms with a small x. For example, 1.01⁵ = (1 + 0.01)⁵ ≈ 1 + 5(0.01) + 10(0.0001) = **1.051**."
      },
      {
        "title": "Unknowns and approximations",
        "body": "**The first terms of (1 + x)ⁿ** are worth knowing by heart:\n\n**(1 + x)ⁿ = 1 + nx + [n(n − 1)/2]x² + [n(n − 1)(n − 2)/6]x³ + …**\n\n**Symmetry:** ⁿCᵣ = ⁿCₙ₋ᵣ, so ¹⁰C₃ = ¹⁰C₇ = 120. Pascal's triangle is symmetrical for the same reason.\n\n**Finding an unknown constant.** If a coefficient is given, write an equation for it. For example, the coefficient of x² in (1 + ax)⁶ is ⁶C₂a² = 15a². If this is 60, then a² = 4 and a = ±2; the question will usually say which sign.\n\n**Finding n.** If the coefficient of x² in (1 + x)ⁿ is 28, then n(n − 1)/2 = 28, so n² − n − 56 = 0, (n − 8)(n + 7) = 0 and **n = 8** (n must be a positive integer).\n\n**Coefficient or term?** The **term** includes the power of x (160x³); the **coefficient** is the number only (160). Read which one the question asks for.\n\n**Approximations.** For a small x, later terms are tiny, so the first few terms give a good estimate. To estimate 1.02⁵, expand (1 + 2x)⁵ and put x = 0.01. Choose x so that the bracket matches the number exactly."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: an unknown constant.** The coefficient of x² in (1 + ax)⁶ is 60, and a > 0. Find a and the coefficient of x³.\n- x² term: ⁶C₂(ax)² = 15a²x², so 15a² = 60, a² = 4, **a = 2**.\n- x³ term: ⁶C₃(2x)³ = 20 × 8x³, so the coefficient is **160**.\n\n**Example 2: an approximation.** Expand (1 + 2x)⁵ up to x³ and estimate 1.02⁵.\n- (1 + 2x)⁵ = 1 + 5(2x) + 10(2x)² + 10(2x)³ + … = 1 + 10x + 40x² + 80x³ + …\n- 1 + 2x = 1.02 when x = 0.01.\n- 1 + 0.1 + 0.004 + 0.00008 = **1.10408** (the true value is 1.1040808…).\n\n**Example 3: a term independent of x.** Find the constant term in (2x² − 1/x)⁶.\n- General term: ⁶Cᵣ(2x²)⁶⁻ʳ(−1/x)ʳ = ⁶Cᵣ 2⁶⁻ʳ(−1)ʳ x¹²⁻³ʳ.\n- Independent of x: 12 − 3r = 0, so r = 4.\n- ⁶C₄ × 2² × (−1)⁴ = 15 × 4 × 1 = **60**.\n\n**Example 4: a product of brackets.** Coefficient of x² in (1 − 2x)(1 + x/2)⁸.\n- (1 + x/2)⁸ = 1 + 8(x/2) + 28(x/2)² + … = 1 + 4x + 7x² + …\n- x² terms: 1 × 7x² and (−2x) × 4x = −8x².\n- Coefficient: 7 − 8 = **−1**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Not bracketing the second term:** (2x)³ = 8x³, not 2x³.\n- **Losing negative signs:** in (2 − x)⁵ every odd power of x has a negative coefficient.\n- **Forgetting the power of a:** in (2 + x)⁴ the x term is 4 × 2³ × x = 32x, not 4x.\n- **Counting r from 1:** the first term is r = 0, so the x³ term of (1 + x)ⁿ uses ⁿC₃.\n- **Missing a pair** in a product of brackets: list every way to make the required power.\n- **Giving a term when the coefficient was asked** (or the other way round)."
      },
      {
        "title": "Exam tips",
        "body": "- Write the general term first in \"independent of x\" questions; it keeps the powers organised.\n- \"In ascending powers of x\" means start with the constant; \"descending\" means start with the highest power.\n- Use the calculator's nCr key, but write the coefficient in your working.\n- When a later part says \"hence\", use the expansion you have just found, not a new one."
      }
    ],
    "facts": [
      {
        "name": "Binomial coefficient",
        "note": "ⁿCᵣ = n! / (r!(n − r)!)."
      },
      {
        "name": "Binomial expansion",
        "note": "(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ for r = 0 to n; there are n + 1 terms."
      },
      {
        "name": "General term",
        "note": "ⁿCᵣ aⁿ⁻ʳ bʳ."
      },
      {
        "name": "Signs",
        "note": "Put the whole b term, with its sign and coefficient, in brackets before raising it to a power."
      },
      {
        "name": "(1 + x)ⁿ",
        "note": "1 + nx + n(n − 1)x²/2 + n(n − 1)(n − 2)x³/6 + …"
      },
      {
        "name": "Symmetry",
        "note": "ⁿCᵣ = ⁿCₙ₋ᵣ; for example ¹⁰C₃ = ¹⁰C₇ = 120."
      }
    ],
    "quiz": [
      {
        "q": "What is ⁵C₂?",
        "options": [
          "20",
          "10",
          "5",
          "25"
        ],
        "answer": 1,
        "why": "5!/(2! × 3!) = 120/12 = 10."
      },
      {
        "q": "Coefficient of x² in (1 + 3x)⁵?",
        "options": [
          "45",
          "15",
          "30",
          "90"
        ],
        "answer": 3,
        "why": "⁵C₂ × 3² = 10 × 9 = 90."
      },
      {
        "q": "How many terms are in the expansion of (a + b)⁷?",
        "options": [
          "8",
          "7",
          "14",
          "6"
        ],
        "answer": 0,
        "why": "There are n + 1 = 8 terms."
      },
      {
        "q": "The term independent of x in (x − 1/x)⁴ is:",
        "options": [
          "−6",
          "4",
          "6",
          "−4"
        ],
        "answer": 2,
        "why": "General term ⁴Cᵣ(−1)ʳx⁴⁻²ʳ; r = 2 gives 6 × 1 = 6."
      },
      {
        "q": "The coefficient of x² in (1 + ax)⁶ is 60 and a > 0. Find a.",
        "options": [
          "4",
          "√6",
          "2",
          "1"
        ],
        "answer": 2,
        "why": "⁶C₂a² = 15a² = 60, so a² = 4 and a = 2."
      },
      {
        "q": "Find the term independent of x in (2x² − 1/x)⁶.",
        "options": [
          "−60",
          "240",
          "15",
          "60"
        ],
        "answer": 3,
        "why": "The power of x is 12 − 3r, which is 0 when r = 4: ⁶C₄ × 2² × (−1)⁴ = 60."
      },
      {
        "q": "What is ⁸C₃?",
        "options": [
          "56",
          "336",
          "24",
          "28"
        ],
        "answer": 0,
        "why": "8!/(3! × 5!) = (8 × 7 × 6)/6 = 56."
      },
      {
        "q": "In the expansion of (1 + x)ⁿ the coefficient of x² is 28. Find n.",
        "options": [
          "7",
          "8",
          "14",
          "28"
        ],
        "answer": 1,
        "why": "n(n − 1)/2 = 28 gives n² − n − 56 = 0, so n = 8."
      },
      {
        "q": "Find the coefficient of x³ in (2 − x)⁵.",
        "options": [
          "40",
          "−80",
          "−40",
          "−10"
        ],
        "answer": 2,
        "why": "⁵C₃ × 2² × (−1)³ = 10 × 4 × (−1) = −40."
      },
      {
        "q": "¹⁰C₃ is equal to which of these?",
        "options": [
          "¹⁰C₄",
          "¹⁰P₃",
          "³C₁₀",
          "¹⁰C₇"
        ],
        "answer": 3,
        "why": "Choosing 3 to take is the same as choosing 7 to leave: ⁿCᵣ = ⁿCₙ₋ᵣ = 120."
      }
    ],
    "written": {
      "prompt": "(a) Find the first three terms, in ascending powers of x, of (2 − x)⁶. (b) Hence find the coefficient of x² in the expansion of (1 + 2x)(2 − x)⁶.",
      "outline": "(a) 2⁶ + 6(2⁵)(−x) + 15(2⁴)(−x)² = 64 − 192x + 240x². (b) x² terms: 1 × 240x² + 2x × (−192x) = 240x² − 384x², so the coefficient is −144."
    },
    "cards": [
      [
        "ⁿCᵣ formula",
        "n! / (r!(n − r)!)"
      ],
      [
        "Row 5 of Pascal's triangle",
        "1 5 10 10 5 1"
      ],
      [
        "General term of (a + b)ⁿ",
        "ⁿCᵣ aⁿ⁻ʳ bʳ"
      ],
      [
        "Term independent of x means…",
        "the power of x is 0."
      ],
      [
        "First three terms of (1 + x)ⁿ",
        "1 + nx + n(n − 1)x²/2"
      ],
      [
        "Symmetry of binomial coefficients",
        "ⁿCᵣ = ⁿCₙ₋ᵣ"
      ],
      [
        "Term or coefficient?",
        "Term includes the x-power (160x³); coefficient is the number only (160)."
      ],
      [
        "To estimate 1.02⁵ from (1 + 2x)⁵, use x = …",
        "0.01"
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Expand (1 + 3x)⁴ fully. (b) Use the first three terms of your expansion to estimate 1.03⁴, giving your answer to 4 decimal places.",
        "outline": "(a) 1 + 4(3x) + 6(3x)² + 4(3x)³ + (3x)⁴ = 1 + 12x + 54x² + 108x³ + 81x⁴. (b) 1 + 3x = 1.03 when x = 0.01: 1 + 0.12 + 0.0054 = 1.1254. Marks: coefficients 1, 4, 6, 4, 1; powers of 3; correct value of x; estimate."
      },
      {
        "prompt": "(a) Find the first three terms, in ascending powers of x, of (1 + ax)⁷. (b) In the expansion of (2 − x)(1 + ax)⁷ the coefficient of x is 13. Find a. (c) Hence find the coefficient of x² in the expansion of (2 − x)(1 + ax)⁷.",
        "outline": "(a) 1 + 7ax + 21a²x². (b) x terms: 2 × 7ax + (−x) × 1 = (14a − 1)x, so 14a − 1 = 13 and a = 1. (c) x² terms: 2 × 21a²x² + (−x)(7ax) = (42a² − 7a)x² = 42 − 7 = 35. Marks: binomial coefficients, pairing terms correctly, solving for a, final coefficient."
      }
    ]
  },
  {
    "id": "differentiation",
    "grade": 12,
    "title": "Differentiation",
    "summary": "Gradients of curves, the power rule, tangents and normals, and stationary points.",
    "sections": [
      {
        "title": "The derivative",
        "body": "The **derivative** dy/dx gives the **gradient** of a curve at any point.\n\n**Power rule:** if y = axⁿ then dy/dx = **naxⁿ⁻¹**.\n\n- y = x³ → dy/dx = 3x²\n- y = 5x² − 4x + 7 → dy/dx = 10x − 4\n- y = 1/x = x⁻¹ → dy/dx = −x⁻²\n- y = √x = x^½ → dy/dx = ½x^(−½)\n\nRewrite roots and fractions as powers before differentiating.\n\n**Tangent** at x = a: gradient m = dy/dx at a; use y − y₁ = m(x − x₁). The **normal** is perpendicular: gradient −1/m.\n\n**What the derivative means.** The gradient of the chord between (x, f(x)) and (x + h, f(x + h)) is [f(x + h) − f(x)] / h. As h gets closer to 0 the chord becomes the tangent, and the limit of this gradient is the derivative **f′(x)**. For f(x) = x²: [(x + h)² − x²]/h = 2x + h, which tends to **2x**.\n\n**Notation:** dy/dx and f′(x) mean the same thing. The **second derivative** d²y/dx² (or f″(x)) is the derivative of the derivative.\n\n**Rewrite before differentiating.** The power rule works on single powers of x, so:\n- expand products: (2x − 1)(x + 3) = 2x² + 5x − 3, so dy/dx = 4x + 5\n- split fractions: (x³ + 4)/x² = x + 4x⁻², so dy/dx = 1 − 8x⁻³ = 1 − 8/x³\n- a constant differentiates to **0**, and kx differentiates to **k**"
      },
      {
        "title": "Stationary points",
        "body": "At a **stationary point** the gradient is zero: **dy/dx = 0**.\n\nFind the nature with the **second derivative** d²y/dx²:\n- d²y/dx² > 0 → **minimum**\n- d²y/dx² < 0 → **maximum**\n\n**Example:** y = x³ − 3x. dy/dx = 3x² − 3 = 0 → x = ±1. d²y/dx² = 6x. At x = 1: 6 > 0, minimum at (1, −2). At x = −1: −6 < 0, maximum at (−1, 2).\n\nUsed for **optimisation**: largest area, least cost, maximum profit.\n\n**Optimisation method:**\n1. Write the quantity to be maximised or minimised in terms of **one** variable (use the given constraint to remove the other).\n2. Differentiate and set the derivative equal to 0.\n3. Solve, and reject values that do not make sense (negative lengths).\n4. Use the second derivative to prove it is a maximum or minimum.\n5. Answer the question asked (the dimensions, or the maximum area itself)."
      },
      {
        "title": "Tangents and normals",
        "body": "At the point where x = a on a curve:\n1. Find the **y-coordinate** by substituting a into the equation of the curve.\n2. Find the **gradient of the tangent** m by substituting a into dy/dx.\n3. Tangent: y − y₁ = m(x − x₁).\n4. Normal: gradient **−1/m**, through the same point.\n\n**Example:** y = x³ − 2x + 1 at x = 2.\n- y = 8 − 4 + 1 = 5, so the point is (2, 5).\n- dy/dx = 3x² − 2 = 10 at x = 2.\n- Tangent: y − 5 = 10(x − 2), so **y = 10x − 15**.\n- Normal: gradient −1/10. y − 5 = −(1/10)(x − 2) → 10y − 50 = −x + 2 → **x + 10y = 52**.\n\n**Finding where the gradient has a given value.** To find the point(s) where the tangent is parallel to y = 4x + 1, set dy/dx = 4 and solve for x."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: a stationary point with fractional powers.** y = 2√x + 8/x for x > 0.\n- y = 2x^½ + 8x⁻¹, so dy/dx = x^(−½) − 8x⁻².\n- Set to 0: 1/√x = 8/x² → x² = 8√x → x^(3/2) = 8 → **x = 4**, and y = 4 + 2 = 6.\n- d²y/dx² = −½x^(−3/2) + 16x⁻³. At x = 4: −1/16 + 16/64 = 3/16 > 0.\n- So **(4, 6) is a minimum**.\n\n**Example 2: optimisation.** A closed cylindrical tin holds 250π cm³. Find the radius that gives the least surface area.\n- Volume: πr²h = 250π, so h = 250/r².\n- Surface area S = 2πr² + 2πrh = 2πr² + 500π/r.\n- dS/dr = 4πr − 500π/r² = 0 → r³ = 125 → **r = 5 cm**, h = 10 cm.\n- d²S/dr² = 4π + 1000π/r³ > 0 for r > 0, so this is a minimum.\n- Least surface area = 50π + 100π = **150π cm²** (about 471 cm²).\n\n**Example 3: tangent parallel to a line.** Where is the tangent to y = x² − 3x parallel to y = 5x?\n- dy/dx = 2x − 3 = 5, so x = 4 and y = 16 − 12 = 4. The point is **(4, 4)**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Differentiating a product term by term:** d/dx[(x + 1)(x − 2)] is not 1 × 1. Expand first.\n- **Mishandling negative powers:** d/dx(x⁻²) = −2x⁻³, not −2x⁻¹.\n- **Using the y-coordinate as the gradient** in the tangent equation. The gradient comes from dy/dx.\n- **Forgetting the normal is perpendicular:** its gradient is −1/m, not −m or 1/m.\n- **Stopping at x** when asked for the stationary point: give both coordinates.\n- **Not proving the nature** in an optimisation question; the second-derivative step earns a mark."
      },
      {
        "title": "Exam tips",
        "body": "- Show the rewritten powers (for example 8/x = 8x⁻¹) before differentiating; method marks depend on it.\n- In optimisation, state clearly which variable you are differentiating with respect to.\n- When an answer is exact (like 150π), give it exactly and then, if useful, as a decimal.\n- Check a stationary point by substituting it back into dy/dx: you should get 0."
      }
    ],
    "facts": [
      {
        "name": "Power rule",
        "note": "d/dx(axⁿ) = naxⁿ⁻¹."
      },
      {
        "name": "Stationary point",
        "note": "Where dy/dx = 0."
      },
      {
        "name": "Second derivative test",
        "note": "d²y/dx² > 0 minimum; < 0 maximum."
      },
      {
        "name": "Tangent and normal",
        "note": "Tangent gradient m = dy/dx at the point; normal gradient −1/m; use y − y₁ = m(x − x₁)."
      },
      {
        "name": "Rewrite before differentiating",
        "note": "Expand products and split fractions into separate powers of x first."
      },
      {
        "name": "Second derivative",
        "note": "d²y/dx² is the derivative of dy/dx; it measures how the gradient changes."
      }
    ],
    "quiz": [
      {
        "q": "Differentiate y = 4x³",
        "options": [
          "12x²",
          "4x²",
          "12x³",
          "x⁴"
        ],
        "answer": 0,
        "why": "3 × 4 = 12, power drops to 2."
      },
      {
        "q": "Gradient of y = x² + 3x at x = 2:",
        "options": [
          "7",
          "10",
          "4",
          "13"
        ],
        "answer": 0,
        "why": "dy/dx = 2x + 3 = 7."
      },
      {
        "q": "d/dx(√x) =",
        "options": [
          "√x/2",
          "1/(2√x)",
          "2√x",
          "x^(3/2)"
        ],
        "answer": 1,
        "why": "½x^(−½) = 1/(2√x)."
      },
      {
        "q": "If d²y/dx² = −4 at a stationary point, it is a:",
        "options": [
          "minimum",
          "maximum",
          "point of inflection",
          "root"
        ],
        "answer": 1,
        "why": "Negative second derivative: maximum."
      },
      {
        "q": "Differentiate y = (x³ + 4)/x².",
        "options": [
          "1 − 8/x³",
          "3x² − 8/x³",
          "1 + 8/x³",
          "3x²/(2x)"
        ],
        "answer": 0,
        "why": "Split it: y = x + 4x⁻², so dy/dx = 1 − 8x⁻³."
      },
      {
        "q": "Find the gradient of the normal to y = x³ − 2x + 1 at x = 2.",
        "options": [
          "10",
          "−1/10",
          "−10",
          "1/10"
        ],
        "answer": 1,
        "why": "dy/dx = 3x² − 2 = 10, so the normal has gradient −1/10."
      },
      {
        "q": "Differentiate 6/x².",
        "options": [
          "12/x³",
          "−12/x",
          "−12/x³",
          "3/x"
        ],
        "answer": 2,
        "why": "6x⁻² differentiates to −12x⁻³."
      },
      {
        "q": "f(x) = 2x³ − 6x. Find f″(x).",
        "options": [
          "6x² − 6",
          "12",
          "6x",
          "12x"
        ],
        "answer": 3,
        "why": "f′(x) = 6x² − 6 and differentiating again gives 12x."
      },
      {
        "q": "Where is the stationary point of y = x² − 8x + 3?",
        "options": [
          "(4, −13)",
          "(−4, 51)",
          "(4, 3)",
          "(8, 3)"
        ],
        "answer": 0,
        "why": "2x − 8 = 0 gives x = 4, and y = 16 − 32 + 3 = −13."
      },
      {
        "q": "Find the equation of the tangent to y = x² at (3, 9).",
        "options": [
          "y = 6x + 9",
          "y = 6x − 9",
          "y = 3x",
          "y = 2x + 3"
        ],
        "answer": 1,
        "why": "dy/dx = 2x = 6, so y − 9 = 6(x − 3), giving y = 6x − 9."
      }
    ],
    "written": {
      "prompt": "A farmer has 80 m of fencing to make a rectangular pen against a straight wall (the wall forms one side). Find the dimensions that give the maximum area, and prove it is a maximum.",
      "outline": "Width x (two sides), length 80 − 2x. A = x(80 − 2x) = 80x − 2x². dA/dx = 80 − 4x = 0 → x = 20. d²A/dx² = −4 < 0, maximum. Pen 20 m by 40 m, area 800 m²."
    },
    "cards": [
      [
        "d/dx(xⁿ)",
        "nxⁿ⁻¹"
      ],
      [
        "Gradient of the normal",
        "−1 ÷ gradient of the tangent."
      ],
      [
        "Condition for a stationary point",
        "dy/dx = 0"
      ],
      [
        "Equation of a tangent at (x₁, y₁)",
        "y − y₁ = m(x − x₁), with m = dy/dx at the point."
      ],
      [
        "First step for y = (x² + 1)/x",
        "Split: y = x + x⁻¹."
      ],
      [
        "d/dx of a constant",
        "0"
      ],
      [
        "Optimisation: how do you prove a maximum?",
        "Show d²y/dx² < 0 at the stationary point."
      ]
    ],
    "practice": [
      {
        "prompt": "The curve y = 4x³ − 3x² + 2 is given. (a) Find dy/dx and d²y/dx². (b) Find the gradient of the curve at x = 1. (c) Find the coordinates of the stationary points and determine their nature.",
        "outline": "(a) dy/dx = 12x² − 6x; d²y/dx² = 24x − 6. (b) 12 − 6 = 6. (c) 12x² − 6x = 6x(2x − 1) = 0 → x = 0 or ½. y(0) = 2; y(½) = 0.5 − 0.75 + 2 = 1.75. At x = 0: d²y/dx² = −6 < 0, maximum (0, 2). At x = ½: d²y/dx² = 6 > 0, minimum (½, 1.75). Marks: derivatives, setting to zero, both points, both natures."
      },
      {
        "prompt": "An open box is made from a square sheet of card of side 30 cm by cutting a square of side x cm from each corner and folding up the sides. (a) Show that the volume is V = x(30 − 2x)² cm³. (b) Find the value of x that gives the maximum volume, and prove that it is a maximum. (c) Find the maximum volume.",
        "outline": "(a) Base is (30 − 2x) by (30 − 2x), height x, so V = x(30 − 2x)². (b) V = 4x³ − 120x² + 900x; dV/dx = 12x² − 240x + 900 = 12(x² − 20x + 75) = 12(x − 5)(x − 15) = 0 → x = 5 or 15; x = 15 gives no box, so x = 5. d²V/dx² = 24x − 240 = −120 < 0 at x = 5: maximum. (c) V = 5 × 20² = 2000 cm³. Marks: expression, derivative, rejecting x = 15, second derivative, volume."
      }
    ]
  },
  {
    "id": "applications-differentiation",
    "grade": 12,
    "title": "Stationary points and rates of change",
    "summary": "Using the chain rule, increasing and decreasing functions, the nature of stationary points, and connected rates of change.",
    "sections": [
      {
        "title": "The chain rule",
        "body": "To differentiate a function of a function, use the **chain rule**:\n\n**dy/dx = dy/du × du/dx**\n\nIn practice for y = (ax + b)ⁿ: bring down the power, reduce it by one, then **multiply by the derivative of the inside**.\n\n- y = (3x + 1)⁵ → dy/dx = 5(3x + 1)⁴ × 3 = **15(3x + 1)⁴**\n- y = (2x − 3)⁴ → dy/dx = **8(2x − 3)³**\n- y = √(x² + 5) = (x² + 5)^½ → dy/dx = ½(x² + 5)^(−½) × 2x = **x/√(x² + 5)**\n- y = 4/(1 − 2x) = 4(1 − 2x)⁻¹ → dy/dx = −4(1 − 2x)⁻² × (−2) = **8/(1 − 2x)²**\n\n**Increasing and decreasing:**\n- f is **increasing** where f′(x) > 0\n- f is **decreasing** where f′(x) < 0\n\nExample: f(x) = x³ − 12x, f′(x) = 3x² − 12. f′(x) < 0 when −2 < x < 2, so f is **decreasing for −2 < x < 2** and increasing for x < −2 and x > 2."
      },
      {
        "title": "Stationary points: nature by two methods",
        "body": "At a stationary point dy/dx = 0. To decide its nature:\n\n**Method 1, second derivative:** d²y/dx² > 0 minimum; < 0 maximum. If it equals 0, the test fails: use method 2.\n\n**Method 2, sign of the gradient** either side:\n\n| Left | At point | Right | Nature |\n|---|---|---|---|\n| + | 0 | − | maximum |\n| − | 0 | + | minimum |\n| + | 0 | + | point of inflection |\n\n**Example:** y = x³ − 3x².\ndy/dx = 3x² − 6x = 3x(x − 2) = 0 → x = 0 or x = 2.\nd²y/dx² = 6x − 6.\n- x = 0: d²y/dx² = −6 < 0 → **maximum (0, 0)**\n- x = 2: d²y/dx² = 6 > 0 → **minimum (2, −4)**\n\n**Example with the sign method:** y = x⁴. dy/dx = 4x³ = 0 at x = 0, and d²y/dx² = 0 there. Gradient is negative for x < 0 and positive for x > 0, so (0, 0) is a **minimum**."
      },
      {
        "title": "Connected rates of change",
        "body": "When quantities change with time t, link them with the chain rule:\n\n**dy/dt = dy/dx × dx/dt**\n\n**Example 1:** a circular ripple spreads on a lagoon. Its radius grows at 0.5 cm s⁻¹. How fast is the area growing when r = 10 cm?\nA = πr², so dA/dr = 2πr = 20π.\ndA/dt = 20π × 0.5 = **10π ≈ 31.4 cm² s⁻¹**.\n\n**Example 2:** air is pumped into a spherical balloon at 100 cm³ s⁻¹. How fast is the radius increasing when r = 5 cm?\nV = (4/3)πr³, dV/dr = 4πr² = 100π.\ndr/dt = dV/dt ÷ dV/dr = 100 ÷ 100π = **1/π ≈ 0.318 cm s⁻¹**.\n\n**Steps:**\n1. Write a formula linking the two quantities.\n2. Differentiate it.\n3. Write the chain rule with the rate you know and the rate you want.\n4. Substitute the value at the given moment only at the end."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: tangent and normal with the chain rule.** y = √(4x + 1) at x = 2.\n- y = √9 = 3, so the point is (2, 3).\n- dy/dx = ½(4x + 1)^(−½) × 4 = 2/√(4x + 1) = 2/3 at x = 2.\n- Tangent: y − 3 = ⅔(x − 2) → 3y − 9 = 2x − 4 → **3y = 2x + 5**.\n- Normal: gradient −3/2. y − 3 = −3/2 (x − 2) → 2y − 6 = −3x + 6 → **3x + 2y = 12**.\n\n**Example 2: stationary points using the chain rule.** y = x + 4/(x − 1).\n- y = x + 4(x − 1)⁻¹, so dy/dx = 1 − 4(x − 1)⁻² = 1 − 4/(x − 1)².\n- dy/dx = 0 → (x − 1)² = 4 → x − 1 = ±2 → x = 3 or x = −1.\n- y(3) = 3 + 2 = 5; y(−1) = −1 − 2 = −3.\n- d²y/dx² = 8/(x − 1)³. At x = 3: 1 > 0, **minimum (3, 5)**. At x = −1: −1 < 0, **maximum (−1, −3)**.\n- (The maximum is lower than the minimum because the curve has a break at x = 1.)\n\n**Example 3: water filling a cone.** For water of depth h cm in an inverted cone, V = (π/12)h³. Water flows in at 6 cm³ s⁻¹. Find the rate at which the depth rises when h = 4 cm.\n- dV/dh = (π/4)h² = 4π at h = 4.\n- dh/dt = dV/dt ÷ dV/dh = 6 ÷ 4π = **3/(2π) ≈ 0.477 cm s⁻¹**.\n- The depth rises more slowly as h grows, because the cone is wider higher up.\n\n**Example 4: an increasing function.** Show f(x) = x³ + 3x² + 3x − 5 is increasing for all x.\n- f′(x) = 3x² + 6x + 3 = 3(x + 1)².\n- A square is never negative, so f′(x) ≥ 0 for all x, and f′(x) = 0 only at x = −1.\n- So f is increasing everywhere, with a **stationary point of inflection** at (−1, −6)."
      },
      {
        "title": "Common mistakes",
        "body": "- **Forgetting to multiply by the derivative of the inside** in the chain rule: d/dx (3x + 1)⁵ is 15(3x + 1)⁴, not 5(3x + 1)⁴.\n- **Wrong sign with negative powers:** d/dx (1 − 2x)⁻¹ = (−1)(1 − 2x)⁻² × (−2) = +2(1 − 2x)⁻². Two negatives make a positive.\n- **Substituting the moment's value too early** in a rates question, before differentiating. Differentiate the general formula first.\n- **Inverting the chain rule fraction:** dr/dt = dV/dt ÷ dV/dr, not dV/dt × dV/dr.\n- **Calling every stationary point a turning point:** if the gradient keeps the same sign, it is a point of inflection.\n- **Missing units** in rates of change (cm s⁻¹, cm² s⁻¹, cm³ s⁻¹)."
      },
      {
        "title": "Exam tips",
        "body": "- In connected rates, write the chain rule in words with the units: (cm³ s⁻¹) = (cm³ per cm) × (cm s⁻¹). The units tell you whether to multiply or divide.\n- \"Determine the nature\" accepts either method; use the second derivative unless it is 0 or messy.\n- \"Show that f is an increasing function\" needs f′(x) > 0 (or ≥ 0) with a reason, such as a completed square.\n- Give exact answers in π where possible, then a decimal to 3 significant figures."
      }
    ],
    "facts": [
      {
        "name": "Chain rule",
        "note": "dy/dx = dy/du × du/dx; for (ax + b)ⁿ the derivative is an(ax + b)ⁿ⁻¹."
      },
      {
        "name": "Increasing / decreasing",
        "note": "Increasing where f′(x) > 0; decreasing where f′(x) < 0."
      },
      {
        "name": "Nature of stationary points",
        "note": "d²y/dx² > 0 minimum, < 0 maximum; if 0, check the sign of dy/dx either side."
      },
      {
        "name": "Connected rates",
        "note": "dy/dt = dy/dx × dx/dt."
      },
      {
        "name": "Root by the chain rule",
        "note": "d/dx √(ax + b) = a / (2√(ax + b))."
      },
      {
        "name": "Rates with division",
        "note": "dr/dt = dV/dt ÷ dV/dr."
      }
    ],
    "quiz": [
      {
        "q": "Differentiate (2x − 3)⁴.",
        "options": [
          "4(2x − 3)³",
          "8(2x − 3)³",
          "8(2x − 3)⁴",
          "2(2x − 3)³"
        ],
        "answer": 1,
        "why": "4(2x − 3)³ × 2 = 8(2x − 3)³ by the chain rule."
      },
      {
        "q": "For which x is f(x) = x² − 6x decreasing?",
        "options": [
          "x > 3",
          "x < 0",
          "x < 3",
          "x > 6"
        ],
        "answer": 2,
        "why": "f′(x) = 2x − 6 < 0 when x < 3."
      },
      {
        "q": "The side x of a square grows at 2 cm s⁻¹. How fast is the area growing when x = 5 cm?",
        "options": [
          "20 cm² s⁻¹",
          "10 cm² s⁻¹",
          "25 cm² s⁻¹",
          "4 cm² s⁻¹"
        ],
        "answer": 0,
        "why": "dA/dt = 2x × dx/dt = 10 × 2 = 20 cm² s⁻¹."
      },
      {
        "q": "Where are the stationary points of y = x³ − 3x²?",
        "options": [
          "x = 0 and x = 3",
          "x = 1 only",
          "x = −2 and x = 0",
          "x = 0 and x = 2"
        ],
        "answer": 3,
        "why": "3x² − 6x = 3x(x − 2) = 0 gives x = 0 or 2."
      },
      {
        "q": "Differentiate √(4x + 1).",
        "options": [
          "1/(2√(4x + 1))",
          "4√(4x + 1)",
          "2/√(4x + 1)",
          "2√(4x + 1)"
        ],
        "answer": 2,
        "why": "½(4x + 1)^(−½) × 4 = 2(4x + 1)^(−½)."
      },
      {
        "q": "Differentiate 1/(2x + 3)².",
        "options": [
          "−2/(2x + 3)³",
          "4/(2x + 3)³",
          "−1/(2x + 3)",
          "−4/(2x + 3)³"
        ],
        "answer": 3,
        "why": "(2x + 3)⁻² gives −2(2x + 3)⁻³ × 2 = −4(2x + 3)⁻³."
      },
      {
        "q": "At which x-values does y = x + 4/(x − 1) have stationary points?",
        "options": [
          "x = 3 and x = −1",
          "x = 1 only",
          "x = 2 and x = 0",
          "x = 5 and x = −3"
        ],
        "answer": 0,
        "why": "1 − 4/(x − 1)² = 0 gives (x − 1)² = 4, so x = 3 or −1."
      },
      {
        "q": "f′(x) = 3(x + 1)². Which statement about f is true?",
        "options": [
          "f is decreasing for all x",
          "f is increasing for all x",
          "f is decreasing for x < −1",
          "f has a maximum at x = −1"
        ],
        "answer": 1,
        "why": "f′(x) is never negative, so f never decreases; x = −1 is a point of inflection."
      },
      {
        "q": "V = (π/12)h³ and dV/dt = 6 cm³ s⁻¹. Find dh/dt when h = 4 cm.",
        "options": [
          "1.91 cm s⁻¹",
          "0.119 cm s⁻¹",
          "0.477 cm s⁻¹",
          "75.4 cm s⁻¹"
        ],
        "answer": 2,
        "why": "dV/dh = (π/4)h² = 4π, so dh/dt = 6 ÷ 4π ≈ 0.477 cm s⁻¹."
      },
      {
        "q": "The area of a circle grows at 12 cm² s⁻¹. How fast is the radius growing when r = 3 cm?",
        "options": [
          "6π cm s⁻¹",
          "4 cm s⁻¹",
          "π/2 cm s⁻¹",
          "2/π cm s⁻¹"
        ],
        "answer": 3,
        "why": "dA/dr = 2πr = 6π, so dr/dt = 12 ÷ 6π = 2/π cm s⁻¹."
      }
    ],
    "written": {
      "prompt": "A spherical balloon is being inflated so that its volume increases at a constant rate of 72π cm³ per second. (V = (4/3)πr³ and surface area S = 4πr².) (a) Find the rate at which the radius is increasing when r = 3 cm. (b) Find the rate at which the surface area is increasing at that moment.",
      "outline": "(a) dV/dr = 4πr² = 36π at r = 3. dr/dt = dV/dt ÷ dV/dr = 72π ÷ 36π = 2 cm s⁻¹. (b) dS/dr = 8πr = 24π; dS/dt = 24π × 2 = 48π ≈ 151 cm² s⁻¹. Chain rule stated in both parts."
    },
    "cards": [
      [
        "d/dx (ax + b)ⁿ",
        "an(ax + b)ⁿ⁻¹"
      ],
      [
        "Connected rates of change",
        "dy/dt = dy/dx × dx/dt"
      ],
      [
        "f is increasing when…",
        "f′(x) > 0"
      ],
      [
        "Gradient + then − around a stationary point",
        "Maximum."
      ],
      [
        "d/dx √(ax + b)",
        "a / (2√(ax + b))"
      ],
      [
        "dr/dt from dV/dt",
        "dr/dt = dV/dt ÷ dV/dr"
      ],
      [
        "Stationary point of inflection",
        "dy/dx = 0 but the gradient has the same sign on both sides."
      ],
      [
        "When does the second-derivative test fail?",
        "When d²y/dx² = 0: use the sign of dy/dx either side."
      ]
    ],
    "practice": [
      {
        "prompt": "The curve y = (2x − 5)⁴ is given. (a) Find dy/dx. (b) Find the gradient of the curve at x = 3. (c) Find the equation of the tangent at x = 3. (d) Find the equation of the normal at x = 3 in the form ax + by = c.",
        "outline": "(a) dy/dx = 4(2x − 5)³ × 2 = 8(2x − 5)³. (b) At x = 3: 8 × 1³ = 8. (c) y = 1⁴ = 1; y − 1 = 8(x − 3) → y = 8x − 23. (d) Gradient −⅛; y − 1 = −⅛(x − 3) → 8y − 8 = −x + 3 → x + 8y = 11. Marks: chain rule factor 2, point, tangent, perpendicular gradient, normal."
      },
      {
        "prompt": "A curve has equation y = 2x + 8/(x − 3), x ≠ 3. (a) Find dy/dx and d²y/dx². (b) Find the coordinates of the stationary points and determine their nature. (c) A point moves along the curve so that its x-coordinate increases at 0.5 units per second. Find the rate of change of its y-coordinate when x = 4.",
        "outline": "(a) dy/dx = 2 − 8(x − 3)⁻²; d²y/dx² = 16(x − 3)⁻³. (b) (x − 3)² = 4 → x = 5 or 1. y(5) = 10 + 4 = 14; y(1) = 2 − 4 = −2. At x = 5: 16/8 = 2 > 0, minimum (5, 14). At x = 1: 16/(−8) = −2 < 0, maximum (1, −2). (c) At x = 4: dy/dx = 2 − 8 = −6; dy/dt = dy/dx × dx/dt = −6 × 0.5 = −3 units per second (y decreasing). Marks: chain rule derivatives, solving, both points and natures, connected rate."
      }
    ]
  },
  {
    "id": "integration",
    "grade": 12,
    "title": "Integration",
    "summary": "Integration as the reverse of differentiation, definite integrals and areas under curves.",
    "sections": [
      {
        "title": "Indefinite integrals",
        "body": "Integration **reverses differentiation**.\n\n**∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + c** (for n ≠ −1)\n\nAdd one to the power, divide by the new power, and add the **constant of integration c**.\n\n- ∫ 6x² dx = 2x³ + c\n- ∫ (4x − 3) dx = 2x² − 3x + c\n- ∫ x^(−2) dx = −x^(−1) + c\n\nIf you know a point on the curve, substitute it to find c.\n\n**Rewrite first**, exactly as for differentiation: expand brackets and split fractions into powers of x.\n- ∫ (x + 2)² dx = ∫ (x² + 4x + 4) dx = x³/3 + 2x² + 4x + c\n- ∫ (3√x − 2/x²) dx = ∫ (3x^½ − 2x⁻²) dx = **2x^(3/2) + 2/x + c**\n\n**Linear brackets (reverse chain rule):**\n\n**∫ (ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ / [a(n + 1)] + c**, for n ≠ −1.\n\n- ∫ (2x + 1)⁵ dx = (2x + 1)⁶ / 12 + c\n- ∫ 1/(3x − 2)² dx = ∫ (3x − 2)⁻² dx = −(3x − 2)⁻¹ / 3 + c = **−1/[3(3x − 2)] + c**\n\nCheck any integral by differentiating your answer: you should get back the function you started with.\n\n**Finding the equation of a curve:** if dy/dx = 6x² − 4x + 1 and the curve passes through (1, 5), then y = 2x³ − 2x² + x + c and 5 = 2 − 2 + 1 + c, so c = 4 and **y = 2x³ − 2x² + x + 4**."
      },
      {
        "title": "Definite integrals and area",
        "body": "A **definite integral** has limits:\n\n**∫ₐᵇ f(x) dx = F(b) − F(a)**\n\nIt gives the **area between the curve and the x-axis** from x = a to x = b.\n\n∫₁³ 2x dx = [x²]₁³ = 9 − 1 = **8**\n\nArea **below** the x-axis gives a **negative** value: find each region separately and add their sizes.\n\nArea between two curves: ∫ (upper − lower) dx.\n\n**Example (area below the axis):** y = x² − 4x between x = 0 and x = 4.\n∫₀⁴ (x² − 4x) dx = [x³/3 − 2x²]₀⁴ = 64/3 − 32 = −32/3. The region is below the axis, so the **area is 32/3**.\n\nIf a region crosses the axis, find where (solve y = 0), integrate each part separately and **add the sizes**. Integrating straight across would let the parts cancel.\n\n**Area between a curve and a line:** find where they meet, then integrate (upper − lower) between those x-values. You do not need to worry about the axis: the subtraction handles it.\n\n**Area against the y-axis:** ∫ x dy, with x written in terms of y and limits as y-values."
      },
      {
        "title": "Volumes of revolution and improper integrals",
        "body": "When the region under y = f(x) from x = a to x = b is rotated **360° about the x-axis**, it sweeps out a solid. Each thin slice is a disc of radius y and thickness δx, with volume πy²δx. Adding them:\n\n**V = π ∫ₐᵇ y² dx**\n\nRotation **about the y-axis**: **V = π ∫ x² dy**, with limits in y.\n\n**Example:** the region under y = x² + 1 from x = 0 to x = 1, rotated about the x-axis.\nV = π ∫₀¹ (x² + 1)² dx = π ∫₀¹ (x⁴ + 2x² + 1) dx = π[x⁵/5 + 2x³/3 + x]₀¹ = π(1/5 + 2/3 + 1) = **28π/15**.\n\nSquare **y**, not the integral, and expand before integrating.\n\n**Volume between two curves** rotated about the x-axis: π ∫ (y₁² − y₂²) dx, the outer volume minus the inner one (like a washer).\n\n**Improper integrals.** If one limit is infinite, or the function is undefined at a limit, replace that limit by a letter and see what happens as it tends to its value.\n- ∫₁^∞ 1/x² dx = lim [−1/x]₁ᵗ = lim (1 − 1/t) = **1**, because 1/t → 0. The area is finite even though the region goes on for ever.\n- ∫₁^∞ 1/√x dx = lim [2√x]₁ᵗ grows without limit, so it has **no finite value**."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: a definite integral with roots and fractions.** Evaluate ∫₁⁴ (3√x − 2/x²) dx.\n- Integrate: [2x^(3/2) + 2/x]₁⁴.\n- At 4: 2 × 8 + 0.5 = 16.5. At 1: 2 + 2 = 4.\n- Answer: **12.5**.\n\n**Example 2: area between a curve and a line.** y = 8 − x² and y = x + 2.\n- Meet: 8 − x² = x + 2 → x² + x − 6 = 0 → x = −3 or x = 2.\n- Between them the curve is above the line, so area = ∫₋₃² (8 − x² − x − 2) dx = ∫₋₃² (6 − x − x²) dx.\n- [6x − x²/2 − x³/3]: at 2, 12 − 2 − 8/3 = 22/3; at −3, −18 − 9/2 + 9 = −27/2.\n- Area = 22/3 + 27/2 = 44/6 + 81/6 = **125/6 ≈ 20.8 square units**.\n\n**Example 3: volume of revolution.** The region under y = √(2x + 1) from x = 0 to x = 4 is rotated 360° about the x-axis.\n- y² = 2x + 1.\n- V = π ∫₀⁴ (2x + 1) dx = π[x² + x]₀⁴ = π(16 + 4) = **20π**.\n\n**Example 4: reverse chain rule.** Evaluate ∫₀¹ (2x + 1)³ dx.\n- [(2x + 1)⁴ / 8]₀¹ = (81 − 1)/8 = **10**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Forgetting + c** on an indefinite integral, or adding it to a definite one.\n- **Integrating x⁻¹ with the power rule:** ∫ 1/x dx is not x⁰/0. (It needs logarithms, which come in Pure 3.)\n- **Forgetting to divide by a** in ∫ (ax + b)ⁿ dx.\n- **Letting areas cancel** when a region crosses the x-axis.\n- **Writing π ∫ y dx** for a volume: the y must be squared.\n- **Subtracting limits the wrong way:** always F(upper) − F(lower)."
      },
      {
        "title": "Exam tips",
        "body": "- Sketch the region first: it shows which curve is on top and whether any part lies below the axis.\n- Leave volumes in terms of π unless decimals are asked for.\n- Write the integral with its limits before you integrate; it earns a method mark even if the arithmetic slips.\n- Use the calculator to check a definite integral numerically, but show the working in full."
      }
    ],
    "facts": [
      {
        "name": "Integral of xⁿ",
        "note": "xⁿ⁺¹/(n + 1) + c, for n ≠ −1."
      },
      {
        "name": "Definite integral",
        "note": "F(b) − F(a), the signed area under the curve."
      },
      {
        "name": "Constant of integration",
        "note": "+ c on every indefinite integral."
      },
      {
        "name": "Linear bracket",
        "note": "∫ (ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ / [a(n + 1)] + c, n ≠ −1."
      },
      {
        "name": "Volume of revolution",
        "note": "About the x-axis: V = π∫y² dx. About the y-axis: V = π∫x² dy."
      },
      {
        "name": "Improper integral",
        "note": "Replace the infinite (or undefined) limit by a letter and find the limit; e.g. ∫₁^∞ x⁻² dx = 1."
      }
    ],
    "quiz": [
      {
        "q": "∫ 3x² dx =",
        "options": [
          "6x + c",
          "x³ + c",
          "3x³ + c",
          "x² + c"
        ],
        "answer": 1,
        "why": "3x³/3 = x³."
      },
      {
        "q": "∫₀² x dx =",
        "options": [
          "1",
          "2",
          "4",
          "0"
        ],
        "answer": 1,
        "why": "[x²/2]₀² = 2."
      },
      {
        "q": "Why add c?",
        "options": [
          "Habit",
          "Constants vanish when differentiated",
          "To make it bigger",
          "For definite integrals only"
        ],
        "answer": 1,
        "why": "Any constant differentiates to zero."
      },
      {
        "q": "∫ 5 dx =",
        "options": [
          "5 + c",
          "5x + c",
          "0",
          "x⁵ + c"
        ],
        "answer": 1,
        "why": "5 = 5x⁰ → 5x."
      },
      {
        "q": "Find ∫ (2x + 1)⁵ dx.",
        "options": [
          "(2x + 1)⁶/12 + c",
          "(2x + 1)⁶/6 + c",
          "10(2x + 1)⁴ + c",
          "(2x + 1)⁶/2 + c"
        ],
        "answer": 0,
        "why": "Raise the power to 6 and divide by 6 × 2 = 12, the new power times the coefficient of x."
      },
      {
        "q": "Evaluate ∫₁⁴ (3√x − 2/x²) dx.",
        "options": [
          "14",
          "12.5",
          "11",
          "16.5"
        ],
        "answer": 1,
        "why": "[2x^(3/2) + 2/x] from 1 to 4 = 16.5 − 4 = 12.5."
      },
      {
        "q": "Which formula gives the volume when y = f(x) is rotated 360° about the x-axis?",
        "options": [
          "π∫y dx",
          "2π∫y dx",
          "π∫y² dx",
          "π∫x² dx"
        ],
        "answer": 2,
        "why": "Each slice is a disc of area πy², so V = π∫y² dx."
      },
      {
        "q": "A curve has dy/dx = 2x and passes through (1, 5). Find its equation.",
        "options": [
          "y = x² + 5",
          "y = 2x² + 3",
          "y = x² − 4",
          "y = x² + 4"
        ],
        "answer": 3,
        "why": "y = x² + c and 5 = 1 + c, so c = 4."
      },
      {
        "q": "Evaluate ∫₁^∞ 1/x² dx.",
        "options": [
          "1",
          "It has no finite value",
          "0",
          "−1"
        ],
        "answer": 0,
        "why": "[−1/x] from 1 to t is 1 − 1/t, which tends to 1 as t grows."
      },
      {
        "q": "What is the area between y = x² − 4x and the x-axis?",
        "options": [
          "−32/3",
          "32/3",
          "64/3",
          "16"
        ],
        "answer": 1,
        "why": "The integral from 0 to 4 is −32/3; the region is below the axis, so the area is 32/3."
      }
    ],
    "written": {
      "prompt": "Find the area enclosed between the curve y = 4x − x² and the x-axis. Show all your working.",
      "outline": "Roots: x(4 − x) = 0 → x = 0, 4. ∫₀⁴ (4x − x²) dx = [2x² − x³/3]₀⁴ = 32 − 64/3 = 32/3 ≈ 10.67 square units."
    },
    "cards": [
      [
        "∫ xⁿ dx",
        "xⁿ⁺¹/(n + 1) + c"
      ],
      [
        "Area between two curves",
        "∫ (upper − lower) dx"
      ],
      [
        "A definite integral below the axis is ...",
        "Negative."
      ],
      [
        "∫ (ax + b)ⁿ dx",
        "(ax + b)ⁿ⁺¹ / [a(n + 1)] + c"
      ],
      [
        "Volume about the x-axis",
        "π∫y² dx"
      ],
      [
        "Region crosses the x-axis: what do you do?",
        "Integrate each part separately and add the sizes."
      ],
      [
        "How to check an integral",
        "Differentiate your answer."
      ]
    ],
    "practice": [
      {
        "prompt": "(a) Find ∫ (4x³ − 6/x³) dx. (b) A curve has gradient function dy/dx = 4x³ − 6/x³ and passes through (1, 2). Find its equation. (c) Evaluate ∫₁² (4x³ − 6/x³) dx.",
        "outline": "(a) ∫ (4x³ − 6x⁻³) dx = x⁴ + 3x⁻² + c = x⁴ + 3/x² + c. (b) 2 = 1 + 3 + c → c = −2; y = x⁴ + 3/x² − 2. (c) [x⁴ + 3/x²]₁² = (16 + 0.75) − (1 + 3) = 12.75. Marks: rewriting with negative power, each term, + c, finding c, limits substituted correctly."
      },
      {
        "prompt": "(a) Find the area of the region enclosed by the curve y = 8 − x² and the line y = x + 2. (b) The region bounded by y = √(2x + 1), the x-axis and the lines x = 0 and x = 4 is rotated through 360° about the x-axis. Find the exact volume of the solid formed.",
        "outline": "(a) 8 − x² = x + 2 → x² + x − 6 = 0 → x = −3, 2. Area = ∫₋₃² (6 − x − x²) dx = [6x − x²/2 − x³/3] = 22/3 − (−27/2) = 125/6 ≈ 20.8. (b) V = π∫₀⁴ (2x + 1) dx = π[x² + x]₀⁴ = 20π. Marks: limits from solving, upper minus lower, integration, substitution; y² = 2x + 1, integration, exact answer in π."
      }
    ]
  },
  {
    "id": "series-as",
    "grade": 12,
    "title": "Arithmetic and geometric progressions",
    "summary": "The nth term and sum of arithmetic and geometric progressions, and the sum to infinity of a convergent geometric progression.",
    "sections": [
      {
        "title": "Arithmetic progressions",
        "body": "An **arithmetic progression (AP)** adds the same **common difference d** each time.\n\n- nth term: **uₙ = a + (n − 1)d**\n- sum of n terms: **Sₙ = n/2 [2a + (n − 1)d]** = n/2 (first + last)\n\n**Example:** 5, 8, 11, …\na = 5, d = 3.\nu₂₀ = 5 + 19 × 3 = **62**.\nS₂₀ = 10 × (10 + 57) = **670**.\n\n**Mauritian example:** Leena saves Rs 500 in January and Rs 100 more each month than the month before. In a year she saves\nS₁₂ = 6 × [1000 + 11 × 100] = 6 × 2100 = **Rs 12 600**.\n\n**Solving for a and d:** when two facts are given (for example, a term and a sum), write two equations and solve them simultaneously.\n\nThe sum of the first n whole numbers is n(n + 1)/2: an AP with a = 1 and d = 1."
      },
      {
        "title": "Geometric progressions",
        "body": "A **geometric progression (GP)** multiplies by the same **common ratio r** each time.\n\n- nth term: **uₙ = arⁿ⁻¹**\n- sum of n terms: **Sₙ = a(1 − rⁿ)/(1 − r)** (or a(rⁿ − 1)/(r − 1) when r > 1)\n\n**Example:** 3, 6, 12, …\na = 3, r = 2. u₈ = 3 × 2⁷ = 384. S₈ = 3(2⁸ − 1)/(2 − 1) = **765**.\n\n**Sum to infinity:** if **|r| < 1** the terms shrink and the sum approaches a limit:\n\n**S∞ = a/(1 − r)**\n\nExample: 81 + 27 + 9 + … has r = ⅓, so S∞ = 81 ÷ ⅔ = **121.5**.\n\nIf |r| ≥ 1, the GP **diverges** and has no sum to infinity.\n\n**AP or GP?** Check differences (constant → AP) and ratios (constant → GP).\n\n**Using logarithms:** to find the first term that exceeds a value, solve an inequality like 2ⁿ > 1000 by trial or logarithms: n = 10."
      },
      {
        "title": "More techniques",
        "body": "**Terms from a sum formula.** If Sₙ is given, then **uₙ = Sₙ − Sₙ₋₁**. For Sₙ = n² + 3n: u₁₀ = 130 − 108 = 22.\n\n**Counting terms.** For the multiples of 7 from 7 to 196, n = 196 ÷ 7 = 28. In general, for an AP, use uₙ = a + (n − 1)d to solve for n.\n\n**Unknown r from two terms of a GP.** If u₂ = 12 and u₅ = 40.5, then ar⁴ ÷ ar = r³ = 3.375, so r = 1.5 and a = 8.\n\n**Convergence.** A GP has a sum to infinity only when **−1 < r < 1**. Questions often ask for the range of x for which a GP in x converges: for 1 + 2x + 4x² + …, r = 2x, so −1 < 2x < 1, i.e. **−½ < x < ½**.\n\n**AP and GP together.** If terms of one progression are terms of another, write each in terms of a, d or r and set up an equation. For three terms p, q, s of a GP, **q² = ps** (the middle term squared equals the product of its neighbours).\n\n**Real-life models:**\n- equal increases each time (extra Rs 100 per month): **AP**\n- the same percentage change each time (a 10% increase, or a ball rebounding to 60%): **GP**"
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: sum of multiples.** Find the sum of all the multiples of 7 between 1 and 200.\n- First 7, last 196, n = 28.\n- S = 28/2 × (7 + 196) = 14 × 203 = **2842**.\n\n**Example 2: a GP from two terms.** The second term is 12 and the fifth is 40.5. Find S₆.\n- r³ = 40.5 ÷ 12 = 3.375, so r = 1.5 and a = 12 ÷ 1.5 = 8.\n- S₆ = 8(1.5⁶ − 1)/(1.5 − 1) = 16 × (11.390625 − 1) = **166.25**.\n\n**Example 3: the first sum to pass a target.** For 3 + 6 + 12 + …, find the least n with Sₙ > 1000.\n- Sₙ = 3(2ⁿ − 1) > 1000 → 2ⁿ > 334.3.\n- 2⁸ = 256 is too small and 2⁹ = 512 works, so **n = 9**.\n\n**Example 4: AP terms forming a GP.** The 1st, 3rd and 9th terms of an AP (d ≠ 0) are the first three terms of a GP. Find r.\n- AP terms: a, a + 2d, a + 8d. For a GP: (a + 2d)² = a(a + 8d).\n- a² + 4ad + 4d² = a² + 8ad → 4d² = 4ad → d = a.\n- Terms a, 3a, 9a, so **r = 3**.\n\n**Example 5: a bouncing ball.** A ball dropped from 2 m rebounds to 60% of its previous height each time. Find the total distance it travels.\n- Down 2 m, then each rebound goes up and down: 2 × (1.2 + 0.72 + …).\n- S∞ of the rebounds = 1.2 ÷ (1 − 0.6) = 3.\n- Total = 2 + 2 × 3 = **8 m**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Using n instead of n − 1** in the nth-term formulas: the 20th term of an AP is a + 19d.\n- **Using S∞ when |r| ≥ 1**, where the series has no sum to infinity.\n- **Mixing up uₙ and Sₙ:** read whether the question asks for a term or a total.\n- **Taking a negative or wrong root** for r: r³ = −8 gives r = −2, but r² = 9 gives r = ±3, and both may need checking.\n- **Rounding n down** in \"least n\" questions: n must be the first whole number that works.\n- **Counting the first drop twice** (or not at all) in bouncing-ball questions."
      },
      {
        "title": "Exam tips",
        "body": "- Write down a, d (or r) and n clearly before substituting into a formula.\n- For \"show that the series converges\", state |r| < 1 with the value of r.\n- In inequality questions, test the whole numbers either side of your answer.\n- Check a found AP or GP by writing out its first few terms."
      }
    ],
    "facts": [
      {
        "name": "AP nth term and sum",
        "note": "uₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d]."
      },
      {
        "name": "GP nth term",
        "note": "uₙ = arⁿ⁻¹."
      },
      {
        "name": "GP sum",
        "note": "Sₙ = a(1 − rⁿ)/(1 − r)."
      },
      {
        "name": "Sum to infinity",
        "note": "S∞ = a/(1 − r), only when |r| < 1."
      },
      {
        "name": "Term from sums",
        "note": "uₙ = Sₙ − Sₙ₋₁."
      },
      {
        "name": "Three terms in a GP",
        "note": "If p, q, s are consecutive GP terms, q² = ps."
      }
    ],
    "quiz": [
      {
        "q": "The 15th term of 4, 7, 10, … is:",
        "options": [
          "49",
          "46",
          "45",
          "43"
        ],
        "answer": 1,
        "why": "4 + 14 × 3 = 46."
      },
      {
        "q": "Sum to infinity of 12 + 6 + 3 + …?",
        "options": [
          "21",
          "36",
          "24",
          "18"
        ],
        "answer": 2,
        "why": "a = 12, r = ½: 12 ÷ ½ = 24."
      },
      {
        "q": "A GP has first term 2 and ratio 3. Its 5th term is:",
        "options": [
          "162",
          "486",
          "54",
          "30"
        ],
        "answer": 0,
        "why": "2 × 3⁴ = 2 × 81 = 162."
      },
      {
        "q": "Sum of the first 10 terms of the AP with a = 1, d = 2?",
        "options": [
          "19",
          "55",
          "110",
          "100"
        ],
        "answer": 3,
        "why": "5 × (2 + 18) = 100 (the first 10 odd numbers)."
      },
      {
        "q": "What is the sum of all the multiples of 7 between 1 and 200?",
        "options": [
          "2800",
          "3045",
          "2842",
          "1421"
        ],
        "answer": 2,
        "why": "28 terms from 7 to 196: 14 × (7 + 196) = 2842."
      },
      {
        "q": "A GP has second term 12 and fifth term 40.5. What is its common ratio?",
        "options": [
          "3.375",
          "2",
          "0.5",
          "1.5"
        ],
        "answer": 3,
        "why": "r³ = 40.5 ÷ 12 = 3.375, so r = 1.5."
      },
      {
        "q": "What is the least n for which 3 + 6 + 12 + … to n terms exceeds 1000?",
        "options": [
          "9",
          "8",
          "10",
          "333"
        ],
        "answer": 0,
        "why": "3(2ⁿ − 1) > 1000 needs 2ⁿ > 334.3; 2⁸ = 256 is too small, 2⁹ = 512 works."
      },
      {
        "q": "A ball dropped from 2 m rebounds to 60% of its previous height each time. Total distance travelled?",
        "options": [
          "5 m",
          "8 m",
          "6 m",
          "10 m"
        ],
        "answer": 1,
        "why": "2 + 2 × 1.2/(1 − 0.6) = 2 + 6 = 8 m."
      },
      {
        "q": "For which values of r does a GP have a sum to infinity?",
        "options": [
          "r > 1",
          "r ≥ 0",
          "−1 < r < 1",
          "Any r ≠ 0"
        ],
        "answer": 2,
        "why": "The terms only shrink towards zero when |r| < 1."
      },
      {
        "q": "The sum of the first n terms of a series is Sₙ = n² + 3n. Find the 10th term.",
        "options": [
          "130",
          "13",
          "108",
          "22"
        ],
        "answer": 3,
        "why": "u₁₀ = S₁₀ − S₉ = 130 − 108 = 22."
      }
    ],
    "written": {
      "prompt": "(a) The third term of an arithmetic progression is 11 and the sum of the first 10 terms is 185. Find the first term, the common difference and the 20th term. (b) A geometric progression has first term 8 and sum to infinity 32. Find the common ratio.",
      "outline": "(a) a + 2d = 11; 5(2a + 9d) = 185 → 2a + 9d = 37. Substitute a = 11 − 2d: 22 + 5d = 37 → d = 3, a = 5. u₂₀ = 5 + 19 × 3 = 62. (b) 8/(1 − r) = 32 → 1 − r = ¼ → r = ¾ (|r| < 1 so valid)."
    },
    "cards": [
      [
        "AP nth term",
        "a + (n − 1)d"
      ],
      [
        "GP nth term",
        "arⁿ⁻¹"
      ],
      [
        "Sum to infinity of a GP",
        "a/(1 − r), when |r| < 1"
      ],
      [
        "Sum of an AP using first and last terms",
        "n/2 × (first + last)"
      ],
      [
        "uₙ from the sum formula",
        "uₙ = Sₙ − Sₙ₋₁"
      ],
      [
        "Condition for the GP 1 + 2x + 4x² + … to converge",
        "|2x| < 1, so −½ < x < ½."
      ],
      [
        "Equal increases each time: AP or GP?",
        "AP (constant difference)."
      ],
      [
        "Same percentage change each time: AP or GP?",
        "GP (constant ratio)."
      ]
    ],
    "practice": [
      {
        "prompt": "An arithmetic progression has first term 3 and last term 87, and the sum of all its terms is 675. Find the number of terms and the common difference.",
        "outline": "n/2 × (3 + 87) = 675 → 45n = 675 → n = 15. 87 = 3 + 14d → d = 6. Marks: sum formula with first and last terms, n, nth-term formula, d."
      },
      {
        "prompt": "Anisha and Kevin start training for a run along the coast. Both run 2 km on day 1. Anisha increases her distance by 0.5 km each day; Kevin increases his by 10% each day. (a) On which day does Anisha first run more than 10 km? (b) Find the total distance Anisha runs in the first 18 days. (c) Find the total distance Kevin runs in the first 18 days, to 1 decimal place. (d) On which day does Kevin first run more than 10 km?",
        "outline": "(a) 2 + (n − 1)0.5 > 10 → n − 1 > 16 → n = 18 (day 17 is exactly 10 km). (b) S₁₈ = 9 × (4 + 17 × 0.5) = 9 × 12.5 = 112.5 km. (c) GP, a = 2, r = 1.1: S₁₈ = 2(1.1¹⁸ − 1)/0.1 = 20 × (5.5599 − 1) ≈ 91.2 km. (d) 2 × 1.1ⁿ⁻¹ > 10 → 1.1ⁿ⁻¹ > 5 → n − 1 > 16.9 → n − 1 = 17, so day 18 (day 17 gives 9.19 km, day 18 gives 10.11 km). Marks: AP model, strict inequality, AP sum, GP sum, trial or logarithms for n."
      }
    ]
  },
  {
    "id": "statistics-as",
    "grade": 12,
    "title": "Representation of data and permutations",
    "summary": "Displaying and summarising data with histograms, box plots, mean and standard deviation, and counting arrangements and selections.",
    "sections": [
      {
        "title": "Representing data",
        "body": "**Histograms** with unequal class widths plot **frequency density** on the vertical axis:\n\n**frequency density = frequency ÷ class width**\n\nThe **area** of each bar is proportional to its frequency. A class 10–20 with frequency 30 has density **3**.\n\n**Cumulative frequency graphs** are plotted at the **upper class boundary**; read the median at n/2, quartiles at n/4 and 3n/4.\n\n**Box-and-whisker plots** show minimum, Q₁, median, Q₃, maximum. The **interquartile range (IQR) = Q₃ − Q₁**. A common rule marks as an outlier any value more than 1.5 × IQR beyond a quartile.\n\n**Stem-and-leaf diagrams** keep the raw data and need a **key** (e.g. 4 | 7 means 47). Back-to-back versions compare two groups.\n\n**Choosing a measure:** the median and IQR resist outliers; the mean and standard deviation use every value."
      },
      {
        "title": "Mean, variance and standard deviation",
        "body": "**Mean** x̄ = Σx / n.\n\n**Variance** σ² = Σx²/n − x̄²; the **standard deviation** σ is its square root.\n\n**Example:** 2, 4, 4, 5, 10.\nΣx = 25, x̄ = 5. Σx² = 4 + 16 + 16 + 25 + 100 = 161.\nσ² = 161/5 − 25 = 7.2, σ = **2.68**.\n\nFor a frequency table use Σfx and Σfx² with n = Σf.\n\n**Coded data:** if you are given sums for (x − b), the mean shifts back but the spread does not.\nn = 10, Σ(x − 50) = 30, Σ(x − 50)² = 690.\nMean of (x − 50) = 3, so **x̄ = 53**.\nVariance = 690/10 − 3² = **60** (same for x and x − 50).\n\nAdding a constant to every value changes the mean but **not** the standard deviation; multiplying every value by k multiplies both by k.\n\n**Grouped data.** When only classes are known, use the **class midpoints** as x to **estimate** the mean and standard deviation. The answers are estimates because the actual values inside each class are unknown.\n\n**Estimating the median from grouped data:** find the class containing the (n/2)th value and use **linear interpolation** inside it, or read it from a cumulative frequency graph."
      },
      {
        "title": "Permutations and combinations",
        "body": "- n different objects in a row: **n!** ways.\n- With repeats: divide by the factorial of each repeat. LAGOON has 6 letters with two Os: 6!/2! = **360**.\n- **Permutations** (order matters), choosing r from n: ⁿPᵣ = n!/(n − r)!\n- **Combinations** (order does not matter): ⁿCᵣ = n!/(r!(n − r)!)\n\n**Examples:**\n- Arrange the letters of MAURITIUS: 9 letters with two Us and two Is: 9!/(2! × 2!) = **90 720**.\n- Choose a committee of 3 from 8 people: ⁸C₃ = **56**.\n- 5 people in a row with Priya and Ravi together: treat the pair as one item: 4! × 2! = **48**.\n- ...and with Priya and Ravi **apart**: 5! − 48 = **72**.\n\n**At least one:** often easier as total minus the cases with none.\n\nAsk first: does order matter (permutation) or not (combination)?"
      },
      {
        "title": "Restrictions and probability with counting",
        "body": "**Items together:** glue them into one block, arrange the blocks, then multiply by the arrangements **inside** the block.\n\n**Items apart:** total arrangements − arrangements with them together. (Or arrange the others first and slot the separated items into the gaps.)\n\n**Fixed positions:** place the restricted items first (for example a letter that must go at the start), then arrange the rest.\n\n**Digits and numbers:** deal with the restricted place first. For even numbers, fill the units digit first; for numbers over 5000, fill the thousands digit first.\n\n**\"At least\" in selections:** either add the separate cases (2 women, 3 women, …) or use total − the cases you do not want. Both should give the same answer, which is a useful check.\n\n**Probability from counting:** when all outcomes are equally likely,\n\n**P(event) = number of favourable arrangements ÷ total number of arrangements**\n\n**Repeated letters** still divide out: the letters of SUGARCANE (9 letters, two As) can be arranged in 9!/2! = 181 440 ways."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: grouped data.** Journey times of 40 students:\n\n| Time (min) | 0–10 | 10–20 | 20–40 | 40–60 |\n|---|---|---|---|---|\n| Frequency | 5 | 12 | 18 | 5 |\n| Midpoint x | 5 | 15 | 30 | 50 |\n| Frequency density | 0.5 | 1.2 | 0.9 | 0.25 |\n\n- Σfx = 25 + 180 + 540 + 250 = 995, so the estimated mean = 995 ÷ 40 = **24.9 min**.\n- Σfx² = 125 + 2700 + 16 200 + 12 500 = 31 525.\n- Variance = 31 525/40 − 24.875² = 788.1 − 618.8 = 169.4; standard deviation ≈ **13.0 min**.\n- In a histogram the 10–20 bar is the tallest (density 1.2), even though 20–40 has the larger frequency.\n\n**Example 2: vowels together.** In how many arrangements of SUGARCANE are the four vowels (U, A, A, E) together?\n- Treat the vowels as one block: 5 consonants + 1 block = 6 items, 6! = 720.\n- Inside the block: 4!/2! = 12 (two As).\n- Total: 720 × 12 = **8640**. Probability = 8640 ÷ 181 440 = **1/21**.\n\n**Example 3: \"at least\".** A committee of 5 is chosen from 6 men and 4 women. How many committees have at least 2 women?\n- Total ¹⁰C₅ = 252. No women: ⁶C₅ = 6. One woman: ⁴C₁ × ⁶C₄ = 60.\n- 252 − 6 − 60 = **186**. Check: 2W 6 × 20 = 120, 3W 4 × 15 = 60, 4W 1 × 6 = 6; total 186 ✓.\n\n**Example 4: digits.** How many 4-digit even numbers can be made from 1–7 without repetition?\n- Units digit: 2, 4 or 6 (3 ways). Then 6 × 5 × 4 for the other places.\n- 3 × 120 = **360**."
      },
      {
        "title": "Common mistakes",
        "body": "- **Plotting frequency instead of frequency density** for unequal class widths.\n- **Using class boundaries instead of midpoints** to estimate a mean.\n- **Forgetting to square-root** the variance to get the standard deviation (or squaring σ twice).\n- **Using permutations when order does not matter**, for example for a committee.\n- **Forgetting the arrangements inside a block** in \"together\" questions.\n- **Ignoring repeated letters**, which makes the count too large.\n\n**Exam tips**\n\n- Write the formula you use (Σfx²/Σf − x̄²) and the totals; method marks are given for them.\n- Keep the mean unrounded when you use it to find a variance.\n- When comparing two data sets, comment on **one measure of centre and one of spread**, in context (\"Group A's times were longer on average and more varied\").\n- Read counting questions twice: is it a selection or an arrangement, and are items distinct or repeated?"
      }
    ],
    "facts": [
      {
        "name": "Frequency density",
        "note": "Frequency ÷ class width; histogram bar area is proportional to frequency."
      },
      {
        "name": "Variance",
        "note": "σ² = Σx²/n − x̄²; standard deviation σ = √variance."
      },
      {
        "name": "Arrangements with repeats",
        "note": "n! divided by the factorial of each repeated group."
      },
      {
        "name": "Permutations and combinations",
        "note": "ⁿPᵣ = n!/(n − r)! (order matters); ⁿCᵣ = n!/(r!(n − r)!) (order does not matter)."
      },
      {
        "name": "IQR and outliers",
        "note": "IQR = Q₃ − Q₁; an outlier is often taken as more than 1.5 × IQR beyond a quartile."
      },
      {
        "name": "Grouped data mean",
        "note": "Estimate x̄ = Σfx / Σf using class midpoints."
      },
      {
        "name": "Together and apart",
        "note": "Together: treat as one block, then multiply by internal arrangements. Apart: total − together."
      }
    ],
    "quiz": [
      {
        "q": "A class 10–20 has frequency 30. What is its frequency density?",
        "options": [
          "30",
          "3",
          "300",
          "1.5"
        ],
        "answer": 1,
        "why": "30 ÷ 10 = 3."
      },
      {
        "q": "How many arrangements are there of the letters of LAGOON?",
        "options": [
          "720",
          "120",
          "360",
          "180"
        ],
        "answer": 2,
        "why": "6!/2! = 720/2 = 360, dividing by 2! for the two Os."
      },
      {
        "q": "In how many ways can 2 people be chosen from 7?",
        "options": [
          "42",
          "14",
          "49",
          "21"
        ],
        "answer": 3,
        "why": "⁷C₂ = 7 × 6 / 2 = 21; order does not matter."
      },
      {
        "q": "Find the variance of 3, 5, 7 (to 2 d.p.).",
        "options": [
          "2.67",
          "1.63",
          "8.00",
          "4.00"
        ],
        "answer": 0,
        "why": "Σx² = 83, so 83/3 − 5² = 8/3 ≈ 2.67."
      },
      {
        "q": "To estimate the mean from grouped data, x is taken as the…",
        "options": [
          "class midpoint",
          "upper class boundary",
          "class width",
          "frequency density"
        ],
        "answer": 0,
        "why": "The midpoint is the best single estimate of the values in each class."
      },
      {
        "q": "A committee of 5 is chosen from 6 men and 4 women. How many committees have at least 2 women?",
        "options": [
          "252",
          "186",
          "120",
          "66"
        ],
        "answer": 1,
        "why": "252 total − 6 with no women − 60 with one woman = 186."
      },
      {
        "q": "How many 4-digit even numbers can be made from the digits 1 to 7 with no digit repeated?",
        "options": [
          "840",
          "420",
          "360",
          "180"
        ],
        "answer": 2,
        "why": "3 choices for the even units digit, then 6 × 5 × 4 for the rest: 360."
      },
      {
        "q": "A box plot has Q₁ = 20 and Q₃ = 32. Above which value is a data point an outlier (1.5 × IQR rule)?",
        "options": [
          "44",
          "62",
          "38",
          "50"
        ],
        "answer": 3,
        "why": "IQR = 12, and 32 + 1.5 × 12 = 50."
      },
      {
        "q": "Every value in a data set is multiplied by 3. The standard deviation was 2. What is it now?",
        "options": [
          "6",
          "2",
          "18",
          "5"
        ],
        "answer": 0,
        "why": "Multiplying every value by k multiplies the standard deviation by k."
      },
      {
        "q": "In how many ways can first, second and third prizes go to 3 of 8 runners?",
        "options": [
          "56",
          "336",
          "512",
          "24"
        ],
        "answer": 1,
        "why": "Order matters: ⁸P₃ = 8 × 7 × 6 = 336."
      }
    ],
    "written": {
      "prompt": "(a) The marks of 10 students give Σx = 620 and Σx² = 39 160. Find the mean and the standard deviation. (b) A team of 4 is chosen from 6 girls and 5 boys. How many teams include at least one girl and at least one boy?",
      "outline": "(a) x̄ = 62. Variance = 39 160/10 − 62² = 3 916 − 3 844 = 72; standard deviation = √72 ≈ 8.49. (b) Total ¹¹C₄ = 330. All girls ⁶C₄ = 15; all boys ⁵C₄ = 5. Teams = 330 − 15 − 5 = 310."
    },
    "cards": [
      [
        "Frequency density",
        "Frequency ÷ class width"
      ],
      [
        "Variance formula",
        "Σx²/n − x̄²"
      ],
      [
        "Order matters: permutation or combination?",
        "Permutation."
      ],
      [
        "Adding 10 to every value changes the standard deviation by…",
        "Nothing: it stays the same."
      ],
      [
        "Estimated mean of grouped data",
        "Σfx / Σf, with x the class midpoints."
      ],
      [
        "Items together in an arrangement",
        "Treat them as one block; multiply by the arrangements inside the block."
      ],
      [
        "Items apart",
        "Total arrangements − arrangements with them together."
      ],
      [
        "Multiplying every value by k changes σ to…",
        "kσ"
      ]
    ],
    "practice": [
      {
        "prompt": "The ages of 7 people at a family lunch in Curepipe are 12, 15, 15, 18, 20, 22, 30. (a) Find the median and the interquartile range. (b) Find the mean, to 1 decimal place. (c) Show whether 30 is an outlier using the 1.5 × IQR rule.",
        "outline": "(a) Median = 4th value = 18. Q₁ = 15 (median of 12, 15, 15), Q₃ = 22 (median of 20, 22, 30); IQR = 7. (b) Σx = 132, mean = 132/7 ≈ 18.9. (c) Upper limit 22 + 1.5 × 7 = 32.5; 30 < 32.5, so 30 is not an outlier. Marks: median, quartiles, IQR, mean, limit and conclusion."
      },
      {
        "prompt": "The 9 letters of the word SUGARCANE are arranged in a line. (a) How many different arrangements are there? (b) In how many arrangements are the four vowels all together? (c) In how many arrangements does the word start with S and end with E? (d) An arrangement is chosen at random. Find the probability that the vowels are all together.",
        "outline": "(a) 9!/2! = 181 440 (two As). (b) Block of vowels + 5 consonants = 6 items: 6! = 720; inside the block 4!/2! = 12; total 8640. (c) S and E fixed; middle 7 letters U, G, A, R, C, A, N with two As: 7!/2! = 2520. (d) 8640 ÷ 181 440 = 1/21. Marks: dividing by 2! each time, block method, internal arrangements, fixed ends, probability."
      }
    ]
  },
  {
    "id": "revision-as-maths",
    "grade": 12,
    "title": "AS revision: Pure Mathematics 1",
    "summary": "A structured review of the AS pure topics with mixed practice and the exam habits that earn marks.",
    "sections": [
      {
        "title": "The AS toolkit at a glance",
        "body": "| Topic | Must-know |\n|---|---|\n| Quadratics | completed square, b² − 4ac, inequalities |\n| Functions | fg, f⁻¹, domain and range, transformations |\n| Coordinate geometry | y − y₁ = m(x − x₁), m₁m₂ = −1, circle equation |\n| Circular measure | s = rθ, A = ½r²θ |\n| Trigonometry | exact values, sin²θ + cos²θ = 1, all solutions in range |\n| Binomial | ⁿCᵣ aⁿ⁻ʳ bʳ |\n| Series | AP and GP terms and sums, S∞ = a/(1 − r) |\n| Differentiation | power and chain rules, tangents, stationary points, rates |\n| Integration | reverse power rule, + c, areas, volumes of revolution |\n\n**Plan your revision:** list each topic, rate your confidence 1–3, and spend most time on the 1s. Do past-style questions **under timed conditions** at least once a week."
      },
      {
        "title": "Mixed worked example",
        "body": "**Curve: y = x² − 4x + 7.**\n\n**(a) Completed square:** (x − 2)² − 4 + 7 = **(x − 2)² + 3**; minimum point **(2, 3)**, so the curve never meets the x-axis (discriminant 16 − 28 < 0 agrees).\n\n**(b) Area** between the curve, the x-axis, x = 0 and x = 3:\n∫₀³ (x² − 4x + 7) dx = [x³/3 − 2x² + 7x]₀³ = 9 − 18 + 21 = **12 square units**.\n\n**(c) Tangent at x = 3:** y = 9 − 12 + 7 = 4. dy/dx = 2x − 4 = 2. Tangent: y − 4 = 2(x − 3), so **y = 2x − 2**.\n\nOne curve, four topics: this is how exam questions are often built. Each part usually feeds the next, so if you cannot do part (a), **use the given answer** and carry on."
      },
      {
        "title": "Exam technique",
        "body": "- **Read the command word.** 'Show that' means every step must be visible; 'Hence' means use the previous part.\n- **Exact answers:** leave √, π and fractions unless the question asks for decimals. Otherwise give **3 significant figures** (angles in degrees to 1 d.p.).\n- **Radians:** arcs, sectors and calculus with trig need radian mode.\n- **Check the interval** in trig equations and the **domain** in function questions.\n- **Do not lose + c** on indefinite integrals.\n- **Marks guide time:** about 1.5 minutes per mark. Move on if stuck and return later.\n- **Sketch** graphs: a quick sketch catches sign errors in inequalities and areas.\n- **Check answers** by substituting back where it is quick, for example roots of a quadratic."
      },
      {
        "title": "Statistics toolkit",
        "body": "The probability and statistics part of the year needs its own checklist:\n\n| Topic | Must-know |\n|---|---|\n| Histograms | frequency density = frequency ÷ class width; area ∝ frequency |\n| Cumulative frequency | plot at upper class boundaries; median at n/2, quartiles at n/4 and 3n/4 |\n| Box plots | min, Q₁, median, Q₃, max; outlier beyond 1.5 × IQR |\n| Mean and variance | x̄ = Σx/n; σ² = Σx²/n − x̄²; grouped data uses midpoints |\n| Coded data | adding a constant moves the mean only; multiplying by k scales mean and σ |\n| Arrangements | n!, divide by repeats; blocks for \"together\"; total − together for \"apart\" |\n| Selections | ⁿCᵣ when order does not matter, ⁿPᵣ when it does |\n\n**Interpreting statistics:** always finish with a sentence in context, for example \"Class B's marks were higher on average but less consistent\"."
      },
      {
        "title": "Worked examples",
        "body": "**Example 1: trigonometry meets quadratics.** Solve 2 sin²θ = 3 cos θ for 0 ≤ θ ≤ 2π.\n- Replace sin²θ: 2(1 − cos²θ) = 3 cos θ → 2cos²θ + 3 cos θ − 2 = 0.\n- (2 cos θ − 1)(cos θ + 2) = 0.\n- cos θ = −2 is impossible. cos θ = ½ gives **θ = π/3 or 5π/3**.\n\n**Example 2: calculus on one curve.** y = x³ − 3x² + 4.\n- dy/dx = 3x² − 6x = 3x(x − 2) = 0 → x = 0 or 2.\n- d²y/dx² = 6x − 6: at x = 0 it is −6, so **(0, 4) is a maximum**; at x = 2 it is 6, so **(2, 0) is a minimum** (the curve touches the x-axis there).\n- Area under the curve from x = 0 to x = 2: [x⁴/4 − x³ + 4x]₀² = 4 − 8 + 8 = **4 square units**.\n\n**Example 3: a composite function with a domain trap.** f(x) = 2x + 3 for x ∈ ℝ and g(x) = x² for x ≥ 0. Solve gf(x) = 25.\n- gf(x) = (2x + 3)², so 2x + 3 = ±5 and x = 1 or x = −4.\n- But gf only exists where f(x) ≥ 0 (the domain of g), i.e. x ≥ −1.5.\n- So **x = 1 only**. Checking the domain earns the last mark."
      },
      {
        "title": "Common mistakes",
        "body": "- **Losing marks on presentation:** an answer with no working can score zero if it is wrong, and only partial credit if it is right.\n- **Premature rounding** in multi-step questions; carry at least 4 significant figures until the end.\n- **Ignoring the interval or domain** given in the question.\n- **Answering a different question:** for example giving x when the coordinates were asked for, or the term when the coefficient was asked for.\n- **Leaving out units** in applied questions (cm², cm s⁻¹, Rs).\n- **Spending too long** on one part; move on and return."
      }
    ],
    "facts": [
      {
        "name": "Exact form",
        "note": "Keep surds, π and fractions unless decimals are asked for; otherwise 3 significant figures."
      },
      {
        "name": "Show that",
        "note": "Every step must be shown; the given answer must be reached, not assumed."
      },
      {
        "name": "Hence",
        "note": "Use the result of the previous part to answer the next one."
      },
      {
        "name": "Indefinite integrals",
        "note": "Always add the constant of integration, + c."
      },
      {
        "name": "Stationary point on the x-axis",
        "note": "If a minimum or maximum has y = 0, the curve touches the x-axis there (a repeated root)."
      },
      {
        "name": "Domain check",
        "note": "In composite equations, keep only solutions for which the inner function's output lies in the outer function's domain."
      }
    ],
    "quiz": [
      {
        "q": "∫ 6x² dx =",
        "options": [
          "12x + c",
          "2x³ + c",
          "6x³ + c",
          "3x² + c"
        ],
        "answer": 1,
        "why": "Increase the power by one and divide: 6x³/3 = 2x³, plus c."
      },
      {
        "q": "How many real roots does x² + 4x + 4 = 0 have?",
        "options": [
          "None",
          "Two distinct",
          "One repeated",
          "Three"
        ],
        "answer": 2,
        "why": "b² − 4ac = 16 − 16 = 0, so one repeated root (x = −2)."
      },
      {
        "q": "Sum to infinity of a GP with a = 5 and r = 0.5?",
        "options": [
          "10",
          "2.5",
          "5",
          "20"
        ],
        "answer": 0,
        "why": "5 ÷ (1 − 0.5) = 10."
      },
      {
        "q": "Convert 2π/3 radians to degrees.",
        "options": [
          "60°",
          "240°",
          "150°",
          "120°"
        ],
        "answer": 3,
        "why": "2π/3 × 180/π = 120°."
      },
      {
        "q": "Solve 2 sin²θ = 3 cos θ for 0 ≤ θ ≤ 2π.",
        "options": [
          "π/6, 5π/6",
          "π/3, 2π/3",
          "π/3, 5π/3",
          "2π/3, 4π/3"
        ],
        "answer": 2,
        "why": "2cos²θ + 3 cos θ − 2 = 0 gives cos θ = ½ (cos θ = −2 is impossible)."
      },
      {
        "q": "What is the stationary point of y = x³ − 3x² + 4 at x = 2?",
        "options": [
          "A maximum at (2, 0)",
          "A minimum at (2, 4)",
          "A point of inflection at (2, 0)",
          "A minimum at (2, 0)"
        ],
        "answer": 3,
        "why": "y = 8 − 12 + 4 = 0 and d²y/dx² = 6 > 0, so it is a minimum."
      },
      {
        "q": "What is the gradient of a line perpendicular to 3x + 2y = 7?",
        "options": [
          "2/3",
          "−3/2",
          "3/2",
          "−2/3"
        ],
        "answer": 0,
        "why": "The line has gradient −3/2, so a perpendicular line has gradient 2/3."
      },
      {
        "q": "Find the arc length of a sector with radius 12 cm and angle π/4.",
        "options": [
          "18π cm",
          "3π cm",
          "48π cm",
          "6π cm"
        ],
        "answer": 1,
        "why": "s = rθ = 12 × π/4 = 3π cm."
      },
      {
        "q": "What is ⁷C₃?",
        "options": [
          "210",
          "21",
          "35",
          "343"
        ],
        "answer": 2,
        "why": "7!/(3! × 4!) = 210/6 = 35."
      },
      {
        "q": "Find the 9th term of the AP 20, 17, 14, …",
        "options": [
          "−7",
          "44",
          "−1",
          "−4"
        ],
        "answer": 3,
        "why": "20 + 8 × (−3) = −4."
      }
    ],
    "written": {
      "prompt": "The curve C has equation y = x² − 4x + 7. (a) Write the equation in completed-square form and state the minimum point. (b) Find the area enclosed by C, the x-axis and the lines x = 0 and x = 3. (c) Find the equation of the tangent to C at the point where x = 3.",
      "outline": "(a) (x − 2)² + 3; minimum (2, 3). (b) [x³/3 − 2x² + 7x] from 0 to 3 = 9 − 18 + 21 = 12. (c) Point (3, 4); dy/dx = 2x − 4 = 2; tangent y − 4 = 2(x − 3) → y = 2x − 2. Method marks for each technique, accuracy marks for each answer."
    },
    "cards": [
      [
        "Time per mark (rough guide)",
        "About 1.5 minutes."
      ],
      [
        "'Hence' means…",
        "Use the result you have just found."
      ],
      [
        "Default accuracy",
        "3 significant figures (angles 1 d.p. in degrees)."
      ],
      [
        "Never forget on an indefinite integral",
        "+ c"
      ],
      [
        "Volume of revolution about the x-axis",
        "π∫y² dx"
      ],
      [
        "When must the calculator be in radian mode?",
        "Arcs, sectors and any trig equation with the interval in π."
      ],
      [
        "Composite function check",
        "The inner output must be in the outer function's domain."
      ],
      [
        "Comparing two data sets",
        "One measure of centre and one of spread, in context."
      ]
    ],
    "practice": [
      {
        "prompt": "The curve y = x³ − 3x² + 4 is given. (a) Find the coordinates of the stationary points and determine their nature. (b) Find the area enclosed by the curve, the x-axis and the y-axis between x = 0 and x = 2.",
        "outline": "(a) dy/dx = 3x² − 6x = 0 → x = 0 or 2; points (0, 4) and (2, 0). d²y/dx² = 6x − 6: −6 at x = 0 (maximum), 6 at x = 2 (minimum). (b) ∫₀² (x³ − 3x² + 4) dx = [x⁴/4 − x³ + 4x]₀² = 4 − 8 + 8 = 4 square units. Marks: derivative, both points, both natures, integration, limits."
      },
      {
        "prompt": "f(x) = 2x + 3 for x ∈ ℝ and g(x) = x² − 4x for x ≥ 2. (a) Express g(x) in completed-square form and state the range of g. (b) Find g⁻¹(x) and state its domain. (c) Solve gf(x) = 5. (d) Describe the transformation that maps y = x² onto y = x² − 4x.",
        "outline": "(a) g(x) = (x − 2)² − 4; range g(x) ≥ −4. (b) y = (x − 2)² − 4 → x = 2 + √(y + 4); g⁻¹(x) = 2 + √(x + 4), domain x ≥ −4. (c) Let u = f(x) = 2x + 3, which must satisfy u ≥ 2. u² − 4u − 5 = 0 → (u − 5)(u + 1) = 0 → u = 5 (u = −1 rejected). 2x + 3 = 5 → x = 1. (d) Translation by the vector (2, −4). Marks: completed square, range, inverse with positive root, domain, rejecting u = −1 with reason, x = 1, full description of transformation."
      }
    ]
  }
];
