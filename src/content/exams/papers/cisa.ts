// CISA, exam content outline of August 2024. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const CISA = `
## a1 | Planning an IS audit | A
Charter, risk-based planning, types of control and materiality.
@notes
- **The exam:** 150 questions in 4 hours, scaled 200 to 800, pass at 450. Think like an *auditor*: evaluate and report, do not fix or manage.
- **Audit charter:** approved by the board or audit committee; gives authority, scope and responsibility. **Engagement letter:** for one job or an outside auditor.
- **Risk-based planning:** learn the business first, assess risk, then choose what to audit.
- **Audit risk** = inherent risk × control risk × detection risk. The auditor can change only *detection risk*.
- **Types of audit:** compliance, financial, operational, integrated, administrative, forensic, IS.
- **Controls by timing:** preventive, detective, corrective; also deterrent, compensating, directive.
- **General controls** cover the whole environment. **Application controls** cover input, processing and output.
- **Materiality:** would the matter affect the decisions of the users?
- **Independence** of the function and *objectivity* of the auditor. An auditor who helped to design a system must not audit it.
- **Standards:** ISACA's ITAF: standards are mandatory, guidelines explain, tools and techniques help. **COBIT** is a framework for governance.
- **Control self-assessment (CSA):** managers assess their own controls; the auditor is a *facilitator*.
@talk
A: What is the most common mistake in the CISA exam?
B: Good technicians want to fix the problem. The exam wants an auditor. You look, you judge, you report. You don't reconfigure the firewall.
A: So where does an audit start?
B: With understanding the business. Before the server list, before the tools. What does this company do, and what would hurt it?
A: Then risk.
B: Yes. You never have time to audit everything. You go where the damage would be greatest.
A: The audit risk formula. Which part can I control?
B: Detection risk only. Inherent risk comes from the nature of the business. Control risk comes from management. But I can do more testing, and lower the chance that I miss something.
A: I helped to design the payroll system. May I audit it?
B: No. Tell your manager. Objectivity is gone, or at least it looks gone, and that's enough.
A: What about CSA? Do managers audit themselves?
B: They assess their own controls, in workshops or with questionnaires. You guide. It teaches them that control is their job. But it doesn't replace the audit.
A: A word that I see everywhere is "best".
B: "Best", "first", "most important", "greatest concern". Several answers may be true. Choose the one that comes earliest, or that covers the others.
@q
? What should an IS auditor do first when planning an audit? | Gain an understanding of the business | Choose the software for testing | Test a sample of the controls | Write the draft of the report | Without knowing the business, risks cannot be judged.
? Which risk can an auditor reduce by doing more testing? | Detection risk | Inherent risk | Control risk | Business risk | The other risks exist whatever the auditor does.
? Who should approve the IS audit charter? | The board or audit committee | The chief information officer | The IS audit team leader | The head of security | Approval at the top gives authority and independence.
? An auditor helped to design the new payroll system last year. She is asked to audit it. What is the main problem? | Impaired objectivity | Lack of skill | Lack of authority | Higher audit cost | She would be reviewing her own work.
? What is the auditor's role in a control self-assessment? | Facilitator | Decision maker | Control owner | System designer | Managers assess their own controls, and the auditor supports the process.
? Which is a preventive control? | A rule that blocks weak passwords | A daily log review | A restored backup | An alarm that sounds after a break-in | It stops the problem before it occurs.
? A user cannot approve the payment that she entered. Which type of control is this? | Segregation of duties | Compensating control | Corrective control | Hash total | It prevents one person from making and hiding an error or fraud.
? Which control is an application control? | A check that an order number exists | A locked door to the data centre | A policy on software changes | A plan for staff training | Input checks belong to one application. The others cover the whole environment.
? What is the main benefit of a risk-based audit plan? | Effort goes to the areas of greatest risk | All systems are tested each year | Fewer skilled auditors are needed | Management sets the results | Audit resources are limited, so they must go where they matter most.
? Why does an auditor consider materiality? | To judge if a weakness matters to users | To count the total number of controls | To decide the price of the audit | To choose who will receive praise | Small matters may be reported in another way.
? Which ISACA guidance is mandatory for CISA holders? | Standards | Guidelines | White papers | Tools and techniques | Guidelines help auditors to apply the standards.
? A small firm cannot separate two duties. A manager reviews all transactions each day. What is this? | A compensating control | A deterrent control | A preventive control | An inherent control | It lowers the risk caused by a missing control.
? A review combines financial, operational and IT controls. What type of audit is it? | Integrated | Compliance | Forensic | Administrative | Business processes and the technology behind them are assessed together.
? Which document fits the terms of one audit done by an outside firm? | An engagement letter | An audit charter | A service catalogue | A risk register | The charter covers the whole function. The letter covers one assignment.
? The IS audit manager reports to the chief information officer. What is the greatest concern? | Lack of independence | Lack of technical data | Higher staff costs | Slow approval of leave | The function must not report to the person whose area it audits.

## a2 | Doing the audit: evidence, sampling and reporting | A
How to test, how much is enough, and how to say what you found.
@notes
- **Phases:** planning → fieldwork and documentation → reporting and follow-up.
- **Compliance test:** is the control *working as designed*? **Substantive test:** is the *data* right? Strong controls allow less substantive work.
- **Sampling:** *attribute* for compliance (rate of errors); *variable* for substantive (value in money). *Statistical* or judgemental. *Stop-or-go* for few expected errors; *discovery* for fraud.
- **Confidence up, sample up. Expected errors up, sample up. Tolerable error up, sample down.**
- **Evidence:** sufficient, reliable, relevant, useful. Outside sources beat inside ones; the auditor's own work beats the client's word; originals beat copies.
- **Techniques:** observation, interview, walkthrough, reperformance, review of documents.
- **CAATs and analytics:** test whole populations. Check the *completeness and accuracy* of the data first.
- **Continuous auditing:** by auditors, near to real time. **Continuous monitoring:** by management. Tools: *ITF* (dummy records in the live system), *SCARF*, *snapshots*, *audit hooks*, *parallel simulation*.
- **Finding:** criteria, condition, cause, effect, recommendation.
- **Before the report:** discuss findings with management to confirm the facts. If they fixed the problem during the audit, *still report it* and note the fix.
- **Follow-up** checks that agreed actions were done. Management decides on the action; the auditor reports if risk is too high.
@talk
A: Compliance test or substantive test?
B: Compliance asks, "Did they lock the door each night?" Substantive asks, "Is all the money still there?"
A: And if the door is always locked?
B: Then I count less of the money. If the door is often open, I count all of it.
A: Sampling. Attribute and variable?
B: Attribute is yes or no. Was the form signed? Variable is how much. By how many dollars is the stock wrong?
A: What evidence is the strongest?
B: What I get myself, or from an independent outsider. A letter straight from the bank beats a printed page from the accountant. And an interview alone is the weakest.
A: I extracted a huge file from the system. Can I start the analysis?
B: First, prove the file is complete. Compare totals with the ledger. Beautiful analysis on half of the data is dangerous.
A: Management fixed the problem while I was still there. Do I drop the finding?
B: No. It existed. Report it, and say that it was fixed, once you've checked.
A: They don't agree with my finding.
B: Listen first. They may have facts that you missed. If your evidence stands, the finding stands, and you include their view.
A: And who chooses the solution?
B: Management. You recommend. If they accept a very big risk, you take it higher.
@q
? An auditor checks if changes were approved before release. What type of test is it? | Compliance test | Substantive test | Variable test | Analytical test | It shows whether a control was followed.
? Which sampling method fits a test of whether forms were signed? | Attribute sampling | Variable sampling | Dollar-unit estimation | Stratified mean per unit | The answer for each item is yes or no.
? Management fixes a weakness during the audit. What should the auditor do? | Report the finding and note the fix | Leave the finding out of the report | Report it without naming the fix | Start the audit again from the start | The report must reflect what was found and the action taken.
? Which evidence is most reliable? | A confirmation sent directly by a bank | A copy of a letter given by the client | A verbal answer from the manager | A report made by the audited team | Independent, external evidence received directly is the strongest.
? Before analysing data taken from a system, what should the auditor confirm? | That the data is complete and accurate | That the file is small enough to open | That the manager likes the method | That the results will be clear | Conclusions from incomplete data would be wrong.
? An auditor wants higher confidence in a sample. What happens to the sample size? | It gets bigger | It gets smaller | It stays the same | It becomes zero | More confidence needs more evidence.
? Test records are processed inside the live system to check its logic. What is this? | Integrated test facility | Parallel simulation | Snapshot | Audit hook | The dummy records must be removed or separated from real results.
? What is the main purpose of meeting management before the report is issued? | To confirm the facts of the findings | To ask permission to publish | To remove findings they dislike | To agree the fee for the audit | Errors are corrected, and planned actions can be discussed.
? Which technique gives the best understanding of a process? | A walkthrough | A phone call | A copy of the policy | An organisation chart | Following one transaction from start to end shows how it really works.
? Who decides which corrective action to take on a finding? | Management | The IS auditor | The regulator | The software supplier | The auditor recommends, and management owns the risk and the action.
? Fraud is suspected and a single case would be serious. Which sampling fits? | Discovery sampling | Attribute sampling with high tolerance | Variable sampling | Convenience sampling | It is designed to find at least one case.
? What is continuous auditing best suited to? | High volumes where problems must be seen fast | A one-time review of an old contract | Interviews with the board | Small firms without computers | It gives results close to the time of the transaction.
? Controls are found to be strong. What can the auditor usually do? | Reduce the substantive tests | Skip the report | Increase the substantive tests | Skip all documentation | There is less chance that the data is wrong.
? Which part of a finding explains why the problem happened? | Cause | Criteria | Condition | Effect | A recommendation should deal with the cause.
? Management accepts a high risk that the auditor thinks is dangerous. What should the auditor do? | Raise it with senior management and the board | Fix the weakness personally | Withdraw the finding from the report | Tell the customers of the company | The right level must know and decide.

## b1 | Governing and managing IT | B
Strategy, structure, policies, people and risk.
@notes
- **IT governance** is the job of the *board and senior management*. Aim: IT that supports the business strategy.
- **Five areas:** strategic alignment, value delivery, risk management, resource management, performance measurement.
- **Committees:** *IT strategy committee* (board level, advises), *IT steering committee* (senior managers, sets priorities, follows projects).
- **Policies** (high level, approved by management) → **standards** → **procedures** (steps); **guidelines** advise.
- **Enterprise architecture:** a map of current and target states.
- **Risk management:** identify assets, threats and vulnerabilities; evaluate the impact; respond: *avoid, mitigate, transfer, accept*.
- **HR controls:** background checks, *compulsory leave*, job rotation, remove access *at once* when someone leaves.
- **Segregation of duties:** developers must not move code to production; a database administrator must not also be an end user; security and operations are kept apart.
- **IT balanced scorecard:** user orientation, operational excellence, future orientation, business contribution.
- **Maturity models:** CMMI levels 1 to 5: initial, managed, defined, quantitatively managed, optimising.
- **Privacy:** purpose, minimum data, consent or legal basis, rights of the person. **Data owner** (business) decides; **custodian** (IT) protects.
- **Data classification** comes first, and protection follows it.
@talk
A: Who is responsible for IT governance? The IT manager?
B: The board and senior management. The IT manager runs IT. Governance asks if IT is going where the business wants to go.
A: How can an auditor see alignment?
B: Look at the IT plan beside the business plan. If the company wants to sell online and IT plans a new printer room, you have your finding.
A: Strategy committee and steering committee?
B: Strategy advises the board on direction. Steering is senior managers who put projects in order, and follow them.
A: Who decides who may see customer data?
B: The data owner, someone in the business. IT is the custodian. The bank guards the money, but it doesn't own it.
A: Why does the exam talk about holidays so much?
B: Because fraud needs daily care. When someone must be away for two weeks and another person does the work, strange things come out.
A: And when someone is dismissed?
B: Access goes first. Before the goodbye, not after.
A: Policy, standard, procedure. In one breath?
B: Policy says why and what. Standard says how much. Procedure says step by step. "We protect passwords. At least fourteen characters. Click here, then here."
A: In a tiny team one man does everything.
B: Then you look for compensating controls. Logs that he can't change, and someone who reads them.
@q
? Who has the final responsibility for IT governance? | The board and senior management | The IT operations manager | The IS audit department | The main software supplier | Governance is part of the governance of the whole enterprise.
? What best shows that IT supports the business? | The IT plan follows the business strategy | The IT budget grows every year | The help desk is open at night | All servers are less than a year old | Strategic alignment is the first aim of IT governance.
? Who decides the classification of customer data? | The data owner | The database administrator | The network engineer | The external auditor | The owner is in the business and accountable for the data.
? A developer can also move programs into production. What is the main risk? | Unauthorised changes go live | The network becomes slower | Users need more training | Backups take a longer time | The two duties should be separated, or watched by a compensating control.
? An employee is dismissed. What should happen first? | Access rights are removed | A leaving party is arranged | The replacement is trained | The final salary is calculated | An unhappy former employee with access is a serious threat.
? What is the main role of an IT steering committee? | Set priorities among IT projects | Write program code | Test user passwords | Write the program code for key projects | It brings senior managers together to match projects and resources to business needs.
? Why is compulsory leave a useful control? | It can reveal fraud when others do the work | It lowers the salary costs of the firm | It speeds up the release of programs | It replaces the need for access control | Hidden irregularities often need the person to be there every day.
? What should be done before choosing how to protect data? | Classify the data | Buy encryption software | Hire more guards | Back up all of the servers | Protection should fit the value and sensitivity of the data.
? Which document gives step-by-step instructions? | A procedure | A policy | A standard | A charter | Policies state intent, and standards set required levels.
? What is an IT balanced scorecard used for? | To measure IT performance beyond cost | To record the daily errors of users | To list the assets of the data centre | To score job applicants | It also covers users, operations and future ability.
? A risk costs less than any control against it. What is the sensible response? | Accept it | Avoid it | Transfer it | Mitigate it | A control should not cost more than the loss it prevents. The decision must be recorded.
? Which CMMI level describes processes that are unplanned and depend on heroes? | Initial | Defined | Managed | Optimising | Level 1 has little process discipline.
? What is the greatest concern if security policies have no management approval? | They cannot be enforced | They are too short | They use technical words | They are not printed | Policies need authority from the top.
? A firm collects customers' religion for a delivery service. Which privacy principle is broken? | Collect only what is needed | Keep data accurate | Give access to the person | Store the data in one place | Data minimisation limits collection to the stated purpose.
? What does enterprise architecture help to do? | Plan the move from current to future systems | Set the salary of IT staff | Record the results of each IT audit in one place | Select a sample of transactions | It gives a structured picture of business, data, applications and technology.

## b2 | Vendors, outsourcing, quality and performance | B
Keeping control when someone else does the work.
@notes
- **You can outsource the work, not the responsibility.**
- **Before signing:** business case, due diligence, security needs, exit plan.
- **The contract must have:** service levels, *right to audit*, security and privacy, data ownership and location, incident notice, subcontractors, continuity, exit.
- **SLA:** agreed service levels with measures and penalties. **OLA:** between internal teams.
- **SOC 1:** controls over financial reporting. **SOC 2:** security, availability, processing integrity, confidentiality, privacy. *Type 1*: design at one date. *Type 2*: design and operation over a period. **SOC 3:** short public report.
- **Read a SOC report for:** scope, period, exceptions, *user entity controls*, subcontractors left out.
- **Cloud models:** *IaaS, PaaS, SaaS*. Shared responsibility: with SaaS the provider does most, but the customer always keeps its *data, users and access*.
- **Other risks:** vendor lock-in, concentration, cross-border law. **Software escrow** protects if the supplier fails.
- **Monitor** the vendor all through the contract.
- **Quality assurance** (process) and **quality control** (product). QA must be independent of development.
- **Performance:** KPIs show results; **KRIs** warn about rising risk. *Benchmarking* compares with others.
- **IT asset and licence management:** you cannot protect what you do not know you have.
@talk
A: Our company moved everything to the cloud. So security is their problem now?
B: No. You rented a flat. The landlord looks after the building. If you leave your door open, that's you.
A: What always stays with the customer?
B: The data, the users, and who can do what. In every model.
A: Which clause does the CISA exam love most?
B: The right to audit. Without it, you must trust a stranger's word. If they won't let you in, ask for an independent report.
A: SOC reports. One, two, three. Type 1, type 2. I am lost.
B: SOC 1 is about the accounts. SOC 2 is about security and its friends. SOC 3 is the short public version. Type 1 is a photograph on one day. Type 2 is a film over some months.
A: So type 2 is stronger.
B: Yes. But read it. Does it cover the service you use? The right months? Are there exceptions?
A: What is software escrow?
B: A neutral party keeps the source code. If the supplier goes bankrupt, you get the code and can continue.
A: And at the end of the contract?
B: That's where people suffer. How do we get our data back, in which format, and when will they delete their copy? Agree it on the first day.
@q
? A company outsources payroll and data is leaked by the vendor. Who is still accountable to employees? | The company | The vendor only | The auditor | The cloud host | Responsibility for the data cannot be outsourced.
? Which contract clause gives most assurance about a vendor's controls? | A right to audit | A low monthly fee | A long contract term | A named account manager | It lets the customer check, or rely on independent reports.
? Which report shows that a provider's security controls worked over a period? | SOC 2 Type 2 | SOC 2 Type 1 | SOC 1 Type 1 | SOC 3 only | Type 2 covers design and operating effectiveness over time.
? Which SOC report is about controls relevant to clients' financial statements? | SOC 1 | SOC 2 | SOC 3 | ISO 27001 | SOC 2 covers security, availability and related criteria.
? In a SaaS service, what does the customer always manage? | User access and its own data | The physical servers and network | The operating system | The network cables | Responsibility is shared, but data and access remain with the customer.
? A software supplier may go bankrupt. Which arrangement protects the customer? | Source code escrow | A larger user manual | A longer warranty period | A second sales contact | A neutral party releases the code if agreed events happen.
? What should be done before choosing an outsourcing vendor? | Due diligence | Final acceptance | Post-implementation review | Data destruction | Financial health, skill and security need to be checked before signing.
? What does a KRI do? | Warns that risk is rising | Records last year's profit | Counts the staff of a team | Sets the price of a service | Key risk indicators look ahead. KPIs measure performance.
? A SOC 2 report covers January to June. The audit covers the full year. What should the auditor do? | Seek assurance for the other months | Accept it for the full year | Reject the vendor at once | Ask the vendor to change the dates | There is a gap in the evidence that needs a bridge letter or more work.
? What is an agreement on service between two internal teams called? | OLA | SLA | SOC | RFP | An operational level agreement supports the service promised to the customer.
? What is the greatest risk of having no exit plan with a cloud vendor? | Vendor lock-in | Slow training | More screens to learn | A new logo | The customer may be unable to move its data or services elsewhere.
? What is the main aim of quality assurance? | To make sure that processes are followed | To repair the defects in a product | To sell the product to more clients | To approve the company's accounts | Quality control checks the product itself.
? A SOC report lists "complementary user entity controls". What must the customer do? | Carry out those controls itself | Ask the auditor to operate them | Ignore them, as they are optional | Send them to the regulator | The provider's controls work only if the customer does its part.
? Auditors find 40 servers that nobody recorded. What is the greatest concern? | They may not be patched or protected | They use too much electricity | They have no name labels | They were bought too cheaply | Unknown assets fall outside all security processes.
? Data will be stored in another country by the vendor. What should be reviewed first? | Laws on privacy and transfer of data | The colour of the data centre | The language of the help desk | The number of flights each day | Legal requirements may limit where personal data can go.

## c1 | Projects and system development | C
Business case, methods, testing and going live.
@notes
- **Feasibility study and business case** come first. Review the case at each stage; stop if it no longer holds.
- **Project governance:** sponsor (benefits), steering committee, project manager, *users* (requirements and acceptance).
- **SDLC phases:** feasibility, requirements, design or selection, development or configuration, testing, implementation, post-implementation.
- **The auditor's best time is early:** controls are cheapest in *requirements and design*. As adviser, no decisions.
- **Methods:** waterfall, agile, prototyping, RAD, *DevOps* and *DevSecOps* (security built into each step).
- **Buying software:** requirements → RFP → evaluation → contract with escrow and support.
- **Tests:** *unit* → *integration* → *system* → *user acceptance (UAT)*. *Regression*: old functions still work after a change. *Stress*, *volume*, *performance*, *security*. *Alpha* inside, *beta* with outside users.
- **White box** looks inside the code; **black box** looks only at input and output.
- **Test data:** use masked or made-up data, never raw personal data.
- **Changeover:** *parallel* (safest, costly), *phased*, *pilot*, *direct cutover* (riskiest).
- **Data conversion:** check record counts and control totals; keep a *fallback plan*.
- **Input controls:** limit, range, validity, completeness, check digit, sequence. **Processing:** run-to-run totals.
- **Post-implementation review:** did it meet needs and give the benefits? Done when the system is stable.
@talk
A: When should an auditor join a new project?
B: Early. A control drawn on paper costs an hour. The same control added after launch costs a month.
A: But then she is part of the team, and not independent.
B: She can advise on what controls are needed. She must not decide or build. And someone else audits the system later.
A: Take me through the tests.
B: Unit, one brick. Integration, two bricks together. System, the whole wall. User acceptance, the owner leans on it and says, "I'll take it."
A: And regression?
B: You repaired the window. Does the door still open?
A: Which changeover is safest?
B: Parallel. Old and new run together, and you compare. It's expensive, because people work twice. Direct cutover is jumping off the boat and hoping that the other boat is there.
A: Can we test with real customer data?
B: Mask it first. Test systems are weakly guarded, and many people can look.
A: After moving the data to the new system, what do I check?
B: Count the records, compare the totals. Ten thousand customers left, ten thousand must arrive.
A: And six months later?
B: The question everyone forgets. Did we get what we paid for?
@q
? At which stage is it best for controls to be built into a new system? | Requirements and design | User acceptance testing | After the system goes live | Post-implementation review | Adding controls later costs more and may be impossible.
? Who should perform user acceptance testing? | The business users | The developers | The IS auditor | The hardware supplier | They confirm that the system meets business needs.
? After a small fix, the team repeats old tests to see that nothing else broke. What is this? | Regression testing | Unit testing | Stress testing | Alpha testing | It finds side effects of a change.
? Which changeover carries the greatest risk? | Direct cutover | Parallel | Phased | Pilot | There is no old system to fall back on.
? What is the best check after data is moved to a new system? | Compare record counts and control totals | Ask users if the screens look good | Read the user manual again | Check the speed of the printer | It shows whether the transfer was complete and accurate.
? Developers test with a copy of live customer data. What should the auditor recommend? | Mask the personal data | Delete the test system | Give testers more access | Test only at night | Test areas usually have weaker protection.
? What should an auditor be most concerned about in a new project? | There is no approved business case | The team uses agile methods | The team works from two offices | The project has a short name | Without a business case nobody can show that the project is worth doing.
? A check digit in an account number mainly detects: | typing errors | duplicate payments | weak passwords | expired accounts | It finds errors such as swapped digits.
? What is the main purpose of a post-implementation review? | To see if the expected benefits were gained | To choose the developers for a project | To approve the feasibility study | To decide the test data to use | It compares results with the business case and records lessons.
? What does DevSecOps add to DevOps? | Security in every step of the pipeline | A second team of testers | A yearly penetration test after release | A ban on automatic releases | Automated security checks run with each build.
? Which test looks at the internal logic of the code? | White box testing | Black box testing | Beta testing | Volume testing | Black box testing sees only inputs and outputs.
? An auditor gives advice on controls during a project. What must she avoid? | Making design decisions | Attending project meetings | Reading the requirements | Asking about risk | Decisions would impair her objectivity later.
? Halfway through, costs double and benefits fall. What should the steering committee do? | Review the business case and decide whether to go on | Carry on, because too much money has been spent already | Hide the figures from the sponsor | Reduce the testing to save time | The case must hold all through the project.
? What must be ready before a system goes live? | A fallback plan | A second launch party | A list of old projects | A new audit charter | If the launch fails, the business must be able to return to a working state.
? Quantities above 500 are refused on an order screen. Which control is this? | A limit check | A hash total | A check digit | A sequence check | It rejects values over a set maximum.

## d1 | Running IT every day | D
Operations, incidents, changes, databases and shadow IT.
@notes
- **Incident:** an unplanned interruption; restore service fast. **Problem:** the underlying cause; remove it.
- **Change management:** request, assess, *approve*, test, schedule, release, review, with a *back-out plan*. **Emergency change:** act fast, then record and approve *after*.
- **Patch management:** know the assets, test, deploy by risk, check.
- **Release and configuration management:** the CMDB holds items and their links; source code and running code must match.
- **Job scheduling:** order, dependencies, handling of failures.
- **End-user computing and shadow IT:** spreadsheets and apps outside IT control. Risks: errors, no backup, data leaks. First step: *find and list them*, then rate by risk.
- **Logs:** protected from change, sent to a separate server, time in sync, *reviewed*.
- **Databases:** *normalisation* cuts duplication; *referential integrity* keeps links valid; *ACID*: atomic, consistent, isolated, durable; *concurrency control* stops two users from overwriting each other. DBA activity must be logged and reviewed by someone else.
- **Capacity management:** plan for growth. **Availability:** uptime ÷ agreed time.
- **Hardware:** preventive maintenance in quiet hours. **Interfaces:** reconcile what was sent and received.
@talk
A: Incident or problem?
B: The kitchen is flooded. Close the tap and mop the floor. That's incident management. Then ask why the pipe burst. That is problem management.
A: What is the auditor's favourite question about change?
B: "Show me a change in production, and then show me who approved it." Start from what is live and walk back. If you start from the forms, you will never see the changes that have no form.
A: That is clever.
B: It's the difference between being shown the tidy rooms and choosing the doors yourself.
A: What about emergencies at three in the morning?
B: Fix it, by all means. But use a special account that is logged, and get the paper done and approved the next day.
A: And the famous spreadsheet in finance that runs the company?
B: That's shadow IT. Don't shout. Begin with a list. What exists, who made it, what depends on it? Then protect the critical ones.
A: Database people have a lot of power.
B: So their actions are logged, and the logs are kept where they can't touch them. And somebody reads them. A log that nobody reads is a diary in a locked drawer.
A: One thing about patches?
B: Test before you install. A bad patch can do the attacker's job.
@q
? What is the main aim of incident management? | Restore service as quickly as possible | Find the root cause of all faults | Approve changes to programs | Set the price of the service | Finding the root cause belongs to problem management.
? How should an auditor best test for unauthorised program changes? | Trace live changes back to approvals | Trace approval forms to live changes | Ask developers if they made any | Read the change management policy | Starting from production finds changes that have no approval.
? An emergency change was made at night. What must follow? | Documentation and approval afterwards | Removal of the change by the morning | Nothing, as emergencies are exempt | Dismissal of the person on duty | Emergency changes still need a record, a review and approval.
? Finance depends on a large spreadsheet that IT does not know about. What should be done first? | Make a list of such tools and rate their risk | Delete all of the spreadsheets that finance uses | Buy a new accounting system | Punish the finance team | Risk cannot be managed until the organisation knows what exists.
? Who should review the log of the database administrator's actions? | Someone independent of the administrator | The administrator, at the end of each month | Any of the end users | The software supplier | Self-review would give no real control.
? Two users change the same record at the same time and one change is lost. Which control was weak? | Concurrency control | Normalisation | Encryption | Capacity planning | Record locking prevents lost updates.
? What does referential integrity ensure? | Links between tables point to real records | Data is encrypted while it is stored | Each user has a strong password | Queries run at high speed | An order, for example, cannot refer to a customer that does not exist.
? What should happen to a patch before it is installed on key servers? | It should be tested | It should be printed | It should be delayed for a year | It should be sent to customers | A faulty patch may stop the service.
? What is the greatest concern if system clocks are not in sync? | Events in the logs cannot be put in order | The backups of the system will take a longer time | Users will be late for meetings | Licences will cost more money | Investigations depend on a reliable timeline.
? A service was up for 594 of 600 agreed hours. What was its availability? | 99% | 98% | 94% | 101% | 594 ÷ 600 = 0.99.
? What does a CMDB hold? | IT components and their relationships | Customer complaints and refunds | Staff salaries and leave | Contracts with the auditors | It helps to assess the impact of a change.
? What must every planned change have in case it fails? | A back-out plan | A second budget | A new user manual | A press statement | It allows a return to the last working state.
? Where should security logs be kept? | On a separate protected server | On each user's own computer | In the application's temporary folder | In an open shared folder | Attackers and insiders must not be able to change them.
? The same outage has happened five times. Which process should deal with it? | Problem management | Incident management | Capacity management | Release management | Repeated incidents point to an unresolved cause.
? What does "atomic" mean in the ACID rules? | A transaction is done fully or not at all | Data is split into the smallest possible tables | Each user works alone | Results are saved each hour | If one part fails, the whole transaction is undone.

## d2 | Resilience: backup, continuity and recovery | D
How long can you be down, how much data can you lose, and have you tested it?
@notes
- **Business impact analysis (BIA)** comes first: critical processes, effect of an outage over time, resources needed.
- **RTO:** how fast must it be back? **RPO:** how much data, in time, can be lost? **MTD** (or MTO): the longest the business can survive.
- **Short RTO:** hot site or failover. **Short RPO:** mirroring or frequent copies.
- **BCP** keeps the *business* going. **DRP** restores the *IT*.
- **Sites:** *hot* (ready in hours), *warm* (part ready), *cold* (space, power), *mobile*, *mirrored*, *reciprocal agreement* (cheap, weak), *cloud recovery*.
- **Backups:** *full*; *differential* (all since the last full; restore needs 2 sets); *incremental* (since the last backup of any kind; restore needs all sets).
- **3-2-1 rule:** three copies, two media, one off site. An *offline or immutable* copy protects against ransomware.
- **Test restores.** A backup never restored is only a hope.
- **Tests of the plan:** checklist or desk review → walkthrough (tabletop) → simulation → *parallel* → *full interruption*.
- **People's safety always comes first.**
- **Keep the plan current;** store copies off site; give each role a name and a deputy.
- **High availability:** clustering, load balancing, RAID. RAID is *not* a backup.
@talk
A: RTO and RPO. I need a picture.
B: Draw a line. The crash is in the middle. To the left, how far back you must go to find good data. That's RPO. To the right, how long until you work again. That's RTO.
A: A bank says, "We can't lose more than one minute of payments."
B: That's an RPO of one minute. A nightly backup won't do. They need live copying.
A: And a museum shop?
B: May live with a day. It costs far less. That's why the business decides, and not the IT department. And the business impact analysis is how it decides.
A: Incremental or differential?
B: Incremental is quick to make, slow to restore, as you need every piece. Differential grows each day, but you need just two sets, the full one and the last one.
A: Ransomware encrypts backups too.
B: Yes, if they're connected. Keep one copy offline, or one that can't be changed.
A: What is the most common weakness you'd find?
B: The plan was never tested. Or it was tested six years ago, and half of the phone numbers belong to people who left.
A: A fire starts in the server room. What comes first?
B: People. Always. No server is worth a life. On the exam, if one answer protects people, choose it.
@q
? What should be done first when building a continuity plan? | A business impact analysis | A contract for a hot site | A full interruption test | A purchase of new servers | Recovery needs must be known before solutions are chosen.
? A firm can lose at most 15 minutes of data. Which measure is this? | RPO | RTO | MTD | SLA | The recovery point objective is about data loss measured in time.
? A service must be back within 4 hours. Which measure is this? | RTO | RPO | BIA | MTBF | The recovery time objective is about the length of the outage.
? The RPO is one minute. Which backup approach fits? | Real-time replication | A weekly full backup | A nightly tape copy | A monthly archive | Only continuous copying keeps the loss that small.
? Full backup on Sunday, incrementals each night. The system fails on Wednesday morning. What is needed to restore? | Sunday's full and the Monday and Tuesday sets | Sunday's full and the Tuesday set only | The Tuesday set only | The Sunday full only | Each incremental holds only the changes since the backup before it.
? Full backup on Sunday, differentials each night. The system fails on Wednesday morning. What is needed? | Sunday's full and the Tuesday set | Sunday's full, Monday and Tuesday sets | The Tuesday set only | The Monday and Tuesday sets | A differential holds all changes since the last full backup.
? Which recovery site is ready for use in the shortest time? | Hot site | Warm site | Cold site | Empty office | It has equipment, and often data, already in place.
? What is the best protection for backups against ransomware? | An offline or unchangeable copy | A copy on the same server | A shared folder with full access | A larger hard disk | Malware cannot encrypt what it cannot reach or change.
? A fire breaks out in the data centre. What is the first priority? | The safety of people | The latest backup tapes | The main servers | The insurance papers | Human life always comes first.
? Which test of a recovery plan carries the greatest risk to operations? | Full interruption test | Tabletop walkthrough | Checklist review | Parallel test | The main site is really shut down.
? An auditor finds that backups are made daily but were never restored. What is the greatest concern? | They may not work when needed | They take up too much space | They are made at the wrong hour | They cost too much to make | Only a restore test proves that the data can be recovered.
? Why is RAID not a backup? | It also copies deletions and corruption | It is too slow to be used for live data | It works only with old disks | It needs an internet link | It protects against disk failure, not against loss or damage of data.
? What is the main weakness of a reciprocal agreement? | The partner may lack capacity when needed | It costs more than a hot site | It costs more than a hot site of its own | It is forbidden by most laws | Both firms may also be hit by the same disaster.
? What is the difference between BCP and DRP? | BCP keeps the business going; DRP restores IT | BCP restores IT; DRP trains the staff | BCP is for banks; DRP is for shops | BCP is yearly; DRP is monthly | The recovery plan is part of the wider continuity plan.
? Who should decide the recovery time for a business process? | The business process owner | The network engineer | The backup software vendor | The junior IS auditor | The owner knows the effect of an outage.

## e1 | Access, networks and encryption | E
Who gets in, by which door, and what they can read.
@notes
- **Identification** (who are you?), **authentication** (prove it), **authorisation** (what may you do?), **accountability** (logs).
- **Factors:** something you *know*, *have*, *are*. **MFA** uses two *different* kinds. Two passwords are not MFA.
- **Least privilege** and **need to know.** Review access regularly; watch for *privilege creep* when people change jobs.
- **Models:** *DAC* (owner decides), *MAC* (labels), *RBAC* (role), *ABAC* (attributes). **Zero trust:** never trust, always verify.
- **SSO:** easy, but one weak point. **PAM:** control of privileged accounts.
- **Biometrics:** *FAR* false acceptance, *FRR* false rejection, *EER* where they meet (lower is better).
- **Physical:** badges, guards, *mantrap* against tailgating, clean desk, fire suppression (water harms equipment; gas can harm people).
- **Networks:** *firewall*, *DMZ* for public servers, *IDS* detects, *IPS* blocks, *VPN* encrypts, segmentation, WPA3 for Wi-Fi.
- **Symmetric encryption** (AES): one key, fast. **Asymmetric** (RSA, ECC): public and private keys, slow, solves key exchange.
- **For secrecy:** encrypt with the *receiver's public* key. **Digital signature:** sign with the *sender's private* key; gives integrity, authentication, non-repudiation.
- **Hash:** one-way, shows change. **PKI:** the certificate authority binds a person to a public key; CRL or OCSP show revoked certificates.
- **TLS** protects data in transit.
@talk
A: Is a password plus a secret question two-factor?
B: No. Both are things you know. Add your phone or your fingerprint, and then it is.
A: Why does access grow over the years?
B: Because people move from job to job and collect keys on the way. We call it privilege creep. The cure is a regular review by the managers.
A: Public and private keys. I get them wrong each time.
B: Think of a letter box. Everyone can drop a letter in. That's my public key. Only I can open the box. That's my private key. So, to send me a secret, use my public key.
A: And a signature?
B: The other way round. I sign with my private key. Anyone can check with my public key that it was really me.
A: So a signature hides the message?
B: No! It proves who sent it, and that it hasn't changed. If you want secrecy too, encrypt it as well.
A: IDS and IPS?
B: D for detect, it shouts. P for prevent, it stands in the door.
A: Where do I put the public website?
B: In the DMZ, a zone between the internet and the inner network. If it falls, the attacker is in the lobby, not in the vault.
A: And in biometrics, which error is worse?
B: For security, false acceptance. You let in a stranger. False rejection only annoys your staff.
@q
? Asha wants only Ben to read her message. Which key should she use to encrypt it? | Ben's public key | Ben's private key | Asha's private key | Asha's public key | Only Ben's private key can then open it.
? Which is an example of multi-factor authentication? | A password and a code from a phone app | A password and a secret question | Two different passwords | A user name and a password | It combines something you know with something you have.
? A digital signature is created with: | the sender's private key | the sender's public key | the receiver's public key | the receiver's private key | Anyone can check it with the sender's public key.
? What does a digital signature NOT provide? | Confidentiality | Integrity | Authentication | Non-repudiation | The message can still be read unless it is also encrypted.
? A person moved through four departments and kept all old access rights. What is this? | Privilege creep | Least privilege | Single sign-on | Tailgating | Regular access reviews should remove rights that are no longer needed.
? Where should a public web server be placed? | In a DMZ | In the internal network | On the database server | On the finance network | The zone limits damage if the server is broken into.
? Which device can block an attack as it happens? | An intrusion prevention system | An intrusion detection system | A network hub | A log archive | Detection systems only raise an alert.
? Which biometric error lets an impostor in? | False acceptance | False rejection | Equal error | Failure to enrol | A high false acceptance rate is a serious security weakness.
? An employee follows a colleague through a secure door without a badge. What control prevents this best? | A mantrap | A camera recording | A visitor book | A door sign | Only one person at a time can pass between the two doors.
? Access depends on a person's job function. Which model is it? | Role-based | Discretionary | Mandatory | Attribute-based | Rights are given to roles, and people are assigned to roles.
? What does a hash value show? | Whether data has changed | Who may read the data | Where the data is stored | How old the data is | A small change in the data gives a different hash.
? Why are symmetric and asymmetric encryption used together? | One is fast, the other exchanges keys safely | One is legal, the other is not | One hides data, the other deletes it | One is for text, the other for images | TLS uses asymmetric methods to agree on a fast symmetric key.
? Who confirms that a public key belongs to a certain person or site? | A certificate authority | An internet provider | A system user | A network switch | It signs a certificate that binds the key to the owner.
? What is the main idea of zero trust? | Verify every request, wherever it comes from | Trust all users once they are inside the network | Give no access to any employee | Use one password for all systems | Being inside the network is no longer a reason for trust.
? What is the main risk of single sign-on? | One stolen login opens many systems | Users have more passwords to remember | Each system needs its own help desk | Logs cannot be kept at all | It should be combined with multi-factor authentication.

## e2 | Attacks, monitoring and incident response | E
How attackers work, how you notice, and what to do next.
@notes
- **Social engineering:** *phishing*, *spear phishing* (targeted), *whaling* (executives), *vishing* (voice), *smishing* (SMS). Best defence: *awareness training*.
- **Malware:** virus (needs a host), worm (spreads alone), Trojan, ransomware, rootkit, logic bomb.
- **Attacks:** *DoS and DDoS*, *man in the middle*, *SQL injection* (stopped by input validation and parameterised queries), *cross-site scripting*, *buffer overflow*, password spraying, *zero-day*, supply chain.
- **Vulnerability assessment** finds weak points. **Penetration test** tries to use them; needs *written permission* and scope first.
- **Black, grey and white box** tests: none, some, or full knowledge.
- **SIEM** collects and links logs; the **SOC** team watches. **DLP** stops data from leaving. **EDR** protects endpoints.
- **Cloud and IoT:** misconfigured storage, default passwords, no patches. Segment IoT. **Mobile:** MDM, remote wipe.
- **Incident response:** prepare → detect and analyse → *contain* → eradicate → recover → *lessons learned*.
- **Forensics:** protect the scene, take a *bit-by-bit image*, use a write blocker, work on the copy, keep the *chain of custody*. Volatile data (memory) goes first.
- **Data end of life:** wipe, *degauss* magnetic media, destroy. Deleting a file does not remove the data.
- **AI risks:** deepfakes, prompt injection, data leaks, bias.
@talk
A: What is the weakest part of security?
B: The person who clicks. Not because people are stupid, but because a good trick arrives on a busy Monday.
A: So training is the best control?
B: Against social engineering, yes. Regular, short, with tests. And no shame for the one who reports a mistake.
A: SQL injection. Explain it to a non-coder.
B: The form asks for your name. The attacker writes a command. A careless program obeys it. The cure is to treat all input as data, never as orders.
A: Before a penetration test, what do I need?
B: Written permission. Without it, you are simply an attacker with good manners.
A: We find an infected server. Do we wipe it at once?
B: First contain. Take it off the network, so that it can't spread. Then keep the evidence. If you wipe it, you'll never know how they came in.
A: Should we switch it off?
B: Careful. Memory disappears without power, and it may hold the key to the story. Take a copy of it first, if you can.
A: Why do we work on a copy of the disk?
B: Because looking at the original changes it. In court, one changed date can lose the case.
A: And after everything is running again?
B: Lessons learned. The step most often skipped, and the only one that prevents the second time.
@q
? What is the best defence against phishing? | Regular awareness training | A stronger firewall | A larger screen | A daily backup | People are the target, so people must be able to recognise the trick.
? What is needed before a penetration test starts? | Written permission and an agreed scope | A list of all staff names and passwords | A full copy of the database | A press release for customers | Without permission the test could be illegal and harmful.
? A server is infected and is attacking others. What should be done first? | Isolate it from the network | Write the final report | Reinstall it without keeping data | Wait for the supplier | Containment limits the damage and comes before removal.
? What prevents SQL injection best? | Parameterised queries and input validation | A stronger door lock | More memory and disk space for the database server | A shorter user name | Input is then handled as data and not as a command.
? Which malware spreads by itself through a network? | A worm | A Trojan | A virus in a document | A logic bomb | It does not need a user to run an infected file.
? An investigator needs to examine a suspect's disk. What should be done first? | Make a bit-by-bit image | Open the files to have a look | Run an antivirus scan on it | Delete the private files | Work is done on the copy, and the original stays unchanged.
? What does a SIEM do? | Collects and links events from many systems | Encrypts messages between two users | Stores spare parts for servers | Trains staff to spot false emails | It helps analysts to see patterns that single logs do not show.
? A fake call from "the bank" asks for a code. What is this attack? | Vishing | Smishing | Whaling | Tailgating | Vishing uses voice, and smishing uses text messages.
? Old magnetic disks with secret data are to be given away. What is the safest treatment? | Degauss or destroy them | Delete the files | Format them once | Remove the labels | Deleted or quickly formatted data can often be recovered.
? What is a zero-day attack? | One that uses a flaw with no patch yet | One that lasts less than a day | One that happens on the first of the month | One that does no harm to the system | Defence depends on layers and monitoring until a patch exists.
? What is the last step of incident response? | Lessons learned | Containment | Eradication | Recovery | It improves controls and the plan itself.
? Smart cameras are connected to the same network as the payment system. What should the auditor recommend? | Put them in a separate network segment | Buy cameras with a higher picture quality | Let all staff manage them | Connect them by a longer cable | IoT devices are often weak and can open a path to key systems.
? Which tool can stop an email that contains 5,000 card numbers? | Data loss prevention | Load balancing | A biometric scanner | A digital certificate | DLP looks for sensitive content leaving the organisation.
? Which evidence is lost first when a computer is switched off? | The content of memory | The files on the disk | The printed reports | The backup tapes | Volatile data should be collected first.
? How does a vulnerability assessment differ from a penetration test? | It finds weak points without exploiting them | It must always be done by criminals | It is done only after an attack | It tests people and not systems | A penetration test tries to use the weakness to get in.

## e3 | Cloud, devices, data and the building | E
Protecting information wherever it lives, including the room it sits in.
@notes
- **Security framework:** policy → risk assessment → controls → checks. *ISO 27001* sets requirements for a security management system; *NIST CSF 2.0*: govern, identify, protect, detect, respond, recover.
- **CIA:** confidentiality, integrity, availability.
- **Data life cycle:** create, store, use, share, archive, destroy. Protect data *at rest*, *in transit* and *in use*.
- **Data masking, tokenisation, anonymisation.** Pseudonymised data can still be linked back.
- **Cloud:** the most common failures are *misconfiguration* and weak access. Use encryption with keys the customer controls, logging, *CASB*.
- **Virtual machines:** patch the *hypervisor* first; watch for VM sprawl and escape. **Containers:** trusted images only.
- **Mobile and BYOD:** policy signed first, then MDM, encryption, screen lock, remote wipe.
- **Remote work:** VPN or zero trust access with MFA.
- **Wireless:** WPA3 or WPA2-Enterprise; find *rogue access points*; guest network apart.
- **Environment:** *UPS* for short power cuts, *generator* for long ones; temperature and humidity; raised floor; smoke and water detectors.
- **Fire suppression:** *dry pipe* sprinklers hold no water until needed; clean agents such as FM-200; CO2 is dangerous to people.
- **Printed paper** counts too: secure print, shredding, clean desk.
@talk
A: What goes wrong most often in the cloud?
B: Not clever hackers. A storage folder left open to the whole internet. Somebody ticked the wrong box.
A: Whose fault is that?
B: The customer's. The provider gave a strong door. The customer left it open.
A: How would an auditor find it?
B: Compare the settings with a secure standard, and see if a tool checks them every day. A yearly look is too slow, as settings change every hour.
A: Staff want to use their own phones.
B: Then the policy comes before the phone. They agree that company data can be wiped if it is lost. After that, the tools: encryption, screen lock, remote wipe.
A: Tokenisation. What's that?
B: The card number goes into a vault, and a meaningless token travels in its place. Steal the token, and you have nothing.
A: Is anonymous data always safe?
B: Only if nobody can put the name back. Age, village and job together may be enough to find one person in Mauritius.
A: Now the building. Water on servers sounds bad.
B: That's why we like dry pipes. The pipe holds air until there is real heat. One leak will not drown the room.
A: And gas?
B: Good for machines. Carbon dioxide puts out the fire, and can put out the engineer too. People first.
@q
? What is the most common cause of data leaks from cloud storage? | Wrong settings by the customer | Broken encryption algorithms | Fire at the provider's site | Physical theft of the disks | Open storage and weak access rules are found again and again.
? What should come first when staff may use their own phones for work? | A policy that users accept | A discount on new phones | A remote wipe of each phone | A test of the phone's camera | The rules, including the right to wipe, must be agreed before access is given.
? A power cut lasts a few seconds. Which device keeps the servers running? | A UPS | A generator | A surge label | A dry pipe | A UPS gives power at once. A generator needs time to start.
? Which fire suppression is dangerous for people in the room? | Carbon dioxide | Dry pipe sprinklers | Wet pipe sprinklers | Smoke detectors | It takes the place of oxygen, so the room must be empty.
? Why are dry pipe sprinklers preferred in a server room? | No water stands in the pipes until needed | They put out fires by using sound | They need no maintenance at all | They cool the room each day | A leak is less likely to damage the equipment.
? What does tokenisation do with a card number? | Replaces it with a value that has no meaning | Makes it longer to slow down attackers | Prints it on a protected paper | Sends it to the customer by email | The real number stays in a secure vault.
? Someone plugs an unknown Wi-Fi device into the office network. What is it? | A rogue access point | A honeypot | A load balancer | A guest portal | It can give outsiders a way around the firewall.
? Which part of a virtual environment is the most critical to patch? | The hypervisor | The oldest test machine | The screen saver | The user manual | A flaw there may affect every virtual machine on the host.
? A laptop with client data is stolen. Which control protects the data best? | Full disk encryption | A strong laptop bag | An asset label on the lid | A cable lock at the office | Without the key the thief cannot read the disk.
? Confidentiality, integrity and which other goal form the basic security triad? | Availability | Accountability | Authenticity | Auditability | Information must also be there when users need it.
? Which standard sets requirements for an information security management system? | ISO 27001 | ISO 9001 | ISO 14001 | ISO 45001 | The others cover quality, environment, and health and safety.
? Names are replaced by codes, and a separate list links them. What is this data called? | Pseudonymised | Anonymous | Encrypted | Archived | It can be linked back, so privacy law still applies.
? Which function was added to the NIST framework in version 2.0? | Govern | Protect | Detect | Recover | It sets the strategy, roles and policy for the other functions.
? Confidential pages are left on a shared printer every day. Which control helps most? | Printing only after the user shows a badge | A second printer in the same corridor | A larger paper tray in the printer | A faster printer for all of the staff | Secure print releases the pages when the owner is present.
? What is the best way to check cloud settings that change all the time? | Automated checks against a secure standard | A yearly visit to the provider's data centre | A phone call to the help desk | A survey among the end users | Continuous checks find dangerous settings quickly.
`;
