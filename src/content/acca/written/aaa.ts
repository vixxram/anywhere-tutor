// Advanced Audit and Assurance (AAA-INT): original written questions. Format: see ./parse.ts.
export const AAA_WRITTEN = `
# w1 | Planning a group audit, and finishing one
## q1 | Solara Group
You are a manager in Whitfield & Co, planning the audit of the **Solara Group** for the year to **31 December 20X6**. Solara installs solar panels and sells the power from its own solar farms. It has been a client for three years. Draft group figures:

| $ million | 20X6 | 20X5 |
|---|---|---|
| Revenue | 186 | 142 |
| Profit before tax | 11.6 | 12.4 |
| Total assets | 240 | 175 |
| Cash | 2.1 | 14.8 |
| Loans | 96 | 48 |

- **Contracts.** Installation contracts last up to 18 months. Revenue is recognised over time, using the engineers' estimate of the work completed. At the year end $31 million has been recognised but not yet invoiced (20X5: $14 million).
- **Purchase of Ventis.** On 1 October 20X6 Solara bought 100% of Ventis, a company in another country, for $40 million. Another $8 million will be paid if Ventis reaches a profit target in 20X7. This is mentioned in the draft notes only. Ventis is audited by a local firm, Oduya & Partners. Goodwill of $19 million was calculated by the finance director in one afternoon.
- **Solar farms.** The solar farms cost $70 million. The land must be returned to its first condition after 25 years. No provision has been made, "because it is so far away". In November the government reduced the price that it pays for solar power by 30%.
- **Loans.** The bank can demand its money if profit before interest is less than three times the interest. The finance director says that Solara is "just above it".
- The chief executive wants to sell shares on the stock exchange in 20X7 and has asked Whitfield & Co to help promote the sale.
### a | 14 | Write a briefing note for the audit partner that evaluates the risks of material misstatement to be considered in planning the audit.
+2.5 Contract revenue: judgement, uninvoiced amounts up by 121% while revenue rose by 31%
+2 Goodwill and Ventis: fair values, cut-off of three months' results, translation
+1.5 The $8 million should be recorded at fair value as part of the price
+2 Provision to restore the land, at present value, added to the cost of the farms
+2 Solar farms: a fall of 30% in price is a sign of impairment
+2 Loan condition and cash: loans may be current, going concern may be in doubt
+1 Pressure to show good figures before the share sale
+2 Materiality worked out, and risks ranked against it
@
**Briefing note. To: audit partner. Subject: Solara Group, risks of material misstatement**

**Materiality.** Profit before tax is $11.6m, and 5% gives about $0.6m. Total assets are $240m, and 1% gives $2.4m. Profit is under pressure and matters for the share sale, so I suggest starting near **$0.6m**. Every matter below is larger than that.

**1. Contract revenue: the greatest risk.** Revenue rose by 31%, but the part not invoiced rose by **121%**, from $14m to $31m. It now stands at 17% of revenue. It depends on the engineers' own estimates. Work may be recognised too early, or customers may dispute it. Revenue and contract assets may be overstated.

**2. Price of Ventis.** Under IFRS 3 the **$8m that may be paid later** is part of the price, at fair value on 1 October. It is only in the notes, so goodwill and liabilities are understated. The other side of the calculation is weak too: fair values of Ventis's assets, such as customer contracts and licences, were set in an afternoon. Goodwill of $19m is probably wrong. Only three months of Ventis's results belong in the group, translated at the right rates.

**3. The solar farms.** There is a duty today to restore the land in 25 years. A long time makes the present value smaller, but does not remove it. A **provision** is needed, added to the cost of the farms. Interest and depreciation follow.

A cut of 30% in the price of power is a clear **sign of impairment**. The farms are $70m, 29% of the group's assets. A test under IAS 36 is needed, and the new goodwill should be tested as well.

**4. Loans and cash.** Loans have doubled to $96m and cash has fallen from $14.8m to $2.1m. If the corrections above reduce profit, the condition on interest may already be **broken**. Then the loans are current liabilities, and Solara may not be able to continue.

**5. Pressure from the share sale.** Management wants strong growth on paper. This raises the risk in every estimate above, and all of the errors found so far improve the figures.

**Most important:** contract revenue, then the loan condition, because it depends on all of the others.
### b | 6 | Explain what Whitfield & Co must do before it uses the work of Oduya & Partners.
+1 Whitfield is fully responsible for the group opinion
+1.5 Check independence and ethics, skill, and the local regulation of the firm
+1 Send clear instructions: work, materiality for Ventis, dates and risks
+1 Discuss the risks with them, and take part in the assessment
+1.5 Review their work, more deeply for high risks; do more if it is not enough
@
Whitfield & Co signs the group report and is **fully responsible** for it. It cannot blame Oduya & Partners.

1. **Learn about the firm.** Is it independent of Solara and Ventis under the same ethical rules? Does it have people who know IFRS and this industry? Who inspects its work?
2. **Send instructions.** These set out the work needed, the materiality for Ventis (lower than for the group), the risks we see, the dates and the form of the report.
3. **Plan together.** We discuss the risks at Ventis, such as contract revenue and the profit target that decides the $8m. The sellers have a reason to push profit up in 20X7.
4. **Review.** We read their summary and, for high risks, their files. We attend the final meeting, in person or by video. If the work is not enough, we ask for more or do it ourselves.
### c | 5 | Discuss the ethical issues in the request to help promote the sale of shares.
+1.5 Advocacy threat: speaking for the client
+1 Self-interest: a fee that depends on the success of the sale
+1.5 Promoting, dealing in or underwriting shares of an audit client is not allowed
+1 What may be possible: a report on financial information, by a separate team, with approval
@
Promoting the shares would make the firm **speak for its client**. Investors could no longer believe that its opinion on the accounts is independent. This is an **advocacy** threat, and nothing makes it small enough. The ethical code does not allow an auditor to promote, deal in or underwrite the shares of an audit client.

A fee linked to the sale would also be a **self-interest** threat: the firm would want good figures.

The firm should **refuse** and explain why to the chief executive and to those charged with governance. It may be able to report on the financial information in the sale document, which is normal work for an auditor. A different team should do it, for a fixed fee, after approval by those charged with governance. After the sale Solara will be a public interest entity, and stricter rules will apply.
## q2 | Merrin Toys and Whitfield & Co
You are reviewing the files of **Merrin Toys** for the year to 30 September 20X6. The audit report is due next week. Profit before tax is **$3.0 million** and total assets are $27 million.

1. **Recalled toy.** In November 20X6 Merrin recalled a toy, because small parts came off. All of the toys had been sold before the year end. Lawyers expect claims of about $900,000. The directors have added a note, but no provision. The audit file says: "Discussed with the finance director. He is confident that claims will be small. No further work."
2. **Inventories.** Whitfield & Co could not attend the count at a store abroad that held toys of $420,000, because of a storm. The team has done no other work on them.
3. **Letter from a member of staff.** A buyer wrote to the audit team that the purchasing director accepts gifts from a supplier in China, and that prices are "20% above the market". The senior put the letter in the file and told no one.
4. The audit manager, who is leaving the firm next month, reviewed the whole file in two hours.
### a | 13 | For matters 1 and 2, comment on the evidence, say what more should be done, and explain the effect on the audit report if nothing changes.
+1.5 Recall: 30% of profit, material
+2 An adjusting event: the fault existed at the year end, so a provision is needed
+1.5 The evidence is weak: only the word of the finance director
+2 More work: the lawyers' letter, claims received, sales and returns, insurance
+2 If not corrected: material, not pervasive, so a qualified opinion because of a misstatement
+1.5 Inventories: 14% of profit; other procedures are possible, such as a later count and a roll-back
+2.5 If evidence cannot be found: a qualified opinion because of limited evidence; basis paragraph
@
**1. The recalled toy**

*Accounting.* Claims of $900,000 are 30% of profit before tax, which is **material**. The recall came after the year end, but the toys were faulty when they were sold. The recall gives evidence of a condition that already existed on 30 September, so this is an **adjusting event** under IAS 10. There is a present duty, payment is probable and there is an estimate. IAS 37 requires a **provision**. A note is not enough.

*Evidence.* The file has only the opinion of the finance director, who has a reason to keep profit up. The lawyers, who know more, disagree with him. That is not enough evidence.

*More work.* Obtain the lawyers' written estimate. Look at claims received to date. Compare the number sold with the number returned. Read the insurance policy, because money from the insurer is a separate asset and only counted if virtually certain. Check whether other toys use the same part, and discuss the matter with the directors.

*Report.* If the directors refuse, profit is overstated by $900,000. This is material, but limited to a few items, so the opinion is **qualified: "except for"**, because of a **misstatement**. The basis paragraph gives the amount.

**2. The store abroad**

*Evidence.* $420,000 is 14% of profit, which is material. A storm is a good reason to miss a count, but not to stop.

*More work.* Attend a count now and **work back** to 30 September with the records of deliveries and sales. Read the results of Merrin's own count. Look at sales of these toys after the year end. Ask the owner of the store for written confirmation. Check for damage from the storm, which would be an event after the year end.

*Report.* If none of this is possible, the auditor **could not obtain enough evidence**. The effect may be material but is not pervasive, so the opinion is **qualified: "except for the possible effects"**. If the other work succeeds, the report does not change.
### b | 6 | Explain how the letter from the buyer should be handled.
+1 A sign of possible fraud and bribery; it cannot be left in a file
+1 The senior should have told the manager and the partner at once
+1.5 Work: compare prices with other suppliers, review contracts and approval, talk to the buyer in confidence
+1.5 Tell those charged with governance, not the purchasing director; think about the law on reporting and on tipping off
+1 Effect on the audit: trust in management and other purchases
@
The letter suggests **bribery**, and perhaps purchases at false prices. Auditors must react to signs of fraud. The senior should have told the manager and the partner **the same day**.

**What to do now**

1. The partner decides on the next steps and speaks to the firm's own expert on fraud and money laundering.
2. The team compares the supplier's prices with offers from others, checks how the contract was approved, and looks for links between the director and the supplier.
3. Someone experienced talks to the buyer and protects their name.
4. The matter goes to **those charged with governance**, or the audit committee. It does not go to the purchasing director.
5. The firm checks whether local law requires a **report to the authorities**. If so, nobody may warn the people involved.

If the story is true, the team must think again about how far it can trust other answers from management, and about inventories that cost 20% too much.
### c | 6 | Evaluate the quality of this audit and recommend improvements for Whitfield & Co.
+1.5 Lack of professional scepticism: the finance director's word accepted
+1.5 Review: two hours, by one who is leaving, too late to act
+1 Training and guidance for the senior
+1 No plan for work that could not be done
+1 Firm: a review by a second partner, checks of finished files, time in budgets
@
**What went wrong**

- **Scepticism.** The team accepted the word of a director on the largest judgement in the file, against the view of lawyers.
- **Review.** A file with a recall, a missed count and an accusation of bribery cannot be reviewed in two hours. The review came at the end, when little time was left. The manager is leaving and may care less.
- **Direction.** The senior did not know what to do with the letter. Somebody should have told the team at the planning meeting whom to call.
- **Missing work.** Nobody asked what should replace the count.

**Improvements**

1. Managers review high-risk areas **while the work is going on**, and sign each one.
2. Partners stay in contact with the team each week.
3. A **second partner** looks at files with difficult judgements before the report is signed.
4. The firm trains all staff every year in scepticism, fraud and ethics.
5. When staff leave, their files go to someone else early.
6. The firm checks finished files and uses the results in pay and promotion, so that quality counts as much as speed.

The report for Merrin **should not be signed next week** unless the open work is done.
`;
