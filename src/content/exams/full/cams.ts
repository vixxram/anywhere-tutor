// CAMS: the lessons that complete the core syllabus. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const CAMS_FULL = `
## a4 | Predicate crimes and trade-based laundering | A
Where dirty money is born, and how it travels inside ordinary trade.
@notes
- **Predicate offence:** the crime that creates the proceeds. FATF lists categories such as drugs, fraud, corruption, tax crimes, trafficking, theft, environmental crime, cybercrime.
- **Corruption:** bribes, embezzlement, *grand corruption* by PEPs; companies abroad, luxury goods, family members.
- **Fraud:** investment, romance, business email compromise; *money mules* pass funds on.
- **Tax evasion:** hidden income, false invoices, undeclared accounts. A predicate offence in the FATF standards since 2012.
- **Environmental crime:** wildlife, logging, mining, waste: low risk, high profit.
- **Trade-based money laundering (TBML):** disguise value through trade. Methods: *over- and under-invoicing*, *multiple invoicing*, *over- and short-shipping*, *phantom shipping*, false description of goods.
- **How value moves:** to send money *out* of a country, import at *too high* a price (or export at too low). To bring it *in*, export at too high a price.
- **Black market peso exchange:** drug dollars are sold to a broker, who pays for goods that importers want; the cartel gets pesos.
- **Red flags:** price far from market, goods do not fit the business, odd routes, payment by a third party, changed letters of credit, dual-use goods.
- **Free trade zones, carousel VAT fraud, second-hand cars, gold.**
- **Controls:** price checks, vessel tracking, documents compared, trained trade staff.
@talk
A: I export mangoes. How could anybody launder money with mangoes?
B: You send me one box, and you write "ten thousand dollars" on the invoice. I pay you ten thousand. The customs sees mangoes. The bank sees an invoice.
A: And nobody sees that they're worth twenty.
B: That's trade-based laundering. The money moved, and it looks like lunch.
A: And the other way round?
B: You send me a container of phones and call it ten dollars. I sell them for real money here. The value has crossed the border inside the box.
A: What's a phantom shipment?
B: Papers, stamps, invoices, and no goods at all.
A: How can a bank ever notice?
B: By asking dull questions. Why does a flower shop buy steel? Why does a third company in another country pay? Why did the ship stop somewhere strange?
A: The peso exchange, please.
B: A cartel has dollars in one country, and wants pesos at home. A broker buys the dollars cheaply, and uses them to pay for washing machines that an honest shop at home has ordered. The shop pays the broker in pesos.
A: So the honest shop is in the middle of it?
B: Often without knowing. That's why it lasts.
A: And the predicate crime?
B: The source. No dirty money without a dirty act. Fraud, bribes, drugs, stolen timber.
@q
? A launderer hides money from drug sales in a shop's takings. Which is the predicate offence? | The drug sales | The false till records | The bank deposit | The purchase of the shop | It is the crime that produced the money.
? A criminal wants to send value abroad through imports. How are the goods invoiced? | Above their real value | Below their real value | At the exact market price | Without any currency | Extra money leaves with the payment.
? Documents show a shipment, but nothing was sent. What is this called? | Phantom shipping | Short shipping | Transfer pricing | Layered shipping | Payment is made for goods that do not exist.
? Which transaction is the strongest TBML red flag? | A bakery imports excavator parts | A car dealer imports tyres | A pharmacy buys vitamins | A hotel orders bed linen | The goods do not match the business.
? Who profits in the black market peso exchange by linking drug dollars with importers? | The peso broker | The customs officer | The central bank | The shipping agent | The broker sells the dollars to traders.
? What is a money mule? | A person who passes on criminal funds | A courier who carries drugs in a car | A bank that lends without checks | A shell company with no staff | Some mules do not know that they are used.
? One shipment is invoiced through three banks. Which method is it? | Multiple invoicing | Under-shipping | Phantom shipping | Barter trade | Several payments are made for the same goods.
? Since 2012, the FATF standards have named which offence as a predicate crime? | Serious tax crimes | Late payment of rent | Breach of contract | Parking offences | Tax crimes joined the list then.
? Why is illegal logging attractive to criminals? | High profit with a small risk of penalty | It needs no transport of goods | Timber has no market price | Banks do not accept timber traders | Environmental crime is often weakly policed.
? Payment for goods comes from an unrelated company in a third country. What should the bank do? | Ask for the reason and evidence | Accept it, as the money arrived | Return the goods to the seller | Close all trade accounts | Third-party payments are a red flag.
? A shipment is relabelled in a free trade zone and leaves as "spare parts". What is the main concern? | The origin and true nature of the goods are hidden | The goods will arrive a few days late | The zone will lose some of its rent | The labels may be printed in the wrong size | Light supervision and easy re-export invite abuse.
? What helps most to test a price on an invoice? | Comparison with market data | The colour of the company stamp | The signature of the driver | The age of the buyer's account | A large gap needs an explanation.

## a5 | Human trafficking, proliferation and terrorist funds | A
Three crimes where the amounts are small and the harm is not.
@notes
- **Human trafficking:** *act* (recruit, transport), *means* (force, fraud), *purpose* (exploitation). **Smuggling of migrants:** consent, crossing a border, for a fee.
- **Bank red flags (trafficking):** many people with the same address or phone, wages paid and withdrawn at once, one person controls several customers, adverts and hotels late at night, cash in many cities. *Behaviour*: someone speaks for the customer, fear, no documents.
- **Online child abuse:** small regular transfers to certain regions.
- **Terrorist financing:** legal or illegal sources; small sums; aim is *use*, not profit. Stages: *raise, store, move, use*. Channels: charities, hawala, cash couriers, prepaid cards, social media appeals, virtual assets.
- **Lone actors and small cells:** loans, savings, benefits; travel to conflict areas.
- **Non-profit organisations (FATF R.8):** *risk-based, focused* measures; do not harm honest charities.
- **Proliferation financing:** funds or services for *weapons of mass destruction*. Signs: *dual-use goods*, front companies, transshipment, false end-user, ship changes (flag, AIS off).
- **FATF R.1** asks countries and firms to assess proliferation financing risk; **R.7** covers UN sanctions.
- **UN resolutions:** 1267 (Al-Qaida, ISIL), 1373 (national lists), 1718 (North Korea).
- **Freeze without delay:** ideally within hours.
@talk
A: Trafficking is a matter for the police, isn't it? What can a bank see?
B: Ten young women with the same address and the same mobile number. Wages arrive on Friday, and by Friday evening they're all taken out at one machine.
A: That's chilling.
B: And at the counter, a man answers each question for her. The clerk may be the only stranger she meets that week.
A: What's the difference from smuggling?
B: Smuggled people agreed to cross a border, and paid. Trafficked people are exploited. It can happen inside one town, without any border.
A: Terrorist financing. How is it different from laundering?
B: Laundering looks back. Where did this come from? Terrorist financing looks forward. What will it be used for? The money may be perfectly clean, like a salary.
A: And small.
B: Often a few hundred. So amount alone won't help you. Look at pattern, place, purpose.
A: Should we close all charity accounts?
B: No! That hurts the honest ones, and drives money underground. Look at the risky few.
A: Proliferation?
B: Somebody buys a special pump. It works in a dairy, or in a weapons plant. So ask who the final user is, and why the ship turned off its signal.
A: And if a name's on the UN list?
B: Freeze. Not tomorrow. Now.
@q
? What makes trafficking different from migrant smuggling? | Exploitation of the victim | Payment of a fee for travel | Payment of a fee | Use of false papers | Trafficking may occur within one country.
? Which pattern points to possible trafficking? | Many workers share one address and one phone | A family pays its rent on the first of each month | A student receives a scholarship | A pensioner withdraws cash weekly | One person may control the accounts.
? What is the main question in terrorist financing? | What the funds will be used for | How large the profit is | Which taxes were paid on them | Where the bank is based | The source may be legal.
? What does FATF Recommendation 8 ask about non-profit organisations? | Focused measures for those at risk | Closure of all charity accounts | A ban on foreign donations | The same rules as for banks | Legitimate work should not be disrupted.
? What are dual-use goods? | Items with civilian and military uses | Items that are sold in two different currencies | Items insured by two firms | Items shared by two owners | They matter for proliferation.
? A ship switches off its tracking signal near a sanctioned port. What does it suggest? | An attempt to hide its route | A routine fuel stop | A cheap insurance policy | A change of its captain | It is a sign of sanctions evasion.
? Which UN resolution set of measures concerns Al-Qaida and ISIL lists? | 1267 | 1718 | 1540 | 2231 | 1718 deals with North Korea.
? What does "without delay" mean when freezing terrorist assets? | Ideally within hours of the listing | Within the next quarter | After a court hearing | After the customer has been able to reply | Funds must not escape.
? A customer lets a companion answer every question and looks afraid. What should staff do? | Follow the internal procedure to report it | Tell the companion that you will call the police | Ignore it, as it is private | Tell both that a report is made | Staff must protect the person and avoid tipping off.
? Which source of terrorist funds is legal at the start? | A person's own salary | Ransom from a kidnapping | Sale of stolen oil | Extortion of shopkeepers | Clean money can serve a criminal aim.
? A trading firm with no history in the trade orders special steel for a country under UN sanctions. Which risk is most direct? | Proliferation financing | Insider dealing | Tax evasion by the buyer | Credit card fraud | Sensitive goods, a new trader and the destination all point there.
? Regular small transfers from one man to several people in a region known for abuse are: | a red flag for online exploitation | a normal travel expense pattern | a sign of tax evasion only | proof of terrorist activity | Amounts are small, so the pattern matters.

## a6 | New payments, fintech and designated businesses | A
Wallets, prepaid cards, crowdfunding, casinos, dealers and lawyers.
@notes
- **New payment methods:** mobile money, e-wallets, prepaid cards, peer-to-peer, instant payments. Risks: *speed, distance, anonymity, cross-border, third-party funding, many small accounts*.
- **Prepaid cards:** *open loop* (used anywhere; higher risk) and *closed loop* (one shop). Limits, reload, cash-out matter.
- **Neobanks and fintech:** remote onboarding; *synthetic identity*, deepfakes; weak partner oversight (*banking as a service*).
- **Crowdfunding, online gaming, marketplaces:** fake sellers, in-game goods, refunds.
- **Virtual assets (VASPs):** *Travel Rule* (sender and receiver data go with the transfer); mixers, *chain hopping*, unhosted wallets, DeFi, NFTs, ATMs. *Blockchain analytics* helps to trace.
- **DNFBPs (FATF):** casinos, real estate agents, dealers in precious metals and stones, lawyers, notaries, accountants, trust and company service providers.
- **Casinos:** chips bought and cashed with little play, junkets, structured buying.
- **Precious metals, art, luxury cars:** high value, easy to move, subjective price.
- **Gatekeepers:** pooled client accounts, formation of companies, *legal privilege* limits.
- **Shell, shelf, front companies:** no business; ready-made; real business that hides dirty cash.
- **Trusts:** settlor, trustee, protector, beneficiaries.
- **MSBs and hawala:** value moves by trust, not wire.
@talk
A: I opened an account on my phone in four minutes. I love it.
B: So does the person who opened forty of them, with forty faces that don't exist.
A: Fakes?
B: A real number, an invented name, and a picture made by a machine. A synthetic identity. It pays its bills nicely for a year, and then it disappears.
A: So fintech is bad?
B: No, it's fast. Fast is good for you and for him. So the checks must be fast too.
A: Prepaid cards?
B: Ask three things. Can I load it with cash? Can I use it abroad? Can I pass it to a friend? Three yeses, high risk.
A: Crypto. They say that it's anonymous.
B: It's a glass box with a mask. Everybody can see each move, but not who's behind it. The tools link the masks with names. So criminals use mixers and jump between chains.
A: Then the casino. I come in with ten thousand in cash, buy chips, drink a coffee, and leave with a cheque.
B: Congratulations, you've had good luck, on paper. That's why casinos look at how much you really play.
A: And lawyers?
B: They open doors: companies, trusts, client accounts. We call them gatekeepers. Most are honest. One who doesn't ask is enough.
@q
? Which prepaid card carries the higher risk? | One reloaded with cash and used abroad | One that works in a single shop | One with a small limit and no reload | One sold with checked identity | Open-loop and anonymous features add risk.
? What does the Travel Rule require of virtual asset providers? | Sender and receiver data go with the transfer | The customer must visit a branch to confirm it | Coins must stay in one country | Each transfer must wait for a day | It mirrors the rule for wire transfers.
? A guest buys chips with cash, hardly plays, and asks for a cheque. What is the concern? | Placement and layering through a casino | A dispute about the rules of the game | Tax on the winnings only | An addiction to gambling | The cheque looks like winnings.
? What is a synthetic identity? | A mix of real and invented data | A stolen passport with no changes | A nickname used online | A company with one owner | It is hard to detect at onboarding.
? Funds move from Bitcoin to a privacy coin and then to a stablecoin within minutes. What is the likely aim? | To break the trail for investigators | To lower the energy used by the network | To earn interest on each coin | To correct a mistake in the address | Each jump between chains makes tracing harder.
? When do casinos have to carry out customer due diligence under the FATF standards? | For transactions at or above USD/EUR 3,000 | Only for customers who win a jackpot | For each visitor who enters the building | Never, as they are not financial institutions | Casinos are designated non-financial businesses.
? A ready-made company with a clean history is sold to a new owner. What is it called? | A shelf company | A front company | A holding company | A charity | It gives the look of a long life.
? What is a front company? | A real business that mixes in illegal cash | A company without any activity | A company whose shares are listed on two exchanges | A branch of a foreign bank | It gives an explanation for the money.
? What is hawala? | A transfer system based on trust between brokers | A loan secured on gold | A type of bank account that is opened by mobile phone | A tax on foreign transfers | Value moves without a wire.
? Why are pooled client accounts of lawyers a risk? | The bank does not see whose money it is | Interest is too high | They can hold only cash | They are not allowed to pay taxes | Ownership is hidden behind the law firm.
? Which tool helps to trace a payment in bitcoin? | Blockchain analytics | A credit bureau score | A vessel tracker | A price index of goods | All transfers are visible on the ledger.
? Who normally sets up a trust and gives the assets? | The settlor | The beneficiary | The protector | The nominee | The trustee then manages them.

## b4 | Supervisors and rules around the world | B
Risk-based supervision, national regimes, penalties and personal liability.
@notes
- **Risk-based approach:** FATF R.1. More where risk is higher, less where lower. Applies to *countries, supervisors and firms*.
- **National risk assessment (NRA)** guides firms' own assessments.
- **Supervisors:** license, inspect, order, fine; *fit and proper* tests. **FIUs:** receive, analyse, disseminate reports. **Law enforcement:** investigate. **Self-regulatory bodies** for professions.
- **EU package (2024):** directly applicable *AMLR*, from 10 July 2027; *AMLD6*; *AMLA* in Frankfurt, with direct supervision of selected high-risk firms from 2028; cash payments limit *€10,000*; beneficial owner from *25%*.
- **UK:** FCA, HMRC, Gambling Commission, professional bodies; *Senior Managers Regime*; MLRO.
- **US:** FinCEN, banking agencies, SEC, state supervisors; *AML Act 2020*: priorities, whistleblower rewards; willful violations are crimes.
- **Canada:** PCMLTFA; *FINTRAC*; reports of cash and international transfers of C$10,000 or more. **Singapore:** MAS notices. **Australia:** AUSTRAC. **Mauritius:** Bank of Mauritius, FSC, FIU, FIAMLA.
- **Extraterritorial reach** through currency, branches, listed shares.
- **Group standards:** the *stricter* of home and host rules.
- **Results of failure:** fines, *deferred prosecution agreement*, monitor, loss of licence, *correspondent banks leave*, personal bans.
- **FATF lists:** high risk (call for action) and increased monitoring ("grey list"). Mauritius left the grey list in 2021.
@talk
A: Forty countries, forty rulebooks. How do I stay sane?
B: They all sing the same song. The FATF wrote the melody. Each country adds its own drums.
A: The melody being?
B: Know your risk, know your customer, keep watching, report, and keep records.
A: What does "risk-based" really mean? My boss thinks it means "do less".
B: It means do less there, so that you can do more here. A village pensioner and a foreign casino owner shouldn't get the same hour of your time.
A: Our group has a branch in a country with soft rules.
B: Then you use the stricter rules. Home or host, whichever is tougher. If the local law forbids it, tell your supervisor, and think about leaving.
A: What happens to a bank that fails?
B: The fine makes the news. What really hurts comes later. Other banks close your dollar account, and you're cut off from the world.
A: And the compliance officer?
B: Can be fined or banned personally, in several countries. So keep a record of each time you warned them.
A: Grey list, black list?
B: Grey: the country has promised to fix things and is being watched. Black: take real countermeasures. Mauritius was on the grey one, worked hard, and left in twenty twenty-one.
@q
? What does a risk-based approach mean for a bank? | More controls where the risk is higher | The same checks for each customer | No checks on small customers | Refusing every high-risk customer | Resources follow risk.
? Head office rules are stricter than those of the branch's country. Which apply in the branch? | The stricter ones | The local ones | Neither of them | The branch may choose freely | Group standards should not fall.
? Which body receives and analyses suspicious reports? | The financial intelligence unit | The central securities depository | The chamber of commerce | The tax tribunal | It then passes intelligence to investigators.
? From when does the EU's single AML Regulation apply? | July 2027 | January 2020 | July 2030 | It applied from 1991 | Firms use the time to adapt.
? What limit does the EU package set for cash payments in business? | €10,000 | €1,000 | €50,000 | No limit at all | Member states may set a lower one.
? Which authority receives AML reports in Canada? | FINTRAC | AUSTRAC | FinCEN | MAS | AUSTRAC is Australian.
? What is a deferred prosecution agreement? | Charges are suspended if conditions are met | A prison term served later | A court order that closes a bank for a fixed time | A discount on taxes owed | A monitor may be appointed.
? What should guide a firm's own risk assessment besides its data? | The national risk assessment | Its competitors' marketing plans | The FATF's staff handbook | A customer survey | It shows threats in the country.
? What does it mean when a country is under increased monitoring by the FATF? | It is working on agreed improvements | It is expelled from the United Nations | All payments to it are illegal | Its banks have no licence | It is often called the grey list.
? A respondent bank gets a very large AML fine. What often follows? | Correspondent banks end the relationship | Its customers pay no fees | Its supervisor is replaced by a private firm | Its licence is extended | This is called de-risking.
? Which UK rule makes senior people personally accountable? | Senior Managers Regime | Sarbanes-Oxley Act | Travel Rule | Basel III | Duties are assigned by name.
? What does the US AML Act of 2020 offer to people who report violations? | Financial rewards | A bank licence | Free legal training | A seat on the board | It strengthened the whistleblower programme.

## b5 | Industry standards and sharing information | B
Wolfsberg, Basel, Egmont, and how secrets may be shared.
@notes
- **Wolfsberg Group:** association of global banks. Papers on private banking, correspondent banking, sanctions screening, trade finance, effective programmes. *CBDDQ*: standard questionnaire for correspondent banks.
- **Basel Committee:** *Sound management of risks related to ML and TF*: board oversight, three lines, group-wide policy; due diligence.
- **Egmont Group:** over 170 FIUs share intelligence through a secure network (*Egmont Secure Web*). FIU models: administrative, law enforcement, judicial, hybrid.
- **FATF-style regional bodies:** such as ESAAMLG (Eastern and Southern Africa), APG, MONEYVAL. *Mutual evaluations*: *technical compliance* (40 Recommendations) and *effectiveness* (11 immediate outcomes).
- **Other bodies:** World Bank, IMF, UN (*Vienna 1988*, *Palermo 2000*, *Merida 2003*), OECD, Interpol, Europol.
- **Country cooperation:** *mutual legal assistance treaty (MLAT)*, letters rogatory, FIU to FIU, asset recovery networks.
- **Private sharing:** US s314(b) (safe harbour), UK JMLIT, Singapore COSMIC, Fintel Alliance in Australia.
- **Limits:** data protection, bank secrecy, *tipping off*; an MLAT is for evidence, FIU channels for *intelligence only*.
- **Transparency International's index** and **Basel AML Index** help with country risk.
- **Hard and soft law:** conventions and statutes bind; standards and guidance persuade.
@talk
A: Wolfsberg sounds like a ski resort.
B: It's a castle in Switzerland. A group of big banks met there and wrote down how to deal with private clients. Now it's a set of standards for the whole trade.
A: Is it law?
B: No. But if you want an account with a big bank, you'll fill in its questionnaire.
A: And Egmont?
B: A palace in Brussels. Financial intelligence units meet there, and share information over a safe line.
A: Castles and palaces. This is a noble profession.
B: And a slow one, if you use the wrong door. If a detective needs a bank statement as evidence in a foreign court, he goes through a treaty. That takes months.
A: And through Egmont?
B: Days. But it's intelligence only. It tells him where to look. He can't wave it in front of a judge.
A: Can two private banks talk about a customer?
B: In some countries, yes, under rules. In the States there's a safe harbour. In Britain and Singapore, banks and police sit at one table.
A: And how is a country marked?
B: Two marks. Are the laws on paper? And do they work? Many get an A for paper, and a D for work.
@q
? How do FIUs in the Egmont Group exchange information? | Through a secure network, under agreed principles | By open email between bank branches | Only through a court order in each case | By publishing it on a common website | It is called the Egmont Secure Web.
? What is the CBDDQ used for? | Due diligence on correspondent banks | Screening of new employees | Valuation of real estate | Reporting cash that is carried over a border | The Wolfsberg Group created it.
? A prosecutor needs foreign bank records as court evidence. Which route is right? | Mutual legal assistance | The Egmont network | A call to the branch | A Wolfsberg paper | FIU information is intelligence.
? What two things does a mutual evaluation measure? | Technical compliance and effectiveness | Growth and employment | Tax income and customs revenue of a country | Bank profits and capital | Laws must exist and must work.
? Which convention of 2003 deals with corruption? | Merida | Vienna | Palermo | Basel | Vienna is on drugs, Palermo on organised crime.
? Which regional body covers Mauritius? | ESAAMLG | MONEYVAL | APG | GAFILAT | It covers eastern and southern Africa.
? What does section 314(b) of the USA PATRIOT Act allow? | Sharing between financial institutions | Freezing of any foreign account | Searches without a warrant | Payment of rewards | A safe harbour protects the participants.
? What is an example of a public-private partnership? | UK JMLIT | The Merida Convention | A shell bank | The Bank Secrecy Act | Banks and police share information.
? What is the status of the Wolfsberg principles? | Voluntary industry standards | Binding EU law | United Nations sanctions | A court precedent | Banks adopt them by choice.
? Which principle does the Basel Committee paper stress for banks? | Consistent group-wide risk management | A ban on private banking | One global currency | A fixed number of staff in each branch | Risks must be seen across the group.
? What limits information sharing within a private group? | Data protection and secrecy laws | The number of its computers | The language of the staff | The age of the accounts | Legal advice is needed for each country.
? What is an effectiveness rating based on? | How well the system reaches real results | How many pages the law has | How many new laws were passed that year | How often ministers meet | The FATF uses 11 immediate outcomes.

## c4 | Enhanced due diligence, PEPs and beneficial owners | C
When the standard check is not enough.
@notes
- **Levels:** *simplified (SDD)* for proven low risk; standard; *enhanced (EDD)* for higher risk.
- **CDD steps:** identify and verify; beneficial owner; purpose; ongoing monitoring. When: new relationship, occasional transaction over the limit, suspicion, doubt about data.
- **EDD triggers:** foreign PEPs, high-risk countries, correspondent banks, private banking, complex structures, cash-heavy business, non-face-to-face without safeguards.
- **EDD measures:** more identity data, *source of funds* (this money), *source of wealth* (the whole fortune), senior management approval, closer monitoring, site visit, adverse media.
- **PEPs:** *foreign, domestic, international organisation*; plus *family and close associates*. Foreign PEPs: always EDD. "Once a PEP": risk-based end.
- **Beneficial owner:** the *natural person* who ultimately owns or controls. Look at ownership (often 25% or more), then *control by other means*, then senior managing official. *Trusts*: all parties.
- **Calculate indirect ownership:** 60% × 50% = 30%.
- **Warning signs in structures:** nominees, bearer shares, circular ownership, many countries, no commercial reason.
- **Registers** help, but do not rely on them alone.
- **Risk rating:** customer, country, product, channel. Refresh: periodic (such as 1, 3, 5 years) and *event-driven* (perpetual KYC).
- **Cannot complete CDD:** do not open, or end; consider a report.
- **Avoid wholesale de-risking.**
@talk
A: A company opens an account. The owner is another company, whose owner is a third company. Do I stop there?
B: Never at a company. You climb until you meet a human being with a pulse.
A: And if she owns only thirty percent?
B: That's above the usual line of a quarter. She counts. And do the maths through the layers. Sixty percent of a firm that owns half of ours makes thirty.
A: What if nobody owns a quarter?
B: Ask who controls it. Who can appoint the board? Who gives the orders? If there's really nobody, take the senior manager.
A: Source of funds and source of wealth. Aren't they twins?
B: Cousins. Source of funds: where does this deposit come from? "I sold my car." Source of wealth: how did you become so rich? "I built three hotels." You need both for a minister.
A: So a minister is a criminal?
B: No. A politically exposed person has access to public money, that's all. You look closer, a senior manager signs, and you carry on.
A: And his wife?
B: Her too. And his business partner. Corrupt people seldom use their own name.
A: Shall we just refuse all risky customers?
B: The regulators don't like that. It pushes them into the dark. Manage the risk, one by one.
@q
? Ms Lee owns 80% of X Ltd, which owns 40% of Z Ltd. What is her indirect share of Z Ltd? | 32% | 40% | 80% | 120% | 80% × 40%.
? What does "source of wealth" ask? | How the customer built up the total fortune | Where one deposit came from | Which bank holds the savings account at present | How the wealth will be spent | Source of funds is about one transaction.
? Which PEP always needs enhanced due diligence under the FATF standards? | A foreign PEP | A domestic PEP of low risk | A clerk at a ministry | A former school principal | Domestic PEPs are judged by risk.
? Who can be a beneficial owner? | Only a natural person | Any registered company | A trust itself | A nominee firm | The chain ends with a human being.
? No person owns 25% or more or has control. Who is recorded? | A senior managing official | The company's bank | The company's oldest employee | Nobody | It is the last step of the test.
? What must be done if due diligence cannot be completed? | Refuse or end the relationship and consider a report | Open the account with a small limit until they arrive | Rely on the customer's promise | Ask a colleague to sign | Unknown customers are not accepted.
? Whose approval is needed to take on a foreign PEP? | Senior management | The front desk | The customer's lawyer | The external auditor | It is part of the enhanced measures.
? When is simplified due diligence allowed? | When a low risk has been shown | When the customer is in a hurry | When a money laundering suspicion exists | When the customer is a PEP | It is never allowed if there is suspicion.
? What is event-driven review? | A review started by a change in the customer | A review done each leap year | A review that is held on the same date each year | A review made by the customer | New owners or bad news are examples.
? Which feature of a structure is a warning sign? | Owners in a circle with no business reason | One owner with one company | A parent listed on a large exchange | A state-owned water utility | It hides who controls it.
? What is wholesale de-risking? | Ending whole classes of customers without a case review | Selling risky loans to investors | Moving all customers from branches to a mobile application | Lowering the interest rates | FATF asks for a case-by-case view.
? Who counts as a close associate of a PEP? | A joint owner of a company with the PEP | Any person of the same nationality | Every voter for the PEP's party | The PEP's dentist | Business links can hide assets.

## c5 | Correspondent banking, records, training and testing | C
The parts of a programme that inspectors open first.
@notes
- **Correspondent banking:** one bank (*correspondent*) gives services to another (*respondent*). Risk: you process payments of customers you do not know. *Nested* accounts, *payable-through* accounts.
- **Measures:** know the respondent's business, reputation, supervision, AML controls; senior approval; written duties; *no shell banks*; monitor.
- **Wire transfers (FATF R.16):** originator and beneficiary data must travel with the payment; revised in 2025 (payment transparency).
- **Private banking:** relationship managers may side with the client; use independent review.
- **Programme pillars:** internal controls, compliance officer, training, *independent testing*, and CDD.
- **Compliance officer:** authority, independence, resources, direct line to the board.
- **Training:** for all, *role-specific*, at the start and yearly, with tests and records; board and front line too.
- **Records:** normally *5 years* after the end of the relationship or transaction; quick to find; longer if asked by law enforcement.
- **Independent testing:** by internal audit or outside experts; *not* by those who run the programme; risk-based, usually every 12 to 18 months; reports to the board; track findings.
- **Three lines:** business, compliance, audit.
- **Employees:** screening before hiring (*know your employee*); signs: lavish life, no holidays, resists a move.
- **Whole-firm risk assessment:** inherent risk, controls, residual risk; update for new products.
- **Culture:** tone from the top; pay not only for sales.
@talk
A: An inspector's coming on Monday. What will she ask for first?
B: Your risk assessment, your training log, and your last independent test. In that order, and before coffee.
A: The test was done by our compliance officer. He knows the programme best.
B: Because he wrote it. He can't mark his own homework. It must be somebody who doesn't run it.
A: Training. We send everybody the same video.
B: The cashier needs to know about cash. The trade team needs to know about invoices. The board needs to know that it can go to court. One video for all is training for nobody.
A: Records?
B: Five years, after the customer leaves, not after he arrives.
A: Correspondent banking. Why's everybody so nervous about it?
B: You open your door to a foreign bank. Behind it stand thousands of its customers, whom you've never met. And maybe another small bank is hiding behind that one.
A: Nested.
B: Like dolls. So you ask the respondent who uses the account, and you check that it isn't a shell bank, with no office and no supervisor.
A: And our own people?
B: The most dangerous launderer may have a staff card. If he refuses promotion and never takes holidays, ask yourself why.
@q
? Who should carry out independent testing? | Someone not involved in running the programme | The compliance officer who designed it | The head of sales | The largest customer | Internal audit or an outside expert can do it.
? What is a shell bank? | A bank with no physical presence or supervision | A bank that lends money only to oil and gas companies | A bank with one branch | A bank owned by the state | Correspondent accounts for it are banned.
? A respondent lets another bank use its account without saying so. What is this? | Nesting | Layering | Smurfing | Hedging | The correspondent cannot see the real user.
? How long are records normally kept under the FATF standards? | At least 5 years | At least 6 months | 1 year | 25 years | It runs from the end of the relationship or transaction.
? What makes training effective? | It fits the risks of each role | It is the same for everyone | It is given once in a career | It has no test at the end | A trade finance team needs its own topics.
? What must travel with a cross-border wire transfer? | Information on sender and receiver | A copy of both passports | The sender's tax return | A letter from the sender's embassy | FATF Recommendation 16 sets it.
? To whom should independent test results go? | The board or its audit committee | Only the front-line staff concerned | The customers | The press | Serious findings need attention at the top.
? What should happen before a new product is launched? | An assessment of its money laundering risk | A year of free use by all of the customers | A reduction of controls | A public vote | Risks must be known in advance.
? Which behaviour by an employee is a warning sign? | Refuses holidays and a change of post | Asks for extra training | Reports the mistake of a colleague | Works in a team | It may hide collusion with a customer.
? What is a payable-through account? | Customers of the respondent use the account directly | Salaries are paid through it | The account allows no more than one payment a month | It can only receive money | The correspondent's risk is high.
? What does the compliance officer most need to be effective? | Authority, independence and resources | A personal share in the profits | A role in sales | A law degree from abroad | A direct line to the board is part of this.
? What does an enterprise-wide risk assessment produce? | Residual risk after controls | A list of staff salaries | The bank's credit rating | A forecast of interest rates | It guides the programme.

## d2 | Screening, models and responsible AI | D
Names, thresholds, false alarms, and machines that learn.
@notes
- **Name screening:** customers, owners, payments against sanctions, PEP and adverse media lists. At onboarding, on list change, and *in real time* for payments.
- **Matching:** exact and *fuzzy* (spelling, order, scripts, phonetics). Lower threshold: more alerts, fewer misses. *False positive*: wrong alert; *false negative*: missed match (worse). *Good-guy list*: control it.
- **Transaction monitoring:** rules and scenarios; segments; thresholds; *above- and below-the-line testing*.
- **Machine learning:** *supervised* (learns from known cases), *unsupervised* (finds odd patterns). *Network analysis* shows links.
- **Generative AI:** drafts, summaries, search; check for made-up facts; protect data.
- **Agentic AI:** carries out steps by itself: needs limits, logs, human control.
- **AI governance:** purpose, data quality, *explainability*, bias, testing, version control, human in the loop, accountability.
- **Model risk management:** design, independent *validation*, performance checks, inventory.
- **Data:** complete feeds, lineage, quality; most failures are *data failures*.
- **RegTech** (firms) and **SupTech** (supervisors). *Digital identity*, biometrics, *liveness* tests, e-KYC utilities.
- **Tuning:** documented reasons, approval, evidence, before and after.
- **Vendors:** the firm stays responsible.
- **Robotic process automation:** collects data for the analyst.
@talk
A: Our screening system stops a hundred payments a day, all for a man called Mohamed Ali.
B: And ninety-nine of them are for the wrong one. So your analysts get tired, and click "clear" on the hundredth.
A: So raise the threshold?
B: Then "Mohammad Aly" walks through the door. It's a seesaw. Fewer false alarms, more misses.
A: What's worse?
B: A miss, by far. So before you tune, test below the line. Look at what you'd stop seeing.
A: Can a machine do better?
B: It can learn from old cases, or notice that one customer doesn't behave like his neighbours. It sees webs that a rule can't see.
A: Then let it decide.
B: And when the inspector asks why you closed the case, you'll say, "The computer felt like it"? You must be able to explain.
A: What goes wrong most often?
B: Not the clever part. The plumbing. Somebody added a new product, and forgot to connect it to the monitoring system. For two years, nobody noticed.
A: So check the pipes.
B: Count what leaves the source, and count what arrives.
A: And the new assistants that write reports?
B: Let them draft. Then read each word. They're polite, quick, and sometimes they make things up.
@q
? What is a false negative in screening? | A true match that the system missed | An alert on the wrong person | A list with old names | A payment that was sent late | It is the more dangerous error.
? A screening tool needs a 100% match. Which customer will it miss? | "Mohamad Alli", when the list shows "Mohammed Ali" | "John Smith", when the list shows "John Smith" | A customer whose full name is on the list | A listed firm with the same spelling | Fuzzy matching would find such variants.
? The matching threshold is lowered. What happens? | More alerts and fewer missed matches | Fewer alerts and fewer misses | No change in alerts | Only exact matches remain | The work of analysts grows.
? What does below-the-line testing check? | Whether risk sits just under the alert limit | Whether staff sit in one line | Whether the bank's profit is below the budget | Whether the font size is right | It shows if thresholds are too high.
? Which learning method finds unusual patterns without known cases? | Unsupervised learning | Supervised learning | Rule-based logic | Manual sampling | It groups and compares behaviour.
? Why must an AI decision be explainable? | Regulators and customers may ask for the reason | Machines work much faster if they give reasons | It makes the model cheaper | It removes the need for data | Accountability stays with the firm.
? What is the most common hidden cause of monitoring failures? | Missing or wrong data feeds | Too many languages on screen | Too much training of staff | Low interest rates | A system cannot watch what it does not receive.
? Who should validate a model? | People independent of its developers | The sales team of the software vendor | The developer alone | The customers | Fresh eyes find weaknesses.
? A supervisor collects data directly from banks and uses software to spot unusual patterns. What is this an example of? | SupTech | RegTech | InsurTech | PropTech | It is technology used by the supervisor and not by the firms.
? What does a liveness test check? | That a real person is present, not a picture | That the account has been used this month | That the server is running | That the document is new | It fights deepfakes and masks.
? A vendor's system misses sanctioned names. Who answers to the regulator? | The regulated firm | Only the vendor | The list provider | The customer | Outsourcing does not move responsibility.
? Who should approve and document a change of thresholds? | The firm's governance process with evidence | Any analyst who has too many alerts to read | The customer concerned | The vendor without notice | Changes need reasons and records.

## d3 | Investigations, law enforcement and regulators | D
From alert to case to report, and what comes after.
@notes
- **Flow:** alert, triage, *case*, evidence, decision, report (SAR or STR), follow-up. Set times and quality checks.
- **Evidence:** account history, CDD file, open sources, adverse media, registers, links; keep notes neutral.
- **Good narrative:** *who, what, when, where, why, how*; clear, in time order; explains why it is suspicious; no opinions without facts.
- **Threshold:** suspicion or reasonable grounds; *no proof needed*. File promptly.
- **Tipping off:** do not tell the customer or others outside the need to know. Reports are confidential; *safe harbour* for good faith.
- **Deciding not to file:** record the reason.
- **After filing:** continue to monitor; repeat reports; decide to keep or exit; the *bank* decides, unless law enforcement asks in *writing* to keep the account open.
- **Requests:** *subpoena, production order, search warrant*: call legal, check validity and scope, keep a copy, name one contact. A *grand jury subpoena* is secret. *Freezing* and *seizure* orders at once.
- **Internal investigation** of the firm: counsel leads (*privilege*), preserve documents, interview staff.
- **Regulator's exam:** prepare, one contact, honest and quick answers, agreed plan; *never hide or alter*.
- **Self-disclosure** and cooperation can reduce penalties.
- **Privacy:** need to know, secure transfer, retention limits.
- **Asset recovery:** trace, freeze, confiscate, return; *non-conviction based* forfeiture.
@talk
A: I've got an alert. A small bakery received ninety thousand from abroad.
B: Before you shout, look. Is there a story? Maybe they sold the building.
A: No, nothing. And the money left the next day to three countries.
B: Then it's a case. Collect the facts, and write them like a good journalist. Who, what, when, where, why, how.
A: I'm not sure that it's a crime.
B: You don't have to be. You need suspicion, not proof. The detectives do the rest.
A: Can I ring the baker and ask?
B: You may ask normal questions about the payment. You may never say, "We're writing a report about you." That's tipping off, and it's a crime.
A: The report is filed. Do we close the account?
B: You decide. Sometimes the police ask you to keep it open so that they can watch. Get that in writing.
A: Two officers are at the desk with a paper.
B: Be polite, take a copy, call legal. Check what the paper says, and give what it says. Not less, not more.
A: And when the regulator finds a gap in our system?
B: Say it before she finds it, if you can. Fix it, and show the plan. People forgive mistakes. They don't forgive a cover-up.
@q
? An analyst suspects laundering, but cannot name the crime behind it. What should happen? | A report is filed, as suspicion is enough | The case is closed until proof is found | The customer is asked to name the crime | The police must first open a case | The investigator's task is to report, not to prove.
? Which questions should a good narrative answer? | Who, what, when, where, why and how | Only how much and when | Only who the analyst is | Which law gives the highest fine | The reader must understand the suspicion.
? A customer asks if a report was filed about her. What should staff do? | Reveal nothing about any report | Confirm it, as honesty comes first | Give her a copy | Deny that such reports exist by law | Telling her would be tipping off.
? An investigator decides not to file. What is required? | A record of the reasons | Nothing further | A letter to the customer | A call to the press | Examiners will ask for it.
? Police ask to keep a suspicious account open. What should the bank obtain? | A written request | A share of the seized funds | The customer's consent | A new passport copy | It documents why the account stays.
? What should be done first when a search warrant is served? | Contact legal counsel and check its scope | Refuse entry until the board has met | Delete private messages | Call the customer | Cooperate within the terms of the warrant.
? Which protection do staff have when they report in good faith? | Safe harbour from liability | Immunity for all crimes | A share in the fine | A change of name | The law protects honest reports.
? Why might outside counsel lead an internal investigation? | To protect legal privilege | To avoid any written record | To reduce the number of facts | To replace the board | Advice and work product may stay confidential.
? What should a firm do when it finds its own serious breach? | Consider early disclosure and a repair plan | Wait until the regulator asks | Change the dates on the documents concerned | Dismiss the person who found it | Cooperation often lowers the penalty.
? What is non-conviction based forfeiture? | Assets are taken without a criminal conviction | Assets are returned to the suspect after a year | Assets are taxed at a higher rate | Assets are sold to the bank | The case is against the property.
? After a first report, the suspicious activity goes on. What should the bank do? | Keep monitoring and file again as needed | Nothing, as one report is enough | Tell the customer to stop | Remove the alert rule | Continuing activity needs further reports.
? Who should see an investigation file? | Those with a need to know | All branch staff | Any manager who is curious | The customer's accountant | Access limits protect the case and people.
`;
