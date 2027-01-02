// Power BI Essentials. Original notes and questions, written for NuLekol Skills.
// Format: see ../../acca/parse.ts. Add questions only at the END of a lesson; never reorder or delete one.
// Checked against Microsoft Learn's Power BI pages, January 2027. Menus move from one monthly release to the next.
export const POWERBI = `
## a1 | What Power BI is, and how a report is built | A
The parts of Power BI and the five steps from raw data to a shared report.
@notes
- **Business intelligence (BI)** turns data into answers a manager can act on: what sold, where, and whether it is getting better or worse.
- **Power BI Desktop** is the free Windows program where you build reports. The **Power BI service** (app.powerbi.com) is the website where reports are published, shared and refreshed. **Power BI Mobile** shows them on a phone.
- **Five steps:** *get* the data, *clean* it (Power Query), *model* it (tables and relationships), *visualise* it (report pages) and *share* it (publish).
- **Three views in Desktop:** *Report* view to design pages, *Table* view to look at the data, *Model* view to see how tables are linked.
- **A .pbix file** holds the queries, the model and the report pages together.
- **Semantic model** (formerly called a dataset): the cleaned tables, relationships and measures behind a report. Several reports can use one model.
- **Report or dashboard:** a *report* has several interactive pages built on one model. A *dashboard* is a single page in the service made of tiles pinned from reports.
- **Why not just Excel?** Power BI handles millions of rows, refreshes on a schedule, links many tables without lookups and gives each reader an interactive page.
- **Licences:** Desktop is free. Sharing with colleagues normally needs a paid licence (Pro or Premium Per User) for the author and the readers, unless the organisation has bought capacity.
- **Try it:** install Power BI Desktop from the Microsoft Store. Open it, find the three view buttons on the left edge and the Get data button on the Home ribbon.
@q
? Where do you build a Power BI report? | Power BI Desktop | The Power BI mobile app on a phone | Excel's Page Layout tab | Microsoft Word | Desktop is the authoring tool. The service and the mobile app are mainly for sharing and reading.
? What is the Power BI service? | The website where reports are published and shared | A telephone help line run by Microsoft for report authors | A type of chart | A file format | Reports are published from Desktop to the service.
? Which order of steps is right? | Get, clean, model, visualise, share | Visualise, share, get, model, clean | Share, get, visualise, clean, model | Model, share, clean, get, visualise | Data must be loaded and shaped before it can be modelled and shown.
? What does the Model view show? | Tables and the relationships between them | The finished report pages as a reader will see them | The list of users | The refresh history | It is where you link tables and check how filters flow.
? What is a semantic model? | The tables, relationships and measures behind a report | A page of a report that has been pinned to a dashboard | A licence type | A colour theme | It was formerly called a dataset.
? How does a dashboard differ from a report? | A dashboard is one page of pinned tiles | A dashboard has many pages and a report has only one | A dashboard cannot be shared | There is no difference | Reports are multi-page and interactive. Dashboards collect tiles in the service.
? What does a .pbix file contain? | Queries, model and report pages | Only a picture of the finished charts for printing | Only the raw data | Only the passwords | It is the complete working file of Power BI Desktop.
? Which is a reason to choose Power BI over a spreadsheet? | It links many large tables and refreshes on a schedule | It is better for typing in a short list by hand | It needs no data | It replaces all accounting software | It is built for analysis of large, connected data.
? What does sharing a report with colleagues usually need? | A paid licence | Nothing beyond the free Desktop program on each computer | A printed copy | Administrator rights on Windows | Desktop is free, but sharing in the service is a paid feature.
? Where do you look at the rows of a loaded table in Desktop? | Table view | Model view | The Publish button | The Format pane of a visual | Table view shows the data as it sits in the model.

## a2 | Getting and cleaning data with Power Query | A
Connecting to files and shaping them with steps that repeat on every refresh.
@notes
- **Get data** connects to Excel, CSV, a folder of files, SharePoint, SQL databases, web pages and many services.
- **Transform data** opens the **Power Query Editor**. Each change you make is recorded as a step in *Applied Steps*. On refresh the steps run again on the new data.
- **The source is never changed.** Power Query works on a copy, so you cannot damage the original file.
- **First checks:** *Use First Row as Headers*, remove empty rows and total rows, and give each query a clear name.
- **Data types:** set each column to Whole Number, Decimal Number, Date or Text. A wrong type is the most common cause of odd results. Dates typed as text cannot be grouped by month.
- **Common shaping:** remove columns you do not need, filter rows, split a column, replace values, trim spaces and remove duplicates.
- **Unpivot:** a sheet with one column for each month (Jan, Feb, Mar...) is hard to analyse. Select the month columns and choose *Unpivot Columns* to get two columns: Month and Value.
- **Combine:** *Append* stacks tables with the same columns (January file under February file). *Merge* joins two tables side by side on a key, like a lookup.
- **From a folder:** connect to a folder and Power Query combines every file in it. Drop next month's file in the folder and refresh.
- **Close and Apply** loads the result into the model. Untick *Enable load* for helper queries that are not needed in the report.
- **Try it:** save your invoice list from the Excel course as a file. Get data from it, set the data types, remove a column and look at the steps that were recorded.
@q
? What does the Applied Steps list record? | Each change made to the query | The names of the people who opened the report | The charts on each page | The licence of each user | The steps run again, in order, at every refresh.
? What happens to the source file when you clean data in Power Query? | Nothing, it is not changed | Its rows are deleted to match the cleaned version | It is renamed | It is moved to the service | Power Query reads the source and shapes a copy.
? A sheet has one column for each month. Which transformation makes it ready for analysis? | Unpivot Columns | Merge Queries | Remove Duplicates | Use First Row as Headers | Unpivot turns the month columns into rows of Month and Value.
? Which operation stacks the January table on top of the February table? | Append | Merge | Unpivot | Group By | Append adds rows. Merge adds columns by matching a key.
? Which operation resembles a lookup between two tables? | Merge | Append | Transpose | Fill Down | Merge joins tables on a matching column.
? Why set the data type of each column? | So numbers add up and dates can be grouped | So the file can be printed in colour | So the report opens on a phone | So the columns are sorted by name | Wrong types cause wrong totals and block date features.
? What does connecting to a folder allow? | Combining every file in it, including new ones | Opening only the newest file and ignoring the others | Deleting old files | Sharing the folder by email | New files dropped in the folder are picked up at the next refresh.
? What does Close and Apply do? | Loads the shaped data into the model | Deletes the queries and closes the program without saving | Publishes the report | Prints the data | It leaves the editor and applies the changes.
? The first row of the data shows as Column1, Column2 and the real headings are in row 1. What do you click? | Use First Row as Headers | Remove Top Rows, with the number set to ten | Unpivot Columns | Append Queries | It promotes the first row to column names.
? A date column was loaded as text. What is the consequence? | It cannot be grouped by month or year | The file becomes twice as large as it was | The report cannot be saved | Nothing at all | Date features need a true date type.

## a3 | The data model: tables and relationships | A
Fact tables, dimension tables and the star schema.
@notes
- **Do not build one giant table.** Keep separate tables and link them. The model is smaller, faster and easier to understand.
- **Fact table:** what happened, one row for each event: a sale, an invoice line, a call. It holds numbers to add up and keys. It is long.
- **Dimension table:** who, what, where and when: Customers, Products, Branches, Dates. One row for each item, with a unique key. It is short and wide.
- **Star schema:** one fact table in the middle with dimension tables around it. This is the shape Power BI works best with.
- **Relationship:** a link between a key in a dimension (ProductID, unique) and the same key in the fact table (repeated). This is *one-to-many*, shown as 1 and \\*.
- **Filter direction:** a filter flows from the "one" side to the "many" side. Choosing a product filters the sales. Keep the direction *single* unless you have a clear reason.
- **Many-to-many** relationships and *both* directions give confusing totals. They usually mean a table is missing or a key is not unique.
- **A date table:** one row for each day, with Year, Month and Quarter columns. Link it to the date in the fact table and mark it as a date table. It makes time calculations reliable.
- **Hide keys:** hide ID columns from the report view so that readers see only useful fields.
- **Names matter:** call tables Sales, Product, Customer and Date, and give columns plain names. Readers see these names.
- **Try it:** split your invoice data into a Sales table and a Customers table. Load both, open Model view and drag Customer from one table to the other to create the relationship.
@q
? What does a fact table hold? | One row for each event, with numbers and keys | One row for each product, with its description | Only the report colours | The list of users | Sales, invoice lines and calls are facts.
? Which is a dimension table? | Products | Sales lines | Payments received | Stock movements | Dimensions describe the who, what, where and when.
? What is a star schema? | A fact table surrounded by dimension tables | A single very wide table with every column in it | A chart shaped like a star | Five fact tables joined in a ring | It is the recommended shape for a Power BI model.
? In a one-to-many relationship, which side is "one"? | The dimension, where the key is unique | The fact table, where the key repeats on many rows | Whichever table was loaded first | The larger table | Each product appears once in Products and many times in Sales.
? In which direction does a filter normally flow? | From the one side to the many side | From the fact table to every dimension | In no direction | From the report to Power Query | Picking a customer filters that customer's sales.
? What does a many-to-many relationship often signal? | A missing table or a key that is not unique | A model that is perfectly designed and needs no change | A licence problem | A slow computer | Fix the keys or add a bridging dimension before accepting it.
? Why add a separate date table? | Time calculations become reliable | It makes the file open more slowly but look tidier | It replaces the fact table | It hides the data | A complete calendar linked to the facts supports months, quarters and year-to-date.
? Why hide ID columns from the report view? | Readers see only the fields that mean something | Hidden columns are deleted from the model to save space | It breaks the relationship on purpose | It changes the totals | The key still works. It is only removed from the field list.
? Why avoid one giant flat table? | It is larger, slower and harder to maintain | Power BI cannot load more than one hundred rows into a table | Flat tables cannot be charted | It is against the licence | Repeating customer and product details on every row wastes space and invites errors.
? Where do you create a relationship by dragging one field to another? | Model view | Report view's Format pane | The Power BI mobile app | The Publish dialog | Model view shows the tables as boxes you can link.

## a4 | Measures and first DAX | A
Calculations that change with the filters on the page.
@notes
- **DAX** (Data Analysis Expressions) is the formula language of Power BI. It looks like Excel but works on columns and tables, not on cells.
- **A measure** is a calculation worked out at the moment it is shown, for whatever is selected: this region, this month. Example: \`Total Sales = SUM(Sales[Amount])\`.
- **A calculated column** is worked out once for each row when the data loads, and stored. Example: \`Line Total = Sales[Qty] * Sales[Price]\`.
- **Rule of thumb:** use a *measure* for anything you add up, average or divide. Use a *column* only when you need a value on each row to slice or filter by.
- **Explicit measures:** write your own measures instead of dragging a number column into a visual. They have a name, a format and can be reused.
- **Core functions:** \`SUM\`, \`AVERAGE\`, \`MIN\`, \`MAX\`, \`COUNTROWS(Sales)\`, \`DISTINCTCOUNT(Sales[CustomerID])\`.
- **DIVIDE:** \`Margin % = DIVIDE([Profit], [Total Sales])\`. It returns blank instead of an error when the divisor is zero.
- **Filter context:** the set of filters in force where a number is shown: the slicers, the row of the table, the bar of the chart. The same measure gives a different answer in each.
- **CALCULATE** changes the filter context: \`Sales Curepipe = CALCULATE([Total Sales], Branch[Town] = "Curepipe")\`. It is the most important DAX function.
- **Time intelligence** needs a date table: \`Sales YTD = TOTALYTD([Total Sales], 'Date'[Date])\` and \`Sales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))\`.
- **Try it:** create the measures Total Sales and Number of Invoices. Put both on a table visual by customer and watch them change when you click a customer.
@q
? What is a measure? | A calculation worked out for the current filters | A value stored on every row when the data loads | A kind of chart | A relationship between two tables | Measures are evaluated at the moment they are displayed.
? When is a calculated column the right choice? | When you need a value on each row to slice by | When you want a grand total that follows the slicers | When you want the file to be smaller | Never | Columns are stored for each row. Totals and ratios belong in measures.
? Which measure adds up the Amount column of the Sales table? | Total = SUM(Sales[Amount]) | Total = Sales + Amount | Total = ADD(Amount, Sales, ALL) | Total = COUNTROWS(Sales) | Columns are written as Table[Column].
? Why use DIVIDE instead of the slash? | It handles division by zero | It is the only way to divide two columns in a model | It rounds to whole numbers | It is faster to type | DIVIDE returns blank, or a value you choose, when the divisor is zero.
? What is filter context? | The filters in force where a number is shown | The order in which the tables were loaded into the model | The colour theme | The licence of the reader | Slicers, rows and chart bars all filter the measure.
? What does CALCULATE do? | Evaluates a measure under changed filters | Adds two numbers and rounds the result to two decimals | Refreshes the data | Creates a relationship | It is how you compute a total for a fixed region, period or product.
? Which function counts the different customers who bought? | DISTINCTCOUNT | COUNTROWS | SUM | AVERAGE | It counts each CustomerID once.
? What do time intelligence functions such as TOTALYTD need? | A proper date table | A paid licence for every reader of the report | A pie chart | No relationships at all | They rely on a complete calendar linked to the facts.
? Why write explicit measures instead of dragging a number column into a visual? | They are named, formatted and reusable | Dragged columns always show the wrong total in a chart | Columns cannot be dragged | It makes refresh faster | An explicit measure is defined once and used consistently.
? The same measure shows 500 in one bar and 300 in another. Why? | Each bar applies a different filter | The measure is broken and should be deleted | The data was refreshed between the two bars | One bar is a calculated column | The measure is evaluated in the context of each bar.

## a5 | Choosing and building visuals | A
Picking the chart that answers the question.
@notes
- **Start from the question.** "Which branch sells most?" is a comparison. "Are sales rising?" is a trend. "What share is online?" is a part of a whole. The question chooses the visual.
- **Compare categories:** bar chart (long names read better on horizontal bars) or column chart. Sort from largest to smallest.
- **Trend over time:** line chart, with the date on the x-axis.
- **One headline number:** card. Show the key figures (sales, margin, number of customers) at the top of the page.
- **Detail:** *table* for a plain list, *matrix* for rows and columns with subtotals, like a PivotTable.
- **Part of a whole:** a pie or donut only with two or three slices. Otherwise use a bar chart.
- **Relationship between two numbers:** scatter chart. **Places:** map, when location is the point.
- **Build a visual:** click the visual type, then drag fields into its wells (axis, values, legend). Format it in the Format pane.
- **Titles that say something:** "Sales by branch, 2027" is better than "Chart 1". Remove clutter: needless gridlines, borders and legends.
- **Colour with purpose:** one colour for the series, a second only to draw attention. Do not rely on red and green alone, since some readers cannot tell them apart.
- **Honest axes:** bars start at zero. Do not mix two scales on one chart unless clearly labelled.
- **Try it:** on one page put a card for Total Sales, a bar chart of sales by customer sorted from largest, and a line chart by month.
@q
? Which visual shows a trend over time best? | Line chart | Pie chart | Card | Map | A line makes the direction of change easy to see.
? Which visual shows one headline figure? | Card | Matrix | Scatter chart | Line chart | A card displays a single number prominently.
? Which visual is closest to an Excel PivotTable? | Matrix | Card | Donut chart | Slicer | A matrix has row and column groups with subtotals.
? You compare sales across twelve branches with long names. Which visual reads best? | Horizontal bar chart, sorted | Pie chart with twelve slices | Twelve separate cards | A map of the world | Long labels fit beside horizontal bars, and sorting shows the ranking.
? When is a pie chart reasonable? | With two or three slices of one whole | With a trend across twenty-four months | With fifteen categories | With negative numbers | More slices than that are hard to compare.
? What should decide the choice of visual? | The question it must answer | The visual that looks most impressive on screen | The number of colours available | The order of the icons | Comparison, trend, share and relationship each have a suitable chart.
? Which is the better chart title? | Sales by branch, 2027 | Chart 1 | Visual | Data from the table named Sales in the model | A title should tell the reader what they are looking at.
? Why not rely on red and green alone? | Some readers cannot tell them apart | Red ink costs more when a page is printed | Power BI does not offer those colours | Green is reserved for totals | Colour vision deficiency is common. Add labels or use other cues.
? Which visual shows the relationship between price and quantity sold? | Scatter chart | Card | Donut chart | Table | Each point places one item on two numeric axes.
? Why should bars start at zero? | Their length is read as their size | The program cannot draw them otherwise | Zero is the most common value | It saves space on the page | A cut axis exaggerates small differences.

## a6 | Making reports interactive | A
Slicers, filters, drill-down and tooltips.
@notes
- **Cross-filtering:** click a bar and the other visuals on the page respond. *Edit interactions* (Format tab) sets whether each visual filters, highlights or ignores the click.
- **Slicers** are filters on the page that readers can see and use: a list, a drop-down, buttons or a date range.
- **Filters pane:** filters can apply to one *visual*, one *page* or *all pages*. You can lock or hide a filter from readers.
- **Sync slicers** (View tab) makes one slicer act on several pages.
- **Hierarchies and drill-down:** put Year, Quarter, Month on an axis. The arrows on the visual move down a level or expand all.
- **Drill-through:** right-click a customer and jump to a detail page filtered to that customer.
- **Tooltips:** hover over a point to see extra fields. A report page can itself be used as a tooltip.
- **Bookmarks** save a state of the page (filters, what is visible). **Buttons** can move to a bookmark or a page. Together they make simple navigation.
- **Top N filter:** show only the top 10 customers by sales.
- **Conditional formatting:** colour a table's values by rules, or show data bars and icons.
- **Do not overdo it:** every slicer and button is something a reader must understand. Keep to what the page needs.
- **Try it:** add a slicer for month to your page. Click a customer bar and see the other visuals react. Add a Top 5 filter to the bar chart.
@q
? What happens by default when you click a bar in one visual? | The other visuals on the page respond | Nothing until the report is published | The data is deleted | The page is printed | This is cross-filtering or cross-highlighting.
? What is a slicer? | A filter that readers can see and use on the page | A tool for splitting a column in Power Query | A type of licence | A DAX function | Slicers put filtering in the reader's hands.
? At which levels can the Filters pane apply a filter? | Visual, page and all pages | Only the whole report | Only one table of the model | Only the mobile view | Each level has its own section in the pane.
? What does drill-through do? | Jumps to a detail page filtered to the item chosen | Deletes the detail rows behind a total | Exports the data to Excel | Changes the chart type | It carries the selected item as a filter to another page.
? What does Sync slicers do? | Makes one slicer act on several pages | Sorts the slicer in alphabetical order | Refreshes the data every hour | Links two tables | The selection follows the reader from page to page.
? What does a bookmark save? | A state of the page, such as filters and visibility | A copy of the source data at a point in time | The password of the report | A list of readers | Buttons can return the page to a saved state.
? How do you show only the ten largest customers in a chart? | A Top N filter | A calculated table for each customer | Ten slicers | Deleting the others from the source | Top N filters by a measure such as Total Sales.
? What does drill-down need on the axis? | A hierarchy, such as Year then Month | A single text column with no levels | A measure | A slicer | The visual moves from one level to the next.
? What does Edit interactions control? | How each visual reacts to a click on another | Which users may open the report | The order of pages | The refresh schedule | You can set filter, highlight or none for each pair.
? Why limit the number of slicers and buttons? | Each one is something the reader must understand | Power BI allows only three on a page | They slow Power Query | They cost extra | A crowded page hides the message.

## a7 | Designing a page people can read | A
Layout, the order of reading and the story on the page.
@notes
- **Know the reader:** a director wants three numbers and what changed. An analyst wants detail. Build different pages for them.
- **One page, one question:** give each page a title that states its subject. Split a crowded page in two.
- **Reading order:** people scan from top left. Put the headline cards at the top, the main chart next and the detail table at the bottom.
- **Align and space:** use the grid and the Align buttons. Equal gaps and sizes look professional. Leave white space.
- **Few visuals:** five to eight on a page is plenty. More means slow loading and a tired reader.
- **Consistent format:** the same colour for the same thing on every page, the same number format (Rs 1.2M, not 1234567.891) and the same fonts. Use a theme.
- **Context for numbers:** a figure alone says little. Show it against a target, last year or last month.
- **Say the unit and the period:** "Sales, Rs million, January to March 2027".
- **Mobile layout:** View, Mobile layout lets you arrange the same visuals for a phone.
- **Accessibility:** add alt text to visuals, keep strong contrast and set the tab order.
- **Performance:** fewer visuals, measures instead of many calculated columns, and no unnecessary columns in the model.
- **Try it:** redesign your page with three cards across the top, the bar chart and line chart side by side, and a table below. Align everything and add a page title.
@q
? Where should the most important numbers go on a page? | Top left | Bottom right | On a hidden page | Inside a tooltip only | Readers start scanning at the top left.
? How many visuals suit one page? | About five to eight | At least twenty, so nothing is left out | Exactly one | As many as fit when made small | Too many slow the page and hide the message.
? Why show a figure against a target or last year? | A number alone has little meaning | Targets are required by the licence | It makes the card bigger | It hides poor results | Comparison tells the reader whether the figure is good or bad.
? What keeps colours and fonts the same on every page? | A theme | A slicer | A relationship | A bookmark | Themes apply a consistent set of formats to the report.
? What is the Mobile layout for? | Arranging the visuals for a phone screen | Building a second, separate report for tablets | Refreshing on mobile data | Sending text messages | The same visuals are placed in a tall, narrow canvas.
? A page tries to answer four different questions. What is the best fix? | Split it into several pages | Shrink every visual to half its size | Add more slicers | Remove the titles | One page should have one subject.
? Which number format is easiest to read on a card? | Rs 1.2M | 1234567.891 | 1.234567891E+06 | 1,234,567.8910 rupees and cents | Short, rounded figures with a unit are read at a glance.
? What does alt text do? | Describes a visual for screen reader users | Translates the report into French | Adds a second title | Locks the visual in place | It supports readers who cannot see the chart.
? Which change usually makes a page load faster? | Fewer visuals | More calculated columns | A larger font | More pages | Each visual sends its own query to the model.
? What should a page title state? | The subject, unit and period | The name of the author only | The file size | The version of Power BI used | The reader should know at once what the page covers.

## a8 | Publishing, refreshing and sharing safely | A
Getting the report to the right people, with current data and proper access.
@notes
- **Publish** (Home ribbon) sends the report and its semantic model to a **workspace** in the Power BI service.
- **Workspaces** are shared areas for a team. *My workspace* is personal and not for sharing team reports.
- **Workspace roles:** *Viewer* reads, *Contributor* edits content, *Member* also shares and adds people, *Admin* controls everything. Give the lowest role that does the job.
- **An app** packages a workspace's reports for a wider audience of readers, with its own navigation.
- **Scheduled refresh:** set the model to refresh at fixed times. A file or database inside the company network needs an **on-premises data gateway** so the service can reach it. Files on OneDrive or SharePoint refresh without one.
- **Row-level security (RLS):** roles with filters, so each manager sees only their own branch. Define roles in Desktop, assign people in the service and test with *View as*.
- **Export and subscriptions:** readers can export to Excel, PDF or PowerPoint, and subscribe to receive a page by email.
- **Publish to web** makes a report public to anyone with the link. Never use it for company or personal data.
- **Sensitive data:** apply the organisation's sensitivity labels, share with named people or groups, and follow the Data Protection Act 2017 for personal data.
- **Keep the .pbix** in a shared, backed-up place with a version in its name. The service is not your backup.
- **Try it:** if you have a work account, publish your report to My workspace and open it in a browser. List who in your team would need Viewer and who would need Member.
@q
? Where does Publish send a report? | To a workspace in the Power BI service | To every colleague's inbox as an attachment | To a USB drive | To Power Query | The report and its model are uploaded to the chosen workspace.
? Which workspace role should a colleague have who only reads reports? | Viewer | Admin | Member | Contributor | Give the lowest role that lets the person do their job.
? What is an on-premises data gateway for? | Letting the service refresh data held inside the company network | Printing reports on an office printer | Sending reports to mobile phones | Translating DAX into Excel formulas | The service cannot otherwise reach local files and databases.
? What does row-level security do? | Shows each person only the rows they may see | Hides the report from everyone except its author | Encrypts the .pbix file | Locks the colours of a page | Roles filter the data by user, for example by branch.
? Why is Publish to web dangerous for company data? | Anyone with the link can see it | It deletes the report after one day | It needs no internet | It stops the refresh | It creates a public link with no sign-in.
? What is an app in the Power BI service? | A packaged set of reports for readers | A DAX formula for totals | A type of slicer | A phone game | Apps distribute a workspace's content to a wider audience.
? How do you test row-level security in Desktop? | View as a role | Delete the role and publish again | Ask a colleague to guess | Export to PDF | View as shows the report as a member of the role would see it.
? A model reads an Excel file stored on OneDrive. What is true of its refresh? | It can refresh without a gateway | It can never be refreshed | It needs a new licence each time | It refreshes only when printed | Cloud sources are reachable directly by the service.
? Why keep the .pbix file in a shared, backed-up place? | It is the source needed for future changes | The service deletes reports every month | Readers need it to open the report | It holds the licences | Without it, rebuilding or changing the report is difficult.
? What is My workspace meant for? | Personal work, not team reports | Reports that the whole company relies on | Public reports on the web | Gateway settings | Team content belongs in a shared workspace that survives staff changes.
`;
