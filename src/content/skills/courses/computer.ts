// Computer and Office Basics. Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
// Written for Windows 11 and Microsoft 365, with the Google equivalents named. Checked January 2027.
export const COMPUTER = `
## a1 | The computer, Windows and getting around | A
What the parts do, and how to work with windows, the mouse and the keyboard.
@notes
- **Hardware** is what you can touch: screen, keyboard, mouse or touchpad, the processor (the brain), memory or *RAM* (working space while programs are open) and storage (where files stay when the power is off).
- **Software** is the programs. The **operating system** (Windows, macOS, Android) runs the computer. **Apps** do the work: Word, Excel, a browser.
- **Start and stop properly:** sign in with your own account. Use Start, Power, *Shut down* or *Restart*. *Sleep* keeps your work open and uses little power. *Lock* (\`Windows+L\`) hides the screen when you leave your desk.
- **The desktop:** the *taskbar* at the bottom shows Start, search and open apps. The *system tray* at the right shows Wi-Fi, sound, battery and the time.
- **Windows:** each app opens in a window. The three buttons at the top right *minimise*, *maximise* and *close*. Drag the title bar to move a window. \`Alt+Tab\` switches between open windows.
- **Mouse:** *click* to select, *double-click* to open, *right-click* for a menu of actions, *drag* to move. On a touchpad, tap with two fingers to right-click.
- **Keys to know:** \`Enter\` confirm, \`Esc\` cancel, \`Tab\` next field, \`Backspace\` delete to the left, \`Delete\` delete to the right, \`Shift\` for capitals, \`Caps Lock\` stays in capitals.
- **Shortcuts that save hours:** \`Ctrl+C\` copy, \`Ctrl+X\` cut, \`Ctrl+V\` paste, \`Ctrl+Z\` undo, \`Ctrl+S\` save, \`Ctrl+A\` select all, \`Ctrl+F\` find, \`Ctrl+P\` print.
- **Search:** press the Windows key and type the name of an app, a file or a setting.
- **When something freezes:** wait a moment, then close the app. \`Ctrl+Shift+Esc\` opens Task Manager to end a program that will not close. Restarting fixes many problems.
- **Try it:** open two apps, switch between them with Alt+Tab, copy a sentence from one to the other, then lock the screen and sign in again.
@q
? What does RAM do? | Holds the programs and data in use right now | Keeps files stored safely for years when the power is off | Connects the computer to the internet | Prints documents | Memory is working space. It is emptied when the computer is switched off.
? Which is an operating system? | Windows | Word | Google Chrome | Excel | The operating system runs the machine and the apps.
? Which shortcut locks the screen when you leave your desk? | Windows+L | Ctrl+S | Alt+F4 | Ctrl+P | Locking hides your work until you sign in again.
? What does right-clicking usually do? | Opens a menu of actions for the item | Opens the item at once | Deletes the item at once without asking you to confirm | Switches the computer off | The menu depends on what you clicked.
? Which shortcut undoes your last action? | Ctrl+Z | Ctrl+V | Ctrl+A | Ctrl+F | Undo is the safety net for most mistakes.
? Which shortcut switches between open windows? | Alt+Tab | Ctrl+C | Shift+Enter | Esc | Hold Alt and press Tab to move through them.
? What is the difference between Sleep and Shut down? | Sleep keeps your work open and uses little power | Sleep deletes unsaved files in order to save battery power | Shut down keeps every app open overnight | There is none | After Shut down the computer starts fresh.
? A program has frozen and will not close. What can you open to end it? | Task Manager | The Recycle Bin | The calculator | The printer queue | Ctrl+Shift+Esc opens it.
? What is the quickest way to find an app or a setting? | Press the Windows key and type its name | Look through every folder on the disk, one after the other | Restart the computer twice | Ask for a new computer | Search finds apps, files and settings.
? Which key removes the character to the left of the cursor? | Backspace | Caps Lock | Tab | Esc | Delete removes the character to the right.

## a2 | Files, folders and the cloud | A
Saving work where you and your colleagues can find it again.
@notes
- **A file** is one piece of work: a letter, a photo, a spreadsheet. **A folder** holds files and other folders.
- **File Explorer** (\`Windows+E\`) shows your folders: Documents, Downloads, Pictures, Desktop, and drives such as C: and any USB stick.
- **Extensions** show the type: .docx Word, .xlsx Excel, .pptx PowerPoint, .pdf a fixed document, .jpg and .png pictures, .zip a compressed bundle, .exe a program (be careful with these).
- **Name files clearly:** what it is, for whom, and the date as year-month-day. \`Quotation-Hotel-Belle-Mare-2027-03-15.docx\` can be found and sorted. \`Document1 final FINAL.docx\` cannot.
- **Folder structure:** a few top folders by client, project or year, and no more than three or four levels deep.
- **Save or Save As:** *Save* (\`Ctrl+S\`) updates the same file. *Save As* makes a new copy with a new name or place.
- **Move, copy, rename, delete:** drag or use cut and paste to move. \`F2\` renames. Deleted files go to the **Recycle Bin** and can be restored until it is emptied. Files deleted from a USB stick or a network drive may not go there.
- **Cloud storage** (OneDrive, Google Drive, SharePoint) keeps files on the provider's servers and syncs them to your devices. You can open them from any device, share a link, and recover earlier versions.
- **Sync icons in OneDrive:** a green tick means the file is on this computer and in the cloud. A cloud icon means online only. Arrows mean syncing.
- **Backup rule 3-2-1:** three copies, on two kinds of storage, one away from the office. A USB stick in the same bag is not a backup.
- **Zip:** right-click, Compress to ZIP file, to send many files as one.
- **Try it:** create a folder for a project with three sub-folders. Save a file into it with a proper name, rename it, delete it and restore it from the Recycle Bin.
@q
? Which program shows your folders and drives in Windows? | File Explorer | Task Manager | Paint | Control Panel's sound settings | Windows+E opens it.
? Which file name is best? | Quotation-Hotel-Belle-Mare-2027-03-15.docx | Document1 final FINAL really final version 3.docx | new.docx | asdf (2) copy.docx | It says what, for whom and when, and it sorts by date.
? What does Save As do? | Creates a copy with a new name or place | Updates the same file silently, in the same place | Deletes the earlier version for good | Prints the file | Use it to keep the original unchanged.
? Where does a file deleted from your Documents folder go first? | The Recycle Bin | Nowhere, it is gone at once | The Downloads folder | The cloud provider's head office | It can be restored until the bin is emptied.
? What kind of file is .pdf? | A fixed document that looks the same everywhere | A spreadsheet with formulas that the reader is meant to edit | A program that installs software | A compressed bundle of folders | PDFs are for reading, printing and sending final versions.
? Which extension deserves the most caution in an email attachment? | .exe | .jpg | .pdf | .png | An .exe file is a program and can install malware.
? What is an advantage of cloud storage? | Files open from any device and earlier versions can be recovered | Files can never be shared | It works only without internet | It removes the need for passwords | The provider keeps the files and a history of changes.
? What does the 3-2-1 rule ask for? | Three copies, two kinds of storage, one off site | Three passwords, two users and one computer in each office | Three folders, two files, one name | Three USB sticks in one drawer | A fire or theft should not take every copy.
? In OneDrive, what does a cloud icon beside a file mean? | It is online only | It is infected | It was deleted | It is shared with everyone | The file downloads when you open it.
? What does zipping files do? | Packs them into one compressed file | Encrypts them so nobody can ever open them | Prints them on one page | Converts them to PDF | A zip is easier to send than many separate files.

## a3 | Word: documents that look professional | A
Typing, formatting with styles, and laying out a letter or report.
@notes
- **Type first, format after.** Let the text wrap at the end of a line by itself. Press \`Enter\` only to start a new paragraph.
- **Select** before you format: double-click a word, triple-click a paragraph, \`Ctrl+A\` for everything.
- **Basic formatting:** font and size, **bold** (\`Ctrl+B\`), *italic* (\`Ctrl+I\`), alignment (left, centre, right, justified), line spacing and bullets or numbering.
- **Do not line things up with spaces.** Use tabs, indents or a table. Do not press Enter many times to reach a new page. Use \`Ctrl+Enter\` for a page break.
- **Styles** (Home tab): mark headings as *Heading 1*, *Heading 2* and body text as *Normal*. The document looks consistent, you can change every heading at once, and Word can build a table of contents.
- **Tables** (Insert tab) organise information in rows and columns, such as a price list.
- **Pictures:** Insert, Pictures. Set *Wrap Text* to control how text flows around an image.
- **Header and footer:** double-click the top or bottom margin to add a logo, the document title or page numbers (Insert, Page Number).
- **Check it:** the red underline marks spelling and the blue marks grammar. Set the proofing language (English UK or French). Read the text yourself as well. *Read Aloud* on the Review tab helps you hear mistakes.
- **Track Changes** (Review tab) shows every edit so a colleague can accept or reject it. *Comments* ask questions without changing the text.
- **Templates:** start letters and reports from the company template so that fonts, logo and margins are right.
- **Save as PDF** (File, Save As or Export) when you send a final document outside.
- **Try it:** write a one-page letter to a customer. Use a heading style, a bulleted list and a small table. Add page numbers and save it as PDF.
@q
? When should you press Enter while typing a paragraph? | Only to start a new paragraph | At the end of every line, as on a typewriter | After every sentence | Never | Word wraps lines by itself.
? How do you start a new page properly? | Insert a page break with Ctrl+Enter | Press Enter until the cursor reaches the next page | Add spaces to the end of the line | Shrink the font | A page break stays in place when the text above changes.
? What is the main benefit of heading styles? | Consistent headings and an automatic table of contents | Larger files that print more slowly and use more coloured ink | Text that cannot be edited afterwards | Pictures that stay in colour | Change the style once and every heading follows.
? Which shortcut makes selected text bold? | Ctrl+B | Ctrl+D | Ctrl+N | Ctrl+W | Ctrl+I is italic and Ctrl+U is underline.
? What is wrong with lining up columns by typing spaces? | They shift when the font or text changes | Spaces cannot be printed | Word deletes extra spaces when the file is saved | Nothing | Tabs, indents or a table keep alignment stable.
? What does Track Changes do? | Shows each edit so it can be accepted or rejected | Saves the file every minute to the cloud and emails a copy | Counts the words in the text | Locks the file with a password | It is how several people revise one document.
? Where do page numbers normally go? | In the header or footer | In the first paragraph of each page | In a text box on page one only | In the file name | Header and footer content repeats on every page.
? A red wavy line appears under a word. What does it indicate? | A possible spelling mistake | A hyperlink | A tracked change | A comment from a colleague who reviewed it | Right-click to see suggestions.
? Why set the proofing language? | So the spelling checker uses the right dictionary | So the whole text is translated into that language when it is saved | So the font changes | So the page turns sideways | English text checked as French would be marked wrong.
? Why send a final document as PDF? | It looks the same on any device and is not easily changed | It can be freely edited by anyone who opens it, on any kind of device | It is always smaller than an email | It hides the sender's name | PDF fixes the layout.

## a4 | Spreadsheet basics in Excel | A
Entering data, simple formulas and a tidy table.
@notes
- **A spreadsheet** is a grid of *cells* in *rows* (numbers) and *columns* (letters). Cell B3 is column B, row 3. A file is a *workbook* and holds *sheets*.
- **Use it for** lists, budgets, stock, timesheets and anything with numbers to add up.
- **Enter data:** click a cell, type, press \`Enter\` (down) or \`Tab\` (right). Put headings in row 1 and one item on each row.
- **Numbers and text:** type amounts as plain numbers (2500), then format them as currency. Numbers align to the right, text to the left.
- **Formulas** start with \`=\`. \`=B2+B3\` adds two cells. \`=B2*C2\` multiplies. The answer changes when the cells change.
- **SUM:** \`=SUM(B2:B10)\` adds everything from B2 to B10. The AutoSum button writes it for you.
- **Other useful functions:** \`=AVERAGE(B2:B10)\`, \`=MAX(B2:B10)\`, \`=MIN(B2:B10)\`, \`=COUNT(B2:B10)\`.
- **Copy a formula down** by dragging the small square at the corner of the cell. The references move with it.
- **Format:** make headings bold, widen columns by double-clicking the border between column letters, add borders, and format dates and money.
- **Sort and filter** (Data tab): sort A to Z or largest to smallest. Filter to see only some rows. Select one cell in the table, not one column.
- **Print:** check File, Print, and choose *Fit Sheet on One Page* if the table is slightly too wide.
- **Try it:** make a small monthly budget: items in column A, amounts in column B, a total with SUM, and the average. Make the headings bold and format the amounts as Rs.
@q
? Which cell is in column D, row 5? | D5 | 5D | R5 | D:5 | The column letter comes first, then the row number.
? What must every formula start with? | = | + | # | @ | The equals sign tells Excel to calculate.
? What does =SUM(B2:B10) do? | Adds the cells from B2 to B10 | Adds only B2 and B10 | Counts the cells from B2 to B10 | Multiplies B2 by B10 | The colon means the whole range.
? Which formula multiplies the quantity in B2 by the price in C2? | =B2*C2 | =B2xC2 | B2*C2 | =B2+C2 | The star is the multiplication sign.
? How should you enter an amount of Rs 2,500? | Type 2500 and apply a currency format | Type Rs 2,500 in full, with the comma | Type 2500 rupees | Type it in words | A typed unit turns the number into text.
? What happens to a formula's result when a cell it uses is changed? | It updates automatically | It stays the same until the file is closed | It becomes text | It is deleted | That is the point of using cell references.
? How do you quickly widen a column to fit its content? | Double-click the border between the column letters | Type spaces into the heading until the column looks wide enough | Delete the longest entry | Reduce the zoom | Excel sets the width to the longest item.
? What does a filter do? | Shows only the rows you choose | Deletes the rows you do not choose | Adds up a column | Changes the font of the headings | Hidden rows return when the filter is cleared.
? Which function finds the largest number in a range? | MAX | SUM | COUNT | MIN | MIN finds the smallest.
? Before sorting a table, what should you select? | One cell inside the table | One column only | The heading row only | An empty cell far from the table | Selecting one column risks sorting it apart from the rest of each row.

## a5 | PowerPoint: clear slides | A
Building a short presentation that supports what you say.
@notes
- **Slides support the speaker.** They are not the script. If the audience can read everything, they stop listening.
- **Plan first:** who is the audience, what should they know or decide at the end, and what are the three main points?
- **Structure:** a title slide, an agenda or the question, one slide for each point, a summary and the next steps.
- **One idea on each slide,** with a heading that states the message: "Sales rose 12% in the north" rather than "Sales".
- **Less text:** a few short lines, large enough to read from the back (24 points or more). Prefer a picture, a chart or a number.
- **Layouts:** choose a layout (Home, Layout) instead of dragging text boxes around. Titles and content then line up on every slide.
- **Design:** use the company template or one simple theme, two fonts at most and strong contrast between text and background.
- **Pictures and charts:** use good images you have the right to use. Keep charts simple and label them.
- **Animations and transitions:** use few or none. Movement should help understanding, not decorate.
- **Speaker notes** (under the slide) hold what you will say. *Presenter View* shows them to you while the audience sees the slide.
- **Present:** \`F5\` starts from the beginning, \`Shift+F5\` from the current slide, arrows move, \`Esc\` ends. Rehearse aloud and time yourself.
- **Share:** save a PDF for handouts. Check the file opens on the room's computer before the meeting.
- **Try it:** make five slides presenting your job or business to a new colleague: title, three points, next steps. Put your script in the notes.
@q
? What are slides for? | Supporting what the speaker says | Showing the full script for the audience to read | Replacing the speaker altogether | Filling the time allowed | People cannot read and listen well at the same time.
? Which slide heading is best? | Sales rose 12% in the north | Sales | Slide 4 | Some figures for you to look at | A heading should state the message of the slide.
? What is a sensible minimum size for slide text? | 24 points | 8 points | 10 points | 12 points | The back of the room must be able to read it.
? Where do you keep what you plan to say? | In the speaker notes | In small print at the bottom of each slide | In the file name | In the slide transitions | Presenter View shows the notes to you only.
? Which key starts the slide show from the beginning? | F5 | F1 | Esc | Ctrl+S | Shift+F5 starts from the current slide.
? How many ideas should one slide carry? | One | At least five | As many as fit in small text | None | A single idea is remembered.
? Why use slide layouts instead of free text boxes? | Titles and content line up on every slide | Layouts make the file impossible for others to edit | Text boxes cannot hold text | Layouts add animations | Consistency looks professional and saves time.
? How should animations be used? | Sparingly, when they help understanding | On every line of every slide | Never, on any slide, whatever the subject | Only with sound effects | Movement distracts unless it serves the message.
? What should you do before presenting in an unfamiliar room? | Check that the file opens on its computer | Add ten more slides in case there is time left | Remove the title slide | Change the theme | Fonts, versions and connections can fail.
? What should come first when preparing a presentation? | Deciding the audience and the main points | Choosing colours | Adding transitions | Looking for clip art and a colourful theme | Content and purpose come before design.

## a6 | Email and calendar like a professional | A
Writing clear emails and managing your inbox and meetings.
@notes
- **Addressing:** *To* for people who must act, *Cc* for people who should know, *Bcc* hides recipients from each other (use it for a message to many outside people).
- **Subject line:** specific and useful. "Quotation 245: approval needed by Friday" is better than "Hello" or an empty subject.
- **Structure:** greeting, the point or request in the first two lines, the details, what you need and by when, a polite close and your signature.
- **Tone:** polite, plain and short. No capitals for whole sentences. Read it once as the receiver before sending.
- **Reply or Reply All:** use *Reply All* only when everyone needs your answer. *Forward* sends the message on, so check what is in the thread below before you forward it.
- **Attachments:** mention them in the text, check they are attached and are the right version. For large files, share a link from OneDrive or Google Drive.
- **Signature:** name, job title, company, phone. Set it once in the settings.
- **Manage the inbox:** for each message decide to delete, do (if it takes two minutes), delegate, or defer (flag it or add it to your tasks). Use folders or labels, and search to find old messages.
- **Out of office:** set an automatic reply when you are away, with the return date and who to contact.
- **Calendar:** put meetings and deadlines in it. To invite people, create a meeting with a clear title, time, place or link, and an agenda. Check their availability with the scheduling assistant. Accept or decline invitations promptly.
- **Be careful:** check the address before sending, especially with auto-complete. Do not open unexpected attachments or links.
- **Try it:** write an email asking a supplier for a quotation, with a clear subject and deadline. Then create a calendar reminder to follow up.
@q
? Who should be in the Cc field? | People who should know but need not act | The person who must do the task | People whose address must stay hidden from all the others | Nobody, ever | To is for action. Cc is for information.
? What does Bcc do? | Hides those recipients from the others | Marks the message as urgent | Sends a copy to your manager automatically | Delays the message by a day | Use it for a message to many outside people.
? Which subject line is best? | Quotation 245: approval needed by Friday | Hello | URGENT!!!!! | (no subject) | It names the matter, the action and the deadline.
? Where should the main request of an email appear? | In the first two lines | In the last paragraph | In the signature | Only in the attachment | Readers decide quickly whether and how to act.
? When is Reply All appropriate? | When everyone on the message needs your answer | Whenever you only want to say thank you to the sender | Always, to be safe | Never | Unneeded replies fill inboxes.
? What should you check before forwarding a message? | What is in the thread below | The sender's age | The size of your screen | Nothing | Earlier messages may hold information not meant for the new reader.
? How should you send a very large file? | Share a link from cloud storage | Split it into fifty emails | Send it five times to be sure | Print it and post it | Links avoid size limits and keep one version.
? What should an out-of-office reply state? | Your return date and who to contact | Your holiday address and flight times | Your password for emergencies | Nothing specific | Senders then know what to do.
? What makes a good meeting invitation? | A clear title, time, place or link, and an agenda | A title such as Meeting with no details | A time chosen without checking whether anyone is available that day | An attachment only | People can prepare and decide whether to attend.
? An email takes two minutes to answer. What is the sensible rule? | Do it now | Flag it for next month | Forward it to everyone | Print it | Small tasks handled at once do not pile up.

## a7 | The internet, browsers and searching well | A
Finding reliable information and using web services safely.
@notes
- **The internet** links computers worldwide. The **web** is the pages you see in a **browser** such as Chrome, Edge, Firefox or Safari.
- **Address bar:** type a web address (URL) such as \`https://www.mra.mu\`, or words to search. The part before the first single slash is the site's name: read it to know where you really are.
- **https and the padlock** mean the connection is encrypted. They do not prove that the site is honest.
- **Tabs** keep several pages open. \`Ctrl+T\` new tab, \`Ctrl+W\` close tab, \`Ctrl+Shift+T\` reopen a closed tab. **Bookmarks** save pages you use often.
- **Searching:** use a few precise words. Put a phrase in "quotation marks" for an exact match. Add \`site:govmu.org\` to search one site. Add a year for recent results.
- **Judge a source:** who published it, when, and why? Prefer official sites (government, regulators, the organisation itself) for rules and figures. Check a second source for anything important.
- **Adverts** often appear above the real results and are marked Sponsored.
- **Downloads** go to the Downloads folder. Download software only from the maker's site or the official store.
- **Forms and payments:** enter personal or card details only on sites you reached yourself, with https, that you trust.
- **Cookies and history:** the browser remembers sites and sign-ins. On a shared computer, use a private window and sign out when you finish.
- **Keep the browser updated,** and add extensions only from the official store, and only when needed.
- **Online services in Mauritius:** MRA e-services for tax, MauPass for government services, and internet banking. Use their official addresses, not links in messages.
- **Try it:** search for the current public holidays on an official Mauritian site using the site: operator. Bookmark the page.
@q
? What is a browser? | A program for viewing web pages | A company that runs a search engine | A type of internet cable | A folder for downloads | Chrome, Edge, Firefox and Safari are browsers.
? What does https with a padlock tell you? | The connection is encrypted | The site is honest and approved by the government | The site has no adverts | The page will load quickly | Fraudulent sites can use https too.
? How do you search for an exact phrase? | Put it in quotation marks | Type it in capitals | Add a question mark | Type it twice | Quotation marks ask for those words in that order.
? What does adding site:govmu.org to a search do? | Limits results to that site | Blocks that site | Translates the results | Opens the home page of that site | It is useful for official information.
? Which source is best for a tax rule? | The tax authority's official site | An anonymous post on a discussion forum | An advert | A shared image with no date | Go to the body responsible for the rule.
? Where should you download software from? | The maker's site or the official store | Any site that offers it free | A link in an unexpected email | A pop-up that says your computer has a virus | Unofficial downloads often carry malware.
? What should you do after using your email on a shared computer? | Sign out | Leave the tab open for the next person | Save the password in the browser | Restart the monitor | Otherwise the next user can read your account.
? Which shortcut reopens a tab you closed by mistake? | Ctrl+Shift+T | Ctrl+P | Alt+F4 | Ctrl+S | It restores the last closed tab.
? How can you tell which site you are really on? | Read the name in the address bar before the first single slash | Look at the logo and the colours at the top of the page, since they cannot be copied | Check the colour of the background | Count the adverts | Logos are easily copied. The address is what counts.
? What are results marked Sponsored? | Adverts | The most reliable pages | Government pages | Pages with no cookies | Advertisers pay to appear there.

## a8 | Staying safe, video calls and working together | A
Passwords, updates, online meetings and shared documents.
@notes
- **Passwords:** long and different for each account. A passphrase of four unrelated words is strong and easier to remember. Never share your password, even with IT.
- **A password manager** remembers them for you. **Two-step verification** (a code or an app prompt as well as the password) stops most account theft. Turn it on for email and banking first.
- **Phishing:** a message that pretends to be from a bank, a courier or your boss to make you click, pay or give a password. Signs: urgency, an odd sender address, a link that does not match, an unexpected attachment. When in doubt, contact the sender by another route.
- **Updates:** install Windows and app updates. They fix security holes. Keep the built-in antivirus (Windows Security) on.
- **USB sticks** found or given by strangers can carry malware. Do not plug them in.
- **Public Wi-Fi:** avoid banking and confidential work, or use your phone's hotspot.
- **Video calls** (Teams, Zoom, Google Meet): test sound and camera first, join a few minutes early, mute when not speaking, look at the camera, keep a plain background and light on your face. Use *Share screen* to show one window, and close private items first.
- **Chat and channels:** keep work conversations in the team's tool, write clearly, and do not post confidential data in large groups.
- **Co-authoring:** several people can edit one Word, Excel or Google document at the same time from a shared link. Set the link to *view* or *edit* and to named people where it matters. *Version history* restores an earlier state.
- **Printing and scanning:** choose the right printer, preview first, print double-sided, and collect confidential pages at once. A phone can scan to PDF.
- **Ask for help well:** say what you were doing, what you expected, what happened, and send a screenshot (\`Windows+Shift+S\`).
- **Try it:** turn on two-step verification for your email. Take a screenshot of one window and paste it into an email to yourself.
@q
? Which password is strongest? | A long passphrase of unrelated words, used for one account | Your name and year of birth | The word password with a capital letter | One short password that you reuse on every site so you never forget it | Length and uniqueness matter most.
? What does two-step verification add? | A second proof, such as a code, as well as the password | A second password, which should be the same as the first so you remember | A longer user name | A faster sign-in | A stolen password alone is then not enough.
? An email from "your bank" asks you to confirm your password through a link. What should you do? | Do not click, and contact the bank by its official number | Click and enter the password quickly, before the account is blocked | Reply with your card number | Forward it to all your contacts | This is the classic phishing pattern.
? Why install updates promptly? | They fix security holes | They make the screen brighter | They delete old files | They are required to print | Attackers use known weaknesses in old versions.
? You find a USB stick in the car park. What should you do? | Not plug it into your computer | Plug it in to look for the owner's name | Copy its files to the server | Format your own disk | Unknown USB devices are a common way to spread malware.
? What should you do when you are not speaking in a video call? | Mute your microphone | Turn the volume to maximum | Share your whole screen | Leave and rejoin | Background noise disturbs everyone.
? What should you do before sharing your screen? | Close private windows and share only what is needed | Open your email inbox | Turn off the microphone for the rest of the meeting | Maximise every window | Notifications and other windows can reveal confidential things.
? What does version history in a shared document allow? | Restoring an earlier state | Seeing colleagues' passwords | Printing without a printer | Deleting the document for everyone | It protects against mistakes in shared work.
? Which detail helps IT most when you report a problem? | What you did, what happened, and a screenshot | Only the words "it does not work", sent as many times as needed | The colour of the computer | Your opinion of the software | Clear facts lead to a quick fix.
? What is wise on public Wi-Fi? | Avoid banking and confidential work | Share your files with nearby devices | Turn off two-step verification | Save passwords in the browser of a shared computer | Others on the network may be able to observe or imitate it.
`;
