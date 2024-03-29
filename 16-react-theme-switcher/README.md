[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14515131)
# Code Challenge 16: React ThemeSwitcher Component

### Getting Started

Install dependencies:

```bash
npm install
```

Start the server on http://localhost:3000:

```bash
npm run dev
```

Run unit tests:

```bash
npm test
```

### Linting & Formatting the Code

```bash
npm run lint
npm run format
```

### Your task

1. Complete the **ThemeSwitcher** component: `src/components/ThemeSwitcher/ThemeSwitcher.jsx`.
2. Style the **ThemeSwitcher** component using CSS: `src/components/ThemeSwitcher/ThemeSwitcher.css`.

#### **ThemeSwitcher Component Requirements**

Import PropTypes after the css import (in past code challenges this was already done):

```js
import './ThemeSwitcher.css';
import PropTypes from 'prop-types';
```

Implement the ThemeSwitcher component to accept the props below:

```js
ThemeSwitcher.propTypes = {
  darkClassName: PropTypes.string,
};
```

Set default values for the props using `defaultProps`:

```js
ThemeSwitcher.defaultProps = {
  darkClassName: 'dark',
};
```

**Behavior:**

1. The component should check the user's preferred color scheme when it mounts.
2. If the user prefers dark mode based on their system settings (`prefers-color-scheme: dark`), the component should
   initialize in dark mode. Otherwise, it should initialize in light mode.
3. When the user clicks the button, the component should toggle the dark mode by adding or removing the `dark` class
   from the `body` element.
4. The button should display "To Dark Mode" when the application is in light mode and "To Light Mode" when in dark mode.

### ThemeSwitcher Component Styling

Apply CSS styling to the ThemeSwitcher Menu component to ensure it has the appearance described below:

**Default Button Styles (`.btn`):**

- `padding`: Apply `0.5rem` of vertical padding and `1rem` of horizontal padding to create spacing inside the button.
- `border-radius`: Use `0.25rem` as the border radius for slightly rounded corners.
- `cursor`: Set to `pointer` to indicate that the button is clickable.
- `font-size`: Apply a font size of `1rem` for text inside the button.
- `margin`: Add `0.5rem` of margin around the button to create spacing between buttons.
- `background-color`: Set the background color to `#491eff`.
- `color`: Set the text color to `#d4dbff`.

**Dark Mode Button Styles (`.dark .btn`):**

For dark mode, the button styles will change as follows:

- `background-color`: Change the background color to `#7582ff`.
- `color`: Change the text color to `#050617`.

---

## Preview

![Preview](https://github.com/Ensign-College/CS220-CC-16/assets/4071288/25cd6471-5864-4dd9-bb49-3f57bd2f0041)


