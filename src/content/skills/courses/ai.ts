// AI at Work. Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
export const AI = `
## a1 | What an AI assistant is, and what it is not | A
How chat assistants produce text, and why that explains both their strengths and their mistakes.
@notes
- **The tools:** ChatGPT, Microsoft Copilot, Claude and Gemini are *AI assistants*. Each is built on a **large language model (LLM)**, a program trained on a very large amount of text.
- **How it answers:** the model predicts the next piece of text, again and again. It does not look an answer up in a database. That is why it writes fluently, and why it can be fluently wrong.
- **Token:** the small piece of text a model reads and writes, often part of a word. Limits and prices are counted in tokens.
- **Context window:** everything the model can "see" at one time: your instructions, the files you attached and the conversation so far. What falls outside it is forgotten.
- **Training cut-off:** the model's own knowledge stops at a date. For anything newer it needs a *web search* tool or a document from you.
- **Hallucination:** a confident answer that is false, such as an invented law, figure, quote or web link. It is the main risk at work.
- **Not a person:** it has no memory of your company unless you give it, no responsibility and no judgement about what matters to your boss. **You stay responsible** for what you send.
- **Good at:** first drafts, summaries, rewording, translation, ideas, explaining, turning notes into structure, simple formulas and code.
- **Weak at:** exact arithmetic without a calculation tool, recent facts without search, anything it cannot see, and knowing when it is wrong.
- **Same question, different answers:** the output changes from one try to the next. Ask again if the first answer is poor.
- **Try it:** ask an assistant to explain your own job in five lines. Mark each line as right, wrong or vague. You now know how far to trust it on a subject you know well.
@q
? What does a large language model do when it answers? | It predicts the next piece of text | It copies a page from the internet | It looks the answer up in a database of facts | It asks a human expert and waits for a reply | The model generates text one piece at a time from patterns it learned.
? What is a hallucination? | A confident answer that is false | A slow answer from a busy server | A refusal to answer a question | An answer in the wrong language | The model can invent facts, sources or figures and present them fluently.
? An assistant gives you a court case that supports your argument. What should you do first? | Check that the case exists in a reliable source | Quote it in your report at once, since it supports your argument | Ask the assistant whether it is sure | Add two more cases from the same answer | Invented references are a known failure, and asking the model again proves nothing.
? What is the context window? | All the text the model can take into account at one time | The date on which the training ended | The screen where you type your question | The list of every conversation you have ever had with the tool | Instructions, files and the conversation so far must fit inside it.
? Why may an assistant not know last month's budget speech? | Its training stopped before that date | It is not allowed to discuss money | It only reads French documents | Budget speeches are always too long for it to read | Without a search tool or the document itself, it has nothing newer than its cut-off.
? Who is responsible for an email you wrote with an assistant and then sent? | You are | The company that made the assistant | Your IT department | Nobody, as a machine wrote it | The tool has no responsibility. The sender answers for the message.
? Which task suits an assistant best? | Turning rough meeting notes into a tidy summary | Confirming today's exchange rate from its own memory | Deciding who should be promoted | Certifying that a contract is legal | Restructuring text you supply is a strength. The others need live facts or human judgement.
? You ask the same question twice and get two different answers. What does this show? | Outputs vary from one try to the next | The assistant is broken | One of the two answers must come from a virus | Your account has been shared | Generation has a random element, so a second try can be better or worse.
? What is a token? | A small piece of text, often part of a word | A password that unlocks the assistant for a single day | A paid subscription | A saved conversation | Models read and write in tokens, and limits are counted in them.
? An assistant adds up a long column of figures in its reply with no calculation tool. How should you treat the total? | Check it with a calculator or a spreadsheet | Trust it, as computers do not make sums wrong | Round it to the nearest thousand | Ask for the total in words instead | A language model predicts text and can get arithmetic wrong.

## a2 | Writing a prompt that works | A
Five parts of a good request, and how to improve an answer in two or three turns.
@notes
- **A prompt** is your request. A vague prompt gets a generic answer. Most poor results come from missing context, not from a weak tool.
- **Five parts:** **Role** (who the assistant should be), **Task** (what you want), **Context** (who it is for, what happened, what you already know), **Format** (length, layout, language) and **Limits** (what to leave out, the tone).
- **Example:** "You are an HR officer in a hotel in Flic en Flac. Write a notice to staff about the new shift roster starting on 1 March. Staff are worried about Sunday work. Keep it under 150 words, warm but firm, in English, with the three changes as bullets. Do not mention pay."
- **Give examples:** paste one email you liked and say "same tone as this". Showing works better than describing.
- **Paste the material:** the policy, the figures, the customer's message. The assistant cannot use what it cannot see.
- **Ask for steps:** for analysis, say "explain your reasoning step by step, then give the answer". It makes errors easier to spot.
- **Iterate:** treat the first answer as a draft. Say exactly what to change: "shorter", "less formal", "keep paragraph 2, rewrite the rest".
- **Ask it to ask you:** "Before you write, ask me the questions you need answered."
- **One job per prompt:** a long list of unrelated tasks gives weak results. Split them.
- **Save what works:** keep good prompts in a note, so a task you repeat each week takes seconds.
- **Try it:** take an email you must write today. Write the prompt with the five parts. Then improve the answer in two more turns and compare it with the first.
@q
? Which part of a prompt tells the assistant who the text is for and what has happened? | Context | Format | Role | Limits | Context gives the background that the model cannot guess.
? Your answer is too general. What is the most likely cause? | The prompt lacked context | The assistant is an old version | You typed too slowly | The answer was too long | Vague requests produce generic text.
? Which prompt is best? | Write a 100-word apology to a guest whose room was not ready, warm tone, offer a late check-out | Write an apology | Apology email please, make it good | Write something to a guest about a problem | It gives the task, the length, the situation, the tone and what to offer.
? What is the best way to get the tone you want? | Paste an example you like and ask for the same tone | Type the request in capital letters so it knows you are serious | Ask three times in a row | Use longer words in the prompt | An example shows the model the target directly.
? The first draft is close but too formal. What should you do? | Tell it what to change and keep the rest | Start a new chat and hope the next one is better | Delete it and write from nothing | Accept it, as it cannot be changed | Iterating with precise feedback is faster than starting again.
? Why ask an assistant to explain its reasoning step by step? | You can see where it went wrong | It always makes the answer shorter | It stops all mistakes | It hides the sources | Visible steps let you check the logic.
? What does "format" cover in a prompt? | Length, layout and language of the answer | The history of the company that built the tool | The name of the assistant | The price of the tool | Format tells the model how the output should look.
? You have ten unrelated tasks. What works best? | One prompt for each task | One very long prompt for all ten | The same prompt sent ten times | A prompt with no details | A focused prompt gets a focused answer.
? Which request gets useful questions from the assistant before it writes? | Before you write, ask me what you need to know | Do not ask me anything | Write quickly | Guess the details yourself and do not stop to check with me | Inviting questions fills the gaps in your context.
? Why save prompts that worked? | Repeated tasks become quick and consistent | The assistant forgets how to write | Saved prompts never produce a wrong answer | It is required by law | A tested prompt is a reusable tool.

## a3 | Checking the answer before you use it | A
A routine for catching invented facts, wrong numbers, bias and out-of-date information.
@notes
- **Rule:** an AI answer is a draft from a fast, well-read assistant who sometimes makes things up. **Check in proportion to the risk.**
- **Low risk:** a birthday message, ideas for a team lunch. Read it once. **High risk:** figures in a report, legal points, medical or safety advice, anything sent to a customer or a regulator. Check each fact.
- **Check facts at the source:** open the law, the policy, the supplier's site or the original file. A link in the answer is only useful if you open it and it says what the assistant claims.
- **Numbers:** recalculate in Excel. Check units, currency (Rs, USD, EUR) and dates.
- **Names and quotes:** confirm spelling, titles and that the person really said it.
- **"Are you sure?" is not a check.** The model may simply agree with you, or change a right answer to a wrong one.
- **Ask for sources and for doubt:** "List what you are unsure about" and "quote the exact sentence from the document I gave you".
- **Bias:** models learn from human text and repeat its stereotypes. Watch job adverts, appraisals and anything about people.
- **Local gaps:** answers lean towards the USA and the UK. For Mauritius, check the law (Workers' Rights Act, Data Protection Act), the tax rates, the spelling and the currency.
- **Sycophancy:** assistants tend to agree and praise. Ask "what is wrong with this plan?" instead of "is this good?".
- **Try it:** ask an assistant for the rules on annual leave in Mauritius. Check three of its statements against the Workers' Rights Act or the Ministry of Labour's site. Note what was wrong or missing.
@q
? How much checking does an AI answer need? | As much as the risk of being wrong demands | None, if it reads well | Exactly the same amount for every answer | Only a spelling check | A report figure needs more care than a greeting.
? What is the best way to check a legal point in an answer? | Read the law or an official source | Ask the assistant to confirm it | Ask a second assistant and count votes | Check that the answer sounds formal | Only the source can confirm it. Models can agree with each other and still be wrong.
? Why is "are you sure?" a weak check? | The model may just agree or change a right answer | It makes the model angry | It costs extra money | It deletes the conversation and all your settings | The reply reflects your nudge, not new evidence.
? An answer includes a web link as its source. When does the link help? | When you open it and it supports the claim | Whenever it looks official | Only if it ends in .com | Never, so you should ignore every link it gives | Links can be invented or can say something else.
? An assistant drafts a job advert asking for a "young, energetic salesman". What is the problem? | It repeats age and gender bias | It is too short | It uses English that is too informal | It forgot the salary | Models can reproduce stereotypes found in their training text.
? Why check AI answers about Mauritian rules with extra care? | Answers often reflect other countries' law | Mauritius has no written law | The assistant cannot write about law in English | Local rules change every day | Training text is mostly about larger countries.
? Which request helps you find weak points in your plan? | What could go wrong with this plan? | Is this a good plan? | Say something nice about it | Make the plan sound more confident to my manager | Assistants tend to agree, so ask for criticism directly.
? An answer converts a price and gives no currency. What should you do? | Check the unit and recalculate | Assume it is in rupees | Round it up to the next thousand to be safe | Send it with a smiley | Missing units are a common source of costly errors.
? Which task is low risk? | Ideas for a team lunch | Dosage of a medicine | Figures for the auditors | A reply to a regulator | Nothing serious happens if a lunch idea is poor.
? What does asking "quote the exact sentence from my document" achieve? | It ties the answer to text you can verify | It makes the answer longer only | It translates the document | It hides the document from other users of the tool | You can compare the quote with the document yourself.

## a4 | Privacy, confidentiality and your employer's rules | A
What must never go into a public AI tool, and how to work safely.
@notes
- **The question to ask:** "Would I be allowed to email this to a stranger outside the company?" If not, do not paste it into a public AI tool.
- **Personal data:** anything about an identifiable living person: name, NIC number, phone, address, salary, health, photo. In Mauritius its use is governed by the **Data Protection Act 2017**.
- **Special categories** need the most care: health, ethnic origin, religion, political opinion, trade union membership, biometric data, criminal record.
- **Confidential business data:** prices, customer lists, contracts, unpublished accounts, passwords, source code, board papers.
- **Free and personal accounts** may keep your chats and may use them to train future models, unless you switch that off. **Business versions** usually promise not to train on your data. Know which one you are using.
- **Data leaves the country:** most tools process data on servers abroad. Sending personal data abroad has conditions under the Act.
- **Anonymise:** replace names with "Customer A", remove NIC and account numbers, round or change figures. Ask whether the text could still identify someone.
- **Follow the policy:** use the tools your employer approved. If there is no policy, ask your manager or IT before you use AI on work data.
- **Attachments count:** a spreadsheet or PDF you upload is data you shared, including hidden sheets and comments.
- **If you slip:** tell your manager or data protection officer at once. Fast reporting limits the harm.
- **Try it:** take a real customer complaint. Rewrite it so that no person or company can be identified. Then ask an assistant to draft the reply from the safe version.
@q
? Which question is a good test before pasting text into a public AI tool? | Could I send this to a stranger outside the company? | Is the text shorter than one page, so that it uploads quickly? | Is the text in English? | Did I write this text myself? | If it must not leave the company, it must not go into a public tool.
? Which of these is personal data? | An employee's NIC number | The company's opening hours | A public price list | The weather forecast | It identifies a living person.
? Which law governs the use of personal data in Mauritius? | The Data Protection Act 2017 | The Workers' Rights Act 2019 | The Companies Act 2001 | The Consumer Protection Act | The 2017 Act sets the rules for personal data.
? Which is a special category of personal data? | A medical certificate | A work email address | A job title | An office extension number | Health data has stronger protection.
? What may a free, personal AI account do with your chats? | Keep them and use them to train later models | Nothing at all, as the law forbids every use of them | Send them to your manager | Delete them after one minute | Unless you change the setting, many consumer tools keep and use chats.
? How do you anonymise a customer's letter before using an assistant? | Remove names and numbers that identify the person | Change the font | Translate it into French | Shorten it to one paragraph and keep the signature | Identity comes from names, numbers and details, not from layout.
? Your employer has no AI policy. What should you do before using AI on work files? | Ask your manager or IT | Use any tool you like | Use your personal account quietly | Wait until a colleague is caught | Without a rule, ask. The risk belongs to the employer too.
? You upload a spreadsheet to an assistant. What have you shared? | Everything in the file, including hidden sheets | Only the cells on your screen | Only the file name | Nothing, as uploads are private and deleted at once | The whole file is sent.
? You realise you pasted a client list into a public tool. What now? | Tell your manager or data protection officer at once | Delete the chat and say nothing | Wait to see if anyone notices | Paste a second, false list so that the tool is confused | Fast reporting lets the organisation limit the harm and meet its duties.
? Why does it matter that AI tools run on servers abroad? | Sending personal data abroad has legal conditions | Foreign servers are always slower | The answers arrive in another language | Data held abroad becomes free for anyone to use as they like | Transfers of personal data outside Mauritius are restricted.

## a5 | Writing and email with an assistant | B
Drafting, replying, rewording and translating, while the message stays yours.
@notes
- **Start from your points:** give the assistant the facts and the decision in bullets. Let it build the sentences. Do not ask it to invent the content.
- **Reply to a message:** paste the message (made safe), say who the sender is to you and what you want to happen next.
- **Tone words that work:** "polite and firm", "warm", "neutral", "apologetic without admitting fault". Ask for two versions and choose.
- **Shorten:** "cut this to 80 words and keep the deadline and the amount". Most work emails are too long.
- **Plain English:** "rewrite so a Grade 9 student would understand". Good for notices to customers and staff.
- **Translate:** English, French and Kreol Morisien. Always have a fluent speaker check names, figures and polite forms (*vous*, not *tu*, for a customer).
- **Subject lines and structure:** ask for a subject that states the action, then the answer first, details after, and one clear request at the end.
- **Proofread:** "list the grammar and spelling mistakes, do not rewrite". You learn, and your voice stays.
- **Read before you send:** check names, dates, amounts, attachments and promises. Remove phrases you would never say, such as "I hope this email finds you well".
- **Do not pass off:** if your school or employer asks for your own unaided work, using AI and hiding it is dishonest.
- **Try it:** paste your last long email into an assistant and ask for a version half the length with the request in the first line. Would the reader have preferred it?
@q
? What should you give the assistant before it drafts an email? | The facts and the decision, as bullet points | Only the name of the reader | Nothing at all, so that it can be as creative as possible | A list of long words to use | The content is yours. The assistant shapes it.
? Why ask for two versions in different tones? | You can choose the one that fits the reader | It doubles the price you pay | One of them is always wrong | It hides from the reader that you used AI | Seeing options makes the right tone easier to pick.
? Which instruction makes a notice easier for customers to read? | Rewrite so a Grade 9 student would understand | Use more technical terms | Make every sentence longer | Add three more paragraphs so that nothing is left out | Plain words and short sentences reach more readers.
? A French translation for a customer uses "tu". What is wrong? | The polite form "vous" is expected | French has no word "tu" | Translations for customers should be in Kreol | Nothing, both are the same | A customer is addressed with *vous* in business.
? What should come first in a work email? | The answer or the request | The history of the problem | A long greeting | Your job title | Busy readers need the point at once.
? Which prompt keeps your own writing voice? | List my mistakes, do not rewrite | Rewrite this completely | Make it sound like a lawyer | Replace my words with better ones | You correct the text yourself, so the style stays yours.
? What must you check before sending an AI draft? | Names, dates, amounts and promises | Only the font | Only the length | Nothing, if it sounds right when read aloud | These are the details that cause real trouble when wrong.
? An AI draft promises the customer a refund that you cannot give. Who made the promise if you send it? | You and your employer | The assistant | Nobody | The customer | The sender answers for the message.
? Your course asks for your own unaided work and you hand in AI text as yours. What is this? | Dishonest | Efficient | Normal practice | Required | Hiding AI use where unaided work is required is cheating.
? Which is the best use of an assistant for a long email you wrote? | Cut it to half and put the request first | Add an impressive introduction | Replace every short word | Send it unchanged with an emoji to soften it | Shorter messages with a clear request get faster answers.

## a6 | Meetings, summaries and research | B
Getting to the point of long documents and discussions without losing what matters.
@notes
- **Summaries:** say who the summary is for and what they must decide. "Summarise this 20-page report for the finance manager in 6 bullets: costs, risks, decision needed."
- **Ask for what is missing:** "What does this document not say that a buyer would need to know?"
- **Long documents:** if the file is too long for the context window, the tool may read only part of it. Ask "what is on the last page?" to test.
- **Meeting notes:** turn rough notes or a transcript into *decisions*, *actions with owner and date*, and *open questions*.
- **Recording needs consent:** tell people before you record or transcribe a meeting. A recording holds personal data, and sometimes confidential data.
- **Check actions with people:** the tool may give a task to the wrong person or invent a date. Send minutes for correction.
- **Research with search:** use an assistant that searches the web and shows its sources. Open them. Prefer official sites: government, regulators, the company itself.
- **Compare:** "Put these three quotes in a table: price, delivery time, warranty, payment terms." Then check each cell against the quotes.
- **Learn faster:** "Explain provisional tax as if I were new to accounts, then ask me three questions to test me."
- **Prepare:** ask for likely questions before an interview, a sales call or a presentation.
- **Try it:** take the minutes of your last meeting. Ask an assistant for a table of actions with owner and date. Count the errors you find against the original.
@q
? What makes a summary request stronger? | Saying who it is for and what they must decide | Asking for the longest version the tool can produce | Giving no length at all | Asking for difficult words | The reader and the decision tell the model what to keep.
? How can you test whether the tool read a whole long file? | Ask what is on the last page | Ask it to promise | Check the file size | Upload it twice | If it cannot answer, part of the file was cut off.
? What should minutes drafted by AI contain? | Decisions, actions with owner and date, open questions | Every word that was said | Only the names of those present | The chair's opinion of each person who spoke at the meeting | These are what people need after a meeting.
? What must you do before recording a meeting for AI transcription? | Tell the people and get their agreement | Nothing, as recordings of work meetings are always allowed | Ask only the most senior person | Hide the phone under the table | A recording contains personal data, so people must know.
? AI minutes give a task to the wrong person. What prevents harm? | Sending the minutes to those present for correction | Deleting the minutes | Trusting the tool more next time, since it learns | Making the meeting shorter | People who were there can spot the error.
? Which source should you prefer in research? | An official site such as a regulator's | An anonymous forum post | An advert | A page with no date | Official sources are accountable and kept up to date.
? An assistant builds a table comparing three suppliers' quotes. What must you do? | Check each cell against the quotes | Choose the cheapest at once | Delete the original quotes | Ask it to pick the winner and sign the order | Values can be swapped or invented when text is turned into a table.
? Which prompt turns an assistant into a tutor? | Explain it simply, then ask me three questions | Give me the longest answer you can, with every detail | Write it in capital letters | Use legal language | Testing yourself shows whether you understood.
? What does "What does this document not say?" help you find? | Gaps a reader would need filled | Spelling mistakes | The author's name | The number of pages | Missing information is often the real risk in a proposal.
? Why use an assistant that shows its sources for research? | You can open and judge them | Sources make the answer shorter | Sources are always correct | It is cheaper | Shown sources can be verified, and they still need checking.

## a7 | Spreadsheets, data and documents | B
Formulas, cleaning, analysis and slides, with the checks that keep numbers right.
@notes
- **Formulas:** describe the sheet. "Column A has dates, column C has amounts. Give me an Excel formula for the total of C for March 2027." Then test it on three rows you can add by hand.
- **Explain a formula:** paste a formula you inherited and ask what each part does.
- **Clean data:** ask for steps to split names, remove duplicates, fix dates written as text or trim spaces. Work on a **copy** of the file.
- **Analysis:** tools that run code can read a file and calculate properly. Tools that only "read" a table may guess. Ask "did you calculate this or estimate it?"
- **Ask for the method:** "Show the formula or the steps you used", so you can repeat the result in Excel.
- **Sense check:** does the total look right? Are there negative quantities, dates in the future, a percentage above 100?
- **Charts:** ask which chart fits the message. A line for change over time, bars to compare items, and rarely a pie.
- **Documents and slides:** ask for an outline first, agree it, then fill each part. One idea per slide, a title that states the point.
- **Copilot in Office and Gemini in Workspace** work inside your files with your permissions. They can surface documents you had access to and forgot about, so file permissions matter.
- **Never paste** payroll, customer lists or unpublished accounts into a tool your employer has not approved.
- **Try it:** describe one of your own sheets to an assistant and ask for a formula you need. Test it on three rows. Did it work first time?
@q
? How should you test a formula an assistant wrote? | Try it on a few rows you can work out by hand | Trust it if the cell shows no error message at all | Ask the assistant to test it | Use it on the whole file at once | A formula can run without error and still give the wrong result.
? Before cleaning data with AI-suggested steps, what should you do? | Work on a copy of the file | Delete the original | Share the file with everyone | Turn off saving | A copy lets you go back if a step damages the data.
? Why ask "did you calculate this or estimate it?" | Some tools guess totals instead of computing them | Estimates are always better | It makes the answer polite | Calculations are not allowed in most AI tools at work | Only tools that run code or formulas compute reliably.
? Which is a sense check? | Looking for a percentage above 100 | Changing the colours | Printing the sheet | Renaming the file | Impossible values point to an error in the data or the formula.
? Which chart shows sales month by month over two years? | A line chart | A pie chart | A single number | A word cloud | A line shows change over time.
? What is the best first step when making slides with an assistant? | Ask for an outline and agree it | Ask for 40 finished slides at once | Choose the colours | Add animations | An agreed structure saves rework.
? An assistant built into your office software can find files you forgot you had access to. What does this make important? | Correct file permissions | Longer file names | More folders | Bigger screens | The tool sees what your account can see.
? You inherit a long formula you do not understand. What is a good use of AI? | Ask it to explain each part | Ask it to delete the formula | Hide the column | Copy it to every sheet | Explanation is a strength, and you can verify it in the sheet.
? Why ask the assistant to show its method? | You can repeat the result yourself | It makes the file smaller | It removes the need to check anything | It is faster to read | A visible method can be verified and reused.
? What should a slide title do? | State the point of the slide | Name the topic in one word, such as Sales | Repeat the company name | Stay empty | A title that states the message helps the audience follow.

## a8 | Using AI responsibly at work | C
Honesty about AI use, copyright, over-reliance, and tools that act for you.
@notes
- **Say when it matters:** tell your manager or client that AI helped when they would expect to know, when rules require it, or when the result is mostly the tool's work.
- **Copyright:** do not paste a paid report or a whole book into a tool without the right to do so. AI output may resemble existing work, so check logos, images and long passages before you publish.
- **Images, voice and video:** never create a fake of a real person. Label AI images. For adverts, check that you may use the image commercially.
- **Decisions about people:** hiring, firing, loans and discipline need a human who looks at the facts. AI may assist, not decide. Under the Data Protection Act a person can object to a decision made only by automated means that significantly affects them.
- **Over-reliance:** if you stop checking because the tool is usually right, the rare error will reach the customer. Keep your own skill alive: write without it sometimes.
- **Agents:** newer tools can act for you: browse, send email, change files. Give the least access needed, watch the first runs, and require your approval before anything is sent, paid or deleted.
- **Prompt injection:** a web page or email may contain hidden text that tells the agent to do something harmful. Treat what the tool reads as untrusted.
- **Scams use AI too:** cloned voices and perfect emails. Confirm payment requests through a number you already know.
- **Keep a record** for important work: which tool, what you gave it, what you checked.
- **The test:** would you be comfortable if your customer saw exactly how this was made?
- **Try it:** write five rules for AI use in your own team, on one page. Show them to your manager.
@q
? When should you tell a client that AI helped with the work? | When they would expect to know or the rules require it | Never | Only if they pay extra | Only if the work is poor | Honesty about how work was made protects trust.
? Who should make the final decision to dismiss an employee? | A human who has looked at the facts | The AI tool with the best score in tests | Whoever typed the prompt | Nobody | Decisions that seriously affect people need human judgement.
? What is prompt injection? | Hidden instructions in content the tool reads | A faster way to type prompts | A paid upgrade | A spelling mistake in a prompt that changes its meaning | An attacker plants text that the tool may follow.
? What access should an AI agent have? | The least it needs for the task | Everything it asks for, to save time | Your bank login | Your manager's account | Limited access limits the damage of a mistake or an attack.
? Your "manager" phones with an urgent payment request and the voice sounds right. What do you do? | Call back on a number you already know | Pay at once | Ask the caller to confirm by the same call | Send your bank details | Voices can be cloned. Verify through a known channel.
? Why is over-reliance a risk? | You stop checking and a rare error gets through | The tool becomes slower | Your subscription ends | Colleagues cannot use it at the same time as you | Trust built on "usually right" fails on the exception.
? You want to use an AI image in an advert. What must you check? | That you may use it commercially | That it is in colour | That it is square | That it has many details and bright colours | Licence terms differ between tools and plans.
? Which action is never acceptable? | Creating a fake video of a real person | Labelling an AI image | Summarising a public report for your team | Translating a notice | Deepfakes of real people deceive and harm.
? What should an agent need before it sends an email or makes a payment? | Your approval | Nothing | A faster connection | A longer prompt | Actions that cannot be undone need a human check.
? What is a good test for responsible use? | Would I be comfortable if the customer saw how this was made? | Did it save me an hour, and did nobody complain about the result? | Did anyone complain? | Was the tool free? | If you would hide the method, something is wrong.
`;
