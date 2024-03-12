[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14261733)
# Code Challenge 08: React Button Component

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

Run e2e tests:

```bash
npm run test:e2e
```

### Linting & Formatting the Code

```bash
npm run lint
npm run format
```

### Your task

1. Complete the **Button** component: `src/components/Button/Button.jsx`.
2. Style the **Button** component using CSS: `src/components/Button/Button.css`.

### **Component Properties**

Implement the component to accept the props below:

```js
Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
};
```

Set default values for the props using `defaultProps`:

```js
Button.defaultProps = {
  onClick: () => {
  },
};
```

### **Component Structure**

The component should render the following structure:

```html

<button data-testid="button" class="btn">Click me</button>
```

### **Component Behavior**

- The component renders a `<button>` element with the class name `btn`.
- The button's text content is specified by the `children` prop.
- Clicking the button triggers the provided `onClick` event handler function.
- The button element includes a `data-testid` attribute with the value "button" for easy identification and testing
  purposes.

### Component Styling

Apply CSS styling to the component to ensure it has the appearance described below:

**Button Styles (`btn`):**

- `padding`: `8px 12px` - Apply 8 pixels of padding on the top and bottom, and 12 pixels on the left and right sides of
  the button.
- `border-radius`: `6px` - Round the corners of the button with a border radius of 6 pixels.
- `border-width`: `1px` - Set the border width of the button to 1 pixel.
- `border-style`: `solid` - Apply a solid border style to the button.
- `border-color`: `#d4d4d8` - Set the color of the button border to a light gray shade.
- `color`: `#18181b` - Set the text color of the button to a dark gray shade.
- `background`: `white` - Set the background color of the button to white.

**Button Hover Styles (`btn:hover`):**

- `background`: `#f2f2f7` - Change the background color of the button to a light gray shade on hover.

**Button Active Styles (`btn:active`):**

- `background`: `#e5e5ea` - Change the background color of the button to a slightly darker shade of gray when it is
  active.

---

### Preview

![Preview](https://github.com/Ensign-College/CS220-CC-08/assets/4071288/6ba3ca19-9643-4b27-8348-ccdabb3a2cf3)

