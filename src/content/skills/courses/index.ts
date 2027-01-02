import "server-only";
import type { SkillId } from "../info";
import { AI } from "./ai";
import { EXCEL } from "./excel";
import { POWERBI } from "./powerbi";
import { MARKETING } from "./marketing";
import { COMPUTER } from "./computer";
import { CYBER } from "./cyber";
import { PYTHON } from "./python";
import { SERVICE } from "./service";
import { PROJECT } from "./project";

/** Each course's lessons and questions. Format: ../../acca/parse.ts. */
export const SKILL_TEXT: Record<SkillId, string> = {
  ai: AI,
  excel: EXCEL,
  powerbi: POWERBI,
  marketing: MARKETING,
  computer: COMPUTER,
  cyber: CYBER,
  python: PYTHON,
  service: SERVICE,
  project: PROJECT,
  lead: "",
  sales: "",
  time: "",
  startup: "",
  hr: "",
  books: "",
  aml: "",
  privacy: "",
  esg: "",
  english: "",
  french: "",
};
