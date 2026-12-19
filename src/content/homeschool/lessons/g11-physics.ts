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
        body: "Waves transfer **energy** (and information) from one place to another **without transferring matter**. A leaf on a pond bobs up and down as ripples pass, but it is not carried along with them.\n\n- **Transverse**: the vibrations are at **right angles** to the direction the wave travels (light and all electromagnetic waves, water ripples, waves on a rope).\n- **Longitudinal**: the vibrations are **along** (parallel to) the direction of travel, making **compressions** and **rarefactions** (sound, a push-pull wave on a slinky spring).\n\n**Key words**\n\n| Term | Meaning | Unit |\n|---|---|---|\n| **Amplitude** | maximum displacement from the rest position | m (or cm) |\n| **Wavelength (λ)** | distance between two neighbouring crests (or two compressions) | m |\n| **Frequency (f)** | number of complete waves passing a point each second | hertz (Hz) |\n| **Period (T)** | time for one complete wave to pass | s |\n| **Wave speed (v)** | distance a crest travels each second | m/s |\n| **Wavefront** | a line joining points on the same crest | – |\n\nFrequency and period are linked: **f = 1 ÷ T**. A wave with period 0.02 s has frequency 1 ÷ 0.02 = **50 Hz**.\n\n**Wave speed v = f × λ**. A wave of 50 Hz and wavelength 4 m has speed **200 m/s**.\n\n**Why v = fλ works:** in one second, *f* waves leave the source and each is λ long, so the front of the wave has moved f × λ metres in that second.\n\nOn a displacement–distance graph you read the **wavelength** from the horizontal axis; on a displacement–time graph the same horizontal spacing gives the **period**. Always check which graph you have before reading it."
      },
      {
        title: "Light, sound and the spectrum",
        body: "**Reflection**: angle of incidence = angle of reflection, both measured from the **normal**.\n**Refraction**: light changes speed and bends when it enters a new material, towards the normal when entering a denser one (air → glass), away from the normal when it leaves.\n\n**Sound** needs a medium; it cannot travel through a vacuum. It travels at about **340 m/s** in air, faster in water and solids. Humans hear about **20 Hz to 20,000 Hz**.\n\n**Electromagnetic spectrum** (long to short wavelength): radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. All travel at **3 × 10⁸ m/s** in a vacuum.\n\nThe next lessons look at light, the electromagnetic spectrum and sound in detail; here we look at the behaviour that **all** waves share."
      },
      {
        title: "Ripple tank: reflection, refraction and diffraction",
        body: "A **ripple tank** is a shallow tray of water lit from above so that the crests show as bright lines on a screen below. A vibrating bar makes **plane (straight) wavefronts**. It lets you see three behaviours of all waves.\n\n**1. Reflection.** Plane waves hitting a straight barrier bounce off at the same angle: angle of incidence = angle of reflection. The wavelength, frequency and speed do **not** change.\n\n**2. Refraction.** Place a glass plate in the tank to make a **shallow** region. Waves travel **more slowly** in shallow water, so:\n- the **wavelength gets shorter** (the wavefronts bunch up)\n- the **frequency stays the same** (it is fixed by the source)\n- if the waves meet the boundary at an angle, they **change direction**.\n\nThis is the same reason light bends when it goes from air into glass: the speed changes.\n\n**3. Diffraction.** Waves **spread out** when they pass through a gap or round the edge of an obstacle.\n- Diffraction is **greatest** when the gap width is about the **same size as the wavelength**.\n- A wide gap (many wavelengths) gives only a little spreading at the edges.\n- Wavelength and speed do not change during diffraction.\n\n**Everyday diffraction:** you can hear someone talking round a corner because sound wavelengths (about 0.3 m to several metres) are similar to doorway sizes. Light wavelengths are less than a thousandth of a millimetre, so light does not spread noticeably through a door. Long-wavelength radio waves diffract round hills, which is why some radio stations can still be heard in valleys of the central plateau where a TV or phone signal is weak.\n\n**What stays the same?** When a wave passes into a new medium, the **frequency never changes**. Speed and wavelength change together (v = fλ)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: the wave equation.** A wave on a lagoon has crests 2.5 m apart, and 4 crests pass a moored boat every 10 s. Find its speed.\n- f = 4 ÷ 10 = **0.40 Hz**\n- v = f × λ = 0.40 × 2.5 = **1.0 m/s**\n\n**Example 2: rearranging.** A radio wave travels at 3.0 × 10⁸ m/s with frequency 6.0 × 10⁶ Hz. Find its wavelength.\n- λ = v ÷ f = 3.0 × 10⁸ ÷ 6.0 × 10⁶ = **50 m**\n\n**Example 3: period.** A loudspeaker cone vibrates with period 2.0 ms. Find the frequency and the wavelength of the sound in air (v = 340 m/s).\n- T = 2.0 ms = 0.0020 s\n- f = 1 ÷ T = 1 ÷ 0.0020 = **500 Hz**\n- λ = v ÷ f = 340 ÷ 500 = **0.68 m**\n\n**Example 4: refraction in a ripple tank.** Waves of frequency 5.0 Hz travel at 20 cm/s in deep water and 12 cm/s in shallow water. Find the wavelength in each.\n- Deep: λ = 20 ÷ 5.0 = **4.0 cm**\n- Shallow: λ = 12 ÷ 5.0 = **2.4 cm**\n- The frequency is still 5.0 Hz in both: only the speed and wavelength change."
      },
      {
        title: "Common mistakes",
        body: "1. **Measuring wavelength from crest to trough.** That is only half a wavelength. Measure crest to crest, or trough to trough.\n2. **Measuring amplitude from crest to trough.** Amplitude is from the **rest (middle) line** to a crest: half the crest-to-trough height.\n3. **Thinking the frequency changes on refraction.** The source sets the frequency; only speed and wavelength change.\n4. **Forgetting units and prefixes.** Convert kHz to Hz (× 1000), MHz to Hz (× 10⁶) and cm to m before using v = fλ.\n5. **Saying waves carry matter.** Waves carry **energy**; the particles of the medium only vibrate about a fixed position.\n6. **Mixing up the graphs.** Distance on the x-axis gives wavelength; time on the x-axis gives period."
      },
      {
        title: "Exam tips",
        body: "- Diagrams of wavefronts must keep the **same spacing** for reflection and diffraction; for refraction into shallow water, draw them **closer together**.\n- For diffraction diagrams, keep the wavelength the same after the gap and show more curving when the gap is narrow.\n- When asked to \"describe the motion of a particle\" in a transverse wave, say it moves **up and down** (at right angles to the travel), not along with the wave.\n- Write v = fλ first, then substitute: the equation alone is often worth a mark."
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
      },
      {
        name: "Frequency and period",
        note: "f = 1 ÷ T; frequency in hertz (Hz), period in seconds."
      },
      {
        name: "Diffraction",
        note: "Waves spread out through a gap or round an edge; greatest when the gap is about one wavelength wide."
      },
      {
        name: "Refraction of water waves",
        note: "Waves slow down in shallow water: wavelength shortens, frequency stays the same, direction can change."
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
      },
      {
        q: "A wave has period 0.25 s. What is its frequency?",
        options: [
          "4.0 Hz",
          "0.25 Hz",
          "2.5 Hz",
          "25 Hz"
        ],
        answer: 0,
        why: "f = 1 ÷ T = 1 ÷ 0.25 = 4.0 Hz."
      },
      {
        q: "Water waves pass from deep to shallow water. Which quantity stays the same?",
        options: [
          "Direction",
          "Frequency",
          "Speed",
          "Wavelength"
        ],
        answer: 1,
        why: "The frequency is set by the source and does not change on refraction."
      },
      {
        q: "Diffraction through a gap is greatest when the gap is:",
        options: [
          "made of glass",
          "in deep water",
          "about the same size as the wavelength",
          "much wider than the wavelength"
        ],
        answer: 2,
        why: "Waves spread most when the gap is similar in size to their wavelength."
      },
      {
        q: "The amplitude of a wave is the distance from:",
        options: [
          "a crest to a trough",
          "one crest to the next crest",
          "the source to the first crest",
          "the rest position to a crest"
        ],
        answer: 3,
        why: "Amplitude is the maximum displacement from the undisturbed position."
      },
      {
        q: "A sound wave in air (340 m/s) has frequency 1.7 kHz. What is its wavelength?",
        options: [
          "0.20 m",
          "5.0 m",
          "2.0 m",
          "0.50 m"
        ],
        answer: 0,
        why: "λ = 340 ÷ 1700 = 0.20 m."
      },
      {
        q: "Which of these is a longitudinal wave?",
        options: [
          "A wave sent along a shaken rope",
          "A push-pull wave on a slinky spring",
          "A ripple on a pond",
          "Light from the Sun"
        ],
        answer: 1,
        why: "In a push-pull slinky wave the coils vibrate along the direction of travel."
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
      ],
      [
        "Transverse vs longitudinal",
        "Transverse: vibrations at 90° to travel. Longitudinal: vibrations along the direction of travel."
      ],
      [
        "Frequency and period",
        "f = 1 ÷ T."
      ],
      [
        "What does a wave transfer?",
        "Energy (and information), not matter."
      ],
      [
        "When is diffraction greatest?",
        "When the gap is about the same size as the wavelength."
      ],
      [
        "Refraction into shallow water",
        "Slower, shorter wavelength, same frequency."
      ]
    ],
    practice: [
      {
        prompt: "A wave on a rope has wavelength 0.80 m and frequency 5.0 Hz. (a) Calculate its speed. (b) Calculate its period. (c) State whether the wave is transverse or longitudinal and describe how a point on the rope moves.",
        outline: "(a) v = fλ = 5.0 × 0.80 = 4.0 m/s [2: equation/substitution 1, answer with unit 1]. (b) T = 1 ÷ f = 1 ÷ 5.0 = 0.20 s [1]. (c) Transverse [1]; the point moves up and down (at right angles to the direction the wave travels) and does not move along the rope [1]. Total 5."
      },
      {
        prompt: "In a ripple tank, plane waves of frequency 8.0 Hz and wavelength 1.5 cm in deep water pass over a glass plate into shallow water, where their speed is 8.0 cm/s. (a) Calculate the speed in deep water. (b) Calculate the wavelength in shallow water. (c) Describe what you would see if the waves met the boundary at an angle, and explain why. (d) The waves then reach a barrier with a gap 1.0 cm wide. Describe and explain the pattern beyond the gap.",
        outline: "(a) v = 8.0 × 1.5 = 12 cm/s [2]. (b) λ = 8.0 ÷ 8.0 = 1.0 cm [2]. (c) Wavefronts change direction / bend towards the normal and get closer together [1]; because the waves slow down in shallow water while the frequency stays the same [1]. (d) The waves spread out into curved (circular) wavefronts beyond the gap [1]; strong diffraction because the gap (1.0 cm) equals the wavelength (1.0 cm) [1]; wavelength unchanged after the gap [1]. Total 9."
      }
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
      },
      {
        title: "Worked examples",
        body: "**Example 1: refractive index from angles.** A ray enters a plastic block at 50° and refracts at 30°. (sin 50° = 0.766, sin 30° = 0.500)\n- n = sin i ÷ sin r = 0.766 ÷ 0.500 = **1.53**\n\n**Example 2: finding an angle.** Light enters water (n = 1.33) at an angle of incidence of 40°. Find the angle of refraction.\n- sin r = sin i ÷ n = 0.643 ÷ 1.33 = 0.483\n- r = sin⁻¹(0.483) ≈ **29°**\n- Check: r is smaller than i, as it should be when light enters a denser material.\n\n**Example 3: critical angle and TIR.** Diamond has n = 2.42.\n- sin c = 1 ÷ 2.42 = 0.413, so c ≈ **24°**\n- This very small critical angle means light inside a cut diamond is totally internally reflected many times before escaping, which is why diamonds sparkle.\n- A ray meeting the inner surface at 30° (greater than 24°) is **totally internally reflected**; a ray at 20° partly **refracts out**.\n\n**Example 4: lens image.** An object 2.0 cm tall stands 15 cm from a converging lens of focal length 10 cm. Drawn to scale (1 square = 1 cm), the two construction rays meet 30 cm behind the lens, where the image is 4.0 cm tall.\n- The object is between F and 2F, so the image is **real, inverted and magnified**.\n- Magnification = 4.0 ÷ 2.0 = **2.0**."
      },
      {
        title: "Dispersion and how to draw ray diagrams",
        body: "**Dispersion.** White light is a mixture of colours. When it passes through a **prism**, each colour has a slightly different refractive index in glass, so each bends by a different amount. The colours spread out into a **spectrum**: **red** bends the **least**, **violet** the **most** (order: red, orange, yellow, green, blue, indigo, violet). A rainbow over the hills after an afternoon shower is dispersion by raindrops.\n\n**Light from a single colour** (one frequency) is called **monochromatic**.\n\n**Drawing ray diagrams well**\n1. Use a **ruler** and a sharp pencil; draw the principal axis and the lens as a vertical line.\n2. Mark **F** on **both** sides of the lens at the same distance.\n3. Draw rays with **arrows** showing direction.\n4. Draw at least **two** rays from the **top** of the object.\n5. Real rays are solid lines. For a **virtual image** (magnifying glass), the rays spread out after the lens: extend them **backwards** as **dashed lines** to find where they appear to come from.\n6. Use a sensible scale (for example 1 cm on paper = 5 cm in real life) and state it.\n\n**Uses of converging lenses**\n- **Camera and eye:** the object is far away (beyond 2F), giving a small, real, inverted image on the sensor or retina.\n- **Projector:** the slide is between F and 2F, giving a large real image on a screen; the slide is put in upside down so that the image is the right way up.\n- **Magnifying glass:** the object is inside F, giving an upright, enlarged virtual image."
      },
      {
        title: "Common mistakes",
        body: "1. **Measuring angles from the surface.** Always measure from the **normal**; an angle of 30° to the surface is 60° to the normal.\n2. **Using n = sin r ÷ sin i.** For air into glass, the **larger** angle (in air) goes on top, so n is always greater than 1.\n3. **Forgetting the conditions for TIR.** It can only happen going from the **denser** material outwards, and only above the critical angle.\n4. **Calling every image \"real\".** If the rays do not actually meet (they only appear to come from a point), the image is **virtual**.\n5. **Drawing only one ray.** You need two rays to locate an image.\n6. **Mixing up focal length and 2F.** 2F is at twice the focal length from the lens."
      },
      {
        title: "Exam tips",
        body: "- In TIR questions, quote **both** conditions and give the **value** of the critical angle you calculated.\n- For an optical fibre, say the light hits the wall at an angle **greater than the critical angle**, is **totally internally reflected**, and so travels along the fibre even round gentle bends.\n- If asked to describe an image, give **three** things: real/virtual, upright/inverted, magnified/diminished (same size).\n- To measure n in the laboratory, trace rays through a rectangular glass block on paper, measure i and r for several angles, and plot sin i against sin r: the **gradient** is n."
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
      },
      {
        name: "Dispersion",
        note: "A prism splits white light into a spectrum because each colour refracts by a different amount; red least, violet most."
      },
      {
        name: "Speed of light in a material",
        note: "speed in material = 3.0 × 10⁸ m/s ÷ n."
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
      },
      {
        q: "A glass has critical angle 42°. A ray inside it meets the surface at 50°. What happens?",
        options: [
          "It passes straight out without bending",
          "It is absorbed",
          "It is totally internally reflected",
          "It refracts out along the surface"
        ],
        answer: 2,
        why: "50° is greater than the critical angle, so all the light reflects back inside."
      },
      {
        q: "Which colour is bent the most by a glass prism?",
        options: [
          "Red",
          "Yellow",
          "Green",
          "Violet"
        ],
        answer: 3,
        why: "Violet has the largest refractive index in glass, so it bends most."
      },
      {
        q: "A projector forms a large image on a screen. Where is the slide?",
        options: [
          "Between F and 2F",
          "Beyond 2F",
          "Closer than F",
          "Exactly at F"
        ],
        answer: 0,
        why: "An object between F and 2F gives a real, inverted, magnified image."
      },
      {
        q: "A material has n = 1.6. What is sin c?",
        options: [
          "0.375",
          "0.625",
          "1.6",
          "0.16"
        ],
        answer: 1,
        why: "sin c = 1 ÷ n = 1 ÷ 1.6 = 0.625."
      },
      {
        q: "A ray hits a surface at 25° to the surface. What is the angle of incidence?",
        options: [
          "50°",
          "90°",
          "65°",
          "25°"
        ],
        answer: 2,
        why: "Angles are measured from the normal: 90° − 25° = 65°."
      },
      {
        q: "What kind of image does a magnifying glass give?",
        options: [
          "Real, inverted, magnified",
          "Real, upright, diminished",
          "Virtual, inverted, diminished",
          "Virtual, upright, magnified"
        ],
        answer: 3,
        why: "The object is inside F, so the rays only appear to come from a larger upright image."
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
      ],
      [
        "Dispersion",
        "Splitting of white light into colours by a prism; violet bends most, red least."
      ],
      [
        "Speed of light in glass (n = 1.5)",
        "3.0 × 10⁸ ÷ 1.5 = 2.0 × 10⁸ m/s."
      ],
      [
        "Magnifying glass: where is the object?",
        "Closer to the lens than F."
      ],
      [
        "Uses of total internal reflection",
        "Optical fibres, endoscopes, prisms in binoculars and periscopes."
      ]
    ],
    practice: [
      {
        prompt: "A ray of light passes from air into a block of glass. The angle of incidence is 45° and the angle of refraction is 28°. (sin 45° = 0.707, sin 28° = 0.469) (a) Calculate the refractive index. (b) Calculate the speed of light in the glass. (c) State what happens to the frequency of the light as it enters the glass.",
        outline: "(a) n = 0.707 ÷ 0.469 = 1.51 (accept 1.5) [2]. (b) v = 3.0 × 10⁸ ÷ 1.51 = 2.0 × 10⁸ m/s [2]. (c) The frequency stays the same [1]. Total 5."
      },
      {
        prompt: "An object 3.0 cm tall is placed 30 cm from a converging lens of focal length 10 cm. (a) Draw (or describe how to draw) a ray diagram to scale to find the image. (b) The image forms 15 cm from the lens. State three properties of the image. (c) Calculate the magnification if the image is 1.5 cm tall. (d) Name one optical instrument that uses this arrangement and explain why. (e) Explain how a curved fibre of glass with critical angle 40° can still guide light.",
        outline: "(a) Ray parallel to axis refracted through F on far side; ray through centre undeviated; image where they cross; scale stated; F marked both sides [3]. (b) Real, inverted, diminished [3]. (c) 1.5 ÷ 3.0 = 0.5 [1]. (d) Camera or eye [1]: distant object beyond 2F gives a small real image on a sensor/retina [1]. (e) Light meets the wall at angles greater than 40° [1], so it is totally internally reflected each time [1] and zig-zags along with little loss [1]. Total 12."
      }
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
      },
      {
        title: "Radiation, energy and communication",
        body: "**Energy and frequency.** EM radiation is given out and absorbed in small packets. The **higher the frequency**, the **more energy** each packet carries. That is why the high-frequency end (UV, X-rays, gamma) can **ionise** atoms, while radio waves cannot, however strong the signal.\n\n**How the different waves are produced**\n- **Radio waves**: by electrons oscillating in an aerial (antenna).\n- **Infrared**: given out by **all warm objects**; the hotter the object, the more it emits.\n- **Visible and ultraviolet**: from very hot objects such as the Sun and from electrical discharges.\n- **X-rays**: when fast electrons hit a metal target in an X-ray tube.\n- **Gamma rays**: from changes inside the **nucleus** of radioactive atoms.\n\n**Communication**\n- **Radio waves** (long wavelengths) diffract round hills and buildings, so they suit **broadcasting**.\n- **Microwaves** pass through the atmosphere, so they are used to talk to **satellites** (satellite TV, GPS) and for **mobile phone** links between masts. They travel in straight lines, so masts need to be in line of sight, which is one reason you see masts on high ground.\n- **Infrared** carries short-range signals (TV remotes) and, as pulses of light, data in **optical fibres**.\n\n**Analogue and digital signals**\n- An **analogue** signal varies **continuously** (like the original sound wave).\n- A **digital** signal has only two values, **0 and 1** (off and on).\n- Digital signals can be **regenerated**: noise picked up along the way can be removed because the receiver only needs to tell 0 from 1. They also carry more information per second and are easily processed by computers.\n\n**Infrared and heating.** Infrared is absorbed by the surface of skin and food and makes it warmer: grills, toasters and the warmth you feel from sunshine. **Microwaves** penetrate a few centimetres into food and are absorbed by **water** molecules, heating food from inside."
      },
      {
        title: "Worked examples",
        body: "**Example 1: wavelength of a microwave.** A mobile phone signal has frequency 900 MHz.\n- f = 900 × 10⁶ = 9.0 × 10⁸ Hz\n- λ = c ÷ f = 3.0 × 10⁸ ÷ 9.0 × 10⁸ = **0.33 m**\n\n**Example 2: frequency of light.** Green light has wavelength 500 nm.\n- λ = 500 × 10⁻⁹ = 5.0 × 10⁻⁷ m\n- f = c ÷ λ = 3.0 × 10⁸ ÷ 5.0 × 10⁻⁷ = **6.0 × 10¹⁴ Hz**\n\n**Example 3: time for a signal.** A satellite is 3.6 × 10⁷ m above the Earth. How long does a signal take to go up and come back down?\n- distance = 2 × 3.6 × 10⁷ = 7.2 × 10⁷ m\n- t = d ÷ v = 7.2 × 10⁷ ÷ 3.0 × 10⁸ = **0.24 s**\n- This is why you notice a short delay on some live satellite interviews.\n\n**Example 4: choosing the wave.** *Which radiation would you use to check luggage at Sir Seewoosagur Ramgoolam International Airport, and why?*\nModel answer: **X-rays**, because they pass through soft materials such as clothes and plastic but are absorbed by dense materials such as metal, so hidden metal objects show up as shadows on the image."
      },
      {
        title: "Common mistakes",
        body: "1. **Getting the order backwards.** Radio has the **longest** wavelength and **lowest** frequency; gamma the shortest and highest.\n2. **Saying different EM waves travel at different speeds in a vacuum.** They all travel at **3.0 × 10⁸ m/s**.\n3. **Forgetting to convert prefixes.** MHz = 10⁶ Hz, GHz = 10⁹ Hz, nm = 10⁻⁹ m.\n4. **Calling microwaves or radio waves \"radioactive\".** They are not ionising and do not come from the nucleus.\n5. **Saying sound is part of the EM spectrum.** Sound is a longitudinal mechanical wave and needs a medium.\n6. **Vague dangers.** Do not just write \"it is dangerous\": say **what** it does (e.g. UV causes sunburn and skin cancer, X-rays damage cells and DNA)."
      },
      {
        title: "Exam tips",
        body: "- Learn **one use and one danger** for each region of the spectrum.\n- When asked for the **property** that makes a wave suitable, link the property to the use (e.g. \"gamma rays are very penetrating and kill cells, so they can sterilise sealed packs of equipment\").\n- In calculations write **c = fλ**, convert to standard units, and give the answer in standard form with 2 significant figures."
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
      },
      {
        name: "Energy of EM radiation",
        note: "Higher frequency radiation carries more energy per packet; UV, X-rays and gamma can ionise."
      },
      {
        name: "Analogue and digital",
        note: "Analogue varies continuously; digital has only two values (0 and 1) and can be regenerated to remove noise."
      },
      {
        name: "Microwaves in communication",
        note: "Pass through the atmosphere: used for satellite links and mobile phones; need line of sight."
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
      },
      {
        q: "Which EM wave is given out by all warm objects?",
        options: [
          "Infrared",
          "Ultraviolet",
          "Gamma rays",
          "Radio waves"
        ],
        answer: 0,
        why: "All objects emit infrared, more strongly when hotter."
      },
      {
        q: "Why are microwaves used to communicate with satellites?",
        options: [
          "They travel faster than light",
          "They pass through the atmosphere",
          "They diffract round hills",
          "They are ionising"
        ],
        answer: 1,
        why: "Microwaves are not absorbed much by the atmosphere, so they reach satellites."
      },
      {
        q: "Green light has wavelength 6.0 × 10⁻⁷ m. What is its frequency?",
        options: [
          "2.0 × 10⁻¹⁵ Hz",
          "5.0 × 10⁻¹⁴ Hz",
          "5.0 × 10¹⁴ Hz",
          "1.8 × 10² Hz"
        ],
        answer: 2,
        why: "f = 3.0 × 10⁸ ÷ 6.0 × 10⁻⁷ = 5.0 × 10¹⁴ Hz."
      },
      {
        q: "What is an advantage of digital signals?",
        options: [
          "They vary continuously",
          "They need no receiver",
          "They travel faster than analogue signals",
          "Noise can be removed when they are regenerated"
        ],
        answer: 3,
        why: "The receiver only has to tell 0 from 1, so noise can be cleaned off."
      },
      {
        q: "Where do gamma rays come from?",
        options: [
          "Changes in the nucleus of radioactive atoms",
          "Electrons oscillating in an aerial",
          "Hot filaments in lamps",
          "Microwave ovens"
        ],
        answer: 0,
        why: "Gamma rays are emitted when an unstable nucleus loses energy."
      },
      {
        q: "Which property makes ultraviolet harmful to skin?",
        options: [
          "It is a longitudinal wave",
          "It is ionising",
          "It has a very long wavelength",
          "It cannot travel through air"
        ],
        answer: 1,
        why: "UV carries enough energy to ionise atoms and damage DNA in skin cells."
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
      ],
      [
        "Analogue signal",
        "Varies continuously."
      ],
      [
        "Digital signal",
        "Only two values, 0 and 1; can be regenerated."
      ],
      [
        "How X-rays are made",
        "Fast electrons hit a metal target."
      ],
      [
        "Why radio waves suit broadcasting",
        "Long wavelengths diffract round hills and buildings."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the region of the electromagnetic spectrum used for: (i) a TV remote control; (ii) a medical image of a broken bone; (iii) mobile phone calls. (b) State one danger of ultraviolet radiation and one way to protect yourself on a Mauritian beach.",
        outline: "(a)(i) Infrared [1]; (ii) X-rays [1]; (iii) Microwaves [1]. (b) Danger: sunburn / skin cancer / eye damage [1]; protection: sunscreen, hat, sunglasses, shade, avoid midday sun [1]. Total 5."
      },
      {
        prompt: "A satellite TV signal has frequency 12 GHz. (a) Calculate its wavelength. (b) The satellite is 3.6 × 10⁷ m above a dish in Curepipe. Calculate the time for the signal to reach the dish. (c) Explain why microwaves, not radio waves of long wavelength, are used for this link. (d) Explain why signals are sent in digital form, and why gamma rays would not be a suitable carrier.",
        outline: "(a) f = 1.2 × 10¹⁰ Hz [1]; λ = 3.0 × 10⁸ ÷ 1.2 × 10¹⁰ = 0.025 m (2.5 cm) [2]. (b) t = 3.6 × 10⁷ ÷ 3.0 × 10⁸ = 0.12 s [2]. (c) Microwaves pass through the atmosphere (ionosphere) to space [1]; long radio waves are reflected/absorbed and cannot reach the satellite [1]. (d) Digital: can be regenerated so noise removed / more information / clearer [2]; gamma: ionising and dangerous to people, absorbed, hard to produce/modulate [1]. Total 10."
      }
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
      },
      {
        title: "Sound on an oscilloscope",
        body: "A **microphone** turns sound into an electrical signal that can be shown on a **cathode-ray oscilloscope (CRO)** or a computer screen. The trace looks like a transverse wave, but remember it is only a **graph** of how the air pressure changes with **time**; sound itself is longitudinal.\n\nReading a trace:\n- **Taller** trace (bigger amplitude) → **louder** sound.\n- **More waves** across the screen (closer together) → **higher frequency** → **higher pitch**.\n- The **horizontal spacing** of one wave gives the **period** T, then f = 1 ÷ T.\n\n**Example:** the time-base is set to 1 ms per division and one complete wave covers 4 divisions.\nT = 4 × 1 ms = 4 ms = 0.004 s, so f = 1 ÷ 0.004 = **250 Hz**.\n\n**Quality (timbre).** A guitar and a flute playing the same note have the same frequency but **different wave shapes**, which is why they sound different. A pure tone from a signal generator gives a smooth sine wave.\n\n**Why sound is faster in solids.** The particles are closer together and more strongly linked, so each vibration is passed on more quickly. Sound also travels a little faster in warm air than in cold air.\n\n**Noise and hearing.** Very loud sounds (for example standing near large speakers at a concert) can damage the tiny hair cells in the ear. Ear protection is used near aircraft at the airport and in noisy factories."
      },
      {
        title: "Worked examples",
        body: "**Example 1: speed from an echo.** Shreya stands 170 m from a cliff and claps; the echo returns after 1.0 s.\n- distance travelled = 2 × 170 = 340 m\n- v = 340 ÷ 1.0 = **340 m/s**\n\n**Example 2: two-observer method.** Two students are 660 m apart across a football field. One fires a starting pistol; the other sees the smoke and hears the bang 2.0 s later.\n- v = d ÷ t = 660 ÷ 2.0 = **330 m/s**\n- The light time (660 ÷ 3 × 10⁸ ≈ 2 × 10⁻⁶ s) is so small it can be ignored.\n\n**Example 3: wavelength of ultrasound in the body.** A scanner uses 2.0 MHz ultrasound; sound travels at 1500 m/s in soft tissue.\n- λ = v ÷ f = 1500 ÷ 2.0 × 10⁶ = 7.5 × 10⁻⁴ m = **0.75 mm**\n- Such short wavelengths let the scanner show fine detail.\n\n**Example 4: sonar to a shoal of fish.** A fishing boat off the west coast sends a pulse; the echo from a shoal returns after 0.12 s and the echo from the seabed after 0.36 s (v = 1500 m/s).\n- Fish depth = 1500 × 0.12 ÷ 2 = **90 m**\n- Seabed depth = 1500 × 0.36 ÷ 2 = **270 m**"
      },
      {
        title: "Common mistakes",
        body: "1. **Forgetting to halve (or double) in echo questions.** The echo time is for the journey **there and back**.\n2. **Saying pitch depends on amplitude.** Pitch depends on **frequency**; loudness depends on amplitude.\n3. **Saying sound travels in a vacuum or in space.** It needs particles to pass the vibration on.\n4. **Saying sound is fastest in air.** It is fastest in **solids**, then liquids, then gases.\n5. **Describing a CRO trace as a picture of the sound wave.** It is a graph of pressure (voltage) against time.\n6. **Writing ultrasound frequency as \"above 20 Hz\".** It is above **20 000 Hz** (20 kHz)."
      },
      {
        title: "Exam tips",
        body: "- To show sound needs a medium, describe the **bell-jar experiment**: an electric bell rings inside a glass jar; as a pump removes the air, the sound gets fainter and fainter while the bell can still be seen working.\n- In \"suggest improvements\" questions for the speed of sound: **larger distance**, **repeat and average**, **electronic timing** with two microphones.\n- When comparing two CRO traces, say exactly **what** is different (amplitude or number of waves) and **what that means** (louder or higher pitch)."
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
      },
      {
        name: "Speed of sound in different media",
        note: "Fastest in solids (about 5000 m/s in steel), then liquids (about 1500 m/s in water), slowest in gases (about 340 m/s in air)."
      },
      {
        name: "Reading an oscilloscope",
        note: "Period = divisions for one wave × time-base setting; f = 1 ÷ T; taller trace = louder."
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
      },
      {
        q: "On an oscilloscope, one complete wave covers 5 divisions with the time-base at 2 ms per division. What is the frequency?",
        options: [
          "500 Hz",
          "50 Hz",
          "100 Hz",
          "10 Hz"
        ],
        answer: 2,
        why: "T = 5 × 2 ms = 10 ms, so f = 1 ÷ 0.010 = 100 Hz."
      },
      {
        q: "A bell rings inside a jar as the air is pumped out. What happens to the sound?",
        options: [
          "It gets louder",
          "Its pitch rises",
          "It does not change",
          "It gets fainter"
        ],
        answer: 3,
        why: "Sound needs a medium; with fewer particles less sound reaches you."
      },
      {
        q: "Two notes have the same pitch but different loudness. What is different?",
        options: [
          "Amplitude",
          "Frequency",
          "Speed",
          "Wavelength"
        ],
        answer: 0,
        why: "Loudness depends on amplitude."
      },
      {
        q: "In which medium does sound travel fastest?",
        options: [
          "A vacuum",
          "Steel",
          "Water",
          "Air"
        ],
        answer: 1,
        why: "Particles in solids are close and strongly linked, so vibrations pass quickly."
      },
      {
        q: "Ultrasound of 1.5 MHz travels at 1500 m/s in tissue. Its wavelength is:",
        options: [
          "10 mm",
          "0.10 mm",
          "1.0 mm",
          "1.0 m"
        ],
        answer: 2,
        why: "λ = 1500 ÷ 1.5 × 10⁶ = 1.0 × 10⁻³ m = 1.0 mm."
      },
      {
        q: "Why do a flute and a guitar playing the same note sound different?",
        options: [
          "Their frequencies are different",
          "One is transverse",
          "Sound travels at different speeds",
          "Their waves have different shapes"
        ],
        answer: 3,
        why: "Same frequency, but the wave shape (quality) differs."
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
      ],
      [
        "Bell-jar experiment shows…",
        "Sound needs a medium and cannot travel through a vacuum."
      ],
      [
        "Compression and rarefaction",
        "Compression: particles close (high pressure). Rarefaction: particles spread (low pressure)."
      ],
      [
        "What decides the quality (timbre) of a note?",
        "The shape of the wave."
      ],
      [
        "Frequency from an oscilloscope",
        "T = divisions × time-base; f = 1 ÷ T."
      ]
    ],
    practice: [
      {
        prompt: "A ship's echo-sounder sends a pulse to the seabed. The echo returns after 0.50 s. Sound travels at 1500 m/s in sea water. (a) Calculate the depth of the water. (b) Explain why ultrasound is used rather than audible sound.",
        outline: "(a) distance = 1500 × 0.50 = 750 m [1]; depth = 750 ÷ 2 = 375 m [1]. (b) Any one: short wavelength gives more precise/detailed echoes; cannot be heard so does not disturb people; can be sent as short pulses [1]. Total 3."
      },
      {
        prompt: "A student connects a microphone to an oscilloscope. A tuning fork gives a trace in which 4 complete waves cover 8 divisions; the time-base is 0.5 ms per division. (a) Calculate the frequency of the note. (b) Calculate its wavelength in air (340 m/s). (c) The fork is struck harder. Describe and explain the change in the trace. (d) A second fork of 1024 Hz is used. Describe how the trace changes. (e) Describe an experiment to show that sound cannot travel through a vacuum.",
        outline: "(a) One wave = 2 divisions = 1.0 ms [1]; f = 1 ÷ 0.001 = 1000 Hz [1]. (b) λ = 340 ÷ 1000 = 0.34 m [2]. (c) Trace taller [1] because amplitude is larger, so louder; same spacing/frequency [1]. (d) Waves very slightly closer together (higher frequency, higher pitch) [1]. (e) Electric bell in a bell jar connected to a vacuum pump [1]; as air removed sound gets fainter [1]; bell still seen moving, so sound needs a medium [1]. Total 10."
      }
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
      },
      {
        title: "Magnetising, demagnetising and uniform fields",
        body: "**Making a magnet**\n- **Stroking:** stroke a steel bar many times in the **same direction** with one pole of a magnet, lifting it away at the end of each stroke.\n- **Electrical method (best):** put the steel bar inside a solenoid connected to a **d.c.** supply and switch on for a moment.\n\n**Destroying magnetism (demagnetising)**\n- Put the magnet in a solenoid carrying **a.c.** and slowly pull it out (or slowly reduce the current).\n- **Heat** it strongly, or **hammer** it, while it lies east–west.\n\n**Domain idea (simple model).** A magnetic material is made of tiny regions called **domains**, each a small magnet. In an unmagnetised bar they point in random directions and cancel. Magnetising **lines them up**; heating or hammering jumbles them again.\n\n**Testing for a magnet.** **Repulsion** is the only sure test: a magnet attracts both ends of an unmagnetised iron bar, but a magnet will **repel** one end of another magnet.\n\n**Uniform field.** Between two flat, opposite poles placed close together (N facing S), the field lines are **parallel and equally spaced**: the field has the same strength and direction everywhere in that gap. This is the field used in motors and in many exam diagrams.\n\n**The Earth's field.** The Earth behaves as if it had a large bar magnet inside it, which is why a compass needle lines up roughly north–south. The end of a compass needle that points north is the needle's north pole.\n\n**Magnetic screening.** Soft iron can be used to shield sensitive instruments: the field lines prefer to pass through the iron instead of the space inside it."
      },
      {
        title: "Worked examples",
        body: "**Example 1: identifying materials.** *You have three identical-looking bars: one magnet, one iron, one aluminium. How can you tell which is which using only the bars?*\nModel answer:\n1. Bring the bars together in pairs. The pair that **never attracts** must include the **aluminium** bar.\n2. Of the other two, hold the end of one bar against the **middle** of the other. A magnet's field is weakest at its middle, so if there is **no attraction**, the bar held by the end is the **iron** and the other is the **magnet**; if they attract strongly, the bar held by the end is the **magnet**.\n3. Confirm: only the magnet can **repel** a compass needle.\n\n**Example 2: right-hand grip rule.** *A long vertical wire carries a current upwards. Looking down from above, which way do the field lines go round it?*\nPoint the right thumb **up** (current); the fingers curl **anticlockwise** when seen from above. So the field is **anticlockwise**.\n\n**Example 3: poles of a solenoid.** *Looking at one end of a solenoid, the current flows anticlockwise. Which pole is that end?*\nUse the rule: anti**clockwise** current → **N** (draw arrows on the letter N and they go anticlockwise); clockwise → **S**. So that end is **north**.\n\n**Example 4: choosing a core.** *Why is soft iron, not steel, used in the electromagnet of a scrap-yard crane?*\nModel answer: soft iron is magnetised strongly while the current flows, but **loses its magnetism** as soon as the current is switched off, so the crane can **release** the scrap. A steel core would stay magnetised and keep holding the metal."
      },
      {
        title: "Common mistakes",
        body: "1. **Saying all metals are magnetic.** Only iron, steel, nickel and cobalt (and their alloys) are attracted. Copper, aluminium, gold and brass are not.\n2. **Using attraction to test for a magnet.** Attraction happens with any magnetic material; only **repulsion** proves both objects are magnets.\n3. **Drawing field lines that cross or touch.** Field lines never cross; arrows go N → S outside the magnet.\n4. **Using the left hand for the grip rule.** The grip rule uses the **right** hand.\n5. **Saying an electromagnet works with any core.** A **steel** core would stay magnetised; a **copper** core would do nothing.\n6. **Forgetting that relays have two separate circuits.** The coil circuit and the switched circuit are not connected electrically."
      },
      {
        title: "Exam tips",
        body: "- When describing an experiment, number the steps and mention **repeating** from several starting points.\n- In relay questions, explain the **sequence**: current → coil magnetised → armature attracted → contacts close → second circuit switched on.\n- To explain why a relay is useful, link to **safety** (low-voltage circuit for people or sensors) and to using a **small** current to control a **large** one."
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
      },
      {
        name: "Test for a magnet",
        note: "Only repulsion proves an object is a magnet; attraction happens with any magnetic material."
      },
      {
        name: "Demagnetising",
        note: "Place in a solenoid with a.c. and slowly withdraw; or heat or hammer the magnet."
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
      },
      {
        q: "What is the only certain test that a bar is a magnet?",
        options: [
          "It repels another magnet",
          "It attracts iron filings",
          "It attracts a steel pin",
          "It conducts electricity"
        ],
        answer: 0,
        why: "Attraction happens with any magnetic material; only magnets repel."
      },
      {
        q: "Which metal is NOT a magnetic material?",
        options: [
          "Iron",
          "Copper",
          "Nickel",
          "Cobalt"
        ],
        answer: 1,
        why: "Copper is not attracted to a magnet."
      },
      {
        q: "How can a steel bar be demagnetised?",
        options: [
          "Stroke it with one pole of a magnet",
          "Cool it in a fridge",
          "Place it in a coil carrying a.c. and slowly pull it out",
          "Place it in a coil carrying d.c."
        ],
        answer: 2,
        why: "The changing a.c. field jumbles the domains as the bar is withdrawn."
      },
      {
        q: "A current flows upwards in a vertical wire. Seen from above, the field lines go:",
        options: [
          "clockwise",
          "straight up",
          "straight down",
          "anticlockwise"
        ],
        answer: 3,
        why: "Right thumb up, fingers curl anticlockwise from above."
      },
      {
        q: "What does a uniform magnetic field look like?",
        options: [
          "Parallel, equally spaced lines",
          "Circles around a point",
          "Lines that cross",
          "Lines that get further apart"
        ],
        answer: 0,
        why: "Uniform means the same strength and direction everywhere."
      },
      {
        q: "Why does a scrap-yard crane use a soft iron core?",
        options: [
          "It reverses the current",
          "It loses its magnetism when the current stops",
          "It keeps its magnetism for ever",
          "It is not a magnetic material"
        ],
        answer: 1,
        why: "The crane must be able to drop its load."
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
      ],
      [
        "Only sure test for a magnet",
        "Repulsion."
      ],
      [
        "Uniform field",
        "Parallel, equally spaced field lines."
      ],
      [
        "Best way to magnetise steel",
        "Put it in a solenoid with d.c. flowing."
      ],
      [
        "Domains",
        "Tiny magnetic regions; lined up in a magnet, random in an unmagnetised bar."
      ]
    ],
    practice: [
      {
        prompt: "(a) State two differences between soft iron and steel as magnetic materials. (b) Give one use of each.",
        outline: "(a) Soft iron: easily magnetised and easily loses its magnetism (temporary) [1]; steel: harder to magnetise but keeps it (permanent) [1]. (b) Soft iron: electromagnet/relay/transformer core [1]; steel: permanent magnets, e.g. compass needle, fridge magnet, loudspeaker magnet [1]. Total 4."
      },
      {
        prompt: "An automatic water pump on a house in Rose-Hill is switched by a relay. A float switch in the roof tank uses a small 6 V circuit; the pump runs on 230 V. (a) Explain, step by step, how closing the float switch turns on the pump. (b) Explain two reasons for using a relay rather than wiring the float switch directly into the pump circuit. (c) State the material of the relay's core and why. (d) Suggest how the field of the relay coil could be made stronger.",
        outline: "(a) Float switch closes, current flows in coil [1]; coil/core becomes electromagnet [1]; attracts soft iron armature [1]; armature pivots and closes contacts in pump circuit [1]; pump runs. (b) Low-voltage circuit is safer near water/people [1]; small current in thin wires controls large pump current [1]. (c) Soft iron: magnetised strongly while current flows and loses magnetism when it stops, so the contacts reopen [2]. (d) More turns, larger current (any one or both) [1]. Total 9."
      }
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
      },
      {
        title: "Why there is a force, and other uses",
        body: "**Combining fields.** The current in the wire makes its own circular field. On one side of the wire this field is in the **same** direction as the magnet's field, so the fields add and the field is **stronger**; on the other side they are **opposite** and the field is **weaker**. The wire is pushed from the **stronger** field towards the **weaker** field. (Field lines behave a little like stretched rubber bands trying to straighten.)\n\n**The catapult field.** The combined pattern is often called a \"catapult field\" because the bent lines seem to fling the wire sideways.\n\n**Loudspeakers.** A loudspeaker has a **coil** fixed to a paper or plastic **cone**, sitting in the field of a permanent magnet.\n1. An **alternating current** from the amplifier flows in the coil.\n2. The coil feels a force (motor effect) that **reverses** each time the current reverses.\n3. The coil and cone vibrate back and forth at the **frequency of the current**, pushing the air to make **sound**.\nA larger current gives a bigger force, larger vibrations and a **louder** sound.\n\n**Beams of charged particles.** In a vacuum tube, a beam of electrons (negative) moving to the right is like a conventional current to the **left**. Apply Fleming's left-hand rule with the **current** finger pointing opposite to the electrons' motion. A magnetic field always pushes a moving charge **at right angles** to its motion, so the beam follows a curved path.\n\n**Turning effect on a coil.** The turning effect is largest when the plane of the coil is **parallel** to the field lines, and zero when the coil is **vertical** (perpendicular to the field), because then the forces line up with the axle. The coil's **momentum** carries it past this point, which is just when the commutator reverses the current.\n\n**Practical motors** use several coils at different angles on a soft iron armature, and sometimes electromagnets instead of permanent magnets, giving a smoother, stronger turning effect."
      },
      {
        title: "Worked examples",
        body: "**Example 1: Fleming's rule.** A wire runs left to right between the poles of a magnet: N on top, S below (field downwards). The current flows **left to right**. Which way is the force?\n- First finger: field **down**.\n- Second finger: current **to the right**.\n- Thumb points **into the page** (away from you). So the force is **into the page**.\n\n**Example 2: reversing.** In Example 1 the magnet is turned over (field now upwards), and the current is unchanged. The force now points **out of the page**. If the current were also reversed, the force would go back to **into the page**.\n\n**Example 3: explaining the rocking coil.** *A student builds a motor with two slip rings instead of a split ring. What happens?*\nModel answer: the current in each side of the coil never reverses. After half a turn, the side that was pushed up is now on the other side but still pushed up, so the turning effect **reverses**. The coil swings to the vertical position and **rocks** there instead of spinning.\n\n**Example 4: loudspeaker.** *An a.c. supply of 200 Hz is connected to a loudspeaker. Describe the motion of the cone.*\nModel answer: the cone vibrates back and forth **200 times every second**, because the force on the coil reverses every time the current reverses; the sound produced has a frequency of **200 Hz**."
      },
      {
        title: "Common mistakes",
        body: "1. **Using the right hand.** Motors use the **left**-hand rule; generators (induction) use different reasoning.\n2. **Pointing the current finger the way the electrons move.** Conventional current goes from **+ to −**, opposite to electron flow.\n3. **Saying the commutator reverses the magnetic field.** It reverses the **current in the coil**; the magnet's field never changes.\n4. **Saying a motor will not work with \"too little\" current.** It turns more slowly; it stops only if friction is greater than the turning effect.\n5. **Forgetting that the force is zero when the wire is parallel to the field.**\n6. **Drawing field lines from S to N.** Outside the magnet they go from **N to S**."
      },
      {
        title: "Exam tips",
        body: "- In a \"why does the coil turn\" answer, mention **both** sides: equal and **opposite** forces on opposite sides make a **turning effect (moment)**.\n- When asked how to reverse a motor, give **one** change (reverse the current **or** the magnet), and warn that doing both leaves it unchanged.\n- Draw Fleming's rule on your hand in the exam room if it helps, but always say which finger is which in your answer."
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
      },
      {
        name: "Loudspeaker",
        note: "a.c. in a coil in a magnetic field makes the coil and cone vibrate at the current's frequency, producing sound."
      },
      {
        name: "Turning effect on a coil",
        note: "Largest when the coil is parallel to the field; zero when the coil is perpendicular to it."
      },
      {
        name: "Conventional current",
        note: "Flows from + to −, opposite to the motion of electrons."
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
      },
      {
        q: "What makes the cone of a loudspeaker vibrate?",
        options: [
          "Static electricity on the cone",
          "Air pressure from the amplifier",
          "The force on a coil carrying a.c. in a magnetic field",
          "A steady d.c. current in a coil"
        ],
        answer: 2,
        why: "The motor-effect force on the coil reverses as the a.c. reverses."
      },
      {
        q: "A d.c. motor is built with slip rings instead of a split-ring commutator. What happens?",
        options: [
          "It spins faster",
          "It spins backwards",
          "It works as before",
          "The coil rocks back and forth"
        ],
        answer: 3,
        why: "The current is never reversed, so the turning effect reverses every half turn."
      },
      {
        q: "At which position is the turning effect on a motor coil zero?",
        options: [
          "When the coil is perpendicular to the field",
          "When the coil is parallel to the field",
          "When the current is largest",
          "When the magnet is strongest"
        ],
        answer: 0,
        why: "Then the forces act through the axle and give no moment."
      },
      {
        q: "Electrons move to the right through a magnetic field. For Fleming's rule, the current finger should point:",
        options: [
          "into the page",
          "to the left",
          "to the right",
          "upwards"
        ],
        answer: 1,
        why: "Conventional current flows opposite to electron motion."
      },
      {
        q: "Field downwards, current to the right. The force is:",
        options: [
          "upwards",
          "to the left",
          "into the page",
          "out of the page"
        ],
        answer: 2,
        why: "First finger down, second finger right gives the thumb into the page."
      },
      {
        q: "Why are several coils used in a practical motor?",
        options: [
          "To stop it turning",
          "To reverse the field",
          "So it works without a current",
          "To give a smoother, steadier turning effect"
        ],
        answer: 3,
        why: "Coils at different angles share the work, so the turning effect never drops to zero."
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
      ],
      [
        "How a loudspeaker works",
        "a.c. in coil in a magnet's field gives a force that reverses with the current, so the cone vibrates."
      ],
      [
        "Which direction is conventional current?",
        "+ to −, opposite to electron flow."
      ],
      [
        "Where is a motor's turning effect largest?",
        "When the coil is parallel to the field lines."
      ],
      [
        "Ways to reverse a motor",
        "Reverse the current or reverse the magnet (not both)."
      ],
      [
        "Catapult field",
        "The combined field that pushes a wire from the stronger field side to the weaker side."
      ]
    ],
    practice: [
      {
        prompt: "A horizontal wire carries a current from west to east in a vertical magnetic field pointing downwards. (a) Use Fleming's left-hand rule to find the direction of the force. (b) State two ways to increase the force.",
        outline: "(a) Field down, current east: force is towards the north [2] (accept a correct direction with a correct use of the rule shown). (b) Any two: bigger current, stronger magnet/field, longer length of wire in the field [2]. Total 4."
      },
      {
        prompt: "(a) Describe how a moving-coil loudspeaker produces sound when connected to an amplifier. (b) Explain why the sound gets louder when the current is larger. (c) A d.c. electric motor in a ceiling fan turns too slowly. Suggest and explain three changes the designer could make. (d) Explain why practical motors use several coils on a soft iron armature.",
        outline: "(a) a.c. in the coil [1]; coil in field of permanent magnet feels a force (motor effect) [1]; force reverses as current reverses so coil vibrates [1]; cone pushes air to make compressions and rarefactions = sound at same frequency [1]. (b) Larger current, larger force, larger amplitude of vibration [1]. (c) Any three with reason: larger current/voltage (bigger force) [1]; stronger magnet (stronger field) [1]; more turns on coil (more wire in field) [1]; soft iron core (concentrates field). (d) Coils at different angles mean one is always near the parallel position, so the turning effect is steady/smooth and larger [1]; soft iron concentrates the field [1]. Total 10."
      }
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
      },
      {
        title: "Generators, graphs and the induction experiment",
        body: "**Moving a wire through a field.** Connect a straight wire to a sensitive centre-zero meter and move it **down** between the poles of a magnet: the needle flicks one way. Move it **up**: it flicks the other way. Move it **along** the field lines, or hold it still: **no reading**. An e.m.f. is induced only when the wire **cuts** field lines.\n\nThe **direction** of the induced current is given by **Fleming's right-hand rule** (thumb = motion, first finger = field, second finger = induced current). (Fleming's **left**-hand rule is for motors.)\n\n**The a.c. generator (alternator)**\n1. A coil is turned in a magnetic field by a turbine, an engine or a handle.\n2. Its sides cut the field lines, inducing an e.m.f.\n3. Each side moves up, then down, so the e.m.f. changes direction every half turn.\n4. **Slip rings** (two complete rings) and **brushes** connect the coil to the outside circuit.\n\n**The output graph** (e.m.f. against time) is a smooth wave:\n- the e.m.f. is **largest** when the coil is **horizontal** (parallel to the field), because the sides are cutting the lines fastest;\n- the e.m.f. is **zero** when the coil is **vertical**, because the sides move along the lines for an instant.\n\nIf the coil is turned **twice as fast**: the **peak e.m.f. doubles** and the **frequency doubles** (twice as many cycles each second, so the waves are closer together on the graph).\n\n**d.c. dynamo.** Replacing the slip rings with a **split-ring commutator** reverses the connections every half turn, so the output always flows the same way (it rises and falls but does not reverse).\n\n**Mains in Mauritius** is supplied at about **230 V a.c., 50 Hz**: the generators at the power stations turn so that the current reverses 100 times a second.\n\n**Energy.** By Lenz's law the induced current opposes the motion, so **work must be done** to turn a generator. The energy we get as electricity comes from the turbine (steam from burning coal, fuel oil or bagasse, falling water, or wind)."
      },
      {
        title: "Worked examples",
        body: "**Example 1: step-down transformer.** A transformer has 1 200 turns on the primary and 60 on the secondary. It is connected to 230 V a.c.\n- Vs = Vp × Ns ÷ Np = 230 × 60 ÷ 1200 = **11.5 V**\n- It is a **step-down** transformer.\n\n**Example 2: currents.** The transformer in Example 1 supplies 3.0 A to a lamp. Assume 100% efficiency.\n- Power out = 11.5 × 3.0 = 34.5 W = power in\n- Ip = 34.5 ÷ 230 = **0.15 A**\n\n**Example 3: efficiency.** A real transformer takes 0.20 A from 230 V and delivers 3.6 A at 11.5 V.\n- Output power = 11.5 × 3.6 = **41.4 W**\n- Input power = 230 × 0.20 = **46 W**\n- Efficiency = 41.4 ÷ 46 × 100% = **90%**\n- The missing 4.6 W is lost as **heat** in the coils and the core.\n\n**Example 4: cable losses.** 100 kW is sent through cables of total resistance 5.0 Ω.\n- At 10 000 V: I = 100 000 ÷ 10 000 = 10 A; loss = I²R = 10² × 5.0 = **500 W**\n- At 1 000 V: I = 100 A; loss = 100² × 5.0 = **50 000 W** (half the power!)\n- Ten times the voltage gives one-tenth the current and **one-hundredth** the loss."
      },
      {
        title: "Common mistakes",
        body: "1. **Thinking a stationary magnet induces a current.** There must be **relative movement** or a **changing** field.\n2. **Saying transformers work on d.c.** A steady current gives a steady field, so nothing changes in the secondary.\n3. **Turning the transformer equation upside down.** Keep the secondary on top of both sides: Vs ÷ Vp = Ns ÷ Np.\n4. **Thinking a step-up transformer gives free energy.** Voltage goes up but **current goes down**; power out can never exceed power in.\n5. **Mixing up slip rings and the split ring.** Slip rings: a.c. generator. Split ring: d.c. motor and d.c. dynamo.\n6. **Using P = V²/R with the mains voltage for cable losses.** The voltage **across the cable** is not the transmission voltage; use **P = I²R** with the line current."
      },
      {
        title: "Exam tips",
        body: "- For Lenz's law questions, name the pole made at the end of the coil and say it **opposes** the motion (repels an approaching magnet, attracts a leaving one).\n- For \"why is the core soft iron?\", answer: it is easily magnetised and demagnetised, so it carries the **changing** field efficiently from primary to secondary.\n- Cores are **laminated** (thin insulated sheets) to reduce heating by **eddy currents**: a useful extra mark.\n- Always show the power-in = power-out step when asked for the primary current."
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
      },
      {
        name: "a.c. generator output",
        note: "e.m.f. largest when the coil is parallel to the field, zero when perpendicular; spinning faster raises both peak e.m.f. and frequency."
      },
      {
        name: "Transformer efficiency",
        note: "efficiency = (Vs × Is) ÷ (Vp × Ip) × 100%; losses are mainly heat in the coils and core."
      },
      {
        name: "Laminated core",
        note: "A core made of thin insulated sheets reduces eddy-current heating."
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
      },
      {
        q: "A generator coil is turned twice as fast. What happens to the output?",
        options: [
          "Peak e.m.f. and frequency both double",
          "Only the frequency doubles",
          "Only the peak e.m.f. doubles",
          "Nothing changes"
        ],
        answer: 0,
        why: "Faster cutting of field lines raises the e.m.f., and more turns per second raise the frequency."
      },
      {
        q: "What connects the coil of an a.c. generator to the outside circuit?",
        options: [
          "A relay",
          "Slip rings and brushes",
          "A split-ring commutator",
          "A diode"
        ],
        answer: 1,
        why: "Slip rings keep each end of the coil joined to the same terminal, so the output alternates."
      },
      {
        q: "A transformer has Np = 2000, Ns = 100 and Vp = 240 V. What is Vs?",
        options: [
          "120 V",
          "24 V",
          "12 V",
          "4800 V"
        ],
        answer: 2,
        why: "Vs = 240 × 100 ÷ 2000 = 12 V."
      },
      {
        q: "Input power 50 W, output power 45 W. Efficiency?",
        options: [
          "111%",
          "45%",
          "10%",
          "90%"
        ],
        answer: 3,
        why: "45 ÷ 50 × 100% = 90%."
      },
      {
        q: "Why are transformer cores laminated?",
        options: [
          "To reduce heating by eddy currents",
          "To make them magnetic",
          "To increase the voltage",
          "To let d.c. pass"
        ],
        answer: 0,
        why: "Thin insulated sheets break up eddy currents in the core."
      },
      {
        q: "When is the e.m.f. of a generator coil zero?",
        options: [
          "Never",
          "When the coil is perpendicular to the field",
          "When the coil is parallel to the field",
          "When it spins fastest"
        ],
        answer: 1,
        why: "At that instant the sides move along the field lines and do not cut them."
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
      ],
      [
        "Generator: when is e.m.f. largest?",
        "When the coil is parallel to the field (sides cutting lines fastest)."
      ],
      [
        "Laminated core",
        "Thin insulated layers that reduce eddy-current heating."
      ],
      [
        "Mains supply in Mauritius",
        "About 230 V a.c., 50 Hz."
      ],
      [
        "Fleming's right-hand rule is for…",
        "Generators (direction of induced current)."
      ]
    ],
    practice: [
      {
        prompt: "A transformer steps 230 V down to 6.0 V for a doorbell. The primary has 4 600 turns. (a) Calculate the number of secondary turns. (b) The bell draws 1.5 A. Calculate the primary current, assuming the transformer is 100% efficient.",
        outline: "(a) Ns = 4600 × 6.0 ÷ 230 = 120 turns [2]. (b) Power = 6.0 × 1.5 = 9.0 W [1]; Ip = 9.0 ÷ 230 = 0.039 A (≈ 0.04 A) [1]. Total 4."
      },
      {
        prompt: "A small hydroelectric generator has a coil rotating in a magnetic field. (a) Describe how an e.m.f. is induced in the coil. (b) Sketch or describe the graph of e.m.f. against time and mark where the coil is horizontal. (c) State and explain two changes to the graph if the coil turns more slowly. (d) The station sends 50 kW through cables of total resistance 4.0 Ω. Calculate the power lost in the cables if it is sent at (i) 5 000 V and (ii) 500 V, and comment on your answers.",
        outline: "(a) Coil sides cut magnetic field lines as it rotates [1]; changing flux induces e.m.f. [1]. (b) Sine-shaped wave alternating + and − [1]; peaks where coil is horizontal/parallel to field [1]. (c) Lower peak e.m.f. (cuts lines more slowly) [1]; lower frequency, waves further apart (fewer turns per second) [1]. (d)(i) I = 50 000 ÷ 5000 = 10 A; loss = 10² × 4.0 = 400 W [2]. (ii) I = 100 A; loss = 100² × 4.0 = 40 000 W [2]. Comment: ten times the voltage gives 1/100 of the loss, so high voltage greatly reduces waste [1]. Total 11."
      }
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
      },
      {
        title: "Rectification, LEDs and control circuits",
        body: "**Half-wave rectification.** A single **diode** in series with an a.c. supply and a load lets only the **positive half** of each cycle through. The output is d.c. that comes in pulses, with gaps where the negative halves were blocked.\n\n**Diode symbol:** a triangle pointing to a bar. Current flows in the direction the **triangle points** (forward bias). Turned round (reverse bias), the diode has a very high resistance and almost no current flows.\n\n**LEDs** are diodes that glow when current flows forward. They use little power and last a long time, so they are used in indicator lights, traffic lights and torches. An LED needs a **series resistor** to limit the current; too much current destroys it.\n\n**Choosing the resistor for an LED.** Supply 9.0 V, LED needs 2.0 V and 20 mA.\n- Voltage across the resistor = 9.0 − 2.0 = 7.0 V\n- R = V ÷ I = 7.0 ÷ 0.020 = **350 Ω**\n\n**Sensing circuits.** A sensor is placed in a **potential divider** so that its change in resistance becomes a change in **voltage**, which can switch a gate, a transistor or a relay.\n\n| Wanted output | Put the sensor here |\n|---|---|\n| Voltage **rises** when it gets **dark** | LDR in the **lower** position (output across it) |\n| Voltage **rises** when it gets **hot** | thermistor in the **upper** position (output across the fixed resistor) |\n\nReplacing the fixed resistor with a **variable resistor** lets you set the light level or temperature at which the circuit switches.\n\n**NOT gate in use.** A NOT gate (inverter) turns a \"1 when light\" signal into \"1 when dark\": useful for an automatic garden light.\n\n**Combining gates.** To find the output of a circuit of several gates, label the in-between points (e.g. C, D), and build a truth table one column at a time. For example, an AND gate whose output goes through a NOT gate behaves as a **NAND** gate."
      },
      {
        title: "Worked examples",
        body: "**Example 1: potential divider with a thermistor.** A 12 V supply is across a 3.0 kΩ fixed resistor and a thermistor in series. At 25 °C the thermistor is 3.0 kΩ; at 60 °C it is 1.0 kΩ. Find the voltage across the thermistor at each temperature.\n- At 25 °C: V = 12 × 3.0 ÷ (3.0 + 3.0) = **6.0 V**\n- At 60 °C: V = 12 × 1.0 ÷ (3.0 + 1.0) = **3.0 V**\n- As it warms up, the thermistor takes a **smaller** share of the voltage.\n\n**Example 2: a combination of gates.** Inputs A and B go into an OR gate; its output goes into a NOT gate. Complete the table.\n\n| A | B | A OR B | Output |\n|---|---|---|---|\n| 0 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 0 |\n| 1 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 0 |\n\nThe circuit acts as a **NOR** gate.\n\n**Example 3: design.** *A shop at Grand Baie wants a buzzer to sound when the door is open AND it is night.* Door switch gives 1 when open; light sensor gives 1 when light. Use a **NOT** gate on the light sensor (so it gives 1 when dark), then an **AND** gate with the door switch.\n\n**Example 4: rectifier output.** *Sketch the output of a half-wave rectifier fed with 50 Hz a.c.* Describe it: a row of positive humps, each lasting 0.01 s, separated by flat gaps of 0.01 s (each cycle lasts 1 ÷ 50 = 0.02 s)."
      },
      {
        title: "Common mistakes",
        body: "1. **Thinking the larger resistor takes the smaller voltage.** In series, the **larger** resistance takes the **larger** share.\n2. **Getting LDR and thermistor behaviour backwards.** Both have **lower** resistance when there is **more** light or **more** heat.\n3. **Confusing NAND and NOR.** NAND is 0 only when **both** inputs are 1; NOR is 1 only when **both** inputs are 0.\n4. **Forgetting the LED's series resistor.**\n5. **Drawing the diode the wrong way round** in a rectifier: the triangle must point in the direction of the current you want.\n6. **Mixing units:** use kΩ for both resistors in the divider ratio, or Ω for both, never one of each."
      },
      {
        title: "Exam tips",
        body: "- In a design question, state the **sensor**, **how its resistance changes**, **what happens to the voltage**, and **which gate** acts on it.\n- For truth tables with two inputs, always list the four rows in the order 00, 01, 10, 11.\n- When a question says \"the output must be high when…\", translate words into gates: \"and\" → AND, \"or\" → OR, \"not / when it is NOT light\" → NOT."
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
      },
      {
        name: "Half-wave rectification",
        note: "A single diode lets through only one half of each a.c. cycle, giving pulsed d.c."
      },
      {
        name: "LED",
        note: "Light-emitting diode; needs a series resistor to limit the current."
      },
      {
        name: "NOT gate",
        note: "One input; output is the opposite of the input."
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
      },
      {
        q: "A supply of 5.0 V drives an LED needing 2.0 V at 0.010 A. What series resistor is needed?",
        options: [
          "200 Ω",
          "30 Ω",
          "300 Ω",
          "500 Ω"
        ],
        answer: 2,
        why: "R = (5.0 − 2.0) ÷ 0.010 = 300 Ω."
      },
      {
        q: "What is the output of a NOT gate when its input is 1?",
        options: [
          "1",
          "It stays the same",
          "It depends on the other input",
          "0"
        ],
        answer: 3,
        why: "A NOT gate inverts its input."
      },
      {
        q: "What does a single diode do to an a.c. supply?",
        options: [
          "Lets through only one half of each cycle",
          "Doubles the voltage",
          "Changes the frequency",
          "Blocks all current"
        ],
        answer: 0,
        why: "That is half-wave rectification."
      },
      {
        q: "An AND gate followed by a NOT gate acts as a:",
        options: [
          "NOT gate",
          "NAND gate",
          "NOR gate",
          "OR gate"
        ],
        answer: 1,
        why: "NAND means AND then NOT."
      },
      {
        q: "12 V is across a 3.0 kΩ resistor and a 1.0 kΩ thermistor in series. Voltage across the thermistor?",
        options: [
          "4.0 V",
          "6.0 V",
          "3.0 V",
          "9.0 V"
        ],
        answer: 2,
        why: "12 × 1.0 ÷ (3.0 + 1.0) = 3.0 V."
      },
      {
        q: "An alarm must sound when it is dark AND the door is open. Which gates are needed?",
        options: [
          "An OR gate only",
          "A NOR gate only",
          "Two NOT gates",
          "A NOT gate on the light signal, then an AND gate"
        ],
        answer: 3,
        why: "NOT turns 'light' into 'dark', then AND combines it with 'door open'."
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
      ],
      [
        "Half-wave rectifier",
        "One diode; output is pulses of d.c."
      ],
      [
        "LED needs a…",
        "Series resistor to limit the current."
      ],
      [
        "NOT gate",
        "Output is the opposite of the input."
      ],
      [
        "NAND output is 0 when…",
        "Both inputs are 1."
      ]
    ],
    practice: [
      {
        prompt: "(a) Draw the truth table for a NOR gate. (b) Name a component whose resistance falls as temperature rises.",
        outline: "(a) 00 → 1, 01 → 0, 10 → 0, 11 → 0 [2: all four rows correct, one mark lost per error]. (b) Thermistor (NTC) [1]. Total 3."
      },
      {
        prompt: "A greenhouse in Curepipe needs a heater that switches on when it is cold. A thermistor and a 2.0 kΩ resistor are connected in series across a 9.0 V supply. At 10 °C the thermistor is 4.0 kΩ; at 30 °C it is 1.0 kΩ. (a) Calculate the voltage across the thermistor at each temperature. (b) The heater circuit needs a high voltage when cold. Across which component should the output be taken? Explain. (c) The heater must also switch on if a manual switch is pressed. Name the gate needed and draw its truth table. (d) The heater is switched through a relay. Explain why.",
        outline: "(a) 10 °C: 9.0 × 4.0 ÷ 6.0 = 6.0 V [2]; 30 °C: 9.0 × 1.0 ÷ 3.0 = 3.0 V [2]. (b) Across the thermistor [1]: its resistance (and share of voltage) is highest when cold [1]. (c) OR gate [1]; 00 → 0, 01 → 1, 10 → 1, 11 → 1 [1]. (d) Logic circuit gives only a small current/low voltage [1]; relay lets it switch the large mains current safely [1]. Total 10."
      }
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
      },
      {
        title: "Detecting radiation, fission and fusion",
        body: "**Detecting radiation.** A **Geiger–Müller (GM) tube** connected to a **counter** or **ratemeter** detects ionising radiation: each particle that enters ionises the gas inside and gives a click (a count). **Photographic film** also darkens when radiation hits it, which is how film badges work.\n\n**Count rate** is measured in counts per second or counts per minute. **Activity** (decays per second) is measured in **becquerels (Bq)**.\n\n**Correcting for background.** Measure the count rate with **no source** present (say 20 counts/min), then **subtract** it from every reading with the source.\n\n**Identifying radiation by absorption** (GM tube near the source):\n1. Put **paper** between them. If the count falls a lot, there is **alpha**.\n2. Replace it with **5 mm of aluminium**. If the count falls further, there was **beta**.\n3. If a count remains (above background) after the aluminium, there is **gamma**, which is reduced only by thick lead.\n\n**Deflection.** In an electric field, alpha bends towards the **negative** plate, beta towards the **positive** plate, and gamma goes straight on. Beta is bent **more** because the electron has a much smaller mass.\n\n**Nuclear fission.** A large nucleus such as **uranium-235** absorbs a neutron and splits into two smaller nuclei, releasing **two or three neutrons** and a great deal of **energy**. The new neutrons can cause more fissions: a **chain reaction**. Nuclear power stations control this chain reaction with control rods.\n\n**Nuclear fusion.** Two light nuclei (such as hydrogen isotopes) join to make a heavier nucleus (helium), releasing energy. This needs extremely high temperatures and pressures, as in the core of the **Sun**.\n\nIn both cases the products have slightly **less mass** than what went in; the \"missing\" mass has become energy."
      },
      {
        title: "Worked examples",
        body: "**Example 1: counting particles.** How many protons, neutrons and electrons are in a neutral atom of ⁶⁰₂₇Co (cobalt-60)?\n- protons = Z = **27**; electrons = **27** (neutral atom)\n- neutrons = 60 − 27 = **33**\n\n**Example 2: alpha decay equation.** Polonium-210 (Z = 84) decays by alpha emission to lead (Pb).\n- A: 210 − 4 = 206; Z: 84 − 2 = 82\n- ²¹⁰₈₄Po → ²⁰⁶₈₂Pb + ⁴₂He\n- Check: top numbers 210 = 206 + 4 ✓; bottom numbers 84 = 82 + 2 ✓\n\n**Example 3: half-life with background.** A GM tube reads 30 counts/min with no source. With the source, the reading is 830 counts/min, and 4 hours later it is 230 counts/min. Find the half-life.\n- Corrected counts: 830 − 30 = 800; 230 − 30 = 200\n- 800 → 400 → 200 is **2 half-lives** in 4 hours\n- Half-life = **2 hours**\n\n**Example 4: choosing a source.** *A factory making plastic sheet wants to monitor its thickness. Which radiation should it use, and why?*\nModel answer: **beta**. Alpha would be stopped completely by the plastic, and gamma would pass through almost unchanged whatever the thickness. Beta is **partly absorbed**, so the count through the sheet changes noticeably when the thickness changes. A long half-life is chosen so the count does not fall during use."
      },
      {
        title: "Common mistakes",
        body: "1. **Forgetting to subtract background** before working out half-life.\n2. **Counting half-lives wrongly.** From 1600 to 100 is **4** half-lives (1600 → 800 → 400 → 200 → 100), not 16 or 8.\n3. **Saying a nucleus is \"used up\" after two half-lives.** After two half-lives **a quarter** remains, not none.\n4. **Getting the beta equation wrong.** A stays the same and Z goes **up** by 1; the electron is written ⁰₋₁e.\n5. **Saying gamma is stopped by paper or aluminium.** Gamma is only **reduced** by thick lead or concrete.\n6. **Confusing \"radioactive\" with \"contaminated\" and \"irradiated\".** An object **irradiated** by gamma (for example sterilised syringes) does **not** become radioactive; **contamination** means radioactive material has got onto or into it."
      },
      {
        title: "Exam tips",
        body: "- For \"explain how the gold-foil results show…\", link **each** observation to **one** conclusion.\n- In source-choice questions, discuss **penetration**, **ionising effect** and **half-life** (too short: it dies away; too long: it stays dangerous; a medical tracer needs a few hours to a few days).\n- Show half-life working as a chain of arrows; it is clear and earns method marks."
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
      },
      {
        name: "Becquerel",
        note: "Activity is measured in becquerels (Bq): one decay per second."
      },
      {
        name: "Fission",
        note: "A heavy nucleus (e.g. uranium-235) absorbs a neutron and splits, releasing energy and 2–3 neutrons that can start a chain reaction."
      },
      {
        name: "Fusion",
        note: "Light nuclei join to make a heavier nucleus, releasing energy; the Sun's energy source."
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
      },
      {
        q: "A GM tube reads 25 counts/min without a source. With the source it reads 425 counts/min. What is the corrected count rate?",
        options: [
          "400 counts/min",
          "450 counts/min",
          "425 counts/min",
          "17 counts/min"
        ],
        answer: 0,
        why: "Subtract background: 425 − 25 = 400."
      },
      {
        q: "Radium-226 (Z = 88) emits an alpha particle. What are A and Z of the new nucleus?",
        options: [
          "224 and 86",
          "222 and 86",
          "226 and 89",
          "222 and 88"
        ],
        answer: 1,
        why: "Alpha decay: A − 4 = 222, Z − 2 = 86."
      },
      {
        q: "Which radiation would be best to monitor the thickness of paper in a mill?",
        options: [
          "Gamma",
          "Infrared",
          "Beta",
          "Alpha"
        ],
        answer: 2,
        why: "Beta is partly absorbed by paper, so the count changes with thickness."
      },
      {
        q: "In an electric field, which radiation is NOT deflected?",
        options: [
          "Alpha",
          "Beta",
          "All are deflected",
          "Gamma"
        ],
        answer: 3,
        why: "Gamma rays carry no charge."
      },
      {
        q: "What is released in each fission of uranium-235, apart from energy?",
        options: [
          "Two or three neutrons",
          "An alpha particle only",
          "Electrons only",
          "Hydrogen nuclei"
        ],
        answer: 0,
        why: "The extra neutrons can cause further fissions in a chain reaction."
      },
      {
        q: "A sample's activity falls from 480 Bq to 60 Bq in 24 hours. What is the half-life?",
        options: [
          "3 hours",
          "8 hours",
          "6 hours",
          "12 hours"
        ],
        answer: 1,
        why: "480 → 240 → 120 → 60 is 3 half-lives in 24 h, so 8 h each."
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
      ],
      [
        "Unit of activity",
        "Becquerel (Bq) = one decay per second."
      ],
      [
        "Nuclear fission",
        "A heavy nucleus splits into two smaller nuclei, releasing energy and neutrons."
      ],
      [
        "Nuclear fusion",
        "Light nuclei join to form a heavier one, releasing energy (as in the Sun)."
      ],
      [
        "Background radiation sources",
        "Rocks and soil, radon gas, cosmic rays, food and drink, medical uses."
      ]
    ],
    practice: [
      {
        prompt: "Carbon-14 is written ¹⁴₆C. (a) State the number of protons and neutrons. (b) Carbon-14 decays by beta emission to nitrogen. Write the equation.",
        outline: "(a) 6 protons [1], 8 neutrons [1]. (b) ¹⁴₆C → ¹⁴₇N + ⁰₋₁e [2: correct products 1, numbers balanced 1]. Total 4."
      },
      {
        prompt: "A student measures a background count of 40 counts/min. She then places a source near a GM tube. Corrected readings: no absorber 960; paper 960; 3 mm aluminium 360; 2 cm lead 50 (counts/min, background already removed). (a) Explain which radiations the source emits. (b) A different sample gives corrected count rates of 960 at t = 0 and 120 at t = 45 minutes. Calculate the half-life. (c) Explain why gamma sources are used to sterilise medical equipment, and why the sterilised syringes are safe to use. (d) Describe the difference between nuclear fission and fusion.",
        outline: "(a) No change with paper, so no alpha [1]; large fall with aluminium, so beta present [1]; count remains through aluminium and is reduced by lead, so gamma present [1]. (b) 960 → 480 → 240 → 120 is 3 half-lives [1]; half-life = 45 ÷ 3 = 15 minutes [1]. (c) Gamma is very penetrating, passes through sealed packaging [1] and kills bacteria [1]; the syringes are irradiated, not contaminated, so they do not become radioactive [1]. (d) Fission: heavy nucleus splits into smaller ones [1]; fusion: light nuclei join into a heavier one [1]; both release energy [1]. Total 11."
      }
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
      },
      {
        title: "The life cycle of stars and the expanding Universe",
        body: "**Birth.** A star forms from a **nebula**, a huge cloud of gas (mostly hydrogen) and dust. **Gravity** pulls the cloud together; it gets hotter and becomes a **protostar**. When the core is hot enough, **fusion** of hydrogen into helium starts.\n\n**Stable star.** For most of its life a star is **stable** (a main-sequence star like the Sun): the inward pull of **gravity** is balanced by the outward pressure from the hot gas, heated by fusion.\n\n**What happens next depends on the mass:**\n\n| Star | Stages |\n|---|---|\n| About the mass of the Sun | stable star → **red giant** → planetary nebula (outer layers drift off) → **white dwarf** (small, hot, slowly cooling) |\n| Much more massive than the Sun | stable star → **red supergiant** → **supernova** explosion → **neutron star**, or a **black hole** for the most massive |\n\nA supernova throws heavy elements into space. These become part of new nebulae, so new stars and planets (like our Earth) contain elements made inside earlier stars.\n\n**The expanding Universe: Hubble's law.** The speed **v** at which a galaxy moves away is proportional to its distance **d**:\n- **H₀ = v ÷ d**, where H₀ (the Hubble constant) is about **2.2 × 10⁻¹⁸ per second**.\n- If everything has been moving apart at these speeds since the start, the **age of the Universe** is about d ÷ v = **1 ÷ H₀**.\n\n**Cosmic microwave background radiation (CMBR).** Microwave radiation reaches us from every direction in space. It is the stretched remains of radiation from the hot early Universe and is more **evidence for the Big Bang**.\n\n**Galaxies.** A galaxy is a huge group of billions of stars held together by **gravity**. The Milky Way is about 100 000 light-years across."
      },
      {
        title: "Worked examples",
        body: "**Example 1: light from the Sun.** The Sun is 1.5 × 10¹¹ m from Earth. How long does its light take to reach us?\n- t = d ÷ v = 1.5 × 10¹¹ ÷ 3.0 × 10⁸ = **500 s**, a little over 8 minutes.\n- So we always see the Sun as it was about 8 minutes ago.\n\n**Example 2: the light-year.** One year ≈ 3.15 × 10⁷ s.\n- 1 light-year = 3.0 × 10⁸ × 3.15 × 10⁷ ≈ **9.5 × 10¹⁵ m**\n\n**Example 3: orbital period.** A satellite orbits at radius 7.0 × 10⁶ m with speed 7.5 × 10³ m/s. Find its period.\n- T = 2πr ÷ v = 2 × 3.14 × 7.0 × 10⁶ ÷ 7.5 × 10³ ≈ 5.9 × 10³ s ≈ **98 minutes**\n\n**Example 4: age of the Universe.** Using H₀ = 2.2 × 10⁻¹⁸ /s:\n- age ≈ 1 ÷ H₀ = 1 ÷ 2.2 × 10⁻¹⁸ ≈ 4.5 × 10¹⁷ s\n- in years: 4.5 × 10¹⁷ ÷ 3.15 × 10⁷ ≈ **1.4 × 10¹⁰ years** (about 14 billion years)\n\n**Example 5: Hubble's law.** A galaxy is 3.0 × 10²⁴ m away. How fast is it receding?\n- v = H₀ × d = 2.2 × 10⁻¹⁸ × 3.0 × 10²⁴ = **6.6 × 10⁶ m/s**"
      },
      {
        title: "Common mistakes",
        body: "1. **Saying seasons are caused by the Earth being closer to the Sun in summer.** They are caused by the **tilt** of the axis; opposite hemispheres have opposite seasons at the same time.\n2. **Saying the phases of the Moon are caused by the Earth's shadow.** That is an **eclipse**. Phases are due to how much of the **sunlit half** we see.\n3. **Using a light-year as a unit of time.** It is a **distance**.\n4. **Mixing up a day and a year.** A day is one **spin**; a year is one **orbit** of the Sun.\n5. **Forgetting to convert the period to seconds** in v = 2πr ÷ T.\n6. **Saying the Sun burns hydrogen like a fire.** It releases energy by **nuclear fusion**, not chemical burning."
      },
      {
        title: "Exam tips",
        body: "- In seasons answers, mention **both** a higher Sun in the sky (more concentrated energy per square metre) and **longer days**.\n- Give the stages of a star's life **in order** and say how the **mass** decides the ending.\n- In redshift answers use the words **wavelength increases**, **galaxies moving away**, **further = faster**, **Universe expanding**."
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
      },
      {
        name: "Hubble constant",
        note: "H₀ = v ÷ d ≈ 2.2 × 10⁻¹⁸ per second; age of the Universe ≈ 1 ÷ H₀."
      },
      {
        name: "Life cycle of a Sun-like star",
        note: "Nebula → protostar → stable star → red giant → planetary nebula → white dwarf."
      },
      {
        name: "Life cycle of a massive star",
        note: "Stable star → red supergiant → supernova → neutron star or black hole."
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
      },
      {
        q: "Light from the Sun takes about 500 s to reach Earth. How far is the Sun? (c = 3.0 × 10⁸ m/s)",
        options: [
          "1.5 × 10⁸ m",
          "1.7 × 10⁻⁶ m",
          "1.5 × 10¹¹ m",
          "6.0 × 10⁵ m"
        ],
        answer: 2,
        why: "d = 3.0 × 10⁸ × 500 = 1.5 × 10¹¹ m."
      },
      {
        q: "What will the Sun become at the end of its life?",
        options: [
          "A black hole",
          "A neutron star",
          "A supernova remnant only",
          "A white dwarf"
        ],
        answer: 3,
        why: "Stars of about the Sun's mass end as white dwarfs."
      },
      {
        q: "What keeps a stable star from collapsing?",
        options: [
          "Outward gas pressure from fusion heating balancing gravity",
          "Its magnetic field",
          "The pull of nearby planets",
          "Its spin"
        ],
        answer: 0,
        why: "Gravity inwards is balanced by pressure outwards."
      },
      {
        q: "What is the cosmic microwave background radiation evidence for?",
        options: [
          "Nuclear fission",
          "The Big Bang",
          "Seasons on Earth",
          "Phases of the Moon"
        ],
        answer: 1,
        why: "It is left-over radiation from the hot early Universe."
      },
      {
        q: "A galaxy is 1.0 × 10²⁵ m away. With H₀ = 2.2 × 10⁻¹⁸ /s, its speed of recession is:",
        options: [
          "2.2 × 10⁻⁷ m/s",
          "1.0 × 10⁷ m/s",
          "2.2 × 10⁷ m/s",
          "4.5 × 10⁶ m/s"
        ],
        answer: 2,
        why: "v = H₀d = 2.2 × 10⁻¹⁸ × 1.0 × 10²⁵ = 2.2 × 10⁷ m/s."
      },
      {
        q: "A massive star explodes at the end of its life. This explosion is called a:",
        options: [
          "nebula",
          "red giant",
          "white dwarf",
          "supernova"
        ],
        answer: 3,
        why: "Massive stars end in a supernova."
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
      ],
      [
        "Hubble's law",
        "v = H₀ × d: further galaxies recede faster."
      ],
      [
        "Fate of a Sun-like star",
        "Red giant, then white dwarf."
      ],
      [
        "Fate of a massive star",
        "Red supergiant, supernova, then neutron star or black hole."
      ],
      [
        "CMBR",
        "Microwave radiation from all directions: evidence for the Big Bang."
      ]
    ],
    practice: [
      {
        prompt: "(a) Name the planet closest to the Sun and the largest planet. (b) Explain why the inner planets have shorter years than the outer planets.",
        outline: "(a) Mercury [1]; Jupiter [1]. (b) Inner planets have smaller orbits (shorter distance to travel) [1] and feel a stronger pull of gravity so move faster [1]. Total 4."
      },
      {
        prompt: "The Moon orbits the Earth at an average radius of 3.8 × 10⁸ m with a period of 27.3 days. (a) Convert the period to seconds. (b) Calculate the Moon's orbital speed (π = 3.14). (c) Describe the life cycle of a star much more massive than the Sun, from nebula to its end. (d) A galaxy shows redshift. Explain what this means and how measurements of many galaxies support the Big Bang theory.",
        outline: "(a) 27.3 × 24 × 3600 = 2.36 × 10⁶ s [1]. (b) v = 2 × 3.14 × 3.8 × 10⁸ ÷ 2.36 × 10⁶ ≈ 1.0 × 10³ m/s [2]. (c) Nebula pulled together by gravity → protostar [1]; fusion starts, stable star [1]; red supergiant [1]; supernova [1]; neutron star or black hole [1]. (d) Wavelength of light is longer than expected / shifted towards red [1]; galaxy moving away [1]; more distant galaxies have greater redshift so move faster [1]; Universe expanding, so it began from a small hot dense point [1]. Total 12."
      }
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
      },
      {
        title: "Standard form, significant figures and estimates",
        body: "**Standard form** writes a number as **A × 10ⁿ**, with A between 1 and 10.\n- 340 000 J = 3.4 × 10⁵ J\n- 0.000 25 m = 2.5 × 10⁻⁴ m\n\nOn a calculator, use the **×10ˣ** (or EXP) key: type 3.0 ×10ˣ 8 for 3.0 × 10⁸. Do **not** type \"× 10 ×10ˣ 8\", which gives ten times too much.\n\n**Significant figures (s.f.).** Give your answer to the **same number of s.f. as the least precise data**, usually 2 or 3. If the data are 2.0 kg and 3.45 m, give 2 s.f.\n- 0.0456 has 3 s.f.; 4500 is 2 s.f. unless stated otherwise.\n- **Keep full figures** in your calculator for in-between steps; round only at the end.\n\n**Estimates and checking.** Ask whether the answer is **sensible**: a person's mass is about 60 kg, a car's speed about 20–30 m/s, a room's height about 3 m. If you get a car mass of 0.0012 kg or a walking speed of 1 400 m/s, look for a unit mistake.\n\n**Converting units**\n| From | To | Do |\n|---|---|---|\n| cm | m | ÷ 100 |\n| mm | m | ÷ 1000 |\n| cm² | m² | ÷ 10 000 |\n| cm³ | m³ | ÷ 1 000 000 |\n| g | kg | ÷ 1000 |\n| km/h | m/s | ÷ 3.6 |\n| hours | s | × 3600 |\n\n**Precision of instruments.** A ruler reads to **1 mm**, vernier callipers to **0.1 mm**, a micrometer to **0.01 mm**; a stopwatch displays 0.01 s, but human reaction time (about 0.2 s) limits real precision."
      },
      {
        title: "Worked examples",
        body: "**Example 1: unit conversions.** A Metro Express train travels at 72 km/h. Find its speed in m/s.\n- 72 ÷ 3.6 = **20 m/s**\n\n**Example 2: pressure with area in cm².** A 600 N box rests on a base of area 1 500 cm².\n- A = 1500 ÷ 10 000 = 0.15 m²\n- p = F ÷ A = 600 ÷ 0.15 = **4 000 Pa**\n\n**Example 3: rearranging a harder equation.** Find the speed of a 0.50 kg ball with 16 J of kinetic energy.\n- KE = ½mv², so v² = 2KE ÷ m = 2 × 16 ÷ 0.50 = 64\n- v = √64 = **8.0 m/s**\n\n**Example 4: a three-mark \"explain\".** *Explain why a metal spoon feels colder than a plastic spoon in the same drawer.* (3 marks)\nModel answer:\n1. Both spoons are at the **same temperature** (room temperature). ✓\n2. Metal is a **good thermal conductor**; plastic is a poor one. ✓\n3. So the metal **conducts thermal energy away from your hand faster**, and your hand feels colder. ✓\nThree marks, three separate physics points.\n\n**Example 5: reading an uncertain graph.** A student's points for current against voltage lie close to a straight line through the origin, except one point well above the line. Model answer: the odd point is **anomalous**; ignore it when drawing the line of best fit and **repeat** that reading."
      },
      {
        title: "Common mistakes",
        body: "1. **Giving no unit**, or the wrong one (N for energy, W for energy, kg for weight).\n2. **Rounding too early**, so the final answer is wrong in the second figure.\n3. **Forgetting to square or square-root** in KE = ½mv² or P = I²R.\n4. **Writing a description when asked to explain.** \"The current goes up\" is a description; the reason (\"because the resistance falls\") earns the mark.\n5. **Joining graph points dot-to-dot** or forcing the line through the origin when the data do not go there.\n6. **Leaving parts blank.** A sensible attempt can still score method marks."
      },
      {
        title: "Exam tips",
        body: "- Read the **whole question** first; later parts often give hints for earlier ones.\n- Underline the **command word** and the **data**, and circle units that need converting.\n- Use the mark allocation as a time guide: about **one minute per mark**.\n- In a practical paper, write down readings **as you take them**, with units, to the correct precision (e.g. 12.0 cm, not 12 cm, from a ruler that reads to 0.1 cm).\n- Check: is the answer **sensible**? If not, check units and powers of ten."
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
      },
      {
        name: "Standard form",
        note: "Write numbers as A × 10ⁿ with A between 1 and 10; use the calculator's ×10ˣ (EXP) key."
      },
      {
        name: "Significant figures",
        note: "Give answers to the same number of s.f. as the least precise data (usually 2 or 3); round only at the end."
      },
      {
        name: "km/h to m/s",
        note: "Divide by 3.6."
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
      },
      {
        q: "What is 90 km/h in m/s?",
        options: [
          "25 m/s",
          "324 m/s",
          "1.5 m/s",
          "90 m/s"
        ],
        answer: 0,
        why: "90 ÷ 3.6 = 25 m/s."
      },
      {
        q: "A force of 200 N acts on an area of 50 cm². What is the pressure?",
        options: [
          "10 000 Pa",
          "40 000 Pa",
          "4 Pa",
          "400 Pa"
        ],
        answer: 1,
        why: "50 cm² = 0.0050 m²; 200 ÷ 0.0050 = 40 000 Pa."
      },
      {
        q: "Data are 2.4 m and 3.0 s. How should the speed be given?",
        options: [
          "0.800000 m/s",
          "1 m/s",
          "0.80 m/s",
          "0.8 m/s"
        ],
        answer: 2,
        why: "Both values have 2 s.f., so give 0.80 m/s."
      },
      {
        q: "A 2.0 kg object has KE of 100 J. What is its speed?",
        options: [
          "50 m/s",
          "100 m/s",
          "7.1 m/s",
          "10 m/s"
        ],
        answer: 3,
        why: "v² = 2 × 100 ÷ 2.0 = 100, so v = 10 m/s."
      },
      {
        q: "Which instrument would best measure the diameter of a wire (about 0.5 mm)?",
        options: [
          "Micrometer screw gauge",
          "Metre rule",
          "30 cm ruler",
          "Measuring tape"
        ],
        answer: 0,
        why: "A micrometer reads to 0.01 mm."
      },
      {
        q: "What should you do with an anomalous point on a graph?",
        options: [
          "Join it to the next point",
          "Ignore it for the line of best fit and repeat the reading",
          "Draw the line through it",
          "Delete all the data"
        ],
        answer: 1,
        why: "Anomalous results are checked by repeating and left out of the best-fit line."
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
      ],
      [
        "cm² to m²",
        "Divide by 10 000."
      ],
      [
        "km/h to m/s",
        "Divide by 3.6."
      ],
      [
        "Anomalous result",
        "A reading that does not fit the pattern; repeat it and leave it out of the line of best fit."
      ],
      [
        "When to round",
        "Only at the final answer."
      ]
    ],
    practice: [
      {
        prompt: "(a) Write 0.000 36 m and 45 000 000 J in standard form. (b) Convert 54 km/h to m/s. (c) Convert 250 g to kg.",
        outline: "(a) 3.6 × 10⁻⁴ m [1]; 4.5 × 10⁷ J [1]. (b) 54 ÷ 3.6 = 15 m/s [1]. (c) 0.25 kg [1]. Total 4."
      },
      {
        prompt: "A student measures the time for a trolley to roll 1.20 m down a ramp. Her five times are 1.52 s, 1.49 s, 1.86 s, 1.51 s and 1.48 s. (a) Identify the anomalous result and suggest a cause. (b) Calculate the mean time, leaving out the anomaly. (c) Calculate the average speed, to a suitable number of significant figures. (d) The trolley's mass is 500 g and its final speed is 1.6 m/s. Calculate its kinetic energy. (e) Suggest two improvements to the method.",
        outline: "(a) 1.86 s [1]; e.g. late stopping of the watch / reaction time / trolley given a push or caught on ramp [1]. (b) (1.52 + 1.49 + 1.51 + 1.48) ÷ 4 = 6.00 ÷ 4 = 1.50 s [2]. (c) v = 1.20 ÷ 1.50 = 0.80 m/s (2 or 3 s.f., accept 0.800) [2]. (d) m = 0.50 kg [1]; KE = ½ × 0.50 × 1.6² = 0.64 J [1]. (e) Any two: light gates/electronic timing; release from rest at the same marked point; longer ramp to increase the time; more repeats [2]. Total 10."
      }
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
      },
      {
        title: "Worked examples",
        body: "**5. Moments.** A 3.0 m plank is pivoted at its centre. A child of weight 300 N sits 1.2 m to the left of the pivot. Where must a 400 N child sit to balance it?\n- Clockwise moment = anticlockwise moment: 400 × d = 300 × 1.2 = 360 N m\n- d = 360 ÷ 400 = **0.90 m to the right**\n\n**6. Density and pressure.** A block of mass 2.7 kg has volume 0.0010 m³.\n- ρ = m ÷ V = 2.7 ÷ 0.0010 = **2 700 kg/m³** (aluminium)\n- Pressure at the bottom of a 3.0 m deep swimming pool (ρ = 1000 kg/m³, g = 10 N/kg), ignoring air: p = ρgh = 1000 × 10 × 3.0 = **30 000 Pa**\n\n**7. Gas laws.** A gas at 100 kPa occupies 6.0 litres. It is compressed at constant temperature to 2.0 litres.\n- p₁V₁ = p₂V₂: 100 × 6.0 = p₂ × 2.0\n- p₂ = **300 kPa**\n\n**8. Electrical energy cost (method only).** A 2.0 kW water heater runs for 1.5 hours a day.\n- Energy per day = 2.0 kW × 1.5 h = **3.0 kW h**\n- Cost = energy (kW h) × price per kW h. Multiply by the price on the bill.\n\n**9. Waves and optics.** A wave of frequency 2.5 Hz has wavelength 0.60 m: v = 2.5 × 0.60 = **1.5 m/s**. Glass with n = 1.5 has critical angle sin⁻¹(1 ÷ 1.5) ≈ **42°**.\n\n**10. Efficiency.** A motor uses 500 J of electrical energy to lift a 20 kg load 2.0 m.\n- Useful output = mgh = 20 × 10 × 2.0 = 400 J\n- Efficiency = 400 ÷ 500 × 100% = **80%**"
      },
      {
        title: "Definitions to know",
        body: "Many marks come from short, exact definitions. Learn these word for word in meaning:\n\n- **Speed**: distance moved per unit time. **Velocity**: speed in a stated direction (a vector).\n- **Acceleration**: change in velocity per unit time.\n- **Mass**: the amount of matter in an object (kg); **weight**: the gravitational force on it (N).\n- **Density**: mass per unit volume.\n- **Moment** of a force: force × perpendicular distance from the pivot.\n- **Principle of moments**: for a body in equilibrium, total clockwise moment = total anticlockwise moment about any point.\n- **Work done**: force × distance moved in the direction of the force.\n- **Power**: rate of doing work (energy transferred per unit time).\n- **Specific heat capacity**: energy needed to raise the temperature of 1 kg of a substance by 1 °C.\n- **Specific latent heat**: energy needed to change the state of 1 kg of a substance without a change in temperature.\n- **Current**: rate of flow of charge. **Potential difference**: energy transferred per unit charge.\n- **Resistance**: p.d. ÷ current.\n- **Half-life**: time for half the nuclei in a sample to decay.\n- **Critical angle**: the angle of incidence in the denser medium for which the angle of refraction is 90°.\n\n**Vectors and scalars.** Vectors have size and direction (force, velocity, acceleration, momentum, weight); scalars have size only (mass, speed, energy, time, temperature, distance)."
      },
      {
        title: "Common mistakes",
        body: "1. **Using mass instead of weight** in moments, pressure and work. Weight in newtons = mass in kg × 10.\n2. **Forgetting to square v** in KE = ½mv², or squaring the ½.\n3. **Taking parallel resistance as the sum.** Two resistors in parallel always give **less** than the smallest one.\n4. **Using °C instead of the temperature change** in E = mcΔT.\n5. **Mixing kW h and J.** 1 kW h = 1000 W × 3600 s = **3.6 × 10⁶ J**.\n6. **Stopping before the end.** Many final questions are long but the early parts are easy marks."
      },
      {
        title: "Exam tips",
        body: "- Make a one-page sheet of **all equations**; cover it and rewrite it from memory every few days.\n- Practise **mixed** questions: the exam jumps between topics, so you must recognise which idea a question is testing.\n- In the last week, do **timed** papers, mark them strictly with the outline, and redo every question you lost marks on.\n- On the day: read each question twice, show every step, and leave five minutes to check units and significant figures."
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
      },
      {
        name: "Principle of moments",
        note: "In equilibrium, total clockwise moment = total anticlockwise moment about any point."
      },
      {
        name: "Boyle's law",
        note: "For a fixed mass of gas at constant temperature, p₁V₁ = p₂V₂."
      },
      {
        name: "Kilowatt-hour",
        note: "1 kW h = 3.6 × 10⁶ J; energy (kW h) = power (kW) × time (h)."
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
      },
      {
        q: "A 500 N child sits 2.0 m from a pivot. What force 2.5 m on the other side balances the seesaw?",
        options: [
          "1000 N",
          "250 N",
          "400 N",
          "625 N"
        ],
        answer: 2,
        why: "500 × 2.0 = F × 2.5, so F = 400 N."
      },
      {
        q: "A gas at 200 kPa is compressed from 3.0 L to 1.5 L at constant temperature. The new pressure is:",
        options: [
          "100 kPa",
          "300 kPa",
          "600 kPa",
          "400 kPa"
        ],
        answer: 3,
        why: "p₂ = 200 × 3.0 ÷ 1.5 = 400 kPa."
      },
      {
        q: "How many joules are in 1 kW h?",
        options: [
          "3.6 × 10⁶ J",
          "1000 J",
          "3600 J",
          "3.6 × 10³ J"
        ],
        answer: 0,
        why: "1000 W × 3600 s = 3.6 × 10⁶ J."
      },
      {
        q: "Which quantity is a vector?",
        options: [
          "Temperature",
          "Velocity",
          "Mass",
          "Energy"
        ],
        answer: 1,
        why: "Velocity has both size and direction."
      },
      {
        q: "A motor uses 800 J to lift a 30 kg load 2.0 m (g = 10 N/kg). Efficiency?",
        options: [
          "133%",
          "48%",
          "75%",
          "60%"
        ],
        answer: 2,
        why: "Useful energy = 30 × 10 × 2.0 = 600 J; 600 ÷ 800 = 75%."
      },
      {
        q: "Water of mass 0.50 kg is heated from 20 °C to 80 °C (c = 4200 J/kg °C). Energy needed?",
        options: [
          "168 000 J",
          "42 000 J",
          "1 260 J",
          "126 000 J"
        ],
        answer: 3,
        why: "E = 0.50 × 4200 × 60 = 126 000 J."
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
      ],
      [
        "Principle of moments",
        "Clockwise moments = anticlockwise moments in equilibrium."
      ],
      [
        "Boyle's law",
        "p₁V₁ = p₂V₂ at constant temperature."
      ],
      [
        "1 kW h in joules",
        "3.6 × 10⁶ J."
      ],
      [
        "Vector or scalar: speed",
        "Scalar (velocity is the vector)."
      ],
      [
        "Weight from mass",
        "W = mg, with g = 10 N/kg."
      ]
    ],
    practice: [
      {
        prompt: "A 1.5 kW electric kettle heats 1.2 kg of water from 25 °C to 100 °C (c = 4200 J/kg °C). (a) Calculate the energy needed. (b) Calculate the minimum time taken.",
        outline: "(a) E = 1.2 × 4200 × 75 = 378 000 J [2]. (b) t = 378 000 ÷ 1500 = 252 s [2]. Total 4."
      },
      {
        prompt: "A crane on a building site in Ebène lifts a 600 kg load of concrete 15 m in 20 s using a motor that takes 6.0 kW of electrical power. (a) Calculate the weight of the load. (b) Calculate the gain in gravitational potential energy. (c) Calculate the useful power output and the efficiency of the crane. (d) The crane's arm is balanced by a counterweight placed 4.0 m from the tower, while the load hangs 10 m from the tower on the other side. Calculate the counterweight needed (ignore the arm's own weight). (e) Explain why the motor warms up.",
        outline: "(a) W = 600 × 10 = 6000 N [1]. (b) GPE = 6000 × 15 = 90 000 J [2]. (c) Useful power = 90 000 ÷ 20 = 4500 W [1]; efficiency = 4500 ÷ 6000 × 100% = 75% [2]. (d) 6000 × 10 = F × 4.0, F = 15 000 N [2]. (e) Current in coil wires with resistance, and friction, transfer energy as heat (wasted energy) [1]. Total 9."
      }
    ]
  }
];
