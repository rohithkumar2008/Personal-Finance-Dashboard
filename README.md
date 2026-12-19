# Personal Finance Dashboard

> JavaScript Capstone Project | KG College of Arts and Science

A vanilla HTML, CSS, and JavaScript dashboard for tracking net worth, income, expenses, assets, liabilities, goals, debt payoff, and financial health.

## Live Demo

- Netlify: Coming soon
- Vercel: Coming soon
- GitHub: https://github.com/rohithkumar2008/Personal-Finance-Dashboard

## Problem Statement

Many people record income and expenses but do not clearly understand their overall financial health. This dashboard brings assets, liabilities, transactions, goals, and debt information together so the user can see net worth, savings behaviour, goal progress, and the effect of future financial decisions.

## Planned Features

- [ ] Net worth calculation with monthly snapshots
- [ ] Income, expense, and transfer transactions
- [ ] Transfer-safe account updates that do not change net worth
- [ ] Assets and liabilities management
- [ ] EMI and debt payoff projection
- [ ] Financial goals with early/late projection
- [ ] Financial health score with visible breakdown
- [ ] Finance simulator with sliders
- [ ] Monthly and yearly reports with print support
- [ ] CSV/JSON export and validated import
- [ ] Demo dataset and reset option
- [ ] Responsive design for mobile and desktop

## Tech Stack

- HTML5
- CSS3 with Flexbox, Grid, custom properties, and media queries
- Vanilla JavaScript
- Browser `localStorage`
- Chart.js for charts

No frontend framework, CSS framework, or jQuery is used.

## Folder Structure

```text
personal-finance-dashboard/
├── index.html
├── pages/
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── storage.js
│   └── ui.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── data/
│   └── seed.json
├── README.md
├── .gitignore
├── netlify.toml
└── vercel.json
```

## How to Run Locally

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension.

## Important Formulas

```text
Net Worth = Total Assets - Total Liabilities
Savings Rate = (Income - Expenses) / Income x 100
```

The EMI, debt payoff, goal projection, health score, and simulator formulas will be documented here as those features are completed.

## Known Limitations

- Data is stored in the browser's `localStorage`, so it is not automatically synced between devices.
- Clearing browser site data can remove saved finance records unless the user exports a backup.

## AI Tool Usage Declaration

AI assistance is being used for planning, code guidance, testing, and documentation support. The project code is kept simple and readable so it can be reviewed, edited, and explained during the viva.

## Current Status

Step 1 created the handbook folder structure and complete dashboard HTML sections. Step 2 adds the mobile-first responsive CSS design. JavaScript features will be added in separate step-by-step commits.
