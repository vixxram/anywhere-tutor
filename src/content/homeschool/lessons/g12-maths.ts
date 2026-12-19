import type { HsLesson } from "../types";

// Grade 12 maths: the full year, one lesson per unit of the year plan, in order.

export const g12Maths: HsLesson[] = [
  {
    id: "quadratics-as",
    grade: 12,
    title: "Quadratics: completing the square and the discriminant",
    summary: "Writing quadratics in completed-square form, using the discriminant to count roots, and solving quadratic inequalities and line–curve problems.",
    sections: [
      {
        title: "Completing the square",
        body: "Any quadratic can be written as **a(x + p)² + q**. This form shows the **vertex** (turning point) at **(−p, q)** straight away.\n\n**Method when a = 1:** halve the coefficient of x, square the bracket, then subtract the extra.\n\n- x² − 6x + 11 = (x − 3)² − 9 + 11 = **(x − 3)² + 2**. Minimum point **(3, 2)**; the least value of the expression is 2.\n\n**Method when a ≠ 1:** take a out of the x terms first.\n\n- 2x² + 8x + 3 = 2(x² + 4x) + 3 = 2[(x + 2)² − 4] + 3 = **2(x + 2)² − 5**. Minimum point (−2, −5).\n\nIf a < 0 the curve is ∩-shaped and the vertex is a **maximum**.\n\n**Solving with it:** (x − 3)² + 2 = 6 gives (x − 3)² = 4, so x − 3 = ±2 and **x = 1 or x = 5**.\n\n**Disguised quadratics:** x⁴ − 5x² + 4 = 0. Let u = x²: u² − 5u + 4 = 0, so u = 1 or 4, giving **x = ±1 or ±2**."
      },
      {
        title: "The discriminant and inequalities",
        body: "For ax² + bx + c = 0 the **discriminant** is **b² − 4ac**.\n\n| b² − 4ac | Roots | Graph |\n|---|---|---|\n| > 0 | two distinct real roots | crosses the x-axis twice |\n| = 0 | one repeated root | touches the x-axis |\n| < 0 | no real roots | misses the x-axis |\n\n**Example:** for what k does x² + kx + 9 = 0 have equal roots? k² − 36 = 0, so **k = ±6**.\n\n**Quadratic inequalities:** find the critical values, sketch, then read off.\n\nx² − x − 12 < 0 → (x − 4)(x + 3) < 0. The ∪-shaped curve is below the axis **between** the roots: **−3 < x < 4**.\n\nFor > 0 the answer is the two **outside** regions: x < −3 or x > 4.\n\n**Line and curve:** substitute the line into the curve to get one quadratic. The discriminant then tells you if the line **cuts** (> 0), is a **tangent** (= 0) or **misses** (< 0).\n\nExample: y = mx + 1 and y = x² + 2x + 5 give x² + (2 − m)x + 4 = 0. Tangent when (2 − m)² = 16, so **m = 6 or m = −2**."
      }
    ],
    facts: [
      {
        name: "Completed square",
        note: "ax² + bx + c = a(x + p)² + q; the vertex is at (−p, q)."
      },
      {
        name: "Discriminant",
        note: "b² − 4ac: > 0 two distinct real roots; = 0 one repeated root; < 0 no real roots."
      },
      {
        name: "Quadratic inequality",
        note: "For a positive x² term: < 0 means between the roots; > 0 means outside the roots."
      },
      {
        name: "Line meets curve",
        note: "Substitute to get one quadratic; discriminant > 0 cuts twice, = 0 tangent, < 0 no meeting."
      }
    ],
    quiz: [
      {
        q: "Write x² + 10x + 7 in completed-square form.",
        options: [
          "(x + 5)² + 7",
          "(x + 10)² − 93",
          "(x + 5)² − 18",
          "(x − 5)² − 18"
        ],
        answer: 2,
        why: "(x + 5)² = x² + 10x + 25, so subtract 25 and add 7: (x + 5)² − 18."
      },
      {
        q: "How many real roots does 2x² − 3x + 5 = 0 have?",
        options: [
          "Two",
          "None",
          "One",
          "Three"
        ],
        answer: 1,
        why: "b² − 4ac = 9 − 40 = −31, which is negative, so there are no real roots."
      },
      {
        q: "Solve x² − 2x − 15 > 0.",
        options: [
          "−3 < x < 5",
          "x < −5 or x > 3",
          "−5 < x < 3",
          "x < −3 or x > 5"
        ],
        answer: 3,
        why: "(x − 5)(x + 3) > 0; the curve is above the axis outside the roots −3 and 5."
      },
      {
        q: "For which k does x² + kx + 9 = 0 have equal roots?",
        options: [
          "k = ±6",
          "k = 6 only",
          "k = ±3",
          "k = 36"
        ],
        answer: 0,
        why: "Equal roots need k² − 4(1)(9) = 0, so k² = 36 and k = ±6."
      }
    ],
    written: {
      prompt: "(a) Express x² − 8x + 21 in the form (x − a)² + b and state the coordinates of the minimum point of y = x² − 8x + 21. (b) Find the set of values of k for which the line y = kx − 1 meets the curve y = x² + 3 at two distinct points.",
      outline: "(a) (x − 4)² − 16 + 21 = (x − 4)² + 5; minimum point (4, 5). (b) x² + 3 = kx − 1 → x² − kx + 4 = 0. Two distinct points: k² − 16 > 0 → (k − 4)(k + 4) > 0 → k < −4 or k > 4. Marks for forming the quadratic, using the discriminant > 0, and the correct outside regions."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "functions-as",
    grade: 12,
    title: "Functions: domain, range, inverse and composite",
    summary: "Describing functions by their domain and range, combining them into composite functions, finding inverses, and transforming graphs.",
    sections: [
      {
        title: "Domain, range and composite functions",
        body: "A **function** maps each input in its **domain** to exactly one output. The set of outputs is the **range**.\n\n- f(x) = x² + 5, x ∈ ℝ has range **f(x) ≥ 5**.\n- g(x) = 2x + 3, x ≥ 0 has range **g(x) ≥ 3**.\n\nA function is **one-one** if no two inputs give the same output. x² for all real x is **many-one** (f(2) = f(−2)), but x² for x ≥ 0 is one-one.\n\n**Composite functions:** fg(x) means **do g first, then f**: fg(x) = f(g(x)).\n\nWith f(x) = 2x + 3 and g(x) = x²:\n- fg(x) = 2x² + 3, so fg(2) = **11**\n- gf(x) = (2x + 3)², so gf(2) = **49**\n\nUsually fg ≠ gf. For fg to exist, the **range of g must lie inside the domain of f**."
      },
      {
        title: "Inverse functions",
        body: "Only a **one-one** function has an inverse f⁻¹, which undoes f. The domain of f⁻¹ is the range of f, and the range of f⁻¹ is the domain of f.\n\n**Method:** write y = f(x), make x the subject, then swap x and y.\n\n**Example 1:** f(x) = 2x + 3. y = 2x + 3 → x = (y − 3)/2, so **f⁻¹(x) = (x − 3)/2**.\n\n**Example 2:** f(x) = (x − 1)² + 2 for x ≥ 1. The range is f(x) ≥ 2.\n\ny − 2 = (x − 1)² → x = 1 + √(y − 2) (positive root because x ≥ 1).\n\nSo **f⁻¹(x) = 1 + √(x − 2), for x ≥ 2**.\n\n**Graphs:** y = f⁻¹(x) is the **reflection of y = f(x) in the line y = x**. Also ff⁻¹(x) = x.\n\n**Tip:** a completed-square form tells you where to restrict the domain to make a quadratic one-one: either side of the vertex."
      },
      {
        title: "Transformations of graphs",
        body: "Starting from y = f(x):\n\n| New graph | Transformation |\n|---|---|\n| y = f(x) + a | translation **a up** |\n| y = f(x + a) | translation **a to the left** |\n| y = af(x) | stretch **parallel to the y-axis**, factor a |\n| y = f(ax) | stretch **parallel to the x-axis**, factor 1/a |\n| y = −f(x) | reflection in the **x-axis** |\n| y = f(−x) | reflection in the **y-axis** |\n\nChanges **inside** the bracket act on x and work 'backwards': f(x − 2) moves the graph 2 units to the **right**.\n\n**Example:** y = x² becomes y = 3(x − 1)² + 4 by: translation 1 right, stretch factor 3 parallel to the y-axis, then translation 4 up. The vertex moves from (0, 0) to **(1, 4)**.\n\nWhen describing a transformation in an exam, name it fully: 'translation by the vector (2, 0)', 'stretch, factor 3, parallel to the y-axis'."
      }
    ],
    facts: [
      {
        name: "Composite function",
        note: "fg(x) = f(g(x)): apply g first, then f. Needs the range of g inside the domain of f."
      },
      {
        name: "Inverse function",
        note: "Exists only for a one-one function; domain of f⁻¹ = range of f. Graph is the reflection of y = f(x) in y = x."
      },
      {
        name: "Finding an inverse",
        note: "Write y = f(x), make x the subject, then swap x and y."
      },
      {
        name: "Transformations",
        note: "f(x) + a up a; f(x + a) left a; af(x) stretch y-direction factor a; f(ax) stretch x-direction factor 1/a; −f(x) reflect in x-axis; f(−x) reflect in y-axis."
      }
    ],
    quiz: [
      {
        q: "f(x) = 3x − 4. Find f⁻¹(x).",
        options: [
          "3x + 4",
          "(x − 4)/3",
          "1/(3x − 4)",
          "(x + 4)/3"
        ],
        answer: 3,
        why: "y = 3x − 4 → x = (y + 4)/3, so f⁻¹(x) = (x + 4)/3."
      },
      {
        q: "f(x) = x + 1 and g(x) = 2x². Find gf(1).",
        options: [
          "8",
          "3",
          "5",
          "4"
        ],
        answer: 0,
        why: "f(1) = 2 first, then g(2) = 2 × 4 = 8."
      },
      {
        q: "What is the range of f(x) = x² + 5, x ∈ ℝ?",
        options: [
          "f(x) > 0",
          "f(x) ≥ 5",
          "f(x) ≤ 5",
          "All real numbers"
        ],
        answer: 1,
        why: "x² ≥ 0, so x² + 5 ≥ 5."
      },
      {
        q: "The graph of y = f(x − 2) is the graph of y = f(x)…",
        options: [
          "translated 2 units down",
          "translated 2 units left",
          "translated 2 units right",
          "stretched by factor 2"
        ],
        answer: 2,
        why: "Replacing x by x − 2 moves the graph 2 units in the positive x-direction."
      }
    ],
    written: {
      prompt: "f(x) = 2x + 1 for x ∈ ℝ and g(x) = x² − 3 for x ≥ 0. (a) Find fg(x) and gf(2). (b) Find f⁻¹(x), and find g⁻¹(x) stating its domain. (c) Solve fg(x) = 13.",
      outline: "(a) fg(x) = 2(x² − 3) + 1 = 2x² − 5; f(2) = 5, g(5) = 22. (b) f⁻¹(x) = (x − 1)/2; g⁻¹(x) = √(x + 3), domain x ≥ −3 (the range of g). (c) 2x² − 5 = 13 → x² = 9 → x = 3 (x = −3 rejected because the domain of g is x ≥ 0)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "coordinate-geometry-as",
    grade: 12,
    title: "Coordinate geometry of lines and circles",
    summary: "Gradients, midpoints, distances and equations of straight lines, and the equation of a circle with its tangents.",
    sections: [
      {
        title: "Straight lines",
        body: "For points A(x₁, y₁) and B(x₂, y₂):\n\n- **gradient** m = (y₂ − y₁)/(x₂ − x₁)\n- **midpoint** = ((x₁ + x₂)/2, (y₁ + y₂)/2)\n- **length** AB = √[(x₂ − x₁)² + (y₂ − y₁)²]\n\nEquation of a line through (x₁, y₁) with gradient m: **y − y₁ = m(x − x₁)**.\n\n**Parallel** lines have equal gradients. **Perpendicular** lines have gradients that multiply to −1: m₁m₂ = −1.\n\n**Example:** A(1, 2) and B(7, 10).\n- gradient = 8/6 = **4/3**\n- midpoint = **(4, 6)**\n- length = √(36 + 64) = **10**\n\n**Perpendicular bisector** of AB: gradient −3/4 through (4, 6).\n\ny − 6 = −¾(x − 4) → 4y − 24 = −3x + 12 → **3x + 4y = 36**.\n\nTo find where two lines meet, solve their equations **simultaneously**."
      },
      {
        title: "Circles and tangents",
        body: "A circle with centre (a, b) and radius r: **(x − a)² + (y − b)² = r²**.\n\nIf the equation is expanded, **complete the square** in x and in y:\n\nx² + y² − 6x + 4y − 12 = 0\n→ (x − 3)² − 9 + (y + 2)² − 4 − 12 = 0\n→ (x − 3)² + (y + 2)² = **25**: centre **(3, −2)**, radius **5**.\n\n**Useful circle facts:**\n- a **tangent** is perpendicular to the radius at the point of contact\n- the perpendicular bisector of a chord passes through the centre\n- the angle in a semicircle is 90°\n\n**Tangent example:** P(6, 2) lies on the circle above since 3² + 4² = 25. Radius gradient from (3, −2) to (6, 2) = 4/3, so the tangent gradient is −3/4.\n\ny − 2 = −¾(x − 6) → **3x + 4y = 26**.\n\n**Line and circle:** substitute the line into the circle; the discriminant of the resulting quadratic shows whether the line cuts, touches or misses."
      }
    ],
    facts: [
      {
        name: "Gradient, midpoint, distance",
        note: "m = (y₂ − y₁)/(x₂ − x₁); midpoint ((x₁ + x₂)/2, (y₁ + y₂)/2); distance √[(x₂ − x₁)² + (y₂ − y₁)²]."
      },
      {
        name: "Equation of a line",
        note: "y − y₁ = m(x − x₁)."
      },
      {
        name: "Perpendicular gradients",
        note: "m₁ × m₂ = −1."
      },
      {
        name: "Equation of a circle",
        note: "(x − a)² + (y − b)² = r², centre (a, b), radius r."
      },
      {
        name: "Tangent to a circle",
        note: "Perpendicular to the radius at the point of contact."
      }
    ],
    quiz: [
      {
        q: "What is the gradient of a line perpendicular to y = 2x − 7?",
        options: [
          "2",
          "−2",
          "1/2",
          "−1/2"
        ],
        answer: 3,
        why: "m₁m₂ = −1, so the perpendicular gradient is −1/2."
      },
      {
        q: "Find the distance between (−1, 3) and (5, 11).",
        options: [
          "10",
          "14",
          "√50",
          "8"
        ],
        answer: 0,
        why: "√(6² + 8²) = √100 = 10."
      },
      {
        q: "Centre and radius of (x + 4)² + (y − 1)² = 49?",
        options: [
          "(4, −1), 7",
          "(−4, 1), 49",
          "(−4, 1), 7",
          "(4, 1), 7"
        ],
        answer: 2,
        why: "Compare with (x − a)² + (y − b)² = r²: a = −4, b = 1, r = √49 = 7."
      },
      {
        q: "Midpoint of (2, −3) and (8, 5)?",
        options: [
          "(3, 4)",
          "(5, 1)",
          "(6, 8)",
          "(5, −1)"
        ],
        answer: 1,
        why: "((2 + 8)/2, (−3 + 5)/2) = (5, 1)."
      }
    ],
    written: {
      prompt: "A circle has equation x² + y² − 4x − 2y − 20 = 0. (a) Find its centre and radius. (b) Show that P(5, 5) lies on the circle. (c) Find the equation of the tangent at P in the form ax + by = c.",
      outline: "(a) (x − 2)² + (y − 1)² = 4 + 1 + 20 = 25: centre (2, 1), radius 5. (b) (5 − 2)² + (5 − 1)² = 9 + 16 = 25 ✓. (c) Radius gradient (5 − 1)/(5 − 2) = 4/3, tangent gradient −3/4; y − 5 = −¾(x − 5) → 4y − 20 = −3x + 15 → 3x + 4y = 35."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "circular-measure",
    grade: 12,
    title: "Circular measure: radians, arcs and sectors",
    summary: "Measuring angles in radians and using them to find arc lengths, sector areas and segment areas.",
    sections: [
      {
        title: "Radians",
        body: "A **radian** is the angle at the centre of a circle when the arc length equals the radius.\n\nA full turn is 2π radians, so **π rad = 180°** and 1 rad ≈ 57.3°.\n\n**Converting:**\n- degrees → radians: multiply by π/180\n- radians → degrees: multiply by 180/π\n\n| Degrees | 30° | 45° | 60° | 90° | 120° | 135° | 180° | 360° |\n|---|---|---|---|---|---|---|---|---|\n| Radians | π/6 | π/4 | π/3 | π/2 | 2π/3 | 3π/4 | π | 2π |\n\nIn questions on arcs and sectors, **always work in radians** and make sure your calculator is in radian mode when you take sin or cos of a radian angle.\n\nExact values still apply: sin(π/6) = ½, cos(π/3) = ½, tan(π/4) = 1."
      },
      {
        title: "Arcs, sectors and segments",
        body: "For a sector of radius r and angle θ **in radians**:\n\n- **arc length s = rθ**\n- **sector area A = ½r²θ**\n- **perimeter of sector = 2r + rθ**\n\n**Example:** r = 6 cm, θ = 1.2 rad. Arc = 7.2 cm; area = ½ × 36 × 1.2 = **21.6 cm²**; perimeter = 12 + 7.2 = 19.2 cm.\n\nA **segment** is the region between a chord and its arc:\n\n**segment area = ½r²θ − ½r² sin θ = ½r²(θ − sin θ)**\n\n**Example:** r = 10 cm, θ = π/3.\n- sector = ½ × 100 × π/3 = 52.36 cm²\n- triangle = ½ × 100 × sin(π/3) = 43.30 cm²\n- segment = **9.06 cm²**\n\n**Chord length** = 2r sin(θ/2), useful when a question asks for the perimeter of a segment.\n\nMany exam questions combine these with triangles: split the shape into sectors, triangles and segments, then add or subtract."
      }
    ],
    facts: [
      {
        name: "Radian conversion",
        note: "π rad = 180°."
      },
      {
        name: "Arc length",
        note: "s = rθ, with θ in radians."
      },
      {
        name: "Sector area",
        note: "A = ½r²θ, with θ in radians."
      },
      {
        name: "Segment area",
        note: "½r²(θ − sin θ)."
      }
    ],
    quiz: [
      {
        q: "Convert 135° to radians.",
        options: [
          "3π/4",
          "2π/3",
          "5π/6",
          "3π/2"
        ],
        answer: 0,
        why: "135 × π/180 = 3π/4."
      },
      {
        q: "Arc length when r = 5 cm and θ = 0.8 rad?",
        options: [
          "2 cm",
          "10 cm",
          "4 cm",
          "20 cm"
        ],
        answer: 2,
        why: "s = rθ = 5 × 0.8 = 4 cm."
      },
      {
        q: "Area of a sector with r = 4 and θ = π/2?",
        options: [
          "8π",
          "2π",
          "16π",
          "4π"
        ],
        answer: 3,
        why: "½ × 16 × π/2 = 4π."
      },
      {
        q: "A sector of radius 6 cm has perimeter 20 cm. Find θ in radians.",
        options: [
          "3/4",
          "4/3",
          "10/3",
          "2"
        ],
        answer: 1,
        why: "Arc = 20 − 12 = 8 cm, so θ = 8/6 = 4/3."
      }
    ],
    written: {
      prompt: "Kavi designs a flower bed in the shape of a sector of a circle with radius 5 m and angle 1.4 radians. (a) Find the perimeter of the bed. (b) Find its area. (c) Edging costs Rs 150 per metre; find the cost of edging the whole perimeter. (d) Find the area between the arc and the chord, to 3 significant figures.",
      outline: "(a) Arc = 5 × 1.4 = 7 m; perimeter = 5 + 5 + 7 = 17 m. (b) ½ × 25 × 1.4 = 17.5 m². (c) 17 × 150 = Rs 2 550. (d) ½ × 25 × (1.4 − sin 1.4) = 12.5 × (1.4 − 0.9854) = 12.5 × 0.4146 ≈ 5.18 m². Calculator in radian mode."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "trig-as",
    grade: 12,
    title: "Trigonometric graphs, identities and equations",
    summary: "The graphs of sine, cosine and tangent, exact values, the two key identities, and solving trigonometric equations in a given interval.",
    sections: [
      {
        title: "Graphs and exact values",
        body: "| Graph | Period | Range |\n|---|---|---|\n| y = sin x | 360° (2π) | −1 to 1 |\n| y = cos x | 360° (2π) | −1 to 1 |\n| y = tan x | 180° (π) | all reals; asymptotes at 90°, 270° |\n\n**Transformations:** y = a sin bx + c has amplitude a, period 360°/b, and is shifted c up. For example, y = sin 3x has period **120°**.\n\n**Exact values:**\n\n| θ | 30° | 45° | 60° |\n|---|---|---|---|\n| sin | ½ | √2/2 | √3/2 |\n| cos | √3/2 | √2/2 | ½ |\n| tan | √3/3 | 1 | √3 |\n\n**Inverse functions:** sin⁻¹ gives an angle from −90° to 90°, cos⁻¹ from 0° to 180°, tan⁻¹ from −90° to 90°. These are the **principal values**; other solutions come from the graphs."
      },
      {
        title: "Identities",
        body: "Two identities are true for every angle:\n\n- **tan θ ≡ sin θ / cos θ**\n- **sin²θ + cos²θ ≡ 1**\n\nFrom the second: sin²θ = 1 − cos²θ and cos²θ = 1 − sin²θ.\n\n**Proving an identity:** start from one side and work to the other. Do not treat it as an equation.\n\n**Example:** show (1 − cos²θ)/sin θ ≡ sin θ.\nLHS = sin²θ / sin θ = **sin θ** = RHS.\n\n**Example:** show (sin θ + cos θ)² ≡ 1 + 2 sin θ cos θ.\nLHS = sin²θ + 2 sin θ cos θ + cos²θ = 1 + 2 sin θ cos θ. ✓\n\nIdentities are mostly used to turn an equation with both sin and cos into one with **a single trig function**, which you can then solve as a quadratic."
      },
      {
        title: "Solving equations",
        body: "1. Rearrange to sin x = k, cos x = k or tan x = k.\n2. Find the principal value with the calculator.\n3. Use the symmetry of the graph to find every solution in the interval.\n\n| Equation | Second solution (0°–360°) |\n|---|---|\n| sin x = k | 180° − x |\n| cos x = k | 360° − x |\n| tan x = k | x + 180° |\n\n**Example 1:** cos x = −0.5 → x = **120°, 240°**.\n\n**Example 2:** tan 2x = 1 for 0° ≤ x ≤ 180°. Let 2x run from 0° to 360°: 2x = 45°, 225°, so **x = 22.5°, 112.5°**. Always widen the interval before halving.\n\n**Example 3:** 2cos²x + 3 sin x − 3 = 0.\nReplace cos²x: 2 − 2sin²x + 3 sin x − 3 = 0 → 2sin²x − 3 sin x + 1 = 0 → (2 sin x − 1)(sin x − 1) = 0.\nsin x = ½ gives 30°, 150°; sin x = 1 gives 90°. So **x = 30°, 90°, 150°**."
      }
    ],
    facts: [
      {
        name: "Identity 1",
        note: "tan θ ≡ sin θ / cos θ."
      },
      {
        name: "Identity 2",
        note: "sin²θ + cos²θ ≡ 1."
      },
      {
        name: "Exact values",
        note: "sin 30° = ½, cos 60° = ½, sin 60° = cos 30° = √3/2, tan 45° = 1, tan 60° = √3."
      },
      {
        name: "Second solutions",
        note: "sin: 180° − x; cos: 360° − x; tan: x + 180°."
      }
    ],
    quiz: [
      {
        q: "What is the period of y = sin 3x (in degrees)?",
        options: [
          "360°",
          "1080°",
          "120°",
          "3°"
        ],
        answer: 2,
        why: "Period = 360° ÷ 3 = 120°."
      },
      {
        q: "Exact value of sin 60°?",
        options: [
          "√3/2",
          "1/2",
          "√2/2",
          "√3"
        ],
        answer: 0,
        why: "From the 30–60–90 triangle, sin 60° = √3/2."
      },
      {
        q: "Solve cos x = −0.5 for 0° ≤ x ≤ 360°.",
        options: [
          "60°, 300°",
          "120°, 240°",
          "120°, 300°",
          "150°, 210°"
        ],
        answer: 1,
        why: "Principal value 120°; the other is 360° − 120° = 240°."
      },
      {
        q: "Simplify (1 − cos²θ)/sin θ.",
        options: [
          "cos θ",
          "tan θ",
          "1",
          "sin θ"
        ],
        answer: 3,
        why: "1 − cos²θ = sin²θ, and sin²θ ÷ sin θ = sin θ."
      }
    ],
    written: {
      prompt: "(a) Show that the equation 3 sin²x − cos x − 1 = 0 can be written as 3cos²x + cos x − 2 = 0. (b) Hence solve 3 sin²x − cos x − 1 = 0 for 0° ≤ x ≤ 360°, giving answers to 1 decimal place.",
      outline: "(a) 3(1 − cos²x) − cos x − 1 = 0 → 2 − 3cos²x − cos x = 0 → 3cos²x + cos x − 2 = 0. (b) (3 cos x − 2)(cos x + 1) = 0. cos x = 2/3 → x = 48.2° or 360° − 48.2° = 311.8°. cos x = −1 → x = 180°. Answers: 48.2°, 180°, 311.8°."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "binomial",
    grade: 12,
    title: "The binomial expansion",
    summary: "Expanding (a + b)ⁿ for a positive whole number n using binomial coefficients, and finding particular terms.",
    sections: [
      {
        title: "Binomial coefficients and the expansion",
        body: "For a positive integer n:\n\n**(a + b)ⁿ = aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + bⁿ**\n\nThe coefficients **ⁿCᵣ = n! / (r!(n − r)!)** can be read from **Pascal's triangle**:\n\n| n | coefficients |\n|---|---|\n| 3 | 1 3 3 1 |\n| 4 | 1 4 6 4 1 |\n| 5 | 1 5 10 10 5 1 |\n| 6 | 1 6 15 20 15 6 1 |\n\nThere are **n + 1 terms**; the powers of a fall from n to 0 while the powers of b rise from 0 to n.\n\n**Example:** (2 + x)⁴\n= 2⁴ + 4(2³)x + 6(2²)x² + 4(2)x³ + x⁴\n= **16 + 32x + 24x² + 8x³ + x⁴**\n\n**Watch the signs and the brackets:** in (1 − 3x)⁵ the b term is (−3x), so the x² term is ⁵C₂(−3x)² = 10 × 9x² = **90x²**. The first three terms are 1 − 15x + 90x²."
      },
      {
        title: "Finding a particular term",
        body: "The **general term** of (a + b)ⁿ is **ⁿCᵣ aⁿ⁻ʳ bʳ**.\n\n**Example 1:** coefficient of x³ in (1 + 2x)⁶. Take r = 3: ⁶C₃ × (2x)³ = 20 × 8x³, so the coefficient is **160**.\n\n**Example 2:** the term independent of x in (x + 2/x)⁶.\nGeneral term: ⁶Cᵣ x⁶⁻ʳ (2/x)ʳ = ⁶Cᵣ 2ʳ x⁶⁻²ʳ.\nIndependent of x when 6 − 2r = 0, so r = 3: 20 × 8 = **160**.\n\n**Example 3 (product of brackets):** coefficient of x in (1 + 4x)(1 − x)⁵.\n(1 − x)⁵ = 1 − 5x + …\nx terms: 1 × (−5x) + 4x × 1 = −x. Coefficient **−1**.\n\n**Approximations:** use the first few terms with a small x. For example, 1.01⁵ = (1 + 0.01)⁵ ≈ 1 + 5(0.01) + 10(0.0001) = **1.051**."
      }
    ],
    facts: [
      {
        name: "Binomial coefficient",
        note: "ⁿCᵣ = n! / (r!(n − r)!)."
      },
      {
        name: "Binomial expansion",
        note: "(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ for r = 0 to n; there are n + 1 terms."
      },
      {
        name: "General term",
        note: "ⁿCᵣ aⁿ⁻ʳ bʳ."
      },
      {
        name: "Signs",
        note: "Put the whole b term, with its sign and coefficient, in brackets before raising it to a power."
      }
    ],
    quiz: [
      {
        q: "What is ⁵C₂?",
        options: [
          "20",
          "10",
          "5",
          "25"
        ],
        answer: 1,
        why: "5!/(2! × 3!) = 120/12 = 10."
      },
      {
        q: "Coefficient of x² in (1 + 3x)⁵?",
        options: [
          "45",
          "15",
          "30",
          "90"
        ],
        answer: 3,
        why: "⁵C₂ × 3² = 10 × 9 = 90."
      },
      {
        q: "How many terms are in the expansion of (a + b)⁷?",
        options: [
          "8",
          "7",
          "14",
          "6"
        ],
        answer: 0,
        why: "There are n + 1 = 8 terms."
      },
      {
        q: "The term independent of x in (x − 1/x)⁴ is:",
        options: [
          "−6",
          "4",
          "6",
          "−4"
        ],
        answer: 2,
        why: "General term ⁴Cᵣ(−1)ʳx⁴⁻²ʳ; r = 2 gives 6 × 1 = 6."
      }
    ],
    written: {
      prompt: "(a) Find the first three terms, in ascending powers of x, of (2 − x)⁶. (b) Hence find the coefficient of x² in the expansion of (1 + 2x)(2 − x)⁶.",
      outline: "(a) 2⁶ + 6(2⁵)(−x) + 15(2⁴)(−x)² = 64 − 192x + 240x². (b) x² terms: 1 × 240x² + 2x × (−192x) = 240x² − 384x², so the coefficient is −144."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "differentiation",
    grade: 12,
    title: "Differentiation",
    summary: "Gradients of curves, the power rule, tangents and normals, and stationary points.",
    sections: [
      {
        title: "The derivative",
        body: "The **derivative** dy/dx gives the **gradient** of a curve at any point.\n\n**Power rule:** if y = axⁿ then dy/dx = **naxⁿ⁻¹**.\n\n- y = x³ → dy/dx = 3x²\n- y = 5x² − 4x + 7 → dy/dx = 10x − 4\n- y = 1/x = x⁻¹ → dy/dx = −x⁻²\n- y = √x = x^½ → dy/dx = ½x^(−½)\n\nRewrite roots and fractions as powers before differentiating.\n\n**Tangent** at x = a: gradient m = dy/dx at a; use y − y₁ = m(x − x₁). The **normal** is perpendicular: gradient −1/m."
      },
      {
        title: "Stationary points",
        body: "At a **stationary point** the gradient is zero: **dy/dx = 0**.\n\nFind the nature with the **second derivative** d²y/dx²:\n- d²y/dx² > 0 → **minimum**\n- d²y/dx² < 0 → **maximum**\n\n**Example:** y = x³ − 3x. dy/dx = 3x² − 3 = 0 → x = ±1. d²y/dx² = 6x. At x = 1: 6 > 0, minimum at (1, −2). At x = −1: −6 < 0, maximum at (−1, 2).\n\nUsed for **optimisation**: largest area, least cost, maximum profit."
      }
    ],
    facts: [
      {
        name: "Power rule",
        note: "d/dx(axⁿ) = naxⁿ⁻¹."
      },
      {
        name: "Stationary point",
        note: "Where dy/dx = 0."
      },
      {
        name: "Second derivative test",
        note: "d²y/dx² > 0 minimum; < 0 maximum."
      }
    ],
    quiz: [
      {
        q: "Differentiate y = 4x³",
        options: [
          "12x²",
          "4x²",
          "12x³",
          "x⁴"
        ],
        answer: 0,
        why: "3 × 4 = 12, power drops to 2."
      },
      {
        q: "Gradient of y = x² + 3x at x = 2:",
        options: [
          "7",
          "10",
          "4",
          "13"
        ],
        answer: 0,
        why: "dy/dx = 2x + 3 = 7."
      },
      {
        q: "d/dx(√x) =",
        options: [
          "√x/2",
          "1/(2√x)",
          "2√x",
          "x^(3/2)"
        ],
        answer: 1,
        why: "½x^(−½) = 1/(2√x)."
      },
      {
        q: "If d²y/dx² = −4 at a stationary point, it is a:",
        options: [
          "minimum",
          "maximum",
          "point of inflection",
          "root"
        ],
        answer: 1,
        why: "Negative second derivative: maximum."
      }
    ],
    written: {
      prompt: "A farmer has 80 m of fencing to make a rectangular pen against a straight wall (the wall forms one side). Find the dimensions that give the maximum area, and prove it is a maximum.",
      outline: "Width x (two sides), length 80 − 2x. A = x(80 − 2x) = 80x − 2x². dA/dx = 80 − 4x = 0 → x = 20. d²A/dx² = −4 < 0, maximum. Pen 20 m by 40 m, area 800 m²."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "applications-differentiation",
    grade: 12,
    title: "Stationary points and rates of change",
    summary: "Using the chain rule, increasing and decreasing functions, the nature of stationary points, and connected rates of change.",
    sections: [
      {
        title: "The chain rule",
        body: "To differentiate a function of a function, use the **chain rule**:\n\n**dy/dx = dy/du × du/dx**\n\nIn practice for y = (ax + b)ⁿ: bring down the power, reduce it by one, then **multiply by the derivative of the inside**.\n\n- y = (3x + 1)⁵ → dy/dx = 5(3x + 1)⁴ × 3 = **15(3x + 1)⁴**\n- y = (2x − 3)⁴ → dy/dx = **8(2x − 3)³**\n- y = √(x² + 5) = (x² + 5)^½ → dy/dx = ½(x² + 5)^(−½) × 2x = **x/√(x² + 5)**\n- y = 4/(1 − 2x) = 4(1 − 2x)⁻¹ → dy/dx = −4(1 − 2x)⁻² × (−2) = **8/(1 − 2x)²**\n\n**Increasing and decreasing:**\n- f is **increasing** where f′(x) > 0\n- f is **decreasing** where f′(x) < 0\n\nExample: f(x) = x³ − 12x, f′(x) = 3x² − 12. f′(x) < 0 when −2 < x < 2, so f is **decreasing for −2 < x < 2** and increasing for x < −2 and x > 2."
      },
      {
        title: "Stationary points: nature by two methods",
        body: "At a stationary point dy/dx = 0. To decide its nature:\n\n**Method 1, second derivative:** d²y/dx² > 0 minimum; < 0 maximum. If it equals 0, the test fails: use method 2.\n\n**Method 2, sign of the gradient** either side:\n\n| Left | At point | Right | Nature |\n|---|---|---|---|\n| + | 0 | − | maximum |\n| − | 0 | + | minimum |\n| + | 0 | + | point of inflection |\n\n**Example:** y = x³ − 3x².\ndy/dx = 3x² − 6x = 3x(x − 2) = 0 → x = 0 or x = 2.\nd²y/dx² = 6x − 6.\n- x = 0: d²y/dx² = −6 < 0 → **maximum (0, 0)**\n- x = 2: d²y/dx² = 6 > 0 → **minimum (2, −4)**\n\n**Example with the sign method:** y = x⁴. dy/dx = 4x³ = 0 at x = 0, and d²y/dx² = 0 there. Gradient is negative for x < 0 and positive for x > 0, so (0, 0) is a **minimum**."
      },
      {
        title: "Connected rates of change",
        body: "When quantities change with time t, link them with the chain rule:\n\n**dy/dt = dy/dx × dx/dt**\n\n**Example 1:** a circular ripple spreads on a lagoon. Its radius grows at 0.5 cm s⁻¹. How fast is the area growing when r = 10 cm?\nA = πr², so dA/dr = 2πr = 20π.\ndA/dt = 20π × 0.5 = **10π ≈ 31.4 cm² s⁻¹**.\n\n**Example 2:** air is pumped into a spherical balloon at 100 cm³ s⁻¹. How fast is the radius increasing when r = 5 cm?\nV = (4/3)πr³, dV/dr = 4πr² = 100π.\ndr/dt = dV/dt ÷ dV/dr = 100 ÷ 100π = **1/π ≈ 0.318 cm s⁻¹**.\n\n**Steps:**\n1. Write a formula linking the two quantities.\n2. Differentiate it.\n3. Write the chain rule with the rate you know and the rate you want.\n4. Substitute the value at the given moment only at the end."
      }
    ],
    facts: [
      {
        name: "Chain rule",
        note: "dy/dx = dy/du × du/dx; for (ax + b)ⁿ the derivative is an(ax + b)ⁿ⁻¹."
      },
      {
        name: "Increasing / decreasing",
        note: "Increasing where f′(x) > 0; decreasing where f′(x) < 0."
      },
      {
        name: "Nature of stationary points",
        note: "d²y/dx² > 0 minimum, < 0 maximum; if 0, check the sign of dy/dx either side."
      },
      {
        name: "Connected rates",
        note: "dy/dt = dy/dx × dx/dt."
      }
    ],
    quiz: [
      {
        q: "Differentiate (2x − 3)⁴.",
        options: [
          "4(2x − 3)³",
          "8(2x − 3)³",
          "8(2x − 3)⁴",
          "2(2x − 3)³"
        ],
        answer: 1,
        why: "4(2x − 3)³ × 2 = 8(2x − 3)³ by the chain rule."
      },
      {
        q: "For which x is f(x) = x² − 6x decreasing?",
        options: [
          "x > 3",
          "x < 0",
          "x < 3",
          "x > 6"
        ],
        answer: 2,
        why: "f′(x) = 2x − 6 < 0 when x < 3."
      },
      {
        q: "The side x of a square grows at 2 cm s⁻¹. How fast is the area growing when x = 5 cm?",
        options: [
          "20 cm² s⁻¹",
          "10 cm² s⁻¹",
          "25 cm² s⁻¹",
          "4 cm² s⁻¹"
        ],
        answer: 0,
        why: "dA/dt = 2x × dx/dt = 10 × 2 = 20 cm² s⁻¹."
      },
      {
        q: "Where are the stationary points of y = x³ − 3x²?",
        options: [
          "x = 0 and x = 3",
          "x = 1 only",
          "x = −2 and x = 0",
          "x = 0 and x = 2"
        ],
        answer: 3,
        why: "3x² − 6x = 3x(x − 2) = 0 gives x = 0 or 2."
      }
    ],
    written: {
      prompt: "A spherical balloon is being inflated so that its volume increases at a constant rate of 72π cm³ per second. (V = (4/3)πr³ and surface area S = 4πr².) (a) Find the rate at which the radius is increasing when r = 3 cm. (b) Find the rate at which the surface area is increasing at that moment.",
      outline: "(a) dV/dr = 4πr² = 36π at r = 3. dr/dt = dV/dt ÷ dV/dr = 72π ÷ 36π = 2 cm s⁻¹. (b) dS/dr = 8πr = 24π; dS/dt = 24π × 2 = 48π ≈ 151 cm² s⁻¹. Chain rule stated in both parts."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "integration",
    grade: 12,
    title: "Integration",
    summary: "Integration as the reverse of differentiation, definite integrals and areas under curves.",
    sections: [
      {
        title: "Indefinite integrals",
        body: "Integration **reverses differentiation**.\n\n**∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + c** (for n ≠ −1)\n\nAdd one to the power, divide by the new power, and add the **constant of integration c**.\n\n- ∫ 6x² dx = 2x³ + c\n- ∫ (4x − 3) dx = 2x² − 3x + c\n- ∫ x^(−2) dx = −x^(−1) + c\n\nIf you know a point on the curve, substitute it to find c."
      },
      {
        title: "Definite integrals and area",
        body: "A **definite integral** has limits:\n\n**∫ₐᵇ f(x) dx = F(b) − F(a)**\n\nIt gives the **area between the curve and the x-axis** from x = a to x = b.\n\n∫₁³ 2x dx = [x²]₁³ = 9 − 1 = **8**\n\nArea **below** the x-axis gives a **negative** value: find each region separately and add their sizes.\n\nArea between two curves: ∫ (upper − lower) dx."
      }
    ],
    facts: [
      {
        name: "Integral of xⁿ",
        note: "xⁿ⁺¹/(n + 1) + c, for n ≠ −1."
      },
      {
        name: "Definite integral",
        note: "F(b) − F(a), the signed area under the curve."
      },
      {
        name: "Constant of integration",
        note: "+ c on every indefinite integral."
      }
    ],
    quiz: [
      {
        q: "∫ 3x² dx =",
        options: [
          "6x + c",
          "x³ + c",
          "3x³ + c",
          "x² + c"
        ],
        answer: 1,
        why: "3x³/3 = x³."
      },
      {
        q: "∫₀² x dx =",
        options: [
          "1",
          "2",
          "4",
          "0"
        ],
        answer: 1,
        why: "[x²/2]₀² = 2."
      },
      {
        q: "Why add c?",
        options: [
          "Habit",
          "Constants vanish when differentiated",
          "To make it bigger",
          "For definite integrals only"
        ],
        answer: 1,
        why: "Any constant differentiates to zero."
      },
      {
        q: "∫ 5 dx =",
        options: [
          "5 + c",
          "5x + c",
          "0",
          "x⁵ + c"
        ],
        answer: 1,
        why: "5 = 5x⁰ → 5x."
      }
    ],
    written: {
      prompt: "Find the area enclosed between the curve y = 4x − x² and the x-axis. Show all your working.",
      outline: "Roots: x(4 − x) = 0 → x = 0, 4. ∫₀⁴ (4x − x²) dx = [2x² − x³/3]₀⁴ = 32 − 64/3 = 32/3 ≈ 10.67 square units."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "series-as",
    grade: 12,
    title: "Arithmetic and geometric progressions",
    summary: "The nth term and sum of arithmetic and geometric progressions, and the sum to infinity of a convergent geometric progression.",
    sections: [
      {
        title: "Arithmetic progressions",
        body: "An **arithmetic progression (AP)** adds the same **common difference d** each time.\n\n- nth term: **uₙ = a + (n − 1)d**\n- sum of n terms: **Sₙ = n/2 [2a + (n − 1)d]** = n/2 (first + last)\n\n**Example:** 5, 8, 11, …\na = 5, d = 3.\nu₂₀ = 5 + 19 × 3 = **62**.\nS₂₀ = 10 × (10 + 57) = **670**.\n\n**Mauritian example:** Leena saves Rs 500 in January and Rs 100 more each month than the month before. In a year she saves\nS₁₂ = 6 × [1000 + 11 × 100] = 6 × 2100 = **Rs 12 600**.\n\n**Solving for a and d:** when two facts are given (for example, a term and a sum), write two equations and solve them simultaneously.\n\nThe sum of the first n whole numbers is n(n + 1)/2: an AP with a = 1 and d = 1."
      },
      {
        title: "Geometric progressions",
        body: "A **geometric progression (GP)** multiplies by the same **common ratio r** each time.\n\n- nth term: **uₙ = arⁿ⁻¹**\n- sum of n terms: **Sₙ = a(1 − rⁿ)/(1 − r)** (or a(rⁿ − 1)/(r − 1) when r > 1)\n\n**Example:** 3, 6, 12, …\na = 3, r = 2. u₈ = 3 × 2⁷ = 384. S₈ = 3(2⁸ − 1)/(2 − 1) = **765**.\n\n**Sum to infinity:** if **|r| < 1** the terms shrink and the sum approaches a limit:\n\n**S∞ = a/(1 − r)**\n\nExample: 81 + 27 + 9 + … has r = ⅓, so S∞ = 81 ÷ ⅔ = **121.5**.\n\nIf |r| ≥ 1, the GP **diverges** and has no sum to infinity.\n\n**AP or GP?** Check differences (constant → AP) and ratios (constant → GP).\n\n**Using logarithms:** to find the first term that exceeds a value, solve an inequality like 2ⁿ > 1000 by trial or logarithms: n = 10."
      }
    ],
    facts: [
      {
        name: "AP nth term and sum",
        note: "uₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d]."
      },
      {
        name: "GP nth term",
        note: "uₙ = arⁿ⁻¹."
      },
      {
        name: "GP sum",
        note: "Sₙ = a(1 − rⁿ)/(1 − r)."
      },
      {
        name: "Sum to infinity",
        note: "S∞ = a/(1 − r), only when |r| < 1."
      }
    ],
    quiz: [
      {
        q: "The 15th term of 4, 7, 10, … is:",
        options: [
          "49",
          "46",
          "45",
          "43"
        ],
        answer: 1,
        why: "4 + 14 × 3 = 46."
      },
      {
        q: "Sum to infinity of 12 + 6 + 3 + …?",
        options: [
          "21",
          "36",
          "24",
          "18"
        ],
        answer: 2,
        why: "a = 12, r = ½: 12 ÷ ½ = 24."
      },
      {
        q: "A GP has first term 2 and ratio 3. Its 5th term is:",
        options: [
          "162",
          "486",
          "54",
          "30"
        ],
        answer: 0,
        why: "2 × 3⁴ = 2 × 81 = 162."
      },
      {
        q: "Sum of the first 10 terms of the AP with a = 1, d = 2?",
        options: [
          "19",
          "55",
          "110",
          "100"
        ],
        answer: 3,
        why: "5 × (2 + 18) = 100 (the first 10 odd numbers)."
      }
    ],
    written: {
      prompt: "(a) The third term of an arithmetic progression is 11 and the sum of the first 10 terms is 185. Find the first term, the common difference and the 20th term. (b) A geometric progression has first term 8 and sum to infinity 32. Find the common ratio.",
      outline: "(a) a + 2d = 11; 5(2a + 9d) = 185 → 2a + 9d = 37. Substitute a = 11 − 2d: 22 + 5d = 37 → d = 3, a = 5. u₂₀ = 5 + 19 × 3 = 62. (b) 8/(1 − r) = 32 → 1 − r = ¼ → r = ¾ (|r| < 1 so valid)."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "statistics-as",
    grade: 12,
    title: "Representation of data and permutations",
    summary: "Displaying and summarising data with histograms, box plots, mean and standard deviation, and counting arrangements and selections.",
    sections: [
      {
        title: "Representing data",
        body: "**Histograms** with unequal class widths plot **frequency density** on the vertical axis:\n\n**frequency density = frequency ÷ class width**\n\nThe **area** of each bar is proportional to its frequency. A class 10–20 with frequency 30 has density **3**.\n\n**Cumulative frequency graphs** are plotted at the **upper class boundary**; read the median at n/2, quartiles at n/4 and 3n/4.\n\n**Box-and-whisker plots** show minimum, Q₁, median, Q₃, maximum. The **interquartile range (IQR) = Q₃ − Q₁**. A common rule marks as an outlier any value more than 1.5 × IQR beyond a quartile.\n\n**Stem-and-leaf diagrams** keep the raw data and need a **key** (e.g. 4 | 7 means 47). Back-to-back versions compare two groups.\n\n**Choosing a measure:** the median and IQR resist outliers; the mean and standard deviation use every value."
      },
      {
        title: "Mean, variance and standard deviation",
        body: "**Mean** x̄ = Σx / n.\n\n**Variance** σ² = Σx²/n − x̄²; the **standard deviation** σ is its square root.\n\n**Example:** 2, 4, 4, 5, 10.\nΣx = 25, x̄ = 5. Σx² = 4 + 16 + 16 + 25 + 100 = 161.\nσ² = 161/5 − 25 = 7.2, σ = **2.68**.\n\nFor a frequency table use Σfx and Σfx² with n = Σf.\n\n**Coded data:** if you are given sums for (x − b), the mean shifts back but the spread does not.\nn = 10, Σ(x − 50) = 30, Σ(x − 50)² = 690.\nMean of (x − 50) = 3, so **x̄ = 53**.\nVariance = 690/10 − 3² = **60** (same for x and x − 50).\n\nAdding a constant to every value changes the mean but **not** the standard deviation; multiplying every value by k multiplies both by k."
      },
      {
        title: "Permutations and combinations",
        body: "- n different objects in a row: **n!** ways.\n- With repeats: divide by the factorial of each repeat. LAGOON has 6 letters with two Os: 6!/2! = **360**.\n- **Permutations** (order matters), choosing r from n: ⁿPᵣ = n!/(n − r)!\n- **Combinations** (order does not matter): ⁿCᵣ = n!/(r!(n − r)!)\n\n**Examples:**\n- Arrange the letters of MAURITIUS: 9 letters with two Us and two Is: 9!/(2! × 2!) = **90 720**.\n- Choose a committee of 3 from 8 people: ⁸C₃ = **56**.\n- 5 people in a row with Priya and Ravi together: treat the pair as one item: 4! × 2! = **48**.\n- ...and with Priya and Ravi **apart**: 5! − 48 = **72**.\n\n**At least one:** often easier as total minus the cases with none.\n\nAsk first: does order matter (permutation) or not (combination)?"
      }
    ],
    facts: [
      {
        name: "Frequency density",
        note: "Frequency ÷ class width; histogram bar area is proportional to frequency."
      },
      {
        name: "Variance",
        note: "σ² = Σx²/n − x̄²; standard deviation σ = √variance."
      },
      {
        name: "Arrangements with repeats",
        note: "n! divided by the factorial of each repeated group."
      },
      {
        name: "Permutations and combinations",
        note: "ⁿPᵣ = n!/(n − r)! (order matters); ⁿCᵣ = n!/(r!(n − r)!) (order does not matter)."
      },
      {
        name: "IQR and outliers",
        note: "IQR = Q₃ − Q₁; an outlier is often taken as more than 1.5 × IQR beyond a quartile."
      }
    ],
    quiz: [
      {
        q: "A class 10–20 has frequency 30. What is its frequency density?",
        options: [
          "30",
          "3",
          "300",
          "1.5"
        ],
        answer: 1,
        why: "30 ÷ 10 = 3."
      },
      {
        q: "How many arrangements are there of the letters of LAGOON?",
        options: [
          "720",
          "120",
          "360",
          "180"
        ],
        answer: 2,
        why: "6!/2! = 720/2 = 360, dividing by 2! for the two Os."
      },
      {
        q: "In how many ways can 2 people be chosen from 7?",
        options: [
          "42",
          "14",
          "49",
          "21"
        ],
        answer: 3,
        why: "⁷C₂ = 7 × 6 / 2 = 21; order does not matter."
      },
      {
        q: "Find the variance of 3, 5, 7 (to 2 d.p.).",
        options: [
          "2.67",
          "1.63",
          "8.00",
          "4.00"
        ],
        answer: 0,
        why: "Σx² = 83, so 83/3 − 5² = 8/3 ≈ 2.67."
      }
    ],
    written: {
      prompt: "(a) The marks of 10 students give Σx = 620 and Σx² = 39 160. Find the mean and the standard deviation. (b) A team of 4 is chosen from 6 girls and 5 boys. How many teams include at least one girl and at least one boy?",
      outline: "(a) x̄ = 62. Variance = 39 160/10 − 62² = 3 916 − 3 844 = 72; standard deviation = √72 ≈ 8.49. (b) Total ¹¹C₄ = 330. All girls ⁶C₄ = 15; all boys ⁵C₄ = 5. Teams = 330 − 15 − 5 = 310."
    },
    cards: [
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
      ]
    ]
  },
  {
    id: "revision-as-maths",
    grade: 12,
    title: "AS revision: Pure Mathematics 1",
    summary: "A structured review of the AS pure topics with mixed practice and the exam habits that earn marks.",
    sections: [
      {
        title: "The AS toolkit at a glance",
        body: "| Topic | Must-know |\n|---|---|\n| Quadratics | completed square, b² − 4ac, inequalities |\n| Functions | fg, f⁻¹, domain and range, transformations |\n| Coordinate geometry | y − y₁ = m(x − x₁), m₁m₂ = −1, circle equation |\n| Circular measure | s = rθ, A = ½r²θ |\n| Trigonometry | exact values, sin²θ + cos²θ = 1, all solutions in range |\n| Binomial | ⁿCᵣ aⁿ⁻ʳ bʳ |\n| Series | AP and GP terms and sums, S∞ = a/(1 − r) |\n| Differentiation | power and chain rules, tangents, stationary points, rates |\n| Integration | reverse power rule, + c, areas, volumes of revolution |\n\n**Plan your revision:** list each topic, rate your confidence 1–3, and spend most time on the 1s. Do past-style questions **under timed conditions** at least once a week."
      },
      {
        title: "Mixed worked example",
        body: "**Curve: y = x² − 4x + 7.**\n\n**(a) Completed square:** (x − 2)² − 4 + 7 = **(x − 2)² + 3**; minimum point **(2, 3)**, so the curve never meets the x-axis (discriminant 16 − 28 < 0 agrees).\n\n**(b) Area** between the curve, the x-axis, x = 0 and x = 3:\n∫₀³ (x² − 4x + 7) dx = [x³/3 − 2x² + 7x]₀³ = 9 − 18 + 21 = **12 square units**.\n\n**(c) Tangent at x = 3:** y = 9 − 12 + 7 = 4. dy/dx = 2x − 4 = 2. Tangent: y − 4 = 2(x − 3), so **y = 2x − 2**.\n\nOne curve, four topics: this is how exam questions are often built. Each part usually feeds the next, so if you cannot do part (a), **use the given answer** and carry on."
      },
      {
        title: "Exam technique",
        body: "- **Read the command word.** 'Show that' means every step must be visible; 'Hence' means use the previous part.\n- **Exact answers:** leave √, π and fractions unless the question asks for decimals. Otherwise give **3 significant figures** (angles in degrees to 1 d.p.).\n- **Radians:** arcs, sectors and calculus with trig need radian mode.\n- **Check the interval** in trig equations and the **domain** in function questions.\n- **Do not lose + c** on indefinite integrals.\n- **Marks guide time:** about 1.5 minutes per mark. Move on if stuck and return later.\n- **Sketch** graphs: a quick sketch catches sign errors in inequalities and areas.\n- **Check answers** by substituting back where it is quick, for example roots of a quadratic."
      }
    ],
    facts: [
      {
        name: "Exact form",
        note: "Keep surds, π and fractions unless decimals are asked for; otherwise 3 significant figures."
      },
      {
        name: "Show that",
        note: "Every step must be shown; the given answer must be reached, not assumed."
      },
      {
        name: "Hence",
        note: "Use the result of the previous part to answer the next one."
      },
      {
        name: "Indefinite integrals",
        note: "Always add the constant of integration, + c."
      }
    ],
    quiz: [
      {
        q: "∫ 6x² dx =",
        options: [
          "12x + c",
          "2x³ + c",
          "6x³ + c",
          "3x² + c"
        ],
        answer: 1,
        why: "Increase the power by one and divide: 6x³/3 = 2x³, plus c."
      },
      {
        q: "How many real roots does x² + 4x + 4 = 0 have?",
        options: [
          "None",
          "Two distinct",
          "One repeated",
          "Three"
        ],
        answer: 2,
        why: "b² − 4ac = 16 − 16 = 0, so one repeated root (x = −2)."
      },
      {
        q: "Sum to infinity of a GP with a = 5 and r = 0.5?",
        options: [
          "10",
          "2.5",
          "5",
          "20"
        ],
        answer: 0,
        why: "5 ÷ (1 − 0.5) = 10."
      },
      {
        q: "Convert 2π/3 radians to degrees.",
        options: [
          "60°",
          "240°",
          "150°",
          "120°"
        ],
        answer: 3,
        why: "2π/3 × 180/π = 120°."
      }
    ],
    written: {
      prompt: "The curve C has equation y = x² − 4x + 7. (a) Write the equation in completed-square form and state the minimum point. (b) Find the area enclosed by C, the x-axis and the lines x = 0 and x = 3. (c) Find the equation of the tangent to C at the point where x = 3.",
      outline: "(a) (x − 2)² + 3; minimum (2, 3). (b) [x³/3 − 2x² + 7x] from 0 to 3 = 9 − 18 + 21 = 12. (c) Point (3, 4); dy/dx = 2x − 4 = 2; tangent y − 4 = 2(x − 3) → y = 2x − 2. Method marks for each technique, accuracy marks for each answer."
    },
    cards: [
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
      ]
    ]
  }
];
