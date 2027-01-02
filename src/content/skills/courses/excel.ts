// Excel for Work. Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
// Formulas use the comma as separator (the usual setting in Mauritius). Checked against Microsoft's function pages, January 2027.
export const EXCEL = `
## a1 | Workbooks, cells and clean data entry | A
How a workbook is organised, and the habits that keep data usable later.
@notes
- **Workbook, sheet, cell:** a file is a *workbook*. It holds *sheets* (tabs). Each sheet is a grid of *cells* named by column letter and row number, such as \`B7\`.
- **A range** is a block of cells: \`A1:C10\` runs from A1 to C10. \`A:A\` is the whole of column A.
- **One table, one subject:** put headings in row 1, one record in each row, one kind of fact in each column. No blank rows, no merged cells and no totals in the middle of the data.
- **Three kinds of content:** *text* (left-aligned), *numbers and dates* (right-aligned) and *formulas* (start with \`=\`). A number that sits on the left is probably text and will not add up.
- **Dates are numbers:** Excel stores a date as a count of days. Type it as 15/03/2027 and let the format show it. Never type a date as text such as "15 March".
- **Do not type units:** write 2500 and format the cell as Rs, not "Rs 2,500". Typed units turn a number into text.
- **Fill handle:** the small square at the corner of a selected cell copies a value, continues a series (Mon, Tue...) or copies a formula down. Double-click it to fill to the end of the data.
- **Useful keys:** \`Ctrl+Z\` undo, \`Ctrl+S\` save, \`Ctrl+Arrow\` jump to the edge of the data, \`Ctrl+Shift+Arrow\` select to the edge, \`F2\` edit a cell, \`Ctrl+;\` today's date.
- **Freeze Panes** (View tab) keeps the headings in sight while you scroll.
- **Save properly:** use .xlsx, a clear name with the date (Sales-2027-03.xlsx) and a shared folder, not the desktop.
- **Try it:** type a list of ten invoices with the headings Date, Customer, Item, Quantity and Unit price. Freeze the first row. Check that every number sits on the right of its cell.
@q
? What is the address of the cell in column C, row 12? | C12 | 12C | Column C row 12, written R12C | C:12 | A cell is named by its column letter followed by its row number.
? A column of amounts will not add up and the figures sit on the left of their cells. What is the likely cause? | They are stored as text | The sheet is protected and cannot calculate anything | The column is too narrow | The file is too large | Numbers align right by default. Left-aligned figures are usually text.
? How should you enter a price of two thousand five hundred rupees? | Type 2500 and format the cell as currency | Type Rs 2,500 exactly as it appears on the invoice | Type "2500 rupees" | Type two thousand five hundred in words | Typed units turn the number into text. Formatting keeps it a number.
? What does the range A1:C10 contain? | The block from A1 to C10 | Only the two cells A1 and C10, with nothing in between | Columns A and C | Ten sheets | A colon means "through": all cells in the rectangle.
? Why should a data table have no blank rows? | Sorting, filtering and PivotTables treat a blank row as the end of the data | Blank rows make the file too heavy to open on older computers | Excel deletes blank rows on saving | Blank rows change the fonts | Tools detect the table by looking for continuous data.
? What does double-clicking the fill handle do? | Fills down to the end of the neighbouring data | Deletes the column and moves the others to the left | Opens the Format Cells box | Saves the file | It copies the cell down as far as the column beside it has data.
? How does Excel store a date? | As a number of days | As a piece of text that it reads again every time you open the file | As a picture | As two cells | Dates are serial numbers, which is why you can subtract one from another.
? Which feature keeps the headings visible while you scroll down? | Freeze Panes | Merge and Centre, applied to the whole of the first row | Wrap Text | Page Break Preview | Freeze Panes locks rows or columns in place on screen.
? Which layout is best for a list of sales? | One row for each sale, one column for each fact | One sheet for each customer, with the totals typed by hand underneath | A merged title over every five rows | Amounts and customer names in the same cell | A plain table can be sorted, filtered and summarised.
? What does Ctrl+Arrow do? | Jumps to the edge of the data | Deletes the row and closes the gap that is left behind | Starts a new sheet | Prints the selection | It moves to the last filled cell in that direction.

## a2 | Formulas, and relative and absolute references | A
Writing calculations that can be copied safely.
@notes
- **A formula** starts with \`=\`. Operators: \`+\` add, \`-\` subtract, \`*\` multiply, \`/\` divide, \`^\` power.
- **Order of operations:** brackets first, then powers, then multiply and divide, then add and subtract. \`=2+3*4\` gives 14. \`=(2+3)*4\` gives 20.
- **Point, do not type:** refer to cells (\`=B2*C2\`) instead of typing their values. When the cell changes, the answer follows.
- **Relative reference:** \`B2\` changes when the formula is copied. Copied one row down it becomes \`B3\`. This is what you want for a column of line totals.
- **Absolute reference:** \`$B$1\` never changes. Use it for one cell that every row needs, such as a VAT rate. Press \`F4\` while typing to add the dollar signs.
- **Mixed reference:** \`$B2\` fixes the column only. \`B$2\` fixes the row only. Useful in tables that are copied across and down.
- **No hard-coded numbers:** put the rate (for example 15% VAT) in its own labelled cell and refer to it. If the rate changes you edit one cell.
- **Percentages:** 15% is the number 0.15. Price with VAT is \`=B2*(1+$F$1)\`. Percentage change is \`=(New-Old)/Old\`.
- **Other sheets:** \`=Sales!B2\` reads cell B2 of the sheet named Sales.
- **See the formulas:** Formulas tab, Show Formulas displays every formula on the sheet. Click it again to return.
- **Try it:** in your invoice list, add a column Total with quantity times unit price. Put 15% in a cell named VAT rate and add a column for VAT using an absolute reference. Copy both down.
@q
? What does =2+3*4 return? | 14 | 20 | 24, because Excel works strictly from left to right | 9 | Multiplication is done before addition.
? You copy =B2*C2 from row 2 to row 3. What does it become? | =B3*C3 | =B2*C2, as copied formulas never change | =C2*D2 | =B3*C2 | Relative references move with the formula.
? Which reference stays on cell B1 wherever the formula is copied? | $B$1 | B1 | B$1, which fixes the column letter but lets the row number move | $B1 | Dollar signs before both the column and the row fix both.
? Which key adds the dollar signs while you type a reference? | F4 | F2 | Ctrl+D | The Insert key, pressed twice | F4 cycles through absolute, mixed and relative forms.
? The VAT rate is in F1. Which formula for the VAT on B2 can be copied down the column? | =B2*$F$1 | =B2*F1 | =$B$2*F1 | =B2*15, typed again on every row of the column | The amount must move with each row, and the rate must stay fixed.
? Why keep a rate in its own cell instead of typing it into each formula? | One edit updates every result | Formulas with typed numbers cannot be printed or saved as PDF | Excel refuses numbers inside formulas | It makes the file smaller | A single input cell is easy to find, check and change.
? Sales rose from 200 to 250. Which formula gives the percentage change? | =(250-200)/200 | =250/200 | =(250-200)/250 | =200/250, then formatted as a percentage with two decimals | Change is measured against the old value: 25%.
? What does =Sales!B2 do? | Reads cell B2 on the sheet named Sales | Multiplies the Sales sheet by B2 | Shows a warning that sales figures in B2 are unusually high | Creates a sheet named Sales | The name before the exclamation mark is the sheet.
? In $B2, what is fixed? | The column | The row | Both the column and the row, in every direction of copying | Nothing | The dollar sign sits before the part that must not change.
? A price of Rs 400 is in B2 and 15% in F1. Which formula gives the price including VAT? | =B2*(1+$F$1) | =B2+$F$1 | =B2*$F$1 | =B2+15, then formatted as a percentage | Multiply by one plus the rate: 400 times 1.15 is 460.

## a3 | The functions you will use every day | A
Totals, counts, averages and rounding.
@notes
- **A function** is a ready-made calculation: \`=NAME(arguments)\`. Arguments are separated by commas.
- **Totals:** \`=SUM(D2:D50)\`. \`Alt+=\` writes a SUM for the numbers above.
- **Average, highest, lowest:** \`=AVERAGE(D2:D50)\`, \`=MAX(D2:D50)\`, \`=MIN(D2:D50)\`.
- **Counting:** \`COUNT\` counts cells holding numbers. \`COUNTA\` counts cells that are not empty. \`COUNTBLANK\` counts empty ones.
- **Rounding:** \`=ROUND(D2,2)\` rounds to 2 decimals. \`ROUNDUP\` and \`ROUNDDOWN\` force the direction. \`=ROUND(D2,-2)\` rounds to the nearest hundred.
- **Format is not rounding:** showing 2 decimals hides the rest but keeps it in the calculation. That is why a printed column can seem to add up wrongly by one cent.
- **Dates:** \`=TODAY()\` gives today's date and updates every day. Subtract two dates to get days: \`=B2-A2\`. \`=EDATE(A2,3)\` is three months later. \`=NETWORKDAYS(A2,B2)\` counts working days.
- **AVERAGE ignores empty cells** but counts zeros. An empty cell and a zero are not the same thing.
- **Status bar:** select some cells and read the sum, average and count at the bottom of the window, with no formula at all.
- **Errors:** \`#DIV/0!\` dividing by zero or an empty cell, \`#VALUE!\` text where a number is needed, \`#NAME?\` a misspelt function, \`#REF!\` a deleted cell, \`####\` the column is too narrow.
- **Try it:** under your invoice list add the total, the average and the largest sale. Round the VAT column to 2 decimals with ROUND.
@q
? Which function counts the cells in a range that are not empty? | COUNTA | COUNT | SUM | COUNTBLANK, used with a minus sign in front of the range | COUNTA counts any content. COUNT counts numbers only.
? What does =ROUND(1234.567,1) return? | 1234.6 | 1234.57 | 1235 | 1234.5, since ROUND always cuts off the extra digits | One decimal place, rounded to the nearest.
? A cell shows ####. What is wrong? | The column is too narrow | The formula divides by zero | The function name is misspelt and Excel cannot recognise it | The file is damaged | Widen the column and the number or date appears.
? Which shortcut inserts a SUM of the numbers above? | Alt+= | Ctrl+S | F4 | Ctrl+Shift+Plus, followed by the Enter key | Alt and the equals sign is AutoSum.
? What does #DIV/0! mean? | The formula divides by zero or by an empty cell | The text is too long for the cell and must be shortened | The sheet is protected | A cell was deleted | Check the cell used as the divisor.
? The range holds 10, 20 and one empty cell. What does AVERAGE return? | 15 | 10 | 30 | 7.5, because the empty cell is counted as a zero | Empty cells are ignored. A typed zero would be counted.
? A column formatted to 2 decimals seems to add up wrongly by one cent. Why? | Formatting hides decimals but the sum uses them | SUM cannot add more than 100 rows at the same time | The printer rounds the figures | Excel adds a bank charge | Use ROUND in the formulas if the stored value must match what is shown.
? Which formula gives the number of days between the dates in A2 and B2? | =B2-A2 | =A2+B2 | =DAYS360(A2) only, which counts every month as having 30 days | =TODAY() | Dates are numbers, so one can be subtracted from the other.
? What does =ROUND(1234,-2) return? | 1200 | 1234.00 | 12.34 | 1300, as negative digits always round upward | A negative number of digits rounds to the left of the decimal point.
? What does #NAME? usually mean? | A misspelt function or name | The cell contains a person's name and should be formatted as text | The sheet has no name | The file was renamed | Excel does not recognise a word in the formula.

## a4 | Deciding with IF, and totals with conditions | A
Formulas that test something, and totals for one customer, month or product.
@notes
- **IF:** \`=IF(test, value if true, value if false)\`. Example: \`=IF(C2>=50,"Pass","Fail")\`.
- **Tests:** \`=\` equal, \`<>\` not equal, \`>\`, \`<\`, \`>=\`, \`<=\`. Text inside a formula goes in double quotes.
- **AND, OR:** \`=IF(AND(C2>=50,D2>=50),"Pass","Fail")\` needs both. \`OR\` needs at least one.
- **Several outcomes:** \`=IFS(C2>=70,"A",C2>=60,"B",C2>=50,"C",TRUE,"F")\` reads more easily than IFs inside IFs. The tests are tried in order, so put the highest first.
- **SUMIFS:** \`=SUMIFS(sum range, criteria range 1, criteria 1, criteria range 2, criteria 2...)\`. Example: total for Curepipe in column B and March in column C: \`=SUMIFS(D:D,B:B,"Curepipe",C:C,"March")\`.
- **COUNTIFS and AVERAGEIFS** work the same way. \`=COUNTIFS(E:E,"Unpaid")\` counts unpaid invoices.
- **Criteria with a comparison** go in quotes: \`">1000"\`. To compare with a cell, join them: \`">"&G1\`.
- **Wildcards:** \`"*Ltd"\` means any text ending in Ltd. \`?\` stands for one character.
- **IFERROR:** \`=IFERROR(A2/B2,0)\` shows 0 instead of an error. Use it with care: it also hides real mistakes.
- **Check a sample:** filter the data for one customer and compare the status bar total with your SUMIFS.
- **Try it:** add a column Status to your invoices with Paid or Unpaid. Use COUNTIFS to count the unpaid ones and SUMIFS to total them. Add an IF that shows "Large" for totals above Rs 10,000.
@q
? What does =IF(C2>=50,"Pass","Fail") show when C2 is 50? | Pass | Fail | An error, as 50 is neither above nor below the limit | 50 | The test is "greater than or equal to", and 50 equals 50.
? Which formula totals column D for the rows where column B is "Curepipe"? | =SUMIFS(D:D,B:B,"Curepipe") | =SUM(D:D,"Curepipe") | =SUMIFS(B:B,D:D,"Curepipe") | =IF(B:B="Curepipe",SUM(D:D),0), copied down to the foot of the column | In SUMIFS the range to add comes first, then each range and its condition.
? Which operator means "not equal to"? | <> | != | >< | =/=, typed with no spaces around it | Excel uses the less-than and greater-than signs together.
? What does AND(C2>=50,D2>=50) need to return TRUE? | Both tests true | At least one test true | Neither test true, so that the learner is sent for extra help | The two cells equal | AND is true only when every test is true.
? Which criterion selects amounts above 1000 in a SUMIFS? | ">1000" | >1000 with no quotes | "above 1000" | [>1000], with the number inside square brackets | Comparisons in criteria are written as text in quotes.
? In IFS, why put the test for the highest grade first? | The first true test wins | Excel sorts the tests in alphabetical order before it starts | The last test is ignored | It makes the formula shorter | Tests are tried in order, and a low threshold would catch high marks too.
? What is the risk of wrapping every formula in IFERROR? | Real mistakes are hidden | The file cannot be saved in the .xlsx format any more | Formulas become text | Colours are lost | An error is often a useful warning that something is wrong.
? Which formula counts the invoices marked "Unpaid" in column E? | =COUNTIFS(E:E,"Unpaid") | =COUNT(E:E) | =SUMIFS(E:E,"Unpaid") | =COUNTA(E:E)-"Unpaid", with the word placed in quotes | COUNTIFS counts rows that meet the condition.
? What does the criterion "*Ltd" match? | Any text ending in Ltd | Only the exact text *Ltd, with the star typed in the cell | Any text without Ltd | Numbers above Ltd | The star is a wildcard for any number of characters.
? How do you use the value in G1 as a limit in a criterion? | ">"&G1 | ">G1" | >G1 | "greater than G1", written out in full | The comparison is text, joined to the cell with the ampersand.

## a5 | Looking things up: XLOOKUP and VLOOKUP | A
Bringing a price, a name or a rate from one table into another.
@notes
- **The need:** the invoice list has a product code. The price sits in a separate price list. A lookup finds the code in the price list and returns the price.
- **XLOOKUP** (Excel 2021 and Microsoft 365): \`=XLOOKUP(lookup value, lookup range, return range, if not found)\`. Example: \`=XLOOKUP(A2,Prices!A:A,Prices!C:C,"Not found")\`.
- **Why XLOOKUP is safer:** it finds an exact match by default, it can look to the left, and it does not break when a column is inserted.
- **VLOOKUP** (all versions): \`=VLOOKUP(lookup value, table, column number, FALSE)\`. It searches the *first* column of the table and returns the value from the column you number.
- **Always end VLOOKUP with FALSE** (exact match). Without it Excel assumes a sorted list and can return a wrong price with no warning.
- **Fix the table:** write \`$A$2:$C$200\` or use whole columns, so the table does not slide when you copy the formula down.
- **#N/A** means "not found". Usual causes: a spelling difference, a space at the end, or a number stored as text on one side.
- **TRIM** removes extra spaces: \`=TRIM(A2)\`. \`=VALUE(A2)\` turns text into a number.
- **Keys must be unique:** if a code appears twice in the price list, the lookup returns the first one only.
- **INDEX and MATCH** do the same job in older files: \`=INDEX(C:C,MATCH(A2,A:A,0))\`.
- **Try it:** make a sheet Prices with Code, Item and Unit price for five products. In your invoice list, type a code and fetch the item and the price with XLOOKUP, or VLOOKUP if your version lacks it.
@q
? What does a lookup formula do? | Finds a value in one table and returns a related value | Sorts a table by its first column and removes the duplicates | Checks spelling | Protects a sheet | It matches a key, such as a code, and brings back data from the same row.
? In =VLOOKUP(A2,Prices!A:C,3,FALSE), what does the 3 mean? | Return the third column of the table | Look in row 3 | Return three results, one under the other, for each code | Round to 3 decimals | The column number counts from the left edge of the table.
? Why end VLOOKUP with FALSE? | It forces an exact match | It makes the lookup faster on very long lists of products | It hides errors | It sorts the table | Without it, an approximate match on an unsorted list can return a wrong value.
? What does #N/A mean in a lookup? | The value was not found | The column is too narrow | The formula divides by zero somewhere in the table | The file is read-only | Check spelling, spaces and whether numbers are stored as text.
? Which is an advantage of XLOOKUP over VLOOKUP? | It can return a column to the left of the lookup column | It works in every version of Excel ever sold, including very old ones | It needs no arguments | It never returns an error | XLOOKUP takes separate lookup and return ranges, in any order.
? A code appears twice in the price list. What does the lookup return? | The first match | The average of the two prices | Both prices added together in the same cell | An error | Lookups stop at the first match, so keys should be unique.
? A lookup fails though the code looks identical. Which function often fixes it? | TRIM | SUM | TODAY | ROUNDUP, applied to the lookup value with zero decimals | An invisible space at the end of a cell stops the match.
? Which VLOOKUP limitation matters most when building a table? | It searches only the first column of the table | It cannot read numbers | It can only be used once on each sheet of the workbook | It cannot be copied | The key must be the leftmost column of the table given.
? What is the fourth argument of XLOOKUP for? | The value to show if nothing is found | The number of decimals | The sheet name, which must always be typed in capital letters | The sort order | It replaces #N/A with a message of your choice.
? Why write the table as $A$2:$C$200 in a VLOOKUP that is copied down? | So the table does not move | So the result is shown in dollars rather than in rupees | So that it calculates faster | So it can be printed | Absolute references keep the table in place on every row.

## a6 | Sorting, filtering, Tables and cleaning data | A
Turning a messy export into a list you can trust.
@notes
- **Make it a Table:** click in the data and press \`Ctrl+T\`. A Table has filter buttons, banded rows and a name. It grows when you add rows, and formulas fill down by themselves.
- **Sort:** Data, Sort. Sort by more than one level (region, then amount). Select one cell, not one column, or you may sort that column alone and break every row.
- **Filter:** the arrows in the headings show only the rows you choose. Filtered rows are hidden, not deleted.
- **SUBTOTAL:** \`=SUBTOTAL(109,D:D)\` adds only the visible rows. \`SUM\` adds hidden rows too.
- **Remove Duplicates** (Data tab) deletes repeated rows. Work on a copy first and decide which columns define "the same".
- **Text to Columns** splits one column into several, for example "Surname, Name". **Flash Fill** (\`Ctrl+E\`) copies a pattern from your first example.
- **Cleaning functions:** \`TRIM\` removes extra spaces. \`PROPER\`, \`UPPER\`, \`LOWER\` fix capitals. \`LEFT\`, \`RIGHT\`, \`MID\` take part of a text. \`=A2&" "&B2\` or \`TEXTJOIN\` joins.
- **Data Validation** (Data tab) limits what can be typed: a list to choose from, a date range, a whole number. It stops errors at the source.
- **Paste Special, Values** replaces formulas with their results, for example after cleaning a column.
- **Find and Replace** (\`Ctrl+H\`) changes a word everywhere. Check the count before you accept.
- **Try it:** turn your invoice list into a Table. Add a drop-down list for Status with Paid and Unpaid. Filter for Unpaid and read the total with SUBTOTAL.
@q
? Which shortcut turns a range into a Table? | Ctrl+T | Ctrl+L, pressed twice while the whole sheet is selected | Ctrl+P | Alt+F4 | Ctrl+T opens Create Table for the current region.
? What happens to rows hidden by a filter? | They are hidden, not deleted | They are deleted when the file is next saved and closed | They move to another sheet | They are turned into text | Clear the filter and they return.
? Which function totals only the visible rows after filtering? | SUBTOTAL | SUM | COUNTA | ROUND, with the number of rows as its second argument | SUBTOTAL ignores rows hidden by a filter.
? What is the danger of sorting one selected column on its own? | The rows no longer match across columns | The column becomes too wide to print on one page | The file closes | Nothing can go wrong | Each row's facts belong together. Sorting one column alone mixes them.
? What does Data Validation with a list do? | Lets the user choose only from set values | Checks the spelling of every cell as soon as the file is opened | Sorts the column | Adds up the column | It prevents wrong or inconsistent entries.
? What does Flash Fill do? | Follows the pattern of an example you type | Deletes every formula in the workbook and keeps the values | Prints the sheet | Changes the colours | Type one or two examples and Ctrl+E completes the column.
? Before using Remove Duplicates, what is wise? | Work on a copy of the data | Sort the data by colour and then by the length of each name | Delete the headings | Merge the cells | The rows are deleted for good, so keep the original.
? Which function removes extra spaces from text? | TRIM | PROPER | LEFT | UPPER, which also corrects the spelling of names | TRIM leaves single spaces between words only.
? Why paste as Values after cleaning a column with formulas? | To keep the results without the formulas | To make the figures larger when the sheet is printed | To add a border | To remove the numbers | The cleaned text then stands alone and the helper column can go.
? A Table is named Invoices. What happens to a formula column when you add a row? | The formula fills into the new row | The whole Table is deleted and must be built a second time | Nothing changes | The row is hidden | Tables extend their formats and formulas to new rows.

## a7 | PivotTables and charts | A
Summarising thousands of rows in a minute, and showing the result.
@notes
- **A PivotTable** summarises a list without formulas: total sales by region, by month, by product. Insert, PivotTable.
- **Source:** a clean list or Table. One heading in each column, no blank rows.
- **Four areas:** *Rows* and *Columns* hold the groups (region, month). *Values* holds what is added or counted (amount). *Filters* limits the whole table (year).
- **Sum or count:** Values shows a Sum for numbers and a Count for text. Change it with Value Field Settings, and format the numbers there.
- **Refresh:** a PivotTable does not update by itself. Right-click, Refresh after the data changes. If the source is a Table, new rows are included.
- **Group dates** into months, quarters or years: right-click a date, Group.
- **Drill down:** double-click any number to see the rows behind it on a new sheet.
- **Slicers** are big filter buttons for people who read the report. Insert, Slicer.
- **Charts:** *column or bar* to compare categories, *line* for change over time, *pie* only for a few parts of one whole. Give every chart a title that states the message and label the axes.
- **Honest charts:** start the value axis of a column chart at zero, avoid 3-D effects and do not show more than about five series.
- **Try it:** build a PivotTable from your invoices with Customer in Rows and Total in Values. Add Status to Columns. Make a column chart of the top five customers.
@q
? What is a PivotTable for? | Summarising a list by groups | Typing data faster with fewer keystrokes on each new row | Protecting a sheet | Checking spelling | It totals, counts or averages the data by the fields you choose.
? You add rows to the source data. What must you do to the PivotTable? | Refresh it | Nothing, since it updates by itself every time you press a key | Delete it | Print it | A PivotTable keeps a copy of the data until it is refreshed.
? In a PivotTable, where do you put the field to be added up? | Values | Rows | Filters | Columns, just to the left of the row labels | The Values area holds the numbers to summarise.
? A field in Values shows a Count instead of a Sum. What is the likely reason? | The column holds text or blanks | The file is in an old format that cannot add up numbers | The PivotTable is too big | The sheet is hidden | Excel counts when it does not see pure numbers.
? What does double-clicking a number in a PivotTable do? | Shows the rows behind it on a new sheet | Deletes those rows from the source data without any warning | Changes its colour | Locks the cell | This is called drilling down.
? Which chart suits monthly sales over two years? | A line chart | A pie chart with twenty-four slices, one for every month | A 3-D cone chart | A scatter of names | Lines show change over time clearly.
? When is a pie chart acceptable? | For a few parts of one whole | For a trend over many months, with one pie for each month | For comparing fifteen products | Never in any case | Pies work only for shares of a total, with few slices.
? Why should the value axis of a column chart start at zero? | Otherwise differences look larger than they are | Excel cannot draw columns from any other starting number | It uses less ink | It is required by the printer | The height of a column is read as its size.
? What is a slicer? | A visible set of filter buttons | A tool that cuts a sheet into two equal halves for printing | A kind of chart | A formula | Slicers make filtering easy for the people who read the report.
? How do you show sales by month when the data has one row for each day? | Group the date field | Retype every one of the dates as the name of its month | Delete the days | Use a pie chart | Right-click a date in the PivotTable and group by months.

## a8 | Checking, protecting and sharing your work | A
Making a workbook other people can trust and use.
@notes
- **Structure:** keep *inputs* (rates, assumptions), *data* and *reports* on separate, clearly named sheets. Colour input cells so users know where to type.
- **Check totals:** add a control total. For example the sum of the PivotTable should equal the sum of the data. Show the difference in a cell that should read zero.
- **Trace formulas:** Formulas tab, Trace Precedents shows which cells feed a formula. Evaluate Formula runs it step by step.
- **Conditional Formatting** (Home tab) colours cells by a rule: overdue dates in red, the top ten in green, duplicates highlighted. Use few colours.
- **Protect Sheet** (Review tab) locks cells against accidental change. First unlock the input cells (Format Cells, Protection). It is a guard against slips, not strong security.
- **Password to open** (File, Info, Protect Workbook, Encrypt) is real protection. If the password is lost, the file is lost.
- **Printing:** set the Print Area, choose Fit to 1 page wide, repeat the heading row on each page (Page Layout, Print Titles) and add the page number and date in the footer.
- **Sharing:** store the file on OneDrive or SharePoint and share a link, so everyone edits one version. Emailing copies creates many versions.
- **PDF:** send a report as PDF when the reader should not change it.
- **Before sending:** remove hidden sheets and personal data that the reader does not need, and check the file properties.
- **Try it:** colour your unpaid invoices with Conditional Formatting. Set the sheet to print on one page wide with the headings repeated. Save a PDF.
@q
? What is a control total? | A check that two totals agree | A password that stops other people opening the workbook | A chart title | A kind of PivotTable | If the report total differs from the data total, something was missed.
? What does Protect Sheet mainly prevent? | Accidental changes to locked cells | Anyone at all from opening or reading the file | Viruses | Printing | It is a guard against slips. Encryption is needed to keep people out.
? Before protecting a sheet, what must you do to the cells where users type? | Unlock them | Delete them | Merge them into one wide cell across the top of the sheet | Hide them | All cells are locked by default once protection is on.
? Which feature colours overdue dates automatically? | Conditional Formatting | Freeze Panes | Data Validation, set to allow only the colour red | Text to Columns | It applies a format when a rule is true.
? Why share a link to one file instead of emailing copies? | Everyone works on one version | Links cannot be opened by anyone outside your own department | It makes the file bigger | Email cannot carry Excel files | Copies drift apart and nobody knows which is right.
? Which setting repeats the heading row on every printed page? | Print Titles | Freeze Panes | Wrap Text | Merge and Centre, applied again to each page break | Print Titles is on the Page Layout tab.
? What does Trace Precedents show? | The cells a formula uses | The people who opened the file during the past month | The print area | The largest number | Arrows point from the source cells to the formula.
? When is a PDF the better format to send? | When the reader should not change it | When the reader must add more rows of data to the list | When it has formulas to edit | Never | A PDF fixes the layout and the figures.
? What happens if you forget the password used to encrypt a workbook? | The file cannot be opened | Excel emails you a new password after a short delay | The password is shown in the file name | Nothing | There is no recovery, so store the password safely.
? What should you remove before sending a workbook outside the company? | Hidden sheets and personal data the reader does not need | Every formula, so that only typed values are left | The headings | The file name | Hidden content travels with the file and can be unhidden.
`;
