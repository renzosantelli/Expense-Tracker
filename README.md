# Expense Tracker

A lightweight, fast, and responsive personal finance web application designed to help you log, categorize, and analyze your daily expenses directly from your browser.

🔗 **[Live Demo — Try Expense Tracker here](https://renzosantelli.github.io/Expense-Tracker/)**

---

## 🚀 What It Does

Expense Tracker provides an intuitive interface to keep full control over your personal spending without needing an account or an internet connection after loading:

* **Real-Time Expense Logging:** Quickly add expenses with a description, amount, and category, featuring input validation to prevent invalid entries.
* **Dynamic Totals & Breakdowns:** Automatically calculates your overall spending and displays a category-by-category breakdown that updates dynamically based on your active time filters.
* **Custom Categories:** Comes with default categories (*Ocio*, *Comida*) and allows you to create and save your own custom categories on the fly.
* **Advanced Filtering & Sorting:**
  * Filter expenses by category.
  * Sort entries by creation order, highest-to-lowest amount, or lowest-to-highest amount.
  * Filter by quick time ranges (*All time*, *This Week*, *This Month*) or drill down into specific **Months** and **Years**.
* **Keyboard Shortcuts:** Built for speed with built-in keyboard navigation:
  * `Alt + A`: Focus the Description input.
  * `Alt + S`: Focus the Amount input.
  * `Esc`: Clear all form inputs and error alerts.
* **Local Persistence:** Uses the browser's `localStorage` API so all your expenses and custom categories remain saved across sessions.

---

## 🎨 How It Is Designed

The project is built using pure, dependency-free web technologies with a focus on clean architecture, accessibility, and modern UI principles:

* **Tech Stack:** Semantic **HTML5**, modern **CSS3**, and **Vanilla JavaScript (ES6+)**—zero external frameworks or libraries required.
* **Visual & UI Design:**
  * Clean, card-based layout centered on a soft neutral background (`#eef1f5`) with crisp white surfaces and subtle elevation.
  * High-contrast typography pairing **Instrument Sans** for clean UI readability and **DM Mono** (with `tabular-nums`) for aligned financial figures.
  * Responsive Flexbox layout that adapts seamlessly from desktop screens down to mobile devices.
* **Accessibility & UX:** Proper ARIA/semantic table structures, clear `:focus-visible` states, `inputmode="decimal"` for mobile numeric keypads, and instant visual feedback.

---

## 👨‍💻 Author

Developed by **Renzo Santelli**.

* **GitHub:** [@renzosantelli](https://github.com/renzosantelli)
* **Live Project:** [https://renzosantelli.github.io/Expense-Tracker/](https://renzosantelli.github.io/Expense-Tracker/)