export const DATA_KNOWLEDGE: Record<string, { keywords: string[]; response: string }> = {
    sql_basics: {
        keywords: ['sql', 'database', 'query', 'select', 'join', 'mysql', 'postgres', 'sqlite'],
        response: `🗄️ SQL — Talk to Databases

SQL (Structured Query Language) lets you create, read, update, and delete data in databases.

Basic Queries:
\`\`\`sql
-- Select all columns from a table
SELECT * FROM users;

-- Select specific columns with condition
SELECT name, email FROM users WHERE age > 18;

-- Sort results
SELECT * FROM products ORDER BY price DESC;

-- Limit results
SELECT * FROM posts LIMIT 10;

-- Count, Sum, Average
SELECT COUNT(*) FROM users;
SELECT AVG(salary) FROM employees;
SELECT department, SUM(salary) FROM employees GROUP BY department;
\`\`\`

INSERT, UPDATE, DELETE:
\`\`\`sql
INSERT INTO users (name, email, age) VALUES ('Alice', 'alice@mail.com', 25);

UPDATE users SET age = 26 WHERE name = 'Alice';

DELETE FROM users WHERE id = 5;
\`\`\`

JOINs (combine tables):
\`\`\`sql
-- INNER JOIN: only matching rows
SELECT orders.id, users.name, orders.total
FROM orders
INNER JOIN users ON orders.user_id = users.id;

-- LEFT JOIN: all from left + matching right
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON users.id = orders.user_id;
\`\`\`

Create Table:
\`\`\`sql
CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    gpa DECIMAL(3,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

Key Points:
- SELECT = read, INSERT = create, UPDATE = modify, DELETE = remove
- WHERE filters rows, ORDER BY sorts, GROUP BY aggregates
- JOIN combines data from multiple tables
- Use indexes for faster queries on large tables
- Always use WHERE with UPDATE/DELETE to avoid affecting all rows!`
    },

    excel_basics: {
        keywords: ['excel', 'spreadsheet', 'vlookup', 'pivot table', 'xlookup', 'formula'],
        response: `📊 Excel — Master Data with Spreadsheets

Excel is the world's most used data tool. Here are the essential formulas and features:

Essential Formulas:
- SUM(A1:A10) — Add all values
- AVERAGE(A1:A10) — Mean value
- COUNT(A1:A10) — Count numbers
- COUNTA(A1:A10) — Count non-empty cells
- MAX(A1:A10), MIN(A1:A10) — Biggest/smallest
- IF(A1>90, "Pass", "Fail") — Conditional logic

Text Formulas:
- CONCATENATE(A1, " ", B1) or A1 & " " & B1
- LEFT(A1, 5) — First 5 characters
- RIGHT(A1, 3) — Last 3 characters
- LEN(A1) — Length of text
- UPPER(A1), LOWER(A1), PROPER(A1)
- TRIM(A1) — Remove extra spaces

Lookup Formulas:
- VLOOKUP(value, table, col, FALSE) — Vertical lookup
- HLOOKUP(value, table, row, FALSE) — Horizontal lookup
- INDEX(range, MATCH(value, column, 0)) — Flexible lookup
- XLOOKUP(value, lookup_range, return_range) — Modern replacement

Date Formulas:
- TODAY() — Current date
- NOW() — Current date and time
- DATEDIF(start, end, "Y") — Years between dates
- YEAR(A1), MONTH(A1), DAY(A1)

Pivot Tables (5 steps):
1. Select your data
2. Insert > Pivot Table
3. Drag fields to Rows, Columns, Values
4. Choose aggregation (Sum, Count, Average)
5. Filter and sort as needed

Keyboard Shortcuts:
- Ctrl+C/V/X — Copy, Paste, Cut
- Ctrl+Z — Undo
- Ctrl+Shift+L — Toggle filters
- Alt+= — Auto-sum
- F4 — Toggle absolute reference
- Ctrl+; — Insert today's date

Pro Tips:
- Use Ctrl+T to convert data into a Table (auto-formatting, auto-expanding)
- Named ranges make formulas readable
- Conditional formatting highlights patterns visually
- Data validation prevents bad input`
    },

    powerbi: {
        keywords: ['power bi', 'powerbi', 'dax', 'dashboard', 'visualization', 'business intelligence'],
        response: `📈 Power BI — Build Interactive Dashboards

Power BI turns raw data into stunning, interactive visual reports.

Getting Started:
1. Connect to data (Excel, SQL, CSV, cloud services)
2. Transform data in Power Query (clean, merge, reshape)
3. Build relationships between tables
4. Create measures with DAX
5. Design visualizations and dashboards

Key DAX Formulas:
- Total Sales = SUM(Sales[Amount])
- Average Price = AVERAGE(Products[Price])
- Count Orders = COUNTROWS(Orders)
- Year-over-Year = CALCULATE(SUM(Sales[Amount]), SAMEPERIODLASTYEAR(Calendar[Date]))
- Running Total = CALCULATE(SUM(Sales[Amount]), FILTER(ALL(Calendar[Date]), Calendar[Date] <= MAX(Calendar[Date])))

Common Visualizations:
- Bar/Column charts — Compare categories
- Line charts — Show trends over time
- Pie/Donut — Show proportions (use sparingly!)
- Cards — Display single KPIs
- Tables/Matrices — Detailed data
- Maps — Geographic data
- Slicers — Interactive filters

Power Query Tips:
- Remove duplicates and blank rows first
- Split columns by delimiter
- Unpivot columns for better data structure
- Merge queries to combine tables
- Always name your steps clearly

Best Practices:
- Keep dashboards simple (5-7 visuals max per page)
- Use consistent colors across reports
- Add tooltips for extra context
- Create a date table for time intelligence
- Use bookmarks for interactive storytelling
- Optimize with aggregations for large datasets`
    },
};
