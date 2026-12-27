// Management Accounting (MA). Original notes, podcast scripts and questions. Format: see ../parse.ts.
export const MA = `
## a1 | Information, data and presentation | A
What managers need, where data comes from, sampling and charts.
@notes
- **Data** is raw facts; **information** is data processed to be useful.
- **Planning, control, decision-making:** the three uses of management information. Strategic, tactical and operational levels.
- **Sources:** internal or external; *primary* (collected for this purpose) or *secondary* (already exists).
- **Sampling:** random, systematic (every nth), stratified (by group in proportion), multistage, cluster, quota.
- **Charts:** line (trend), bar (compare), component bar or pie (parts of a whole), scatter (relationship between two variables).
- **Cost classification:** by element (material, labour, expenses), nature (direct, indirect), function (production, non-production), behaviour (fixed, variable, stepped, semi-variable).
- **Prime cost** = direct material + direct labour + direct expenses.
- **Responsibility centres:** cost, revenue, profit, investment.
@talk
A: What is the difference between data and information?
B: Data is a list of every sale this week. Information is "sales fell ten percent in the north". One is raw. The other helps you act.
A: And managers act at three levels.
B: Strategic is long term and wide. Tactical is this year. Operational is today and tomorrow.
A: Where does data come from?
B: Primary data is collected by you, for this purpose, like your own survey. Secondary data already exists, like government statistics. Cheaper, but it may not fit.
A: We rarely ask everyone, so we sample.
B: Random means everyone has an equal chance. Systematic means every tenth name. Stratified means you split people into groups first and sample each group in proportion.
A: Which chart should I use?
B: Trend over time, line chart. Comparing items, bar chart. Parts of a whole, pie chart. A link between two things, scatter diagram.
A: Now cost language. Direct or indirect?
B: Can you trace it to one unit? The wood in a table is direct. The factory manager's salary is indirect. All the direct costs together make the prime cost.
A: And responsibility centres?
B: Ask what the manager controls. Costs only, a cost centre. Costs and revenue, a profit centre. Costs, revenue and the money invested, an investment centre.
@q
? Which is an example of secondary data for a retailer?
+ Government population statistics
- Its own customer survey
- A count of shoppers it carries out
- Interviews it holds with staff
= Secondary data was collected by someone else for another purpose.
? A population is split by age group and a random sample taken from each in proportion. What method is this?
+ Stratified sampling
- Systematic sampling
- Quota sampling
- Cluster sampling
= Stratified sampling reflects the make-up of the population.
? Which chart best shows a possible link between advertising spend and sales?
+ Scatter diagram
- Pie chart
- Component bar chart
- Gantt chart
= Each point plots one variable against the other.
? A manager is responsible for costs, revenues and investment in assets. What is the area called?
+ Investment centre
- Profit centre
- Cost centre
- Revenue centre
= Only an investment centre includes responsibility for capital.
? What is prime cost?
+ Total direct cost
- Total production cost
- Total variable cost
- Total indirect cost
= Prime cost = direct materials + direct labour + direct expenses.
? A supervisor is needed for every 10 workers. How does supervisors' pay behave as the workforce grows?
+ Stepped fixed cost
- Variable cost
- Fixed cost
- Semi-variable cost
= It is constant within a range, then jumps to a new level.
? Which is an indirect production cost?
+ Factory rent
- Wood used in furniture
- Assembly workers' basic pay
- Sales commission
= Factory rent is a production overhead. Commission is a non-production cost.
? Information that costs more to produce than it is worth fails which quality test?
+ Cost-beneficial
- Accurate
- Timely
- Complete
= The benefit of information should exceed its cost.
? Every 20th invoice is selected after a random start. What method is this?
+ Systematic sampling
- Stratified sampling
- Multistage sampling
- Judgement sampling
= Selecting every nth item is systematic.

## a2 | Forecasting and statistics | A
High-low, regression, correlation, time series, index numbers and averages.
@notes
- **High-low method:** variable cost per unit = (cost at highest activity − cost at lowest) ÷ (highest units − lowest units). Fixed cost = total − variable.
- **Regression:** y = a + bx; b = slope (variable cost), a = intercept (fixed cost).
- **Correlation coefficient r:** −1 to +1. **Coefficient of determination r²:** share of the change in y explained by x.
- **Correlation is not causation.** Interpolation is safer than extrapolation.
- **Time series:** trend, seasonal, cyclical, random. *Additive:* actual = trend + seasonal. *Multiplicative:* actual = trend × seasonal.
- **Index number** = current ÷ base × 100. **Laspeyre** uses base-period quantities; **Paasche** uses current quantities.
- **Averages:** mean, median, mode. **Spread:** standard deviation, coefficient of variation = standard deviation ÷ mean.
- **Expected value** = Σ(probability × value). **Normal distribution:** symmetrical, bell-shaped; z = (x − mean) ÷ standard deviation.
- **Big data:** volume, velocity, variety, veracity, value.
@talk
A: I have electricity costs for twelve months and I want to split them into fixed and variable. Quickest way?
B: High low. Take the month with the highest activity and the month with the lowest. Activity, not cost. The change in cost divided by the change in units gives the variable cost per unit.
A: And the fixed part?
B: Put it back into one of the months. Total cost less the variable cost leaves the fixed cost.
A: The weakness?
B: It uses only two months out of twelve. Regression uses them all, and gives you a line: y equals a plus b x. The a is fixed cost. The b is variable cost per unit.
A: How do I know if the line is any good?
B: Look at r. Close to plus one or minus one means a strong link. Close to zero means weak. Square it, and you know how much of the change is explained.
A: So if r is zero point nine?
B: r squared is zero point eight one. Eighty one percent of the movement in cost is explained by activity.
A: But a strong link does not prove a cause.
B: Ice cream sales and sunburn rise together. One doesn't cause the other.
A: Time series?
B: Find the trend, then adjust for the season. Additive means plus or minus an amount. Multiplicative means times a percentage.
A: And index numbers just compare with a base of one hundred.
@q
? Costs were $14,000 for 2,000 units and $20,000 for 4,000 units. What is the fixed cost?
+ $8,000
- $6,000
- $3,000
- $14,000
= Variable = 6,000 ÷ 2,000 = $3. Fixed = 14,000 − 2,000 × 3 = 8,000. High-low method: find the variable cost from the change in cost and units, then take it off one total.
? In y = a + bx for total cost, what does b represent?
+ Variable cost per unit
- Total fixed cost
- Total cost
- Number of units
= b is the slope; a is the fixed cost.
? The correlation coefficient between output and cost is 0.8. What percentage of the change in cost is explained by output?
+ 64%
- 80%
- 20%
- 36%
= r² = 0.8 × 0.8 = 0.64. The coefficient of determination is the correlation coefficient squared.
? The trend is 500 units and the multiplicative seasonal index is 1.2. What is the forecast?
+ 600 units
- 501.2 units
- 417 units
- 620 units
= 500 × 1.2 = 600. A multiplicative index multiplies the trend. An additive one is added to it.
? A price was $40 in the base year and is $46 now. What is the index?
+ 115
- 106
- 87
- 146
= 46 ÷ 40 × 100 = 115. Divide by the BASE year price, not the current one.
? Profits of $10,000 (probability 0.6) and a loss of $5,000 (probability 0.4) are possible. What is the expected value?
+ $4,000
- $6,000
- $8,000
- $2,500
= 0.6 × 10,000 − 0.4 × 5,000 = 4,000. Multiply each outcome by its chance and add, counting a loss as negative.
? Which index uses base-period quantities as weights?
+ Laspeyre
- Paasche
- Simple price relative
- Chain base
= Laspeyre uses base weights; Paasche uses current weights.
? A regression line is based on output between 100 and 500 units. Which forecast is LEAST reliable?
+ 900 units
- 300 units
- 450 units
- 120 units
= 900 is outside the observed range: extrapolation.
? Mean 50, standard deviation 5. What is the coefficient of variation?
+ 10%
- 250%
- 45%
- 1%
= 5 ÷ 50 = 0.1. It is standard deviation ÷ mean, so spreads can be compared between data sets.
? In a normal distribution, how do the mean, median and mode compare?
+ They are equal
- The mean is always higher
- The mode is always lower
- The median is zero
= The curve is symmetrical, so all three are at the centre.

## b1 | Materials and inventory control | B
Ordering, holding, EOQ, and valuing issues.
@notes
- **Documents:** requisition, order, goods received note, materials requisition (stores to production), materials returned note, transfer note.
- **EOQ** = √(2CoD ÷ Ch), where Co = cost per order, D = annual demand, Ch = cost of holding one unit for a year. At the EOQ, annual ordering cost = annual holding cost.
- **Average inventory** = order quantity ÷ 2 (+ buffer).
- **Re-order level** = maximum usage × maximum lead time.
- **Minimum level** = re-order level − (average usage × average lead time).
- **Maximum level** = re-order level + re-order quantity − (minimum usage × minimum lead time).
- **EBQ** (gradual receipt) = √(2CoD ÷ Ch(1 − D/R)).
- **Entries:** issue of direct materials: Dr Work in progress, Cr Materials. Indirect: Dr Production overhead, Cr Materials.
- **FIFO, LIFO, AVCO** for pricing issues.
@talk
A: Inventory is a balancing act.
B: Yes. Order often and you spend a lot on ordering. Order rarely and you pay to store mountains of stock. The economic order quantity is the point where the two costs together are lowest.
A: And at that point something neat happens.
B: The yearly ordering cost equals the yearly holding cost. It's a great way to check your answer.
A: Say the formula in words.
B: The square root of two, times the cost of one order, times annual demand, all divided by the cost of holding one unit for a year.
A: Common slip?
B: Mixing months and years. If holding cost is per month, multiply by twelve first.
A: Now the control levels. Re-order level?
B: Prepare for the worst. The highest usage, times the longest wait. That way you never run out.
A: Minimum level?
B: What you expect to have left on a normal delivery. So the re-order level less average usage in the average lead time.
A: Maximum level?
B: The most you could ever hold. That happens when usage was slow and delivery was quick. Re-order level, plus the order, less the minimum usage in the minimum time.
A: And the bookkeeping. Wood goes to the production line.
B: Debit work in progress, credit materials. If it is glue for cleaning machines, that is indirect, so debit production overhead instead.
@q
? Annual demand 10,000 units, cost per order $50, holding cost $4 per unit a year. What is the EOQ?
+ 500 units
- 250 units
- 354 units
- 1,000 units
= √(2 × 50 × 10,000 ÷ 4) = √250,000 = 500. The formula is √(2 × cost per order × annual demand ÷ holding cost per unit).
? Maximum usage 200 units a day, maximum lead time 8 days. What is the re-order level?
+ 1,600 units
- 1,000 units
- 200 units
- 25 units
= Maximum usage × maximum lead time.
? At the economic order quantity, which is true?
+ Annual ordering cost equals annual holding cost
- Holding cost is zero
- Ordering cost is at its highest
- Purchase price is lowest
= The two cost curves cross at the minimum total.
? Order quantity 600 units, no buffer inventory. What is average inventory?
+ 300 units
- 600 units
- 1,200 units
- 150 units
= Inventory falls evenly from 600 to 0.
? What is the entry when direct materials are issued to production?
+ Dr Work in progress, Cr Materials
- Dr Materials, Cr Work in progress
- Dr Production overhead, Cr Materials
- Dr Cost of sales, Cr Materials
= Indirect materials would go to production overhead.
? Re-order level 1,600; average usage 150 a day; average lead time 6 days. What is the minimum level?
+ 700 units
- 900 units
- 1,450 units
- 2,500 units
= 1,600 − 150 × 6 = 700. Minimum level = re-order level less average usage in average lead time.
? Which is a holding cost?
+ Insurance of inventory
- Delivery charge per order
- Cost of placing an order
- Lost sales from running out
= Insurance rises with the amount held. Lost sales are a stock-out cost.
? What does the holding cost doubling do to the EOQ?
+ It falls
- It rises
- It doubles
- It stays the same
= Holding cost is in the bottom of the formula, so a higher cost means smaller orders.
? In rising prices, which method gives the HIGHEST value for materials issued to production?
+ LIFO
- FIFO
- AVCO
- All are equal
= LIFO charges the latest, dearest prices to production.

## b2 | Labour and overheads | B
Paying people, labour ratios, and sharing out overheads.
@notes
- **Direct labour:** basic pay of production workers (and overtime at a customer's request). **Indirect:** idle time, general overtime premium, supervisors.
- **Labour turnover** = leavers replaced ÷ average number employed × 100.
- **Ratios:** efficiency = standard hours of output ÷ actual hours worked; capacity = actual hours ÷ budgeted hours; production volume = standard hours of output ÷ budgeted hours. *Efficiency × capacity = volume.*
- **Overheads:** *allocate* whole costs to a centre, *apportion* shared costs on a fair basis, *re-apportion* service centres, then *absorb* into units.
- **Bases:** rent by floor area, supervision by number of staff, depreciation by asset value.
- **Overhead absorption rate (OAR)** = budgeted overhead ÷ budgeted activity.
- **Under- or over-absorption** = absorbed (OAR × actual activity) − actual overhead. Absorbed less than actual = under.
- Under-absorbed overhead is a debit to profit or loss.
@talk
A: Overheads. The costs nobody can trace.
B: The factory rent helps every product, but how much belongs to one chair? We need a fair way to share it.
A: Step one?
B: Allocate what clearly belongs to one department. Step two, apportion what is shared. Rent by floor area. Canteen by number of staff.
A: And the canteen itself doesn't make anything.
B: So its cost is passed on to the production departments. That is re-apportionment.
A: Then we absorb.
B: Budgeted overhead divided by budgeted activity gives a rate, perhaps five dollars per labour hour. Every hour worked charges five dollars to the product.
A: Why use budgeted figures?
B: Because we need prices now, not after the year ends. But budgets are never perfect, so at the end we compare.
A: Under or over?
B: Absorbed means rate times actual hours. If we absorbed less than we spent, we under-absorbed. That is an extra charge to profit.
A: Labour next. Overtime premium?
B: If everyone works late because we are busy, the premium is overhead. If one customer asked for it, it is a direct cost of that job.
A: And idle time?
B: Indirect. No product caused it.
A: The three labour ratios?
B: Efficiency: how fast. Capacity: how long. Volume: how much in the end. And the first two multiplied give the third.
@q
? Budgeted overhead $200,000, budgeted labour hours 40,000. Actual overhead $210,000, actual hours 43,000. What is the result?
+ $5,000 over-absorbed
- $5,000 under-absorbed
- $10,000 under-absorbed
- $15,000 over-absorbed
= OAR $5 × 43,000 = 215,000 absorbed, less 210,000 = 5,000 over.
? What is the best basis for apportioning factory rent?
+ Floor area
- Number of orders
- Machine value
- Direct material cost
= Rent relates to the space used.
? All staff work overtime because of general pressure of work. How is the overtime premium treated?
+ As production overhead
- As direct labour cost
- As an administration cost
- It is ignored
= It is not caused by one job. If a customer asks for it, it is direct.
? 30 staff left and were replaced; the average workforce was 250. What is labour turnover?
+ 12%
- 8.3%
- 30%
- 88%
= 30 ÷ 250 = 12%. Labour turnover = leavers who are replaced ÷ average workforce.
? Budgeted 1,000 hours, actual 1,100 hours, output worth 1,210 standard hours. What is the efficiency ratio?
+ 110%
- 121%
- 91%
- 100%
= 1,210 ÷ 1,100 = 110%. Efficiency compares standard hours of output with ACTUAL hours worked.
? Budgeted hours were 1,000, actual hours 1,100 and output was worth 1,210 standard hours. What is the production volume ratio?
+ 121%
- 110%
- 100%
- 91%
= 1,210 ÷ 1,000 = 121%, which is 110% × 110%. Volume compares standard hours of output with BUDGETED hours.
? What is charging a whole cost directly to the one cost centre that caused it called?
+ Allocation
- Apportionment
- Absorption
- Re-apportionment
= Apportionment shares a cost between several centres.
? Why are absorption rates based on budgeted figures?
+ So products can be costed before actual figures are known
- Because actual figures are always wrong
- To avoid under-absorption
- Because IFRS requires it
= Prices and costs are needed during the year.
? How is under-absorbed overhead dealt with at the end of the period?
+ Charged to profit or loss
- Credited to profit or loss
- Added to raw materials
- Carried to next year as an asset
= Too little cost was charged to products, so the shortfall is an expense.

## b3 | Marginal and absorption costing | B
Two views of profit, and why they differ.
@notes
- **Marginal costing:** product cost = variable costs only. Fixed costs are period costs. **Contribution** = sales − all variable costs.
- **Absorption costing:** product cost includes a share of fixed production overhead.
- **Difference in profit** = change in inventory (units) × fixed overhead per unit.
  - Inventory rises: absorption profit is higher.
  - Inventory falls: marginal profit is higher.
  - No change: profits are equal.
- **Marginal** suits short-term decisions. **Absorption** meets IAS 2 and helps ensure all costs are covered, but profit can be raised just by making more.
@talk
A: Two accountants, one factory, two different profits. How?
B: They treat fixed factory costs differently. The marginal accountant says rent is a cost of this month, so charge all of it now. The absorption accountant says rent helped make the products, so put some of it into each one.
A: And if a product is unsold?
B: Then with absorption costing, some of this month's rent sits in inventory, waiting. It hasn't hit profit yet.
A: So when inventory goes up, absorption shows more profit.
B: Exactly. And when inventory goes down, the rent that was waiting comes out, so absorption shows less.
A: Is there a quick sum?
B: Change in units times the fixed overhead per unit. If inventory rises by one hundred units and each carries five dollars of fixed overhead, absorption profit is five hundred higher.
A: Which one is right?
B: Both, for different jobs. For the published accounts, inventory must include production overhead, so absorption. For decisions, marginal is clearer, because fixed costs often don't change.
A: What is contribution?
B: Sales less all variable costs. It contributes to paying the fixed costs first, and then to profit.
A: And the danger of absorption costing?
B: A manager can boost profit by making goods nobody buys. The costs hide in the warehouse.
@q
? Inventory rises by 200 units. Fixed production overhead is $4 a unit. How does absorption profit compare with marginal profit?
+ $800 higher
- $800 lower
- $200 higher
- The same
= Rising inventory defers fixed cost: 200 × 4 = 800 more profit under absorption.
? What is contribution?
+ Sales less all variable costs
- Sales less production cost
- Sales less fixed costs
- Profit less tax
= Include variable selling costs as well as variable production costs.
? Selling price $50, variable production cost $20, variable selling cost $5, fixed production cost $10. What is contribution per unit?
+ $25
- $30
- $15
- $20
= 50 − 20 − 5 = 25. Fixed cost is not deducted.
? Costs per unit are: variable production $20, variable selling $5, fixed production $10. What is the inventory value per unit under absorption costing?
+ $30
- $20
- $35
- $25
= Production costs only: 20 + 10 = 30.
? When are marginal and absorption costing profits equal?
+ When opening and closing inventory are the same
- When sales are zero
- When fixed costs are high
- Never
= With no change in inventory, no fixed cost is carried forward.
? Marginal profit is $40,000. Inventory fell by 500 units; fixed overhead is $6 a unit. What is absorption profit?
+ $37,000
- $43,000
- $40,000
- $34,000
= Falling inventory releases 500 × 6 = 3,000 of extra cost.
? Which is a criticism of absorption costing?
+ Profit can be increased simply by producing more
- It ignores fixed costs
- It is not accepted for external reporting
- It cannot be used with FIFO
= Extra production moves fixed cost into inventory.
? How are fixed production overheads treated under marginal costing?
+ Written off in full in the period
- Included in inventory
- Added to variable cost per unit
- Ignored
= They are period costs.

## b4 | Job, batch, process and service costing | B
Choosing the costing method, and handling losses and work in progress.
@notes
- **Job costing:** one-off orders. **Batch:** identical groups; unit cost = batch cost ÷ units. **Service:** cost per composite unit, such as passenger-kilometre or bed-night.
- **Process costing:** continuous, identical units. Cost per unit = (total input cost − scrap value of normal loss) ÷ expected output.
- **Normal loss** is expected: valued at scrap value (or nil). **Abnormal loss** and **abnormal gain** are valued at the full cost per unit.
- **Equivalent units:** part-finished units in terms of whole units. 100 units 60% complete = 60 equivalent units.
- **FIFO:** finish the opening work first. **Weighted average:** mix opening costs with this period's.
- **Joint products:** share common costs by units, sales value at split-off, or net realisable value. **By-product:** minor value; its income reduces the joint cost.
- **Alternative costing principles:** ABC, target costing, life cycle costing, TQM.
@talk
A: How do I know which costing method fits?
B: Look at the product. One special wedding cake is a job. Five hundred identical cupcakes are a batch. Oil flowing through a refinery is a process. A night in a hotel is a service.
A: Process costing is the hard one.
B: It's fine if you go slowly. Start with what you expect. If we put in one thousand litres and normally lose ten percent, we expect nine hundred good litres. Spread the cost over nine hundred.
A: And the scrap value of the normal loss?
B: Take it off the cost first.
A: Suppose we get only eight hundred and eighty.
B: Then twenty litres are an abnormal loss. Value them at the same full cost as good output, and take them to profit or loss. If we get more than nine hundred, that is an abnormal gain.
A: Next, work in progress at the end of the month.
B: We use equivalent units. One hundred units, sixty percent finished, is the same effort as sixty complete ones. Materials are often fully added at the start, so treat them separately from labour.
A: And joint products?
B: Two or more important products from one process, like petrol and diesel. We share the joint cost, often by sales value. A by-product is minor, like sawdust. Its income just reduces the cost.
A: Service costing?
B: Choose a unit with two parts, such as a passenger kilometre. It shows both how many and how far.
@q
? Input 1,000 kg costing $18,000 in total. Normal loss is 10% with no scrap value. What is the cost per kg of good output?
+ $20
- $18
- $16.20
- $22
= 18,000 ÷ 900 expected kg = 20. Normal loss is expected, so good output bears its cost.
? Input is 500 litres, normal loss 5%, actual output 460 litres. What is the abnormal loss?
+ 15 litres
- 40 litres
- 25 litres
- 20 litres
= Expected output 475 less actual 460 = 15.
? Closing work in progress is 200 units, 40% complete for conversion. How many equivalent units of conversion is this?
+ 80
- 200
- 120
- 40
= 200 × 40% = 80. Equivalent units turn part-finished units into the same number of whole ones.
? Which cost unit suits a bus company?
+ Passenger-kilometre
- Per bus
- Per driver
- Per litre of oil
= A composite unit captures both passengers and distance.
? How is an abnormal gain valued?
+ At the same cost per unit as good output
- At scrap value
- At nil
- At selling price
= Abnormal losses and gains are valued at full cost; only normal loss uses scrap value.
? Joint cost $60,000 makes A (sales value $80,000) and B (sales value $40,000). How much joint cost goes to A by sales value?
+ $40,000
- $30,000
- $20,000
- $45,000
= 60,000 × 80 ÷ 120 = 40,000. Share joint cost in proportion to sales value: A has 80 of the total 120.
? How is income from a by-product usually treated?
+ Deducted from the joint process cost
- Shown as main sales revenue with a share of joint costs
- Ignored
- Added to abnormal loss
= By-products are minor, so no joint cost is shared to them.
? A printing firm makes 2,000 leaflets to one customer's design at a total cost of $500. What is the cost per leaflet, and what method is this?
+ $0.25, batch costing
- $4.00, process costing
- $0.25, service costing
- $0.40, job costing
= 500 ÷ 2,000 = 0.25 for a batch of identical items.
? Output of 950 units is expected from 1,000 units input at a total cost of $20,000; normal loss is sold for $20 a unit. What is the cost per good unit?
+ $20
- $21.05
- $19
- $22
= (20,000 − 50 × 20) ÷ 950 = 19,000 ÷ 950 = 20. Take the scrap value of normal loss off the cost before dividing by expected output.

## c1 | Budgeting | C
Preparing functional budgets, flexing them, and the human side.
@notes
- **Why budget?** Planning, control, co-ordination, communication, motivation, evaluation, authorisation.
- **Principal budget factor** limits activity: usually sales demand. Budget it first.
- **Production budget** = sales + closing inventory − opening inventory. **Material usage** = production × usage. **Material purchases** = usage + closing materials − opening materials.
- **Cash budget:** only cash items, when paid. No depreciation.
- **Fixed budget:** one activity level. **Flexed budget:** changed to the actual level for a fair comparison.
- **Capital budgeting:** the asset expenditure plan and its control.
- **Styles:** top-down (imposed), bottom-up (participative), negotiated.
- **Behaviour:** goal congruence, budgetary slack, controllability. Targets should be hard but reachable.
@talk
A: Where does a budget start?
B: With whatever limits you. For most businesses that is sales. If you can sell only a thousand, there is no point planning to make two thousand.
A: From sales to production.
B: Sales, plus what you want left at the end, less what you already have. Then the same logic for materials. What production uses, plus closing, less opening.
A: The cash budget is a different animal.
B: It cares only about when money moves. Depreciation is out. A sale in March paid in April belongs in April.
A: Then we compare actual with budget.
B: Carefully. If we planned for one hundred units and made one hundred and twenty, of course costs are higher. So we flex the budget. We ask what one hundred and twenty should have cost.
A: And how do I flex?
B: Variable costs move with units. Fixed costs stay. If a cost is mixed, use high low to split it first.
A: Budgets also affect people.
B: Very much. If the boss imposes the budget, it's quick but staff may resent it. If staff help to set it, they feel committed, but they may build in slack to make life easy.
A: And the target itself?
B: Too easy, nobody tries. Impossible, nobody tries. Difficult but reachable works best. And judge managers only on what they can control.
@q
? Sales 5,000 units, opening inventory 800, closing inventory 600. What is budgeted production?
+ 4,800 units
- 5,200 units
- 5,000 units
- 6,400 units
= 5,000 + 600 − 800 = 4,800. Make enough for sales and closing stock, less what is already there.
? Production of 2,000 units needs 3 kg each. Opening materials 1,000 kg, closing 1,500 kg. How many kg are purchased?
+ 6,500
- 5,500
- 6,000
- 7,500
= 6,000 + 1,500 − 1,000 = 6,500. Usage of 6,000 kg plus closing stock less opening stock.
? Which item does NOT appear in a cash budget?
+ Depreciation
- Loan repayment
- Dividends paid
- Tax paid
= Depreciation is not a cash flow.
? Budget cost at 1,000 units is $12,000, of which $4,000 is fixed. What is the flexed cost at 1,200 units?
+ $13,600
- $14,400
- $12,000
- $15,200
= Variable $8 × 1,200 = 9,600 + 4,000 = 13,600. Only the variable part changes with output. Fixed cost stays at 4,000.
? What is the principal budget factor?
+ The factor that limits the organisation's activities
- The largest cost
- The first budget to be approved
- The finance director's target
= It must be budgeted first because everything depends on it.
? A manager deliberately overestimates costs so the target is easy to meet. What is this called?
+ Budgetary slack
- Goal congruence
- Zero-based budgeting
- Feed-forward control
= Slack (or padding) is a risk of participative budgeting.
? Sales are $10,000 in May and $12,000 in June. 40% is received in the month of sale and 60% the month after. How much is received in June?
+ $10,800
- $12,000
- $11,200
- $4,800
= 40% × 12,000 + 60% × 10,000 = 4,800 + 6,000 = 10,800. June receives part of June's sales and part of May's.
? Which is an advantage of participative budgeting?
+ Managers feel more committed to the targets
- It is quicker to prepare
- Senior managers keep full control
- It removes all slack
= Involvement builds ownership, though it takes longer.
? Why is a budget flexed?
+ To compare actual costs with what they should have been at the actual activity level
- To hide poor performance
- To set next year's sales target
- To remove fixed costs
= A fixed budget would compare different activity levels.

## d1 | Standard costing and variances | D
Setting standards, calculating variances and explaining them.
@notes
- **Standards:** ideal, attainable, current, basic. Attainable is best for motivation.
- **Material price** = (standard price − actual price) × actual quantity purchased. **Material usage** = (standard quantity for actual output − actual quantity) × standard price.
- **Labour rate** = (standard rate − actual rate) × hours paid. **Labour efficiency** = (standard hours for output − actual hours worked) × standard rate. **Idle time** = idle hours × standard rate (adverse).
- **Variable overhead:** expenditure and efficiency, as for labour.
- **Fixed overhead:** expenditure = budget − actual. *Volume* = (actual output − budget output) × standard fixed cost per unit; split into *capacity* and *efficiency*.
- **Sales price** = (actual price − standard price) × actual units. **Sales volume** = (actual − budget units) × standard profit (absorption) or contribution (marginal).
- **Operating statement:** budgeted profit ± variances = actual profit.
- **Linked causes:** cheap material (price F) may cause waste (usage A).
@talk
A: Variances scare people, but there is really only one idea.
B: Yes. What should it have cost, against what it did cost. Then split the difference into price and quantity.
A: Materials first.
B: Price variance: what should this quantity have cost at the standard price? Compare with what you paid. Usage variance: how much should this output have used? Compare with what you used, and value the difference at the standard price.
A: Labour is the same with different names.
B: Rate instead of price. Efficiency instead of usage. And if workers were paid but had nothing to do, pull that out as idle time. It is always adverse.
A: Fixed overhead looks odd.
B: Expenditure is easy: budget less actual. Volume exists only in absorption costing. If we make more units than planned, we absorb more overhead, so it is favourable.
A: And sales?
B: Price variance uses actual units sold. Volume variance uses profit per unit with absorption costing, or contribution per unit with marginal costing.
A: Then we must explain.
B: Think in links. The buyer finds cheap wood. Price variance is favourable, well done. But the wood splits, workers waste it, and jobs take longer. Usage and efficiency go adverse. One decision, three variances.
A: So never judge one on its own.
@q
? Standard 5 kg per unit at $4. Actual: 1,000 units used 5,200 kg costing $19,760. What is the material price variance?
+ $1,040 favourable
- $1,040 adverse
- $240 favourable
- $800 adverse
= 5,200 × 4 = 20,800 should cost; did cost 19,760: 1,040 F.
? 1,000 units were made. The standard is 5 kg a unit at $4 a kg, and 5,200 kg were used. What is the usage variance?
+ $800 adverse
- $800 favourable
- $1,040 adverse
- $760 adverse
= (5,000 − 5,200) × 4 = 800 adverse. More kg were used than the standard for actual output, so it is adverse. Use the STANDARD price.
? Standard labour is 2 hours a unit at $10. 500 units took 950 hours costing $9,975. What is the efficiency variance?
+ $500 favourable
- $500 adverse
- $475 adverse
- $25 favourable
= (1,000 − 950) × 10 = 500 F. Standard hours for actual output are 500 × 2. Fewer hours were used, so it is favourable.
? Which variance does not exist under marginal costing?
+ Fixed overhead volume variance
- Fixed overhead expenditure variance
- Sales price variance
- Labour rate variance
= Marginal costing does not absorb fixed overheads into units.
? Budget 2,000 units, actual sales 2,150 units. Standard contribution $12, standard profit $7. What is the sales volume contribution variance?
+ $1,800 favourable
- $1,050 favourable
- $1,800 adverse
- $750 favourable
= 150 extra units × $12 = 1,800 F. More units than budget were sold. Use contribution, not profit, for this variance.
? Cheaper, lower-quality material was bought. Which combination of variances is most likely?
+ Price favourable, usage adverse
- Price adverse, usage favourable
- Price favourable, usage favourable
- Rate adverse, price adverse
= Cheap material often leads to more waste.
? Budgeted fixed overhead $50,000, actual $53,000. What is the expenditure variance?
+ $3,000 adverse
- $3,000 favourable
- $53,000 adverse
- Nil
= Spending was more than budget.
? Which type of standard allows for normal losses and is best for motivation?
+ Attainable
- Ideal
- Basic
- Historic
= Ideal standards allow no waste and can discourage staff.
? Budgeted profit $20,000. Variances: material price $1,500 F, labour rate $900 A, sales volume $2,000 A. What is actual profit?
+ $18,600
- $21,400
- $20,400
- $15,600
= 20,000 + 1,500 − 900 − 2,000 = 18,600. Add favourable variances to budgeted profit and take off adverse ones.
? Who is most likely to be responsible for an adverse material price variance?
+ The purchasing manager
- The production supervisor
- The sales manager
- The warehouse security officer
= Purchasing agrees prices with suppliers.

## e1 | Measuring performance and making decisions | DE
Performance measures, breakeven, relevant costs and discounting.
@notes
- **Measures:** ROI = controllable profit ÷ capital employed. **Residual income** = profit − (capital × cost of capital).
- **Balanced scorecard:** financial, customer, internal business process, learning and growth.
- **Value for money (3Es):** economy (cost of inputs), efficiency (outputs from inputs), effectiveness (meeting aims).
- **Benchmarking:** internal, competitive, functional, strategic.
- **Breakeven units** = fixed costs ÷ contribution per unit. **C/S ratio** = contribution ÷ sales. **Margin of safety** = (budget sales − breakeven) ÷ budget sales.
- **Relevant costs:** future, incremental cash flows. Ignore sunk, committed and non-cash costs. Include opportunity costs.
- **Limiting factor:** rank products by contribution per unit of the scarce resource.
- **Discounting:** compound: S = X(1 + r)^n. **NPV:** accept if positive. **IRR:** discount rate giving NPV of zero. **Payback:** time to recover the cost. **Perpetuity** = annual cash ÷ r.
@talk
A: Let's use everything we have learned to make decisions.
B: First question: how much must we sell to avoid a loss? Fixed costs divided by contribution per unit. That is breakeven.
A: And how safe are we?
B: The margin of safety. How far can sales fall before we are in trouble? Give it as a percentage of budgeted sales.
A: Next, which costs matter for a decision?
B: Only the ones that change because of it. Money already spent is sunk. You can't get it back, so it can't help you choose. Depreciation isn't cash, so ignore it. But if using a machine here stops us renting it out, the lost rent is a real cost. That is an opportunity cost.
A: What if machine hours are short?
B: Don't make the product with the highest contribution per unit. Make the one with the highest contribution per hour.
A: Longer projects need discounting.
B: A dollar next year is worth less than a dollar today. Discount every cash flow and add them up. If the net present value is positive, go ahead.
A: And how do we judge performance afterwards?
B: Money isn't everything. The balanced scorecard also asks about customers, processes and learning.
A: And for a charity or a hospital?
B: The three Es. Economy, spend less. Efficiency, get more from what you have. Effectiveness, did it achieve the aim?
@q
? Fixed costs $60,000, selling price $25, variable cost $15. What is breakeven in units?
+ 6,000
- 4,000
- 2,400
- 1,500
= 60,000 ÷ (25 − 15) = 6,000. Breakeven units = fixed costs ÷ contribution per unit.
? Budget sales 8,000 units, breakeven 6,000 units. What is the margin of safety?
+ 25%
- 33%
- 75%
- 20%
= 2,000 ÷ 8,000 = 25%. It shows how far sales can fall before a loss. Divide by BUDGETED sales.
? $5,000 was spent on market research last month. How is it treated in deciding whether to launch?
+ Ignored as a sunk cost
- Included as an opportunity cost
- Included as a fixed cost
- Spread over product life
= It has already been spent whatever the decision.
? Product A gives $12 contribution and uses 3 machine hours; B gives $10 and uses 2 hours. Machine hours are limited. Which first?
+ B, at $5 an hour
- A, at $12 a unit
- A, at $4 an hour
- Either, as total contribution is equal
= Rank by contribution per scarce hour: A $4, B $5.
? What is the present value of $1,210 received in two years at 10%?
+ $1,000
- $1,100
- $968
- $1,464
= 1,210 ÷ 1.1² = 1,000. Discount for two years, not one.
? Profit $90,000, capital employed $500,000, cost of capital 12%. What is residual income?
+ $30,000
- $18,000
- $60,000
- $90,000
= 90,000 − 12% × 500,000 = 30,000. Residual income is profit less a charge for the capital used.
? A hospital treats more patients with the same staff and budget. Which E has improved?
+ Efficiency
- Economy
- Effectiveness
- Equity
= More output from the same input is efficiency.
? "Percentage of deliveries on time" fits which balanced scorecard perspective best?
+ Customer
- Financial
- Learning and growth
- Shareholder
= Delivery reliability is what customers see.
? A project's NPV is +$4,000 at 10% and −$2,000 at 16%. What is the approximate IRR?
+ 14%
- 12%
- 13%
- 16%
= 10 + 4,000 ÷ 6,000 × 6 = 14%. Start at the lower rate and add a share of the 6% gap. The IRR lies between the two rates.
? What is the present value of $5,000 a year for ever at 8%?
+ $62,500
- $40,000
- $5,400
- $400
= 5,000 ÷ 0.08 = 62,500. A perpetuity's present value is the yearly amount ÷ the interest rate.
`;
