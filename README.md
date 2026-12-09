# Envelope Budget App

A clean, interactive web application built with vanilla JavaScript, HTML5, and CSS3 that enables users to manage monthly cash flow using the envelope budgeting methodology. Users can enter baseline income and fixed rent, dynamically append line items across spending and income envelopes, and receive instant surplus or deficit calculations.

---

## Features

- **Dynamic Envelope Entries:** Add unlimited custom line items (name and dollar amount) to *Food & Groceries*, *Utilities & Bills*, *Entertainment & Leisure*, and *Additional Income* envelopes.
- **Regex Input Sanitization & Validation:** Strips whitespace and stray mathematical signs (`+`, `-`) while rejecting scientific notation inputs (e.g., `1e5`) with user feedback alerts.
- **Real-Time Financial Summary:** Computes total income, total expenses, and net remaining balance, dynamically styling the result as either a **Surplus** or **Deficit**.
- **Full State Reset:** Clears all dynamically injected DOM nodes, resets base input fields, and hides the output container in a single click.

---

## Tech Stack

- **HTML5:** Semantic form structure (`<fieldset>`, `<legend>`, `<label>`) for accessible data entry.
- **CSS3:** Custom properties (CSS variables), responsive dark-mode UI, and state-driven utility classes (`.surplus`, `.deficit`, `.hide`).
- **JavaScript (ES6+):** DOM manipulation (`insertAdjacentHTML`, `querySelectorAll`, `Array.from`), event delegation, and regular expressions.

---

## Project Structure

```text
envelope-budget-calculator/
├── index.html      # Application markup and envelope form layout
├── styles.css      # Dark-mode styling and status state themes
├── script.js       # Input sanitization, calculation engine, and DOM updates
└── README.md       # Project documentation
