[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14505779)
# Code Challenge 13: React Work Widget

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

1. Complete the **WorkWidget** component: `src/components/WorkWidget/WorkWidget.jsx`.
2. Style the **WorkWidget** component using CSS: `src/components/WorkWidget/WorkWidget.css`.

### **Component Properties**

Implement the component to accept the props below:

```js
WorkWidget.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  experiences: PropTypes.arrayOf(
    PropTypes.shape({
      logo: PropTypes.string.isRequired,
      organization: PropTypes.string.isRequired,
      jobTitle: PropTypes.string.isRequired,
      startYear: PropTypes.number.isRequired,
      endYear: PropTypes.number || null,
    })
  ),
};
```

Set default values for the props using `defaultProps`:

```js
WorkWidget.defaultProps = {
  experiences: [],
};
```

### **Component Structure**

The component should render the following structure:

```html

<section data-testid="workWidget" class="work-widget">
  <h2 data-testid="workWidgetTitle">Work</h2>
  <p data-testid="workWidgetContent">My work experience.</p>
  <ul>
    <!-- item 0 -->
    <li data-testid="workWidgetItem0">
      <div class="work-item">
        <img data-testid="workWidgetItemLogo0" src="/item0-logo.png" alt="Item0 Logo">
        <div class="work-item-content">
          <h3 data-testid="workWidgetItemTitle0">Item 0 Title</h3>
          <div class="work-item-content-details">
            <p data-testid="workWidgetItemContent0">Item 0 Job Title</p>
            <span data-testid="workWidgetItemDates0">Item 0 Dates</span>
          </div>
        </div>
      </div>
    </li>
    <!-- item 1 -->
    <li data-testid="workWidgetItem1">
      <div class="work-item">
        <img data-testid="workWidgetItemLogo1" src="/item1-logo.png" alt="Item1 Logo">
        <div class="work-item-content">
          <h3 data-testid="workWidgetItemTitle1">Item 1 Title</h3>
          <div class="work-item-content-details">
            <p data-testid="workWidgetItemContent1">Item 1 Job Title</p>
            <span data-testid="workWidgetItemDates1">Item 1 Dates</span>
          </div>
        </div>
      </div>
    </li>
    <!-- other items... -->
  </ul>
</section>
```

### **Component Behavior**

**Work Experience Items**:

- Each work experience item is represented by a card containing:
  - The organization's logo.
  - The organization's name.
  - The job title.
  - The year range indicating the start and end years of the experience.
  - If the `endYear` property is null, indicating ongoing work, it renders the string 'current'.

### Component Styling

Apply CSS styling to the component to ensure it has the appearance described below:

**Container Styles (`work-widget`):**

- `display`: `flex` - Use flexbox to arrange child elements.
- `flex-direction`: `column` - Arrange child elements in a column layout.
- `padding`: `24px` - Apply 24 pixels of padding to create spacing inside the widget.
- `border`: `1px solid #e0e0e0` - Add a 1 pixel solid border with a light gray color.
- `border-radius`: `6px` - Apply a border radius of 6 pixels to round the corners.
- `width`: `100%` - Set the width to 100% to ensure it occupies the entire available space.
- `max-width`: `420px` - Limit the maximum width of the widget to 420 pixels.
- `row-gap`: `12px` - Add a gap of 12 pixels between rows.
- `box-shadow`: `0 0 10px 0 rgba(0, 0, 0, 0.1)` - Apply a subtle box shadow for depth.

**Heading Styles (`h2`):**

- `margin`: `0` - Remove margin to ensure the heading aligns properly.
- `font-size`: `24px` - Set the font size to 24 pixels for a prominent heading.
- `font-weight`: `bold` - Apply bold font weight for emphasis.
- `color`: `#333` - Use a dark gray color for the heading text.

**Paragraph Styles (`p`):**

- `font-size`: `16px` - Set the font size to 16 pixels for paragraph text.
- `color`: `#777` - Use a light gray color for paragraph text.

**List Styles (`ul`):**

- `display`: `flex` - Use flexbox to arrange list items.
- `flex-direction`: `column` - Arrange list items in a column layout.
- `row-gap`: `24px` - Add a gap of 24 pixels between list items.

**Work Item Styles (`work-item`):**

- `display`: `flex` - Use flexbox to arrange work item content.
- `flex-direction`: `row` - Arrange work item content in a row layout.
- `column-gap`: `8px` - Add a gap of 8 pixels between columns.
- `align-items`: `center` - Align work item content vertically in the center.

**Organization Logo Styles (`work-item img`):**

- `width`: `40px` - Set the width of organization logos to 40 pixels.
- `height`: `40px` - Set the height of organization logos to 40 pixels.
- `border-radius`: `50%` - Apply a border radius of 50% to create circular logos.

**Organization Name Styles (`work-item h3`):**

- `flex-shrink`: `1` - Allow the organization name to shrink if needed.
- `margin`: `0` - Remove margin to ensure proper alignment.
- `font-size`: `16px` - Set the font size to 16 pixels for organization names.
- `font-weight`: `bold` - Apply bold font weight for emphasis.
- `color`: `#333` - Use a dark gray color for organization names.

**Work Item Content Styles (`work-item-content`):**

- `flex-grow`: `1` - Allow work item content to grow to fill available space.
- `display`: `flex` - Use flexbox to arrange work item content.
- `flex-direction`: `column` - Arrange work item content in a column layout.
- `row-gap`: `4px` - Add a gap of 4 pixels between rows.

**Work Item Content Details Styles (`work-item-content-details`):**

- `display`: `flex` - Use flexbox to arrange work item details.
- `flex-direction`: `row` - Arrange work item details in a row layout.
- `justify-content`: `space-between` - Distribute items evenly along the main axis.
- `align-items`: `center` - Align work item details vertically in the center.

**Work Item Content Details Paragraph Styles (`work-item-content-details p`):**

- `margin`: `0` - Remove margin to ensure proper alignment.
- `padding`: `0` - Remove padding to ensure proper alignment.
- `font-size`: `12px` - Set the font size to 12 pixels for details text.
- `color`: `#999` - Use a light gray color for details text.
- `text-transform`: `uppercase` - Convert text to uppercase for emphasis.

**Work Item Content Details Span Styles (`work-item-content-details span`):**

- `font-size`: `14px` - Set the font size to 14 pixels for details text.
- `color`: `#999` - Use a light gray color for details text.

---

## Preview

![Preview](https://github.com/Ensign-College/CS220-CC-13/assets/4071288/31c24c76-db25-43b8-896f-5d51aea682e6)
