// Strategic Business Reporting (SBR-INT): original written questions. Format: see ./parse.ts.
export const SBR_WRITTEN = `
# w1 | Groups, ethics and judgement
## q1 | Ardent
Ardent reports in dollars ($). On **1 January 20X6** it bought 80% of Fjord, a company abroad that uses the krona (Kr) for all its business. Details:

- Ardent paid Kr 96 million. Fjord's identifiable net assets had a fair value of Kr 90 million. The non-controlling interest was measured at its fair value, Kr 22 million.
- Fjord made a profit of Kr 9 million in 20X6 and paid no dividend. Goodwill is not impaired.
- Exchange rates, in krona to the dollar: 4.0 on 1 January 20X6, 4.5 on average for 20X6, and 5.0 on 31 December 20X6.

On 1 January 20X6 Ardent also gave 500 share options to each of its 400 managers, who must stay for three years. The fair value of an option was $6 on that day. At the end of 20X6, 15% of the managers were expected to leave before the three years were over. At the end of 20X7 this was changed to 12%. The share price rose sharply in 20X7.
### a | 11 | Calculate the goodwill at 31 December 20X6 and the exchange differences on Fjord for 20X6, and explain where they are reported.
+2 Goodwill of Kr 28 million
+1.5 Goodwill at the closing rate: $5.6 million
+1.5 Exchange loss on goodwill: $1.4 million
+3 Exchange loss on net assets and profit: $4.7 million
+1 Reported in other comprehensive income and held in a separate reserve
+1 Shared: $4.88 million to Ardent and $1.22 million to the non-controlling interest
+1 Goodwill belongs to the foreign business, so it is translated at the closing rate each year
@
**Goodwill** is treated as an asset of the foreign business (IAS 21), so it is kept in krona and translated at the closing rate each year.

| | Kr m |
|---|---|
| Price paid | 96 |
| Non-controlling interest | 22 |
| Net assets | (90) |
| **Goodwill** | **28** |

| Goodwill | Kr m | Rate | $m |
|---|---|---|---|
| 1 January 20X6 | 28 | 4.0 | 7.0 |
| Exchange loss (balancing figure) | | | (1.4) |
| **31 December 20X6** | 28 | 5.0 | **5.6** |

| Net assets | Kr m | Rate | $m |
|---|---|---|---|
| 1 January 20X6 | 90 | 4.0 | 22.5 |
| Profit for the year | 9 | 4.5 | 2.0 |
| Exchange loss (balancing figure) | | | (4.7) |
| **31 December 20X6** | 99 | 5.0 | **19.8** |

The total exchange loss is 1.4 + 4.7 = **$6.1 million**. It is reported in **other comprehensive income**, not in profit, because it does not change the cash that Ardent will soon receive. It is held in a translation reserve.

The non-controlling interest is at fair value and so has a share of the goodwill. It takes 20% × 6.1 = $1.22 million, and Ardent takes $4.88 million.
### b | 6 | Explain how the group accounts would treat a sale of (i) 10% of the shares of Fjord, and (ii) 50% of the shares, leaving Ardent with significant influence.
+1.5 10%: control is kept, so it is a transaction between owners, with no profit or loss
+1.5 The difference goes to equity, and part of the translation reserve moves to the non-controlling interest
+1.5 50%: control is lost, so all of Fjord is removed and a profit or loss is worked out
+1.5 The 30% left is at fair value and then uses the equity method; the translation reserve goes to profit or loss
@
**(i) Selling 10%.** Ardent still has 70% and still controls Fjord. Under IFRS 10 this is a **transaction between owners**. There is no profit or loss and goodwill does not change. The non-controlling interest rises, together with its share of the translation reserve, and the difference from the cash received goes straight to equity.

**(ii) Selling 50%.** Ardent keeps 30% and **loses control**. It removes all of Fjord's assets, liabilities, goodwill and non-controlling interest. The profit or loss is the cash received, plus the fair value of the 30% kept, plus the non-controlling interest, less the net assets and goodwill. The exchange differences held in equity that belong to Ardent are **moved to profit or loss** at this point. From then on, the 30% is an associate and uses the equity method, starting from its fair value.
### c | 8 | Calculate the expense for the share options in 20X6 and 20X7, and explain why it is charged although no cash is paid and why the rise in the share price is ignored.
+1.5 20X6: $340,000
+2 20X7: $704,000 in total, less $340,000, so $364,000
+1 The other entry is to equity
+1.5 The managers' work is a cost: the company receives it and pays in shares
+1 Settled in equity: the fair value is fixed on the grant date
+1 If it were paid in cash, a liability would be measured again each year
@
| | 20X6 | 20X7 |
|---|---|---|
| Managers expected to stay | 400 × 85% = 340 | 400 × 88% = 352 |
| × 500 options × $6 | $1,020,000 | $1,056,000 |
| Part of the three years | 1/3 | 2/3 |
| Total to date | $340,000 | $704,000 |
| **Expense for the year** | **$340,000** | **$364,000** |

Entry: debit profit or loss, credit equity.

**Why charge it?** Ardent receives the managers' work and pays for it with something of value. If it paid them in cash, nobody would doubt the expense. Leaving it out would make a company that pays in options look more profitable than one that pays wages.

**Why ignore the share price?** Under IFRS 2, options settled in shares are measured at fair value on the **grant date**, when both sides agreed the deal. Later changes in price are gains or losses of the option holders. Only the **number** expected to vest is changed each year. If the managers were to receive cash based on the share price, Ardent would have a liability and would measure it again at each year end.
## q2 | Verity Homes
Verity Homes builds houses and is listed. The finance director, Paul, will receive a bonus if profit for the year to 31 March 20X7 is above $20 million. The draft profit is $20.6 million. You are a qualified accountant who reports to Paul. You have found these matters:

1. On 28 March Verity invoiced a customer for $4 million of roof panels, with a profit of $1.1 million. The panels are still in Verity's yard. The customer did not ask for this. Paul told the sales team to "help them by storing it", and the panels could still be sent to another customer.
2. Verity must clean up a building site under its licence. It expects to pay $5 million in two years. Its pre-tax discount rate for this is 6%. Nothing has been recorded. Paul says that "the site will add value one day, so we will wait".
3. An investor has asked why the annual report says nothing about how flooding and new energy rules will affect the company.

When you raised the first two matters, Paul said that your promotion depends on "being a team player".
### a | 11 | Explain the correct treatment of the roof panels and the clean-up, and calculate the effect on the draft profit.
+1 Revenue is recognised when control passes to the customer
+3 Bill-and-hold conditions: a real reason, goods set apart, ready to go, not available to others. Not met
+1 Revenue of $4 million removed, and profit falls by $1.1 million; panels back in inventories
+2 Provision: a present duty from the licence, probable, with an estimate
+1.5 Present value of $4.45 million
+1 If it relates to the cost of the site, it is added to the asset; if to damage already done to sell houses, it is an expense or part of inventories
+1.5 Conclusion: profit falls below $20 million, so there is no bonus
@
**Roof panels.** Under IFRS 15 revenue is recognised when the customer gets **control**. When goods stay with the seller, all of these must be true:

- there is a real reason for it, such as a request from the customer;
- the goods are set apart as the customer's;
- they are ready to be sent;
- the seller cannot use them or send them to someone else.

The customer did not ask, and Verity could still send them elsewhere. Control has not passed. The revenue of $4 million and its cost of $2.9 million are removed, the panels go back to inventories, and **profit falls by $1.1 million** to $19.5 million.

**Clean-up.** Under IAS 37 Verity has a present duty, from a licence it has already accepted and work it has already done. Payment is probable and there is an estimate. It must record a provision at present value: $5m ÷ 1.06² = **$4.45 million**. Future gains on the site do not matter.

The other side of the entry depends on the facts. If the duty arose on preparing land that is held to build houses for sale, the cost is part of inventories and reaches profit when houses are sold. If it arose on Verity's own long-term site, it is added to the asset and depreciated. If it comes from damage with no future benefit, it is an expense now. Even in the best case for Verity, profit is **below $20 million** once the panels are corrected.
### b | 8 | Discuss the ethical issues for Paul and for you, and what you should do.
+1.5 Paul: self-interest from the bonus, which harms his objectivity
+1.5 Integrity and professional behaviour: revenue that is not real misleads investors
+1.5 You: intimidation and self-interest from the promise of promotion
+1.5 First step: explain the standards to Paul in writing
+1.5 Then the audit committee or other directors, and advice from your professional body
+0.5 Keep records; do not sign accounts you know are wrong
@
**Paul.** His bonus gives him a **self-interest** in a profit above $20 million. Telling staff to hold goods so that a sale can be booked is not a mistake in judgement. It is meant to mislead, so it breaks **integrity** and **professional behaviour**. His argument about the site shows that he has lost his **objectivity**.

**You.** Your promotion has been linked to silence. That is an **intimidation** threat and a self-interest threat. If you prepare accounts that you know are misleading, you break the same rules as he does.

**What to do**

1. Write to Paul with the rules and the figures, and ask him to correct both items. Keep to the facts.
2. If he refuses, go to the audit committee or its chair. Use the company's whistleblowing procedure if there is one.
3. Ask your professional body for confidential advice, and think about legal advice.
4. Keep a dated record of what was said.
5. Do not put your name to the accounts. If nothing changes, you may have to leave. The external auditor can also be told about the issues.
### c | 6 | Write a short reply to the investor that explains why information about climate matters to them and what IFRS S1 and IFRS S2 ask for.
+1 Flooding and energy rules can change cash flows, asset values and the cost of money
+1 IFRS S1: material sustainability risks and opportunities that could affect the company's prospects
+2 IFRS S2: governance, strategy, risk management, and metrics and targets, with greenhouse gas emissions
+1 Link to the accounts: impairment, useful lives, provisions
+1 Honest about adoption: each country decides whether the standards are required
@
Thank you for your question. You are right to ask it.

Flooding can delay our sites, raise insurance and lower the value of land. New energy rules will change what it costs to build a house and which houses people want to buy. Both can change our **profits, our cash and what lenders charge us**, so they matter to an investor.

Two standards deal with this. **IFRS S1** asks a company to report the sustainability risks and opportunities that could reasonably affect its prospects. **IFRS S2** does the same for climate. It asks for four things:

- **governance:** who on the board is responsible;
- **strategy:** how climate changes our plans, with an analysis of different futures;
- **risk management:** how we find and rank these risks;
- **metrics and targets:** such as our greenhouse gas emissions, and how we are doing.

This information must agree with our accounts. For example, land that floods may be impaired. Each country decides whether these standards are compulsory. We will tell you in our next report how we plan to use them.
`;
