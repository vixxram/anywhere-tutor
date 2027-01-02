// Python for Beginners. Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
// Python 3. Code in the notes is inline; no line of this file may start with a hash sign (it would be read as a heading).
export const PYTHON = `
## a1 | Your first program: values, variables and print | A
Running Python, storing values in variables and showing results.
@notes
- **Python** is a programming language that reads almost like English. It is used for automating office tasks, analysing data, building websites and AI. It is free.
- **Install and run:** download Python 3 from python.org, or use an online notebook such as Google Colab with nothing to install. Write code in a file ending in .py and run it, or type into the interactive prompt.
- **A program** is a list of instructions run from top to bottom, one line at a time.
- **print** shows something on the screen: \`print("Hello, Mauritius")\`. Text goes inside quotation marks.
- **A variable** is a name for a value: \`price = 250\`. The single \`=\` means "store the value on the right in the name on the left". It is not a question.
- **Names:** use lowercase words joined by underscores (\`unit_price\`). Names cannot start with a digit or contain spaces. \`Total\` and \`total\` are different names.
- **Basic types:** *int* (whole number, \`12\`), *float* (decimal number, \`12.5\`), *str* (text, \`"Curepipe"\`) and *bool* (\`True\` or \`False\`). \`type(x)\` tells you which.
- **Arithmetic:** \`+\`, \`-\`, \`*\`, \`/\` (division, always gives a float), \`//\` (whole-number division), \`%\` (remainder) and \`**\` (power). Brackets first, as in school.
- **Comments** start with the hash sign and are ignored by Python. Use them to explain *why*.
- **Errors are normal.** Read the last line of the message: it names the kind of error (\`NameError\`, \`SyntaxError\`, \`TypeError\`) and the line number.
- **Try it:** store a quantity and a unit price in two variables, calculate the total and the total with 15% VAT, and print both.
@q
? What does print("Hello") do? | Shows Hello on the screen | Sends Hello to the printer in the office | Stores Hello in a variable named print | Checks the spelling of Hello | print displays a value as output.
? What does the line price = 250 mean? | Store 250 under the name price | Ask whether price equals 250 | Print the number 250 on the screen | Delete the variable price | A single equals sign assigns a value.
? Which is a valid variable name? | unit_price | 2nd_price | unit price | unit-price | Names use letters, digits and underscores, and cannot start with a digit.
? What type is the value 12.5? | float | int | str | complex | A number with a decimal point is a float.
? What does 7 // 2 give? | 3 | 3.5 | 1 | 14 | The double slash is whole-number division.
? What is the remainder given by 7 % 2? | 1 | 3 | 3.5 | 0 | The percent sign gives the remainder after division.
? What does 2 ** 3 give? | 8 | 6 | 5 | 23 | Two stars mean "to the power of".
? How does a comment start? | With the hash sign | With two slashes, as in some other languages | With the word comment | With a quotation mark at each end of the line | Python ignores the rest of the line after the hash sign.
? You type print(totl) but the variable is named total. Which error appears? | NameError | SyntaxError | ZeroDivisionError | TypeError | Python does not know the name totl.
? What type does 10 / 2 produce? | float | int | str | Fraction | Single-slash division always returns a float: 5.0.

## a2 | Text, input and converting types | A
Working with strings, asking the user a question and changing one type into another.
@notes
- **A string** is text in single or double quotes: \`"Port Louis"\` or \`'Port Louis'\`.
- **Join strings** with \`+\`: \`"Rose" + " " + "Hill"\`. Repeat with \`*\`: \`"-" * 20\`.
- **f-strings** put values into text. Write an f before the quotes and the variable in curly brackets: \`f"Total: Rs {total}"\`. Add a format after a colon: \`{total:.2f}\` shows 2 decimals and \`{total:,}\` adds thousands separators.
- **Length:** \`len("Moka")\` is 4.
- **Index:** characters are numbered from **0**. \`name[0]\` is the first, \`name[-1]\` the last.
- **Slice:** \`name[0:3]\` gives characters 0, 1 and 2. The end position is not included.
- **Useful methods:** \`.upper()\`, \`.lower()\`, \`.title()\`, \`.strip()\` (removes spaces at both ends), \`.replace("a", "b")\`, \`.split(",")\` (cuts into a list) and \`.startswith("Rs")\`.
- **Strings cannot be changed in place.** A method returns a *new* string: \`name = name.strip()\`.
- **input** asks the user and always returns a string: \`age = input("Your age? ")\`.
- **Convert types:** \`int("42")\` gives 42, \`float("3.5")\` gives 3.5, \`str(42)\` gives \`"42"\`. \`int("abc")\` raises a \`ValueError\`.
- **A classic bug:** \`"5" + "5"\` is \`"55"\`, not 10. Convert before you calculate. And \`"Rs " + 50\` is a \`TypeError\`: use an f-string or \`str(50)\`.
- **in** tests membership: \`"@" in email\` is True or False.
- **Try it:** ask for the user's name and year of birth, then print a sentence with their name in capitals and their age this year.
@q
? What is the index of the first character of a string? | 0 | 1 | -1 | It depends on the length | Python counts positions from zero.
? What does len("Moka") return? | 4 | 3 | 5 | "Moka" | len counts the characters.
? What does "5" + "5" give? | "55" | 10 | 25 | An error | Plus joins two strings.
? What does input() always return? | A string | An int | A float | A list of characters | Convert it with int() or float() before calculating.
? Which line correctly puts the variable total into a sentence? | f"Total: {total}" | "Total: {total}" | "Total: " + total, where total is a number | f"Total: (total)" | The f before the quotes turns the curly brackets into placeholders.
? What does "Mahebourg"[0:3] give? | "Mah" | "Mahe" | "ahe" | "M" | The slice runs from position 0 up to, but not including, position 3.
? What does "  hello ".strip() return? | "hello" | "  hello " | "h e l l o" | "hel lo" | strip removes spaces from both ends.
? What happens with int("abc")? | A ValueError | It returns 0 | It returns "abc" | It returns 3 | The text cannot be read as a whole number.
? What does "a,b,c".split(",") return? | A list of three strings | One string without commas | The number 3 | An error | split cuts the string at each comma.
? What does "@" in "info@example.com" evaluate to? | True | False | "@" | 4 | The in operator tests whether one string appears inside another.

## a3 | Decisions with if, elif and else | A
Making a program choose what to do.
@notes
- **Comparisons** give True or False: \`==\` equal, \`!=\` not equal, \`>\`, \`<\`, \`>=\`, \`<=\`.
- **\`==\` compares, \`=\` assigns.** Mixing them up is the most common beginner error.
- **if** runs a block only when the condition is True. The line ends with a colon and the block is **indented** by four spaces.
- **Indentation is the structure.** Python uses it to know which lines belong to the if. Wrong indentation gives an \`IndentationError\` or, worse, a program that runs wrongly.
- **else** runs when the condition is False. **elif** ("else if") tests another condition. Python checks from the top and runs the *first* branch that is True, then skips the rest.
- **Example in words:** if marks >= 70, grade is A. elif marks >= 50, grade is B. else, grade is F. A mark of 85 gets A only, because the first true branch wins.
- **Combine conditions:** \`and\` (both true), \`or\` (at least one true), \`not\` (reverses).
- **Ranges read naturally:** \`18 <= age < 65\`.
- **Truthiness:** empty values (\`0\`, \`""\`, an empty list, \`None\`) count as False. \`if name:\` means "if name is not empty".
- **Nested if:** an if inside another if. Keep nesting shallow. Often \`and\` is clearer.
- **Test the edges:** if the rule says "50 or more", test 49, 50 and 51.
- **Try it:** ask for a total. Print "Free delivery" if it is Rs 2,000 or more, otherwise print how many rupees are missing.
@q
? Which operator tests whether two values are equal? | == | = | != | := | A single equals sign assigns. Two compare.
? What must come at the end of the line that starts an if block? | A colon | A semicolon | A full stop | Nothing | The colon introduces the indented block.
? How does Python know which lines belong to an if? | By their indentation | By curly brackets around them | By the word end after them | By blank lines before and after | Indentation defines blocks.
? marks is 85. if marks >= 70 gives "A", elif marks >= 50 gives "B", else gives "F". What is the grade? | A | B | A and then B | F | Only the first true branch runs.
? What does the condition (x > 5 and x < 10) need to be True? | Both parts true | At least one part true | Neither part true | x equal to 5 or 10 | and requires every condition to hold.
? What does not True give? | False | True | None | "not True" | not reverses a boolean.
? What does if name: test when name is a string? | That it is not empty | That it is spelt correctly | That it equals "name" | That it starts with a capital | An empty string counts as False.
? When does the else branch run? | When no earlier condition was True | Always, after the if | Only when the if condition above it was True | Never | It is the fallback.
? A rule says "free delivery for 2,000 or more". Which test values check the edge? | 1,999, 2,000 and 2,001 | 10, 20 and 30, far below the limit | Only 5,000 | Only 0 | Errors hide at the boundary.
? What does x != 3 mean? | x is not equal to 3 | x is equal to 3 | x is at least 3 | x is assigned the value 3 | The exclamation mark with equals means "not equal".

## a4 | Lists and loops | A
Keeping many values together and doing something for each of them.
@notes
- **A list** holds several values in order, in square brackets: \`prices = [120, 85, 300]\`.
- **Index and slice** like strings: \`prices[0]\` is 120, \`prices[-1]\` is 300.
- **Change a list:** \`prices[1] = 90\`, \`prices.append(45)\` adds at the end, \`prices.remove(300)\` removes a value, \`prices.pop()\` removes and returns the last.
- **Useful functions:** \`len(prices)\`, \`sum(prices)\`, \`min(prices)\`, \`max(prices)\`, \`sorted(prices)\` (a new sorted list).
- **for loop:** "for each item in the list, do this". \`for p in prices:\` followed by an indented block. The name \`p\` takes each value in turn.
- **range:** \`range(5)\` gives 0, 1, 2, 3, 4. \`range(1, 6)\` gives 1 to 5. The end is not included. Use it to repeat a fixed number of times.
- **Accumulate:** set \`total = 0\` before the loop and add inside it with \`total += p\`. This pattern counts, sums and collects.
- **while loop:** repeats *while* a condition is True. Make sure something inside changes the condition, or the loop never ends. Stop a runaway program with \`Ctrl+C\`.
- **break** leaves a loop early. **continue** skips to the next turn.
- **enumerate** gives the position and the item together: \`for i, p in enumerate(prices):\`.
- **List comprehension:** a short way to build a list: \`[p * 1.15 for p in prices]\`.
- **Strings and lists differ:** a list can be changed in place. A string cannot.
- **Try it:** make a list of five prices. Use a loop to print each price with VAT, then print the total and the highest.
@q
? What does prices[0] refer to in a list? | The first item | The last item | The number of items | An item chosen at random | Lists are indexed from zero.
? Which method adds an item to the end of a list? | append | add | insert_last | push | list.append(x) adds x at the end.
? What values does range(5) produce? | 0, 1, 2, 3, 4 | 1, 2, 3, 4, 5 | 0, 1, 2, 3, 4, 5 | 5 only | It starts at 0 and stops before 5.
? What does sum([10, 20, 30]) return? | 60 | 3 | 30 | [60] | sum adds the items.
? In for p in prices: what is p? | Each item of the list in turn | The position of the last item | The whole list every time | The number of items | The loop variable takes one value on each pass.
? What is the danger of a while loop? | It never ends if its condition never becomes False | It can run only once | It cannot contain an if or another loop inside its own block | It deletes the list | Something inside must move towards the exit.
? What does break do inside a loop? | Leaves the loop at once | Skips to the next turn | Pauses for one second | Ends the whole program with an error | continue is the one that skips to the next turn.
? total starts at 0 and the loop runs total += p for each p in [5, 10, 15]. What is total at the end? | 30 | 15 | 0 | 3 | The accumulator adds each item.
? What does [p * 2 for p in [1, 2, 3]] produce? | [2, 4, 6] | [1, 2, 3, 1, 2, 3] | 12 | [1, 4, 9] | A list comprehension builds a new list from each item.
? What does len([4, 8, 15]) return? | 3 | 27 | 15 | 2 | len counts the items.

## a5 | Dictionaries, tuples and sets | A
Looking values up by name, and the other built-in collections.
@notes
- **A dictionary** stores *key: value* pairs in curly brackets: \`stock = {"pen": 40, "book": 12}\`. It is a lookup table.
- **Read:** \`stock["pen"]\` gives 40. A missing key raises a \`KeyError\`. \`stock.get("ink", 0)\` returns 0 instead.
- **Add or change:** \`stock["ink"] = 5\`. **Remove:** \`del stock["ink"]\`.
- **Test a key:** \`"pen" in stock\`.
- **Loop:** \`for item, qty in stock.items():\` gives each key and value. \`.keys()\` and \`.values()\` give one side.
- **Keys are unique.** Assigning to an existing key replaces its value.
- **A record:** a dictionary can describe one thing: \`{"name": "Asha", "town": "Goodlands", "age": 31}\`. A list of such dictionaries is a table.
- **A tuple** is an ordered group that cannot be changed: \`point = (4, 7)\`. Use it for values that belong together. Unpack it: \`x, y = point\`.
- **A set** holds unique values with no order: \`{"red", "blue"}\`. \`set(my_list)\` removes duplicates. Sets answer "is it in?" very quickly.
- **Choose:** order and duplicates matter, use a *list*. Look up by name, use a *dict*. Uniqueness, use a *set*. Fixed group, use a *tuple*.
- **Counting pattern:** \`counts[word] = counts.get(word, 0) + 1\` counts how often each word appears.
- **Nesting:** values can be lists or dictionaries. \`orders["A12"]["items"][0]\` walks down level by level.
- **Try it:** make a dictionary of five products and their stock. Ask the user for a product and print its quantity, or "not found".
@q
? How do you read the value for the key "pen" in the dictionary stock? | stock["pen"] | stock("pen") | stock.pen() | stock[0] | Square brackets with the key.
? What happens if you read a key that does not exist with square brackets? | A KeyError | It returns 0 | It returns an empty string | The key is created | Use get to supply a default instead.
? What does stock.get("ink", 0) return when "ink" is missing? | 0 | None | "ink" | An error | The second argument is the default.
? What happens when you assign to a key that already exists? | Its value is replaced | A second copy of the key is added | An error is raised | The dictionary is emptied | Keys are unique.
? Which collection cannot be changed after it is created? | Tuple | List | Dictionary | Set | Tuples are immutable.
? What does set([1, 1, 2, 3, 3]) contain? | 1, 2 and 3 | 1, 1, 2, 3, 3 | 5 | Nothing | A set keeps each value once.
? Which loop gives both keys and values? | for k, v in stock.items(): | for k, v in stock: | for k in stock.values() and stock.keys(): | for stock in k, v: | items() yields pairs.
? Which structure suits looking up a price by product code? | Dictionary | List | Tuple | A long string | Dictionaries map a key to a value.
? What does x, y = (4, 7) do? | Sets x to 4 and y to 7 | Sets both x and y to (4, 7) | Raises an error | Adds 4 and 7 | This is tuple unpacking.
? How do you test whether "pen" is a key of stock? | "pen" in stock | stock.has("pen") | stock == "pen" | "pen" + stock | The in operator checks the keys.

## a6 | Functions: naming and reusing your code | A
Writing a piece of code once and calling it whenever you need it.
@notes
- **A function** is a named block of code. Define it once with \`def\`, then *call* it as often as needed.
- **Shape:** \`def add_vat(amount):\` then an indented block, ending with \`return amount * 1.15\`.
- **Parameters** are the names in the definition. **Arguments** are the values you pass in the call: \`add_vat(200)\`.
- **return** sends a result back and ends the function. A function with no return gives \`None\`.
- **print is not return.** print shows a value to a person. return hands it to the rest of the program, so it can be stored or used in a calculation.
- **Default values:** \`def add_vat(amount, rate=0.15):\`. The caller may leave rate out. **Keyword arguments** make calls clear: \`add_vat(200, rate=0.0)\`.
- **Scope:** a variable created inside a function exists only there (*local*). Pass values in as arguments and get results out with return, instead of relying on outside (*global*) variables.
- **One job each:** a good function does one thing and has a verb in its name: \`calculate_total\`, \`send_reminder\`.
- **Docstring:** a sentence in triple quotes on the first line of the body that explains what the function does.
- **DRY:** "don't repeat yourself". If you copy and paste code three times, make it a function.
- **Test it:** call the function with values whose answer you know, including an edge case such as 0.
- **Try it:** write a function that takes a quantity and a unit price and returns the total with VAT. Call it for three products and print the results.
@q
? Which keyword defines a function? | def | function | func | define | def name(parameters): starts the definition.
? What does return do? | Sends a value back to the caller and ends the function | Shows a value on the screen and then waits for the user to press Enter | Starts the function again | Deletes the function | The returned value can be stored or used.
? A function has no return statement. What does calling it give? | None | 0 | An error | An empty string | None is Python's "nothing" value.
? What is the difference between print and return? | print shows a value and return hands it back to the program | They are the same thing | return shows a value on the screen and print stores it for the program | print ends the function | A printed value cannot be used in later calculations.
? In def add_vat(amount, rate=0.15): what is 0.15? | A default value | A required argument | A comment | A return value | It is used when the caller gives no rate.
? A variable is created inside a function. Where can it be used? | Inside that function only | Anywhere in the program | Only in the other functions of the file | Only in loops | It is local to the function.
? What does DRY stand for? | Don't repeat yourself | Do run yearly | Data ready yet | Define, return, yield | Repeated code should become a function.
? Which is the best function name? | calculate_total | x | thing2 | DoStuffNowPlease | A clear verb and noun say what it does.
? In add_vat(200), what is 200? | An argument | A parameter name | A default | A docstring | Arguments are the values passed in the call.
? What is a docstring? | A description in triple quotes at the top of a function | A string that holds the whole text of a Word document | A comment at the end of a file | An error message | It tells readers what the function does.

## a7 | Files, CSV and handling errors | A
Reading and writing data, and keeping a program running when something goes wrong.
@notes
- **Open a file** with a *with* block, which closes it for you: \`with open("notes.txt", "r", encoding="utf-8") as f:\`.
- **Modes:** \`"r"\` read, \`"w"\` write (this **erases** an existing file), \`"a"\` append to the end.
- **Read:** \`f.read()\` gives the whole text. \`for line in f:\` goes line by line. \`line.strip()\` removes the line ending.
- **Write:** \`f.write("text")\`. Add the newline yourself.
- **encoding="utf-8"** keeps accented letters (é, è, ç) correct. Always state it.
- **Paths:** a file name alone means "in the current folder". Use forward slashes in paths, which work on every system.
- **CSV** (comma-separated values) is the simplest table format. Excel can save and open it. The built-in *csv* module reads it safely: \`csv.DictReader(f)\` gives each row as a dictionary keyed by the headings. Everything read from a CSV is a string: convert numbers.
- **import** brings in a module: \`import csv\`. The standard library includes *csv*, *json*, *datetime*, *math*, *random* and *pathlib*.
- **Exceptions:** errors at run time, such as \`FileNotFoundError\`, \`ValueError\` and \`ZeroDivisionError\`, stop the program unless they are handled.
- **try and except:** put the risky line in \`try:\` and the response in \`except ValueError:\`. Name the exception you expect. A bare except hides real bugs.
- **Validate input:** ask again in a loop until the user types a valid number.
- **Try it:** save five names and amounts in a CSV file from Excel. Read it with Python, add up the amounts and print the total. Handle the case where the file is missing.
@q
? What does opening a file with mode "w" do to an existing file? | Erases its content | Adds to the end of it | Opens it for reading only | Makes a backup first | Use "a" to append.
? Why use a with block to open a file? | The file is closed automatically | The file opens faster | The file cannot be changed | It is required for CSV files only | Even if an error occurs, the file is closed.
? Why state encoding="utf-8"? | Accented letters are read and written correctly | The file becomes smaller | The file is encrypted | Numbers in the file are converted automatically | Without it, é and ç may become strange symbols.
? What type are the values read from a CSV file? | Strings | Integers | Floats | Booleans | Convert numeric columns with int() or float().
? What does csv.DictReader give for each row? | A dictionary keyed by the headings | A single long string with all the columns | A number | A set of letters | Columns can then be read by name.
? Which block catches an error so the program can continue? | try and except | if and else | for and in | def and return | The except branch runs when the named exception occurs.
? Which exception occurs when the file to read does not exist? | FileNotFoundError | ValueError | KeyError | ZeroDivisionError | Handle it to give the user a clear message.
? Why avoid a bare except with no exception named? | It hides real bugs | It is a syntax error | It runs more slowly | It deletes the file | Catch only what you expect and can handle.
? What does import csv do? | Makes the csv module available | Creates a CSV file | Converts an Excel workbook to CSV | Prints a table | Modules add ready-made tools.
? Which mode adds text to the end of a file without erasing it? | "a" | "w" | "r" | "x" | a stands for append.

## a8 | Automating small office tasks | A
Putting it together: libraries, a worked example and good habits.
@notes
- **Automation** means letting the program do a repetitive task: renaming files, merging reports, cleaning a list, sending the same calculation over many rows.
- **Plan before code:** write the steps in plain words first (*pseudocode*): read the file, for each row calculate, keep the rows that match, write the result.
- **Worked example:** read sales.csv, add up the amount for each town in a dictionary, then print the towns from the largest total to the smallest. This uses a file, a loop, a dictionary and sorting, which is most of this course.
- **Libraries** are packages written by others. Install with *pip*: \`pip install pandas\`. Popular ones: *pandas* (tables of data), *openpyxl* (Excel files), *requests* (web pages and services), *matplotlib* (charts).
- **pandas in one line each:** \`pd.read_excel("sales.xlsx")\` loads a sheet. \`df.groupby("Town")["Amount"].sum()\` totals by town. \`df.to_excel("result.xlsx")\` saves it.
- **pathlib** lists and renames files: \`for f in Path("invoices").glob("*.pdf"):\`.
- **datetime** works with dates: \`date.today()\`, and subtracting two dates gives days.
- **Work on copies.** A script that renames or deletes files can do damage fast. Test on a copy of the folder, and print what *would* happen before doing it.
- **Readable code:** clear names, short functions, a comment for the why, and a blank line between steps. You will read it again in six months.
- **Debugging:** read the error message, print intermediate values, test one small piece at a time, and search the exact error text.
- **AI assistants** can draft and explain code. Read every line, test it on sample data, and never paste confidential data or passwords.
- **Keep learning:** build small tools for your own work. A useful 30-line script teaches more than a long tutorial.
- **Try it:** list one task you repeat each week. Write its steps in plain words, then code the first step.
@q
? What is pseudocode? | The steps written in plain words before coding | Code that contains errors | A secret programming language used by professionals | Code written by an AI tool | Planning in words makes the code easier to write.
? Which command installs a library? | pip install pandas | import install pandas | python get pandas | download(pandas) | pip is Python's package installer.
? Which library is the usual choice for tables of data? | pandas | random | math | time | pandas reads, cleans, groups and saves tabular data.
? Before running a script that renames hundreds of files, what is wise? | Test on a copy and print what would happen | Run it on the originals at once to save time | Delete the backups first | Turn off the screen | Mistakes in file operations spread quickly.
? What does df.groupby("Town")["Amount"].sum() do in pandas? | Totals Amount for each Town | Sorts the towns by name from A to Z | Deletes the Town column | Counts the columns | It is the equivalent of a PivotTable.
? What is a good first step when a program fails? | Read the error message and its line number | Rewrite the whole program from the beginning | Reinstall Python | Ignore it and run again | The message usually points to the cause.
? What should you do with code suggested by an AI assistant? | Read and test it before using it | Run it on live data at once | Assume it is correct | Paste your passwords so it can test | You remain responsible for what the code does.
? What does pathlib help with? | Listing and renaming files and folders | Drawing charts | Sending emails to a list of customers | Rounding numbers | Path objects represent files and folders.
? Which habit makes code easier to maintain? | Clear names and short functions | One very long function | Names such as a, b and c for everything | No comments at all | Code is read far more often than it is written.
? Which module works with dates? | datetime | csv | json | statistics | It can get today's date and subtract dates.
`;
