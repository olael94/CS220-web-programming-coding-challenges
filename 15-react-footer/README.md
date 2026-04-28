[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14514323)
# Code Challenge 15: React Footer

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

## Linting & Formatting the Code

```bash
npm run lint
npm run format
```

## Your task

1. Complete the **Footer** component: `src/components/Footer/Footer.jsx`.
2. Style the **Footer** component using CSS: `src/components/Footer/Footer.css`.

### **Component Properties**

Import PropTypes after the css import (in past code challenges this was already done):

```
import './Footer.css';
import PropTypes from 'prop-types';
```

Implement the component to accept the props below:

```js
Footer.propTypes = {
  links: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    })
  ),
};
```

Set default values for the props using `defaultProps`:

```js
Footer.defaultProps = {
  links: [],
};
```

### **Component Structure**

The component should render the following structure:

```html

<footer data-testid="footer" class="footer">
  <ul>
    <!-- render the links passed as props -->
    <li data-testid="footerLink0"><a href="link1-url">Link 1 Name</a></li>
    <li data-testid="footerLink1"><a href="link2-url">Link 2 Name</a></li>
    <!-- other links... -->
  </ul>
  <!-- use javascript to get the current year -->
  <p data-testid="footerContent">© 2024</p>
</footer>
```

### **Component Behavior**

The Footer component renders a footer section at the bottom of a webpage, displaying a list of links and copyright
information.

- The Footer component receives an array of links as props.
- Each link is represented as an object with two properties: `title` (the title of the link) and `url` (the URL the
  link points to).
- The component maps over the provided array of links and renders each link as an anchor `<a>` tag within a
  list `<ul>`.
- The Footer component displays the current year dynamically using JavaScript's `Date()` function.
- The footer content is structured using semantic HTML elements for accessibility and SEO optimization.

### Component Styling

Apply CSS styling to the component to ensure it has the appearance described below:

**Footer Styles (`footer`):**

- `display`: `flex` - Use flexbox to arrange footer content.
- `flex-direction`: `row` - Arrange footer content in a row layout.
- `justify-items`: `center` - Align footer items horizontally in the center.
- `justify-content`: `space-between` - Distribute footer items evenly along the main axis.
- `background-color`: `#f8f9fa` - Set the background color of the footer to a light gray.
- `padding`: `24px 40px` - Apply 24 pixels of padding on the top and bottom, and 40 pixels on the left and right of the
  footer.
- `border-top`: `1px solid #e9ecef` - Apply a 1 pixel solid border on the top of the footer with a light gray color.

**Footer List Styles (`footer ul`):**

- `display`: `flex` - Use flexbox to arrange footer list items.
- `flex-direction`: `row` - Arrange footer list items in a row layout.
- `align-items`: `center` - Align footer list items vertically in the center.
- `column-gap`: `24px` - Apply 24 pixels of gap between columns in the footer list.

**Footer Link Styles (`footer ul a`):**

- `color`: `#555` - Set the color of the footer links to dark gray.
- `text-decoration`: `none` - Remove underline from the footer links.

**Footer Link Hover Styles (`footer ul a:hover`):**

- `color`: `#333` - Set the color of the footer links to a slightly darker shade of gray on hover.
- `text-decoration`: `underline` - Underline the footer links on hover.

**Footer Paragraph Styles (`footer p`):**

- `color`: `#777` - Set the color of the footer paragraphs to light gray.
- `font-size`: `14px` - Set the font size of the footer paragraphs to 14 pixels.
- `margin`: `0` - Remove margin from the footer paragraphs.

---

## Preview

![Preview](https://github.com/Ensign-College/CS220-CC-15/assets/4071288/1a44c35c-ee77-4b9c-9ec5-ed6fd8bb3615)
