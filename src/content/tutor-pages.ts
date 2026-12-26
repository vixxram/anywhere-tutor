// Public pages for each kind of tutor (/for/<slug>), one per course type. All the
// wording is here as data so it can be edited, and later translated, in one place.
// Rules for this copy: every claim must match a feature NuLekol really has; no
// statistics, testimonials or customer names; never mention AI ("first marking",
// "typed up for you" and "study helper" are the agreed words); do not promote class
// recordings (switched off) or online card payments, email or WhatsApp reminders
// (built, but not connected to real accounts yet).

import type { CourseTypeId } from "@/content/course-types";

export interface TutorPage {
  slug: string;
  typeId: CourseTypeId;
  /** Icon name from components/icons.tsx. */
  icon: string;
  /** The card on the landing page. */
  card: { title: string; text: string };
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; text: string; points: string[] };
  /** The everyday problems this kind of tutor knows too well. */
  reality: { title: string; text: string; items: { title: string; text: string }[] };
  /** How NuLekol answers them: one block per part of the job. */
  answer: { title: string; text: string; blocks: { icon: string; title: string; text: string; points: string[] }[] };
  /** A course year or term, step by step, on NuLekol. */
  timeline: { title: string; text: string; steps: { when: string; title: string; text: string }[] };
  /** The tools and habits NuLekol replaces. */
  replaces: { title: string; rows: { before: string; after: string }[] };
  /** What the tutor's learners get. */
  learners: { title: string; text: string; points: string[] };
  faq: { q: string; a: string }[];
  cta: { title: string; text: string };
}

/** Shared by every tutor page: who owns what, said once. */
export const TUTOR_PAGE_COMMON = {
  trust: {
    title: "Your course, your name, your rules",
    items: [
      { icon: "check", title: "Nothing goes out unchecked", text: "Every piece of feedback waits for you. You correct it, approve it, and only then does the student see it." },
      { icon: "book", title: "Your material stays yours", text: "Your notes, questions and papers are used only inside your own course, for your own students." },
      { icon: "users", title: "Only your students get in", text: "Learners join with the code you give them, so each course and classroom stays private." },
    ],
  },
  otherTypes: "Other kinds of tutors",
  backHome: "Back to the home page",
  startCta: "Create a tutor account",
  startNote: "You need a tutor invite code from the NuLekol team to sign up. We set up your first course with you.",
  seeFeatures: "See every feature",
  sections: { reality: "Sound familiar?", answer: "How NuLekol helps", timeline: "Your year on NuLekol", replaces: "One place instead of many", learners: "For your learners", faq: "Questions" },
  replacesHead: { before: "Today", after: "On NuLekol" },
} as const;

export const TUTOR_PAGES: TutorPage[] = [
  {
    slug: "bar-exams",
    typeId: "bar_exam",
    icon: "scale",
    card: { title: "Bar exams", text: "Law coaches and Bar tutors" },
    meta: {
      title: "For Bar exam tutors",
      description:
        "Run your Bar exam course on NuLekol: notes from your own material, past papers as timed mocks, a first marking of every script that you check and approve, and a study plan to exam day.",
    },
    hero: {
      eyebrow: "For Bar exam tutors and law coaches",
      title: "Prepare more candidates for the Bar, without marking every night",
      text: "Your candidates need what only you can give them: the way you read a problem scenario, the authorities you trust, and honest feedback on every answer. NuLekol takes the admin and the first pass of marking off your desk, so your time goes on teaching.",
      points: ["A first marking waits on every script", "Case names checked against your own notes", "Past papers turned into timed mocks"],
    },
    reality: {
      title: "Bar coaching is more than the hours you spend teaching",
      text: "The live class is the easy part. The real work happens around it, often late at night.",
      items: [
        { title: "Marking piles up", text: "Every practice answer is a full problem scenario. Reading, marking and writing feedback for a whole cohort takes your evenings and weekends." },
        { title: "Half the teaching is only said out loud", text: "What you explain in class rarely makes it into the notes, so candidates who miss a session miss the point." },
        { title: "Past papers sit in a folder", text: "Years of past questions exist, but turning them into practice under exam conditions takes time you do not have." },
        { title: "You find out too late", text: "Without a clear picture of who is practising and how they score by topic, weak areas show up on exam day." },
      ],
    },
    answer: {
      title: "Built for the way Bar exams are set and marked",
      text: "Candidates are tested on problem scenarios answered as a practising lawyer would. NuLekol is set up for exactly that.",
      blocks: [
        {
          icon: "check",
          title: "Marking that starts half done",
          text: "When a candidate submits an answer, a first marking and draft feedback are prepared from your course material: the issues spotted, the law stated, how it was applied and whether there is a conclusion.",
          points: [
            "Every case name in an answer is checked against your own notes, and anything not found is flagged for you",
            "Turn your quick notes into clear written feedback, then edit it in your own words",
            "You set the final mark and release it. Candidates never see an unapproved draft",
          ],
        },
        {
          icon: "clock",
          title: "Past papers become exam practice",
          text: "Upload a past paper as a PDF. Its questions are set up for you, filed under the topics they test, and can become a timed mock in one step.",
          points: [
            "Timed mock papers in the real format, such as answer four of six in three hours",
            "Practice at three levels: recall, scenario and exam-style",
            "Quick quizzes for authorities and key rules that mark themselves",
          ],
        },
        {
          icon: "book",
          title: "Your notes, ready for candidates",
          text: "Upload your notes as a PDF, or simply take photos of handwritten pages. They are typed up as a draft for you to check, with every statute and case name kept exactly as you wrote it.",
          points: [
            "Topics organised the way you teach the syllabus",
            "Handouts view-only online, or downloadable, your choice",
            "A study helper that answers questions from your own notes, and says so when something is not covered",
          ],
        },
        {
          icon: "chart",
          title: "See every candidate's progress",
          text: "Marks by topic, mock results and attendance for each candidate, plus a clear list of who has gone quiet, so you can step in months before the exam.",
          points: ["Progress by topic for each candidate", "Attendance taken when candidates join class from the app", "A study plan that counts down to exam day"],
        },
      ],
    },
    timeline: {
      title: "From the first class to exam day",
      text: "A Bar course runs for months. Here is how the year looks with everything in one place.",
      steps: [
        { when: "Before the course", title: "Set up before the first class", text: "Create your course, upload your notes and past papers, and share a join code. Candidates are in the course the moment they sign up." },
        { when: "Every week", title: "Teach live, keep it all in one place", text: "Your class link, handouts and the week's practice questions sit together. Classes go straight into candidates' own calendars." },
        { when: "Mid-course", title: "Exam practice ramps up", text: "Timed mocks from real past papers. A first marking waits on each script, and you approve the feedback in a fraction of the time." },
        { when: "Final months", title: "Close the gaps", text: "Progress by topic shows who is weak where. Post a notice, set targeted questions, and follow up with the candidates who have gone quiet." },
      ],
    },
    replaces: {
      title: "Everything a Bar course needs, without the patchwork",
      rows: [
        { before: "Scripts marked from scratch with a red pen", after: "A first marking and draft feedback waiting for your approval" },
        { before: "Notes retyped or sent as blurry photos", after: "Photos or PDF typed up as a clean draft for you to check" },
        { before: "Past papers in a folder nobody opens", after: "Timed mocks in the real exam format" },
        { before: "Class times reposted in a chat group", after: "Classes in each candidate's own calendar, with the join link" },
        { before: "Fees tracked in a notebook", after: "Instalment schedules, receipts and due-date reminders" },
      ],
    },
    learners: {
      title: "What your candidates get",
      text: "A course that feels organised from day one, on any phone.",
      points: [
        "Your notes, handouts and past papers in one place",
        "Practice and timed mocks whenever they have an hour",
        "Feedback approved by you, never an unchecked draft",
        "A countdown study plan and progress by topic",
        "Answers between classes from your own course material",
      ],
    },
    faq: [
      { q: "Will the marking replace my judgement?", a: "No. The first marking is only a draft for you. You correct it, set the final mark and decide when it is released. Candidates only ever see feedback you approved." },
      { q: "What if a candidate cites a case that is not in my notes?", a: "It is flagged for you to check. Feedback is drafted only from your own course material, and any case name not found there is highlighted rather than accepted." },
      { q: "Can I use my existing past papers?", a: "Yes. Upload a past paper as a PDF and its questions are prepared for you, filed under the topics they test, ready to use as practice or as a timed mock." },
      { q: "I teach live on Zoom. Do I have to change?", a: "No. Keep the video tool you already use. NuLekol holds the link, puts each class in candidates' calendars and takes attendance when they join from the app." },
      { q: "Is my material shared with anyone else?", a: "No. Your notes and questions are used only inside your course, and only your candidates can join it." },
    ],
    cta: { title: "Bring your Bar course to NuLekol", text: "Spend your evenings on the candidates who need you, not on the first read of every script." },
  },
  {
    slug: "high-school-tuition",
    typeId: "school",
    icon: "school",
    card: { title: "High school tuition", text: "SC, HSC, O and A level" },
    meta: {
      title: "For high school tuition tutors",
      description:
        "Run your SC, HSC, O and A level tuition on NuLekol: groups with their own schedules, notes from phone photos, practice and timed papers, method marking you approve, fees and attendance in one place.",
    },
    hero: {
      eyebrow: "For high school tuition tutors",
      title: "Every tuition group organised, every student on track for the exam",
      text: "Grade 10 on Monday, Grade 12 on Wednesday, revision on Saturday. NuLekol keeps each group's classes, notes, homework, marks and fees in one place, so you can teach more students without more admin.",
      points: ["A classroom for each group, with its own code and schedule", "Handwritten notes typed up from a photo", "Fees, receipts and attendance included"],
    },
    reality: {
      title: "Tuition today means juggling a lot",
      text: "Good tutors are busy tutors. The busier you get, the more the admin gets in the way.",
      items: [
        { title: "Several groups, several chat groups", text: "Each class has its own schedule, worksheets and messages, and students still ask when the next class is." },
        { title: "Homework you cannot keep up with", text: "Checking every exercise and writing comments for each student is impossible once groups grow." },
        { title: "Chasing fees by message", text: "Keeping track of who has paid which month, and reminding the rest, takes time and is awkward." },
        { title: "No clear picture before the exam", text: "It is hard to see which chapters a student is weak in until mock results come back." },
      ],
    },
    answer: {
      title: "Made for chapter-by-chapter exam tuition",
      text: "Whether your students sit SC and HSC, O and A level or another school exam, NuLekol follows the syllabus the way you teach it.",
      blocks: [
        {
          icon: "users",
          title: "A classroom for every group",
          text: "Split your course into classrooms, each with its own schedule, live class link and join code. Share materials with the whole course or one group only.",
          points: ["Classes go straight into students' own phone calendars", "Attendance taken when students join class from the app", "One noticeboard post reaches the whole group"],
        },
        {
          icon: "pencil",
          title: "Practice that marks the method, not only the answer",
          text: "Quick checks, practice problems and exam questions for every chapter. Each written answer gets a first marking that credits the working, as a mark scheme would, and points to the exact step that went wrong.",
          points: ["Quick quizzes that mark themselves", "Timed papers in the exam format, such as Section A and two from Section B", "You check and approve the feedback before students see it"],
        },
        {
          icon: "book",
          title: "Notes without retyping",
          text: "Take photos of your handwritten notes or the syllabus, or upload a PDF. They are typed up as a draft for you to check, with every formula and number kept as you wrote it.",
          points: ["Worksheets view-only or downloadable", "Notes that open on any phone", "A study helper that explains from your own notes between classes"],
        },
        {
          icon: "wallet",
          title: "Fees sorted, without the awkward messages",
          text: "Set the fee for the course and split it into monthly instalments. Record each payment, issue a receipt, and let students see what is due and when.",
          points: ["An instalment schedule for each student", "Receipts ready to print or share", "Reminders before each due date"],
        },
      ],
    },
    timeline: {
      title: "A school year on NuLekol",
      text: "From the first lesson in January to the last paper before the exams.",
      steps: [
        { when: "Start of the year", title: "Open your groups", text: "Create a classroom for each group, add the timetable once and hand out the join codes. Fee schedules are set from day one." },
        { when: "Each week", title: "Teach, set, check", text: "Upload the chapter's notes, set practice questions and a quick quiz. Approve the feedback on written answers in minutes, not evenings." },
        { when: "Each term", title: "Spot who needs help", text: "Progress by chapter and attendance show who is slipping, while there is still time to fix it." },
        { when: "Before the exam", title: "Exam conditions at home", text: "Timed papers in the real format, a study plan that counts down to exam day, and revision notes in every student's pocket." },
      ],
    },
    replaces: {
      title: "Your whole tuition business, in one place",
      rows: [
        { before: "A chat group for every class", after: "A classroom per group with its own schedule and noticeboard" },
        { before: "Photocopied worksheets", after: "Materials online, view-only or downloadable" },
        { before: "Marking exercise books at night", after: "A first marking of every written answer, ready for you to approve" },
        { before: "A paper register", after: "Attendance taken when students join from the app" },
        { before: "A notebook of who has paid", after: "Instalment schedules, receipts and due-date reminders" },
      ],
    },
    learners: {
      title: "What your students get",
      text: "Everything for your class on the phone they already have, with nothing to install from an app store.",
      points: [
        "Notes and worksheets for every chapter",
        "Practice questions and quizzes any time",
        "Timed papers before the real exam",
        "Feedback approved by their tutor",
        "Their progress by chapter, and what fees are due",
      ],
    },
    faq: [
      { q: "Can I run several groups in one course?", a: "Yes. Create a classroom for each group. Each one has its own schedule, live class link and join code, and you choose which materials each group sees." },
      { q: "Does the marking understand working, not just final answers?", a: "Yes. The first marking credits method as well as the final answer, the way a mark scheme does, and shows where the working went wrong. You check it before it is released." },
      { q: "Do students need a computer?", a: "No. NuLekol works in any modern browser on phones, tablets and computers, and can be added to the home screen like an app." },
      { q: "Can I keep teaching face to face?", a: "Yes. You can use NuLekol for notes, homework, marking and fees around their in-person classes, and add a live link only when they teach online." },
      { q: "How do fees work?", a: "You set the course fee and its monthly instalments. Each payment you record gets a receipt, and students see what is due and when." },
    ],
    cta: { title: "Bring your tuition classes to NuLekol", text: "More students, less admin, and a clear picture of every one of them." },
  },
  {
    slug: "language-coaching",
    typeId: "language",
    icon: "globe",
    card: { title: "Language coaching", text: "English, French, IELTS, DELF" },
    meta: {
      title: "For language coaches",
      description:
        "Run your language coaching on NuLekol: units by level, writing tasks with corrections you approve, timed exam-style tasks for IELTS or DELF, materials and audio, and practice between lessons.",
    },
    hero: {
      eyebrow: "For language coaches",
      title: "Keep your learners practising between lessons",
      text: "Languages are learned in the hours between classes. NuLekol gives your learners units, practice and writing tasks they can do any time, and gives you corrected drafts to approve instead of a pile of essays.",
      points: ["Writing tasks with errors quoted and corrected", "Exam-style tasks for IELTS, DELF and more", "Groups by level, each with its own schedule"],
    },
    reality: {
      title: "The lesson is only an hour a week",
      text: "Progress depends on what learners do between lessons, and on how quickly they get feedback.",
      items: [
        { title: "Writing correction takes hours", text: "Every essay needs errors marked, corrections given and a comment on organisation and range. It adds up fast." },
        { title: "Learners stop practising", text: "Without structured work between lessons, many learners only use the language once a week." },
        { title: "Materials everywhere", text: "Worksheets, audio files and vocabulary lists end up scattered across email, chat and drives." },
        { title: "Mixed levels", text: "Beginners and exam candidates need different units, tasks and timetables." },
      ],
    },
    answer: {
      title: "Made for the way languages are coached",
      text: "Grammar and vocabulary practice, short writing tasks and full exam-style tasks, all built around your own units and rules.",
      blocks: [
        {
          icon: "pencil",
          title: "Writing feedback in a fraction of the time",
          text: "Each written task gets a first marking on task achievement, organisation, and range and accuracy of vocabulary and grammar. The learner's errors are quoted with the corrected form.",
          points: ["Map marks to a CEFR level or exam band", "Edit the draft in your own voice, then approve it", "Learners only see feedback you released"],
        },
        {
          icon: "clock",
          title: "Exam preparation built in",
          text: "Preparing learners for IELTS, DELF or another language exam? Set timed exam-style tasks with a word count, in the format they will face.",
          points: ["Timed tasks, such as two tasks of 150 words in an hour", "A ready 5-week course for TCF Canada and TEF Canada, with class plans, a practice bank and speaking cards", "Practice at three levels: vocabulary and grammar, short writing, exam-style", "Quick quizzes for vocabulary that mark themselves"],
        },
        {
          icon: "book",
          title: "Your units, your rules",
          text: "Upload lesson notes as a PDF or as photos, and they are typed up with your example sentences and vocabulary lists kept exactly as written.",
          points: ["Share worksheets, slides and audio, view-only or downloadable", "A study helper that explains grammar from your own rules, with short examples", "It says so when a question goes beyond your course"],
        },
        {
          icon: "users",
          title: "Groups by level",
          text: "Create a classroom for each level or exam group, each with its own schedule, live class link and join code.",
          points: ["Classes in learners' own calendars", "Attendance taken when learners join from the app", "Progress by unit for every learner"],
        },
      ],
    },
    timeline: {
      title: "A coaching cycle on NuLekol",
      text: "From placement to exam day, or simply from one level to the next.",
      steps: [
        { when: "Week one", title: "Place learners in groups", text: "Open a classroom for each level and share its join code. Units, materials and the timetable are ready when learners arrive." },
        { when: "Between lessons", title: "Practice every day", text: "Vocabulary quizzes, grammar practice and short writing tasks keep learners using the language all week." },
        { when: "After each task", title: "Corrections ready to approve", text: "Errors quoted and corrected, comments on organisation and range. You adjust and release." },
        { when: "Before the exam", title: "Real exam conditions", text: "Timed exam-style tasks and a study plan that counts down to the test date." },
      ],
    },
    replaces: {
      title: "All your coaching in one place",
      rows: [
        { before: "Essays corrected one by one", after: "Corrections and comments drafted, ready for you to approve" },
        { before: "Audio and worksheets sent by email", after: "Materials online, view-only or downloadable" },
        { before: "Learners who only practise in class", after: "Quizzes, practice and writing tasks between lessons" },
        { before: "One timetable for every level", after: "A classroom per level, each with its own schedule" },
        { before: "Payments tracked by hand", after: "Instalment schedules, receipts and due-date reminders" },
      ],
    },
    learners: {
      title: "What your learners get",
      text: "A clear path through each level, on the phone they already have.",
      points: [
        "Units, vocabulary and audio in one place",
        "Practice and quizzes any time",
        "Written work corrected, with every error explained",
        "Timed exam-style tasks before the test",
        "Answers to grammar questions between lessons",
      ],
    },
    faq: [
      { q: "Can I prepare learners for IELTS or DELF?", a: "Yes. Set timed exam-style tasks with the word count and format of the exam, and map marks to the band or level you use." },
      { q: "How is writing marked?", a: "Each task gets a first marking on task achievement, organisation, and range and accuracy. Errors are quoted with the corrected form. You edit and approve before the learner sees it." },
      { q: "Can I share audio?", a: "Yes. Share audio, slides and worksheets with the whole course or one group, as view-only or downloadable." },
      { q: "What about speaking practice?", a: "Speaking happens in your live classes, using the video tool you already like. NuLekol holds the link, puts classes in learners' calendars and takes attendance." },
      { q: "Can I teach more than one language?", a: "Yes. Create a separate course for each language or exam, each with its own units, classrooms and join codes." },
    ],
    cta: { title: "Bring your language coaching to NuLekol", text: "Learners who practise every day, and corrections that no longer eat your weekends." },
  },
  {
    slug: "professional-exams",
    typeId: "professional",
    icon: "briefcase",
    card: { title: "Professional exams", text: "ACCA, CIMA, CFA and more" },
    meta: {
      title: "For professional exam lecturers",
      description:
        "Run your ACCA, CIMA, CFA or other professional exam programme on NuLekol: exam-standard questions, timed mocks, a first marking you approve, progress for working candidates, and a centre view for colleges.",
    },
    hero: {
      eyebrow: "For lecturers of ACCA, CIMA, CFA and other professional exams",
      title: "Exam-standard preparation for candidates who study around a job",
      text: "Your candidates work full time and study in the evenings. NuLekol gives them every lecture link, note and mock in one place on their phone, and gives you marked scripts to approve instead of a weekend of marking.",
      points: ["Exam-standard questions and timed mocks", "A first marking against the requirement", "A centre view across lecturers and classes"],
    },
    reality: {
      title: "Professional exams are unforgiving, and so is the calendar",
      text: "Candidates have little time, and lecturers have many scripts.",
      items: [
        { title: "Mock marking is the bottleneck", text: "Candidates need marked mocks with written feedback to pass, and each one takes time to mark properly." },
        { title: "Candidates who fall away", text: "Working candidates miss a week, then two. By the time you notice, the exam is close." },
        { title: "Content in too many places", text: "Slides, question banks, articles and past papers spread across drives and chat groups." },
        { title: "Running a programme, not one class", text: "Colleges need to see how each lecturer, paper and classroom is doing, without asking each person." },
      ],
    },
    answer: {
      title: "Built for exam-standard professional preparation",
      text: "Answering the requirement, applying knowledge to the scenario and showing workings: NuLekol is set up for the way professional bodies mark.",
      blocks: [
        {
          icon: "check",
          title: "Mock marking that starts half done",
          text: "Each script gets a first marking that credits every valid point and correct working, notes where the requirement was missed or knowledge was not applied, and comments on time per mark.",
          points: ["Drafted only from your own course material and standards", "You adjust the mark and the feedback, then release", "Candidates only see marking you approved"],
        },
        {
          icon: "clock",
          title: "Practise the real exam",
          text: "Knowledge checks, case questions and exam-standard questions for every topic, and timed mock papers in the exam's sections and timing.",
          points: ["Upload past or sample papers as PDF and turn them into timed mocks", "Quick quizzes for knowledge areas that mark themselves", "A study plan counting down to the sitting each candidate is aiming for"],
        },
        {
          icon: "chart",
          title: "Keep working candidates on track",
          text: "See activity and marks by topic for each candidate, and who has gone quiet, so you can step in early.",
          points: ["Progress by topic and mock results", "Attendance taken when candidates join class from the app", "One notice reaches the whole class"],
        },
        {
          icon: "layers",
          title: "Run a whole programme",
          text: "For colleges and training centres: several courses, each with its own lecturer and join code, and a centre view of performance across lecturers and classrooms.",
          points: ["A classroom for each intake or study mode", "Fee plans with monthly instalments and receipts", "Lecturers see only the courses they teach"],
        },
      ],
    },
    timeline: {
      title: "From enrolment to exam sitting",
      text: "Each paper follows the same organised rhythm.",
      steps: [
        { when: "Enrolment", title: "Candidates join in a minute", text: "Share a course or classroom code. Fee schedules, timetable and the study plan are ready when they sign in." },
        { when: "Teaching phase", title: "Learn around work", text: "Evening classes with one-tap join links, notes on the phone, and knowledge checks between sessions." },
        { when: "Revision phase", title: "Question practice and mocks", text: "Exam-standard questions and timed mocks. A first marking is ready for each script, and you approve the feedback." },
        { when: "Final weeks", title: "Targeted help", text: "Progress by topic shows who needs what. Set focused questions and reach the quiet candidates in time." },
      ],
    },
    replaces: {
      title: "Your programme, in one place",
      rows: [
        { before: "Mocks marked over the weekend", after: "A first marking on every script, ready for you to approve" },
        { before: "Question banks in shared drives", after: "Questions by topic and level, set as practice or timed mocks" },
        { before: "Candidates who quietly drop off", after: "A clear list of who has gone quiet, by classroom" },
        { before: "Asking each lecturer for updates", after: "A centre view of tutors, classrooms and results" },
        { before: "Fees tracked in a spreadsheet", after: "Instalment schedules, receipts and due-date reminders" },
      ],
    },
    learners: {
      title: "What your candidates get",
      text: "Everything for the paper in one place, built for studying in short evening sessions.",
      points: [
        "Every class, note and handout on their phone",
        "Exam-standard questions and timed mocks",
        "Marked mocks with feedback approved by their lecturer",
        "A study plan to the exam sitting",
        "Answers between classes from the course material",
      ],
    },
    faq: [
      { q: "Which professional exams does it suit?", a: "Any written professional exam, such as ACCA, CIMA or CFA. You set the topics, questions and mock format to match the paper you teach." },
      { q: "How is a mock marked?", a: "A first marking credits valid points and correct workings, notes where the requirement was not answered, and comments on time management. You check, adjust and approve it." },
      { q: "Can several lecturers work on one platform?", a: "Yes. Each course has its own lecturer, and the centre manager sees performance across lecturers, classrooms and candidates." },
      { q: "Will it use standards from the wrong year?", a: "Drafts use only the standards, rules and figures in your own course material, so you stay in control of what is current." },
      { q: "Can candidates study on the move?", a: "Yes. NuLekol works in any modern browser and can be added to the phone's home screen like an app." },
    ],
    cta: { title: "Bring your programme to NuLekol", text: "Exam-standard practice for your candidates, and your weekends back." },
  },
];

export function tutorPage(slug: string): TutorPage | undefined {
  return TUTOR_PAGES.find((p) => p.slug === slug);
}

export function tutorPageFor(typeId: CourseTypeId): TutorPage | undefined {
  return TUTOR_PAGES.find((p) => p.typeId === typeId);
}
