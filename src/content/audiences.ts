// Public pages for each kind of visitor: parents, tutors, students and tuition
// centres (/parents, /tutors, /students, /tuition-centres), plus the landing page's
// "Who is it for" cards. All wording is data so it can be edited, and later
// translated, in one place.
// Copy rules (owner's, see tutor-pages.ts): only features NuLekol really has; no
// statistics, testimonials or customer names; never mention AI ("first marking",
// "typed up for you", "study helper" and "Ask" are the agreed words); do not promote
// class recordings, online card payments, or email and WhatsApp reminders. Never
// claim that full-time home education is allowed in Mauritius.

export type AudienceId = "parents" | "tutors" | "students" | "centres";
/** Colour family for an audience; the classes for each live in components/audience.tsx. */
export type Accent = "sun" | "brand" | "sky" | "violet";

export interface Link2 {
  label: string;
  href: string;
}

export interface AudiencePage {
  id: AudienceId;
  slug: string;
  icon: string;
  accent: Accent;
  /** Short label for the top menu and footer. */
  nav: string;
  /** The card on the landing page. */
  card: { title: string; text: string; points: string[]; cta: string };
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; text: string; primary: Link2; secondary: Link2; points: string[] };
  /** Optional choice between two ways in (parents: tutored child or home school). */
  paths?: { title: string; text: string; items: { icon: string; title: string; text: string; points: string[]; cta: Link2 }[] };
  /** What they get, one block per part of their week. */
  blocks: { eyebrow: string; title: string; text: string; items: { icon: string; title: string; text: string; points: string[] }[] };
  /** How it goes, step by step. */
  steps: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  /** Reassurance: who sees and controls what. */
  trust: { title: string; text: string; items: { icon: string; title: string; text: string }[] };
  faq: { q: string; a: string }[];
  cta: { title: string; text: string; primary: Link2; secondary: Link2; note?: string };
}

const TUTOR_NOTE = "You need a tutor invite code from the NuLekol team to sign up. We set up your first course with you.";

export const AUDIENCE_PAGES: AudiencePage[] = [
  {
    id: "parents",
    slug: "parents",
    icon: "home",
    accent: "sun",
    nav: "Parents",
    card: {
      title: "Parents",
      text: "Daily practice for ages 3 to 18, a view of your child's tutoring week, or a full programme to teach at home.",
      points: ["One account for all your children", "Add your spouse or partner", "You check answers before feedback"],
      cta: "For parents",
    },
    meta: {
      title: "For parents",
      description:
        "Follow your child's homework, marks, classes and fees with a read-only family view, or teach at home with NuLekol's ready-made programme for Grades 6 to 13.",
    },
    hero: {
      eyebrow: "For parents and guardians",
      title: "Know how your child is really doing, every week",
      text: "Whether your child studies with a tutor or learns at home with you, NuLekol shows you what they did, what is due and how they are getting on, without asking them twice.",
      primary: { label: "Start a home school", href: "/signup?as=home" },
      secondary: { label: "Follow my child's tutoring", href: "#paths" },
      points: ["One family account for all your children", "Add your spouse or partner", "A summary of each child's week every Monday", "Younger children learn only with you"],
    },
    paths: {
      title: "Three ways to use NuLekol as a parent",
      text: "Pick what fits your family. You can use all of them from the same parent account.",
      items: [
        {
          icon: "target",
          title: "My child needs daily practice",
          text: "Prof Lakaz: short sheets in Maths, English and French that start at your child's real level.",
          points: [
            "Pre-primary to Grade 13, ages 3 to 18",
            "A level check finds where to start",
            "The whole school year planned, week by week",
            "Questions and stories read aloud",
            "On screen or printed, marked for you",
          ],
          cta: { label: "See Prof Lakaz", href: "/prof-lakaz" },
        },
        {
          icon: "users",
          title: "My child has a tutor",
          text: "Your child shares their family code with you. You sign up with it and follow their courses, read-only.",
          points: [
            "Homework and due dates, done or not",
            "Marks once the tutor has released them",
            "Class attendance and study days",
            "Fees, instalments and receipts",
            "Private messages with the tutor",
          ],
          cta: { label: "Sign up with a family code", href: "/signup" },
        },
        {
          icon: "school",
          title: "I teach my children at home",
          text: "Create your children's accounts and choose their subjects. A full school year of lessons is ready for each grade.",
          points: [
            "Grades 6 to 13, following the Mauritian school stages",
            "Lessons, quizzes, flashcards and written questions",
            "A year plan of twelve units per subject",
            "You check written answers before your child sees feedback",
            "A bright, simple view made for children, on a tablet or phone",
            "Add your spouse or partner with a one-time code",
          ],
          cta: { label: "Start a home school", href: "/signup?as=home" },
        },
      ],
    },
    blocks: {
      eyebrow: "What you see",
      title: "The whole picture, without the guesswork",
      text: "No more “it's fine” at dinner. Everything your child does is laid out clearly, child by child.",
      items: [
        {
          icon: "calendar",
          title: "Their week at a glance",
          text: "What is due, what is done, and the next class, for each child on one page.",
          points: ["Homework with due dates", "Missed work moves to today, so nothing is forgotten", "A Monday summary in your reminders"],
        },
        {
          icon: "chart",
          title: "Progress in detail",
          text: "For children you teach at home, every lesson is recorded: time spent, quiz scores, what they got wrong and what they asked.",
          points: ["Minutes per day over the last two weeks", "Lesson by lesson results", "What your child is working on right now"],
        },
        {
          icon: "check",
          title: "Feedback that goes through you",
          text: "At home, you read each written answer with its first marking, add your own words and release it. Your child sees nothing until you do.",
          points: ["Nothing reaches your child unchecked", "Your own comments, in your own words", "Stars and streaks to keep them going"],
        },
        {
          icon: "shield",
          title: "Safe for younger children",
          text: "Children sign in with a username, no email needed. Under 8s never sign in alone: they learn with you, on your account.",
          points: ["You create and control the child accounts", "A child-safe Ask that only talks about their lessons", "Daily limits you do not have to police"],
        },
      ],
    },
    steps: {
      eyebrow: "Getting started",
      title: "Up and running in an evening",
      steps: [
        { title: "Create your parent account", text: "Sign up in a minute. Use your child's family code if they already study with a tutor here." },
        { title: "Add your children", text: "For home learning, add each child with their grade and choose their subjects." },
        { title: "They learn, you follow", text: "Your child works through lessons and quizzes. You see the progress as it happens." },
        { title: "Check and encourage", text: "Release feedback on their written answers and talk to their tutor when you need to." },
      ],
    },
    trust: {
      title: "Your family, your rules",
      text: "Your consent covers your children's data, and you decide who sees what.",
      items: [
        { icon: "users", title: "Read-only for tutored children", text: "You follow your child's courses but cannot change anything, and their private notes stay private." },
        { icon: "shield", title: "You hold the child accounts", text: "At home, you create your children's accounts, and you can stop or change them at any time." },
        { icon: "check", title: "Every answer checked", text: "Feedback on written work is released by the tutor, or by you at home, never automatically." },
      ],
    },
    faq: [
      { q: "My child already has a tutor on NuLekol. How do I follow them?", a: "Ask your child for their family code (More › Family in their account). Sign up with that code, or add it under “My children” if you already have an account." },
      { q: "Can my spouse or partner use it too?", a: "Yes. Under Home school, create a partner code and give it to them. They sign up with it, and see every child's lessons and progress and can check answers, just like you. For a child who studies with a tutor, each parent can also link with the child's family code." },
      { q: "Which grades does the home programme cover?", a: "Grade 6 to Grade 13, in Mathematics, English, French, the sciences and History and Geography, following the Mauritian school stages. Each subject has a year plan of twelve units across the three terms." },
      { q: "Can my child use it on a tablet?", a: "Yes. The children's view is made for tablets and phones, with big buttons, a simple menu and swipe to turn pages. It works in any modern browser, with nothing to download." },
      { q: "Can I teach my child at home full time?", a: "School attendance is compulsory up to age 16 under the Education Act. Check with the Ministry of Education what applies to your family. Many parents use the programme after school and in the holidays." },
      { q: "Who sees my child's work?", a: "For home learning, only you. For tutored courses, your child's tutor, you and any other parent your child has linked." },
    ],
    cta: {
      title: "Give your child a clear path, and yourself peace of mind",
      text: "Start a home school in a few minutes, or sign up with your child's family code to follow their tutoring.",
      primary: { label: "Start a home school", href: "/signup?as=home" },
      secondary: { label: "Sign up with a family code", href: "/signup" },
    },
  },
  {
    id: "tutors",
    slug: "tutors",
    icon: "briefcase",
    accent: "brand",
    nav: "Tutors",
    card: {
      title: "Tutors and lecturers",
      text: "Run your whole course online: classes, notes, practice, mocks, marking and fees.",
      points: ["A first marking on every answer", "Notes typed up from your photos", "Fees and attendance tracked"],
      cta: "For tutors",
    },
    meta: {
      title: "For tutors",
      description:
        "Run your whole course on NuLekol: classes, notes from your photos, practice, mock exams, a first marking you check and approve, attendance, fees and messages, in one place.",
    },
    hero: {
      eyebrow: "For tutors and lecturers",
      title: "Teach more students, without more late nights",
      text: "NuLekol takes the planning, marking, tracking and chasing off your plate. You keep what makes your teaching yours: your material, your judgement and your voice.",
      primary: { label: "Create a tutor account", href: "/signup" },
      secondary: { label: "Find your kind of course", href: "#kinds" },
      points: ["A first marking waits on every answer", "Snap your notes: a typed draft is ready", "Classes go straight into students' calendars"],
    },
    blocks: {
      eyebrow: "Everything in one place",
      title: "Your whole course, organised",
      text: "Each part of your week has its place, so students always know where to look and you stop repeating yourself.",
      items: [
        {
          icon: "video",
          title: "Teach",
          text: "Classrooms with their own schedule, join code and live class link, and materials shared your way.",
          points: ["Class times set once, in every student's calendar", "Materials view-only or downloadable", "Attendance taken when students join"],
        },
        {
          icon: "book",
          title: "Build your content",
          text: "Upload a PDF or take photos of your handwritten notes or syllabus. A typed draft is ready to check and publish.",
          points: ["Notes, practice questions and flashcards", "Past papers turned into timed mocks", "Homework with due dates"],
        },
        {
          icon: "check",
          title: "Mark faster",
          text: "Every answer comes with a first marking and draft feedback, based only on your course material. You correct, approve and release.",
          points: ["Quick quizzes mark themselves", "Your own comment bank, one tap away", "Scanned written work marked the same way"],
        },
        {
          icon: "chart",
          title: "Follow every student",
          text: "Marks by topic, mock results, attendance and who has gone quiet, for each student and each classroom.",
          points: ["Marks export to a spreadsheet", "Private messages with each learner and their parents", "A noticeboard for the whole class"],
        },
        {
          icon: "wallet",
          title: "Get paid on time",
          text: "Instalment schedules for each course, payments recorded against the student, receipts, and reminders before each due date.",
          points: ["Students and parents see what is due", "Receipts ready to print", "Reminders inside the app"],
        },
        {
          icon: "users",
          title: "Parents on your side",
          text: "Students can let a parent follow their homework, released marks, attendance and fees, so families know what is going on.",
          points: ["Read-only, so nothing changes", "A Monday summary for each parent", "Fewer “how is my child doing?” calls"],
        },
      ],
    },
    steps: {
      eyebrow: "How it works",
      title: "You stay in charge of every mark",
      steps: [
        { title: "You teach", text: "Run your classes and share notes, materials, practice questions and mocks." },
        { title: "Students practise", text: "Between classes they read, practise, sit timed mocks and ask the study helper." },
        { title: "The first marking is drafted", text: "Each answer gets a first marking and draft feedback, from your course material only." },
        { title: "You validate", text: "You check, correct and approve. Students only see feedback you released." },
      ],
    },
    trust: {
      title: "Your course, your name, your rules",
      text: "NuLekol works for you, not the other way round.",
      items: [
        { icon: "check", title: "Nothing goes out unchecked", text: "Every piece of feedback waits for you. Only what you approve reaches a student." },
        { icon: "book", title: "Your material stays yours", text: "Your notes, questions and papers are used only inside your own course, for your own students." },
        { icon: "users", title: "Only your students get in", text: "Learners join with the code you give them, so each course and classroom stays private." },
      ],
    },
    faq: [
      { q: "How do I start?", a: "Ask the NuLekol team for a tutor invite code, sign up with it, and we set up your first course with you." },
      { q: "Do I have to retype my notes?", a: "No. Upload a PDF or take photos of your pages. A typed draft is ready for you to check, correct and publish." },
      { q: "Will students see feedback I have not checked?", a: "Never. Every piece of feedback on a written answer waits for your approval before the student sees it." },
      { q: "Can I run several groups?", a: "Yes. Split a course into classrooms, each with its own schedule, live class link and join code." },
      { q: "Do my students need to download an app?", a: "No. NuLekol works in any modern browser, and students can add it to their home screen so it opens like an app." },
    ],
    cta: {
      title: "Bring your course to NuLekol",
      text: "Your notes, your questions, your marking, with the first draft done for you.",
      primary: { label: "Create a tutor account", href: "/signup" },
      secondary: { label: "Running a tuition centre?", href: "/tuition-centres" },
      note: TUTOR_NOTE,
    },
  },
  {
    id: "students",
    slug: "students",
    icon: "pencil",
    accent: "sky",
    nav: "Students",
    card: {
      title: "Students and candidates",
      text: "Everything from your tutor in one app: today's work, practice, mocks and feedback.",
      points: ["Know exactly what to do today", "Practise until it sticks", "Feedback from your own tutor"],
      cta: "For students",
    },
    meta: {
      title: "For students",
      description:
        "Join your tutor's course on NuLekol: today's work on one screen, notes, quizzes, flashcards, timed mock exams, a study plan to exam day and feedback checked by your tutor.",
    },
    hero: {
      eyebrow: "For students and exam candidates",
      title: "Know what to study today, and walk into the exam ready",
      text: "Your tutor's notes, homework, practice and mocks, in one place on your phone. Open it, see today's work, and get feedback from the person who teaches you.",
      primary: { label: "Join your course", href: "/signup" },
      secondary: { label: "See how it works", href: "#what" },
      points: ["Today's work on one screen", "A study plan that counts down to exam day", "Works on any phone, nothing to download"],
    },
    blocks: {
      eyebrow: "What you get",
      title: "Study smarter between classes",
      text: "Short, focused practice every day beats a panic the week before the exam.",
      items: [
        {
          icon: "home",
          title: "Today, sorted",
          text: "Open the app and see what is due, your next class and what to practise. Missed work rolls forward, so nothing slips.",
          points: ["Homework with due dates", "Your next live class, one tap to join", "A streak and a weekly goal"],
        },
        {
          icon: "bolt",
          title: "Practice that sticks",
          text: "Quizzes marked at once, flashcards that come back just before you forget, and a list of your own mistakes to try again.",
          points: ["Quizzes and practice questions", "Flashcards with spaced review", "My mistakes, ready to retry"],
        },
        {
          icon: "clock",
          title: "Exam conditions",
          text: "Timed mock papers in the real format, with marks by topic so you know what to work on next.",
          points: ["Timed mocks", "Progress by topic", "A study plan to exam day"],
        },
        {
          icon: "camera",
          title: "Your notes, your way",
          text: "Scan handwritten notes or written work with your phone camera, keep private notes on any topic, and search everything in your courses.",
          points: ["Scanner with clean pages and PDFs", "Private notes per topic", "Search across your courses"],
        },
      ],
    },
    steps: {
      eyebrow: "Getting started",
      title: "Join in a minute",
      steps: [
        { title: "Get your code", text: "Your tutor gives you a course or classroom code." },
        { title: "Create your account", text: "Sign up with the code and the course appears straight away." },
        { title: "Study every day", text: "Read, practise, sit mocks and ask the study helper between classes." },
        { title: "Get real feedback", text: "Your tutor checks and releases feedback on your written answers." },
      ],
    },
    trust: {
      title: "Feedback you can trust",
      text: "The person who teaches you stays in charge of every mark.",
      items: [
        { icon: "check", title: "Checked by your tutor", text: "Feedback on your answers is approved by your tutor before you see it." },
        { icon: "book", title: "From your course", text: "The study helper answers from your tutor's own course material." },
        { icon: "shield", title: "Your notes are private", text: "Your own notes stay yours. Parents you link see only homework, released marks, attendance and fees." },
      ],
    },
    faq: [
      { q: "How do I join a course?", a: "Your tutor gives you a course or classroom code. Sign up, type the code, and the course appears straight away." },
      { q: "Who checks my answers?", a: "Your tutor. Every piece of feedback on a written answer is checked and approved by your tutor before you see it." },
      { q: "Can I use it on my phone?", a: "Yes. NuLekol works in any modern browser on phones, tablets and computers. Add it to your home screen and it opens like an app." },
      { q: "Can I download the course notes?", a: "Your tutor decides. Some materials are view-only online, others can be downloaded." },
      { q: "Can my parents see my work?", a: "Only if you share your family code with them. They then see your homework, released marks, attendance, study days and fees, but not your answers or private notes." },
    ],
    cta: {
      title: "Ready to start learning?",
      text: "Ask your tutor for your course code, then create your account in a minute.",
      primary: { label: "Join your course", href: "/signup" },
      secondary: { label: "Sign in", href: "/login" },
    },
  },
  {
    id: "centres",
    slug: "tuition-centres",
    icon: "school",
    accent: "violet",
    nav: "Tuition centres",
    card: {
      title: "Tuition centres and academies",
      text: "Run several courses and tutors under one roof, with one view of how everyone is doing.",
      points: ["Every course and tutor in one place", "See who has gone quiet", "Fees across the centre"],
      cta: "For tuition centres",
    },
    meta: {
      title: "For tuition centres",
      description:
        "Run a tuition centre or academy on NuLekol: several courses, each with its own tutor and join code, and one overview of learning, tutors, classrooms and quiet learners.",
    },
    hero: {
      eyebrow: "For tuition centres, academies and training providers",
      title: "Every course, every tutor, one clear view",
      text: "Give each tutor the tools to run their course well, and see how the whole centre is doing without chasing anyone for a spreadsheet.",
      primary: { label: "Get started with us", href: "/signup" },
      secondary: { label: "What you see", href: "#what" },
      points: ["Several courses, each with its own tutor", "Performance by tutor and classroom", "Learners who have gone quiet, flagged"],
    },
    blocks: {
      eyebrow: "What you get",
      title: "Run the centre, not the paperwork",
      text: "The owner's overview pulls together what every tutor and classroom is doing.",
      items: [
        {
          icon: "layers",
          title: "Courses and tutors",
          text: "Create courses for any kind of teaching, school tuition, languages, professional exams or the Bar, and give each its tutor and join code.",
          points: ["Course types with their own wording", "Each tutor sees only their own courses", "Switch to the tutor view at any time"],
        },
        {
          icon: "chart",
          title: "Learning performance",
          text: "Results and activity across the centre, by tutor and by classroom, so you can see where help is needed.",
          points: ["Tutors and their classrooms", "Learners who have gone quiet", "Marks and mock results"],
        },
        {
          icon: "wallet",
          title: "Fees in order",
          text: "Instalment plans per course, payments recorded against each student, receipts and reminders before due dates.",
          points: ["What each student owes", "Receipts ready to print", "Reminders inside the app"],
        },
        {
          icon: "shield",
          title: "One standard for everyone",
          text: "Every course runs the same organised way, and every piece of feedback is approved by a tutor before a student sees it.",
          points: ["Tutor-approved feedback only", "Parents can follow their child, read-only", "Privacy terms every user accepts"],
        },
      ],
    },
    steps: {
      eyebrow: "Getting started",
      title: "Set up with us",
      steps: [
        { title: "Talk to us", text: "Tell us about your centre and the NuLekol team sets up your access." },
        { title: "Add your courses", text: "Create each course and choose its kind of teaching." },
        { title: "Invite your tutors", text: "Each tutor runs their course and classrooms with their own account." },
        { title: "Follow the centre", text: "Your overview shows tutors, classrooms and quiet learners as the term goes." },
      ],
    },
    trust: {
      title: "Built for how centres work",
      text: "Clear roles keep everyone in their lane.",
      items: [
        { icon: "users", title: "Clear roles", text: "The centre manager sees the whole centre, tutors their own courses, students and parents only their own work." },
        { icon: "check", title: "Tutors stay in charge", text: "Feedback is always approved by a tutor before a student sees it." },
        { icon: "book", title: "Your material stays yours", text: "Course content is used only inside your own courses, for your own students." },
      ],
    },
    faq: [
      { q: "How do I set up a centre?", a: "Contact the NuLekol team. We set up your centre and your first courses with you." },
      { q: "Can tutors see each other's courses?", a: "No. Each tutor sees the courses they teach. The centre manager sees all of them." },
      { q: "What kinds of courses can we run?", a: "School tuition, language coaching, professional exams and Bar exam preparation, each with wording that fits it." },
      { q: "Can parents follow their children?", a: "Yes. A student shares a family code, and the parent follows homework, released marks, attendance and fees, read-only." },
    ],
    cta: {
      title: "Bring your centre to NuLekol",
      text: "We set up your courses and tutors with you.",
      primary: { label: "Create an account", href: "/signup" },
      secondary: { label: "For tutors", href: "/tutors" },
      note: "Centres and tutors join with an invite code from the NuLekol team.",
    },
  },
];

export function audiencePage(id: AudienceId): AudiencePage {
  return AUDIENCE_PAGES.find((p) => p.id === id)!;
}

/** Shared section labels for the audience pages. */
export const AUDIENCE_COMMON = {
  backHome: "Back to the home page",
  faq: "Questions",
  kindsTitle: "Pages for your kind of course",
  kindsText: "See how NuLekol fits the way you already teach.",
  otherAudiences: "NuLekol is also for",
} as const;

/** Prof Lakaz showcase on the home and parents pages (the owner asked, 2026-12-25, for it to be highlighted). */
export const PROF_LAKAZ = {
  jump: "Try Prof Lakaz",
  eyebrow: "Daily practice at home, ages 3 to 18",
  title: "Meet Prof Lakaz",
  text: "Short daily sheets that start at your child's real level and move up one small step at a time. You guide. The plan, the marking and the voice are ready.",
  subjects: [
    { id: "maths", text: "From counting to Grade 13" },
    { id: "english", text: "Words, grammar and reading" },
    { id: "french", text: "Read aloud, with notes for you in English" },
    { id: "abacus", text: "Mental maths, from age 5" },
  ],
  points: [
    "A short check finds where your child should start, whatever their grade",
    "The whole school year planned, week by week",
    "On a tablet, a phone or printed at home",
    "You see every sheet, every mistake and the time spent",
  ],
  more: "See Prof Lakaz",
  cta: "Start with your child",
  tryTitle: "Try it now.",
  tryText: "Four real questions, no account needed.",
} as const;

/** The landing page, rebuilt around who the visitor is. */
export const HOME = {
  pill: "Made in Mauritius, for tutors and families",
  title: "One online school for parents, tutors and students",
  text: "Tutors run their courses here. Students study from notes, practice and mock exams with feedback their tutor checks. Parents follow every step, or teach at home with a ready-made programme.",
  chooseTitle: "Who are you?",
  chooseText: "Pick your path: each one has its own page.",
  /** The owner asked (2026-12-19) for the top features to be highlighted on the home page. */
  top: {
    eyebrow: "Top features",
    title: "What makes NuLekol different",
    text: "The features families and tutors use most, all included.",
    newBadge: "New",
    jump: "See the top features",
    items: [
      { icon: "target", gradient: "from-fuchsia-500 to-rose-600", tag: "Children, from age 5", title: "Abacus mental maths", text: "Part of Prof Lakaz: children calculate on an abacus on the screen, then in their head by picturing the beads. About ten minutes a day.", href: "/prof-lakaz#abacus", isNew: true },
      { icon: "check", gradient: "from-brand-500 to-emerald-600", tag: "Everyone", title: "Feedback a person approves", text: "Every written answer gets a first marking, then the tutor, or the parent at home, checks it and releases it. Nothing reaches a learner unchecked.", href: "/safety", isNew: false },
      { icon: "book", gradient: "from-sky-500 to-blue-700", tag: "Parents and tutors", title: "Ready-made syllabus, Grades 6 to 13", text: "A full school year per grade and subject, following the Mauritian stages: lessons with worked examples, common mistakes, 10-question quizzes and practice questions.", href: "/parents", isNew: true },
      { icon: "calendar", gradient: "from-sun-500 to-orange-600", tag: "Parents", title: "Plan today", text: "Say how much time you have and get the right lessons for today: unfinished ones first, then revision, then what comes next. Every lesson shows how long it takes your child, and you.", href: "/parents", isNew: true },
      { icon: "users", gradient: "from-rose-500 to-pink-600", tag: "Parents", title: "One family account", text: "All your children in one place, and your spouse or partner joins with a one-time code to follow every child too.", href: "/parents", isNew: true },
      { icon: "camera", gradient: "from-violet-500 to-purple-700", tag: "Students and tutors", title: "Scanner for written work", text: "Photograph handwritten notes or answers: clean pages and one PDF, shared with the tutor, who marks it and releases the feedback.", href: "/students", isNew: false },
      { icon: "globe", gradient: "from-indigo-500 to-blue-800", tag: "Tutors", title: "TCF Canada and TEF Canada course", text: "A ready 5-week exam course with class plans, a practice bank, speaking cards and each week's homework set in one click.", href: "/for/language-coaching", isNew: true },
      { icon: "shield", gradient: "from-emerald-500 to-teal-700", tag: "Children", title: "A safe, colourful space for children", text: "Big buttons, stars and streaks, an Ask helper that only talks about their lessons, and under 8s learn only with a parent.", href: "/safety", isNew: false },
      { icon: "wallet", gradient: "from-amber-500 to-yellow-600", tag: "Tutors and centres", title: "Classes, attendance and fees", text: "Class times in every student's calendar, attendance taken when they join, instalments, receipts and reminders before due dates.", href: "/tutors", isNew: false },
    ],
  },
  familyAccount: {
    eyebrow: "One family account",
    title: "The whole family in one place",
    text: "One parent account covers all your children. Add your spouse or partner so you both follow every child's progress, check their work and talk to their tutors.",
    points: [
      { icon: "users", title: "All your children", text: "Children you teach at home and children who study with a tutor, side by side." },
      { icon: "home", title: "Both parents", text: "Your partner joins your home school with a one-time code. A child who has a tutor can link each parent with their family code." },
      { icon: "chart", title: "Every child's progress", text: "Lessons, time spent, quiz scores, homework and released marks, child by child." },
    ],
    cta: "Create your family account",
  },
  parentsBand: {
    eyebrow: "New for parents",
    title: "A full school year of lessons, ready for Grades 6 to 13",
    text: "Teach your children at home or support them after school with lessons, quizzes, flashcards and written questions in every core subject. You check their answers before they get any feedback.",
    points: ["Bright, simple screens for children", "Under 8s learn only with you", "Every minute of work recorded", "Share it with your spouse or partner"],
    cta: "Start a home school",
    more: "More for parents",
  },
  loopTitle: "How a lesson works on NuLekol",
  loopText: "Whoever teaches, the person who knows the learner has the last word.",
  loop: [
    { who: "Tutor or parent", title: "Shares the lesson", text: "Notes, materials, quizzes and written questions." },
    { who: "Student", title: "Learns and practises", text: "At their own pace, on any phone or tablet." },
    { who: "NuLekol", title: "Drafts a first marking", text: "From the course material only." },
    { who: "Tutor or parent", title: "Checks and releases", text: "Nothing reaches the learner unchecked." },
  ],
  kindsEyebrow: "For every kind of tutor",
  kindsTitle: "Courses of every kind",
  featuresEyebrow: "Everything included",
  featuresTitle: "A complete online school",
  featuresText: "From the first class to the final mock exam, tutors, students and parents have what they need.",
  faqEyebrow: "Questions",
  faqTitle: "Frequently asked",
  faqText: "The pages for parents, tutors, students and tuition centres each have their own questions too.",
  signedUp: "Already have an account?",
  signIn: "Sign in",
  finalTitle: "Start today",
  finalText: "Choose how you want to use NuLekol.",
} as const;

/**
 * How the AI is kept safe. The owner asked (2026-12-19) for this to be highlighted for
 * everyone, so this section names AI openly; the rest of the site keeps the agreed words.
 * Every point must match what the product really does (see CLAUDE.md product rules,
 * lib/ask-safety.ts, lib/citations.ts and the privacy policy).
 */
export const AI_SAFETY = {
  eyebrow: "Safe by design",
  title: "How we keep AI safe",
  text: "NuLekol uses AI to save tutors and parents time, never to replace them. These rules are built into the platform, for every course and every learner.",
  items: [
    { icon: "check", title: "A person approves every piece of feedback", text: "AI drafts a first marking. The tutor, or the parent at home, checks it, corrects it and releases it. Nothing reaches a learner unchecked." },
    { icon: "book", title: "Only your course material", text: "The AI answers only from the notes and library of the course. It is told never to invent facts, and anything it cannot find in the course is flagged instead of guessed." },
    { icon: "search", title: "Every case name checked", text: "Case names in every draft are checked against the course library. Anything not found is flagged for the tutor before release." },
    { icon: "shield", title: "Child-safe Ask", text: "Children's questions are screened before and after the AI sees them. It only talks about their lessons, refuses unsafe topics, never asks for personal details and points a worried child to a trusted adult." },
    { icon: "users", title: "Parents see everything", text: "Parents can read every question their home schooled child asks and every answer, and children under 8 only learn with a parent signed in." },
    { icon: "clock", title: "Daily limits", text: "Questions per day are capped for every learner, so the helper supports study rather than replacing it." },
    { icon: "file", title: "Your data is not used for training", text: "Our AI provider, Anthropic, processes answers under commercial terms that do not allow it to train its systems on your data." },
    { icon: "megaphone", title: "Open about it", text: "Our privacy policy explains exactly what is processed by AI, by whom, and why." },
  ],
  linkLabel: "Read more about safety",
  pageLink: "/safety",
  privacyLabel: "Read the privacy policy",
  /** One short line per audience page, above the full list. */
  forAudience: {
    parents: "Your child never sees AI feedback you have not approved, and you can read every question they ask.",
    tutors: "Every draft waits for your approval, uses only your own material, and every case name is checked.",
    students: "Feedback you see has been checked by your tutor, and the helper answers only from your course.",
    centres: "Every tutor approves feedback before release, and AI only uses each course's own material.",
  } as Record<AudienceId, string>,
  meta: {
    title: "AI safety",
    description: "How NuLekol keeps AI safe: a person approves every piece of feedback, AI uses only the course material, references are checked, and children's questions are screened.",
  },
} as const;
