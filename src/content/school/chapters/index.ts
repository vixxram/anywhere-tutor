import * as h from "./hsc";
import * as n from "./nce";
import * as p from "./primary";
import * as s from "./sc";

/** Chapters written for the school programme, by "grade.subject". Everything else comes from the home school. */
export const WRITTEN: Record<string, string> = {
  "4.science": p.SCIENCE_4,
  "5.science": p.SCIENCE_5,
  "4.history_geo": p.HISTGEO_4,
  "5.history_geo": p.HISTGEO_5,
  "7.bee": n.BEE_7,
  "8.bee": n.BEE_8,
  "9.bee": n.BEE_9,
  "7.ict": n.ICT_7,
  "8.ict": n.ICT_8,
  "9.ict": n.ICT_9,
  "10.accounting": s.ACCOUNTING_10,
  "11.accounting": s.ACCOUNTING_11,
  "12.accounting": h.ACCOUNTING_12,
  "13.accounting": h.ACCOUNTING_13,
  "10.economics": s.ECONOMICS_10,
  "11.economics": s.ECONOMICS_11,
  "12.economics": h.ECONOMICS_12,
  "13.economics": h.ECONOMICS_13,
  "10.business": s.BUSINESS_10,
  "11.business": s.BUSINESS_11,
  "12.business": h.BUSINESS_12,
  "13.business": h.BUSINESS_13,
  "10.computer": s.COMPUTER_10,
  "11.computer": s.COMPUTER_11,
  "12.computer": h.COMPUTER_12,
  "13.computer": h.COMPUTER_13,
};
