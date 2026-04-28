[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14503180)
# Code Challenge 09: React Navbar Component

## Getting Started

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

## Linting & Formatting the Code

```bash
npm run lint
npm run format
```

## Your task

1. Complete the **Navbar** component: `src/components/Navbar/Navbar.jsx`.
2. Style the **Navbar** component using CSS: `src/components/Navbar/Navbar.css`.

### **Component Properties**

Implement the component to accept the props below:

```js
Navbar.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
};
```

### **Component Structure**

Given the following props:

```js
const options = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];
```

The component should render the following structure:

```html
<!-- <Navbar options={options} /> -->
<nav data-testid="nav" class="navbar">
  <ul data-testid="ul">
    <li data-testid="li0">
      <a data-testid="a0" class="link" href="/">Home</a>
    </li>
    <li data-testid="li1">
      <a data-testid="a1" class="link" href="/about">About</a>
    </li>
    <li data-testid="li2">
      <a data-testid="a2" class="link" href="/contact">Contact</a>
    </li>
  </ul>
</nav>
```

### **Navbar Component Behavior**

The Navbar component is designed to render a navigation bar with a list of clickable options.

1. The component expects an array of `options` as props, where each option should be an object containing a `path` and
   a `label`.
2. Each option is rendered as a clickable link (`<a>` tag) within a list item (`<li>` tag).
3. The `path` prop of each option specifies the URL to navigate to when the link is clicked.
4. The `label` prop of each option specifies the text content of the link.
5. The Navbar component renders a `<nav>` tag with a class name of `navbar`.
6. Inside the navbar, it renders an unordered list (`<ul>`) with a class name of `navbar ul`.
7. Each list item (`<li>`) contains an anchor (`<a>`) tag with a class name of `link`, representing a navigation option.
8. The `data-testid` attribute is used for testing purposes to identify specific elements within the component.
9. The Navbar component validates that the `options` prop is an array of objects, each containing `path` and `label`
   properties, and it is required.

### Component Styling

Apply CSS styling to the component to ensure it has the appearance described below:

**Navbar Styles (`navbar`):**

- `display`: `inline-block` - Renders the navbar as an inline block element.
- `background-color`: `#f8fafc` - Sets the background color of the navbar to a light gray.
- `border-radius`: `48px` - Applies a border radius of 48 pixels to create a rounded shape.
- `border-color`: `#d4d4d8` - Sets the border color of the navbar to a light gray.
- `border-style`: `solid` - Sets the border style to solid.
- `border-width`: `1px` - Sets the border width to 1 pixel.

**Navbar List Styles (`navbar ul`):**

- `display`: `flex` - Arranges navbar items in a flex container.
- `column-gap`: `24px` - Applies a gap of 24 pixels between columns.
- `padding`: `0 24px` - Adds padding of 24 pixels on the left and right sides.
- `justify-content`: `center` - Centers navbar items horizontally.
- `align-items`: `center` - Centers navbar items vertically.
- `height`: `32px` - Sets the height of the navbar to 32 pixels.

**Link Styles (`link`):**

- `color`: `#27272a` - Sets the text color of the links to dark gray.

**Link Hover Styles (`link:hover`):**

- `text-decoration`: `underline` - Underlines the link text on hover.
- `text-decoration-color`: `#38bdf8` - Sets the color of the underline to a light blue.

**Link Active Styles (`link:active`):**

- `color`: `#38bdf8` - Sets the text color of the link to a light blue when clicked.
- `text-decoration`: `none` - Removes text decoration when link is active.

---

## Preview

![Preview](https://github.com/Ensign-College/CS220-CC-09/assets/4071288/cc12cce3-d28f-4cc6-9eac-cebbdd4d580b)

