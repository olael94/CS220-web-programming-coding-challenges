[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14648847)
# Code Challenge 17: React ProjectCard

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

1. Complete the **ProjectCard** component: `src/components/ProjectCard/ProjectCard.jsx`.
2. Style the **ProjectCard** component using CSS: `src/components/ProjectCard/ProjectCard.css`.

### **Component Properties**

Implement the component to accept the props below:

```js
ProjectCard.propTypes = {
  logo: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  link: PropTypes.string,
};
```

Set default values for the props using `defaultProps`:

```js
ProjectCard.defaultProps = {
  link: '#',
};
```

### **Component Structure**

The component should render the following structure:

```html

<div data-testid="projectCard" class="project-card">
  <div>
    <img data-testid="projectCardLogo" src="/company-logo.png" alt="Company name Logo" class="project-card-logo">
    <h2 data-testid="projectCardName">Company name</h2>
  </div>
  <div>
    <p data-testid="projectCardContent">
      {/* Project content goes here */}
    </p>
    <a data-testid="projectCardLink" href="https://company-url.com" target="_blank" rel="noreferrer">
      <img src="/link.svg" alt=""> View Project
    </a>
  </div>
</div>
```

### **Component Behavior**

The ProjectCard component is designed to represent a project with a logo, name, brief description, and a link to view
the project.

- The component displays a logo image representing the project. The logo is specified using the `logo` prop, which
  should be a URL to the image file.
- The logo is displayed within a circular container with a border.
- The component displays the name of the project using the `name` prop.
- The project name is rendered as a heading `<h2>` element.
- A brief description of the project is displayed using the `content` prop.
- The content is limited to **three lines** and displayed with **ellipsis** for overflow using CSS text-overflow
  properties.
- The component includes a link to view the project using the `link` prop.
- The link is rendered as an anchor `<a>` tag with the text "View Project" and an icon indicating a link.
- The link opens in a new tab (`target='_blank'`) and uses the `rel='noreferrer'` attribute for security.

### Component Styling

Apply CSS styling to the component to ensure it has the appearance described below:

**Project Card Container (`project-card`):**

- `display`: `flex` - Utilized for flexible layout.
- `flex-direction`: `column` - Arranges content vertically within the card.
- `padding`: `24px` - Provides internal spacing within the card.
- `border`: `1px solid #e0e0e0` - Applies a 1 pixel solid border with a light gray color.
- `border-radius`: `6px` - Rounds the corners of the card with a border radius of 6 pixels.
- `width`: `100%` - Sets the width of the card to 100% of its container.
- `max-width`: `420px` - Limits the maximum width of the card to 420 pixels.
- `row-gap`: `12px` - Adds 12 pixels of gap between rows.
- `box-shadow`: `0 0 10px 0 rgba(0, 0, 0, 0.1)` - Applies a subtle box shadow for depth.

**Project Card Logo (`project-card-logo`):**

- `width`: `64px` - Sets the width of the project card logo to 64 pixels.
- `height`: `64px` - Sets the height of the project card logo to 64 pixels.
- `border-radius`: `50%` - Rounds the corners of the project card logo to form a circle.
- `padding`: `4px` - Adds internal padding around the logo.
- `border`: `2px solid #e0e0e0` - Applies a 2 pixel solid border with a light gray color.

**Project Card Title (`project-card h2`):**

- `margin-top`: `8px` - Sets top margin of the project card title to 8 pixels.
- `margin-bottom`: `0` - Removes bottom margin of the project card title.
- `margin-left`: `0` - Removes left margin of the project card title.
- `margin-right`: `0` - Removes right margin of the project card title.
- `font-size`: `24px` - Sets the font size of the project card title to 24 pixels.
- `font-weight`: `bold` - Applies bold font weight to the project card title.
- `color`: `#333` - Sets the color of the project card title to dark gray.

**Project Card Content (`project-card p`):**

- `font-size`: `16px` - Sets the font size of the project card content to 16 pixels.
- `color`: `#777` - Sets the color of the project card content to light gray.
- `overflow`: `hidden` - Hides overflowing content.
- `display`: `-webkit-box` - Sets the display property to support webkit-based browsers.
- `-webkit-box-orient`: `vertical` - Arranges the content vertically.
- `-webkit-line-clamp`: `3` - Limits the content to 3 lines before truncation.

**Project Card Link (`project-card a`):**

- `display`: `inline-flex` - Sets the display property to inline-flex for flexible layout.
- `align-items`: `center` - Aligns items vertically in the center.
- `font-size`: `16px` - Sets the font size of the project card link to 16 pixels.
- `color`: `#555` - Sets the color of the project card link to dark gray.
- `text-decoration`: `none` - Removes underlines from the project card link.
- `padding-bottom`: `4px` - Adds bottom padding to the project card link.
- `border-bottom`: `1px solid transparent` - Sets a transparent bottom border initially.

**Project Card Link Image (`project-card a img`):**

- `width`: `16px` - Sets the width of the card link image
- `height`: `16px` - Sets the height of the card link image
- `margin-right`: `8px` - Sets the right margin of the card link image

**Project Card Link Hover (`project-card a:hover`):**

- `font-size`: `16px` - Sets the font size of the project card link to 16 pixels on hover.
- `color`: `#000` - Sets the color of the project card link to black on hover.
- `border-bottom`: `1px solid #000` - Adds a solid black bottom border on hover.

---

## Preview

![Preview](https://github.com/Ensign-College/CS220-CC-17/assets/4071288/2668e4c5-cf5c-46ab-802e-ac7c3a396c9b)
