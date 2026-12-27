// DRAFT legal documents. They must be reviewed by a Mauritian lawyer and the
// placeholders in [square brackets] filled in before real students sign up.
// Bump the version whenever the text changes: users must accept the new version.

export const LEGAL_VERSIONS = {
  privacy: "2026-12-draft-17",
  terms: "2026-12-draft-4",
} as const;

export type LegalDoc = keyof typeof LEGAL_VERSIONS;

export const LEGAL_TITLES: Record<LegalDoc, string> = {
  privacy: "Privacy policy",
  terms: "Terms and conditions of enrolment",
};

export const LEGAL_TEXT: Record<LegalDoc, string> = {
  privacy: `> **Draft for legal review.** Not yet in force. Placeholders are in [square brackets].

## 1. Who we are

NuLekol is operated by [legal name of the business], [registered address], Mauritius ("we", "us"). We are the controller of your personal data under the **Data Protection Act 2017** of Mauritius. Contact: [privacy email].

[If required, our registration number with the Data Protection Office: ____.]

## 2. What we collect

- **Account details:** your name, email address and a securely hashed password.
- **Study activity:** the answers you submit, your tutor's feedback, your questions to the study helper, your quiz and flashcard results, the homework you complete, the days you study (for your study streak), and your progress.
- **Your private notes:** notes you write on a topic. Your tutor and other students cannot see them.
- **Scans:** photos of handwritten work and notes that you scan on the platform. A scan stays private to you until you share it with your tutor; your tutor may also scan your written work for you.
- **Enrolment and billing details:** the course you are enrolled in, your instalment schedule, payments and receipts. If you pay for a NuLekol plan (family, tutor or centre), the plan, the months, the amount and, for a transfer, the reference you give us. Online payments are handled by our payment provider, [Peach Payments]; you enter your card or wallet details on their page and we never see or store them.
- **Class attendance:** whether you attended each live class, as recorded by your tutor or when you join a class from the platform.
- **Contact for reminders:** if you choose, your mobile number, so we can send class, fee and course reminders by WhatsApp. Email reminders go to your account email; you can turn either off in the app at any time.
- **Noticeboard posts:** questions and replies you post on your course noticeboard.
- **Private messages:** messages you exchange with your tutor on the platform.
- **Family links:** if you share your family code with a parent or guardian, the link between your account and theirs. If you are a parent, your name, email and the children you follow.
- **Home schooling:** if you are a parent who home schools, the partner you invite to share it, and the child accounts you create: each child's name, date of birth, username and grade, the subjects you start, and your feedback on their work. For each home schooled child we also record their learning activity: which lessons they open and for how long they are active on them, quiz scores, finished lessons, flashcard reviews, and every question they ask the Ask helper with the answer shown.
- **Prof Lakaz:** if a parent starts a Prof Lakaz plan for their child, the child's grade, the days a week chosen, the level check results, and each finished sheet: the answers, the score and the time taken. The parent who runs the account sees all of it. When a child records their own reading, the recording stays in the browser on their device; it is never sent to us. Text is read aloud by the voices of the device or browser, which may be provided by its maker.
- **Exam school:** if you use the exam school (ACCA and other professional exams), the papers you choose, your exam dates, your practice answers and mock results, and the podcast episodes you finish. Answers given without a connection wait in your browser until they can be sent.
- **Mauritian School practice:** if you use the free school pages while signed in as a student, the lessons, practice, exam papers and games you finish, your scores and the questions to try again. A linked parent can see them. If you use them without an account, your progress is kept only in the browser of your device. When a paper is marked or questions are fetched, the answers reach our server without your name and are not stored. You can clear your progress on the My progress page.
- **Homework help by photo or voice:** a photo you send to the helper is used to prepare one answer and is not stored; the question read from it and the answer are kept with your questions. If you speak your question, your browser turns your voice into text, and its maker (for example Google or Apple) may process the sound to do so. We receive only the text.
- **Speaking practice:** the recordings you send to your tutor, the text of what you said, your speed and word counts, and the score and comments your tutor releases. Your browser may use its maker's service to turn your voice into text. We delete the sound after 180 days and keep the score.
- **Live classroom:** when you join, and your chat messages, poll answers, whiteboard marks and raised hand. Your voice and video go directly between the people in the class, or through a relay server when a network requires it; they are never recorded. A tutor may record the whiteboard and their own voice for a video lesson. The network address of your device is visible to the others in the call and to the public servers that help connect it (Cloudflare and Google).
- **Lesson bookings:** the lessons you book, change or cancel, lesson credits, and your tutor's notes on the lesson. If you ask for a trial lesson without an account: your name, email address, phone number if you give it, and your message. We remove these 90 days after the lesson.
- **Video lessons:** the videos you open and where you stopped. Some videos are on YouTube or Vimeo. They load only when you tap play, and that company then receives your device's address under its own privacy policy.
- **Games and leaderboards:** your answers and points in live games, and your place on your class leaderboard, shown to your class under a nickname in games. Your tutor can see your real name.
- **Written mock exams:** the answers you write, the marks you give yourself and, if you send a mock to a marker, their marks and comments.
- **Alerts:** if you turn on alerts on a phone or computer, the address your browser gives us for sending them. Alerts travel, encrypted, through the service of your browser's maker (Google, Apple, Mozilla or Microsoft). Turn them off on the Reminders page.
- **Saved lessons:** lessons you save for use without internet, and work done on them, stay in your browser until the work is sent. Signing out removes the lessons.
- **Tutor pay:** for tutors who work with a centre, their rate, the lessons counted and the payments recorded.
- **Technical data:** a session cookie that keeps you signed in, and basic server logs.

## 3. Why we use it

| Purpose | Legal basis |
| --- | --- |
| Providing the course, marking and feedback | Performance of our contract with you |
| Automated first marking and the study helper (see section 4) | Performance of contract, and your consent |
| Collecting course fees | Performance of contract |
| Keeping the platform secure | Our legitimate interests |
| Meeting legal obligations, e.g. accounting records | Legal obligation |

We do not sell your data and do not use it for advertising.

## 4. Automated processing and transfers outside Mauritius

To prepare a first marking, draft feedback and study-helper replies, your answers, questions, photos you send to the helper, the text of your speaking practice, written mocks you send to a marker, and the scans you ask feedback on are processed by automated software from our service provider **Anthropic**. Your tutor reviews all feedback before you see it. Anthropic processes this data in [the United States] under its commercial terms, which do not allow it to use the data to train its systems. Our hosting provider is [name, location].

These are transfers of personal data outside Mauritius. By accepting this policy you consent to them, as allowed by the Data Protection Act 2017. [Lawyer to confirm the appropriate basis and safeguards.]

## 5. Who sees your data

Your tutor, and our staff who run the platform. Other students cannot see your answers, marks, attendance or feedback. What you post on the course noticeboard can be seen by your tutor and the other students of that course or classroom.

Private messages with your tutor can be read by you, your tutor, our staff, and any parent or guardian linked to your account.

**Parents and guardians.** A parent can only follow you if you give them your family code, and you can remove them at any time under More › Family; you are told when a parent is linked. A linked parent sees your homework, the marks your tutor has released, your quiz scores, your class attendance, your study days, your topic levels and your fees, can read and write your private messages with your tutor, and gets a weekly summary of your week. They cannot see your answers, your feedback text, your private notes or the noticeboard, and cannot change anything in your account.

**Home schooled children.** A parent who home schools creates their child's account and gives consent for the child's data on the child's behalf (Data Protection Act 2017, section 30, for children under 16). Children under 8 cannot sign in alone; they learn only with their parent signed in. The parent who runs the account sees everything the child does on the platform: lessons opened and time spent, quiz scores, written answers, and every question the child asks the Ask helper with its answer. The Ask helper answers only from the child's lessons, refuses anything unsuitable for children, and alerts the parent if a question suggests the child may be upset or unsafe. The parent checks each written answer before any feedback reaches the child. The parent can invite their spouse or partner with a one-time partner code; the partner then sees and does everything the parent can for the home schooled children, until the parent removes them.

**VIS French calls.** If you have paid for the French calls run with **Vikesh Immigration Services** (VIS), the tutors of those calls and the owner of the platform can see your name, phone number, email address and the date you paid on NuLekol. VIS supplies this list live from its own client portal each time the page is opened. NuLekol does not keep it.

**ACCA markers.** A written mock you send for marking can be read by the ACCA markers chosen by the owner of the platform.

**Live classes and games.** The people in the same class see your name, your chat messages and raised hand, and your camera if you turn it on. A linked parent can book lessons and see them.

Service providers who act for us: our payment provider (for online payments), our email provider, and Meta's WhatsApp Business service (only if you turn on WhatsApp reminders).

## 6. How long we keep it

Account and study data: for the course and [12] months after it ends, then deleted or anonymised. Billing records: as long as the law requires, currently [7 years]. You can ask us to delete your account sooner (section 7), subject to records we must keep.

## 7. Your rights

Under the Data Protection Act 2017 you can ask to access, correct or erase your data, object to or restrict its processing, and withdraw consent at any time. Withdrawing consent to automated processing means your answers will be marked by your tutor only. Write to [privacy email]. You can also complain to the **Data Protection Office** of Mauritius.

## 8. Security

Passwords are stored as one-way hashes, connections are encrypted, and access to student data is limited to your tutor and platform staff.

## 9. Changes

If we change this policy we will ask you to review and accept the new version when you next sign in.`,

  terms: `> **Draft for legal review.** Not yet in force. Placeholders are in [square brackets].

These terms are an agreement between you and [legal name of the business] ("we") for your enrolment in the course and your use of NuLekol, an online platform on which tutors run their courses.

## 1. The course

The course runs from [start date] to [end date] and prepares you for [the examination or qualification, if any]. It includes live classes, course notes, practice questions, feedback reviewed by your tutor, and the study helper. We do not guarantee any examination result.

## 2. Course fee and monthly instalments

1. The course fee is **[amount] MUR for the whole course**.
2. You may pay it in **[number] monthly instalments of [amount] MUR**, due on the [day] of each month from [first due date].
3. **The full course fee is owed once you enrol.** Instalments are a way to pay it, not a charge per class. They remain payable **whether or not you attend classes or use the platform**.
4. If an instalment is more than [number] days late, we may suspend your access until it is paid. [Late fee, if any: ____.]
5. Cancellation and refunds: [cooling-off period, refund rules if you withdraw before the course starts, and any hardship policy. Lawyer to confirm against consumer protection law in Mauritius.]

You can pay instalments online on the platform (card or mobile wallet, where available) or as your tutor tells you. Each payment gets a receipt. We send reminders before an instalment is due and while it is overdue.

## 3. Your account

Keep your password private. The account is for you alone; do not share access, notes or recordings with anyone who is not enrolled.

## 4. Course materials

Notes, recordings, questions and model answers belong to your tutor ([name]) or to us. You may use them for your own study only. You may not copy, sell, publish or share them.

## 5. Feedback and the study helper

A first marking and draft feedback are prepared automatically, and your tutor reviews and approves them before you see them. The study helper answers from the course notes only and may still make mistakes. Nothing on the platform is professional advice (for example legal, financial or accounting advice); check important points with your tutor and the primary sources.

## 6. Academic integrity

Submit your own work. Do not use the platform to cheat in any examination.

## 7. Ending your enrolment

You may stop using the platform at any time, but section 2 still applies to the fee. We may end your access for serious or repeated breach of these terms.

## 8. Liability

[Limitation of liability, to be drafted by counsel.]

## 9. Law

These terms are governed by the laws of Mauritius, and the courts of Mauritius have jurisdiction.`,
};
