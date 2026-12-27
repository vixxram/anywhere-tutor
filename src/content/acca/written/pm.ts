// Performance Management (PM): original written questions. Format: see ./parse.ts.
export const PM_WRITTEN = `
# w1 | Limiting factors and variances
## q1 | Kestrel Cycles
Kestrel Cycles makes three bicycles. All of them use the same welding machines, and only **5,000 machine hours** are available next month.

| Per unit | City | Trail | Cargo |
|---|---|---|---|
| Selling price ($) | 420 | 610 | 900 |
| Materials ($) | 150 | 210 | 330 |
| Labour ($) | 64 | 80 | 112 |
| Variable overheads ($) | 26 | 35 | 48 |
| Machine hours | 2 | 4 | 5 |
| Demand next month (units) | 900 | 700 | 300 |

Fixed costs are $240,000 a month. An outside maker has offered to supply finished Trail bicycles, to the same standard, for **$520 each**. Welding staff can work overtime, which adds a premium to the cost of each extra machine hour.
### a | 8 | Calculate the production plan that gives the most profit next month, and that profit, if Kestrel makes everything itself.
+1 Hours needed for full demand (6,100) compared with hours available, so machine hours are limited
+2 Contribution per unit: $180, $285 and $410
+2 Contribution per machine hour: $90, $71.25 and $82
+1 Ranking: City, Cargo, Trail
+1 Plan: 900 City, 300 Cargo, 425 Trail
+1 Profit of $166,125
@
Full demand needs (900 × 2) + (700 × 4) + (300 × 5) = 6,100 hours. Only 5,000 are available, so machine hours are the limiting factor.

| | City | Trail | Cargo |
|---|---|---|---|
| Contribution per unit ($) | 180 | 285 | 410 |
| Machine hours | 2 | 4 | 5 |
| Contribution per hour ($) | 90.00 | 71.25 | 82.00 |
| Rank | 1 | 3 | 2 |

| | Units | Hours | Contribution ($) |
|---|---|---|---|
| City | 900 | 1,800 | 162,000 |
| Cargo | 300 | 1,500 | 123,000 |
| Trail (1,700 ÷ 4) | 425 | 1,700 | 121,125 |
| **Total** | | **5,000** | **406,125** |

Profit = $406,125 − $240,000 = **$166,125**.
### b | 4 | Calculate how much profit rises if Kestrel buys the Trail bicycles it cannot make, and name two other things to check before it accepts the offer.
+1 Shortfall of 275 units
+1 Contribution of $90 on each unit bought in
+1 Extra profit of $24,750
+0.5 First point to check, explained (quality, reliable delivery, price held)
+0.5 Second point to check, explained (secrets, customer image, staff morale)
@
Shortfall = 700 − 425 = 275 units. Contribution on each one bought in = $610 − $520 = $90. Extra profit = 275 × $90 = **$24,750**.

Before accepting, Kestrel should check:

- **Quality and delivery.** A poor weld would harm Kestrel's name and could injure a rider, so it needs samples and a delivery promise.
- **How long the price holds.** If the supplier raises the price once Kestrel depends on it, the $90 disappears.
### c | 4 | Explain the shadow price of a machine hour, state its value here, and say how many extra hours Kestrel should want at that value.
+1 Definition: the extra contribution from one more unit of the scarce resource
+1 Value of $71.25, because extra hours would make Trail
+1 It is the most Kestrel should pay above the normal cost of an hour
+1 Up to 1,100 extra hours, when demand for Trail is met
@
The shadow price is the extra contribution earned from **one more machine hour**. The next hour would make Trail bicycles, so it is worth **$71.25** ($285 ÷ 4).

It is the highest **premium** Kestrel should pay for an hour, on top of the normal cost already in the figures. If overtime adds less than $71.25 an hour, it is worth working.

This value holds for the 275 Trail bicycles not made, which is 275 × 4 = **1,100 hours**. After that, demand is met and another hour is worth nothing.

If Trail can also be bought in at $520, making one saves only $285 − $90 = $195, or $48.75 an hour, so the premium worth paying would fall.
### d | 4 | Discuss two weaknesses of using this plan to run the business.
+2 First weakness, explained and linked to Kestrel
+2 Second weakness, explained and linked to Kestrel
@
**It looks at one month only.** Cutting Trail by 275 units may send its customers to rivals for good. Some customers may want to buy City and Trail together, for example a cycle-hire firm, so the lost sales could be larger than the plan shows.

**It treats all the figures as certain and in proportion.** Demand is a forecast, and labour is assumed to rise and fall with units. If welders are paid a fixed monthly wage, labour is not a saving when fewer Trail are made, the contribution per hour changes, and the ranking could change with it. Kestrel should test the plan with other demand and cost figures.
## q2 | Dalia Foods
Dalia Foods makes one ready meal. Its budget for the year was 10,000 cases, which was 5% of an expected market of 200,000 cases. The standard contribution is **$14 a case**. Each case should use **5 kg** of vegetables at **$4 per kg**.

The actual results were:

- 11,000 cases made and sold, in a market of 230,000 cases.
- 57,200 kg of vegetables bought and used, at a cost of $251,680.

After a storm, the market price of the vegetables rose to $4.50 per kg for everyone. The crop was also of lower quality, so a fair standard would have been 5.1 kg a case.
### a | 8 | Calculate the planning and operational variances for the price and for the usage of materials.
+1 Actual price of $4.40 per kg
+1.5 Price planning variance: $28,600 adverse
+1.5 Price operational variance: $5,720 favourable
+1 Standard usage of 55,000 kg and revised usage of 56,100 kg
+1.5 Usage planning variance: $4,400 adverse
+1.5 Usage operational variance: $4,400 adverse
@
Actual price = $251,680 ÷ 57,200 = $4.40 per kg.

**Price**

- Planning: ($4.00 − $4.50) × 57,200 = **$28,600 adverse**
- Operational: ($4.50 − $4.40) × 57,200 = **$5,720 favourable**
- Check: the total is ($4.00 − $4.40) × 57,200 = $22,880 adverse.

**Usage** (at the standard price of $4)

- Original standard: 11,000 × 5 kg = 55,000 kg. Revised: 11,000 × 5.1 kg = 56,100 kg.
- Planning: (55,000 − 56,100) × $4 = **$4,400 adverse**
- Operational: (56,100 − 57,200) × $4 = **$4,400 adverse**
- Check: the total is (55,000 − 57,200) × $4 = $8,800 adverse.
### b | 4 | Calculate the market size and market share variances.
+1 Expected sales in the actual market: 11,500 cases
+1.5 Market size: $21,000 favourable
+1.5 Market share: $7,000 adverse
@
At 5% of the actual market, Dalia would have sold 230,000 × 5% = 11,500 cases.

- **Market size:** (11,500 − 10,000) × $14 = **$21,000 favourable**
- **Market share:** (11,000 − 11,500) × $14 = **$7,000 adverse**
- Check: the sales volume variance is (11,000 − 10,000) × $14 = $14,000 favourable.
### c | 8 | Discuss the performance of the purchasing manager, the production manager and the sales manager.
+2 Purchasing: beat the market price; the adverse price variance was outside their control
+1 Purchasing: check whether the lower price brought still worse quality
+2 Production: used 1,100 kg more than the fair standard; half of the total variance was not their fault
+1 Production: possible causes, such as waste, training or poorer ingredients
+2 Sales: volume rose only because the market grew; share fell from 5% to about 4.8%
+1 A link between departments or a caution about how the revised standards were set
@
**Purchasing manager.** The total price variance of $22,880 adverse looks poor, but the storm raised the price for everyone. That is the planning variance, and nobody at Dalia could control it. Against the real market price the manager saved $5,720, which is good. It is worth asking how: if the cheaper vegetables were also the worst ones, the saving may have caused waste in the kitchen.

**Production manager.** Half of the $8,800 usage variance comes from the poor crop. The other half, 1,100 kg, is waste beyond a fair standard. It is about 2% over, so it is not alarming, but the manager should look at handling, training and the batches that were bought most cheaply.

**Sales manager.** Selling 1,000 cases more than budget hides a problem. The market grew by 15%, and sales grew by only 10%. Dalia's share fell from 5% to 4.8% (11,000 ÷ 230,000), which cost $7,000. The manager should find out who took those customers and why.

**A caution.** These judgements depend on the revised standards. If managers choose them after the event, they can make any result look good, so the revised price and usage should come from outside evidence, such as published market prices.
# w2 | Costing methods and divisions
## q1 | Lumen Lighting
Lumen Lighting makes two lamps, Standard and Design. It adds overheads to each lamp at one rate per direct labour hour. The managing director is pleased with Design, but sales of Standard are falling because rivals sell a similar lamp for less.

| | Standard | Design |
|---|---|---|
| Units made and sold | 20,000 | 4,000 |
| Selling price ($) | 36 | 72 |
| Direct materials per unit ($) | 14 | 26 |
| Direct labour hours per unit (at $12) | 0.5 | 1 |
| Machine hours per unit | 1 | 2 |
| Machine set-ups in total | 20 | 50 |
| Inspections in total | 60 | 150 |
| Orders sent out in total | 100 | 180 |

Overheads for the year:

| Activity | Cost ($) |
|---|---|
| Machine set-ups | 84,000 |
| Inspections | 63,000 |
| Sending out orders | 56,000 |
| Running the machines | 77,000 |
| **Total** | **280,000** |
### a | 4 | Calculate the full cost and the profit per unit of each lamp with the present method.
+1 Total labour hours of 14,000 and a rate of $20 an hour
+1 Overhead per unit of $10 and $20
+1 Full cost of $30 and $58
+1 Profit of $6 and $14
@
Labour hours = (20,000 × 0.5) + (4,000 × 1) = 14,000. Rate = $280,000 ÷ 14,000 = $20 an hour.

| Per unit ($) | Standard | Design |
|---|---|---|
| Materials | 14 | 26 |
| Labour | 6 | 12 |
| Overheads | 10 | 20 |
| **Full cost** | **30** | **58** |
| Selling price | 36 | 72 |
| **Profit** | **6** | **14** |
### b | 8 | Calculate the full cost and the profit per unit of each lamp with activity based costing.
+2 Cost driver rates: $1,200 a set-up, $300 an inspection, $200 an order, $2.75 a machine hour
+2 Overheads of Standard: $117,000 in total
+2 Overheads of Design: $163,000 in total
+1 Overhead per unit of $5.85 and $40.75
+1 Profit of $10.15 and a loss of $6.75
@
| Activity | Cost ($) | Driver | Rate |
|---|---|---|---|
| Set-ups | 84,000 | 70 set-ups | $1,200 |
| Inspections | 63,000 | 210 inspections | $300 |
| Orders | 56,000 | 280 orders | $200 |
| Machines | 77,000 | 28,000 hours | $2.75 |

| Overheads ($) | Standard | Design |
|---|---|---|
| Set-ups | 24,000 | 60,000 |
| Inspections | 18,000 | 45,000 |
| Orders | 20,000 | 36,000 |
| Machines | 55,000 | 22,000 |
| **Total** | **117,000** | **163,000** |
| **Per unit** | **5.85** | **40.75** |

| Per unit ($) | Standard | Design |
|---|---|---|
| Materials and labour | 20.00 | 38.00 |
| Overheads | 5.85 | 40.75 |
| **Full cost** | **25.85** | **78.75** |
| Selling price | 36.00 | 72.00 |
| **Profit (loss)** | **10.15** | **(6.75)** |
### c | 5 | Explain why the two methods give such different results, and what Lumen's managers should do.
+1 Labour hours do not cause most of these overheads
+1 Design is made in small batches, so it uses many set-ups, inspections and orders
+1 Standard has been carrying part of Design's cost, so its price may be too high
+1 Action on Design: raise the price, larger batches, fewer inspections or a simpler design
+1 Action on Standard: room to cut the price and win back sales
@
Most of these overheads come from **set-ups, inspections and orders**, not from labour hours. Design is one sixth of the units but takes more than two thirds of the set-ups and inspections, because it is made in small batches. The old method spreads the cost by labour hours, so Standard has been paying for part of Design.

**Standard** earns $10.15, not $6. Lumen can cut its price to meet the rivals and still make a profit.

**Design** loses $6.75 on every lamp. Lumen should not drop it at once, because part of the overhead would stay. It should first try a higher price, larger batches with fewer set-ups, and quality built in so that fewer inspections are needed.
### d | 3 | Describe two difficulties Lumen may meet when it brings in activity based costing.
+1.5 First difficulty, explained
+1.5 Second difficulty, explained
@
**Time and cost.** Staff must collect data on every activity and driver, and keep it up to date. For a firm with two products this may cost more than it is worth, so a one-off study could be enough.

**Choosing the drivers.** Some costs have no clear driver, for example the factory rent, so part of the overhead is still shared out by judgement. Managers whose product suddenly shows a loss may argue about every choice.
## q2 | Norwick Group
Norwick Group has two divisions. Head office measures managers by **return on investment (ROI)**. The cost of capital is **12%**.

| | North | South |
|---|---|---|
| Controllable profit ($000) | 1,350 | 480 |
| Net assets ($000) | 7,500 | 2,000 |

Each division has the chance of a new project. North's would cost $1,000,000 and add $150,000 a year to profit. South's would cost $500,000 and add $70,000 a year.

South also makes a valve. The variable cost is $30. It sells valves to outside customers for $50, and each outside sale costs $4 in delivery that is not needed for sales inside the group. South can make 60,000 valves a year, and outside demand is 50,000. North needs 15,000 valves and can buy them outside for $44.
### a | 7 | Calculate the ROI and the residual income of each division, before and after its project.
+1 ROI before: 18% and 24%
+1.5 ROI after: 17.6% and 22%
+1.5 Residual income before: $450,000 and $240,000
+2 Residual income after: $480,000 and $250,000
+1 Conclusion: ROI falls although both projects earn more than 12%
@
| | North | South |
|---|---|---|
| ROI before | 1,350 ÷ 7,500 = **18%** | 480 ÷ 2,000 = **24%** |
| ROI after | 1,500 ÷ 8,500 = **17.6%** | 550 ÷ 2,500 = **22%** |
| Residual income before ($000) | 1,350 − 900 = **450** | 480 − 240 = **240** |
| Residual income after ($000) | 1,500 − 1,020 = **480** | 550 − 300 = **250** |

The projects return 15% and 14%. Both are above the 12% cost of capital, and residual income rises in both divisions. ROI falls in both.
### b | 5 | Discuss which measure head office should use to judge its managers.
+1 With ROI both managers would turn down good projects
+1 Residual income agrees with the group's interest here
+1 ROI is a percentage, easy to compare across divisions of different size
+1 Residual income favours large divisions and depends on the chosen cost of capital
+1 Reasoned advice, for example both together with non-financial measures
@
Judged by **ROI**, both managers would refuse their projects, because the figure they are judged on would fall. The group would lose two projects worth having. This is a lack of goal congruence.

**Residual income** charges each division for the capital it uses, so any project above 12% raises it. The managers' interest and the group's agree.

Residual income has limits. It is an amount, so a large division such as North looks better than South even though South earns more on each dollar. It also depends on the 12%, and South may be riskier than North. Both measures improve as old assets are written down, which can put managers off replacing them.

Head office should use **residual income for decisions** and keep ROI to compare the divisions, with a few measures such as quality, delivery and staff turnover.
### c | 8 | Advise how many valves South should sell to North, and the range of transfer prices that would make both divisions agree.
+1 South has spare capacity of 10,000 valves
+1.5 The lowest price for these is $30, the variable cost
+1.5 For the other 5,000 the lowest price is $46, as South gives up outside sales
+1 The highest price North will pay is $44
+1 So 10,000 inside the group and 5,000 from outside
+1 Group gain of $140,000 a year
+1 A price between $30 and $44 for the 10,000, with a sensible way to choose it
@
**The first 10,000 valves.** South can make 60,000 and sells 50,000 outside, so 10,000 of capacity is idle. These cost the group only the $30 variable cost. North would otherwise pay $44. The group gains 10,000 × ($44 − $30) = **$140,000** a year.

**The other 5,000.** South would have to turn away outside customers. It would lose $50 − $4 = $46 on each one, so it needs at least $46. North can buy at $44, so it is cheaper for the group if North buys these **5,000 from outside**.

**The price.** For the 10,000 valves, any price **between $30 and $44** leaves both divisions no worse off. At $30, South gains nothing and its manager has no reason to help. At $44, North gains nothing. A price near the middle, about $37, shares the gain. Another way is to charge the variable cost plus a yearly fixed fee.

North must agree to split its order, so head office should check that the outside supplier will still sell 5,000 at $44.
`;
