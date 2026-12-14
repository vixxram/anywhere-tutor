export type QuestionLevel = "recall" | "scenario" | "exam";

export type SubmissionStatus =
  | "submitted" // student has submitted, AI has not marked yet
  | "ai_marked" // AI first marking ready for the tutor
  | "feedback_drafted" // tutor notes turned into formal feedback, awaiting approval
  | "released"; // tutor approved; student can see it

export interface SeedTopic {
  slug: string;
  course: string;
  title: string;
  summary: string;
  subtopics: { title: string; body: string }[];
  authorities: { kind: "case" | "statute" | "source"; name: string; citation: string; note: string }[];
  questions: { level: QuestionLevel; prompt: string; outline: string }[];
  sampleSubmission?: { studentName: string; questionIndex: number; answer: string };
}

export interface Topic {
  id: number;
  course_id: number;
  status: "draft" | "published";
  slug: string;
  course: string;
  title: string;
  summary: string;
}

export interface Subtopic {
  id: number;
  topic_id: number;
  position: number;
  title: string;
  body: string;
}

export interface Authority {
  id: number;
  topic_id: number;
  kind: "case" | "statute" | "source";
  name: string;
  citation: string;
  note: string;
}

export interface Question {
  id: number;
  topic_id: number;
  level: QuestionLevel;
  prompt: string;
  outline: string;
  status: "draft" | "approved";
  source: "tutor" | "ai" | "past_paper";
  paper_label: string | null;
  import_id: number | null;
}

export interface Submission {
  id: number;
  question_id: number;
  user_id: number;
  answer: string;
  status: SubmissionStatus;
  ai_marking: string | null; // JSON of Marking
  tutor_notes: string | null;
  feedback: string | null;
  corrected_answer: string | null;
  review_started_at: string | null;
  tutor_seconds: number | null;
  edited_by_tutor: number;
  mock_attempt_id: number | null;
  final_mark: number | null;
  created_at: string;
  released_at: string | null;
}

export interface CitationFlag {
  text: string; // the case name as written
  inLibrary: boolean;
  matched?: string; // library authority it matched
}

export interface Marking {
  issues: { issue: string; status: "found" | "partial" | "missed"; comment: string }[];
  authorities: { name: string; used_well: boolean; comment: string }[];
  strengths: string[];
  weaknesses: string[];
  provisional_grade: string;
  summary: string;
  // added by the app, not the model:
  citation_check?: CitationFlag[];
  demo?: boolean;
}

export interface Recording {
  id: number;
  topic_id: number;
  title: string;
  recorded_on: string | null;
  video_url: string | null;
  transcript: string;
  include_in_ai: number;
  status: "draft" | "published";
}

export interface MockPaper {
  id: number;
  course_id: number;
  title: string;
  instructions: string;
  duration_minutes: number;
  answers_required: number;
  status: "draft" | "published";
}

export interface MockAttempt {
  id: number;
  paper_id: number;
  user_id: number;
  started_at: string;
  deadline_at: string;
  submitted_at: string | null;
  late: number;
}
