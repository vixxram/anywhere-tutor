// CISA (2024 outline): the lessons that complete the syllabus. Original notes, podcast scripts and questions.
// Format: see ../../acca/parse.ts. Add questions only at the end of a unit.
export const CISA_FULL = `
## a3 | Standards, ethics and types of audit | A
ISACA's rule book, the auditor's behaviour, and which audit answers which question.
@notes
- **ITAF:** ISACA's framework: *standards* (must), *guidelines* (help to apply), *tools and techniques* (examples). Standards: general (1000), performance (1200), reporting (1400).
- **Code of Professional Ethics:** support standards; act with objectivity, due diligence and care; serve stakeholders lawfully; keep *confidentiality*; stay competent; report truthfully, including *all significant facts*; support education.
- **Independence:** *organisational* and *personal*; in fact and appearance. If impaired: disclose, reassign, note in the report.
- **Types:** IS audit, compliance, financial, operational, *integrated* (IT + business), administrative, *forensic*, third-party service (*SOC*, ISAE 3402), functional, readiness.
- **SOC 1:** controls that matter for clients' *financial reporting*. **SOC 2:** security, availability, processing integrity, confidentiality, privacy. **SOC 3:** public summary. *Type 1*: design at a date. *Type 2*: design and *operation over a period*.
- **Control self-assessment (CSA):** the auditor is a *facilitator*; does not replace audit.
- **Agile auditing:** short cycles, early results.
- **Controls:** preventive, detective, corrective, deterrent, compensating; *general* and *application*.
- **COBIT, ISO 27001, NIST CSF** as criteria.
- **Quality assurance of audit:** peer review, supervision, improvement.
@talk
A: A supplier hosts our payroll. He won't let us in to audit him.
B: Ask him for a report by an independent auditor. A SOC report.
A: There's a one and a two. Is two better?
B: They're different, not better. One is about controls that touch your financial statements. Two is about security, availability and privacy. For payroll, you may want both.
A: And type one, type two?
B: Type one is a photograph: on the first of June, the design looked good. Type two is a film: for six months, it really worked.
A: I'd rather have the film.
B: Everybody would. And read the page about what the client must do. The supplier's controls often work only if you do your part.
A: I built this system before I joined the audit team. May I audit it?
B: What will people think when you give it a good mark?
A: Ah. So I tell my manager.
B: Before you begin. And if there's really nobody else, it goes in the report.
A: Standards and guidelines. Must I follow both?
B: Standards, yes. Guidelines, you should think of them, and be ready to explain if you do something else.
A: And if the manager asks me to leave a finding out?
B: If it's significant, it stays. That's what the ethics code is for.
@q
? Which report shows that a provider's security controls worked over six months? | SOC 2 Type 2 | SOC 2 Type 1 | SOC 1 Type 1 | SOC 3 only | Type 2 tests operation over a period.
? Which part of ITAF is mandatory? | Standards | Guidelines | Tools and techniques | White papers | Guidelines help to apply them.
? An auditor helped to build the system under review. What should happen first? | Disclose it to audit management | Start with extra care | Ask the users to approve the plan | Leave it out of the file | Objectivity may be impaired.
? What is the auditor's role in control self-assessment? | Facilitator | Owner of the controls | Approver of the risks | Member of line management | The business assesses its own controls.
? Which SOC report matters most to a client's financial auditor? | SOC 1 | SOC 2 | SOC 3 | A penetration test | It covers controls relevant to financial reporting.
? A manager asks the auditor to remove a significant finding. What is right? | Keep it and report it truthfully | Remove it to keep good relations | Move it to a private email | Wait for the next audit | The code asks for disclosure of significant facts.
? What is an integrated audit? | It joins IT and business process controls | It covers two companies at the same time | It is done by software alone | It replaces the financial audit | It looks at the whole risk.
? Which control type discourages an attacker by a warning? | Deterrent | Corrective | Detective | Compensating | A warning banner is an example.
? What must a client check in a SOC report besides the opinion? | Controls that the client itself must operate | The professional exams passed by the auditor | The number of pages | The design of the logo | They are complementary user entity controls.
? A clean Type 1 report was issued. What does it not prove? | That controls worked during the year | That controls were designed properly | That the design was suitable | That an auditor was involved | Operation is tested only in Type 2.
? Which audit gathers evidence that can be used in court? | Forensic | Operational | Administrative | Readiness | Chain of custody is essential.
? What does the code ask about information from an audit? | Keep it private unless the law requires disclosure | Share it with other professionals who may need it | Sell it after one year | Publish the results online | It may never be used for personal gain.

## a4 | Analytics, sampling choices and audit projects | A
Test everything when you can, sample well when you cannot, and run the audit like a project.
@notes
- **Audit project:** scope, objectives, resources, time, *milestones*, quality; *engagement letter*; kick-off; status; closing meeting.
- **Risk formula:** audit risk = inherent × control × detection. The auditor controls only *detection risk*.
- **CAATs:** generalised audit software, test data, *integrated test facility (ITF)*, *parallel simulation*, *embedded audit modules (SCARF)*, snapshots, audit hooks.
- **Data analytics:** gaps, duplicates, outliers, matching, *whole population*. First check *completeness and accuracy* of the data.
- **Continuous auditing** (auditor, close to real time) and **continuous monitoring** (management).
- **AI in audit:** contract reading, anomaly detection: check results, protect data, keep judgement human.
- **Sampling:** *statistical* (objective, measures risk) or *judgemental*. *Attribute* (rate: compliance tests), *variable* (amounts: substantive), *discovery* (rare fraud), *stop-or-go* (small sample if few errors expected).
- **Terms:** confidence, precision, expected error rate, tolerable rate. Higher confidence → larger sample.
- **Evidence:** reliable if independent, objective, timely; original better than copy; auditor's own test best.
- **Working papers:** support each conclusion; owned by audit.
- **Report:** scope, criteria, condition, cause, effect, recommendation, response. Discuss *draft* for facts.
- **Follow-up:** risk-based; auditor checks *evidence* of closure.
@talk
A: We have two million payments. I'll take a sample of sixty.
B: You could. Or you could look at all two million before lunch.
A: With what?
B: With analytics. Same invoice paid twice, payments on Sundays, vendors with an employee's address. The machine finds the odd ones, and you use your sixty for those.
A: Then I trust the machine.
B: First, trust the file. Did you get all the records? If someone gave you a list without the strange ones, you'll have a beautiful analysis of nothing.
A: So I compare totals with the ledger.
B: Exactly.
A: And when do I still sample?
B: When there's no data. Signatures on paper, doors, talks. Attribute sampling: is the approval there, yes or no?
A: And for fraud?
B: Discovery sampling. Even one hit is enough to ring the bell.
A: An integrated test facility?
B: You put a fake department in the live system, and send it transactions. If the results are right, the system's right. Just don't forget to take it out. I know a company that paid a salary to a ghost made by its auditors.
A: The report's ready. I'll send it straight to the board.
B: Show the draft to the people first. Not to change your mind. To make sure that the facts are right.
@q
? Which risk can the auditor directly influence? | Detection risk | Inherent risk | Control risk | Business risk | More and better testing reduces it.
? What should be done first with data received for analysis? | Check that they are complete and accurate | Draw a chart for the report | Remove unusual records | Send the first results to senior management | Conclusions depend on the data.
? Which sampling estimates the rate of missing approvals? | Attribute sampling | Variable sampling | Stratified mean per unit | Dollar-value sampling | It answers yes or no for each item.
? A fictitious entity is placed in the live system to process test items. What is this? | An integrated test facility | Parallel simulation | A snapshot | A test deck in a separate copy | Test data must be kept out of real totals.
? The auditor writes a program that repeats the system's logic and compares results. What is it? | Parallel simulation | Embedded audit module | Discovery sampling | Control self-assessment | Real data are processed twice.
? The required confidence level rises. What happens to the sample size? | It increases | It decreases | It stays the same | It falls to zero | More certainty needs more evidence.
? Which evidence is the most reliable? | The auditor's own re-performance | A manager's oral statement | A copy sent by the audited unit | An unsigned note | Direct evidence is the strongest.
? Who carries out continuous monitoring? | Management | The external regulator | Internal audit | The software vendor | Continuous auditing is done by auditors.
? Why is a draft report discussed with the audited unit? | To confirm the facts and agree actions | To let it remove findings that it dislikes | To delay the final report | To set the audit fee | Findings stay with the auditor.
? When should discovery sampling be used? | When even one case of fraud matters | When amounts must be estimated | When few items exist | When no error is acceptable in design | It is made to find rare events.
? Management says that a finding is fixed. What should the auditor do? | Verify it with evidence | Close it on their word | Delete it from the report | Open a new audit of all systems | Follow-up needs proof.
? What does an embedded audit module do? | Collects chosen transactions while the system runs | Tests a copy of the whole system once every year | Trains users in the system | Encrypts the audit files | It supports continuous auditing.

## b3 | Laws, enterprise architecture and risk | B
What the business must obey, how IT is mapped, and which risks it accepts.
@notes
- **Laws and rules:** privacy (GDPR), financial reporting (SOX), industry (*PCI DSS* for cards, HIPAA for US health), cybercrime, copyright, records. *Auditor's steps*: identify the rules, see if management considered them, check procedures and compliance.
- **Policy pyramid:** *policy* (why, approved by top) → *standard* (must) → *procedure* (how) → *guideline* (should).
- **Enterprise architecture (EA):** map of business, data, applications, technology; *current state, target state, gap, plan*. *Zachman*, *TOGAF*. Benefit: alignment, reuse, lower cost.
- **IT strategy:** in line with business; *steering committee* (projects, priorities), *strategy committee* (advises the board).
- **IT risk management:** asset inventory and classification; threats, vulnerabilities; likelihood × impact; response: *avoid, mitigate, transfer, accept*. Accept needs *management sign-off*.
- **Quantitative:** SLE = asset value × exposure factor; ALE = SLE × yearly rate (ARO). Control is worth it if its cost < fall in ALE.
- **Risk register, key risk indicators, risk appetite.**
- **Maturity models:** *CMMI*: initial, managed, defined, quantitatively managed, optimising.
- **IT governance frameworks:** COBIT, ISO/IEC 38500. *Governance* evaluates, directs, monitors; *management* plans, builds, runs.
- **IT balanced scorecard.**
- **Exceptions to policy:** approved, recorded, dated.
@talk
A: Our IT department loves technology. It's bought four systems for customer data.
B: And do they agree on how many customers you have?
A: They've never met.
B: That's what happens without an architecture. Nobody drew the map before they built the streets.
A: What does the map show?
B: How the business works, what data it needs, which programs use it, and what they run on. Then where you want to be in three years, and how to get there.
A: As an auditor, what do I look for?
B: If new purchases are checked against the map. A map in a drawer helps nobody.
A: Let's do a risk sum.
B: A server is worth a hundred thousand. A flood would destroy forty percent. So one flood costs forty. It floods once in ten years. So four thousand a year.
A: And if a wall costs six thousand a year?
B: Then don't build it, or find a cheaper wall. Or insure.
A: Can the IT manager simply accept a risk?
B: Only if it's his to accept. If the business will suffer, the business must sign.
A: Policy, standard, procedure, guideline.
B: Why, what, how, and "it would be nice". The first comes from the top, and it should fit on a page or two.
@q
? An asset is worth $200,000, the exposure factor is 25%, and the event occurs once in 5 years. What is the ALE? | $10,000 | $50,000 | $40,000 | $250,000 | 200,000 × 0.25 × 0.2.
? Who must accept a risk that affects a business process? | The business owner of the process | The IS auditor | The help desk | The vendor of the software used | The auditor never accepts risk.
? Which document gives mandatory detail, such as password length? | Standard | Guideline | Policy | Vision statement | A policy is general, and a guideline is optional.
? What is the main benefit of an enterprise architecture? | IT investments fit the business and each other | Computers run faster | Fewer laws apply | Users no longer need any training on new systems | It guides change over years.
? What should an auditor do first about legal requirements? | Identify which ones apply | Test each control in detail | Report a breach to the police | Rewrite the policy | Then see how management deals with them.
? Which rules apply to a shop that stores card data? | PCI DSS | HIPAA | ISO 38500 | TOGAF | It is the card industry's standard.
? What does an IT steering committee mainly do? | Sets priorities and follows major projects | Writes program code | Approves the opinion of the external auditor | Replaces the board | It links IT with business units.
? In COBIT, which activities belong to governance? | Evaluate, direct and monitor | Plan, build and run | Detect, respond and recover | Design, test and deploy | Management plans, builds, runs and monitors.
? A control costs $8,000 a year and lowers the ALE from $20,000 to $5,000. What is its yearly benefit after cost? | $7,000 | $15,000 | $12,000 | $3,000 | 15,000 − 8,000.
? A department cannot meet a security policy for six months. What is needed? | An approved exception with an end date | A secret agreement with IT | A new job for the manager | No action, because the gap is temporary | Exceptions must be recorded and reviewed.
? Which maturity level means that processes are documented and used across the organisation? | Defined | Initial | Managed | Optimising | It is the third CMMI level.
? Who should approve the information security policy? | Senior management or the board | The network team | The newest auditor | The network administrator | Support from the top gives it force.

## b4 | Privacy, data governance and IT people | B
Who owns the data, how private it is, and who can be trusted with the keys.
@notes
- **Data governance:** who decides about data; *owner* (business; classifies, grants access), *custodian* (IT; protects, backs up), *steward* (quality, definitions), *user*.
- **Classification:** public, internal, confidential, secret; drives controls. *Label, handle, retain, destroy.*
- **Data life cycle:** create, store, use, share, archive, destroy.
- **Data quality:** accurate, complete, consistent, timely, valid.
- **Privacy principles:** notice, consent or other legal base, purpose, minimum, access, accuracy, security, retention, accountability. *Privacy by design*. *Privacy impact assessment (PIA)* before new processing.
- **Roles:** data *controller* (decides why and how), *processor* (acts for it), data protection officer. *Cross-border transfer* rules.
- **Techniques:** *anonymise* (cannot be reversed), *pseudonymise* (can, with a key), mask, tokenise.
- **HR controls:** background checks, confidentiality agreement, job rotation, *mandatory leave*, cross-training, *termination*: remove access *at once*, collect assets.
- **Segregation of duties in IT:** development / operations; security admin / audit; database admin / user. *Compensating*: logs reviewed by another person.
- **Performance:** KPIs, *benchmarking*, chargeback; reports to the board.
- **Quality:** *ISO 9001*, PDCA, *Six Sigma*.
- **Third-party risk:** due diligence, right to audit, exit plan, fourth parties.
@talk
A: Who owns the customer data? IT, no?
B: IT keeps it in the safe. The sales director owns it. She decides who may see it, and how secret it is.
A: IT people always tell me, "We're the owners."
B: The bank guards your gold. That doesn't make it theirs.
A: Classification. We've got one label for all: "confidential".
B: Then nobody takes it seriously, not even for the really secret file. Labels work when they lead to different treatment.
A: We'd like to use real customer data for testing.
B: Mask it first. A developer needs a phone number that looks right. He doesn't need yours.
A: What's the difference between anonymous and pseudonymous?
B: If somebody with a key can turn "Client seventeen" back into you, it's pseudonymous, and still personal data. If nobody can, it's anonymous.
A: An administrator was dismissed on Friday at noon.
B: And his password?
A: Monday, I think.
B: Three days with the keys and a reason to be angry. It should have been five past twelve.
A: In our small office, one person writes programs and puts them live.
B: Then someone else must read the logs. If you can't separate, compensate.
@q
? Who decides who may access customer data? | The data owner in the business | The database administrator | The data custodian | The internal auditor | The custodian carries out the decision.
? What must happen when an administrator is dismissed? | Access is removed at once | Access ends at the end of the month | A new password is sent to him | His account is renamed | The risk is greatest just after dismissal.
? What is anonymised data? | Data that can no longer be linked to a person | Data with a secret key to restore names | Data that is encrypted for transport | Data without a label | It falls outside most privacy rules.
? When should a privacy impact assessment be done? | Before new processing of personal data starts | After a breach | At the end of the contract with the supplier | When a customer complains | It is part of privacy by design.
? One person both develops and moves programs into production. What is the best compensating control? | Independent review of change logs | A longer password | A second monitor | More training in secure coding | Another person checks what was done.
? What is the reason for mandatory leave? | A hidden fraud may come to light | Staff need fewer computers | It lowers the pay bill | It is required by ISO 9001 | Someone else does the job for a time.
? Who is the data controller under privacy law? | The body that decides why and how data are used | The company that owns the server where data are kept | The person whom the data describe | The system administrator | A processor acts on its instructions.
? What should drive the level of protection for data? | Its classification | Its age | Its file size | The language it is in | More sensitive data get stronger controls.
? Real data are needed for a test. What should be done first? | Mask the personal details | Ask testers to be careful | Copy the full database | Delete the production copy | Testers do not need real identities.
? Which data quality problem is it if two systems hold different addresses for one client? | Inconsistency | Lateness | Redundancy of backup | Invalid format | One source of truth is missing.
? What does a data steward look after? | Meaning and quality of data | Locks of the server rooms | The network cables | Payment of licences | The steward supports the owner.
? A supplier passes your data to its own supplier. What is the concern? | Fourth-party risk | Residual risk | Sampling risk | Currency risk | The contract should control subcontracting.

## c2 | Business case, methods and control design | C
Before the first line of code: why, how, and with which controls.
@notes
- **Feasibility study → business case:** need, options, cost, benefit, risk; reviewed at each *stage gate*; valid through the *whole life*.
- **Project roles:** *steering committee, sponsor, project manager, users, quality assurance, security officer*. IS auditor: *independent adviser* on controls, not decision maker.
- **SDLC phases:** feasibility, requirements, selection or design, development or configuration, testing and implementation, post-implementation.
- **Methods:** *waterfall, V-model, iterative, agile (Scrum), prototyping* (fast; risk of weak controls and documents), *RAD, DevOps, DevSecOps*. *Low-code*.
- **Buying software:** RFP, reference visits, *right to source by escrow*, licence terms, vendor health, changes to standard packages kept low.
- **Estimation:** *function points* (size by functions), lines of code; *critical path*, PERT, *timebox*.
- **Requirements:** users approve; security and *audit trail* included *early* (cheapest).
- **Application controls:** *input*: authorisation, batch totals, edit checks (*limit, range, validity, check digit, completeness, duplicate, reasonableness*); *processing*: run-to-run totals, exception reports; *output*: distribution, reconciliation, retention.
- **Baseline of design** (freeze): later changes through change control.
- **Software quality:** code review, static and dynamic analysis, open-source inventory (*SBOM*).
- **Physical architecture analysis**; interfaces; *API* security.
@talk
A: The project is half done, and the benefits have disappeared. Do we go on?
B: Look at the business case again. It isn't a ticket that you show once at the entrance. You show it at each gate.
A: Some people will be angry.
B: Fewer than if you finish something useless.
A: I'm the auditor on the project team. They want me to approve the design.
B: Kindly refuse. You say, "Here, the log is missing." They decide. If you approve, you can't audit it later.
A: When should we talk about security?
B: At the first meeting. A lock on a drawing costs a pencil. A lock on a finished building costs a wall.
A: Prototyping is fun. Users see something after three days.
B: And after three weeks they want to use it, without a manual, without tests, without controls. That's the danger.
A: Edit checks. Give me one that everybody has met.
B: You type your card number, and it says, "Invalid number", before it asks the bank. The last digit is a sum of the others. A check digit.
A: And if a salary of four hundred thousand a month is typed for the cleaner?
B: A limit check, or a reasonableness check.
A: We bought software from a tiny firm. If it closes?
B: Escrow. The source code sleeps with a neutral party, and wakes up if they die.
@q
? When is it cheapest to add security to a system? | In the requirements phase | In the testing phase | After the go-live | At the yearly audit | Late changes cost far more.
? What is the auditor's proper role in a development project? | Advise on controls without making decisions | Approve the design on behalf of users | Write the security code | Manage the project budget | Independence must be protected.
? Which control finds a typing error in an account number? | Check digit | Batch header | Run-to-run total | Output log | The last digit is calculated from the others.
? What does software escrow protect against? | The vendor going out of business | A slow network | Wrong user input | High fees for extra licences | The buyer can then get the source code.
? What is a typical risk of prototyping? | Controls and documents may be left out | Users see nothing until the end | It takes longer than waterfall | It cannot be tested | Speed can hide missing basics.
? How often should the business case be reviewed? | At each key stage of the project | Only before approval | Once, after five years | Only when an auditor asks for it | Benefits and costs change.
? Which technique measures software size by what the user gets? | Function point analysis | Lines of code | Critical path method | Earned value | It counts inputs, outputs, files and queries.
? What does a run-to-run total check? | That no records are lost between steps | That the user is authorised | That reports are printed on time | That the price is right | It is a processing control.
? Who must approve the requirements? | The users who own the process | The programmers | The IS auditor | The supplier of the hardware | They know what the business needs.
? At which point does DevSecOps test for security? | In every step of the pipeline, by automated checks | Once a year, by an external tester | After the release, when users report a fault | Only when the budget allows an extra project | Weaknesses are found while they are cheap to repair.
? Heavy changes are made to a bought package. What is the main problem? | Upgrades become hard and costly | The licence becomes free | Users need no training | The vendor gives more support | Standard packages should stay close to standard.
? What is an SBOM? | A list of the components inside software | A plan for the size and place of a new server | A contract for backup sites | A form for user access | It helps to find weak open-source parts.

## c3 | Testing, migration, go-live and review | C
Prove it, move it, switch it on, and look back honestly.
@notes
- **Levels:** *unit, integration (interface), system, user acceptance (UAT)*. **Kinds:** *regression* (old functions still work), *black box* (function), *white box* (code), stress, volume, performance, security, recovery, *sociability* (with other systems), *parallel*, pilot. *Alpha, beta*.
- **UAT:** by users, in a test environment, with their criteria. The most important sign-off.
- **Test data:** masked; test and production *separated*.
- **Data conversion:** plan, map, cleanse, trial runs, *control totals*, audit trail, *rollback plan*.
- **Changeover:** *parallel* (safest, costly), *phased*, *abrupt / big bang* (risky), pilot.
- **Go or no-go:** criteria met, users trained, support ready, open defects accepted, security approved.
- **Certification** (technical check) and **accreditation** (management accepts the risk).
- **Configuration and release management:** version control, *library control*, separation of duties, *emergency changes* recorded and approved *afterwards*.
- **Post-implementation review:** after some weeks or months of use: needs met? benefits? cost? controls? lessons. Not by the *project team alone*.
- **Infrastructure deployment:** plan, test, monitor.
- **End of life:** archive data, remove access, destroy media.
- **Auditor looks at:** test plans linked to requirements, error follow-up, UAT sign-off, conversion totals, access after go-live.
@talk
A: The programmers tested it. It works.
B: On their computers, with their data, by people who know where not to click.
A: So who should test?
B: Everybody at a different level. The programmer tests his brick. Then the wall. Then the house. And in the end, the family that will live there walks through it. That's user acceptance.
A: We changed one little report. Must we test the rest again?
B: That's regression testing. One little change in the kitchen, and the light in the bedroom goes out.
A: We're moving two hundred thousand clients to the new system.
B: Count them before, count them after. Add up the balances before and after. Try it twice with a copy. And have a way back.
A: Switch on Monday, switch off the old one on Monday?
B: That's the big bang. Quick, cheap, and you'd better be lucky. If it's payroll, run both for a month.
A: Double work.
B: Yes. You pay for sleep.
A: There was an emergency on Sunday night. The programmer changed the live system directly.
B: It may be necessary. But on Monday, there must be a paper, a check and an approval. Otherwise every night is Sunday night.
A: And three months later?
B: We go back and ask, did we get what we paid for?
@q
? Which test checks that a change did not break existing functions? | Regression | Unit | Volume | Alpha | Old tests are run again.
? Which changeover method has the lowest risk? | Parallel running | Big bang | Direct cut-over at night | Immediate replacement | Both systems run and are compared.
? What proves best that all records were converted? | Control totals before and after | A statement by the vendor | A fast conversion | A new user manual | Counts and amounts must agree.
? User acceptance tests were signed by the developers. What is the main concern? | Nobody has confirmed that the system meets business needs | The programs may run more slowly than before | The developers have worked more hours than planned | The test paper cannot be stored | The users themselves must accept the system.
? An emergency change was made without approval at night. What is needed next? | Documentation and approval after the event | Dismissal of the programmer | Removal of the change in each case | Nothing, if it works | Emergency procedures allow later approval.
? What is accreditation of a system? | Management formally accepts its risk | A technical test of its code passes | A licence from the vendor | A training certificate | Certification comes before it.
? When is a post-implementation review best held? | After the system has been in use for a time | On the evening of the day of the go-live | Before the user test | After ten years | Benefits need time to show.
? Which test knows and checks the internal logic of the code? | White box | Black box | Beta | Sociability | Black box looks only at inputs and outputs.
? A new system fails after the switch. What should have been prepared? | A rollback plan | A second steering committee | A larger budget for adverts | A new data owner | It allows a return to the old state.
? Why should test and production environments be separate? | To protect live data and programs | To save licence costs | To let testers work at home | To speed up the network | Untested changes must not reach users.
? Which finding worries an auditor most before the go-live? | UAT was not signed by the users | The screens use two colours | The project had three managers | The manual has 200 pages | The business has not accepted the system.
? What should happen to an old system's storage after retirement? | Data archived as required, then media destroyed | Media sold with the data on it | All of it kept in the cellar for possible later use | Given to the staff | Retention rules and secrecy both apply.

## d3 | IT components, jobs, interfaces and user computing | D
Hardware, networks, scheduled work, and the spreadsheet that runs the bank.
@notes
- **Components:** servers, storage, *virtual machines* (hypervisor), containers, endpoints, network devices (*switch, router, firewall*), USB risks, RFID, IoT.
- **Hardware management:** acquisition plan, maintenance, *monitoring reports* (availability, errors, use), asset inventory.
- **Capacity management:** forecast use, watch CPU, storage, network; act before limits.
- **Operating system:** control functions, settings, *privileged users*, logs, patches. **Licences:** count, avoid illegal copies.
- **Databases:** relational, *normalisation* (less redundancy), keys, *referential integrity*, *ACID* (atomicity, consistency, isolation, durability), concurrency (locks), DBA access, checkpoints.
- **Job scheduling:** order, dependencies, priority; failed jobs noted, re-run, *reviewed*; automated tools.
- **Interfaces:** *completeness and accuracy* between systems; totals, error files, encryption, named owner.
- **End-user computing (EUC):** spreadsheets, small databases: *no controls* by default. Inventory, version, access, review.
- **Shadow IT:** tools used without IT's knowledge: data leaks, no backup. Detect with network logs, cloud access brokers (*CASB*); offer good alternatives.
- **Network layers:** *OSI* seven: physical, data link, network, transport, session, presentation, application.
- **Asset disposal:** wipe, degauss, destroy; certificate.
@talk
A: The most important system in our finance team is a spreadsheet called "final final three".
B: Every company has one. Who built it?
A: Somebody who left in twenty nineteen.
B: Who checks the formulas?
A: We trust it.
B: That's end-user computing. It isn't bad. It's just naked. No access control, no versions, no backup, no test. So make a list of the important ones, and dress them.
A: And shadow IT?
B: A team pays for an online tool with a credit card and puts client files in it. Nobody told IT, as IT always says no.
A: So we forbid it.
B: You find it, and then you ask why. If people climb over the fence each day, maybe you need a gate.
A: At night, forty jobs run one after the other. What can go wrong?
B: Job twelve fails, thirteen doesn't notice, and in the morning you've got a beautiful report with half of the sales. Look at the failure log. Did someone act on it?
A: And between two systems?
B: Count what leaves, count what arrives. The same rule as at the airport with your suitcase.
A: We're buying more disk space again.
B: Since you noticed, or since it was full? Capacity planning means that you buy the umbrella before the rain.
@q
? What is the main risk of important spreadsheets made by users? | They lack normal change and access controls | They need more storage than a normal database | They cannot be printed | They are always too slow | Errors stay unseen.
? What is shadow IT? | Tools used without the approval of IT | Backup systems in a dark room | Old servers kept as spares | Night shifts of the operations team | Data may leave without control.
? What best assures that all transactions passed from one system to another? | Reconciliation of counts and amounts | A faster network | A stricter password policy | Colour screens | Interface controls look at completeness and accuracy.
? Which property makes a database transaction happen fully or not at all? | Atomicity | Isolation | Durability | Consistency | It is the A in ACID.
? What does normalisation do? | Reduces duplicate data in tables | Speeds up the main processor | Encrypts all fields | Creates daily backups | Data are then easier to keep correct.
? What should an auditor look at first in job scheduling? | How failed jobs are noticed and followed up | The names of the operators on each night shift | The brand of the scheduler | The colour of the reports | Unnoticed failures give incomplete data.
? What is the aim of capacity management? | Enough resources now and in the future at fair cost | The largest possible servers from the first day on | No use of the cloud | One supplier for everything | It watches use and forecasts needs.
? Which device sends packets between different networks? | Router | Switch | Hub | Keyboard | It works at the network layer.
? Staff use an unapproved file-sharing site as the official tool is too hard. What is the best long-term answer? | Offer an approved tool that meets the need | Dismiss everyone who has used the site | Close the internet | Ignore it | The cause must be solved.
? What is the best way to protect data on disks that will be thrown away? | Destroy or securely wipe them | Delete the files | Format them quickly | Put them in a locked bin | Deleted files can be recovered.
? What isolates several virtual servers on one machine? | The hypervisor | The router | The scheduler | The database lock | If it is attacked, all guests are at risk.
? Referential integrity in a database means that: | links between tables always point to real records | each user has a single password for all of the tables | data are copied each night | all fields hold text | An order cannot exist for an unknown client.

## d4 | Problems, changes, patches, logs and service levels | D
Keep it stable while it keeps changing.
@notes
- **Incident:** restore fast. **Problem:** find the *root cause*. Known-error records.
- **Change management:** request, impact, approval, test, schedule, *back-out plan*, implement, review. *Emergency path*. Auditor: pick changes *from production* and trace back to approval (finds unauthorised changes).
- **Configuration management:** *CMDB*, baselines, hardening.
- **Patch management:** inventory, alerts, risk rank, *test first*, deploy, verify, exceptions. **Release management**.
- **Logs:** what to log (sign-ins, admin acts, failures), *protect from change*, separate server, *synchronised time*, retention, review; *SIEM* correlates.
- **Operations logs:** operator actions, console, scheduler.
- **Service level management:** SLA (customer), OLA (internal), underpinning contract (supplier); measure, report, review.
- **Availability** = (agreed time − downtime) ÷ agreed time. *MTBF*, *MTTR*.
- **Database management:** performance, access, backup, *activity monitoring*; direct changes to data logged.
- **Help desk:** ticket, priority, escalation, trends.
- **Metrics:** % of failed changes, repeat incidents, age of open problems, patch delay.
- **Operational log review by someone other than the operator.**
- **Automation (AIOps, robots):** own identity, limited rights, logs.
- **Technical debt and unsupported software:** plan replacement, isolate.
@talk
A: To test change control, I'll take twenty change forms and see if each is signed.
B: And you'll find that every signed form is signed.
A: Isn't that the test?
B: It's half. The dangerous change is the one without a form. So start at the other end. Take changes from the live system, and ask, "Where's your paper?"
A: Oh, that's clever.
B: Direction matters. It's one of the most loved traps in the exam.
A: A patch came out last night. Do we install it at once?
B: Is it critical, and is the door open to the internet? Then very quickly. But try it on a test machine first. A patch can also break your leg.
A: Our administrators' actions are logged. I'm very proud.
B: Who can delete the log?
A: The administrators.
B: So the cat writes the diary of the milk. Send the logs to a server that they can't touch, and let somebody else read them.
A: Incident and problem, are they the same?
B: The lamp goes out, you change the bulb. Incident closed. It goes out each week. Now you look at the wiring. That's a problem.
A: Our supplier promises ninety-nine percent.
B: That's more than three days a year in the dark. Ask when those three days are.
@q
? How can an auditor best find unauthorised program changes? | Trace changes in production back to approvals | Trace approved forms forward to production | Ask the programmers | Read the change policy | Forms show only the changes that were reported.
? Agreed time is 720 hours, and the system was down for 3.6 hours. What was the availability? | 99.5% | 99.9% | 95.0% | 96.4% | 716.4 ÷ 720.
? What should be done before a patch is put on production servers? | Test it in a separate environment | Delete the older logs | Ask all of the users to agree | Turn off the firewall | It could harm other functions.
? What is the goal of problem management? | Remove the root cause of incidents | Restore the service in minutes | Answer calls politely | Approve new purchases | Incident management restores the service.
? Administrators can edit the logs of their own actions. What is the best fix? | Send logs to a server they cannot change | Keep fewer logs | Ask them not to do so | Print the logs on paper once a year | Logs must be independent to be useful.
? Which agreement is made between internal teams to support an SLA? | OLA | NDA | RFP | BIA | An underpinning contract is with a supplier.
? What must every change plan include? | A way to go back | A new logo | A second supplier | A yearly budget | Back-out limits the damage.
? Why must clocks of all systems be synchronised? | To rebuild events in the right order | To save energy | To speed up backups | To meet the terms of the licences | Logs from many systems are compared.
? What does MTTR measure? | Average time to repair | Average time between failures | Number of tickets a day | Total cost of a repair | A short MTTR raises availability.
? A system is no longer supported by its vendor. What is the main risk? | New weaknesses will not be patched | It becomes too fast | Its data are deleted | Users will forget their passwords | Replace it or isolate it.
? Who should review an operator's log? | Someone other than the operator | The operator | The vendor's sales team | Nobody, if there are no errors | It keeps duties separate.
? Which trend shows weak change management? | Many incidents just after changes | Fewer emergency changes each month | A stable CMDB | Short approval times | Testing or impact analysis is poor.

## d5 | Business impact analysis, continuity and recovery | D
Which process first, how fast, and how do you know that the plan works?
@notes
- **BIA:** list processes, find *critical* ones, dependencies, cost of downtime; sets *RTO* (time to restore), *RPO* (data loss allowed), *MTD / MAO* (longest tolerable outage), *SDO* (service level in the other mode). Done *with business owners*, first step of BCP.
- **Balance:** cost of downtime vs cost of recovery.
- **Sites:** *mirrored / hot* (hours or less), *warm* (days), *cold* (weeks), mobile, *reciprocal agreement* (cheap, weak), cloud *DRaaS*.
- **Backup:** *full, incremental* (since the last backup; slow restore), *differential* (since the last full). *3-2-1 rule*; off-site, encrypted, *offline / immutable* against ransomware; *test restores*. Grandfather-father-son.
- **RPO near zero:** real-time replication, mirroring. **Resilience:** RAID, clusters, load balancing, two network paths (*diverse, alternative routing*), UPS, generator.
- **BCP:** teams, *declare* criteria, call tree, manual work, suppliers, people's safety *first*, return to normal.
- **DRP:** technical part; order of recovery.
- **Tests:** *checklist / desk review, walk-through (tabletop), simulation, parallel, full interruption* (most complete, riskiest).
- **Maintenance:** review yearly and after change; one owner; copy off-site.
- **Insurance** is not a plan.
- **Auditor:** plan covers critical processes, results of tests, contracts for sites, staff know their role.
@talk
A: IT wrote our continuity plan. It's very thick.
B: Did they ask the business which process must come back first?
A: They started with the email server.
B: Because it was easy, or because it was vital? That's what the impact analysis is for. Ask the owners, "What does one hour without this cost?"
A: Then come the two letters again. RTO, RPO.
B: One looks forward from the disaster, how soon must we be back? The other looks backward, how much work can we lose?
A: If we can lose nothing?
B: Then you copy each transaction to another place at once. That's expensive. If losing a day is fine, a nightly backup will do.
A: We've got a backup. On a disk beside the server.
B: So when the fire comes, it can take both. One copy must be far away, and one must be out of reach of hackers.
A: And we've never tried to restore it.
B: Then you don't have a backup. You have a hope.
A: What's the best test?
B: Pull the plug, and see. That's the full test, and it could kill you. Start by reading the plan around a table, then simulate.
A: And in a real fire, the first job?
B: People. Not servers. That answer is always right.
@q
? What is the first step in building a continuity plan? | A business impact analysis | A contract for a hot site | A test of the backups | A call tree | It shows what matters most.
? A process may lose at most 15 minutes of data. What does this describe? | RPO | RTO | MTTR | SDO | It decides how often data are copied.
? Which site can take over within hours? | Hot site | Cold site | Warm site with no equipment | Reciprocal agreement | It is ready with equipment and data.
? Which backup is the slowest to restore? | Incremental | Full | Differential | Mirror | The full and every later copy are needed.
? What must come first in any disaster? | Safety of people | Saving the servers | Calling the insurer | Informing the press | Life is more important than assets.
? What protects backups best against ransomware? | A copy that is offline or cannot be changed | A second copy on the same network drive | A faster tape | A daily email report | Attackers also try to encrypt backups.
? Which test is the most complete and the most dangerous? | Full interruption | Desk check | Structured walk-through | Simulation | Real operations are stopped.
? Who should decide the recovery priority of processes? | Business owners with senior management | The most senior network technician | The backup vendor | The external auditor | IT then designs the solution.
? How can an auditor know that backups are usable? | Look at the results of restore tests | Count the tapes | Read the vendor's brochure | See that the job says "completed" | Only a restore proves it.
? What is the weakness of a reciprocal agreement? | The partner may lack capacity when needed | It is the most expensive of all the options | It needs a new building | It works only for banks | Both may be hit by the same event.
? Two data lines enter by different routes and from different providers. What does it give? | Resilience of the network | Higher secrecy | Cheaper calls | A shorter RPO of tapes | One cut does not stop the service.
? A critical process costs $20,000 for each hour of downtime. What does the figure help to decide? | How much to spend on a faster recovery | Which auditor to hire | Whether the product's price is right | The number of users | Costs of downtime and recovery are balanced.

## e4 | Frameworks, physical controls and identity | E
The rules, the doors, and proving who you are.
@notes
- **Frameworks:** *ISO/IEC 27001* (management system, can be certified), 27002 (controls), *NIST CSF 2.0* (govern, identify, protect, detect, respond, recover), CIS Controls, PCI DSS.
- **CIA triad:** confidentiality, integrity, availability; plus authenticity, *non-repudiation*.
- **Physical:** perimeter, guards, badges, *mantrap* (against *tailgating*), biometric doors, visitor log, cameras. **Environmental:** power (*UPS, generator, surge protector*), *fire* (smoke detector, *gas* such as FM-200 or inert; *dry-pipe* sprinkler), water sensors, temperature. No windows, not in the cellar.
- **IAM:** *identification, authentication, authorisation, accountability*. Factors: *know, have, are* (also where, how). *MFA* = two *different* factors. *Passwordless, passkeys*.
- **Biometrics:** *FRR* (false rejection), *FAR* (false acceptance; more serious), *EER* (equal error rate: lower is better).
- **Access models:** *MAC* (labels), *DAC* (owner decides), *RBAC* (roles), *ABAC* (attributes).
- **Principles:** *least privilege, need to know, segregation of duties*. *Zero trust*: never trust, always verify.
- **SSO:** easy, single point of failure; Kerberos, *SAML, OAuth*; federation.
- **Privileged access (PAM):** separate accounts, vault, record sessions, just in time.
- **Life cycle:** joiner, mover, leaver; *access review* by owners; service accounts.
- **Logical access paths:** network, operating system, database, application.
@talk
A: I use a password and a PIN. Two factors!
B: Two things you know. That's one factor, twice. You need something you know, and something you have, or something you are.
A: So my phone, or my thumb.
B: Right. A stolen password is then only half of a key.
A: My thumb was refused three times today.
B: A false rejection. Annoying, but safe. What worries me more is if it accepts my thumb as yours.
A: How do I compare two fingerprint machines?
B: By the point where the two errors are equal. The lower, the better.
A: What does zero trust mean? It sounds like my last job.
B: It means that being inside the building doesn't make you a friend. Each request is checked. Who are you, on which device, may you see this?
A: Someone moved from purchasing to payments. He's still got his old rights.
B: So he can order and pay. Movers are more dangerous than leavers, since nobody thinks of them. Ask the owners to review the list twice a year.
A: The server room is in the cellar, beside the water pipes.
B: And has a lovely water sprinkler over the machines?
A: How did you know?
B: I've read the exam. Dry location, gas for fire, a door that lets one person in at a time, and power that doesn't blink.
@q
? Which pair is true multi-factor authentication? | Password and fingerprint | Password and PIN | Smart card and key | Iris and fingerprint | Two different kinds of factor are used.
? Which biometric error is the more serious for security? | False acceptance | False rejection | Failure to enrol | Slow response | A stranger is let in.
? What stops a second person from following through a secure door? | A mantrap | A visitor log | A camera without a guard | A warning sign | It lets one person in at a time.
? An employee changes department. What is the main access risk? | Old rights are kept together with new ones | The badge photo is old | The email address will need to be changed | The desk is not ready | Rights must be reviewed for movers.
? What does zero trust assume? | No user or device is trusted by default | All insiders can be trusted | Passwords are never needed | Users inside the network are safe | Each request is verified.
? Which access model gives rights by job? | RBAC | MAC | DAC | ACL by owner | Roles make reviews easier.
? Which standard can an organisation be certified against? | ISO/IEC 27001 | NIST CSF | CIS Controls | ISO/IEC 27002 | It sets requirements for a management system.
? What is the main weakness of single sign-on? | One stolen login opens many systems | Users must learn many passwords | It cannot be logged | It works only offline | So it should be used with MFA.
? Who should review whether users still need their access? | The owners of the data or process | The users themselves, once a year | The help desk | The vendor | They know the business need.
? Which fire control suits a data centre best? | Gas system safe for electronics | Water sprinkler always filled | Sand buckets | Foam hoses | Water would damage the equipment.
? What does a UPS provide? | Power for a short time and clean supply | Protection from viruses and worms | A second internet line | Cooling during summer | It bridges the time until the generator starts.
? What is privileged access management? | Control of powerful accounts with a vault and logs | Free access to all systems for directors and owners | A list of guests | Parking for staff | Such accounts can do the greatest harm.

## e5 | Networks, endpoints and data leakage | E
Segments, filters, tunnels, and files that walk out of the door.
@notes
- **Defence in depth:** several layers.
- **Firewalls:** *packet filter* (fast, simple), *stateful*, *application / proxy* (deep), *next generation*, *web application firewall (WAF)*. Default: *deny all*, allow what is needed. Rules reviewed.
- **DMZ:** public servers between two firewalls. *Screened subnet*. **Segmentation, VLAN, micro-segmentation.**
- **IDS** (detects, alerts) and **IPS** (blocks, inline). *Network-based* or *host-based*. *Signature* (known) or *anomaly* (new; more false alarms). **Honeypot.**
- **Remote access:** *VPN* (IPsec, TLS), MFA, device check; *ZTNA*. **NAC** checks devices.
- **Wireless:** *WPA3* (WEP is broken), guest network, *rogue access point*, evil twin.
- **Endpoint:** hardening, anti-malware, *EDR*, encryption, application allow list, USB control, *MDM* for mobile (remote wipe), BYOD policy.
- **DLP:** finds and blocks sensitive data *in motion, at rest, in use*. Needs classification first; start in *monitor mode*.
- **Email security:** SPF, DKIM, DMARC, filter.
- **DNS** protection. **VoIP** risks. **Peer-to-peer, instant messages.**
- **Virtualisation, containers:** patch hosts, limit images.
- **Internet of things:** default passwords, no patches: separate network.
- **Monitoring:** SIEM, network flow, *baselines*.
- **Penetration test** checks the whole; *configuration review* shows causes.
@talk
A: We've bought the best firewall in the world.
B: And what does it let in?
A: Everything, for the moment. We didn't want to disturb anybody.
B: So it's a very expensive window. The rule is, block all, and open what's needed.
A: Where do I put the web server that the whole world visits?
B: In the hall, not in the bedroom. That's the DMZ. If somebody breaks in, he's in the hall, with another locked door in front of him.
A: IDS and IPS?
B: One is a dog that barks. The other is a dog that bites. The biting one must be well trained, or it bites the postman.
A: Our people take home files on USB sticks.
B: Data loss prevention can see that. But first it must know which files are secret. If you haven't classified them, it stops the lunch menu.
A: The smart coffee machine is on the office network.
B: With the password "admin"?
A: Probably.
B: Then the shortest way to your payroll is through the cappuccino. Give such things their own network.
A: My own phone at work?
B: Fine, with rules. Encrypted, a screen lock, and we can wipe the company's part if you lose it in a taxi.
@q
? An attacker takes over a web server in the DMZ. What does the DMZ still do? | Keeps a second barrier before the internal network | Repairs the web server without help | Encrypts the files of the attacker | Turns the attack into a normal login | The internal firewall still separates the two zones.
? What is the best basic rule for a firewall? | Deny all traffic that is not allowed | Allow all traffic that is not forbidden | Allow all traffic at night | Block only known attackers | It limits unknown risks.
? How does an IPS differ from an IDS? | It can block traffic | It is always slower | It works only on paper logs | It needs no updates | An IDS only alerts.
? Which detection finds unknown attacks but gives more false alarms? | Anomaly-based | Signature-based | Rule-free logging | Manual review | It compares with normal behaviour.
? What must come before a DLP tool can work well? | Classification of data | A new office | A second internet line | A honeypot | It has to know what is sensitive.
? Which wireless protection should be used today? | WPA3 | WEP | Hidden network name only | MAC filter only | WEP can be broken in minutes.
? How should smart devices such as cameras be connected? | On a separate network segment | On the server network | With default passwords | Directly to the database | Their weaknesses are then contained.
? What does MDM allow when a phone is lost? | Remote wipe of company data | Tracing the thief's identity | A free new phone | A faster battery | It also enforces locks and encryption.
? What does a honeypot do? | Lures attackers to study them | Stores passwords | Filters spam | Speeds up nightly backups | It holds no real data.
? A fake access point has the same name as the office Wi-Fi. What is it called? | Evil twin | Honeypot | Proxy | Bastion host | Users may give their passwords to it.
? What protects data on a stolen laptop best? | Full disk encryption | A screen saver | A long cable | An asset sticker | The disk cannot be read without the key.
? Which layer of defence inspects web requests for attacks such as SQL injection? | Web application firewall | Stateful packet firewall | UPS | Switch | It understands application traffic.

## e6 | Encryption, PKI and cloud | E
Keys, certificates, and who is responsible for what in the cloud.
@notes
- **Symmetric:** one shared key; *fast*; key exchange is the problem (*AES*). Keys for n users: n(n − 1) ÷ 2.
- **Asymmetric:** public and private key; slow (*RSA, ECC*). *Secrecy*: encrypt with the *receiver's public* key. *Signature*: sign with the *sender's private* key.
- **Hash:** fixed-length fingerprint; one way; *integrity* (*SHA-256*; MD5 is broken).
- **Digital signature** = hash encrypted with the private key: *integrity, authentication, non-repudiation* (not secrecy).
- **Hybrid:** asymmetric exchange of a symmetric session key (*TLS*).
- **PKI:** *certificate authority (CA)*, *registration authority (RA)*, certificate (X.509), *revocation list (CRL)*, OCSP.
- **Key management:** create, store (*HSM*), rotate, revoke, destroy; separate from data.
- **Data at rest, in transit, in use. Quantum risk:** plan *post-quantum* algorithms.
- **Cloud service models:** *IaaS* (you manage OS upwards), *PaaS*, *SaaS* (you manage data and access). **Deployment:** public, private, community, hybrid.
- **Shared responsibility:** provider: security *of* the cloud; client: security *in* the cloud. *Data stays your responsibility.*
- **Cloud risks:** *misconfiguration* (most common), weak identities, data location, lock-in, exit, shared tenants.
- **Tools:** CASB, CSPM, cloud SOC reports, contract (*right to audit*, breach notice, deletion).
@talk
A: Public key, private key. I always lock the wrong door.
B: Think of a postbox. Everybody can throw a letter in, that's my public key. Only I've got the key to open it. So if you write to me in secret, you use my public key.
A: And a signature?
B: Turn it around. I use my private key, which only I have. Everybody can check it with my public one. So it proves that it was me.
A: Does a signature hide the message?
B: No! That's the trap. It says who and unchanged. It doesn't say secret.
A: And a hash?
B: A fingerprint. You can't rebuild a man from his fingerprint. But if one letter changes, the fingerprint changes.
A: How do I know that a public key is really yours, and not a crook's?
B: A certificate. Somebody we both trust, the authority, has signed it. Like a passport.
A: Then the cloud. The provider is certified. So we're safe.
B: The building is safe. Did you lock your flat? Most cloud leaks are an open folder. Not a clever hacker, just a wrong click.
A: So who's responsible?
B: He for the cloud, you for what you put in it. With software as a service, you've got the least to do. But data and users are always yours.
@q
? Which key encrypts a message so that only Ann can read it? | Ann's public key | Ann's private key | The sender's private key | The sender's public key | Ann opens it with her private key.
? Which key does the receiver use to check a digital signature? | The sender's public key | The receiver's private key | The sender's private key | A shared secret key | Only the sender's private key could have made it.
? What is the main advantage of symmetric encryption? | Speed | Easy key exchange | Non-repudiation | No need for any key | It suits large amounts of data.
? How many symmetric keys do 10 users need for private pairs? | 45 | 10 | 20 | 100 | 10 × 9 ÷ 2.
? Who issues and signs digital certificates? | The certificate authority | The registration desk of the hotel | The hash function | The firewall | The registration authority checks identity.
? What is the most common cause of cloud data leaks? | Wrong configuration by the client | Broken AES | A fire at the provider's data centre | Slow networks | Storage is often left open.
? In SaaS, what does the client always remain responsible for? | Its data and user access | The operating system | The physical servers | The hypervisor | The provider runs the rest.
? A certificate's key was stolen. What must be done? | Revoke the certificate | Print it again | Shorten the password | Change the logo | It appears on the revocation list.
? What does a hash prove? | That data have not changed | Who wrote the data | That data are secret | Where data are stored | Alone, it shows integrity.
? In which model does the client patch the operating system? | IaaS | SaaS | PaaS | None of them | The provider gives only the infrastructure.
? How does TLS combine two kinds of encryption? | Asymmetric to agree a key, symmetric for the data | Symmetric for the key, a hash for the data | Two hashes | Only asymmetric for all data | It joins trust and speed.
? What should a cloud contract say about the end of the service? | How data are returned and deleted | That data belong to the provider | That no exit is possible | That logs are secret | An exit plan avoids lock-in.

## e7 | Awareness, attacks, testing and forensics | E
People, tricks, proof of weakness, and evidence that survives a court.
@notes
- **Awareness programme:** for all, by role, regular, measured (phishing tests, reports by staff). *People are the first line.*
- **Social engineering:** *phishing, spear phishing, whaling, vishing, smishing, pretexting, tailgating, dumpster diving, business email compromise, deepfakes*.
- **Malware:** *virus* (needs a host), *worm* (spreads alone), *Trojan, ransomware, rootkit, logic bomb, spyware, botnet, fileless*.
- **Attacks:** *DDoS, man in the middle, replay, SQL injection, cross-site scripting, buffer overflow, brute force, credential stuffing, privilege escalation, supply chain, zero-day*. *APT*: long, patient, funded.
- **AI threats:** prompt injection, data poisoning, better phishing.
- **Vulnerability scan** (lists known weaknesses) vs **penetration test** (exploits, with *written permission and scope*). *Black, white, grey box*; red, blue, purple team. *Bug bounty*.
- **Monitoring:** SIEM, *SOAR*, threat intelligence, *use cases*, 24/7.
- **Incident response:** *prepare, detect and analyse, contain, eradicate, recover, lessons*. Contain before you clean.
- **Evidence:** *order of volatility* (memory first), *forensic image* (bit by bit), *write blocker*, hash, *chain of custody*; do not switch off without thought.
- **Reporting duties** to regulators, clients.
- **Metrics:** time to detect, time to respond.
- **Auditor:** plan tested? roles known? logs kept? lessons applied?
@talk
A: We've got firewalls, encryption, and a very nice camera. What can still go wrong?
B: Somebody rings the desk. "This is the director. I'm at the airport. Reset my password, quickly!"
A: And the poor clerk does it.
B: Of course. She wants to help. Social engineering uses good manners. So train people to call back, and never punish someone who checks.
A: Virus or worm?
B: A virus needs a lift, in a file that you open. A worm walks by itself.
A: We want a penetration test. My nephew is good with computers.
B: Has he got a contract, a scope, a written permission, and insurance? Without permission, it isn't a test. It's a crime.
A: Isn't a scan enough?
B: A scan says, "This window looks loose." A tester climbs in, and leaves a note on your desk.
A: We've been hacked! I'll switch off the machine.
B: Wait. The memory holds the best evidence, and it dies with the power. Pull the network cable, call the experts, touch little.
A: And then clean it at once?
B: First contain, so that it doesn't spread. Then remove. Then bring back from clean copies. And then the part that everybody skips.
A: Which is?
B: Asking what we learned, and changing something.
@q
? What must exist before a penetration test begins? | Written permission and an agreed scope | A list of all passwords in the company | A public announcement | A new firewall | Without it, the test may be illegal.
? Malware enters one computer and reaches 300 others in an hour, although nobody opened a file. What was it? | A worm | A Trojan horse | A logic bomb | Adware | It needs no action by a user.
? What should responders do before removing malware? | Contain the incident | Write the final report | Restore all servers | Tell the press | It stops further damage.
? Which evidence should be collected first? | Contents of memory | Printed reports | Backup tapes | Hard disk archives | The most volatile data vanish first.
? A caller pretends to be from IT to get a password. What is this? | Vishing with a pretext | A replay attack | Cross-site scripting | A brute force attack | It is social engineering by voice.
? How does a penetration test differ from a vulnerability scan? | It tries to exploit the weaknesses | It is fully automatic | It needs no plan | It looks only at paper policies | It shows what an attacker could reach.
? Stolen passwords from one site are tried on another. What is this called? | Credential stuffing | Smishing | Tailgating | Denial of service | Different passwords and MFA help.
? What proves that a copy of a disk equals the original? | Matching hash values | The same file names | A signed letter | The same size on the label | It is part of forensic work.
? What does SQL injection attack? | A database through input fields | The password of a wireless router | A power supply | A camera system | Input validation prevents it.
? What is the best measure of an awareness programme? | More staff report suspicious messages | All of the staff received the poster | The slides are longer | The budget was spent | Behaviour has changed.
? An attack uses a weakness that the vendor does not yet know. What is it? | A zero-day | A logic bomb | A DDoS | A replay | No patch exists.
? What should follow every serious incident? | A review of lessons and actions | Deletion of the logs | A change of the company's name | A ban on email | The plan improves with each case.
`;
