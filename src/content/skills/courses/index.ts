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
import { LEAD } from "./lead";
import { SALES } from "./sales";
import { TIME } from "./time";
import { STARTUP } from "./startup";
import { HR } from "./hr";
import { BOOKS } from "./books";
import { AML } from "./aml";
import { PRIVACY } from "./privacy";
import { ESG } from "./esg";
import { ENGLISH } from "./english";
import { FRENCH } from "./french";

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
  lead: LEAD,
  sales: SALES,
  time: TIME,
  startup: STARTUP,
  hr: HR,
  books: BOOKS,
  aml: AML,
  privacy: PRIVACY,
  esg: ESG,
  english: ENGLISH,
  french: FRENCH,
};
