import type { HsLesson } from "../types";

// Grade 10 maths: the full year, one lesson per unit of the year plan, in order.

export const g10Maths: HsLesson[] = [
  {
    id: "number-g10",
    grade: 10,
    title: "Number: surds, bounds and standard form",
    summary: "Simplifying square roots, finding the limits of rounded measurements, and working with very large and very small numbers.",
    sections: [
      {
        title: "Surds",
        body: "A **surd** is a square root that is not a whole number, such as √2 or √7. Leaving it as a surd keeps the answer **exact**.\n\n**Rules:**\n- √a × √b = √(ab), so √3 × √12 = √36 = 6\n- √(a ÷ b) = √a ÷ √b\n\n**Simplifying:** find the largest **square factor**.\n- √12 = √4 × √3 = **2√3**\n- √50 = √25 × √2 = **5√2**\n- √18 + √8 = 3√2 + 2√2 = **5√2** (like terms, just as 3x + 2x = 5x)\n\n**Rationalising the denominator:** multiply top and bottom by the surd on the bottom.\n\n6/√3 = (6 × √3)/(√3 × √3) = 6√3/3 = **2√3**\n\n**Expanding brackets:** (2 + √3)(2 − √3) = 4 − 2√3 + 2√3 − 3 = **1**. The surds cancel because this is a difference of two squares."
      },
      {
        title: "Upper and lower bounds",
        body: "A measurement rounded to a given accuracy could be **half a unit** either side.\n\nA length of 7.4 cm (to 1 d.p.) lies in **7.35 ≤ l < 7.45**. The **lower bound** is 7.35 cm and the **upper bound** is 7.45 cm.\n\nA mass of 60 kg to the nearest 10 kg: bounds **55 kg** and **65 kg**.\n\n**Calculating with bounds:**\n\n| To find the largest… | use |\n|---|---|\n| a + b or a × b | upper + upper, upper × upper |\n| a − b | upper − **lower** |\n| a ÷ b | upper ÷ **lower** |\n\n**Example:** a rectangle is 12 cm by 8 cm, each to the nearest cm.\n- Upper bound of area = 12.5 × 8.5 = **106.25 cm²**\n- Lower bound of area = 11.5 × 7.5 = **86.25 cm²**\n\nFor the *smallest* difference or quotient, swap: lower − upper, lower ÷ upper."
      },
      {
        title: "Standard form",
        body: "**Standard form** writes a number as **A × 10ⁿ**, where **1 ≤ A < 10** and n is a whole number.\n\n- 340 000 = **3.4 × 10⁵**\n- 0.000 45 = **4.5 × 10⁻⁴** (negative power for numbers below 1)\n- The Earth is about 150 000 000 km from the Sun = **1.5 × 10⁸ km**\n\n**Multiplying:** multiply the numbers, add the powers.\n(3 × 10⁵) × (4 × 10³) = 12 × 10⁸ = **1.2 × 10⁹** (adjust so A is below 10)\n\n**Dividing:** divide the numbers, subtract the powers.\n(8 × 10⁶) ÷ (2 × 10⁻²) = 4 × 10⁶⁻⁽⁻²⁾ = **4 × 10⁸**\n\n**Adding:** change to ordinary numbers first. 3 × 10⁴ + 5 × 10³ = 30 000 + 5 000 = 35 000 = **3.5 × 10⁴**"
      }
    ],
    facts: [
      {
        name: "Simplifying surds",
        note: "√(ab) = √a × √b. Take out the largest square factor: √12 = 2√3."
      },
      {
        name: "Rationalising",
        note: "Multiply top and bottom by the surd in the denominator: a/√b = a√b/b."
      },
      {
        name: "Bounds",
        note: "A value rounded to a unit lies within half a unit either side. Largest a − b = upper − lower; largest a ÷ b = upper ÷ lower."
      },
      {
        name: "Standard form",
        note: "A × 10ⁿ with 1 ≤ A < 10. Multiply: add powers. Divide: subtract powers."
      }
    ],
    quiz: [
      {
        q: "Simplify √72.",
        options: [
          "4√2",
          "6√2",
          "2√6",
          "12√6"
        ],
        answer: 1,
        why: "72 = 36 × 2, so √72 = 6√2."
      },
      {
        q: "Rationalise 10/√5.",
        options: [
          "√5",
          "5√2",
          "2√5",
          "10√5"
        ],
        answer: 2,
        why: "10√5/5 = 2√5."
      },
      {
        q: "A mass is 60 kg to the nearest 10 kg. What is its lower bound?",
        options: [
          "59.5 kg",
          "65 kg",
          "50 kg",
          "55 kg"
        ],
        answer: 3,
        why: "Half of 10 kg is 5 kg, so the lower bound is 60 − 5 = 55 kg."
      },
      {
        q: "Work out (6 × 10⁴) × (5 × 10³) in standard form.",
        options: [
          "3 × 10⁸",
          "3 × 10⁷",
          "30 × 10¹²",
          "1.1 × 10⁸"
        ],
        answer: 0,
        why: "6 × 5 = 30 and 10⁴ × 10³ = 10⁷, giving 30 × 10⁷ = 3 × 10⁸."
      }
    ],
    written: {
      prompt: "A rectangular field in Flacq is 40 m long and 25 m wide, each measured to the nearest metre. (a) Find the upper and lower bounds of its perimeter. (b) Find the upper and lower bounds of its area. (c) Without a calculator, simplify (√8 + √2)².",
      outline: "(a) Bounds of length 39.5 and 40.5, width 24.5 and 25.5. Upper perimeter 2(40.5 + 25.5) = 132 m; lower 2(39.5 + 24.5) = 128 m. (b) Upper area 40.5 × 25.5 = 1 032.75 m²; lower 39.5 × 24.5 = 967.75 m². (c) 8 + 2√16 + 2 = 8 + 8 + 2 = 18 (or √8 = 2√2, so (3√2)² = 18)."
    },
    cards: [
      [
        "Simplify √50",
        "5√2"
      ],
      [
        "Bounds of 7.4 to 1 d.p.",
        "7.35 ≤ x < 7.45"
      ],
      [
        "Largest value of a − b uses…",
        "Upper bound of a minus lower bound of b."
      ],
      [
        "0.000 45 in standard form",
        "4.5 × 10⁻⁴"
      ]
    ]
  },
  {
    id: "algebraic-fractions",
    grade: 10,
    title: "Algebraic fractions",
    summary: "Simplifying, adding, multiplying and dividing fractions with letters, and solving equations that contain them.",
    sections: [
      {
        title: "Simplifying, multiplying and dividing",
        body: "Algebraic fractions follow the **same rules as number fractions**.\n\n**Simplifying:** factorise top and bottom fully, then cancel **common factors** (never single terms).\n\n(x² − 9)/(x² + 3x) = (x − 3)(x + 3) / x(x + 3) = **(x − 3)/x**\n\nYou may not cancel the x in (x + 3)/x: x is not a factor of the top.\n\n**Multiplying:** factorise, cancel, then multiply across.\n\n(2x/5) × (10/x²) = 20x/5x² = **4/x**\n\n**Dividing:** keep, change, flip.\n\n(x + 1)/4 ÷ (x + 1)/12 = (x + 1)/4 × 12/(x + 1) = **3**"
      },
      {
        title: "Adding and subtracting",
        body: "Find a **common denominator**, just as with ½ + ⅓ = 3/6 + 2/6.\n\n**Example 1:** x/3 + x/4 = 4x/12 + 3x/12 = **7x/12**\n\n**Example 2:** 2/x + 3/(x + 1)\n- Common denominator: x(x + 1)\n- = 2(x + 1)/x(x + 1) + 3x/x(x + 1)\n- = (2x + 2 + 3x)/x(x + 1) = **(5x + 2)/x(x + 1)**\n\n**Watch the minus sign:** in 5/(x − 2) − 3/(x + 1), the top becomes 5(x + 1) − 3(x − 2) = 5x + 5 − 3x + 6 = **2x + 11**. Put the second numerator in brackets so the minus applies to every term."
      },
      {
        title: "Solving equations with fractions",
        body: "Multiply **every term** by the common denominator to clear the fractions, then solve.\n\n**Solve 3/x + 2/(x − 1) = 2.**\n\nMultiply through by x(x − 1):\n- 3(x − 1) + 2x = 2x(x − 1)\n- 5x − 3 = 2x² − 2x\n- 2x² − 7x + 3 = 0\n- (2x − 1)(x − 3) = 0\n- **x = ½ or x = 3**\n\n**Check** x = 3: 3/3 + 2/2 = 1 + 1 = 2 ✓\n\nAlways check that no answer makes a denominator zero; such a value must be rejected."
      }
    ],
    facts: [
      {
        name: "Cancelling",
        note: "Factorise fully first; cancel only common factors, never terms joined by + or −."
      },
      {
        name: "Adding fractions",
        note: "Use a common denominator; put the second numerator in brackets when subtracting."
      },
      {
        name: "Dividing fractions",
        note: "Multiply by the reciprocal of the second fraction."
      },
      {
        name: "Fractional equations",
        note: "Multiply every term by the common denominator, solve, and reject any value that makes a denominator zero."
      }
    ],
    quiz: [
      {
        q: "Simplify 6x²/9x.",
        options: [
          "2x",
          "3x/2",
          "2x/3",
          "x/3"
        ],
        answer: 2,
        why: "Divide top and bottom by 3x: 6x²/9x = 2x/3."
      },
      {
        q: "Simplify (x² − 4)/(x − 2).",
        options: [
          "x − 2",
          "x² − 2",
          "2",
          "x + 2"
        ],
        answer: 3,
        why: "x² − 4 = (x − 2)(x + 2); cancel (x − 2)."
      },
      {
        q: "Write 1/x + 1/(2x) as one fraction.",
        options: [
          "3/(2x)",
          "2/(3x)",
          "1/(3x)",
          "2/x"
        ],
        answer: 0,
        why: "2/(2x) + 1/(2x) = 3/(2x)."
      },
      {
        q: "Simplify (x/3) ÷ (x²/6).",
        options: [
          "x/2",
          "2/x",
          "2x",
          "x²/18"
        ],
        answer: 1,
        why: "x/3 × 6/x² = 6x/3x² = 2/x."
      }
    ],
    written: {
      prompt: "(a) Simplify fully (x² + 5x + 6)/(x² − 9). (b) Solve 2/(x + 1) + 3/(x − 1) = 2, showing all your working.",
      outline: "(a) (x + 2)(x + 3)/(x − 3)(x + 3) = (x + 2)/(x − 3). (b) Multiply by (x + 1)(x − 1): 2(x − 1) + 3(x + 1) = 2(x² − 1) → 5x + 1 = 2x² − 2 → 2x² − 5x − 3 = 0 → (2x + 1)(x − 3) = 0 → x = 3 or x = −½. Check, e.g. x = 3: 2/4 + 3/2 = 2."
    },
    cards: [
      [
        "First step in simplifying an algebraic fraction",
        "Factorise the top and the bottom fully."
      ],
      [
        "Can you cancel the x in (x + 3)/x?",
        "No: x is not a factor of x + 3."
      ],
      [
        "How do you clear fractions in an equation?",
        "Multiply every term by the common denominator."
      ]
    ]
  },
  {
    id: "quadratics",
    grade: 10,
    title: "Quadratic equations",
    summary: "Factorising, the quadratic formula, and solving problems that lead to quadratics.",
    sections: [
      {
        title: "Solving by factorising",
        body: "A **quadratic equation** has the form **ax² + bx + c = 0**.\n\nTo factorise x² + bx + c, find two numbers that **multiply to c** and **add to b**.\n\nx² + 5x + 6 = 0 → (x + 2)(x + 3) = 0 → **x = −2 or x = −3**\n\nIf a product is zero, one of the factors must be zero. Always set the equation **equal to zero first**.\n\nDifference of two squares: x² − 9 = (x − 3)(x + 3), so x = ±3."
      },
      {
        title: "The quadratic formula",
        body: "When it will not factorise, use:\n\n**x = (−b ± √(b² − 4ac)) ÷ 2a**\n\nSolve 2x² − 3x − 4 = 0: a = 2, b = −3, c = −4.\n- b² − 4ac = 9 + 32 = 41\n- x = (3 ± √41) ÷ 4\n- **x ≈ 2.35 or x ≈ −0.85** (2 d.p.)\n\nThe **discriminant** b² − 4ac tells you how many solutions: positive → two, zero → one, negative → none (no real roots)."
      }
    ],
    facts: [
      {
        name: "Quadratic formula",
        note: "x = (−b ± √(b² − 4ac)) ÷ 2a."
      },
      {
        name: "Discriminant",
        note: "b² − 4ac: positive two roots, zero one root, negative no real roots."
      },
      {
        name: "Factorising x² + bx + c",
        note: "Find two numbers that multiply to c and add to b."
      }
    ],
    quiz: [
      {
        q: "Solve x² − 7x + 12 = 0",
        options: [
          "x = 3 or 4",
          "x = −3 or −4",
          "x = 2 or 6",
          "x = 1 or 12"
        ],
        answer: 0,
        why: "(x − 3)(x − 4) = 0."
      },
      {
        q: "Factorise x² − 25",
        options: [
          "(x − 5)²",
          "(x − 5)(x + 5)",
          "(x + 25)(x − 1)",
          "x(x − 25)"
        ],
        answer: 1,
        why: "Difference of two squares."
      },
      {
        q: "The discriminant of x² + 2x + 5 is:",
        options: [
          "−16",
          "24",
          "16",
          "−4"
        ],
        answer: 0,
        why: "4 − 20 = −16, so no real roots."
      },
      {
        q: "Solve x² = 3x",
        options: [
          "x = 3",
          "x = 0 or 3",
          "x = ±3",
          "x = 0"
        ],
        answer: 1,
        why: "x² − 3x = 0 → x(x − 3) = 0."
      }
    ],
    written: {
      prompt: "A rectangular garden is 3 m longer than it is wide. Its area is 40 m². Form a quadratic equation, solve it, and find the dimensions of the garden.",
      outline: "Width x, length x + 3. x(x + 3) = 40 → x² + 3x − 40 = 0 → (x + 8)(x − 5) = 0 → x = 5 (reject −8). Garden 5 m by 8 m. Rejection of negative root explained."
    },
    cards: [
      [
        "Quadratic formula",
        "x = (−b ± √(b² − 4ac)) / 2a"
      ],
      [
        "Discriminant negative means ...",
        "No real roots."
      ],
      [
        "First step before factorising",
        "Rearrange so the equation equals zero."
      ]
    ]
  },
  {
    id: "functions-g10",
    grade: 10,
    title: "Functions and graphs",
    summary: "Function notation, composite and inverse functions, and drawing and using the graphs of common functions.",
    sections: [
      {
        title: "Function notation, composite and inverse",
        body: "A **function** turns each input into one output. f(x) = 2x + 3 means “double, then add 3”.\n\n- f(4) = 2(4) + 3 = **11**\n- f(−1) = −2 + 3 = **1**\n\n**Composite function:** fg(x) means **do g first, then f**.\n\nWith f(x) = 2x + 3 and g(x) = x²:\n- fg(2) = f(4) = **11**\n- gf(2) = g(7) = **49** (order matters!)\n- fg(x) = 2x² + 3\n\n**Inverse function** f⁻¹ undoes f. To find it:\n1. Write y = 2x + 3\n2. Make x the subject: x = (y − 3)/2\n3. Swap letters: **f⁻¹(x) = (x − 3)/2**\n\nCheck: f(4) = 11 and f⁻¹(11) = 8/2 = 4 ✓"
      },
      {
        title: "Shapes of graphs",
        body: "Recognise these shapes:\n\n| Function | Shape |\n|---|---|\n| y = mx + c | straight line, gradient m, crosses y-axis at c |\n| y = ax² + bx + c | **parabola**: U-shape if a > 0, ∩-shape if a < 0 |\n| y = ax³ + … | S-shaped **cubic** curve |\n| y = k/x | **reciprocal**: two branches, never touching the axes (asymptotes) |\n| y = aˣ | **exponential**: rises ever more steeply, passes through (0, 1) |\n\n**Drawing a curve:** make a table of values, plot carefully, and join with a **smooth curve** (not straight segments).\n\n**Gradient of a curve** at a point: draw a **tangent** there and find its gradient (rise ÷ run)."
      },
      {
        title: "Solving equations with graphs",
        body: "The solutions of f(x) = 0 are where the graph **crosses the x-axis**.\n\nFor y = x² − 2x − 3:\n\n| x | −2 | −1 | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|---|---|\n| y | 5 | 0 | −3 | −4 | −3 | 0 | 5 |\n\n- Roots: **x = −1 and x = 3**\n- Line of symmetry **x = 1**; minimum point **(1, −4)**\n\nTo solve a different equation, rearrange it into **curve = line**. For x² − 2x − 3 = 2x − 3, draw the line y = 2x − 3 on the same axes. The graphs meet at **x = 0 and x = 4**, which are the solutions."
      }
    ],
    facts: [
      {
        name: "Composite function",
        note: "fg(x) = f(g(x)): apply g first, then f."
      },
      {
        name: "Inverse function",
        note: "Write y = f(x), make x the subject, then swap x and y. f⁻¹ undoes f."
      },
      {
        name: "Graph shapes",
        note: "Linear: line; quadratic: parabola; cubic: S-shape; reciprocal y = k/x: two branches with asymptotes on the axes."
      },
      {
        name: "Graphical solutions",
        note: "Solutions of f(x) = g(x) are the x-values where the two graphs intersect."
      }
    ],
    quiz: [
      {
        q: "If f(x) = 3x − 5, what is f(−2)?",
        options: [
          "1",
          "−1",
          "11",
          "−11"
        ],
        answer: 3,
        why: "3(−2) − 5 = −6 − 5 = −11."
      },
      {
        q: "f(x) = x + 4 and g(x) = 2x. Find fg(3).",
        options: [
          "10",
          "14",
          "7",
          "24"
        ],
        answer: 0,
        why: "g(3) = 6 first, then f(6) = 10."
      },
      {
        q: "f(x) = (x + 1)/2. What is f⁻¹(x)?",
        options: [
          "2x + 1",
          "2x − 1",
          "(x − 1)/2",
          "1/(x + 1)"
        ],
        answer: 1,
        why: "y = (x + 1)/2 gives x = 2y − 1, so f⁻¹(x) = 2x − 1."
      },
      {
        q: "What does the graph of y = 6/x look like?",
        options: [
          "A straight line through the origin",
          "A U-shaped parabola",
          "Two curves in opposite quadrants that approach the axes",
          "An S-shaped cubic"
        ],
        answer: 2,
        why: "y = k/x is a reciprocal graph with two branches and the axes as asymptotes."
      }
    ],
    written: {
      prompt: "(a) Copy and complete a table of values for y = x² − 2x − 3 for x = −2 to 4. (b) Draw the graph. (c) Use it to solve x² − 2x − 3 = 0. (d) By drawing a suitable straight line, solve x² − 4x = 0, and state the equation of the line you used.",
      outline: "(a) y = 5, 0, −3, −4, −3, 0, 5. (b) Smooth U-shaped curve, minimum (1, −4). (c) x = −1 or x = 3. (d) x² − 4x = 0 is the same as x² − 2x − 3 = 2x − 3, so draw y = 2x − 3; intersections at x = 0 and x = 4."
    },
    cards: [
      [
        "fg(x): which function first?",
        "g first, then f."
      ],
      [
        "Steps to find f⁻¹(x)",
        "y = f(x), make x the subject, swap x and y."
      ],
      [
        "Shape of y = x² with a > 0",
        "U-shaped parabola."
      ],
      [
        "Roots of f(x) = 0 on a graph",
        "Where the curve crosses the x-axis."
      ]
    ]
  },
  {
    id: "trigonometry",
    grade: 10,
    title: "Trigonometry in right-angled triangles",
    summary: "Sine, cosine and tangent, finding sides and angles, and angles of elevation.",
    sections: [
      {
        title: "SOH CAH TOA",
        body: "Label the sides from the angle θ: **hypotenuse** (longest), **opposite** (facing θ), **adjacent** (next to θ).\n\n- **sin θ = Opposite ÷ Hypotenuse**\n- **cos θ = Adjacent ÷ Hypotenuse**\n- **tan θ = Opposite ÷ Adjacent**\n\n**Finding a side:** θ = 35°, hypotenuse = 12 cm, find the opposite. sin 35° = O ÷ 12, so O = 12 × sin 35° ≈ **6.88 cm**.\n\n**Finding an angle:** opposite = 5, adjacent = 8. tan θ = 5/8, θ = tan⁻¹(0.625) ≈ **32.0°**."
      },
      {
        title: "Elevation and depression",
        body: "The **angle of elevation** is measured **up** from the horizontal; the **angle of depression** is measured **down** from the horizontal.\n\n*From 50 m away, the angle of elevation of the top of a tower is 28°. Height = 50 × tan 28° ≈ 26.6 m.*\n\nAlways draw a diagram, mark the right angle, and make sure your calculator is in **degrees** mode."
      }
    ],
    facts: [
      {
        name: "SOH CAH TOA",
        note: "sin = O/H, cos = A/H, tan = O/A."
      },
      {
        name: "Finding an angle",
        note: "Use the inverse function: sin⁻¹, cos⁻¹ or tan⁻¹."
      },
      {
        name: "Angle of elevation",
        note: "Measured upwards from the horizontal."
      }
    ],
    quiz: [
      {
        q: "Which ratio uses opposite and adjacent?",
        options: [
          "sin",
          "cos",
          "tan",
          "none"
        ],
        answer: 2,
        why: "tan = opposite ÷ adjacent."
      },
      {
        q: "Hypotenuse 10, angle 30°. Opposite side?",
        options: [
          "5",
          "8.66",
          "17.3",
          "20"
        ],
        answer: 0,
        why: "10 × sin 30° = 10 × 0.5 = 5."
      },
      {
        q: "cos θ = 0.5. θ = ?",
        options: [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        answer: 2,
        why: "cos 60° = 0.5."
      },
      {
        q: "The angle of depression is measured:",
        options: [
          "up from horizontal",
          "down from horizontal",
          "from vertical",
          "from the ground up"
        ],
        answer: 1,
        why: "Depression looks down from the horizontal."
      }
    ],
    written: {
      prompt: "A ladder 6 m long rests against a wall, making an angle of 72° with the ground. How high up the wall does it reach, and how far is its foot from the wall? Give answers to 2 decimal places.",
      outline: "Height = 6 sin 72° ≈ 5.71 m. Distance = 6 cos 72° ≈ 1.85 m. Diagram/labels, correct ratios, rounding and units."
    },
    cards: [
      [
        "sin θ =",
        "Opposite ÷ Hypotenuse"
      ],
      [
        "tan 45° =",
        "1"
      ],
      [
        "Calculator mode for these questions",
        "Degrees."
      ]
    ]
  },
  {
    id: "sine-cosine-rule",
    grade: 10,
    title: "Sine rule, cosine rule and area of a triangle",
    summary: "Finding sides, angles and areas in triangles that have no right angle.",
    sections: [
      {
        title: "The sine rule",
        body: "Label the triangle so that side **a** is opposite angle **A**, side **b** opposite **B** and side **c** opposite **C**.\n\n**Sine rule:** a/sin A = b/sin B = c/sin C\n\nUse it when you know a **side and its opposite angle**, plus one more side or angle.\n\n**Example:** A = 40°, B = 65°, a = 8 cm. Find b.\n- b/sin 65° = 8/sin 40°\n- b = 8 × sin 65° ÷ sin 40° = 8 × 0.9063 ÷ 0.6428\n- **b ≈ 11.3 cm**\n\nTo find an angle, flip it: sin A/a = sin B/b.\n\nCareful: sin x = 0.5 has two answers between 0° and 180° (30° and 150°). When finding an angle, the cosine rule avoids this problem."
      },
      {
        title: "The cosine rule",
        body: "**Cosine rule:** a² = b² + c² − 2bc cos A\n\nUse it when you know **two sides and the angle between them** (to find the third side) or **all three sides** (to find an angle).\n\n**Finding a side:** b = 5 cm, c = 7 cm, A = 60°.\n- a² = 25 + 49 − 2 × 5 × 7 × cos 60° = 74 − 35 = 39\n- **a = √39 ≈ 6.24 cm**\n\n**Finding an angle:** rearrange to **cos A = (b² + c² − a²)/2bc**.\n\nSides 5, 6 and 7 cm; find the angle C opposite 7:\n- cos C = (25 + 36 − 49)/(2 × 5 × 6) = 12/60 = 0.2\n- **C ≈ 78.5°**\n\nA negative cosine means the angle is **obtuse** (between 90° and 180°)."
      },
      {
        title: "Area of a triangle",
        body: "**Area = ½ab sin C**: two sides and the angle **between** them.\n\nFor the 5, 6, 7 triangle above: area = ½ × 5 × 6 × sin 78.5° ≈ 15 × 0.980 ≈ **14.7 cm²**.\n\n**Choosing the rule:**\n\n| You know | You want | Use |\n|---|---|---|\n| 2 sides + included angle | third side | cosine rule |\n| 3 sides | an angle | cosine rule |\n| a side and its opposite angle + one more | side or angle | sine rule |\n| 2 sides + included angle | area | ½ab sin C |\n\nThese rules are often used with **bearings**: draw a clear diagram, mark north lines, and find the angle inside the triangle first."
      }
    ],
    facts: [
      {
        name: "Sine rule",
        note: "a/sin A = b/sin B = c/sin C (side a is opposite angle A)."
      },
      {
        name: "Cosine rule",
        note: "a² = b² + c² − 2bc cos A; for an angle, cos A = (b² + c² − a²)/2bc."
      },
      {
        name: "Area of a triangle",
        note: "Area = ½ab sin C, where C is the angle between sides a and b."
      }
    ],
    quiz: [
      {
        q: "You know two sides and the angle between them. Which rule finds the third side?",
        options: [
          "Cosine rule",
          "Sine rule",
          "Pythagoras only",
          "The area formula"
        ],
        answer: 0,
        why: "Two sides and the included angle is the cosine rule case."
      },
      {
        q: "Find the area of a triangle with sides 6 cm and 10 cm and an included angle of 30°.",
        options: [
          "30 cm²",
          "15 cm²",
          "60 cm²",
          "7.5 cm²"
        ],
        answer: 1,
        why: "½ × 6 × 10 × sin 30° = 30 × 0.5 = 15 cm²."
      },
      {
        q: "A triangle has sides 3, 5 and 7 cm. What is its largest angle?",
        options: [
          "60°",
          "90°",
          "120°",
          "150°"
        ],
        answer: 2,
        why: "cos = (9 + 25 − 49)/30 = −0.5, so the angle is 120°."
      },
      {
        q: "In triangle ABC, a = 10, A = 30° and B = 90°. Find b.",
        options: [
          "5",
          "10√3",
          "10",
          "20"
        ],
        answer: 3,
        why: "b = 10 × sin 90° ÷ sin 30° = 10 × 1 ÷ 0.5 = 20."
      }
    ],
    written: {
      prompt: "From a jetty J, boat A is 5 km away and boat B is 8 km away. Angle AJB = 60°. (a) Find the distance AB. (b) Find the area of triangle AJB. (c) Find angle JAB to 1 decimal place.",
      outline: "(a) AB² = 25 + 64 − 2 × 5 × 8 × cos 60° = 89 − 40 = 49, so AB = 7 km. (b) ½ × 5 × 8 × sin 60° = 20 × 0.866 ≈ 17.3 km² (exactly 10√3). (c) Cosine rule: cos A = (5² + 7² − 8²)/(2 × 5 × 7) = 10/70 ≈ 0.1429, so angle JAB ≈ 81.8°. Correct rule chosen for each part."
    },
    cards: [
      [
        "Sine rule",
        "a/sin A = b/sin B = c/sin C"
      ],
      [
        "Cosine rule for a side",
        "a² = b² + c² − 2bc cos A"
      ],
      [
        "Area with two sides and included angle",
        "½ab sin C"
      ],
      [
        "Negative cosine of an angle means…",
        "The angle is obtuse."
      ]
    ]
  },
  {
    id: "mensuration-g10",
    grade: 10,
    title: "Arc length, sector area, volumes of cones and spheres",
    summary: "Measuring parts of circles and finding the volume and surface area of cones, spheres and shapes made from them.",
    sections: [
      {
        title: "Arcs and sectors",
        body: "A **sector** is a “slice” of a circle with angle θ at the centre. It is the fraction **θ/360** of the whole circle.\n\n- **Arc length** = θ/360 × 2πr\n- **Sector area** = θ/360 × πr²\n\n**Example:** r = 9 cm, θ = 80°.\n- Arc = 80/360 × 2 × π × 9 = **4π ≈ 12.6 cm**\n- Area = 80/360 × π × 81 = **18π ≈ 56.5 cm²**\n- Perimeter of the sector = arc + 2 radii = 4π + 18 ≈ **30.6 cm**\n\n**Working backwards:** if a sector of radius 6 cm has arc 5π cm, then θ/360 × 12π = 5π, so θ/360 = 5/12 and **θ = 150°**."
      },
      {
        title: "Cones and spheres",
        body: "| Solid | Volume | Surface area |\n|---|---|---|\n| Cone | ⅓πr²h | curved: πrl (l = slant height) |\n| Sphere | 4/3 πr³ | 4πr² |\n| Hemisphere | ⅔πr³ | curved: 2πr² |\n\nFor a cone, h is the **vertical** height and l is the **slant** height, linked by **l² = r² + h²**.\n\n**Cone:** r = 3 cm, h = 4 cm, so l = 5 cm.\n- Volume = ⅓ × π × 9 × 4 = **12π ≈ 37.7 cm³**\n- Curved surface = π × 3 × 5 = **15π ≈ 47.1 cm²**\n- Total surface (add the base πr² = 9π) = **24π ≈ 75.4 cm²**\n\n**Sphere:** r = 6 cm.\n- Volume = 4/3 × π × 216 = **288π ≈ 905 cm³**\n- Surface = 4 × π × 36 = **144π ≈ 452 cm²**"
      },
      {
        title: "Compound solids and units",
        body: "Split a compound shape into simple solids, find each part, then **add** (or subtract for a hole).\n\n**Example:** a glass paperweight is a cylinder of radius 2 cm and height 5 cm with a hemisphere of radius 2 cm on top.\n- Cylinder: π × 4 × 5 = 20π\n- Hemisphere: ⅔ × π × 8 = 16π/3\n- Total = 20π + 16π/3 = **76π/3 ≈ 79.6 cm³**\n\n**Units:** lengths in cm, areas in cm², volumes in cm³. **1 litre = 1 000 cm³.**\n\nKeep answers in terms of π until the last step to avoid rounding errors; give the final answer to 3 significant figures unless told otherwise."
      }
    ],
    facts: [
      {
        name: "Arc length",
        note: "θ/360 × 2πr."
      },
      {
        name: "Sector area",
        note: "θ/360 × πr²."
      },
      {
        name: "Cone",
        note: "Volume ⅓πr²h; curved surface πrl, with l² = r² + h²."
      },
      {
        name: "Sphere",
        note: "Volume 4/3 πr³; surface area 4πr². A hemisphere is half of each (plus the flat circle if closed)."
      }
    ],
    quiz: [
      {
        q: "Find the arc length of a sector with radius 6 cm and angle 60°.",
        options: [
          "π cm",
          "2π cm",
          "6π cm",
          "12π cm"
        ],
        answer: 1,
        why: "60/360 × 2π × 6 = ⅙ × 12π = 2π cm."
      },
      {
        q: "Find the area of a sector with radius 10 cm and angle 90°.",
        options: [
          "100π cm²",
          "50π cm²",
          "25π cm²",
          "5π cm²"
        ],
        answer: 2,
        why: "¼ × π × 100 = 25π cm²."
      },
      {
        q: "Find the volume of a cone with radius 3 cm and height 10 cm.",
        options: [
          "90π cm³",
          "10π cm³",
          "45π cm³",
          "30π cm³"
        ],
        answer: 3,
        why: "⅓ × π × 9 × 10 = 30π cm³."
      },
      {
        q: "Find the surface area of a sphere of radius 5 cm.",
        options: [
          "100π cm²",
          "500π/3 cm²",
          "25π cm²",
          "20π cm²"
        ],
        answer: 0,
        why: "4 × π × 25 = 100π cm². (500π/3 is its volume.)"
      }
    ],
    written: {
      prompt: "An ice-cream is a cone of radius 3 cm and height 12 cm, filled with ice-cream and topped by a hemisphere of ice-cream of radius 3 cm. (a) Find the volume of the cone in terms of π. (b) Find the volume of the hemisphere in terms of π. (c) Find the total volume to 3 significant figures. (d) What percentage of the ice-cream is in the hemisphere?",
      outline: "(a) ⅓ × π × 9 × 12 = 36π cm³. (b) ⅔ × π × 27 = 18π cm³. (c) 54π ≈ 170 cm³ (169.6). (d) 18π/54π = ⅓ ≈ 33.3%. Formulas stated, π kept until the end."
    },
    cards: [
      [
        "Arc length formula",
        "θ/360 × 2πr"
      ],
      [
        "Volume of a cone",
        "⅓πr²h"
      ],
      [
        "Volume of a sphere",
        "4/3 πr³"
      ],
      [
        "1 litre in cm³",
        "1 000 cm³"
      ]
    ]
  },
  {
    id: "geometry-proof",
    grade: 10,
    title: "Congruence and geometric proof",
    summary: "Proving that two triangles are congruent and writing short geometric proofs with a reason for every step.",
    sections: [
      {
        title: "Congruent triangles",
        body: "Two shapes are **congruent** if they are exactly the same shape **and** size (one could be turned or flipped to fit on the other).\n\nTwo triangles are congruent if one of these is true:\n\n| Condition | Meaning |\n|---|---|\n| **SSS** | all three sides equal |\n| **SAS** | two sides and the angle **between** them equal |\n| **ASA** (or AAS) | two angles and a corresponding side equal |\n| **RHS** | right angle, hypotenuse and one other side equal |\n\n**Not enough:**\n- **AAA**: same angles only proves the triangles are **similar** (same shape, maybe different size).\n- **SSA** with the angle not between the sides: two different triangles may be possible.\n\nOnce triangles are proved congruent, all their **corresponding** sides and angles are equal; this is often the point of the proof."
      },
      {
        title: "Angle facts you can quote",
        body: "Every step in a proof needs a **reason**. These are the standard ones:\n\n- Angles on a straight line add to **180°**\n- Angles at a point add to **360°**\n- **Vertically opposite** angles are equal\n- With parallel lines: **alternate** angles are equal (Z-shape), **corresponding** angles are equal (F-shape), **co-interior** angles add to 180° (C-shape)\n- Angles in a triangle add to **180°**\n- An **exterior angle** of a triangle equals the sum of the two interior opposite angles\n- Base angles of an **isosceles** triangle are equal\n- In a circle, the angle in a **semicircle** is 90°\n\nWrite reasons in full words: “alternate angles, AB parallel to DC”, not just “Z”."
      },
      {
        title: "Writing a proof",
        body: "**Prove that the diagonal AC of parallelogram ABCD splits it into two congruent triangles.**\n\n| Statement | Reason |\n|---|---|\n| AB = CD | opposite sides of a parallelogram are equal |\n| angle BAC = angle DCA | alternate angles, AB parallel to DC |\n| AC = CA | common side |\n| triangle ABC ≡ triangle CDA | **SAS** |\n\n**Tips:**\n- Name triangles with letters in **matching order** (A↔C, B↔D, C↔A).\n- State the three facts, each with a reason, **then** the condition.\n- Finish with what you were asked to show, e.g. “so angle ABC = angle CDA (corresponding parts of congruent triangles)”."
      }
    ],
    facts: [
      {
        name: "Congruence conditions",
        note: "SSS, SAS (included angle), ASA/AAS, RHS. AAA proves similarity only."
      },
      {
        name: "Parallel line angles",
        note: "Alternate angles equal, corresponding angles equal, co-interior angles add to 180°."
      },
      {
        name: "Exterior angle of a triangle",
        note: "Equals the sum of the two interior opposite angles."
      },
      {
        name: "Proof layout",
        note: "Each statement has a reason; end with the congruence condition and the conclusion asked for."
      }
    ],
    quiz: [
      {
        q: "Which is NOT a valid condition for congruent triangles?",
        options: [
          "SSS",
          "SAS",
          "AAA",
          "RHS"
        ],
        answer: 2,
        why: "Equal angles alone prove the triangles are similar, not that they are the same size."
      },
      {
        q: "The interior opposite angles of a triangle are 50° and 65°. What is the exterior angle?",
        options: [
          "65°",
          "50°",
          "130°",
          "115°"
        ],
        answer: 3,
        why: "The exterior angle equals 50° + 65° = 115°."
      },
      {
        q: "Alternate angles between parallel lines are:",
        options: [
          "equal",
          "supplementary (add to 180°)",
          "complementary (add to 90°)",
          "always 90°"
        ],
        answer: 0,
        why: "Alternate (Z) angles are equal."
      },
      {
        q: "Two right-angled triangles have equal hypotenuses and one other pair of equal sides. Which condition applies?",
        options: [
          "SSS",
          "RHS",
          "ASA",
          "They need not be congruent"
        ],
        answer: 1,
        why: "Right angle, Hypotenuse, Side: RHS."
      }
    ],
    written: {
      prompt: "The straight lines AB and CD cross at O, and O is the midpoint of both AB and CD. (a) Prove that triangles AOC and BOD are congruent, giving a reason for each statement. (b) Hence prove that AC is parallel to DB.",
      outline: "(a) OA = OB (O is the midpoint of AB); OC = OD (O is the midpoint of CD); angle AOC = angle BOD (vertically opposite angles); so triangle AOC ≡ triangle BOD (SAS). (b) Angle OAC = angle OBD (corresponding parts of congruent triangles); these are alternate angles on line AB, so AC is parallel to DB."
    },
    cards: [
      [
        "SAS: where must the angle be?",
        "Between the two sides (the included angle)."
      ],
      [
        "What does AAA prove?",
        "Similarity only, not congruence."
      ],
      [
        "Reason for equal Z-angles",
        "Alternate angles, lines parallel."
      ],
      [
        "RHS stands for",
        "Right angle, Hypotenuse, Side."
      ]
    ]
  },
  {
    id: "matrices",
    grade: 10,
    title: "Matrices",
    summary: "Adding and multiplying matrices, finding determinants and inverses, and using them to solve problems.",
    sections: [
      {
        title: "What a matrix is; adding and multiplying",
        body: "A **matrix** is a rectangular array of numbers. Its **order** is rows × columns. Here we write a matrix row by row, with rows separated by a semicolon: **A = (2 1; 3 4)** has first row 2, 1 and second row 3, 4. It is a **2 × 2** matrix.\n\n**Adding/subtracting:** same order only; add matching entries.\n(2 1; 3 4) + (1 0; 2 5) = **(3 1; 5 9)**\n\n**Multiplying by a number:** 3 × (2 1; 3 4) = **(6 3; 9 12)**\n\n**Multiplying matrices:** **row × column**. AB exists only if the number of **columns of A** equals the number of **rows of B**.\n\nA = (2 1; 3 4), B = (1 0; 2 5):\n- top left: 2×1 + 1×2 = 4; top right: 2×0 + 1×5 = 5\n- bottom left: 3×1 + 4×2 = 11; bottom right: 3×0 + 4×5 = 20\n- **AB = (4 5; 11 20)**\n\nIn general **AB ≠ BA**: order matters."
      },
      {
        title: "Determinant and inverse",
        body: "For M = (a b; c d):\n\n- **Determinant:** |M| = **ad − bc**\n- **Inverse:** M⁻¹ = 1/(ad − bc) × **(d −b; −c a)** (swap a and d, change the signs of b and c)\n\n**Example:** A = (2 1; 3 4). |A| = 8 − 3 = 5.\nA⁻¹ = ⅕ (4 −1; −3 2)\n\nCheck: A × A⁻¹ = **I = (1 0; 0 1)**, the **identity matrix**, which acts like the number 1 (A × I = I × A = A).\n\nIf the determinant is **0**, the matrix has **no inverse**; it is called **singular**. For example (2 4; 1 2): 4 − 4 = 0."
      },
      {
        title: "Using matrices",
        body: "**Storing data:** Priya buys 2 mangoes and 3 pineapples; Ravi buys 1 mango and 4 pineapples. Mangoes cost Rs 15 and pineapples Rs 40.\n\n(2 3; 1 4) × (15; 40) = (30 + 120; 15 + 160) = **(150; 175)**: Priya pays Rs 150, Ravi Rs 175.\n\n**Solving simultaneous equations:** 2x + y = 7 and 3x + 4y = 18 is A × (x; y) = (7; 18) with A = (2 1; 3 4).\n\n(x; y) = A⁻¹ × (7; 18) = ⅕ (4×7 − 1×18; −3×7 + 2×18) = ⅕ (10; 15) = **(2; 3)**\n\nSo **x = 2, y = 3**. Check: 4 + 3 = 7 ✓, 6 + 12 = 18 ✓."
      }
    ],
    facts: [
      {
        name: "Order",
        note: "Rows × columns. AB exists only if columns of A = rows of B."
      },
      {
        name: "Determinant",
        note: "For (a b; c d), the determinant is ad − bc. If it is 0 the matrix is singular (no inverse)."
      },
      {
        name: "Inverse",
        note: "(a b; c d)⁻¹ = 1/(ad − bc) × (d −b; −c a)."
      },
      {
        name: "Identity",
        note: "I = (1 0; 0 1); A × I = I × A = A and A × A⁻¹ = I."
      }
    ],
    quiz: [
      {
        q: "What is the order of a matrix with 2 rows and 3 columns?",
        options: [
          "3 × 2",
          "6",
          "3 × 3",
          "2 × 3"
        ],
        answer: 3,
        why: "Order is rows × columns: 2 × 3."
      },
      {
        q: "Find the determinant of (5 2; 3 2).",
        options: [
          "4",
          "16",
          "−4",
          "10"
        ],
        answer: 0,
        why: "5 × 2 − 2 × 3 = 10 − 6 = 4."
      },
      {
        q: "Which matrix has no inverse?",
        options: [
          "(3 1; 1 1)",
          "(2 4; 1 2)",
          "(1 0; 0 1)",
          "(4 1; 2 1)"
        ],
        answer: 1,
        why: "2 × 2 − 4 × 1 = 0, so it is singular."
      },
      {
        q: "Work out (1 2) × (3; 4), a 1 × 2 matrix times a 2 × 1 matrix.",
        options: [
          "(3 8)",
          "(3; 8)",
          "(11)",
          "It is not possible"
        ],
        answer: 2,
        why: "Row × column: 1 × 3 + 2 × 4 = 11, a 1 × 1 matrix."
      }
    ],
    written: {
      prompt: "M = (3 2; 1 4). (a) Find the determinant of M. (b) Find M⁻¹. (c) Use M⁻¹ to solve the simultaneous equations 3x + 2y = 16 and x + 4y = 12.",
      outline: "(a) 3 × 4 − 2 × 1 = 10. (b) M⁻¹ = 1/10 (4 −2; −1 3). (c) (x; y) = 1/10 (4 × 16 − 2 × 12; −1 × 16 + 3 × 12) = 1/10 (40; 20) = (4; 2), so x = 4, y = 2. Check: 12 + 4 = 16 and 4 + 8 = 12."
    },
    cards: [
      [
        "Determinant of (a b; c d)",
        "ad − bc"
      ],
      [
        "Inverse of (a b; c d)",
        "1/(ad − bc) × (d −b; −c a)"
      ],
      [
        "Singular matrix",
        "Determinant 0; no inverse."
      ],
      [
        "Is AB always equal to BA?",
        "No: matrix multiplication is not commutative."
      ]
    ]
  },
  {
    id: "vectors",
    grade: 10,
    title: "Vectors",
    summary: "Column vectors, magnitude, adding and scaling vectors, and using them to prove geometric results.",
    sections: [
      {
        title: "Column vectors and magnitude",
        body: "A **vector** has **size and direction**; a scalar has size only. On paper, a column vector is written with the x-step on top and the y-step below. Here we write it on one line as **a = (3, −2)**: 3 right, 2 down.\n\nA vector from A to B is written **AB** (with an arrow above in your book).\n\n**Magnitude** (length): |(x, y)| = **√(x² + y²)**\n|(3, 4)| = √(9 + 16) = **5**\n\n**From coordinates:** A(1, 2), B(4, 6): **AB = (4 − 1, 6 − 2) = (3, 4)**, and BA = (−3, −4) = −AB.\n\n**Equal vectors** have the same size and direction, wherever they are drawn."
      },
      {
        title: "Adding, subtracting and multiplying by a scalar",
        body: "With a = (2, −1) and b = (−3, 4):\n\n- **a + b** = (−1, 3)\n- **a − b** = (5, −5)\n- **2a + b** = (4, −2) + (−3, 4) = **(1, 2)**\n\n**Multiplying by a scalar** changes the length: 3a = (6, −3) is three times as long and in the same direction; −a points the opposite way.\n\n**Parallel vectors** are multiples of each other: (−4, 6) = −2 × (2, −3), so they are parallel.\n\n**Triangle law:** to get from A to C you can go via B: **AC = AB + BC**."
      },
      {
        title: "Vector geometry",
        body: "Use **position vectors** from the origin O: OA = **a**, OB = **b**.\n\n- **AB = b − a** (go back along a, then forward along b)\n- **Midpoint M** of AB: OM = a + ½(b − a) = **½(a + b)**\n- A point P on AB with **AP : PB = 1 : 2**: AP = ⅓AB, so OP = a + ⅓(b − a) = **⅔a + ⅓b**\n\n**Proving three points lie on a line (collinear):** show that two vectors joining them are **multiples** of each other **and** share a point.\n\nIf PQ = 2(a + b) and PR = 3(a + b), then PQ is parallel to PR and both start at P, so **P, Q and R are collinear**."
      }
    ],
    facts: [
      {
        name: "Magnitude",
        note: "|(x, y)| = √(x² + y²)."
      },
      {
        name: "Vector between points",
        note: "AB = OB − OA = b − a."
      },
      {
        name: "Parallel vectors",
        note: "One is a scalar multiple of the other."
      },
      {
        name: "Collinear points",
        note: "Vectors PQ and PR are multiples of each other and share the point P."
      }
    ],
    quiz: [
      {
        q: "Find the magnitude of (6, 8).",
        options: [
          "10",
          "14",
          "48",
          "√14"
        ],
        answer: 0,
        why: "√(36 + 64) = √100 = 10."
      },
      {
        q: "a = (2, −1), b = (−3, 4). Find 2a + b.",
        options: [
          "(−1, 3)",
          "(1, 2)",
          "(1, 3)",
          "(−6, −4)"
        ],
        answer: 1,
        why: "2a = (4, −2); (4, −2) + (−3, 4) = (1, 2)."
      },
      {
        q: "A is (1, 2) and B is (4, 6). Find the vector AB.",
        options: [
          "(5, 8)",
          "(−3, −4)",
          "(3, 4)",
          "(4, 3)"
        ],
        answer: 2,
        why: "AB = (4 − 1, 6 − 2) = (3, 4)."
      },
      {
        q: "Which vector is parallel to (2, −3)?",
        options: [
          "(3, −2)",
          "(2, 3)",
          "(4, 6)",
          "(−4, 6)"
        ],
        answer: 3,
        why: "(−4, 6) = −2 × (2, −3)."
      }
    ],
    written: {
      prompt: "In triangle OAB, OA = a and OB = b. P is the point on AB such that AP : PB = 1 : 2. (a) Find AB in terms of a and b. (b) Find AP. (c) Show that OP = ⅔a + ⅓b. (d) The point Q satisfies OQ = 2a + b. Show that O, P and Q are collinear.",
      outline: "(a) AB = b − a. (b) AP = ⅓(b − a). (c) OP = OA + AP = a + ⅓b − ⅓a = ⅔a + ⅓b. (d) OQ = 2a + b = 3(⅔a + ⅓b) = 3 OP, so OQ is parallel to OP and both pass through O: collinear."
    },
    cards: [
      [
        "Vector AB from position vectors",
        "b − a"
      ],
      [
        "Midpoint of AB",
        "½(a + b)"
      ],
      [
        "Magnitude of (5, 12)",
        "13"
      ],
      [
        "Two vectors are parallel when…",
        "One is a multiple of the other."
      ]
    ]
  },
  {
    id: "kinematic-graphs",
    grade: 10,
    title: "Distance–time and speed–time graphs",
    summary: "Reading journeys from graphs: speed from the gradient of a distance–time graph, acceleration and distance from a speed–time graph.",
    sections: [
      {
        title: "Distance–time graphs",
        body: "On a **distance–time graph**:\n\n- The **gradient** (steepness) = **speed**\n- A **horizontal** line = **stopped**\n- A **steeper** line = faster\n- A line going **back down** = returning towards the start\n\n**Speed = distance ÷ time**\n\n**Example:** Leena walks 1 200 m in 15 minutes, rests 10 minutes, then walks back home in 20 minutes.\n- First part: 1 200 ÷ 15 = **80 m/min**\n- Rest: speed 0\n- Return: 1 200 ÷ 20 = **60 m/min**\n- **Average speed** = total distance ÷ total time = 2 400 ÷ 45 ≈ **53.3 m/min**\n\n**Units:** to change km/h to m/s, divide by 3.6. 72 km/h = **20 m/s**."
      },
      {
        title: "Speed–time graphs",
        body: "On a **speed–time graph**:\n\n- The **gradient** = **acceleration** (change in speed ÷ time)\n- A **horizontal** line = **constant speed** (not stopped!)\n- A negative gradient = **deceleration**\n- The **area under the graph** = **distance travelled**\n\n**Example:** a train starts from rest, reaches 20 m/s in 25 s, travels at 20 m/s for 60 s, then slows to rest in 15 s.\n\n- Acceleration = 20 ÷ 25 = **0.8 m/s²**\n- Deceleration = 20 ÷ 15 ≈ **1.33 m/s²**\n- Distance = triangle + rectangle + triangle\n  = ½ × 25 × 20 + 60 × 20 + ½ × 15 × 20\n  = 250 + 1 200 + 150 = **1 600 m**\n- Average speed = 1 600 ÷ 100 = **16 m/s**\n\nThe whole shape is a **trapezium**: ½ × (60 + 100) × 20 = 1 600 m gives the same answer."
      }
    ],
    facts: [
      {
        name: "Distance–time gradient",
        note: "Gradient = speed; horizontal line = stationary."
      },
      {
        name: "Speed–time gradient",
        note: "Gradient = acceleration (m/s²); horizontal line = constant speed."
      },
      {
        name: "Area under speed–time graph",
        note: "Area = distance travelled."
      },
      {
        name: "Unit change",
        note: "km/h ÷ 3.6 = m/s; m/s × 3.6 = km/h."
      }
    ],
    quiz: [
      {
        q: "The gradient of a distance–time graph gives the:",
        options: [
          "acceleration",
          "speed",
          "distance",
          "time"
        ],
        answer: 1,
        why: "Gradient = distance ÷ time = speed."
      },
      {
        q: "A car goes from rest to 24 m/s in 8 s. What is its acceleration?",
        options: [
          "192 m/s²",
          "0.33 m/s²",
          "3 m/s²",
          "16 m/s²"
        ],
        answer: 2,
        why: "24 ÷ 8 = 3 m/s²."
      },
      {
        q: "A bus travels at a constant 15 m/s for 40 s. How far does it go?",
        options: [
          "55 m",
          "2.67 m",
          "375 m",
          "600 m"
        ],
        answer: 3,
        why: "Area of the rectangle: 15 × 40 = 600 m."
      },
      {
        q: "What is 72 km/h in m/s?",
        options: [
          "20 m/s",
          "72 m/s",
          "259.2 m/s",
          "7.2 m/s"
        ],
        answer: 0,
        why: "72 ÷ 3.6 = 20 m/s."
      }
    ],
    written: {
      prompt: "Kavi cycles from rest, reaching 6 m/s after 10 s. He rides at 6 m/s for 30 s, then slows steadily to rest in 20 s. (a) Sketch the speed–time graph. (b) Find his acceleration in the first 10 s. (c) Find his deceleration at the end. (d) Find the total distance. (e) Find his average speed.",
      outline: "(a) Trapezium: up to 6 m/s at 10 s, flat to 40 s, down to 0 at 60 s. (b) 6 ÷ 10 = 0.6 m/s². (c) 6 ÷ 20 = 0.3 m/s². (d) 30 + 180 + 60 = 270 m (or ½ × (30 + 60) × 6 = 270). (e) 270 ÷ 60 = 4.5 m/s."
    },
    cards: [
      [
        "Area under a speed–time graph",
        "Distance travelled."
      ],
      [
        "Horizontal line on a speed–time graph",
        "Constant speed."
      ],
      [
        "Horizontal line on a distance–time graph",
        "Stationary."
      ],
      [
        "Convert km/h to m/s",
        "Divide by 3.6."
      ]
    ]
  },
  {
    id: "revision-g10-maths",
    grade: 10,
    title: "Year revision: Paper 1 practice",
    summary: "Non-calculator methods, exam technique and mixed practice across the Grade 10 course.",
    sections: [
      {
        title: "How to approach a non-calculator paper",
        body: "Paper 1 is done **without a calculator**, so accuracy with written methods matters.\n\n**Before you start:** read each question fully and underline what is asked (e.g. “give your answer as a fraction in its simplest form”).\n\n**During the paper:**\n- **Show working** on every question: method marks are given even when the final answer is wrong.\n- Use the **marks** as a guide: a 1-mark question needs one step; a 4-mark question needs several.\n- If stuck, move on and come back.\n- Check answers are **sensible**: a person's height is not 17 m; a probability is never above 1.\n\n**Leave answers exact** when asked: in surds, in terms of π, or as fractions."
      },
      {
        title: "Key non-calculator techniques",
        body: "**Decimals:** 0.3 × 0.04: 3 × 4 = 12, with 3 decimal places → **0.012**.\n2.4 ÷ 0.06 = 240 ÷ 6 = **40** (multiply both by 100).\n\n**Fractions ↔ percentages:** ⅜ = 0.375 = **37.5%**.\n\n**Percentage change:** a Rs 400 item up 15% → 400 × 1.15 = **Rs 460**.\n\n**Ratio:** share Rs 360 in the ratio 4 : 5 → 9 parts of Rs 40 → **Rs 160 and Rs 200**.\n\n**Indices:**\n- 16^(3/4) = (⁴√16)³ = 2³ = **8**\n- 27^(−2/3) = 1/(³√27)² = **1/9**\n- (2x³)² = **4x⁶**\n\n**Estimating:** round to 1 significant figure. 48.7 × 0.51 ≈ 50 × 0.5 = **25**."
      },
      {
        title: "Common mistakes to avoid",
        body: "| Mistake | Correct |\n|---|---|\n| (x + 3)² = x² + 9 | x² + **6x** + 9 |\n| −3² = 9 | −3² = **−9** (but (−3)² = 9) |\n| Cancelling terms: (x + 6)/6 = x | it does not simplify |\n| 5% of Rs 80 = Rs 16 | Rs **4** |\n| Dropping the negative root of a quadratic without checking | keep both, then reject only if the context demands |\n| Area scale factor = length scale factor | area factor = **k²**, volume factor = **k³** |\n\n**Revision plan:** pick one unit a day, do 5 mixed questions from memory, then check against your notes. Revisit the units you got wrong after three days."
      }
    ],
    facts: [
      {
        name: "Fractional indices",
        note: "a^(m/n) = (ⁿ√a)^m; a^(−n) = 1/aⁿ."
      },
      {
        name: "Percentage change",
        note: "Multiply by 1 + r/100 for an increase, 1 − r/100 for a decrease."
      },
      {
        name: "Sharing in a ratio",
        note: "Add the parts, find one part, multiply."
      },
      {
        name: "Similar shapes",
        note: "Lengths × k, areas × k², volumes × k³."
      }
    ],
    quiz: [
      {
        q: "Work out 0.6 × 0.05.",
        options: [
          "0.3",
          "0.003",
          "0.03",
          "3"
        ],
        answer: 2,
        why: "6 × 5 = 30 with 3 decimal places: 0.030 = 0.03."
      },
      {
        q: "Evaluate 8^(2/3).",
        options: [
          "12",
          "2",
          "16",
          "4"
        ],
        answer: 3,
        why: "∛8 = 2, and 2² = 4."
      },
      {
        q: "A Rs 400 bag increases in price by 15%. What is the new price?",
        options: [
          "Rs 460",
          "Rs 415",
          "Rs 440",
          "Rs 600"
        ],
        answer: 0,
        why: "15% of 400 is 60, so 400 + 60 = Rs 460."
      },
      {
        q: "Share Rs 360 in the ratio 4 : 5. What is the larger share?",
        options: [
          "Rs 160",
          "Rs 200",
          "Rs 180",
          "Rs 288"
        ],
        answer: 1,
        why: "9 parts: one part is Rs 40, so 5 parts are Rs 200."
      }
    ],
    written: {
      prompt: "Without a calculator, showing all working: (a) Work out 1⅔ × 2¼, giving your answer as a mixed number. (b) Solve 5(x − 2) = 3x + 4. (c) Write 0.000 72 in standard form. (d) Find 20% of Rs 1 350. (e) Simplify (2x³)².",
      outline: "(a) 5/3 × 9/4 = 45/12 = 15/4 = 3¾. (b) 5x − 10 = 3x + 4 → 2x = 14 → x = 7. (c) 7.2 × 10⁻⁴. (d) 1 350 ÷ 5 = Rs 270. (e) 4x⁶. One mark per part for a correct answer with working."
    },
    cards: [
      [
        "(x + 3)²",
        "x² + 6x + 9"
      ],
      [
        "16^(1/2)",
        "4"
      ],
      [
        "Area scale factor if lengths are tripled",
        "9"
      ],
      [
        "Why show working?",
        "Method marks are given even if the final answer is wrong."
      ]
    ]
  }
];
