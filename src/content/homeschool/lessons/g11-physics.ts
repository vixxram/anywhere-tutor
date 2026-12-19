import type { HsLesson } from "../types";

// Grade 11 physics: the full year, one lesson per unit of the year plan, in order.

export const g11Physics: HsLesson[] = [
  {
    id: "waves",
    grade: 11,
    title: "Waves, light and sound",
    summary: "Wave properties, the wave equation, reflection, refraction and the electromagnetic spectrum.",
    sections: [
      {
        title: "Wave basics",
        body: "Waves transfer **energy** without transferring matter.\n- **Transverse**: vibrations at right angles to the direction of travel (light, water waves).\n- **Longitudinal**: vibrations along the direction of travel (sound).\n\n**Amplitude**: maximum displacement. **Wavelength (λ)**: distance between two crests. **Frequency (f)**: waves per second, in **hertz (Hz)**.\n\n**Wave speed v = f × λ**. A wave of 50 Hz and wavelength 4 m has speed **200 m/s**."
      },
      {
        title: "Light, sound and the spectrum",
        body: "**Reflection**: angle of incidence = angle of reflection.\n**Refraction**: light changes speed and bends when it enters a new material, towards the normal when entering a denser one (air → glass).\n\n**Sound** needs a medium; it cannot travel through a vacuum. It travels at about **340 m/s** in air, faster in water and solids. Humans hear about **20 Hz to 20,000 Hz**.\n\n**Electromagnetic spectrum** (long to short wavelength): radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. All travel at **3 × 10⁸ m/s** in a vacuum."
      }
    ],
    facts: [
      {
        name: "Wave equation",
        note: "v = f × λ."
      },
      {
        name: "Speed of light in a vacuum",
        note: "3 × 10⁸ m/s."
      },
      {
        name: "Electromagnetic spectrum order",
        note: "Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma."
      }
    ],
    quiz: [
      {
        q: "Sound waves are:",
        options: [
          "transverse",
          "longitudinal",
          "electromagnetic",
          "not waves"
        ],
        answer: 1,
        why: "Sound vibrates along its direction of travel."
      },
      {
        q: "f = 200 Hz, λ = 1.7 m. Speed?",
        options: [
          "117.6 m/s",
          "201.7 m/s",
          "340 m/s",
          "34 m/s"
        ],
        answer: 2,
        why: "200 × 1.7 = 340 m/s."
      },
      {
        q: "Which has the shortest wavelength?",
        options: [
          "Radio",
          "Infrared",
          "Ultraviolet",
          "Gamma rays"
        ],
        answer: 3,
        why: "Gamma rays are at the short end."
      },
      {
        q: "Light entering glass from air bends:",
        options: [
          "away from the normal",
          "towards the normal",
          "not at all",
          "back out"
        ],
        answer: 1,
        why: "It slows down in the denser medium."
      }
    ],
    written: {
      prompt: "During a storm you see lightning and hear thunder 3 seconds later. Explain why there is a delay and calculate how far away the storm is (speed of sound 340 m/s).",
      outline: "Light travels much faster (3 × 10⁸ m/s) so arrives almost instantly; sound is slower; distance = 340 × 3 = 1020 m ≈ 1 km."
    },
    cards: [
      [
        "Unit of frequency",
        "Hertz (Hz)."
      ],
      [
        "Can sound travel through a vacuum?",
        "No, it needs a medium."
      ],
      [
        "Law of reflection",
        "Angle of incidence = angle of reflection."
      ]
    ]
  },
  {
    id: "light-g11",
    grade: 11,
    title: "Reflection, refraction and lenses",
    summary: "How light reflects and refracts, why total internal reflection happens, and how a converging lens forms images.",
    sections: [
      {
        title: "Reflection and refraction",
        body: "Angles are always measured from the **normal**, a line at 90° to the surface.\n\n**Reflection** (plane mirror): angle of incidence *i* = angle of reflection *r*. The image is **virtual**, upright, the same size and as far behind the mirror as the object is in front.\n\n**Refraction** happens because light changes **speed** in a new material. Going into a denser material (air → glass) it slows down and bends **towards** the normal; coming out it bends **away**.\n\nThe **refractive index** *n* measures how much a material slows light:\n\n- n = sin *i* ÷ sin *r* (light going from air into the material)\n- n = speed in air ÷ speed in the material\n\n**Worked example:** light hits glass at *i* = 30° and refracts at *r* = 19.5°. sin 30° = 0.50 and sin 19.5° ≈ 0.33, so n = 0.50 ÷ 0.33 ≈ **1.5**. The speed in glass is 3.0 × 10⁸ ÷ 1.5 = **2.0 × 10⁸ m/s**."
      },
      {
        title: "Total internal reflection",
        body: "When light goes from glass **into air**, it bends away from the normal. As the angle in the glass grows, the refracted ray gets closer to the surface.\n\nThe **critical angle** *c* is the angle in the denser material for which the refracted ray travels along the surface (angle of refraction 90°).\n\n- sin *c* = 1 ÷ n\n- For glass with n = 1.5: sin *c* = 0.667, so *c* ≈ **42°**.\n\nIf the angle of incidence is **greater than the critical angle**, no light escapes: all of it reflects back inside. This is **total internal reflection (TIR)**.\n\nTwo conditions for TIR:\n1. Light travels from a denser to a less dense material.\n2. The angle of incidence is greater than the critical angle.\n\n**Uses:** **optical fibres** carry internet and telephone signals as pulses of light (the fibre-optic cables that link Mauritius to other countries rely on this), doctors use fibres in **endoscopes** to see inside the body, and prisms in binoculars and periscopes turn light through 90° or 180°."
      },
      {
        title: "Converging lenses",
        body: "A **converging (convex) lens** bends parallel rays so that they meet at the **principal focus F**. The distance from the lens centre to F is the **focal length f**.\n\nTo draw an image, use two rays from the top of the object:\n1. A ray **parallel to the axis** refracts **through F** on the far side.\n2. A ray through the **centre** of the lens goes straight on.\n\nWhere they meet is the top of the image.\n\n| Object position | Image |\n|---|---|\n| Beyond 2F | real, inverted, smaller (camera, eye) |\n| Between F and 2F | real, inverted, bigger (projector) |\n| Closer than F | virtual, upright, bigger (magnifying glass) |\n\nA **real** image can be caught on a screen; a **virtual** image cannot.\n\n**Linear magnification** = image height ÷ object height. A 2 cm object giving a 6 cm image has magnification **3**."
      }
    ],
    facts: [
      {
        name: "Law of reflection",
        note: "Angle of incidence = angle of reflection, both measured from the normal."
      },
      {
        name: "Refractive index",
        note: "n = sin i ÷ sin r = speed of light in air ÷ speed of light in the material."
      },
      {
        name: "Critical angle",
        note: "sin c = 1 ÷ n. Total internal reflection happens when light goes from a denser to a less dense material at an angle greater than c."
      },
      {
        name: "Converging lens images",
        note: "Object beyond 2F: real, inverted, diminished. Between F and 2F: real, inverted, magnified. Inside F: virtual, upright, magnified."
      },
      {
        name: "Magnification",
        note: "Magnification = image height ÷ object height."
      }
    ],
    quiz: [
      {
        q: "Light enters a block at 40° and refracts at 25°. What is the refractive index? (sin 40° = 0.64, sin 25° = 0.42)",
        options: [
          "1.6",
          "0.66",
          "1.5",
          "1.3"
        ],
        answer: 2,
        why: "n = sin i ÷ sin r = 0.64 ÷ 0.42 ≈ 1.5."
      },
      {
        q: "Which condition is needed for total internal reflection?",
        options: [
          "Light travels from air into glass",
          "The angle of incidence is greater than the critical angle",
          "The angle of incidence is exactly 0°",
          "The surface is silvered"
        ],
        answer: 1,
        why: "TIR needs light going from denser to less dense material at more than the critical angle."
      },
      {
        q: "An object is placed closer to a converging lens than its focal length. The image is:",
        options: [
          "virtual, upright and magnified",
          "real, inverted and smaller",
          "real, upright and the same size",
          "virtual, inverted and smaller"
        ],
        answer: 0,
        why: "Inside F, the lens acts as a magnifying glass: virtual, upright, magnified."
      },
      {
        q: "A material has refractive index 2.0. What is the speed of light in it?",
        options: [
          "6.0 × 10⁸ m/s",
          "3.0 × 10⁸ m/s",
          "2.0 × 10⁸ m/s",
          "1.5 × 10⁸ m/s"
        ],
        answer: 3,
        why: "v = 3.0 × 10⁸ ÷ 2.0 = 1.5 × 10⁸ m/s."
      }
    ],
    written: {
      prompt: "A glass has refractive index 1.25. (a) Calculate its critical angle. (b) Explain, with a labelled description, how light travels along a curved optical fibre made of this glass. (c) Give one use of optical fibres.",
      outline: "(a) sin c = 1 ÷ 1.25 = 0.80, so c ≈ 53°. (b) Light enters one end and hits the inner wall at an angle of incidence greater than 53°; it travels from denser glass to less dense surroundings, so it is totally internally reflected; it zig-zags along the fibre by repeated TIR with little loss. (c) Any one: telecommunications/internet cables, endoscopes in medicine, decorative lights."
    },
    cards: [
      [
        "Refractive index from angles",
        "n = sin i ÷ sin r."
      ],
      [
        "Critical angle formula",
        "sin c = 1 ÷ n."
      ],
      [
        "Two conditions for TIR",
        "Denser to less dense material; angle of incidence greater than the critical angle."
      ],
      [
        "Real image vs virtual image",
        "A real image can be shown on a screen; a virtual image cannot."
      ]
    ]
  },
  {
    id: "em-spectrum",
    grade: 11,
    title: "The electromagnetic spectrum",
    summary: "The family of electromagnetic waves, their shared properties, their uses and their dangers.",
    sections: [
      {
        title: "One family of waves",
        body: "All **electromagnetic (EM) waves** are **transverse**, can travel through a **vacuum**, and travel at the same speed in a vacuum: **c = 3.0 × 10⁸ m/s**.\n\nIn order of **increasing frequency** (and decreasing wavelength):\n\n| Wave | Typical wavelength |\n|---|---|\n| Radio | 1 m to km |\n| Microwaves | about 1 cm |\n| Infrared | about 0.01 mm |\n| Visible light | 400–700 nm |\n| Ultraviolet | about 100 nm |\n| X-rays | about 0.1 nm |\n| Gamma rays | smaller still |\n\nA memory sentence: **R**aving **M**ad **I**guanas **V**isit **U**ncle **X**avier's **G**arden.\n\nBecause v = f × λ is the same for all, a **higher frequency means a shorter wavelength** and more energy carried by each bit of radiation.\n\n**Worked example:** a radio station broadcasts at 100 MHz = 1.0 × 10⁸ Hz. λ = c ÷ f = 3.0 × 10⁸ ÷ 1.0 × 10⁸ = **3.0 m**."
      },
      {
        title: "Uses and dangers",
        body: "| Wave | Uses | Dangers |\n|---|---|---|\n| Radio | radio and TV broadcasting | very low risk |\n| Microwaves | mobile phones, satellite TV, microwave ovens | heating of body tissue at high power |\n| Infrared | TV remotes, thermal cameras, grills, toasters | skin burns |\n| Visible | seeing, photography, optical fibres | very bright light damages the eye |\n| Ultraviolet | detecting forged banknotes, sterilising water | sunburn, skin cancer, eye damage |\n| X-rays | medical images of bones, airport baggage scanners | cell damage, cancer |\n| Gamma | killing cancer cells, sterilising medical equipment | cell damage, cancer |\n\n**Ultraviolet, X-rays and gamma rays** are **ionising**: they carry enough energy to knock electrons from atoms and damage DNA. That is why radiographers stand behind a screen and why exposure is kept short.\n\nIn Mauritius the tropical sun gives a very high **UV index** around midday, especially in summer, so sunscreen, hats and shade matter, even on cloudy days at the beach."
      }
    ],
    facts: [
      {
        name: "Properties of EM waves",
        note: "Transverse; travel through a vacuum; all travel at 3.0 × 10⁸ m/s in a vacuum."
      },
      {
        name: "Order of the spectrum",
        note: "Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma: frequency increases, wavelength decreases."
      },
      {
        name: "Wave equation for light",
        note: "c = f × λ, with c = 3.0 × 10⁸ m/s."
      },
      {
        name: "Ionising radiation",
        note: "Ultraviolet, X-rays and gamma rays can ionise atoms and damage cells and DNA."
      }
    ],
    quiz: [
      {
        q: "Which part of the spectrum is used in TV remote controls?",
        options: [
          "Ultraviolet",
          "Infrared",
          "Gamma rays",
          "X-rays"
        ],
        answer: 1,
        why: "Remotes send pulses of infrared."
      },
      {
        q: "A microwave signal has frequency 3.0 × 10⁹ Hz. What is its wavelength?",
        options: [
          "0.10 m",
          "1.0 m",
          "9.0 m",
          "10 m"
        ],
        answer: 0,
        why: "λ = 3.0 × 10⁸ ÷ 3.0 × 10⁹ = 0.10 m."
      },
      {
        q: "What do all electromagnetic waves have in common?",
        options: [
          "The same frequency",
          "The same wavelength",
          "They are longitudinal",
          "The same speed in a vacuum"
        ],
        answer: 3,
        why: "All EM waves travel at 3.0 × 10⁸ m/s in a vacuum."
      },
      {
        q: "Which wave is used to sterilise surgical instruments?",
        options: [
          "Radio waves",
          "Microwaves",
          "Gamma rays",
          "Visible light"
        ],
        answer: 2,
        why: "Gamma rays kill bacteria, even inside sealed packets."
      }
    ],
    written: {
      prompt: "Kavi says: \"X-rays and radio waves are completely different things.\" (a) State two properties that X-rays and radio waves share. (b) State one way in which they differ. (c) A radio station in Port Louis broadcasts at 1.5 × 10⁸ Hz. Calculate the wavelength. (d) Explain why X-rays are more dangerous than radio waves.",
      outline: "(a) Any two: both transverse, both travel through a vacuum, both travel at 3.0 × 10⁸ m/s in a vacuum, both are EM waves. (b) X-rays have much higher frequency / shorter wavelength. (c) λ = 3.0 × 10⁸ ÷ 1.5 × 10⁸ = 2.0 m. (d) X-rays are ionising: they carry enough energy to ionise atoms in cells and damage DNA, which can cause cancer; radio waves are not ionising."
    },
    cards: [
      [
        "Speed of EM waves in a vacuum",
        "3.0 × 10⁸ m/s."
      ],
      [
        "Which EM waves are ionising?",
        "Ultraviolet, X-rays and gamma rays."
      ],
      [
        "Use of ultraviolet",
        "Detecting forged banknotes; sterilising water."
      ],
      [
        "Higher frequency means…",
        "Shorter wavelength."
      ]
    ]
  },
  {
    id: "sound-g11",
    grade: 11,
    title: "Sound and ultrasound",
    summary: "How sound travels as a longitudinal wave, how to measure its speed, and how ultrasound is used in medicine and at sea.",
    sections: [
      {
        title: "Sound as a longitudinal wave",
        body: "Sound is made by **vibrating** objects. The vibrations push and pull the particles of the medium, making **compressions** (particles close together, higher pressure) and **rarefactions** (particles spread out, lower pressure). The particles vibrate **along** the direction the wave travels, so sound is **longitudinal**.\n\nSound needs a **medium**; it cannot cross a vacuum. It travels fastest in solids, slower in liquids and slowest in gases:\n\n| Medium | Approximate speed |\n|---|---|\n| Air | 330–340 m/s |\n| Water | 1500 m/s |\n| Steel | 5000 m/s |\n\n- **Loudness** depends on **amplitude**: bigger amplitude, louder sound.\n- **Pitch** depends on **frequency**: higher frequency, higher pitch.\n\nHumans hear roughly **20 Hz to 20 000 Hz**. The upper limit falls with age."
      },
      {
        title: "Measuring the speed of sound and echoes",
        body: "**Echo method:** Leena stands 85 m from a tall wall and claps. She hears the echo 0.50 s later. The sound has gone to the wall **and back**, so it travels 2 × 85 = 170 m.\n\nspeed = distance ÷ time = 170 ÷ 0.50 = **340 m/s**\n\n**Two-observer method:** one person bangs two blocks together at a measured distance (say 400 m) across a field; the other starts a stopwatch on seeing the flash of the blocks and stops it on hearing the bang. Light arrives almost instantly. Repeat several times and average to reduce **reaction-time** errors.\n\n**Exam tip:** in echo questions, always ask yourself: has the time been given for the trip there, or there and back?"
      },
      {
        title: "Ultrasound",
        body: "**Ultrasound** is sound with a frequency **above 20 000 Hz**, too high for humans to hear. Its short wavelength gives sharp images, and it reflects partly at every **boundary** between different materials.\n\n**Uses:**\n- **Pre-natal scans**: pulses reflect from the baby and the mother's tissues; a computer builds an image from the echo times. Ultrasound is **non-ionising**, so it is safe for the baby, unlike X-rays.\n- **Echo-sounding (sonar)**: fishing boats and survey ships send pulses down and time the echo from the seabed or from shoals of fish.\n- **Cleaning** delicate objects such as jewellery and dental tools.\n- **Detecting cracks** inside metal parts.\n\n**Worked example:** a boat off the coast sends an ultrasound pulse; the echo returns after 0.80 s. Speed in sea water = 1500 m/s.\n\nTotal distance = 1500 × 0.80 = 1200 m, so depth = 1200 ÷ 2 = **600 m**."
      }
    ],
    facts: [
      {
        name: "Nature of sound",
        note: "Longitudinal wave of compressions and rarefactions; needs a medium; cannot travel through a vacuum."
      },
      {
        name: "Pitch and loudness",
        note: "Pitch depends on frequency; loudness depends on amplitude."
      },
      {
        name: "Human hearing range",
        note: "About 20 Hz to 20 000 Hz. Ultrasound is above 20 000 Hz."
      },
      {
        name: "Echo distance",
        note: "distance to reflector = (speed × time) ÷ 2, because the sound goes there and back."
      }
    ],
    quiz: [
      {
        q: "A sound becomes higher pitched. What has increased?",
        options: [
          "Amplitude",
          "Speed",
          "Wavelength",
          "Frequency"
        ],
        answer: 3,
        why: "Pitch depends on frequency."
      },
      {
        q: "An echo-sounder pulse returns after 0.40 s. Sound travels at 1500 m/s in water. How deep is the water?",
        options: [
          "300 m",
          "600 m",
          "150 m",
          "3750 m"
        ],
        answer: 0,
        why: "1500 × 0.40 = 600 m there and back, so depth = 300 m."
      },
      {
        q: "Why is ultrasound, not X-rays, used to scan an unborn baby?",
        options: [
          "Ultrasound travels faster",
          "Ultrasound is non-ionising",
          "X-rays cannot pass through skin",
          "Ultrasound is a transverse wave"
        ],
        answer: 1,
        why: "Ultrasound does not ionise cells, so it is safe for the developing baby."
      },
      {
        q: "Which frequency is ultrasound?",
        options: [
          "2 000 Hz",
          "15 000 Hz",
          "40 000 Hz",
          "200 Hz"
        ],
        answer: 2,
        why: "Ultrasound is above 20 000 Hz."
      }
    ],
    written: {
      prompt: "Ravi stands 102 m from the wall of a building and fires a starting pistol. He hears the echo 0.60 s later. (a) Calculate the speed of sound. (b) Explain why sound is described as a longitudinal wave. (c) Suggest two ways Ravi could make his result more reliable.",
      outline: "(a) Distance travelled = 2 × 102 = 204 m; speed = 204 ÷ 0.60 = 340 m/s. (b) The air particles vibrate parallel to (along) the direction the wave travels, forming compressions and rarefactions. (c) Any two: repeat and take an average; stand further from the wall so the time is longer; time many echoes in a row (e.g. clap in rhythm with echoes) and divide; use electronic timing/microphones to remove reaction time."
    },
    cards: [
      [
        "Is sound transverse or longitudinal?",
        "Longitudinal."
      ],
      [
        "Speed of sound in air (approx.)",
        "330–340 m/s."
      ],
      [
        "What is ultrasound?",
        "Sound above 20 000 Hz."
      ],
      [
        "Echo depth formula",
        "depth = speed × time ÷ 2."
      ]
    ]
  },
  {
    id: "magnetism-g11",
    grade: 11,
    title: "Magnetism and electromagnetism",
    summary: "Magnets and magnetic fields, the field around a current, and how electromagnets and relays work.",
    sections: [
      {
        title: "Magnets and magnetic fields",
        body: "A magnet has a **north pole** and a **south pole**. **Like poles repel; unlike poles attract.**\n\n**Magnetic materials** are attracted to magnets: iron, steel, nickel and cobalt. Copper, aluminium and plastic are not.\n\n- **Soft iron** is easy to magnetise and loses its magnetism easily: used for **temporary** magnets (electromagnet cores, transformer cores).\n- **Steel** is harder to magnetise but keeps it: used for **permanent** magnets.\n\nA **magnetic field** is the region where a magnetic material feels a force. **Field lines** go from **N to S** outside the magnet; where they are close together, the field is strong.\n\nTo **plot** a field, place a small plotting compass at many points around the magnet and mark the direction of its needle, then join the marks.\n\n**Induced magnetism:** a piece of iron near a magnet becomes a magnet itself, which is why a magnet can hold a chain of paper clips."
      },
      {
        title: "The magnetic effect of a current",
        body: "A **current** in a wire creates a magnetic field around it.\n\n**Straight wire:** the field lines are **circles** around the wire. Use the **right-hand grip rule**: thumb in the direction of the current, fingers curl in the direction of the field. The field is weaker further from the wire.\n\n**Solenoid (coil):** the field inside is strong and uniform, and outside it looks like the field of a bar magnet.\n\nThe field of a solenoid is made **stronger** by:\n1. increasing the **current**\n2. adding **more turns** of wire\n3. putting a **soft iron core** inside\n\nReversing the current **reverses** the poles.\n\nAn **electromagnet** is a solenoid with a soft iron core. It can be switched off, which is why it is used in scrap-yard cranes, electric door locks and **relays**."
      },
      {
        title: "Relays",
        body: "A **relay** is a switch worked by an electromagnet. A **small current** in one circuit switches a **large current** in another circuit.\n\nHow it works:\n1. A small current flows through the coil, which becomes an electromagnet.\n2. It attracts a soft iron **armature**, which pivots.\n3. The armature pushes the contacts together, closing the second circuit.\n4. When the small current stops, a spring pulls the armature back and the contacts open.\n\n**Why use one?** The person or sensor in the first circuit is kept safe from the high current, and thin wires can be used for the control circuit. Examples: a car's starter motor is switched by a relay when the key turns; a water pump on a roof tank can be switched on by a float sensor through a relay."
      }
    ],
    facts: [
      {
        name: "Law of magnetic poles",
        note: "Like poles repel; unlike poles attract."
      },
      {
        name: "Field line direction",
        note: "Field lines go from the north pole to the south pole outside a magnet."
      },
      {
        name: "Soft iron vs steel",
        note: "Soft iron: temporary magnet, easily magnetised and demagnetised. Steel: permanent magnet."
      },
      {
        name: "Right-hand grip rule",
        note: "Thumb along the current; curled fingers show the direction of the magnetic field."
      },
      {
        name: "Stronger electromagnet",
        note: "More current, more turns, soft iron core."
      }
    ],
    quiz: [
      {
        q: "Which material would make the best core for an electromagnet?",
        options: [
          "Steel",
          "Copper",
          "Soft iron",
          "Aluminium"
        ],
        answer: 2,
        why: "Soft iron magnetises strongly and loses its magnetism when the current stops."
      },
      {
        q: "What shape are the field lines around a long straight wire carrying a current?",
        options: [
          "Concentric circles",
          "Straight lines parallel to the wire",
          "Lines from N to S like a bar magnet",
          "Radial lines pointing out"
        ],
        answer: 0,
        why: "The field forms circles centred on the wire."
      },
      {
        q: "Which change would NOT make a solenoid's field stronger?",
        options: [
          "Increasing the current",
          "Adding more turns",
          "Adding a soft iron core",
          "Reversing the current"
        ],
        answer: 3,
        why: "Reversing the current swaps the poles but does not change the strength."
      },
      {
        q: "What is the main job of a relay?",
        options: [
          "To store charge",
          "To let a small current switch a large current",
          "To change a.c. to d.c.",
          "To increase voltage"
        ],
        answer: 1,
        why: "A relay uses an electromagnet so a small current controls a separate, larger one."
      }
    ],
    written: {
      prompt: "Describe an experiment to plot the magnetic field lines around a bar magnet using a plotting compass. Then sketch and describe the field pattern you would expect, and state how you would show where the field is strongest.",
      outline: "Place magnet on paper and draw round it; put compass near N pole; mark the end the needle points to with a dot; move compass so its tail is at the dot and mark again; repeat to the S pole; join dots into a line and add an arrow N → S; repeat from different starting points. Pattern: lines leave N, curve round, enter S; they never cross. Strongest where lines are closest together, near the poles."
    },
    cards: [
      [
        "Magnetic materials",
        "Iron, steel, nickel, cobalt."
      ],
      [
        "Direction of field lines",
        "North to south (outside the magnet)."
      ],
      [
        "Three ways to strengthen an electromagnet",
        "More current, more turns, soft iron core."
      ],
      [
        "What does a relay do?",
        "Uses a small current to switch a larger current in another circuit."
      ]
    ]
  },
  {
    id: "motor-effect",
    grade: 11,
    title: "The motor effect",
    summary: "Why a current-carrying wire feels a force in a magnetic field, how to predict its direction, and how a d.c. motor turns.",
    sections: [
      {
        title: "Force on a current-carrying conductor",
        body: "When a wire carrying a current is placed in a magnetic field (not parallel to it), the two fields interact and the wire feels a **force**. This is the **motor effect**.\n\nThe force is **bigger** when:\n- the **current** is bigger\n- the **magnetic field** is stronger\n- the length of wire in the field is longer\n\nThe force is **zero** if the wire is parallel to the field lines, and greatest when the wire is at 90° to them.\n\n**Fleming's left-hand rule** gives the direction. Hold the thumb and first two fingers of your **left** hand at right angles:\n\n| Finger | Shows |\n|---|---|\n| **F**irst finger | **F**ield (N → S) |\n| se**C**ond finger | **C**urrent (+ → −) |\n| thu**M**b | **M**otion (force) |\n\nReversing **either** the current **or** the field reverses the force. Reversing both leaves it unchanged.\n\nA beam of charged particles (for example electrons in a vacuum tube) is pushed sideways in the same way, because a moving charge is a current."
      },
      {
        title: "The d.c. electric motor",
        body: "A simple motor is a **coil** of wire on an axle between the poles of a magnet.\n\n1. Current flows along one side of the coil and back along the other, in **opposite directions**.\n2. So one side is pushed **up** and the other **down**: this pair of forces makes a **turning effect**.\n3. A **split-ring commutator** reverses the current in the coil **every half turn**, just as the coil passes the vertical. This keeps the turning effect in the **same direction**, so the coil keeps spinning.\n4. **Carbon brushes** press on the commutator to bring current in while letting it rotate.\n\nThe motor turns **faster** (or with more force) with:\n- a larger current\n- a stronger magnet\n- more turns on the coil\n- a soft iron core inside the coil\n\nMotors are everywhere: ceiling fans, washing machines, electric cars, and the traction motors of the Metro Express trains."
      }
    ],
    facts: [
      {
        name: "Motor effect",
        note: "A current-carrying conductor in a magnetic field feels a force, unless it is parallel to the field."
      },
      {
        name: "Fleming's left-hand rule",
        note: "First finger = Field, seCond finger = Current, thuMb = Motion (force)."
      },
      {
        name: "Reversing the force",
        note: "Reverse either the current or the field; reversing both leaves the force unchanged."
      },
      {
        name: "Split-ring commutator",
        note: "Reverses the current in a d.c. motor coil every half turn so it keeps turning the same way."
      }
    ],
    quiz: [
      {
        q: "In Fleming's left-hand rule, what does the second finger show?",
        options: [
          "Force",
          "Field",
          "Current",
          "Voltage"
        ],
        answer: 2,
        why: "seCond finger = Current."
      },
      {
        q: "A wire in a magnetic field feels a force upwards. Both the current and the field are reversed. The force is now:",
        options: [
          "upwards",
          "downwards",
          "zero",
          "sideways"
        ],
        answer: 0,
        why: "Reversing both cancels out, so the force stays upwards."
      },
      {
        q: "What is the job of the split-ring commutator in a d.c. motor?",
        options: [
          "To increase the current",
          "To reverse the current in the coil every half turn",
          "To make the magnet stronger",
          "To change d.c. into a.c. in the supply"
        ],
        answer: 1,
        why: "It reverses the coil current each half turn so the rotation continues in one direction."
      },
      {
        q: "When is the force on a current-carrying wire in a magnetic field zero?",
        options: [
          "When the wire is at 90° to the field",
          "When the current is large",
          "When the field is strong",
          "When the wire is parallel to the field"
        ],
        answer: 3,
        why: "There is no force when the current runs along the field lines."
      }
    ],
    written: {
      prompt: "Mila builds a simple d.c. motor from a coil, a magnet and a battery. (a) Explain why the coil starts to turn when the current is switched on. (b) Explain why the motor needs a split-ring commutator. (c) State three changes that would make the motor spin faster.",
      outline: "(a) Current in the coil sides is in a magnetic field, so each side feels a force (motor effect); the currents in the two sides are in opposite directions so the forces are opposite (one up, one down), producing a turning effect. (b) Every half turn the commutator reverses the current in the coil; without it the forces would reverse the turning effect after half a turn and the coil would just rock; with it the coil keeps turning one way. (c) Any three: larger current/voltage, stronger magnet, more turns on the coil, soft iron core in the coil."
    },
    cards: [
      [
        "Fleming's left-hand rule",
        "First finger Field, seCond finger Current, thuMb Motion."
      ],
      [
        "Three factors for a bigger force",
        "Bigger current, stronger field, longer wire in the field."
      ],
      [
        "What do the brushes in a motor do?",
        "Carry current to the rotating commutator."
      ]
    ]
  },
  {
    id: "induction",
    grade: 11,
    title: "Electromagnetic induction and transformers",
    summary: "How moving magnets make electricity, how generators and transformers work, and why power is sent at high voltage.",
    sections: [
      {
        title: "Inducing a voltage",
        body: "When a conductor **cuts magnetic field lines**, or the field through a coil **changes**, a voltage (e.m.f.) is **induced**. If the circuit is complete, a current flows. This is **electromagnetic induction**.\n\nPush a magnet into a coil connected to a sensitive meter:\n- moving it **in** gives a reading one way\n- moving it **out** gives a reading the other way\n- holding it **still** gives **no reading**\n\nThe induced e.m.f. is **bigger** with:\n- faster movement\n- a stronger magnet\n- more turns on the coil\n\n**Lenz's law:** the induced current always flows in a direction that **opposes the change** causing it. If the N pole is pushed in, the coil end facing it becomes a N pole and pushes back. That is why you must do work to generate electricity.\n\n**a.c. generator:** a coil spins in a magnetic field. Each half turn the sides move the other way through the field, so the current changes direction: **alternating current**. **Slip rings** and brushes carry the current out. Spinning faster gives a higher peak voltage and a higher frequency."
      },
      {
        title: "Transformers and power transmission",
        body: "A **transformer** has a **primary coil** and a **secondary coil** wound on a **soft iron core**. An **alternating** current in the primary makes a changing field in the core, which induces an alternating voltage in the secondary. (It does not work with d.c., because the field would not change.)\n\n**Vs ÷ Vp = Ns ÷ Np**\n\n- **Step-up**: more secondary turns, higher output voltage.\n- **Step-down**: fewer secondary turns, lower output voltage.\n\nFor an ideal (100% efficient) transformer, **power in = power out**: **Vp × Ip = Vs × Is**.\n\n**Worked example:** a phone charger steps 230 V down to 11.5 V. Np = 2000 turns. Ns = 2000 × 11.5 ÷ 230 = **100 turns**. If the output current is 2.0 A, the input current is 11.5 × 2.0 ÷ 230 = **0.10 A**.\n\n**Why high voltage on the grid?** Power lost as heat in cables is **P = I²R**. For the same power, stepping the voltage up makes the current smaller. Halving the current cuts the heat loss to a **quarter**. Power stations step the voltage up for the pylons, and substations step it down again before it reaches homes at 230 V."
      }
    ],
    facts: [
      {
        name: "Electromagnetic induction",
        note: "A changing magnetic field through a coil, or a wire cutting field lines, induces an e.m.f."
      },
      {
        name: "Lenz's law",
        note: "The induced current opposes the change that produces it."
      },
      {
        name: "Transformer equation",
        note: "Vs ÷ Vp = Ns ÷ Np."
      },
      {
        name: "Ideal transformer power",
        note: "Vp × Ip = Vs × Is (power in = power out)."
      },
      {
        name: "Cable heat loss",
        note: "P = I²R, so transmitting at high voltage and low current reduces losses."
      }
    ],
    quiz: [
      {
        q: "A transformer has 500 primary turns and 2500 secondary turns. The input is 46 V a.c. What is the output?",
        options: [
          "9.2 V",
          "230 V",
          "2300 V",
          "46 V"
        ],
        answer: 1,
        why: "Vs = 46 × 2500 ÷ 500 = 230 V."
      },
      {
        q: "A magnet is held still inside a coil. What does the meter show?",
        options: [
          "A steady current",
          "An alternating current",
          "A large current",
          "No current"
        ],
        answer: 3,
        why: "Induction needs a changing field; a still magnet induces nothing."
      },
      {
        q: "Why do transformers not work with a steady d.c. supply?",
        options: [
          "d.c. produces no changing magnetic field in the core",
          "d.c. is too dangerous",
          "The core would melt",
          "d.c. has too high a voltage"
        ],
        answer: 0,
        why: "A changing field is needed to induce a voltage in the secondary."
      },
      {
        q: "The current in a transmission cable is halved. The heat loss becomes:",
        options: [
          "half",
          "the same",
          "a quarter",
          "double"
        ],
        answer: 2,
        why: "P = I²R, so (½)² = ¼ of the loss."
      }
    ],
    written: {
      prompt: "A power station generates electricity at 25 000 V. A transformer steps this up to 400 000 V for transmission. (a) The primary coil has 1 000 turns. Calculate the number of turns on the secondary coil. (b) The power transmitted is 200 MW. Calculate the current in the transmission cables, assuming 100% efficiency. (c) Explain why electricity is transmitted at high voltage.",
      outline: "(a) Ns = 1000 × 400 000 ÷ 25 000 = 16 000 turns. (b) I = P ÷ V = 200 000 000 ÷ 400 000 = 500 A. (c) For the same power, a higher voltage means a smaller current (P = VI); heat lost in the cables is P = I²R, so a smaller current greatly reduces energy wasted; thinner/cheaper cables can be used."
    },
    cards: [
      [
        "Transformer turns equation",
        "Vs ÷ Vp = Ns ÷ Np."
      ],
      [
        "Lenz's law",
        "The induced current opposes the change that caused it."
      ],
      [
        "Generator: slip rings or split ring?",
        "a.c. generator uses slip rings."
      ],
      [
        "Why step up voltage for transmission?",
        "Smaller current, so less I²R heat loss."
      ]
    ]
  },
  {
    id: "electronics-g11",
    grade: 11,
    title: "Electronic components and logic gates",
    summary: "Sensors, diodes and potential dividers, and how logic gates make simple decisions.",
    sections: [
      {
        title: "Components and sensors",
        body: "| Component | What it does |\n|---|---|\n| **Diode** | lets current flow in **one direction only**; used to change a.c. to d.c. (rectification) |\n| **LED** | a diode that gives out light; needs a series resistor |\n| **Thermistor** (NTC) | resistance **falls** as **temperature rises** |\n| **LDR** (light-dependent resistor) | resistance **falls** as **light gets brighter** |\n| **Variable resistor** | resistance set by hand |\n\nThermistors and LDRs are **sensors**: they turn a change in the surroundings into a change in resistance.\n\n**Potential divider:** two resistors in series across a supply share the voltage **in proportion to their resistances**.\n\nVout = Vin × R2 ÷ (R1 + R2)\n\n**Worked example:** 6.0 V across R1 = 4 kΩ and R2 = 2 kΩ. The voltage across R2 = 6.0 × 2 ÷ 6 = **2.0 V**.\n\nIf R2 is an **LDR** and night falls, its resistance rises, so it takes a **bigger share** of the voltage. That rising voltage can switch on a street light."
      },
      {
        title: "Logic gates",
        body: "Digital circuits use two states: **1** (high, on) and **0** (low, off). A **logic gate** gives an output that depends on its inputs.\n\n| A | B | AND | OR | NAND | NOR |\n|---|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 1 | 1 |\n| 0 | 1 | 0 | 1 | 1 | 0 |\n| 1 | 0 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 1 | 1 | 0 | 0 |\n\n- **NOT** has one input and **inverts** it: 0 → 1, 1 → 0.\n- **AND**: output 1 only if A **and** B are both 1.\n- **OR**: output 1 if A **or** B (or both) is 1.\n- **NAND** = AND then NOT; **NOR** = OR then NOT.\n\n**Example:** a greenhouse fan should switch on when it is **hot AND the door is closed**. A thermistor circuit gives 1 when hot, a door switch gives 1 when closed: feed both into an **AND** gate.\n\nA car alarm that sounds if **either** door **or** the boot is opened uses an **OR** gate."
      }
    ],
    facts: [
      {
        name: "Diode",
        note: "Allows current in one direction only; used for rectification."
      },
      {
        name: "Thermistor and LDR",
        note: "Thermistor resistance falls as temperature rises; LDR resistance falls as light intensity rises."
      },
      {
        name: "Potential divider",
        note: "Vout = Vin × R2 ÷ (R1 + R2); the larger resistor takes the larger share of the voltage."
      },
      {
        name: "Logic gates",
        note: "AND: 1 only if all inputs 1. OR: 1 if any input 1. NOT inverts. NAND and NOR are AND and OR followed by NOT."
      }
    ],
    quiz: [
      {
        q: "What happens to the resistance of an LDR when it gets dark?",
        options: [
          "It increases",
          "It decreases",
          "It stays the same",
          "It becomes zero"
        ],
        answer: 0,
        why: "LDR resistance falls in bright light, so it rises in the dark."
      },
      {
        q: "A 9.0 V supply is across R1 = 1 kΩ and R2 = 2 kΩ in series. What is the voltage across R2?",
        options: [
          "3.0 V",
          "4.5 V",
          "9.0 V",
          "6.0 V"
        ],
        answer: 3,
        why: "9.0 × 2 ÷ 3 = 6.0 V."
      },
      {
        q: "Which gate gives an output of 0 only when both inputs are 1?",
        options: [
          "AND",
          "NOR",
          "NAND",
          "OR"
        ],
        answer: 2,
        why: "NAND is the inverse of AND: 1 1 → 0, every other input → 1."
      },
      {
        q: "What is a diode used for in a power supply?",
        options: [
          "Storing energy",
          "Changing a.c. into d.c.",
          "Increasing voltage",
          "Measuring temperature"
        ],
        answer: 1,
        why: "A diode lets current through one way only, so it rectifies a.c."
      }
    ],
    written: {
      prompt: "Jean wants a warning lamp to come on in his family's sugar-cane store when it is dark OR when the temperature is too high. (a) Name a sensor for each condition and state how its resistance changes. (b) Name the logic gate he should use and give its truth table. (c) In his light sensor circuit, an LDR is in series with a 10 kΩ resistor across 6.0 V. In the dark the LDR has resistance 20 kΩ. Calculate the voltage across the LDR.",
      outline: "(a) Light: LDR, resistance increases as it gets darker. Temperature: thermistor, resistance decreases as temperature rises. (b) OR gate. Truth table: 00 → 0, 01 → 1, 10 → 1, 11 → 1. (c) V = 6.0 × 20 ÷ (10 + 20) = 4.0 V."
    },
    cards: [
      [
        "Thermistor: temperature up, resistance…",
        "Down."
      ],
      [
        "Potential divider formula",
        "Vout = Vin × R2 ÷ (R1 + R2)."
      ],
      [
        "AND gate output is 1 when…",
        "All inputs are 1."
      ],
      [
        "NOR gate output is 1 when…",
        "Both inputs are 0."
      ]
    ]
  },
  {
    id: "atomic-physics",
    grade: 11,
    title: "The nuclear atom and radioactivity",
    summary: "The structure of the nucleus, the three kinds of nuclear radiation, decay equations, half-life and safety.",
    sections: [
      {
        title: "The nucleus",
        body: "In the **alpha-particle scattering experiment**, alpha particles were fired at thin gold foil:\n- **most** went straight through, so the atom is **mostly empty space**\n- a **few** were deflected, so the centre is **positively charged**\n- **very few** bounced back, so the mass is concentrated in a **tiny nucleus**\n\nThis replaced the old \"plum pudding\" model.\n\nThe nucleus contains **protons** (charge +1) and **neutrons** (charge 0), together called **nucleons**.\n\nNuclide notation: **ᴬ_Z X**\n- **A**, the **nucleon (mass) number** = protons + neutrons\n- **Z**, the **proton (atomic) number**\n\nCarbon-14 (A = 14, Z = 6) has 6 protons and 14 − 6 = **8 neutrons**.\n\n**Isotopes** are atoms of the same element (same Z) with different numbers of neutrons (different A), such as carbon-12 and carbon-14. Some isotopes are **unstable** and decay randomly, giving out radiation."
      },
      {
        title: "Alpha, beta and gamma",
        body: "| | Alpha (α) | Beta (β) | Gamma (γ) |\n|---|---|---|---|\n| What it is | 2 protons + 2 neutrons (helium nucleus) | fast electron from the nucleus | EM wave |\n| Charge | +2 | −1 | 0 |\n| Stopped by | paper or a few cm of air | a few mm of aluminium | thick lead or concrete (reduces it) |\n| Ionising | **strongly** | moderately | weakly |\n| In electric/magnetic field | deflected | deflected the other way, more | not deflected |\n\n**Decay equations** (A and Z must balance on both sides):\n- Alpha: A falls by 4, Z falls by 2. ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He\n- Beta: a neutron becomes a proton and an electron; A stays the same, Z rises by 1. ¹⁴₆C → ¹⁴₇N + ⁰₋₁e\n- Gamma: no change to A or Z; the nucleus just loses energy.\n\n**Background radiation** is always around us: from rocks and soil, radon gas, cosmic rays, food and medical uses. Subtract it from readings in experiments."
      },
      {
        title: "Half-life and safety",
        body: "Decay is **random**: you cannot predict when one nucleus will decay. But a large sample decays at a steady rate.\n\nThe **half-life** is the time taken for **half** the nuclei in a sample to decay, or for the count rate to fall to half.\n\n**Worked example:** a sample has a count rate of 800 counts/min (after removing background). Its half-life is 3 hours.\n\n800 → 400 (3 h) → 200 (6 h) → 100 (9 h). After **9 hours** the count rate is **100 counts/min**.\n\nFrom a decay graph: read the time for the count to fall from any value to half of it.\n\n**Uses:** gamma rays to treat cancer and sterilise equipment; beta sources to control the thickness of paper or plastic sheets; alpha sources in smoke detectors; carbon-14 for dating old organic remains.\n\n**Safety:** keep sources in lead-lined boxes, handle with tongs at arm's length, never point them at people, minimise time near them, and wear a film badge if you work with radiation."
      }
    ],
    facts: [
      {
        name: "Nuclide notation",
        note: "A = nucleon number (protons + neutrons); Z = proton number. Neutrons = A − Z."
      },
      {
        name: "Isotopes",
        note: "Same number of protons, different numbers of neutrons."
      },
      {
        name: "Alpha, beta, gamma",
        note: "α: helium nucleus, +2, stopped by paper, most ionising. β: electron, −1, stopped by mm of aluminium. γ: EM wave, 0, reduced by thick lead, least ionising."
      },
      {
        name: "Decay rules",
        note: "Alpha: A − 4, Z − 2. Beta: A unchanged, Z + 1. Gamma: no change."
      },
      {
        name: "Half-life",
        note: "The time for half the nuclei in a sample to decay (or the activity to halve)."
      }
    ],
    quiz: [
      {
        q: "How many neutrons are in a nucleus of ²³⁸₉₂U?",
        options: [
          "92",
          "238",
          "330",
          "146"
        ],
        answer: 3,
        why: "238 − 92 = 146 neutrons."
      },
      {
        q: "Which radiation is stopped by a sheet of paper?",
        options: [
          "Alpha",
          "Beta",
          "Gamma",
          "All three"
        ],
        answer: 0,
        why: "Alpha is large and strongly ionising, so it is stopped by paper."
      },
      {
        q: "An isotope has a half-life of 5 days. What fraction is left after 15 days?",
        options: [
          "1/3",
          "1/4",
          "1/8",
          "1/16"
        ],
        answer: 2,
        why: "15 days = 3 half-lives: ½ × ½ × ½ = 1/8."
      },
      {
        q: "In beta decay, what happens to the proton number?",
        options: [
          "It falls by 2",
          "It rises by 1",
          "It falls by 1",
          "It stays the same"
        ],
        answer: 1,
        why: "A neutron turns into a proton (and an electron), so Z rises by 1."
      }
    ],
    written: {
      prompt: "Iodine-131 is used in hospitals and has a half-life of 8 days. A sample has an activity of 1 600 Bq. (a) Calculate its activity after 32 days. (b) Iodine-131 (Z = 53) decays by beta emission to xenon (Xe). Write the decay equation. (c) State two precautions hospital staff take when handling it.",
      outline: "(a) 32 ÷ 8 = 4 half-lives: 1600 → 800 → 400 → 200 → 100 Bq. (b) ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e (A stays 131, Z rises to 54). (c) Any two: store in lead-lined containers; use tongs/remote handling; keep handling time short; keep distance; wear gloves and film badge/dosimeter; never point it at people."
    },
    cards: [
      [
        "What is an alpha particle?",
        "A helium nucleus: 2 protons and 2 neutrons."
      ],
      [
        "Most ionising radiation",
        "Alpha."
      ],
      [
        "Define half-life",
        "Time for half the unstable nuclei in a sample to decay."
      ],
      [
        "Gold-foil result: most alphas pass straight through. Conclusion?",
        "The atom is mostly empty space."
      ]
    ]
  },
  {
    id: "space-g11",
    grade: 11,
    title: "Earth, Moon and the Solar System",
    summary: "Days, seasons and the Moon's phases, the planets and their orbits, and our place among the stars.",
    sections: [
      {
        title: "Earth and Moon",
        body: "- The Earth **spins on its axis** once every **24 hours**, giving **day and night** and making the Sun appear to rise in the east and set in the west.\n- It **orbits the Sun** once every **365¼ days** (one year).\n- Its axis is **tilted** by about **23.5°**. When the Southern Hemisphere leans towards the Sun, the Sun is higher in the sky and days are longer: it is **summer**. So in Mauritius the hottest months are around **December to February**, while Europe has winter.\n- The **Moon** orbits the Earth about once a **month** (about 27 days; about 29.5 days from one full moon to the next).\n\nThe Moon gives out **no light** of its own; it **reflects** sunlight. As it orbits, we see different amounts of its sunlit half: these are the **phases**: new moon → crescent → first quarter → gibbous → **full moon** → gibbous → last quarter → crescent → new moon."
      },
      {
        title: "The Solar System",
        body: "The Solar System is the **Sun** and everything that orbits it.\n\nPlanets in order from the Sun: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune**.\n- The four inner planets are small and **rocky**.\n- The four outer planets are large and made mostly of **gas** (Jupiter, Saturn) or ice and gas (Uranus, Neptune).\n\nThe Solar System also has dwarf planets (such as Pluto), moons, asteroids and comets.\n\n**Gravity** holds the orbits. The Sun contains over 99% of the Solar System's mass, so it has by far the strongest pull. Planets further from the Sun feel a weaker pull, move more slowly and have longer years.\n\n**Orbital speed** (for a circular orbit): **v = 2πr ÷ T**\n\n**Worked example:** the Earth orbits at r = 1.5 × 10¹¹ m in T = 3.2 × 10⁷ s (one year).\nv = 2 × 3.14 × 1.5 × 10¹¹ ÷ 3.2 × 10⁷ ≈ **2.9 × 10⁴ m/s**, about 30 km every second."
      },
      {
        title: "Stars and the Universe",
        body: "The **Sun** is a medium-sized star. It gives out energy from **nuclear fusion** of hydrogen into helium in its core. Most of its radiation is infrared, visible light and ultraviolet.\n\nThe Sun is one of billions of stars in our galaxy, the **Milky Way**, and the Universe contains billions of galaxies. From Mauritius, with little light pollution in places such as the south and west coasts, the band of the Milky Way can be seen on clear, moonless nights.\n\nDistances are huge, so astronomers use the **light-year**: the distance light travels in one year, about **9.5 × 10¹⁵ m**.\n\n**Evidence for the Big Bang:** light from distant galaxies is **redshifted**: its wavelength is stretched towards the red end of the spectrum. The further away a galaxy is, the greater its redshift, so the faster it is moving away. This shows that the **Universe is expanding**, which fits the idea that it began from a very small, hot, dense state about 13.8 billion years ago."
      }
    ],
    facts: [
      {
        name: "Day, year and month",
        note: "Earth spins once in 24 hours (day and night), orbits the Sun in about 365 days, and the Moon orbits the Earth in about one month."
      },
      {
        name: "Seasons",
        note: "Caused by the 23.5° tilt of Earth's axis, not by distance from the Sun. Southern Hemisphere summer is around December to February."
      },
      {
        name: "Orbital speed",
        note: "v = 2πr ÷ T, where r is the orbit radius and T the orbital period."
      },
      {
        name: "Light-year",
        note: "The distance light travels in one year, about 9.5 × 10¹⁵ m."
      },
      {
        name: "Redshift",
        note: "Light from distant galaxies is shifted to longer wavelengths; greater distance, greater redshift: evidence for an expanding Universe and the Big Bang."
      }
    ],
    quiz: [
      {
        q: "What causes the seasons on Earth?",
        options: [
          "The Earth's distance from the Sun",
          "The tilt of the Earth's axis",
          "The phases of the Moon",
          "The Earth's spin on its axis"
        ],
        answer: 1,
        why: "The tilt changes how high the Sun climbs and how long the days are."
      },
      {
        q: "Which planet is fourth from the Sun?",
        options: [
          "Jupiter",
          "Venus",
          "Earth",
          "Mars"
        ],
        answer: 3,
        why: "Mercury, Venus, Earth, Mars."
      },
      {
        q: "A moon orbits at radius 4.0 × 10⁸ m with period 2.5 × 10⁶ s. Its orbital speed is about (use π = 3.14):",
        options: [
          "1.0 × 10³ m/s",
          "1.6 × 10² m/s",
          "1.0 × 10⁶ m/s",
          "5.0 × 10² m/s"
        ],
        answer: 0,
        why: "v = 2 × 3.14 × 4.0 × 10⁸ ÷ 2.5 × 10⁶ ≈ 1005 m/s ≈ 1.0 × 10³ m/s."
      },
      {
        q: "What is the source of the Sun's energy?",
        options: [
          "Burning of coal",
          "Nuclear fission of uranium",
          "Nuclear fusion of hydrogen",
          "Chemical reactions of oxygen"
        ],
        answer: 2,
        why: "Hydrogen nuclei fuse to form helium in the Sun's core."
      }
    ],
    written: {
      prompt: "Zoé notices that the Moon looks different on different nights. (a) Explain why the Moon is visible at all. (b) Explain why we see phases. (c) Explain why it is summer in Mauritius in January while it is winter in France. (d) State what is meant by redshift and what it tells us about the Universe.",
      outline: "(a) The Moon reflects light from the Sun; it does not make its own. (b) Half the Moon is always lit by the Sun; as it orbits the Earth we see different amounts of the lit half, from none (new moon) to all (full moon). (c) Earth's axis is tilted (23.5°); in January the Southern Hemisphere tilts towards the Sun, so the Sun is higher and days are longer in Mauritius; France, in the Northern Hemisphere, tilts away. (d) Light from distant galaxies has longer wavelengths than expected (shifted towards red); more distant galaxies show more redshift, so galaxies are moving away and the Universe is expanding (supports the Big Bang)."
    },
    cards: [
      [
        "Order of planets",
        "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune."
      ],
      [
        "Orbital speed formula",
        "v = 2πr ÷ T."
      ],
      [
        "What is a light-year?",
        "The distance light travels in one year (about 9.5 × 10¹⁵ m)."
      ],
      [
        "Why does the Sun shine?",
        "Nuclear fusion of hydrogen into helium."
      ]
    ]
  },
  {
    id: "exam-technique-physics",
    grade: 11,
    title: "Exam technique and calculations",
    summary: "How to set out calculations, handle units and significant figures, read command words and answer practical questions.",
    sections: [
      {
        title: "Setting out a calculation",
        body: "Examiners give marks for **method**, not just the final number. Follow the same five steps every time:\n\n1. **Write the equation** in symbols.\n2. **Convert units** to SI (km → m, g → kg, minutes → s, kΩ → Ω).\n3. **Substitute** the numbers.\n4. **Calculate**, then round sensibly (usually **2 or 3 significant figures**, matching the data).\n5. **Give the unit**.\n\n**Worked example:** a 2.0 kW kettle runs for 3 minutes. How much energy does it transfer?\n\nE = P × t\nP = 2000 W, t = 3 × 60 = 180 s\nE = 2000 × 180 = **360 000 J (3.6 × 10⁵ J)**\n\n**Rearranging:** if V = I × R and you need R, divide both sides by I: R = V ÷ I. Use the triangle method if it helps, but practise rearranging properly, as some equations (like v = 2πr ÷ T) do not fit a triangle.\n\n**Common prefixes:** k = 10³, M = 10⁶, m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹."
      },
      {
        title: "Command words and written answers",
        body: "| Command word | What to do |\n|---|---|\n| **State** | give a short answer, no explanation |\n| **Describe** | say what happens, step by step |\n| **Explain** | give the **reason why**, using physics ideas |\n| **Calculate** | show working and the unit |\n| **Suggest** | apply ideas to a new situation; more than one answer may be accepted |\n| **Sketch** | draw a graph shape with labelled axes; no plotting needed |\n\nCount the marks: a 3-mark \"explain\" question usually needs **three separate points**.\n\nUse precise words: say \"the **current** increases\" not \"the electricity increases\"; say \"**energy** is transferred\" not \"energy is used up\".\n\nIf you get a wrong answer in part (a) and use it in part (b), you can still get the marks for (b) if your method is right. So **always attempt every part**."
      },
      {
        title: "Practical and graph skills",
        body: "**Variables:** the **independent** variable is the one you change; the **dependent** is the one you measure; **control** variables are kept the same for a fair test.\n\n**Tables:** column headings with quantity **and unit**, e.g. *length / cm*. Record readings to the precision of the instrument.\n\n**Graphs:**\n- independent variable on the x-axis\n- scales that use **more than half** the grid and go up in easy steps (1, 2, 5, 10)\n- plot points with small neat crosses; draw a **line of best fit** (straight or a smooth curve), not dot-to-dot\n- **gradient** = rise ÷ run, using a large triangle\n\n**Reliability and accuracy:**\n- **repeat** readings and take a mean; spot and repeat **anomalous** results\n- avoid **parallax** error: read scales at eye level\n- check meters for **zero error**\n- time many oscillations (e.g. 20 swings of a pendulum) then divide, to reduce the effect of reaction time\n\n**Worked example:** 20 swings take 32.0 s, so one swing (period) = 32.0 ÷ 20 = **1.60 s**."
      }
    ],
    facts: [
      {
        name: "Five-step calculation",
        note: "Equation, convert units, substitute, calculate, give the unit."
      },
      {
        name: "Prefixes",
        note: "k = 10³, M = 10⁶, m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹."
      },
      {
        name: "Explain vs describe",
        note: "Describe says what happens; explain gives the reason why."
      },
      {
        name: "Graph rules",
        note: "Labelled axes with units, sensible scales using over half the grid, line of best fit, gradient from a large triangle."
      },
      {
        name: "Reducing timing error",
        note: "Time many repeats (e.g. 20 oscillations) and divide; repeat and average."
      }
    ],
    quiz: [
      {
        q: "A current of 250 mA flows for 2 minutes. How much charge flows? (Q = I × t)",
        options: [
          "500 C",
          "0.5 C",
          "30 C",
          "60 C"
        ],
        answer: 2,
        why: "0.25 A × 120 s = 30 C."
      },
      {
        q: "Which command word asks for a reason using physics ideas?",
        options: [
          "Explain",
          "State",
          "Sketch",
          "Calculate"
        ],
        answer: 0,
        why: "Explain means give the reason why."
      },
      {
        q: "Why does a student time 20 swings of a pendulum rather than one?",
        options: [
          "To make the pendulum swing faster",
          "To reduce the effect of reaction time",
          "To change the independent variable",
          "To avoid parallax"
        ],
        answer: 1,
        why: "The reaction-time error is shared over 20 swings, so it matters less."
      },
      {
        q: "What is 4.7 kΩ in ohms?",
        options: [
          "0.0047 Ω",
          "47 Ω",
          "470 Ω",
          "4700 Ω"
        ],
        answer: 3,
        why: "k = 10³, so 4.7 × 1000 = 4700 Ω."
      }
    ],
    written: {
      prompt: "A student investigates how the extension of a spring depends on the load. (a) Name the independent, dependent and one control variable. (b) Describe how she should draw her graph. (c) Her line passes through (0 N, 0 cm) and (5.0 N, 4.0 cm). Calculate the gradient and give its unit. (d) Give two ways to improve the accuracy of her length readings.",
      outline: "(a) Independent: load (force/weight); dependent: extension; control: same spring / same temperature / same method of measuring. (b) Load on x-axis, extension on y-axis, labels with units, scales using more than half the grid, points plotted accurately, straight line of best fit through the origin. (c) Gradient = 4.0 ÷ 5.0 = 0.80 cm/N. (d) Any two: read the ruler at eye level to avoid parallax; use a fixed pointer on the spring; check the ruler starts at zero/zero error; repeat and average; wait for the spring to stop moving."
    },
    cards: [
      [
        "Five steps for a calculation",
        "Equation, convert units, substitute, calculate, unit."
      ],
      [
        "What is parallax error?",
        "Error from reading a scale at an angle instead of at eye level."
      ],
      [
        "What does μ mean?",
        "Micro: × 10⁻⁶."
      ],
      [
        "Gradient of a line",
        "Rise ÷ run (change in y ÷ change in x)."
      ]
    ]
  },
  {
    id: "revision-g11-physics",
    grade: 11,
    title: "SC revision",
    summary: "A last pass through the key equations and ideas of the School Certificate physics course, with mixed practice.",
    sections: [
      {
        title: "Equations to know",
        body: "| Topic | Equation |\n|---|---|\n| Speed | v = d ÷ t |\n| Acceleration | a = (v − u) ÷ t |\n| Force | F = m × a |\n| Weight | W = m × g (g = 10 N/kg) |\n| Density | ρ = m ÷ V |\n| Moment | moment = F × d |\n| Pressure | p = F ÷ A; in a liquid p = ρgh |\n| Work / energy | W = F × d; KE = ½mv²; GPE = mgh |\n| Power | P = E ÷ t |\n| Efficiency | useful output ÷ total input × 100% |\n| Heating | E = mcΔT |\n| Charge | Q = I × t |\n| Resistance | V = I × R |\n| Electrical power | P = V × I |\n| Waves | v = f × λ |\n| Refraction | n = sin i ÷ sin r; sin c = 1 ÷ n |\n| Transformer | Vs ÷ Vp = Ns ÷ Np |\n| Orbits | v = 2πr ÷ T |\n\n**Tip:** write the equation first; it often earns a mark on its own."
      },
      {
        title: "Mixed worked examples",
        body: "**1. Motion and energy.** A 1 200 kg car speeds up from 0 to 20 m/s in 8.0 s.\n- a = (20 − 0) ÷ 8.0 = **2.5 m/s²**\n- F = 1200 × 2.5 = **3000 N**\n- KE = ½ × 1200 × 20² = **240 000 J**\n\n**2. Heating.** Warming 2.0 kg of water from 25 °C to 75 °C (c = 4200 J/kg °C):\nE = 2.0 × 4200 × 50 = **420 000 J**. A 2 100 W kettle would take 420 000 ÷ 2100 = **200 s**.\n\n**3. Circuits.** Two 6 Ω resistors in **series** give 12 Ω; in **parallel** they give 3 Ω. With 12 V across the series pair, I = 12 ÷ 12 = **1.0 A**.\n\n**4. Radioactivity.** A count rate falls from 640 to 80 counts/min in 6 hours. 640 → 320 → 160 → 80 is 3 half-lives, so the half-life is **2 hours**.\n\n**Revision plan:** spend each session on one topic, then do a timed past-style question on it. Keep a list of mistakes and redo those questions a week later."
      }
    ],
    facts: [
      {
        name: "Newton's second law",
        note: "F = m × a."
      },
      {
        name: "Kinetic and potential energy",
        note: "KE = ½mv²; GPE = mgh."
      },
      {
        name: "Specific heat capacity",
        note: "E = m × c × ΔT."
      },
      {
        name: "Resistors",
        note: "Series: R = R1 + R2. Parallel: 1/R = 1/R1 + 1/R2 (two equal resistors in parallel give half of one)."
      },
      {
        name: "Pressure in a liquid",
        note: "p = ρ × g × h."
      }
    ],
    quiz: [
      {
        q: "A 3.0 kg ball is lifted 4.0 m. Gain in GPE? (g = 10 N/kg)",
        options: [
          "12 J",
          "7.0 J",
          "1.3 J",
          "120 J"
        ],
        answer: 3,
        why: "GPE = 3.0 × 10 × 4.0 = 120 J."
      },
      {
        q: "A lamp takes 0.50 A from a 12 V supply. Its power is:",
        options: [
          "6.0 W",
          "24 W",
          "12.5 W",
          "0.04 W"
        ],
        answer: 0,
        why: "P = V × I = 12 × 0.50 = 6.0 W."
      },
      {
        q: "What is the pressure 5.0 m below the surface of water (ρ = 1000 kg/m³, g = 10 N/kg), ignoring air pressure?",
        options: [
          "5 000 Pa",
          "500 Pa",
          "50 000 Pa",
          "2 000 Pa"
        ],
        answer: 2,
        why: "p = 1000 × 10 × 5.0 = 50 000 Pa."
      },
      {
        q: "Two 10 Ω resistors are connected in parallel. The combined resistance is:",
        options: [
          "20 Ω",
          "5 Ω",
          "10 Ω",
          "0.2 Ω"
        ],
        answer: 1,
        why: "Two equal resistors in parallel give half of one: 5 Ω."
      }
    ],
    written: {
      prompt: "A Metro Express train of mass 40 000 kg accelerates from rest to 15 m/s in 30 s. (a) Calculate its acceleration. (b) Calculate the resultant force needed. (c) Calculate its kinetic energy at 15 m/s. (d) Calculate the average useful power output of the motors during the acceleration. (e) Suggest why the actual electrical power drawn is greater.",
      outline: "(a) a = 15 ÷ 30 = 0.50 m/s². (b) F = 40 000 × 0.50 = 20 000 N. (c) KE = ½ × 40 000 × 15² = 4 500 000 J (4.5 MJ). (d) P = 4 500 000 ÷ 30 = 150 000 W (150 kW). (e) Energy is wasted as heat in the motors and wires, as sound, and doing work against friction and air resistance, so the motors are less than 100% efficient."
    },
    cards: [
      [
        "Kinetic energy",
        "KE = ½mv²."
      ],
      [
        "Specific heat capacity equation",
        "E = mcΔT."
      ],
      [
        "Two equal resistors in parallel",
        "Half the resistance of one."
      ],
      [
        "Power from energy",
        "P = E ÷ t."
      ]
    ]
  }
];
