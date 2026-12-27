// CII Award in General Insurance (W01): the lessons that complete the syllabus. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const CII_FULL = `
## a3 | Sharing and keeping risk | A
Self-insurance, co-insurance, dual insurance, reinsurance and what insurance does for society.
@notes
- **Risk terms:** *peril* (what causes the loss), *hazard* (what affects the peril). *Physical* hazard: a thatched roof. *Moral* hazard: attitude and conduct.
- **Frequency and severity:** many small losses are easy to predict; few large ones are not. *Heinrich triangle*: many near misses for each serious accident.
- **Categories:** *financial* and non-financial; *pure* (loss or no loss) and speculative; *particular* (one person) and *fundamental* (society). Insurable: financial, pure, usually particular, *fortuitous*, insurable interest, not against public policy, *homogeneous exposures*.
- **Risk management:** identify, analyse, control. Physical control (sprinklers) and financial control (transfer).
- **Self-insurance:** put money aside for losses: saves premium, but the fund may be too small. *Not* the same as having no insurance. **Captive:** an insurer owned by its parent.
- **Co-insurance:** several insurers *share* one risk; each is liable *only* for its part; one policy, a *leading* insurer. Also: the insured keeps a share.
- **Dual insurance:** two or more policies cover the same risk and period.
- **Excess and deductible:** the insured bears the first part. *Franchise.*
- **Layers:** primary and excess layers.
- **Reinsurance:** insurers insure themselves: protects against large single losses and many losses in one event; smooths results; *adds capacity*.
- **Benefits of insurance:** peace of mind, frees capital, business growth, loss control, investment, jobs, social benefit, *invisible earnings*.
@talk
A: What's the difference between a peril and a hazard?
B: Fire is the peril. The pile of old newspapers beside the heater is the hazard.
A: And if the owner smokes next to the pile?
B: Then you've got a moral hazard as well. It's about the person, not the building.
A: Why can't I insure against a new fashion that kills my shop?
B: Because you hoped to win from fashion. That's a speculative risk. Insurance is for the risks where you can only lose, or stay the same.
A: What about a war?
B: Fundamental. It hits everybody at once. The pool would drown.
A: My company puts money aside each month for broken windows. Are we uninsured?
B: No, you're self-insured. You planned it. Uninsured means that you didn't.
A: Co-insurance and dual insurance, I always mix them up.
B: Co-insurance is a team by design. Three insurers, one policy, forty, thirty, thirty. If one goes bankrupt, the others don't pay its part. Dual insurance is often an accident. You've covered the camera twice without noticing.
A: And who insures the insurers?
B: Reinsurers. After a cyclone, one small company would sink. So the waves are spread over the whole world.
A: So a storm in Mauritius is paid for in Munich?
B: Partly, yes. That's the beauty of it.
@q
? What is a hazard in insurance? | Something that influences the peril | The event that causes the loss | The amount to be paid | A claim that was refused | A peril is the cause itself.
? Three insurers cover a factory 50%, 30% and 20%. The second one fails. What do the others owe on a loss? | Only their own 70% | The whole loss | Their part plus half of the 30% | Nothing until it recovers | Each co-insurer is liable for its share only.
? Which risk can normally be insured? | Fire at a warehouse | Loss from a bad investment | A change in fashion | A fall in the currency | It is pure, financial and fortuitous.
? An owner stops locking the doors after buying theft cover. What is this? | Moral hazard | Physical hazard | Fundamental risk | Proximate cause | It concerns the insured's behaviour.
? How does self-insurance differ from having no insurance? | Money is set aside on purpose for losses | Losses are paid by a reinsurer in full | It is ordered by the regulator | It covers only third parties | It is a planned decision.
? A traveller has cover for baggage under a home policy and a travel policy. What is this? | Dual insurance | Co-insurance | Reinsurance | A captive | Two policies cover the same risk.
? What is a captive? | An insurer owned by the group that it insures | An agent who may sell for only one insurer | A policy that cannot be ended | A risk that nobody accepts | It is a formal kind of self-insurance.
? Why do insurers buy reinsurance? | To take larger risks and limit big losses | To avoid paying small claims | To sell their policies directly in other countries | To escape supervision | It also makes results steadier.
? Which risk is fundamental? | A widespread earthquake | A stolen bicycle | A broken shop window | A car accident | It affects a large part of society.
? What are homogeneous exposures? | A large number of similar risks | Risks that all belong to one owner | Risks in one street | Risks without any losses | They let insurers predict claims.
? Losses at a factory are many but small. How are they usually best handled? | By a deductible or own fund | By reinsurance of each loss | By refusing to trade | By an excess-of-loss layer | They can be predicted, so premium would only add cost.
? What is meant by the invisible earnings from insurance? | Income from services sold to other countries | Profit that is not shown to the tax office | Premiums not yet paid | Savings of the insured | It helps the balance of payments.

## a4 | Property and business interruption policies | A
Homes, offices, stock, money, machines and lost profit.
@notes
- **Household:** buildings and contents; standard perils; *accidental damage* and *all risks* (items away from home) as extras; liability of owner and occupier.
- **Commercial fire policy:** *fire, lightning, explosion* (limited), plus *special perils*: storm, flood, burst pipes, riot, malicious damage, earthquake, aircraft, impact.
- **All risks:** covers any accidental loss unless *excluded* (wear, rust, gradual causes).
- **Theft:** commercial policies need *forcible and violent* entry or exit. **Money:** at the premises, in a safe, in transit; assault benefit.
- **Glass**, **goods in transit**, **stock** (deterioration), **contract works**, **computers**.
- **Engineering:** breakdown, with an *inspection* service for boilers and lifts.
- **Business interruption (BI):** loss of *gross profit* after insured damage: reduced turnover + *increased cost of working* − savings, during the *indemnity period*. Needs a valid *material damage* claim (*material damage proviso*).
- **Pecuniary:** *legal expenses, fidelity guarantee* (dishonest staff), *credit insurance* (buyers who do not pay), *mortgage protection*.
- **Package policies:** many covers in one, for shops or offices.
- **Extended warranty** for goods. **Pet** insurance.
- **Sums insured:** rebuilding cost, not market price; day-one or index-linked.
- **Exclusions:** war, nuclear, terror (often), wear and tear, *consequential loss* in the fire policy.
@talk
A: My shop burned down on Friday. The insurer pays for the walls and the stock. Good, no?
B: And on Monday, who pays your rent and your two assistants?
A: Ah.
B: That's business interruption. The fire policy pays for things. This one pays for the profit you'd have made while you rebuild.
A: For how long?
B: For the indemnity period that you chose. People choose twelve months. Then the architect goes on holiday, and it takes eighteen.
A: Do I get it for any bad month?
B: No. There must be damage that's covered by the property policy. A quiet Christmas doesn't count.
A: A thief walked in through an open door and took the till.
B: Then your commercial theft policy may say no. It wants force. A broken lock, a broken window.
A: All risks. So everything's covered?
B: Everything, except the list at the back. Read the list. Wear and tear, rust, moths. Insurance is for accidents, not for getting old.
A: My cashier's been stealing for years.
B: Fidelity guarantee.
A: And a customer who can't pay his bill?
B: Credit insurance. You see, there's a drawer for each kind of tears.
A: One last thing. My house is worth ten million.
B: To a buyer. What would it cost to rebuild? That's your sum insured. The land doesn't burn.
@q
? What must exist before a business interruption claim is normally paid? | Insured damage at the premises | A fall in the share price | A new competitor nearby | A strike of suppliers | The material damage proviso requires it.
? What does commercial theft cover usually require? | Forcible and violent entry or exit | A witness to the theft | A loss of over a year's profit | An unlocked door | Walking in through an open door is not enough.
? Which policy covers money stolen by a dishonest employee? | Fidelity guarantee | Credit insurance | Legal expenses | Glass insurance | It protects against staff dishonesty.
? What does business interruption insurance replace? | Lost gross profit and extra working costs | The cost of rebuilding the damaged walls | The value of stolen stock | Fines from the tax office | It runs for the indemnity period.
? Which sum insured is right for a house? | The cost of rebuilding it | Its market price with the land | The mortgage still owed | Its price when it was built | Land cannot burn down.
? Which three perils are in the basic fire policy? | Fire, lightning and limited explosion | Fire, theft and flood | Storm, flood and escape of water | Riot, war and earthquake | Others are added as special perils.
? What is typical of an all risks policy? | Loss is covered unless it is excluded | Only the perils named in it are covered | It has no exclusions at all | It covers wear and tear | The exclusions define the cover.
? A buyer becomes bankrupt and does not pay an invoice. Which policy helps the seller? | Credit insurance | Money insurance | Public liability | Goods in transit | It covers debts from trade.
? Which service often comes with boiler insurance? | Regular inspection | Free fuel | Staff training in sales | Legal defence | Many countries require inspections by law.
? Why is a gradual cause such as rust excluded? | It is certain and not accidental | It is too rare to price | It is covered by the state | It affects only new items | Insurance covers fortuitous events.
? What may a buyer of a laptop choose to cover it outside the home? | An all risks extension | A buildings policy | A fidelity guarantee | A credit policy | Contents cover is mainly for the home.
? The indemnity period was 12 months, but rebuilding takes 18. What is the result? | Losses in the last 6 months are not covered | The insurer pays for the whole 18 months | The policy becomes void | The sum insured is doubled | The period must be chosen with care.

## a5 | People, motor, marine and liability policies | A
Cover for bodies, cars, ships and the claims of others.
@notes
- **Personal accident and sickness:** fixed *benefits* for death, loss of limb or sight, disablement; weekly amounts. **Private medical**: cost of treatment. **Travel**: medical, cancellation, baggage, delay, liability. **Critical illness**, *income protection*, health cash plans.
- **Motor:** compulsory third-party cover. Levels: *Road Traffic Act only; third party; third party, fire and theft; comprehensive.* Certificate = proof; no-claims discount; classes of use. Fleet, commercial, motorcycle.
- **Marine:** *hull* (ships), *cargo* (goods; clauses A widest, B, C), *freight* (income from carriage). *P&I clubs* for shipowners' liabilities. Inland transit. *General average*: shared sacrifice to save the voyage.
- **Aviation:** hull, passengers, third parties, airports; *space*.
- **Liability:** the insured's *legal* duty to pay damages plus costs.
  - *Employers' liability*: injury to staff; compulsory in the UK, minimum £5 million by law
  - *Public liability*: injury or damage to the public
  - *Product liability*: goods sold
  - *Professional indemnity*: negligent advice; usually *claims made*
  - *Directors' and officers'*, *pollution*, *cyber*
- **Claims made vs losses occurring:** the date of the claim, or of the event.
- **Limit of indemnity** any one event or in the year.
- **Terms:** *third party* = someone other than insurer and insured.
- **Cyber:** data breach costs, extortion, interruption.
@talk
A: I slipped in a supermarket and broke my arm. Whose policy pays?
B: The shop's public liability, if the shop was at fault. A wet floor and no sign, for example.
A: And if I'm the cashier?
B: Then it's employers' liability. Same floor, same arm, different policy, because of who you are.
A: And if a bottle that I bought there explodes at home?
B: Product liability. You see, first ask who's hurt, and why, then choose the drawer.
A: And bad advice? My broker forgot to renew my policy.
B: Professional indemnity. And watch the date. It pays for claims made during the year, even if the mistake is three years old.
A: Motor. I've got the cheapest cover. My car's a wreck after an accident that was my fault.
B: Then the other driver is paid, and you walk. For your own car, you need comprehensive.
A: Personal accident pays a fixed sum?
B: Yes. Nobody can put a price on a finger. So it's agreed in advance. It isn't indemnity, it's a benefit.
A: Ships next. What's general average? It sounds like a statistic.
B: In a storm, the captain throws your cargo overboard to save the ship. It's unfair that only you should lose. So all the owners share your loss.
A: That's rather lovely.
B: It's about two thousand years old. The best ideas often are.
@q
? A visitor is hurt by a falling shelf in a shop. Which policy of the shop responds? | Public liability | Employers' liability | Product liability | Professional indemnity | The visitor is a member of the public.
? Which motor cover also pays for damage to the insured's own car after a collision? | Comprehensive | Third party only | Third party, fire and theft | Road Traffic Act only | The others protect mainly third parties.
? Which cargo clauses give the widest cover? | A | B | C | D | They work like all risks.
? What is general average in marine insurance? | A loss shared by all who gained from a sacrifice | The mean value of the cargo | The usual cost of a voyage | A discount for captains with a good safety record | Ship and cargo owners contribute.
? An architect's error of 2024 leads to a claim in 2026. Which claims-made policy pays? | The policy of 2026 | The policy of 2024 | Both, half each | Neither of them | The date of the claim counts, subject to any retroactive date.
? Which cover is a benefit policy and not an indemnity? | Personal accident | Fire | Theft | Public liability | Fixed sums are paid.
? Who is a third party in insurance? | A person other than the insurer and the insured | The largest shareholder of the insurance company | The broker who sold the policy | The insured's spouse only | Liability policies pay for claims by third parties.
? What does marine freight insurance protect? | Income from carrying goods | The body of the ship | The crew's wages | The goods in a warehouse | It is lost if the goods do not arrive.
? Which insurance is compulsory for most UK employers? | Employers' liability | Public liability | Product liability | Business interruption | The legal minimum is £5 million.
? Which section of travel insurance matters most on a trip to a country with costly hospitals? | Medical expenses | Baggage delay | Missed departure | Personal money | Such bills can be very large.
? What does a P&I club mainly cover? | Shipowners' liabilities | Damage to private yachts only | Air passengers' baggage | Harbour buildings | It is a mutual association.
? A wrong dose printed on a medicine harms users. Which policy covers the maker? | Product liability | Employers' liability | Fidelity guarantee | Goods in transit | The harm comes from goods supplied.

## b3 | Types of insurer, Lloyd's and reinsurance | B
Who owns the risk carriers, and how they work together.
@notes
- **By owner:** *proprietary* (shareholders), *mutual* (policyholders), *captive*, *Takaful* (shared pool under Islamic principles, no interest), state insurers, *protection and indemnity clubs*.
- **By business:** *composite* (several classes, life and general), *specialist*.
- **Direct insurer, reinsurer.**
- **Lloyd's of London:** a *market*, not an insurer. *Members* (corporate or individual) give capital and form *syndicates*; *managing agents* run syndicates and employ underwriters; *members' agents* advise members. *Lloyd's brokers* bring business. *Council of Lloyd's* governs.
- **How a risk is placed:** broker prepares the *market reform contract (slip)*; the *lead* underwriter sets terms; others *follow* until 100%. *Several, not joint* liability: each for its own share. *Signing down* if more than 100%.
- **Lloyd's chain of security:** syndicate funds, members' funds, *Central Fund*.
- **Coverholder:** a firm with *binding authority* to accept risks for a syndicate.
- **London Market:** Lloyd's, company market (IUA), P&I clubs, brokers. *Subscription market.*
- **Reinsurance words:** *cedant*, *retention*, *retrocession*. *Facultative* (one risk) or *treaty* (all risks agreed). *Proportional*: quota share, surplus. *Non-proportional*: excess of loss, stop loss.
- **Insurtech, aggregators:** new channels and data.
- **Trade bodies:** ABI (insurers), BIBA (brokers), LMA, IUA; *CII* (professional body).
@talk
A: I'd like to buy a policy from Lloyd's.
B: You can't. It's like saying that you want to buy a fish from the harbour. Lloyd's is the market. The syndicates sell the fish.
A: And who's behind a syndicate?
B: Members who put in the money. The managing agent does the work: hires the underwriter, settles the claims.
A: How does my ship get insured there?
B: Your broker walks in with a document called a slip. She looks for a leader, someone respected. He names the price and takes, say, twenty percent. Then others follow, ten here, five there, until she reaches a hundred.
A: And if she gets a hundred and twenty?
B: Then everybody is scaled down. We call it signing down.
A: One of them goes bankrupt.
B: Each owes only its own part. But behind them there's a central fund, so the customer isn't left alone.
A: And a mutual?
B: It has no shareholders. The customers own it. If there's a profit, it's theirs, as lower premiums, for example.
A: Reinsurance has a funny word. Retrocession.
B: That's when the reinsurer is afraid as well, and buys cover for itself.
A: Quota share?
B: Simple. "I take thirty percent of everything, good and bad." Excess of loss is, "Call me only when it's above a million."
@q
? Who provides the capital that backs risks written at Lloyd's? | Its members, through syndicates | The brokers in the building | The Bank of England | The policyholders | Lloyd's is a market and not one insurance company.
? A mutual insurer makes a surplus. Who may benefit? | Its policyholders, for example through lower premiums | Outside shareholders, through a dividend | The regulator, through a levy on profit | The brokers, through a share of the capital | A mutual has no shareholders.
? What does the lead underwriter do? | Sets the terms that others may follow | Pays all of the claims alone | Represents the insured in court | Checks the broker's accounts | Followers take their own shares.
? A slip is signed for 125%, and the order is 100%. What happens to a 25% line? | It is signed down to 20% | It stays at a full 25% | It is cancelled | It rises to 31% | 25 ÷ 125.
? A reinsurer buys reinsurance for itself. What is this called? | Retrocession | Retention | Subrogation | Co-insurance | It spreads the risk again.
? Which treaty shares every risk in a fixed percentage? | Quota share | Excess of loss | Stop loss | Facultative | It is proportional reinsurance.
? What does a coverholder have? | Authority to accept risks for a syndicate | A share in the Central Fund | A licence to audit syndicates | The right to vote for the Council | It works under a binding authority.
? How are syndicates at Lloyd's liable on a shared risk? | Each for its own share only | All for the whole amount | The leader for everything | Only the broker is liable | Liability is several and not joint.
? What is the feature of Takaful insurance? | Participants share risk in a pool without interest | Only shareholders can take part | It covers ships and cargo and no other property | Premiums are paid after a loss | It follows Islamic principles.
? Reinsurance is bought for one unusual building. Which type is it? | Facultative | Treaty | Quota share treaty | Stop loss | Each risk is offered and judged alone.
? An insurer sells both life and general policies. What is it called? | Composite insurer | Captive insurer | Mutual insurer | Proprietary syndicate | The two funds must be kept apart.
? What is the retention in reinsurance? | The part of the risk that the cedant keeps | The commission that is paid to the broker | The time limit for claims | The number of clients kept | The rest is ceded.

## b4 | Distribution: how insurance reaches the customer | B
Agents, brokers, banks, websites and what each must tell you.
@notes
- **Direct:** phone, web, app, branches, own staff. Cheaper, control of data; customer gets no independent advice.
- **Intermediaries:** *independent* (brokers: agents of the *insured*, compare the market) and *tied or multi-tied* (agents of one or a few insurers).
- **Other channels:** banks and building societies (*bancassurance*), shops and brands (*affinity groups*), car dealers, travel agents, *aggregators* (price comparison sites), *peer-to-peer*, *embedded insurance*.
- **Managing general agent (MGA):** underwrites on behalf of insurers under *delegated authority*.
- **What a broker does:** finds needs, advises, places, documents, renews, helps with claims. Earns *commission* or a *fee*.
- **Status disclosure:** tell the customer whom you act for, if you give advice, how you are paid, how to complain.
- **Documents for the customer:** *insurance product information document (IPID)*, policy summary, quote, price, cooling-off rights.
- **Advised and non-advised sales:** advice needs a suitable *personal recommendation* based on needs.
- **Loss assessor** acts for the *insured*; **loss adjuster** is appointed by the *insurer* but must be fair and impartial.
- **Other people:** underwriters, claims staff, actuaries, risk managers, surveyors, compliance officers.
- **Reach and cost** decide the channel: simple cover online; complex risks through brokers.
- **Premium money:** *risk transfer* (held for the insurer) or *client money* account.
@talk
A: Why should I pay a broker, if I can click on a website?
B: For your car, click. For a factory with chemicals, I'd like you to talk to a human being.
A: Who does the broker work for? Me or the insurer?
B: Normally you. That's why he compares the market. An agent of one insurer sells what's on that insurer's shelf.
A: But the commission comes from the insurer.
B: Yes, and he must be open about it. Whom he works for, how he's paid, and where you can complain.
A: My bank sold me a policy with my loan.
B: Bancassurance. And the shop sold you one with your phone. That's affinity, or embedded cover. Handy, but compare.
A: What's advised and non-advised?
B: "We recommend this for you" is advice. It must suit your needs. "Here are three products, you choose" isn't.
A: Then the claim comes. A loss adjuster rings me. Is he on my side?
B: The insurer appoints him, but he must be fair. If you want someone who's only on your side, you hire a loss assessor, and you pay him yourself.
A: Adjuster, assessor. Who thought of that?
B: Somebody who writes exams. Remember, the second S in assessor is for "self".
@q
? Whose agent is an independent broker normally? | The insured's | The insurer's | The regulator's | The reinsurer's | The broker looks for the best cover for the client.
? Who hires a loss assessor? | The policyholder | The reinsurer | The court | The police | A loss adjuster is appointed by the insurer.
? What is bancassurance? | Sale of insurance through a bank | Insurance of a bank's buildings | A loan to an insurer | A policy against bank failure | The bank uses its customer base.
? What is an aggregator? | A website that compares prices of many insurers | An insurer that joins several small claims into one | A reinsurer of large risks | A group of brokers in one office | It earns a fee from the insurers.
? Which risk is best placed through a broker? | A chemical plant with sites abroad | A private car | A student's phone and laptop | A weekend trip | Complex risks need expert advice.
? What must an intermediary tell a customer at the start? | Its status and how it is paid | The names of its other clients | The insurer's profit last year | The salary of its director | It avoids hidden conflicts.
? What makes a sale "advised"? | A personal recommendation is given | A price is shown on a screen | The policy is sent by email | The customer picks from a list | Suitability must be checked.
? What does a managing general agent do? | Underwrites for insurers with their authority | Manages the staff of a bank | Reviews the work of agents for the state | Provides capital to Lloyd's | It does not carry the risk itself.
? What is an advantage of direct sales for the insurer? | No commission and own customer data | Independent advice for customers | Access to every rival's price | No need for any marketing | The contact with the customer stays inside.
? Travel cover is offered while you buy a flight ticket. What is this? | Embedded insurance | Reinsurance | A captive | Contingent insurance | It is built into another purchase.
? What is the job of an actuary? | Work out probabilities and reserves | Inspect boilers | Settle claims at the site | Sell policies at the counter | Statistics support pricing and solvency.
? Why must client money be kept apart? | To protect it if the intermediary fails | To earn higher commission | To hide it from the insurer's accounts | To pay the broker's rent | It does not belong to the firm.

## c6 | Disclosure and what follows a breach | C
Good faith today: fair presentation, reasonable care, and proportionate remedies.
@notes
- **Utmost good faith** (*uberrima fides*): the insurer cannot see what the insured knows.
- **Material fact (classic test):** would influence a *prudent insurer* in fixing the premium or accepting the risk. *Physical* and *moral* facts.
- **Need not be disclosed:** law, facts that lessen the risk, common knowledge, what the insurer should know or has waived, what a survey shows, *spent convictions*.
- **When:** until the contract is made; again at *renewal*; in between only if the policy says so. Life policies: no duty at renewal of long-term contracts.
- **UK consumers (CIDRA 2012):** take *reasonable care not to make a misrepresentation*; answer questions honestly. Insurer must ask.
- **UK business (Insurance Act 2015):** *fair presentation*: every material circumstance known or that ought to be known, or enough to put a prudent insurer on notice; clear, no data dumping.
- **Remedies:**
  - *deliberate or reckless*: avoid, refuse claims, keep the premium
  - otherwise: would have refused: avoid, *return premium*; other terms: apply them; higher premium: *reduce the claim proportionately*
- **Proportionate reduction** = premium charged ÷ premium that should have been charged.
- **Misrepresentation:** innocent, negligent, fraudulent.
- **Warranties (2015 Act):** cover is *suspended* while breached and returns when put right; *basis clauses* abolished.
- **Many countries** still use the older rule: avoid from the start (*ab initio*).
@talk
A: I forgot to tell my insurer that my son drives my car. Am I finished?
B: It depends. Did they ask?
A: Yes, on the form. I ticked "no". It was late, I was tired.
B: So it was careless, not a lie. Under the modern English rules, they look at what they'd have done if they'd known.
A: They'd have charged me more. Six hundred and not four hundred.
B: Then you paid two thirds of the right price, and you get two thirds of the claim.
A: And if I'd lied on purpose?
B: Then they can cancel everything from the start, refuse the claim, and keep your money.
A: In the past it was harsher?
B: Much. One forgotten fact, and the policy was gone, even if it had nothing to do with the loss. In many countries it still is. Know which rule applies.
A: And for a company?
B: It must make a fair presentation. Tell what you know, and what you should know after a proper search. And don't send four thousand pages and say, "It's in there."
A: What don't I need to tell?
B: Good news. Things that everybody knows. And a very old conviction that's spent.
A: When does the duty end?
B: When the contract is made. And it wakes up again at each renewal.
@q
? A consumer paid $400 but should have paid $500. The careless answer comes out at a claim of $10,000. What is paid? | $8,000 | $10,000 | $2,000 | Nothing | 400 ÷ 500 of the claim.
? What may an insurer do after a deliberate misrepresentation? | Avoid the policy and keep the premium | Pay the claim and add interest to it | Only raise the next premium | Reduce the claim by half | It is the strongest remedy.
? What is a material fact? | One that would influence a prudent insurer | One that is printed in bold on the form | One known to the public | One that lowers the risk | It affects the premium or the acceptance.
? A shop owner does not mention that a sprinkler system was fitted last year. Why is this no breach? | It lowers the risk | It was fitted by a contractor | It is worth less than the stock | It was not in the first policy | Facts that reduce the risk need not be disclosed.
? What must a UK business give under the Insurance Act 2015? | A fair presentation of the risk | A guarantee against losses | A copy of all its emails | A bank reference | It should be clear and accessible.
? What does CIDRA expect of a consumer? | Reasonable care not to misrepresent | Disclosure of every fact without questions | A legal opinion on the form | A survey of the home | The insurer must ask clear questions.
? When does the duty of disclosure usually revive in general insurance? | At renewal | Each month | After each claim is paid | Never again | Renewal makes a new contract.
? A warranty about an alarm is broken for a week and then put right. What is the effect under the 2015 Act? | Cover is suspended during that week | Cover ends for good | Nothing at all | The policy ends for ever on that day | The old rule ended the cover from the breach.
? An insurer would have refused the risk if it had known a fact that was carelessly omitted. What can it do? | Avoid the policy and return the premium | Keep the premium and pay half of the claim | Sue the broker first | Pay in full | The parties go back to the start.
? What does "ab initio" mean? | From the beginning | In good faith | By its own act | After the event | The contract is treated as if it never existed.
? Why does insurance need a stricter duty than most contracts? | Only the proposer knows many facts about the risk | Policies are longer than other contracts | Insurers are owned by the state | Premiums are paid each year | The insurer relies on what it is told.
? Which is an example of a moral hazard fact? | A history of false claims | A timber roof | A shop next to a river | An old electric cable | It is about the person.

## c7 | Policy terms, conditions and the end of the contract | C
How to read a policy, and the many ways in which it may stop.
@notes
- **Contract essentials:** offer and acceptance, *consideration* (premium and promise), intention, capacity, legal purpose, agreement (*consensus ad idem*). Form: may be oral; marine must be in a policy.
- **Structure:** *heading, preamble* (recital), *signature*, *operative clause* (what is covered), *exceptions, conditions, schedule* (details of this insured), *endorsements* (changes). The *proposal form* may be a source.
- **Exceptions:** general (all sections) or specific.
- **Conditions:** *precedent to the contract* (before it starts), *subsequent* (during), *precedent to liability* (before a claim is paid). *Express* or *implied*.
- **Warranties:** strict promises: something will or will not be done, or a fact is true.
- **Interpretation:** ordinary meaning; whole document; written beats printed; doubt goes *against the drafter (contra proferentem)*.
- **Cover note** (temporary) and **certificate** (compulsory classes: motor, employers' liability).
- **Quotation:** an offer or an invitation, by its terms.
- **Renewal:** a *new contract* in general insurance; *days of grace* for some; the insurer *invites* renewal.
- **Ending:** *expiry, fulfilment* (total loss paid), *cancellation* by a clause, *cooling-off* (14 days for consumers in the UK), *avoidance* (void, voidable), *breach*.
- **Return of premium:** pro rata or *short period* scale.
- **Assignment:** property policies need the insurer's *consent*; marine cargo is free; life by notice; *proceeds* may be assigned.
- **Law and jurisdiction** clause.
@talk
A: Forty pages. Where do I start?
B: With the schedule. That's the page about you. Your name, your address, your amounts. If that's wrong, the rest is poetry.
A: And then?
B: The operative clause: "We'll pay if." Then the exceptions: "But not if." Then the conditions: "And you must."
A: There's a loose sheet that says "endorsement".
B: That one changes the rest. It wins against the printed text.
A: What if a sentence can be read in two ways?
B: Then the court reads it against the one who wrote it. If you want clear rules, write clearly.
A: Conditions precedent. Must I know Latin?
B: Only time. Before the contract, during it, before we pay. "Tell us of a loss within thirty days" is before we pay.
A: I sold my house. The buyer thinks that my policy moves with the keys.
B: It doesn't. The insurer chose you, not him. He needs the insurer's consent, or his own policy.
A: But with goods at sea it works?
B: Yes, as cargo is sold while it floats. There the policy travels with the goods.
A: And when does a policy die?
B: It gets old, or somebody cancels it, or it pays for a total loss. Then it has done its job.
@q
? Where are the details of the particular insured found? | In the schedule | In the preamble | In the operative clause | In the exceptions | Name, address, sums and period are there.
? What does the operative clause state? | The cover that the insurer gives | The name of the broker | The rules for making a complaint | The date of the proposal | It is the core promise.
? A clause is unclear. How will a court normally read it? | Against the party that drafted it | Against the insured | It will ignore the whole policy | As the broker explains it | This is contra proferentem.
? "Losses must be reported within 30 days." Which condition is it? | Precedent to liability | Precedent to the contract | Implied warranty | Subsequent to the claim | It must be met before a claim is paid.
? What changes a standard policy for one insured? | An endorsement | A cover note | A quotation | A receipt | It overrides the printed wording.
? In general insurance, renewal is legally: | a new contract | an extension without end | a reduction of the premium | an assignment | So the duty of disclosure revives.
? Which policy can usually be assigned without the insurer's consent? | Marine cargo | Household contents | Private motor | Fire on a factory | Goods change hands during the voyage.
? What is consideration in an insurance contract? | The premium and the promise to pay | Respect for the customer | Time to think about the offer | The discount for no claims | Each side gives something of value.
? What does a cover note do? | Gives temporary proof of cover | Lists all claims of the past | Cancels the earlier policy | Replaces the need for a premium | It serves until the policy is issued.
? A building is destroyed and the full sum is paid. How does the contract end? | By fulfilment | By cancellation | By avoidance | By cooling off | The insurer has done all that it promised.
? What is a voidable contract? | One that a party may choose to set aside | One that never had any effect at all | One that has expired | One that was signed abroad | A void contract has no effect at all.
? A policy is cancelled after 2 months on a short period scale. What does the insured get back? | Less than ten twelfths of the premium | Exactly ten twelfths of the premium | The whole premium | Nothing by law | The scale covers the insurer's costs.

## c8 | Claims sums: average, contribution and subrogation | C
The calculations that the exam likes, step by step.
@notes
- **Order for a property claim:** 1 value the loss (indemnity); 2 *average*; 3 *excess*; 4 *limit*.
- **Average:** claim = loss × sum insured ÷ value at risk. Value $200,000, insured $150,000, loss $40,000: pays $30,000.
- **Special condition of average (75%):** applies only if insured for less than 75% of the value (agricultural produce). *Day-one* cover: 85% rule.
- **Contribution applies if:** two or more *indemnity* policies; same *interest*, same *peril*, same *subject matter*; both liable.
- **Methods:** *maximum liability* (by sums insured; used for property with equal terms): share = own sum ÷ total sums. *Independent liability*: what each would pay alone ÷ total.
- **Example:** A $100,000, B $300,000, loss $20,000: A pays $5,000, B $15,000.
- **Rateable proportion clause:** each insurer pays only its share. *Non-contribution clause*: not liable if other cover exists; if both have it, they cancel each other.
- **Subrogation:** after paying, the insurer *stands in the insured's place* against others. Rights from *tort, contract, statute, salvage*. In the insured's *name*. Before payment only if the policy allows.
- **The insurer cannot keep more than it paid;** the insured first recovers uninsured losses, by agreement or law.
- **No subrogation:** benefit policies; against *employees* (agreement, except in cases of collusion); against the insured himself.
- **Ex gratia payment:** a gesture, outside the contract; no contribution or subrogation.
- **Reinstatement basis:** new for old if rebuilt.
@talk
A: I'm good with people and bad with sums. Can I still pass?
B: You need three small sums. Let's do them with a cake.
A: I like this already.
B: Your bakery is worth two hundred. You insured it for a hundred and fifty, to save premium. That's three quarters. Now a quarter of the kitchen burns, a loss of forty.
A: I get forty.
B: You get three quarters of forty. Thirty. You chose to be your own insurer for the rest.
A: That hurts. Second sum?
B: You've got two policies by mistake. One for a hundred, one for three hundred. The loss is twenty. Who pays?
A: Both pay twenty?
B: No! You'd dance on the ashes. Together they're four hundred. The first is a quarter, the second three quarters. Five and fifteen.
A: And the third?
B: A lorry drove into your shop. We pay you. Then we take your place and go after the driver. That's subrogation.
A: And if we get more from him than you paid me?
B: Then the extra is yours. We can only take back what we gave.
A: And my own clumsy employee who set fire to the shop?
B: Insurers have agreed not to chase employees, unless they did it on purpose with somebody.
@q
? Property worth $400,000 is insured for $300,000. The loss is $60,000. What is paid with average? | $45,000 | $60,000 | $80,000 | $15,000 | 60,000 × 300 ÷ 400.
? Policy A covers $50,000 and policy B $150,000 on the same building. The loss is $12,000. What does A pay by sums insured? | $3,000 | $6,000 | $9,000 | $12,000 | 50 ÷ 200 of the loss.
? Acting alone, insurer X would pay $8,000 and insurer Y $12,000 on a loss of $12,000. What does X pay under independent liability? | $4,800 | $8,000 | $6,000 | $4,000 | 8 ÷ 20 × 12,000.
? A loss is $5,000 after average, and the excess is $250. What is paid? | $4,750 | $5,250 | $5,000 | $250 | The excess comes off last, before the limit.
? In whose name does an insurer sue under subrogation? | The insured's | Its own | The broker's | The regulator's | It takes over the insured's rights.
? The insurer paid $10,000 and recovers $13,000 from the person at fault. What happens to the extra $3,000? | It goes to the insured | The insurer keeps it | It goes to the broker | It is returned to the wrongdoer | The insurer may not make a profit.
? Which policy gives no right of subrogation? | Personal accident | Fire | Employers' liability | Marine cargo | It is a benefit policy and not an indemnity.
? What is needed before contribution applies? | Two indemnity policies on the same interest | Two claims in the same year | Two insureds with one policy | A loss that was caused by a third party | Peril and subject matter must match as well.
? An insurer pays a claim that it does not owe, as a gesture. What is it called? | Ex gratia | Pro rata | Ab initio | Bona fide | It gives no right to contribution.
? What happens if both policies have a non-contribution clause? | The clauses cancel each other, and both share | Neither insurer pays | The policy that was bought first pays all of it | The insured pays half | Courts do not leave the insured without cover.
? A farmer's crop is worth $100,000 and insured for $80,000, with the 75% condition of average. The loss is $10,000. What is paid? | $10,000 | $8,000 | $7,500 | $2,000 | The sum is at least 75% of the value, so average does not apply.
? Which source gives an insurer the right to the wreck after a total loss? | Salvage as subject matter | Tort | Contract with the police | Statute | Paying in full brings the remains to the insurer.

## d2 | Why and how insurers are regulated | D
Licences, capital, supervision and the international standards.
@notes
- **Why regulate:** protect policyholders, keep insurers *solvent*, fair competition, trust, stop crime.
- **What a regulator does:** *authorise* firms, set rules, check solvency, approve key people, inspect, act, fine, withdraw a licence.
- **Styles:** *prudential* (financial strength) and *conduct of business* (treatment of customers). *Rules-based* or *principles-based*; *risk-based* supervision.
- **IAIS** (International Association of Insurance Supervisors, Basel): *Insurance Core Principles (ICPs)*; *ComFrame* for large groups; Insurance Capital Standard. Not law by itself.
- **UK example:** *PRA* (safety and soundness) and *FCA* (conduct). **EU:** EIOPA. **Mauritius:** Financial Services Commission.
- **Capital:** *solvency margin* = assets above liabilities. *Solvency II* type: pillar 1 quantity, pillar 2 governance and supervision, pillar 3 disclosure. *Technical provisions*: unearned premiums, outstanding claims, *IBNR* (incurred but not reported).
- **Admitted assets:** safe, spread, liquid.
- **Compulsory insurance:** motor, employers' liability, some professions: to protect victims.
- **Compensation funds:** pay if an insurer fails. **Ombudsman:** free, independent complaint service; decision binds the firm if the customer accepts.
- **Complaints steps:** acknowledge, investigate, answer in time (8 weeks in the UK), tell about the ombudsman.
- **Fit and proper:** honesty, competence, financial soundness.
- **Whole-firm risk:** own risk and solvency assessment (*ORSA*).
@talk
A: Why does the state look over an insurer's shoulder more than a baker's?
B: You pay the baker, and you get the bread. You pay the insurer, and you get a promise. It may be tested in twenty years.
A: And the money must still be there.
B: Exactly. That's why there are rules on capital. How much must be kept, and where it can be invested.
A: What are the two kinds of supervision?
B: One asks, "Can you pay?" The other, "Do you behave?" In Britain they're two different bodies. In Mauritius, the Financial Services Commission does both for insurers.
A: Who supervises the supervisors?
B: They meet in Basel, in the IAIS. It writes core principles, so that a licence means about the same everywhere.
A: IBNR. It sounds like a virus.
B: Incurred but not reported. The accident has happened, but nobody has told us yet. A careful insurer keeps money for bad news that's still in the post.
A: My complaint was refused. Must I hire a lawyer?
B: First, use the firm's own process. Then the ombudsman. It's free for you, and if you accept the decision, the firm is bound.
A: Why must I buy motor insurance?
B: Not for you. For the person whom you may hit.
@q
? What does prudential regulation look at? | The financial strength of the insurer | The way in which its staff treat customers | The design of its adverts | The speed of its website | Conduct rules deal with customers.
? What does IBNR stand for? | Incurred but not reported | Insured but not renewed | Invoiced but not received | Issued but not registered | Reserves are kept for such claims.
? What is the IAIS? | The international body of insurance supervisors | A trade union of insurers | A large reinsurance company in Switzerland | A rating agency | It issues the Insurance Core Principles.
? Why is third-party motor insurance compulsory? | To make sure that victims are paid | To protect the car's owner from theft | To raise money for roads | To support car makers | It protects innocent third parties.
? What is a solvency margin? | Assets above liabilities | Premiums above claims this month | The broker's commission | The profit paid to shareholders | It is a cushion against bad results.
? In the UK, who supervises how insurers treat customers? | The FCA | The PRA | The IAIS | The CII | The PRA looks at safety and soundness.
? When is an ombudsman's decision binding on the firm? | When the customer accepts it | Only after a court confirms it | Never | When the firm agrees | The customer may still go to court if it is refused.
? What does "fit and proper" test? | Honesty, competence and financial soundness | Health, age and height | Sales figures and growth in the past year | Knowledge of foreign languages | It is applied to key persons.
? What are technical provisions? | Money held for future claims and premiums not yet earned | The budget for computers | Rules for engineers | Deposits that each insurer pays to the regulator | They are the main liability of an insurer.
? What happens if a firm loses its authorisation? | It cannot write new business | It must double its premiums | It becomes a mutual | It is taken over by the ombudsman | Existing policies are run off.
? What should an insurer do first with a complaint? | Acknowledge it and investigate fairly | Ask the customer to withdraw it | Send it to the reinsurer | Wait for eight weeks | The customer must know who handles it.
? What is the status of the Insurance Core Principles? | Global standards that countries put into their own law | Rules that are enforced as criminal law in all countries | Advice for policyholders | A contract between insurers | They are used to assess supervisors.

## d3 | Fair treatment, fraud and customer data | D
Doing the right thing, with people, money and information.
@notes
- **CII Code of Ethics:** 1 *comply* with the Code and all laws; 2 *highest ethical standards and integrity*; 3 *best interests of each client*; 4 *high standard of service*; 5 *treat people fairly* regardless of age, disability, race, religion, sex and other traits.
- **Ethical test:** Is it legal? Open? Would I be happy to see it in the news? Seek advice, report.
- **Treating customers fairly:** clear information, suitable advice, products that work as promised, no barriers to claims or complaints. Care for *vulnerable* customers. *Fair value*.
- **Consequences of poor ethics:** loss of trust, fines, expulsion.
- **Conflict of interest:** find, manage, disclose.
- **Insurance fraud:** *false claims, exaggerated claims, false documents, staged accidents, application fraud ("fronting": naming a false main driver), ghost broking* (fake policies). *Hard* (planned) and *soft* (added).
- **Signs:** claim soon after start, too many or too perfect papers, pressure for a fast deal, many past claims.
- **Effect of a fraudulent claim (Insurance Act 2015):** no payment, sums already paid returned, cover may end from the *date of the fraud*.
- **Fighting it:** shared databases, training, data analysis, special units.
- **Money laundering:** placement, layering, integration; signs: overpaid premium and refund, early cancellation, third-party payment. Report to the *nominated officer*; no tipping off.
- **Bribery, sanctions checks.**
- **Data protection:** lawful, limited, accurate, secure, not kept too long; sensitive health data; breaches reported.
- **Internal controls:** separate duties, limits of authority, audit, compliance monitoring.
@talk
A: My neighbour's phone fell into the sea. He told the insurer that it was stolen from a beach bag. Everybody does it.
B: And everybody pays for it, in the premium. It's fraud, and he may lose the whole claim, and his cover.
A: And if the phone was really stolen, and he only added a watch?
B: Then he's poisoned a good claim. The lie about the watch can kill the phone as well.
A: That's hard.
B: It's meant to be. Otherwise lying would be a free lottery ticket.
A: I'm a new clerk. A customer pays a premium of ten thousand, twice, by mistake, and wants the second one refunded to another account.
B: What does your nose say?
A: That it smells.
B: Good nose. That's a classic way to wash money. You don't accuse him. You tell the officer who's in charge of reports.
A: The code of ethics has five points. Do I learn them by heart?
B: Learn the spirit: the law, integrity, the client first, good service, fair to all. Then ask yourself, "Would I tell my mother?"
A: A customer has just lost her husband, and she doesn't understand the form.
B: Slow down. She's vulnerable today. Offer a call, a simple letter, more time. That's the job as well.
A: Can I look up a famous footballer's file?
B: Only if you want a new job.
@q
? A claimant adds items that were never owned to a real theft claim. What can the insurer do under the 2015 Act? | Refuse the whole claim | Pay the true part only | Pay in full and warn him | Cancel only the false items | A fraudulent claim loses all rights to payment.
? A driver buys cheap cover on social media, and the insurer has no record of it. What probably happened? | Ghost broking | Crash for cash | Fronting | Churning | A false broker sold a fake or invalid policy.
? A parent insures a car as main driver, though a teenager drives it daily. What is this? | Fronting | Subrogation | Lapping | Staging | It hides the real risk to get a lower premium.
? A customer overpays and asks for a refund to a third party. What should staff do? | Report it to the nominated officer | Refund it at once | Ask him whether he launders money | Ignore it, as the amount came from a bank | It is a laundering red flag.
? Which is a principle of the CII Code of Ethics? | Act in the best interests of each client | Always offer the lowest price | Avoid all large risks | Sell as many products as possible | Fairness and integrity are others.
? What should a firm do for a vulnerable customer? | Adapt its communication and give more time | Refuse the business in order to be safe | Charge a higher fee | Send the longest form | Needs differ, and fairness takes account of it.
? A clerk looks at a celebrity's file out of curiosity. What has the clerk broken? | Data protection rules | The rule of average | Contribution | Utmost good faith | Access must have a business reason.
? Which sign may point to claims fraud? | A large claim days after the start of cover | A claim with one missing receipt | A customer who asks how long it takes | A claim after ten years without any | It needs further checks and not an accusation.
? What is soft fraud? | Exaggerating a genuine claim | Planning a staged crash with a gang | Hacking an insurer's server | Selling false policies | Hard fraud is planned from the start.
? Which internal control best limits theft by staff? | Different people approve and pay claims | One trusted person does everything | No records of small payments | Annual parties for the team | Duties are separated.
? What is the best quick test for an ethical decision? | Would I be comfortable if it were public? | Will it raise this month's sales? | Has a rival done it before? | Is it unlikely to be found? | Openness is a good guide.
? How long may a firm keep customer data? | Only as long as it is needed | For ever, to be safe | Exactly one year | Until the customer complains | Legal retention periods also count.
`;
