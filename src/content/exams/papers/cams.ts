// CAMS (seventh version of the exam), core areas. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const CAMS = `
## a1 | What money laundering and terrorist financing are | A
The three stages, the difference between the two crimes, and why it matters.
@notes
- **Money laundering:** making the proceeds of crime look legal. It needs a *predicate offence*, such as drugs, fraud, corruption, tax crime or trafficking.
- **Placement:** dirty money enters the financial system. *Structuring* (or *smurfing*) splits cash into small deposits to stay below reporting limits.
- **Layering:** many transfers and conversions to hide the trail.
- **Integration:** the money comes back as apparently lawful wealth: property, a business, a loan.
- **Not every case has all three stages,** and they may overlap.
- **Terrorist financing** looks *forward* to a purpose. The money may come from *legal* sources, and amounts are often small.
- **Proliferation financing:** paying for weapons of mass destruction and their delivery.
- **Consequences:** crime grows, honest firms are undercut, governments lose tax, banks lose correspondent links, countries lose reputation.
- **Risks to an institution:** reputational, legal, operational, concentration.
- **Other states of mind:** *wilful blindness* means choosing not to ask when the signs are clear. Courts can treat it as knowledge.
- **De-risking:** ending whole groups of customers instead of managing the risk. It can push people into unregulated channels.
@talk
A: Tell me a laundering story in one minute.
B: A drug seller has a suitcase of cash. He pays it into ten accounts in small amounts. That's placement. He wires it through four countries and two shell companies. That's layering. Then he buys a hotel. That's integration. Now he is Mr Hotel Owner.
A: Where is he easiest to catch?
B: At the start. Cash is heavy, and it smells of questions. Once it's a number on a screen, it moves fast.
A: Is terrorist financing the same thing?
B: It uses the same roads in the other direction. Laundering cleans dirty money after a crime. Terrorist financing often takes clean money, a salary or a donation, and sends it to a crime that has not happened yet.
A: So the amounts may be tiny.
B: Yes. And that makes them hard to see. You look at behaviour, connections and places, not only at size.
A: What is wilful blindness?
B: You see the signs and you look at the ceiling. "I did not ask, so I did not know." Judges do not like that. They may treat it as knowing.
A: Should a bank simply close every risky account?
B: That is called de-risking. It sounds safe. But charities and migrants then use channels nobody watches. The better answer is to manage the risk, customer by customer.
@q
? A person makes many cash deposits just below the reporting limit at several branches. What is this? | Structuring | Integration | Layering | Correspondent banking | Splitting cash to avoid reports is structuring, also called smurfing. It happens at placement.
? Criminal money is moved through several shell companies in different countries. Which stage is this? | Layering | Placement | Integration | Prediction | The aim is to separate the money from its source.
? Which stage is usually the best chance to detect laundering? | Placement | Layering | Integration | After integration | Entering large amounts of cash into the system attracts attention.
? How does terrorist financing often differ from money laundering? | The money may come from legal sources | It always involves large sums | It needs a bank account abroad | It never uses charities | The crime lies in the purpose of the money more than in its origin.
? A launderer buys a restaurant with money already moved through many accounts. Which stage is it? | Integration | Placement | Structuring | Smurfing | The funds return to the economy as apparently lawful wealth.
? What is a predicate offence? | The crime that produced the money | The first report to the authorities | A mistake in a form | The last stage of laundering | Fraud, corruption and drug trafficking are examples.
? A bank officer ignores obvious signs and asks no questions. What may a court call this? | Wilful blindness | Due diligence | Tipping off | Structuring | Deliberately avoiding the truth can be treated as knowledge.
? What is de-risking? | Ending business with whole groups of customers to avoid risk | Moving a customer from high to low risk after a yearly review | Buying insurance against fines | Training staff on red flags | It can harm honest people and drive money into unregulated channels.
? Which is a cost of money laundering to an economy? | Honest firms are undercut by front companies | Banks must close on more days of the year | Tax income rises | Crime falls | A front business can sell below cost because profit is not its aim.
? What is proliferation financing? | Funding the spread of weapons of mass destruction | Funding too many small loans at the same time | Opening many bank branches | Lending to start-ups | Countries must apply related UN sanctions without delay.
? A bank is linked in the press with a laundering case and customers leave. Which risk is this? | Reputational | Concentration | Exchange rate | Interest rate | Loss of trust can cost more than the fine.
? Which best describes a front company? | A real business used to mix dirty and clean money | A company on paper with no staff and no activity | A regulated bank | A charity registered with the state | A shell company, by contrast, has no real operations.
? A donor sends small sums every week to a group near a conflict zone. What is the right first step for the bank? | Review the activity and the purpose, and escalate if suspicious | Ignore it, as the sums are small | Close the account at once and tell the donor of the suspicion | Call the press | Terrorist financing often involves low amounts, so context matters.
? Must a laundering scheme pass through all three stages? | No, stages can be skipped or overlap | Yes, always in order | Yes, but in any order | Yes, or the law sees no offence | Money from an online fraud, for example, is already in the banking system.
? What does "proceeds of crime" cover? | Any property obtained from an offence, directly or indirectly | Only cash | Only money in banks | Only cash above $10,000 that comes from drug sales | It can include houses, cars, shares and crypto-assets.

## a2 | Methods in banks and other financial firms | A
How each product can be abused, and the red flags that go with it.
@notes
- **Correspondent banking:** one bank gives services to another. The risk is that you do not know the other bank's customers. *Nested accounts* and *payable-through accounts* raise it. *Shell banks* (no physical presence, no supervision) are forbidden.
- **Private banking:** wealthy clients, secrecy, close relationships, pressure to please.
- **Cash-intensive business:** restaurants, car washes; dirty cash is mixed with sales.
- **Money mules:** people who lend their account to pass money on.
- **Money services and hawala:** fast transfers, sometimes with no movement of funds across the border and few records.
- **Trade-based laundering:** wrong price, wrong quantity, wrong quality, phantom shipments, or several invoices for one shipment.
- **Insurance:** single premium policies cancelled early for a refund cheque.
- **Securities:** *wash trades*, penny stocks, mirror trades.
- **Loans:** paid back early with cash of unknown origin; *loan-back* schemes where the criminal lends to himself.
- **Payment cards and prepaid cards:** loaded with cash, carried abroad.
- **General red flags:** activity that does not fit the profile, no economic sense, reluctance to give information, sudden change, quick in and out.
@talk
A: Which bank product worries investigators most?
B: Correspondent banking is high on the list. You process payments for another bank's customers, and you have never met them. It's like letting a neighbour's guests walk through your house.
A: And the neighbour's guests bring their own guests.
B: That's nesting. A small bank uses the account of a bigger one, which uses yours. The more doors, the less you see.
A: How can trade be used to launder?
B: Ship a thousand plastic toys, and send an invoice for gold watches. The payment looks normal, and value has crossed the border. The bank sees only paper.
A: What should I look for?
B: Prices that make no sense. Goods that don't fit the company. A fish exporter that suddenly sells phones.
A: Insurance seems harmless.
B: Buy a policy with one big payment, cancel after a month, accept the penalty, and receive a clean cheque from a respected insurer. For the launderer, the penalty is a fee.
A: And money mules?
B: Often students, sometimes victims. "Receive this money, keep ten percent, send on the rest." It looks like easy work. It's a crime.
A: One rule for all of these?
B: Ask if it makes sense for this customer. A red flag is not guilt. It's a reason to look again.
@q
? A bank has no physical presence in any country and is not part of a supervised group. What is it? | A shell bank | A correspondent bank | A private bank | A savings bank | Financial institutions must not deal with shell banks.
? A small foreign bank lets other banks use its correspondent account without saying so. What is this called? | Nesting | Structuring | Smurfing | Hedging | The correspondent then processes payments for parties it does not know about.
? An exporter invoices cheap clothes as luxury goods. Which method is it? | Trade-based laundering by over-invoicing | Trade-based laundering by under-invoicing | A wash trade | Structuring | The extra payment moves value to the exporter.
? A client buys a large single premium policy and cancels it within weeks, accepting the penalty. Why is it a red flag? | The refund looks like clean money from an insurer | Insurance policies can never be cancelled | The insurer makes a loss | Premiums are taxed | The launderer treats the penalty as the cost of cleaning the money.
? A student receives transfers from strangers and sends them on for a commission. What is the student? | A money mule | A nominee director | A beneficial owner | A correspondent | Many mules are recruited by fake job adverts, and may still be liable.
? Trader A buys and sells the same shares between accounts that he controls. What is this? | A wash trade | A margin call | A dividend | A mirror policy | There is no real change of ownership. It creates a false trail or a false market.
? What makes hawala a risk for investigators? | Value moves with few records and no direct transfer | It uses only gold | It is always illegal | Every transfer must pass through two central banks | Dealers settle with each other later. In many countries it is legal if licensed.
? A loan is suddenly paid off in full with funds from an unrelated company. What should the bank do? | Ask for the source of funds | Thank the customer and close the file | Offer a larger loan | Report it to the press | Early repayment from an unexplained source is a known red flag.
? Which feature of private banking raises the risk? | Close personal ties and a culture of secrecy | Small deposits | The use of branches | Fixed interest rates and simple savings products | Relationship managers may avoid hard questions to keep a wealthy client.
? A car wash reports cash sales three times higher than similar firms nearby. What does this suggest? | Illegal cash may be mixed with real sales | It has cut its prices to win new customers | Its prices are too low | It pays too much tax | Cash-intensive businesses are used to hide criminal cash among sales.
? Goods are paid for but nothing is ever shipped. What is this called in trade-based laundering? | A phantom shipment | A partial delivery | A free sample | A transit trade | Documents alone create the appearance of trade.
? What is the best meaning of a red flag? | A sign that calls for a closer look | Proof of a crime | A reason to close the account at once | A mark given by the police | Several flags together, without a good explanation, may lead to a report.
? Why do payable-through accounts carry high risk? | The foreign bank's customers can use the account directly | They hold no money | They may be opened only by governments and central banks | They pay no interest | The correspondent must be satisfied that those customers have been checked.
? An account receives many small transfers and is emptied the same day in cash. What is this pattern? | A pass-through or funnel account | A pension account | A salary account of a new employee | An escrow account | Rapid movement with no economic reason is a common sign.
? Prepaid cards attract launderers mainly because they: | can hold value that is easy to carry across borders | earn high interest | need a court order | are issued only to people without a bank account | Limits and identity checks on reloads reduce the risk.

## a3 | Methods outside banks: property, gatekeepers, virtual assets | A
Real estate, lawyers, company structures, casinos and crypto.
@notes
- **DNFBPs:** designated non-financial businesses and professions: casinos, estate agents, dealers in precious metals and stones, lawyers, notaries, accountants, and trust and company service providers.
- **Gatekeepers:** professionals who open the door to the financial system. Signs: a client in a hurry, a deal with no clear reason, use of a client account to pass money.
- **Shell company:** no real activity. **Shelf company:** formed earlier and sold with a "history". **Nominees** hide the real owner. **Bearer shares** belong to whoever holds them.
- **Trusts:** settlor, trustee, beneficiaries, protector. Useful and legal, but can hide control.
- **Real estate:** cash purchases, prices far from market value, quick resale, third-party payers.
- **Casinos:** buy chips, play little, cash out for a cheque.
- **Gold, art and luxury goods:** high value, easy to move, prices hard to judge.
- **Virtual assets:** mixers and tumblers, privacy coins, chain-hopping, unhosted wallets, peer-to-peer trades. The blockchain is public, so *analytics* can follow funds.
- **VASP:** virtual asset service provider, which must be licensed or registered and apply AML rules.
- **Human trafficking signs:** one person controls several people's accounts, wages leave at once. **Environmental crime,** such as illegal wildlife trade, also creates proceeds.
@talk
A: Why do launderers need lawyers and accountants?
B: For respect. A payment from a law firm's client account asks fewer questions than a bag of cash. That's why we call them gatekeepers.
A: And companies. What is the difference between shell and shelf?
B: A shell is empty inside. A shelf company has been sitting there for years, waiting to be bought, so it seems to have a past. Like buying an old frame for a new painting.
A: Owning a company through a trust, is it wrong?
B: Not at all. Families use trusts every day. The question is, can we find the human being at the end? If nobody will tell us, that's the problem.
A: Casinos?
B: Change cash for chips, play two rounds, change chips for a cheque. "I won it." In truth, he only visited.
A: Everyone thinks crypto is invisible.
B: It's almost the opposite. Most blockchains are public for ever. The names are missing, not the movements. Criminals use mixers and jump between chains to break the trail, and analysts use software to join it up again.
A: What should a bank see in trafficking cases?
B: Several workers with the same address and the same phone number. Wages come in and leave the same day. One person speaks for all of them. Behind that pattern there may be a human being who needs help.
@q
? Which is a DNFBP under the FATF standards? | An estate agent | A commercial bank | A stockbroker | A life insurer | Designated non-financial businesses also include casinos, lawyers and dealers in precious metals.
? A company was formed six years ago, never traded, and is now sold to a new owner. What is it? | A shelf company | A front company | A listed company | A subsidiary | Its age gives a false air of history.
? What is the main reason why bearer shares are risky? | Whoever holds the paper owns the company, with no record | They pay no dividend | They are printed abroad | They lose their value if they are not sold within a year | Many countries have banned them or fixed them in place with a custodian.
? A buyer pays cash for a villa and sells it two months later at a loss. Why is this suspicious? | A normal buyer would not accept a quick loss without reason | The law bans the sale of a home within the first year | Cash is never legal | Two months is too long | The loss may be the price of cleaning the money.
? A gambler buys $20,000 of chips, plays for ten minutes and asks for a cheque. What is the likely aim? | To turn cash into money with an apparent source | To win a large prize | To support the casino | To avoid paying income tax on his monthly wages | The cheque makes the money look like winnings.
? Which service mixes the coins of many users to hide their origin? | A tumbler or mixer | A blockchain explorer | A custodian bank | A payment gateway | It breaks the visible link between sender and receiver.
? Why can investigators often trace Bitcoin? | Transactions are recorded on a public blockchain | Each user's legal name is stored on every block | The police run the network | Coins carry a GPS signal | The addresses are visible, and the work is to link them to real people.
? What is a trust and company service provider paid to do? | Form and manage companies or trusts for others | Insure banks | Audit governments | Audit the accounts of listed companies | Global business centres rely on them, so they must identify the real owners.
? Several workers share one address, and their wages leave their accounts within hours to one person. What may this show? | Forced labour or human trafficking | A family savings plan with no concern | A payroll error | Tax planning | One person's control over many accounts is a strong indicator.
? A lawyer is asked to receive money in the client account and send it on, with no legal work. What should the lawyer do? | Refuse and consider making a report | Accept for a higher fee | Accept if the client is rich | Send it through two accounts | A client account must not be used as a bank account.
? What is "chain-hopping"? | Moving value quickly between different cryptocurrencies | Using many mobile phones | Changing jobs often | Shipping goods through a chain of ports | It makes the trail harder to follow across blockchains.
? Why do criminals like art and jewellery? | High value, easy to move, and price is a matter of opinion | They earn interest | They are always insured | They can be bought only with cash and never by card or transfer | Subjective prices make over- or under-valuation easy.
? In a trust, who puts the assets in? | The settlor | The trustee | The beneficiary | The protector | The trustee manages the assets for the beneficiaries. All parties should be identified.
? A nominee director signs papers but takes orders from someone else. What must a bank find out? | Who really controls the company | The nominee's favourite bank | The age of the office | The director's hobby | The person behind the nominee is the one who counts for risk.
? What must a virtual asset service provider do under FATF standards? | Be licensed or registered, and apply AML measures | Work only with banks | Report every transaction to the FATF in Paris | Publish customers' names | Recommendation 15 brings these firms under AML rules.

## b1 | FATF and the international bodies | B
Who writes the rules, and how countries are judged.
@notes
- **FATF (Financial Action Task Force):** created by the G7 in 1989, based in Paris. It sets the *40 Recommendations* on money laundering, terrorist financing and proliferation financing.
- **Risk-based approach (Recommendation 1):** identify, assess and understand risks, and put effort where the risk is highest.
- **Key Recommendations:** 10 customer due diligence, 11 record keeping, 12 politically exposed persons, 13 correspondent banking, 15 new technologies and virtual assets, 16 payment transparency (the *travel rule*), 20 suspicious transaction reports, 21 tipping off, 24 and 25 beneficial ownership of companies and trusts.
- **Mutual evaluations** judge *technical compliance* (the laws) and *effectiveness* (11 Immediate Outcomes).
- **Lists:** *High-Risk Jurisdictions subject to a Call for Action* (black list) and *Jurisdictions under Increased Monitoring* (grey list).
- **FATF-style regional bodies (FSRBs):** for example ESAAMLG for Eastern and Southern Africa, of which Mauritius is a member. Mauritius left the FATF grey list in October 2021.
- **Egmont Group:** network of financial intelligence units (FIUs) that share information.
- **Basel Committee:** bank supervision, including customer due diligence. **Wolfsberg Group:** large private banks that publish guidance.
- **UN:** Vienna Convention (1988, drugs), Palermo (2000, organised crime), Convention against Corruption (2003), Security Council sanctions.
@talk
A: So many bodies. How do I keep them apart?
B: Ask what each one produces. FATF makes standards for countries. Egmont shares intelligence between FIUs. Basel speaks to bank supervisors. Wolfsberg is a club of big banks giving practical advice.
A: Is FATF law?
B: No. It writes Recommendations. Countries turn them into law. But if you ignore them, you may end up on a list, and that hurts.
A: Black and grey?
B: The black list is a call for action. The rest of the world should protect itself. The grey list says, this country has weaknesses and has promised to fix them, and we're watching.
A: Mauritius knows that list.
B: It was grey-listed in 2020 and left in October 2021 after a big effort. Its regional body is ESAAMLG, and countries are evaluated again in each round.
A: What do evaluators look at?
B: Two things. Do you have the laws? And do the laws work? You can have a beautiful law and no convictions. That is good technical compliance and poor effectiveness.
A: And if I must remember just one Recommendation?
B: Number one. The risk-based approach. Know your risks, and spend your energy where they are. Everything else hangs on it.
A: And the travel rule?
B: Sixteen. Information on the sender and the receiver travels with the payment.
@q
? Which body issues the 40 Recommendations? | FATF | The Egmont Group | The Wolfsberg Group | The World Bank | FATF sets the global standards, and countries put them into their own law.
? What does the Egmont Group connect? | Financial intelligence units | Private banks | Stock exchanges | Police forces and prosecutors | It helps FIUs to exchange information safely.
? A country has strong laws but almost no investigations or confiscations. What will an evaluation find? | Good technical compliance, low effectiveness | High effectiveness, as good laws are enough | Full compliance in all areas | That it cannot be evaluated | Mutual evaluations rate the law and the results separately.
? What does the FATF grey list mean? | The country has weaknesses and is under increased monitoring | The country is under sanctions and all trade with it is banned | It is a tax haven | It has left the FATF | The country has agreed an action plan with deadlines.
? Which regional body evaluates countries in Eastern and Southern Africa, including Mauritius? | ESAAMLG | MONEYVAL | GAFILAT | APG | The Eastern and Southern Africa Anti-Money Laundering Group is a FATF-style regional body.
? What does the travel rule require? | Sender and receiver information goes with a transfer | Travellers must declare cash and jewellery at borders | Banks must visit customers | Staff must rotate countries | It comes from Recommendation 16 and also covers virtual asset transfers.
? Who are the members of the Wolfsberg Group? | Large international banks | Governments | Central banks of the G20 | Law firms | It publishes principles, such as those for private and correspondent banking.
? What is the basis of FATF Recommendation 1? | A risk-based approach | Equal checks for all customers | A ban on cash | A single world FIU | Resources go where the risk is highest.
? What does the FATF call for on countries on its "black list"? | Enhanced measures, and countermeasures in the worst cases | The end of all aid and trade, with no exception for food or medicine | Simplified checks | No action | They are high-risk jurisdictions subject to a call for action.
? Which UN convention first required countries to make laundering of drug money a crime? | The Vienna Convention of 1988 | The Palermo Convention of 2000 | The Convention against Corruption of 2003 | The Geneva Convention | Palermo later widened it to serious crimes in general.
? Which body guides bank supervisors on managing customer risk? | The Basel Committee | Interpol | The Egmont Group | The International Labour Organization | It is made up of central banks and supervisors.
? Are FATF Recommendations directly binding on a bank? | No, national laws based on them are | Yes, from the day they are published | Yes, but only for tax | Only on Mondays | FATF members commit to apply them through national law and supervision.
? What does a national risk assessment do? | Identifies a country's main laundering and terrorist financing risks | Sets the exchange rate | Rates each citizen | Replaces the risk assessments that banks make of their own business | It helps authorities and firms to focus their effort.
? Which FATF Recommendation deals with suspicious transaction reporting? | 20 | 10 | 1 | 40 | Recommendation 21 follows it, on tipping off and confidentiality.
? What does an FIU do? | Receives and analyses suspicious reports and passes intelligence on | Licenses new banks and sets the interest rate for loans | Gives loans to banks | Trains customers | Its analysis supports investigators and prosecutors.

## b2 | Key laws with international reach | B
United States, European Union, United Kingdom, and an example from Mauritius.
@notes
- **US Bank Secrecy Act (1970):** records and reports, such as Currency Transaction Reports for cash above $10,000 in a day, and Suspicious Activity Reports (SARs).
- **USA PATRIOT Act (2001):** s311 special measures against foreign risks; s312 due diligence on foreign correspondent and private accounts; s313 no shell banks; s314 information sharing; s319 seizing funds held in US correspondent accounts; s326 customer identification; s352 AML programme.
- **FinCEN** is the US FIU. **OFAC** runs US sanctions.
- **Extraterritorial reach:** using the US dollar or the US financial system can bring a foreign bank under US law.
- **European Union:** directives set a minimum for members. A single *AML Regulation* applies directly from July 2027, and a new authority, *AMLA*, is based in Frankfurt.
- **United Kingdom:** Proceeds of Crime Act 2002, Money Laundering Regulations 2017, Terrorism Act 2000. Reports go to the National Crime Agency. A "consent" SAR asks for a defence before acting.
- **Anti-bribery:** US FCPA (1977), UK Bribery Act (2010).
- **Mauritius:** the Financial Intelligence and Anti-Money Laundering Act 2002 (FIAMLA) and its 2018 Regulations. Reports go to the FIU. The Bank of Mauritius and the Financial Services Commission supervise.
- **Data protection** and AML must live together: collect for a lawful purpose, and protect it.
@talk
A: Why does a bank in Port Louis care about an American law?
B: Because of the dollar. Most dollar payments pass through New York at some point. Touch the US system, and US law can touch you.
A: That is what they call extraterritorial reach.
B: Yes. Section 319 of the PATRIOT Act is the sharp end. Authorities can seize money from a foreign bank's correspondent account in the United States.
A: So many sections. Which matter most?
B: Learn a few by their story. 311, special measures, the big stick. 312, look hard at foreign correspondents. 313, no shell banks. 314, sharing information. 326, know who your customer is. 352, have a programme.
A: And Europe is changing.
B: Until now, each country wrote its own law from a directive. From July 2027 one regulation applies directly, and a new authority in Frankfurt will supervise some of the riskiest firms.
A: The United Kingdom?
B: The Proceeds of Crime Act is the heart. If you suspect something and need to go on with a transaction, you ask the National Crime Agency first.
A: At home in Mauritius?
B: FIAMLA, with its regulations of 2018. You report to the Financial Intelligence Unit. Banks answer to the Bank of Mauritius, and global business firms to the Financial Services Commission.
A: Will the exam ask about Mauritius?
B: Unlikely. But your employer will.
@q
? Which US agency is the financial intelligence unit? | FinCEN | OFAC | The SEC | The FDIC | OFAC administers sanctions.
? A foreign bank with no US branch clears dollars through New York. What is the main legal point? | US law can reach it through its US correspondent account | US law never applies to a bank that has no branch in the US | Only UN law applies | It must become a US bank | Use of the US system gives US authorities a basis to act.
? Which section of the USA PATRIOT Act bans accounts for foreign shell banks? | Section 313 | Section 326 | Section 352 | Section 314 | Section 326 covers customer identification and 352 the AML programme.
? What does a Currency Transaction Report in the US cover? | Cash transactions above $10,000 in one day | Any transfer abroad above $3,000 | All wire transfers | Share sales | It is based on amount, not on suspicion.
? Why does section 314(b) of the PATRIOT Act matter to banks? | It lets them share information with each other about suspected laundering | It bans cash | It sets interest rates | It lets them close accounts without giving any reason to the regulator | Sharing is voluntary, and protected if the rules are followed.
? What will apply directly in all EU countries from July 2027? | A single AML Regulation | The Bank Secrecy Act | One European police force | A common tax rate | Directives had to be written into national law. A regulation applies directly.
? Where is the EU's new Anti-Money Laundering Authority, AMLA, based? | Frankfurt | Paris | Brussels | London | It will supervise some of the riskiest institutions directly.
? Which UK body receives suspicious activity reports? | The National Crime Agency | The Bank of England | The Serious Fraud Office | HM Treasury | The UK FIU sits in the National Crime Agency.
? What is the main AML law of Mauritius? | FIAMLA 2002 | The Companies Act 2001 | The Bribery Act 2010 | The Vienna Convention | The Financial Intelligence and Anti-Money Laundering Act set up the FIU.
? What does section 311 of the PATRIOT Act allow? | Special measures against a foreign bank or country of primary laundering concern | Low-cost loans to foreign banks that agree to follow all the US rules | A tax on transfers | The sale of bank data | The strongest measure cuts the target off from US correspondent accounts.
? How should privacy law and AML law be applied together? | Collect data for the legal AML purpose and protect it | Ignore privacy law when a customer is high risk | Ignore AML when privacy applies | Delete all data after a day | AML duties give a legal basis, but security, limits and retention rules still apply.
? Which US law forbids bribing foreign officials? | The Foreign Corrupt Practices Act | The Bank Secrecy Act | The Bank Secrecy Act of 1970 | The Magnitsky Act | The FCPA also requires proper books and records from listed companies.
? Which section requires a US bank to identify and verify its customers? | Section 326 | Section 311 | Section 319 | Section 505 | It is the customer identification programme.
? Who supervises global business companies' service providers in Mauritius? | The Financial Services Commission | The Bank of Mauritius | The Stock Exchange of Mauritius | The Ministry of Tourism | The Bank of Mauritius supervises banks and cash dealers.
? A UK bank suspects a payment but wants to process it. What must it do first? | Report to the National Crime Agency and seek a defence | Ask the customer whether the money comes from a crime | Process it and report next year | Split it into parts | A defence against money laundering request protects the bank if consent is given or the time limit passes.

## b3 | Sanctions | B
Lists, ownership rules, and the ways people try to escape them.
@notes
- **Sanctions** are restrictions used for foreign policy and security. They apply *strictly*: a breach can be punished even without intent.
- **Issuers:** UN Security Council, OFAC (US), EU, OFSI (UK), national lists.
- **Types:** *comprehensive* (a whole country), *targeted or list-based* (persons, companies, ships), *sectoral* (certain dealings in a sector), trade and arms embargoes, travel bans.
- **SDN list:** OFAC's Specially Designated Nationals.
- **50% rule (OFAC):** a company owned 50% or more, in total, by blocked persons is also blocked. The EU and UK also look at *control*.
- **Freeze or reject:** *blocked* funds go into a frozen account and are reported. *Rejected* transactions are not processed and returned.
- **Primary sanctions** bind the country's own persons. **Secondary sanctions** threaten foreigners who deal with the target.
- **Screening:** customers, owners and payments, at the start and each time a list changes. *Fuzzy matching* finds similar spellings.
- **Evasion:** removing information from payments (*stripping*), changing ownership to 49%, shell companies, transhipment through third countries, ships turning off their tracking (AIS), crypto.
- **Licences:** official permission for something otherwise forbidden, such as humanitarian goods.
@talk
A: How are sanctions different from money laundering rules?
B: Laundering rules ask you to judge risk. Sanctions leave no room. If the name is on the list, you stop. Even an honest mistake can cost you.
A: So a small payment to a listed person?
B: Is still a breach. There's no small enough.
A: Explain the fifty percent rule.
B: Two listed people own thirty percent and twenty-five percent of a company. The company's name is on no list. Add the shares: fifty-five. Under the American rule, the company is blocked too.
A: So checking names isn't enough.
B: You must know the owners. That's why due diligence and sanctions are cousins.
A: Freeze or reject?
B: If the property belongs to a blocked person, freeze it and report. If the deal is simply forbidden, but no blocked property is involved, refuse to process it. Do not send blocked money back. That's a common trap.
A: What do people do to slip through?
B: They cut names out of payment messages. That is stripping. They sell two percent to a cousin, so that they hold forty-nine. Ships turn off their signal at night and come back with a full tank.
A: How does the screening system help with names like Mohammed?
B: Fuzzy matching. One name may have ten spellings. The system shows close matches, and a trained person decides.
@q
? Blocked person X owns 30% of a company and blocked person Y owns 25%. What is the company's status under OFAC's rule? | Blocked, because together they own 50% or more | Free, because neither owns 50% | Free, because it is not on the list | Blocked only if it trades with the US | Shares of blocked persons are added together.
? What must a bank do with funds that belong to a sanctioned person under a blocking order? | Freeze them and report | Return them to the sender | Close the account and pay out | Send them to the press | Returning the funds would give the person access to them.
? A bank removes a sanctioned country's name from a payment message. What is this called? | Stripping | Structuring | Screening | Layering | Large banks have paid very heavy fines for it.
? Which list is kept by OFAC? | The Specially Designated Nationals list | The FATF grey list | The Consolidated Sanctions List of the EU | The Basel list | US persons may not deal with those on the SDN list.
? What does fuzzy matching do? | Finds names that are similar but not identical | Hides customer data | Compares a photo with the face of a customer | Compares interest rates | It catches different spellings, but needs good settings to limit false alarms.
? Is intent needed for a sanctions breach to be punished in many systems? | No, liability can be strict | Yes, always | Only for large amounts | Only for banks | Good controls and self-reporting can reduce the penalty.
? What are secondary sanctions? | Measures against foreigners who deal with a sanctioned target | A second fine on the same person for the same breach | Sanctions that last two years | Sanctions by a city | They push third-country firms to choose between markets.
? A shipment of medicine to a sanctioned country needs what? | A licence or an exemption | Nothing at all | A letter from the buyer | A cash payment | Humanitarian goods are often allowed, but under conditions.
? When should customers be screened against sanctions lists? | At the start, and when lists or customer data change | Once every ten years | Once at the start, and never again after that | Only if they complain | Lists change without notice, so screening must be continuous.
? A tanker switches off its tracking system near a sanctioned port. What is this a sign of? | Sanctions evasion | A normal safety step | A lower insurance cost | Good fuel economy | Gaps in AIS signals are a known red flag in shipping.
? Which body imposes sanctions that all UN members must apply? | The Security Council | The World Trade Organization | The FATF | The Egmont Group | They act under Chapter VII of the UN Charter.
? What are sectoral sanctions? | Limits on certain dealings with part of an economy | A total ban on all trade with a country | Bans on one person | Rules on office space | For example, a ban on long-term lending to energy firms.
? A sanctioned owner cuts his share from 60% to 49% the day after listing. What should the bank do? | Look closely at whether he still controls the company | Clear the company at once, as 49% is below the limit | Ignore the change | Lower the risk rating | The transfer may be a sham, and EU and UK rules also consider control.
? Who applies financial sanctions in the UK? | OFSI | FinCEN | AMLA | The Wolfsberg Group | The Office of Financial Sanctions Implementation is part of HM Treasury.
? What makes a good response to a possible name match? | Compare other details, such as date of birth and country, and record the decision | Reject every match without review | Accept every match without review | Ask the customer to explain the match, and close the alert if he denies it | Extra identifiers separate true matches from false ones.

## c1 | Risk assessment and the compliance programme | C
The pillars, the people, and a culture that supports them.
@notes
- **Programme pillars:** (1) policies, procedures and controls, (2) a compliance officer with authority, (3) training, (4) independent testing, (5) customer due diligence.
- **Enterprise-wide risk assessment:** inherent risk (customers, products, countries, channels) less the strength of controls = residual risk. Update it regularly and when the business changes.
- **Risk factors:** *customer* (PEP, cash business, complex ownership), *geography*, *product* (private banking, correspondent, virtual assets), *channel* (non-face-to-face, agents).
- **The board** approves the programme, sets the culture and gives resources. **Senior management** puts it into practice.
- **Compliance officer (MLRO in some countries):** independent, senior, with direct access to the board and to all information.
- **Three lines:** the business owns the risk; compliance advises and monitors; audit tests independently.
- **Training:** fits the role; new staff, the front line, compliance, the board; recorded and refreshed.
- **Independent testing:** by people who do not run the programme.
- **New products:** assess the risk *before* launch.
- **Group-wide programmes:** apply the stricter of home and host rules. If the host country does not allow it, take extra steps and tell the home supervisor.
- **Whistleblowing** and disciplinary rules support the culture.
@talk
A: If a regulator visits tomorrow, what will they ask for first?
B: Your risk assessment. It tells them if you know yourself. Then they check whether your controls match what you wrote.
A: How do I build it?
B: Four questions. Who are our customers? What do we sell? Where? And how do we reach them? Score the danger, then score the controls. What remains is residual risk.
A: Can I buy a template?
B: You can start with one. But if a fishing-village cooperative and a crypto exchange have the same risk assessment, somebody has copied.
A: What about the compliance officer?
B: The person needs three things. Knowledge, authority, and a door that opens to the board. A compliance officer who needs the sales director's permission is decoration.
A: Training. Once a year, click, click, done?
B: That's how it dies. A cashier should learn what strange cash looks like. The board should learn what it is responsible for. Different people, different stories.
A: Who tests the programme?
B: Someone who does not run it. Internal audit or an outside firm. You can't mark your own exam.
A: And when the business wants to launch a new app next week?
B: Risk assessment first, launch second. It is much cheaper to put a lock on the door before the house is full.
@q
? Who should carry out independent testing of an AML programme? | People who do not run it | The compliance officer | The sales team | The customers | Internal audit or an outside party can do it, if qualified.
? A bank wants to launch a mobile wallet. When should the financial crime risk be assessed? | Before the launch | After the first year | When a fine arrives | Only if customers complain | FATF Recommendation 15 calls for assessment before new products are used.
? What is residual risk in an enterprise-wide risk assessment? | Inherent risk after the effect of controls | Risk before any controls | The number of reports made | The risk before any control is applied | It shows whether more controls are needed.
? Which feature does a compliance officer need most? | Independence and direct access to the board | A sales target | A bonus based on the number of new accounts | A seat near the branch door | Without authority the role cannot challenge the business.
? Who has the final responsibility for the AML programme? | The board of directors | The newest analyst | The external auditor | The regulator | The board approves it and gives it resources, and sets the tone.
? Which training plan is best? | Content matched to each person's role | The same slide for everyone, once | Training for compliance staff only | Training after a fine | Tellers, relationship managers and directors face different risks.
? A branch abroad faces weaker AML rules than head office. Which rules should it follow? | The stricter home rules, where local law allows | The weaker local rules, as the branch is under local law | No rules | The customer's choice | If local law blocks this, the group takes extra measures and informs the home supervisor.
? Which is a geographic risk factor? | Dealings with a country under a FATF call for action | A customer who owns several car washes and pays in cash | A numbered account product | An account opened online | The others are customer, product and channel factors.
? When should an enterprise-wide risk assessment be updated? | Regularly, and when the business or risks change | Only when a regulator asks the bank to do so | Every 20 years | When staff numbers fall | A merger or a new market can change the risk picture quickly.
? In the three lines model, who owns financial crime risk in daily business? | The front-line business units | Internal audit | The regulator | The compliance officer only | The first line takes the risk and must manage it.
? What shows a strong culture of compliance? | A profitable but suspicious client is turned away | Compliance is told after deals close | Bonuses depend only on sales | Alerts are closed quickly to clear the list | Culture is seen when money and rules pull in different directions.
? Opening accounts through agents without meeting the client is which type of risk? | Channel risk | Currency risk | Credit risk | Country risk | Delivery channels that put distance between bank and customer raise the risk.
? What should a training record show? | Who was trained, on what, when, and the results | Only the trainer's name | The cost of lunch | Only the number of people who attended | Regulators ask for proof that training happened and worked.
? A firm rates every customer as low risk. What is the likely conclusion of an examiner? | The method does not really separate risks | The firm has chosen its customers well | No controls are needed | The firm should stop screening | A credible method gives a spread of ratings, with reasons.
? What should happen to findings from an independent test? | They are tracked until fixed, and reported to the board | They are filed away | They are kept by the tester until the next test a year later | They are deleted after a month | Repeated findings are a serious concern for regulators.

## c2 | Knowing the customer | C
Due diligence, beneficial owners, PEPs, and watching the relationship.
@notes
- **Customer due diligence (CDD):** identify and verify the customer; identify the *beneficial owner*; understand the purpose of the relationship; monitor it.
- **When:** new relationship, occasional transaction above the limit, suspicion, or doubt about earlier data.
- **Beneficial owner:** the *natural person* who finally owns or controls the customer. A threshold of 25% is common, and lower for high risk. If no one owns enough, look at control, then at the senior managing official.
- **Simplified (SDD)** for proven low risk; **enhanced (EDD)** for high risk: more information, source of funds and of wealth, senior approval, closer monitoring.
- **Source of funds:** where the money in this transaction comes from. **Source of wealth:** how the person became rich.
- **PEP (politically exposed person):** someone with a prominent public function, plus family and close associates. Foreign PEPs always need EDD, senior approval and source of wealth. A PEP is *not* a criminal.
- **Risk rating** drives how often to review: for example every year for high risk.
- **Trigger events:** change of owner, new country, bad news.
- **Reliance on third parties** is allowed under conditions, but responsibility stays with you.
- **Cannot complete CDD?** Do not open the account or do the transaction, and consider a report.
- **Keep records** at least five years after the relationship ends.
@talk
A: What is the difference between identifying and verifying?
B: Identifying is asking, "What's your name?" Verifying is checking the passport.
A: And with a company?
B: Peel the onion. Company A belongs to company B, which belongs to a trust. Keep peeling until you find a human being. That's the beneficial owner.
A: Suppose nobody holds more than twenty-five percent.
B: Then ask who controls it in another way. A family agreement, a veto, a right to choose directors. If you still find nobody, record the senior manager, and record how you searched.
A: Politicians next. Do we refuse them?
B: No. A PEP is a risk, not a crime. They may have access to public money, so ask more, get senior approval, and understand how they became wealthy.
A: Source of funds, source of wealth. People mix them up.
B: Funds, this money, today. "I sold my car." Wealth, the whole story. "I built a hotel over thirty years."
A: What if a customer won't answer?
B: Then you can't finish due diligence, and you can't open the account. And ask yourself if the refusal itself deserves a report.
A: Once the account is open, are we done?
B: You have only just met. People change, companies are sold, news arrives. Due diligence is a relationship, not a wedding photo.
@q
? Who is a beneficial owner? | The natural person who finally owns or controls the customer | The company's lawyer | Any employee | The person who signs the account opening form at the bank | It must be a human being, not another company.
? What must be done for a foreign politically exposed person? | Enhanced due diligence and senior approval | Refusal in all cases | Refusal of the account in every case | Nothing special | FATF also asks for source of wealth and funds, and closer monitoring.
? "I sold my house last month." What does this explain? | Source of funds | Source of wealth | Beneficial ownership | Risk appetite | It explains one amount of money, not the person's whole wealth.
? A customer refuses to say who owns the company. What should the bank do? | Not open the account, and consider a report | Open it with a warning | Open it and ask again next year | Open the account and look for the owner on the internet | Due diligence cannot be completed, so the relationship must not begin.
? Person A owns 60% of company X, which owns 50% of the customer. What is A's indirect share of the customer? | 30% | 110% | 60% | 50% | 60% × 50% = 30%, which is above a 25% threshold.
? Which event should trigger a review of the customer before the planned date? | A change of ownership | A birthday | A new branch opening | A public holiday | Trigger events change the risk profile.
? A bank relies on a law firm's identity checks. Who is responsible if they were poor? | The bank | The law firm only | The customer | The regulator | Reliance does not pass on the responsibility.
? How long do FATF standards ask that CDD records be kept after the relationship ends? | At least five years | Until the next yearly audit | Two years | For ever | National law may require longer.
? Is the wife of a foreign minister a PEP? | Yes, family members are covered | No, only the minister is covered | Only if she works | Only if she votes | Close associates are covered too.
? When may simplified due diligence be used? | When a risk assessment supports low risk | Whenever the customer is in a hurry | For all local customers | When there is suspicion | It is never allowed where there is suspicion of laundering.
? What is the purpose of asking why an account is being opened? | To know what activity to expect | To sell a loan | To fill in a form | To test the customer's memory | An expected profile lets the bank spot what does not fit.
? No person holds 25% or controls a company in another way. Whom should the bank record? | The senior managing official | The first employee | Nobody | The company's external auditor | The bank should also note the steps it took to find an owner.
? Which is part of enhanced due diligence? | Getting senior management approval | Skipping verification | Reviewing every ten years | Accepting a copy with no check | EDD also adds information, evidence of wealth and closer monitoring.
? A person looks up customers' names in news sources for links to crime. What is this check called? | Adverse media screening | Fuzzy logic | Transaction monitoring | Structuring | Bad news can raise the risk rating or lead to a report.
? Two employees open an account for a friend with no papers. Which risk control has failed? | Know your employee and supervision | Sanctions screening of payments | Trade finance | Data analytics | Staff can be a risk too, so screening and checks matter.

## c3 | Monitoring, investigating and reporting | C
From alert to report, and what you must never say to the customer.
@notes
- **Flow:** alert → review → case → decision → report or close, with reasons written down.
- **Suspicious transaction or activity report (STR or SAR):** made to the FIU when there is suspicion or reasonable grounds. *Attempted* transactions count. There is *no minimum amount*.
- **A good narrative** answers who, what, when, where, why and how, in time order, in plain words, with no legal conclusion of guilt.
- **Time limits** come from national law. Act promptly.
- **Tipping off:** telling the customer or others that a report was made, or may be made, is an offence.
- **Safe harbour:** the law protects those who report in good faith.
- **After a report:** decide whether to keep the relationship, watch it closely, and report again if it goes on.
- **Law enforcement requests:** check that they are valid, tell the legal team, answer in full and on time. If asked in writing to keep an account open, consider it with care.
- **Internal investigation:** collect documents, protect them, interview, keep a log. *Legal privilege* can protect lawyers' advice.
- **Quality:** watch *false positives* (alerts that are nothing) and *false negatives* (missed cases).
- **Never close alerts just to clear a backlog.**
@talk
A: A teller notices something odd. What happens next?
B: She tells the compliance team, using the internal form. She does not play detective, and she says nothing to the customer.
A: Why nothing?
B: Because warning the customer is a crime in itself. It's called tipping off. Even a kind sentence, like "I had to write a report about you", can destroy an investigation.
A: But she may ask normal questions?
B: Of course. "What is the purpose of this transfer?" That's good service. It is the report that must stay secret.
A: How sure must we be before we report?
B: You don't need proof. Suspicion is enough. The FIU has other pieces of the puzzle. Yours may be the missing one.
A: What makes a good report?
B: Tell a story that a stranger can follow. Who are these people? What did they do, when and where? Why is it strange for them? Leave out the jargon, and don't call anyone a criminal.
A: What if the customer walks away and cancels?
B: You may still have to report. Attempts count.
A: We have four thousand old alerts. Could we close the small ones?
B: Not without looking. Banks have paid enormous fines for exactly that. Fix the rules that make bad alerts, get help, and write down each decision.
@q
? A teller tells a client, "We had to report your deposit." What has she done? | Tipped off the client | Given good service | Completed due diligence | Filed a report | It is an offence in most countries because it can ruin an investigation.
? What level of certainty is needed to file a suspicious report? | Suspicion or reasonable grounds | Proof beyond doubt | A court order | The customer's confession | Investigation and proof are for the authorities.
? A customer cancels a strange transfer when asked for papers. Should the bank consider a report? | Yes, attempted transactions count | No, as no money moved | Only if it was over $10,000 | Only if he returns | FATF Recommendation 20 covers attempts, whatever the amount.
? Which item belongs in a good report narrative? | A clear account of who, what, when, where and why | A statement that the client is guilty of a named crime | Gossip about the family | Only a list of account numbers | Facts and the reason for suspicion help the FIU most.
? To whom is a suspicious transaction report normally sent? | The financial intelligence unit | The public prosecutor of the court | The newspaper | The bank's shareholders | In some countries another agency is named, but it is never the customer.
? What protects an employee who reports in good faith and turns out to be wrong? | Safe harbour provisions | Fuzzy matching | Banking secrecy rules | The 50% rule | The law shields good-faith reporters from civil and criminal liability.
? What is a false positive in transaction monitoring? | An alert on activity that proves to be normal | A criminal payment that the system did not flag | A forged passport | A wrong exchange rate | Too many of them waste time and hide real cases.
? A bank has a large backlog and closes all alerts under $5,000 without review. What is wrong? | Suspicious activity may be missed, and the law breached | Nothing, as sums under $5,000 are never used by criminals | It saves the regulator time | It is required by FATF | There is no safe minimum amount for suspicion.
? The police ask in writing for an account to stay open for an investigation. What should the bank do? | Consider the request with legal advice and document it | Close it at once | Close the account at once to protect the bank | Ignore the letter | The bank decides, weighing its own risk, and keeps the written request.
? After a report, similar activity continues. What should the bank do? | Go on monitoring and report again if needed | Stop watching the account, as one report is enough | Tell the customer to stop | Delete the first report | It should also consider whether to keep the relationship.
? Who inside the bank should know that a report was filed? | Only those who need to know | All staff | The customer's relationship manager in every case | The branch cleaner | Limiting knowledge reduces the danger of tipping off.
? What should an analyst write when closing an alert without a report? | The reasons and the evidence for the decision | Nothing | "OK" | The customer's own view of why the alert was raised | An examiner should be able to follow the reasoning later.
? Which step comes first when an internal investigation begins? | Secure the relevant documents and data | Interview the suspect in public | Announce the results | Pay the fine | Evidence can vanish quickly once people know.
? Which question may a bank employee ask a customer? | "What is the purpose of this payment?" | "Did you know we reported you?" | "Are the police looking for you?" | "Shall I warn you next time?" | Normal due diligence questions are not tipping off.
? What is a valid reason to refuse a data request from a person who says he is a police officer? | It has not been verified as a lawful request | It came in the morning | It concerns a rich client of the bank | It is too short | Check identity and legal basis before giving customer data.

## d1 | Tools and technology against financial crime | D
Monitoring systems, data, AI, and the human who stays in charge.
@notes
- **Rules-based monitoring:** scenarios and thresholds, such as many cash deposits in a week. Easy to explain; many false alarms.
- **Machine learning:** *supervised* (learns from past cases), *unsupervised* (finds unusual clusters). Better detection, but needs good data, and results must be *explainable*.
- **Network or link analysis:** shows connections between people, accounts, addresses and devices.
- **Tuning:** adjust scenarios. *Above-the-line* testing checks alerts; *below-the-line* testing looks at what the system did not flag.
- **Model governance:** document, validate independently, watch for *drift* and *bias*.
- **Data quality and lineage:** complete, accurate, traceable from source to alert. Missing data means missing alerts.
- **e-KYC:** digital identity, biometrics, *liveness* checks against deepfakes. **Perpetual KYC (pKYC):** reviews triggered by events instead of the calendar.
- **RPA:** robots gather documents for analysts. **Generative AI:** drafts narratives, but a person checks.
- **Blockchain analytics:** clusters wallets and scores their risk.
- **RegTech:** tools for firms. **SupTech:** tools for supervisors.
- **Buying a system** does not pass on responsibility. Do vendor due diligence and test before going live.
- **Public-private partnerships** and privacy-enhancing tools let parties share insight.
@talk
A: Will a computer do my compliance job?
B: It will do the boring half. Collecting papers, drawing connections, sorting alerts. The judgement stays with you, and so does the blame.
A: What is wrong with old-fashioned rules?
B: Nothing, but they are blunt. "Flag every cash deposit above nine thousand." Criminals learn the number, and honest shopkeepers trigger it every day.
A: So machine learning is better?
B: It sees patterns no rule could describe. But it learns from your past. If your past missed something, so will the machine. And you must be able to explain to a regulator why it flagged this person.
A: "The computer said so" is not an answer?
B: Never.
A: What is below-the-line testing?
B: Fishing just outside the net. You take a sample of what the system ignored, and look for suspicious cases. If you find some, your net has holes.
A: And perpetual KYC?
B: Instead of reviewing a client every three years, you react when something changes. New director, new address, bad news. The file stays fresh.
A: Deepfakes scare me.
B: They should. A face on a screen can be invented. Liveness checks ask the person to move, and look for signs of a fake.
A: What do projects get wrong most often?
B: Data. A brilliant engine with half the transactions missing is a car with no road.
@q
? A bank tests a sample of transactions that did NOT trigger an alert. What is this called? | Below-the-line testing | Above-the-line testing | Vendor due diligence | Fuzzy matching | It shows whether thresholds are set too high and miss real cases.
? A regulator asks why a model flagged a client and nobody can say. Which requirement is not met? | Explainability | Velocity | Portability | Liveness | Decisions that affect customers and reports must be understood by people.
? Which tool best shows that ten accounts share one phone number? | Link analysis | A currency converter | A pie chart | A credit score | Network tools reveal hidden connections between customers.
? What is perpetual KYC? | Customer reviews triggered by events as they happen | A review every ten years | A full check of each customer on the same day every year | A lifetime account | It replaces or supports fixed review cycles with continuous updates.
? A monitoring system receives no data from the bank's card system. What is the main danger? | Suspicious card activity will not be seen | Analysts will get far too many alerts | The cards will expire | Interest will be wrong | Monitoring is only as complete as the data that feeds it.
? What does a liveness check protect against? | Photos, masks or deepfakes in online identification | Slow internet | A customer who changes address too often without telling the bank | Late payment | It tests that a real person is present at the camera.
? A bank buys a well-known screening tool. Who answers to the regulator if it fails? | The bank | The vendor | The customers | Nobody | Outsourcing or buying a tool does not transfer responsibility.
? A model trained five years ago finds fewer real cases each month. What is the likely problem? | Model drift | Tipping off | Stripping | Nesting | Behaviour has changed, so the model needs review and new training.
? Which use of generative AI is acceptable in reporting? | Drafting a narrative that an analyst checks and corrects | Filing reports with no human review | Deciding guilt | Sending reports without any human review | Outputs may be wrong, and confidential data must be protected.
? What is a benefit of robotic process automation in alert reviews? | It gathers data from several systems for the analyst | It decides alone which cases to report to the FIU | It approves reports | It writes the law | It saves time on routine work and leaves judgement to people.
? What is SupTech? | Technology used by supervisors | Software for supermarkets | A type of virtual asset | A sanctions list | RegTech is technology used by regulated firms.
? Which is a strength of rules-based monitoring? | It is easy to explain and test | It learns alone | It never gives false alarms | It needs no thresholds | The weakness is that criminals can learn the rules and many alerts are false.
? What does blockchain analytics software do? | Groups wallets and links them to known risks | Creates new coins | Guarantees the price of a coin for its owner | Stores passwords | It helps firms to see exposure to mixers, dark markets or sanctioned addresses.
? Unsupervised learning is useful because it: | can find unusual patterns not seen before | needs labelled cases | follows fixed rules | needs no data and no checks by people | It groups similar behaviour and shows outliers.
? What should happen before a new monitoring model goes live? | Independent validation and testing | A press release | A vote by the analysts | A rise in all thresholds | Validation checks the design, data and results before the bank relies on it.
`;
