[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14504895)
# Code Challenge 11: React ArticleCard Component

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

1. Complete the **ArticleCard** component: `src/components/ArticleCard/ArticleCard.jsx`.
2. Style the **ArticleCard** component using CSS: `src/components/ArticleCard/ArticleCard.css`.

#### **ArticleCard Component Requirements**

Implement the ArticleCard component to accept the props below:

```js
ArticleCard.propTypes = {
  date: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  link: PropTypes.string,
};
```

Set default values for the props using `defaultProps`:

```js
ArticleCard.defaultProps = {
  link: '#',
};
```

### ArticleCard Component Styling

Apply CSS styling to the ArticleCard component to ensure it has the appearance described below:

**Card Styling (`article-card`):**

- `display`: Set to `flex` to create a flexible layout.
- `flex-direction`: Set to `column` to arrange the content vertically.
- `padding`: Apply `24px` of vertical padding and `32px` of horizontal padding to create spacing inside the card.
- `border`: Add a `1px` solid border with a color of `#e0e0e0` to create a border around the card.
- `border-radius`: Set to `6px` for slightly rounded corners.
- `width`: Set to `100%` to make the card responsive within its container.
- `max-width`: Limit the maximum width to `360px` to control the card's width.
- `box-shadow`: Apply a subtle box shadow with a value of `0 0 10px rgba(0, 0, 0, 0.1)` for depth.

**Header Section (`article-card-header time`):**

- `font-size`: Set to `14px`.
- `text-transform`: Set to `uppercase`.
- `color`: Use `#A1A1AA`.
- `border-left`: left border with a color of `#E4E4E7` and `4px` `solid` border-left style.
- `padding-left`: Apply `8px` of padding on the left.

**Header Section (`article-card-header h2`):**

- `font-size`: Set to `24px`.
- `text-transform`: Set to `capitalize`.
- `margin`: Apply `16px` of margin at the top and `0` at the bottom.
- `font-weight`: Set to `bold`.

**Content (`.article-card p`):**

- `font-size`: Set to `16px`.
- `color`: Use `#333`.
- `line-height`: Set to `1.5` for readability.
- `margin`: Apply `0` at the top, right, and left, and `16px` at the bottom.

**Read More Link (`.article-card a`):**

- `font-size`: Set to `16px`.
- `font-weight`: Set to `bold`.
- `color`: Use `#007bff` for a link-like appearance.

**Read More Link Hover (`.article-card a:hover`):**

- `text-decoration`: Set to `underline` on hover.

---

## Preview

![Preview](https://github.com/Ensign-College/CS220-CC-11/assets/4071288/037cdc52-ea55-4585-9f32-7e64e2e829bc)

