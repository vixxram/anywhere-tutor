// The parts of each exam's official syllabus. The letter is the first letter of the lesson ids. `share` is the
// part of the exam in percent, as published by the exam body (the middle where it gives a range); left out
// where the body publishes none. Checked in December 2026. Safe to import anywhere.

import type { PaperId } from "../acca/info";
import type { ExamId } from "./info";

export type Area = { id: string; name: string; share?: number; /** The body's own figure, when it is a range. */ range?: string };

export const AREAS: Record<ExamId, Area[]> = {
  // 2027 topic weights on CFA Institute's Level I page.
  cfa: [
    { id: "a", name: "Ethical and professional standards", share: 12.5, range: "10 to 15%" },
    { id: "b", name: "Quantitative methods", share: 12.5, range: "11 to 14%" },
    { id: "c", name: "Economics", share: 7.5, range: "6 to 9%" },
    { id: "d", name: "Financial statement analysis", share: 12.5, range: "11 to 14%" },
    { id: "e", name: "Corporate finance", share: 7.5, range: "6 to 9%" },
    { id: "f", name: "Equities", share: 12.5, range: "11 to 14%" },
    { id: "g", name: "Fixed income", share: 12.5, range: "11 to 14%" },
    { id: "h", name: "Derivatives and risk management", share: 7.5, range: "6 to 9%" },
    { id: "i", name: "Alternative investments", share: 7.5, range: "6 to 9%" },
    { id: "j", name: "Portfolio construction", share: 10, range: "8 to 12%" },
  ],
  cima: [
    { id: "a", name: "E1: Managing finance in a digital world" },
    { id: "b", name: "P1: Management accounting" },
    { id: "c", name: "F1: Financial reporting" },
  ],
  cgi: [
    { id: "a", name: "Principles, codes and the governance professional" },
    { id: "b", name: "The board of directors" },
    { id: "c", name: "Reporting, audit and sustainability" },
    { id: "d", name: "Risk and internal control" },
    { id: "e", name: "Shareholders and executive pay" },
  ],
  cia: [
    { id: "a", name: "Foundations of internal auditing", share: 35 },
    { id: "b", name: "Ethics and professionalism", share: 20 },
    { id: "c", name: "Governance, risk management and control", share: 30 },
    { id: "d", name: "Fraud risks", share: 15 },
  ],
  cams: [
    { id: "a", name: "Risks and methods of financial crime" },
    { id: "b", name: "Global frameworks, governance and rules" },
    { id: "c", name: "Building a compliance programme" },
    { id: "d", name: "Tools and technologies" },
  ],
  // Questions for each learning outcome in the CII's exam guide; outcomes 4 and 5 are together in D.
  cii: [
    { id: "a", name: "Risk and insurance", share: 20 },
    { id: "b", name: "The insurance market", share: 22 },
    { id: "c", name: "Legal principles of insurance contracts", share: 42 },
    { id: "d", name: "Regulation, ethics and controls", share: 16 },
  ],
  pmp: [
    { id: "a", name: "People", share: 33 },
    { id: "b", name: "Process", share: 41 },
    { id: "c", name: "Business environment", share: 26 },
  ],
  cisa: [
    { id: "a", name: "Information systems auditing process", share: 18 },
    { id: "b", name: "Governance and management of IT", share: 18 },
    { id: "c", name: "Acquisition, development and implementation", share: 12 },
    { id: "d", name: "Operations and business resilience", share: 26 },
    { id: "e", name: "Protection of information assets", share: 26 },
  ],
  itil: [
    { id: "a", name: "Key concepts of digital products and services" },
    { id: "b", name: "The four dimensions" },
    { id: "c", name: "The value system, lifecycle and value streams" },
    { id: "d", name: "Management practices" },
    { id: "e", name: "AI and other frameworks" },
  ],
  nebosh: [
    { id: "a", name: "Why and how to manage health and safety" },
    { id: "b", name: "People, risk assessment and checking" },
    { id: "c", name: "Health hazards: noise, stress, lifting, substances" },
    { id: "d", name: "Safety hazards: workplace, machines, fire, electricity" },
  ],
};

/** The parts of a paper's syllabus, or none for the ACCA papers, whose lesson lists are short. */
export const areasOf = (paper: PaperId): Area[] => (AREAS as Partial<Record<PaperId, Area[]>>)[paper] ?? [];
