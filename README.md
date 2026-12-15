# Expense Tracker

A small app to keep track of what I spend each day, made with plain HTML, CSS and JavaScript.

Live: https://gokul-sys469.github.io/expense-tracker/

## What it does

- Add an expense with a name, amount and category
- Shows the total at the top
- Filter the history by category (the total updates too)
- Delete any expense
- Everything is saved in localStorage so it's still there after a refresh

## Running it

No setup needed. Clone the repo and open `index.html` in a browser, or just use the live link.

## What I learned

- Saving and loading arrays with `localStorage` and `JSON.stringify` / `JSON.parse`
- Using `textContent` instead of `innerHTML` for user input so typed HTML doesn't get rendered
- `Date.now()` is not a safe unique id if two things get added in the same millisecond

## Todo

- Monthly view
- Simple chart per category
