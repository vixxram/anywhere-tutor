import "server-only";
import type { ExamId } from "../info";
import { CFA } from "./cfa";
import { CIMA } from "./cima";
import { CGI } from "./cgi";
import { CIA } from "./cia";
import { CAMS } from "./cams";
import { CII } from "./cii";
import { PMP } from "./pmp";
import { CISA } from "./cisa";
import { ITIL } from "./itil";
import { NEBOSH } from "./nebosh";
import { CFA_FULL } from "../full/cfa";
import { CIMA_FULL } from "../full/cima";
import { CGI_FULL } from "../full/cgi";
import { CIA_FULL } from "../full/cia";
import { CAMS_FULL } from "../full/cams";
import { CII_FULL } from "../full/cii";
import { PMP_FULL } from "../full/pmp";
import { CISA_FULL } from "../full/cisa";
import { ITIL_FULL } from "../full/itil";
import { NEBOSH_FULL } from "../full/nebosh";
import { CFA_MORE } from "../more/cfa";
import { CIMA_MORE } from "../more/cima";
import { CGI_MORE } from "../more/cgi";
import { CIA_MORE } from "../more/cia";
import { CAMS_MORE } from "../more/cams";
import { CII_MORE } from "../more/cii";
import { PMP_MORE } from "../more/pmp";
import { CISA_MORE } from "../more/cisa";
import { ITIL_MORE } from "../more/itil";
import { NEBOSH_MORE } from "../more/nebosh";

/** Each exam's text: the first ten lessons, then the ones in full/ that complete its official syllabus. */
export const EXAM_TEXT: Record<ExamId, string> = {
  cfa: `${CFA}
${CFA_FULL}`,
  cima: `${CIMA}
${CIMA_FULL}`,
  cgi: `${CGI}
${CGI_FULL}`,
  cia: `${CIA}
${CIA_FULL}`,
  cams: `${CAMS}
${CAMS_FULL}`,
  cii: `${CII}
${CII_FULL}`,
  pmp: `${PMP}
${PMP_FULL}`,
  cisa: `${CISA}
${CISA_FULL}`,
  itil: `${ITIL}
${ITIL_FULL}`,
  nebosh: `${NEBOSH}
${NEBOSH_FULL}`,
};
export const EXAM_MORE: Record<ExamId, string> = { cfa: CFA_MORE, cima: CIMA_MORE, cgi: CGI_MORE, cia: CIA_MORE, cams: CAMS_MORE, cii: CII_MORE, pmp: PMP_MORE, cisa: CISA_MORE, itil: ITIL_MORE, nebosh: NEBOSH_MORE };
