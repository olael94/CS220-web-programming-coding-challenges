[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14510236)
# Code Challenge 14: React Skills Widget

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

1. Complete the **SkillsWidget** component: `src/components/SkillsWidget/SkillsWidget.jsx`.
2. Style the **SkillsWidget** component using CSS: `src/components/SkillsWidget/SkillsWidget.css`.

### **Component Properties**

Implement the component to accept the props below:

```js
SkillsWidget.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  skills: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      proficiency: PropTypes.number.isRequired,
    })
  ),
};
```

Set default values for the props using `defaultProps`:

```js
SkillsWidget.defaultProps = {
  skills: [],
};
```

### **Component Structure**

The component should render the following structure:

```html

<section data-testid="skillsWidget" class="skills-widget">
  <h2 data-testid="skillsWidgetTitle">Skills</h2>
  <p data-testid="skillsWidgetContent">My skills</p>
  <ul>
    <!-- item 0 -->
    <li data-testid="skillsWidgetItem0">
      <div class="skills-item">
        <img data-testid="skillsWidgetItemLogo0" src="item0-icon.png" alt="Item 0 Name Icon">
        <div class="skills-item-content">
          <h3 data-testid="skillsWidgetItemName0">Item 0 Name</h3>
          <div class="skills-item-proficiency">
            <!-- The progress is indicated by the style={{ width: `${item.proficiency}%` }} -->
            <div data-testid="skillsWidgetItemProficiency0" class="proficiency-bar"
                 style="width: 60%;"></div>
          </div>
        </div>
      </div>
    </li>
    <!-- item 1 -->
    <li data-testid="skillsWidgetItem1">
      <div class="skills-item">
        <img data-testid="skillsWidgetItemLogo1" src="item1-icon.png" alt="Item 1 Name Icon">
        <div class="skills-item-content">
          <h3 data-testid="skillsWidgetItemName1">Item 1 Name</h3>
          <div class="skills-item-proficiency">
            <!-- The progress is indicated by the style={{ width: `${item.proficiency}%` }} -->
            <div data-testid="skillsWidgetItemProficiency1" class="proficiency-bar"
                 style="width: 75%;"></div>
          </div>
        </div>
      </div>
    </li>
    <!-- other items -->
  </ul>
</section>
```

### **Component Behavior**

**Skill Proficiency Items**:

- Each skill proficiency item is represented by a card containing:
  - The skill's icon.
  - The skill's name.
  - A progress bar showing the skill's proficiency level.

### Component Styling

Apply CSS styling to the component to ensure it has the appearance described below:

**Skills Widget Styles (`skills-widget`):**

- `display`: `flex` - Use flexbox to arrange skills widget content.
- `flex-direction`: `column` - Arrange skills widget content in a column layout.
- `padding`: `24px` - Apply 24 pixels of padding to create space inside the widget.
- `border`: `1px solid #e0e0e0` - Apply a 1 pixel solid border with a light gray color.
- `border-radius`: `6px` - Round the corners of the widget with a border radius of 6 pixels.
- `width`: `100%` - Set the width of the widget to 100% of its container.
- `max-width`: `420px` - Set the maximum width of the widget to 420 pixels.
- `row-gap`: `12px` - Apply 12 pixels of gap between rows in the widget.
- `box-shadow`: `0 0 10px 0 rgba(0, 0, 0, 0.1)` - Apply a box shadow to the widget for a slight elevation effect.

**Skills Widget Title Styles (`skills-widget h2`):**

- `margin`: `0` - Remove margin from the widget title.
- `font-size`: `24px` - Set the font size of the widget title to 24 pixels.
- `font-weight`: `bold` - Apply bold font weight to the widget title.
- `color`: `#333` - Set the color of the widget title to dark gray.

**Skills Widget Content Paragraph Styles (`skills-widget p`):**

- `font-size`: `16px` - Set the font size of the widget content paragraphs to 16 pixels.
- `color`: `#777` - Set the color of the widget content paragraphs to light gray.

**Skills Widget List Styles (`skills-widget ul`):**

- `display`: `flex` - Use flexbox to arrange skills list.
- `flex-direction`: `column` - Arrange skills list in a column layout.
- `row-gap`: `24px` - Apply 24 pixels of gap between rows in the skills list.

**Skills Item Styles (`skills-item`):**

- `display`: `flex` - Use flexbox to arrange skills items.
- `flex-direction`: `row` - Arrange skills items in a row layout.
- `column-gap`: `8px` - Apply 8 pixels of gap between columns in the skills item.
- `align-items`: `center` - Align skills items vertically in the center.

**Skills Item Image Styles (`skills-item img`):**

- `width`: `52px` - Set the width of the skills item image to 52 pixels.
- `height`: `52px` - Set the height of the skills item image to 52 pixels.

**Skills Item Content Styles (`skills-item-content`):**

- `flex-grow`: `1` - Allow the skills item content to grow to fill available space.
- `display`: `flex` - Use flexbox to arrange skills item content.
- `flex-direction`: `column` - Arrange skills item content in a column layout.
- `row-gap`: `4px` - Apply 4 pixels of gap between rows in the skills item content.

**Skills Item Content Title Styles (`skills-item-content h3`):**

- `padding`: `0` - Remove padding from the skills item content title.
- `flex-shrink`: `1` - Allow the skills item content title to shrink to fit available space.
- `margin`: `0` - Remove margin from the skills item content title.
- `font-size`: `16px` - Set the font size of the skills item content title to 16 pixels.
- `font-weight`: `bold` - Apply bold font weight to the skills item content title.
- `color`: `#333` - Set the color of the skills item content title to dark gray.

**Skills Item Proficiency Styles (`skills-item-proficiency`):**

- `display`: `flex` - Use flexbox to arrange skills item proficiency.
- `flex-direction`: `row` - Arrange skills item proficiency in a row layout.
- `column-gap`: `8px` - Apply 8 pixels of gap between columns in the skills item proficiency.
- `align-items`: `center` - Align skills item proficiency vertically in the center.
- `height`: `32px` - Set the height of the skills item proficiency to 32 pixels.
- `background`: `#f0f0f0` - Set the background color of the skills item proficiency to light gray.

**Proficiency Bar Styles (`proficiency-bar`):**

- `height`: `100%` - Set the height of the proficiency bar to 100% of its container.
- `background-color`: `#14B8A6` - Set the background color of the proficiency bar to a shade of green.
- `border-radius`: `4px` - Round the corners of the proficiency bar with a border radius of 4 pixels.
- `position`: `relative` - Set the position of the proficiency bar to relative.

---

## Preview

![Preview](https://github.com/Ensign-College/CS220-CC-14/assets/4071288/f53959cf-a444-4999-b7cd-0499e8175ade)

