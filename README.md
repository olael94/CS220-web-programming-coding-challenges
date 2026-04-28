# CS220 Coding Challenges

18 coding challenges completed in **CS220 – Web Development** at Ensign College.
Covers JavaScript fundamentals (CC 01–07) and React component development (CC 08–18).

| # | Challenge | Topics |
|---|-----------|--------|
| 01 | [01-javascript-objects](./01-javascript-objects) | Classes, constructors, methods |
| 02 | [02-template-literals](./02-template-literals) | Template strings, object data |
| 03 | [03-dom-manipulation](./03-dom-manipulation) | createElement, classList, appendChild |
| 04 | [04-tax-calculator](./04-tax-calculator) | Array reduce, arithmetic, number formatting |
| 05 | [05-array-methods](./05-array-methods) | sort, pop, push, splice, indexOf |
| 06 | [06-html-from-objects](./06-html-from-objects) | Iterating objects, dynamic HTML generation |
| 07 | [07-event-listeners](./07-event-listeners) | querySelector, addEventListener, form submit |
| 08 | [08-react-button](./08-react-button) | React components, props, onClick, CSS |
| 09 | [09-react-navbar](./09-react-navbar) | Props, array mapping, conditional rendering |
| 10 | [10-react-dropdown](./10-react-dropdown) | useState, toggle behavior, event handling |
| 11 | [11-react-article-card](./11-react-article-card) | Component composition, PropTypes |
| 12 | [12-react-signup-widget](./12-react-signup-widget) | useState, async/await, form validation |
| 13 | [13-react-work-widget](./13-react-work-widget) | Props with arrays of objects, list rendering |
| 14 | [14-react-skills-widget](./14-react-skills-widget) | Dynamic inline styles, progress bars |
| 15 | [15-react-footer](./15-react-footer) | Dynamic year, link rendering |
| 16 | [16-react-theme-switcher](./16-react-theme-switcher) | useEffect, useMemo, system color scheme |
| 17 | [17-react-project-card](./17-react-project-card) | External links, CSS text-overflow |
| 18 | [18-react-uses-section](./18-react-uses-section) | Nested components, grouped data rendering |

## Getting started

Each challenge is self-contained. To run any of them, `cd` into the folder,
install its dependencies, and start the dev server:

```bash
cd 08-react-button
npm install
npm run dev
```

Then open your browser at the URL shown in the terminal (usually `http://localhost:5173`).

To run tests for a challenge:

```bash
cd 08-react-button
npm test          # unit tests
npm run test:e2e  # end-to-end tests (React challenges only)
```

## Project structure

Each folder contains its own `src/`, `package.json`, `vite.config.js`, and `tests/` — fully self-contained, no root-level install needed.

## Tech Stack

- **Vanilla JS** (CC 01–07): ES6+, DOM API, Vite
- **React** (CC 08–18): React 18, Vite, PropTypes, CSS
- **Testing**: Vitest, Playwright
- **Tooling**: ESLint, Prettier
