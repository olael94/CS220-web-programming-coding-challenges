[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14504502)
# Code Challenge 10: React Dropdown Component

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

1. Complete the **Dropdown** component: `src/components/Dropdown/Dropdown.jsx`.
2. Style the **Dropdown** component using CSS: `src/components/Dropdown/Dropdown.css`.

### **Component Properties**

Implement the component to accept the props below:

```js
Dropdown.propTypes = {
  onPreview: PropTypes.func,
  onEdit: PropTypes.func,
  onClone: PropTypes.func,
  onDelete: PropTypes.func,
};
```

Set default values for the props using `defaultProps`:

```js
Dropdown.defaultProps = {
  onPreview: () => {},
  onEdit: () => {},
  onClone: () => {},
  onDelete: () => {},
};
```

### **Component Structure**

The component should render the following structure:

```html
<!-- <Dropdown onPreview={handlePreview} onEdit={handleEdit} onClone={handleClone} onDelete={handleDelete} /> -->
<div data-testid="dropdown" class="dropdown">
  <button data-testid="menuButton" class="dropdown-btn">Menu</button>
  <div class="dropdown-container">
    <button data-testid="previewButton" class="dropdown-item">Preview</button>
    <button data-testid="editButton" class="dropdown-item">Edit</button>
    <button data-testid="cloneButton" class="dropdown-item">Clone</button>
    <div class="dropdown-divider"></div>
    <button data-testid="deleteButton" class="dropdown-item danger">Delete</button>
  </div>
</div>
```

### **Dropdown Component Behavior**

The Dropdown component is a dropdown menu that allows users to perform various actions.

- The component renders a button labeled "Menu" (`<button>` tag) with a class name of `dropdown-btn`.
- Clicking on the "Menu" button toggles the visibility of the dropdown menu.
- The dropdown menu is displayed (`<div>` tag with class name `dropdown-container`) when the button is clicked and
  hidden when clicked again.
- The dropdown menu contains the following items:
  - "Preview" button: When clicked, it triggers the `onPreview` function passed as a prop.
  - "Edit" button: When clicked, it triggers the `onEdit` function passed as a prop.
  - "Clone" button: When clicked, it triggers the `onClone` function passed as a prop.
  - "Delete" button: When clicked, it triggers the `onDelete` function after confirming the deletion with the user using
    the `window.confirm` method.
- The "Delete" button has an additional class of `danger`, which gives it a distinct visual style to indicate that it
  performs a destructive action.
- All actions are triggered by clicking the respective buttons in the dropdown menu.
- The Dropdown component expects the following functions as props:
  - `onPreview`: Function to be executed when the "Preview" button is clicked.
  - `onEdit`: Function to be executed when the "Edit" button is clicked.
  - `onClone`: Function to be executed when the "Clone" button is clicked.
  - `onDelete`: Function to be executed when the "Delete" button is clicked.
- If any of these functions are not provided as props, default empty functions are used to prevent errors.

### Component Styling

Apply CSS styling to the component to ensure it has the appearance described below:

**Dropdown Container (.dropdown):**

* `position`: Set to `relative` to establish a positioning context.

**Trigger Button (.dropdown-btn):**

* `background-color`: Use `#4CAF50` as the background color for the trigger button.
* `color`: Set the text color to `white`.
* `padding`: Apply `16px` padding to create spacing inside the button.
* `font-size`: Set the font size to `16px`.
* `cursor`: Use `pointer` as the cursor style.

**Dropdown Content Container (.dropdown-container):**

* `position`: Set to `absolute` to position the menu items relative to the trigger.
* `background-color`: Use `#f9f9f9` as the background color for the menu container.
* `min-width`: Define a minimum width of `160px` for the menu container.
* `z-index`: Set the z-index to `1` to ensure the menu appears above other content.
* `overflow`: Use `hidden` to hide any overflow content within the menu container.

**Menu Items (.dropdown-item):**

* `color`: Set the text color to `black`.
* `padding`: Apply `12px` vertically and `8px` horizontally to create spacing inside menu items.
* `display`: Set to `block` for a block-level layout.
* `cursor`: Use `pointer` as the cursor style.
* `width`: Set the width to `100%` to ensure menu items span the container width.

**Menu Item Hover (.dropdown-item:hover):**

* `background-color`: Change the background color to `#f1f1f1` on hover.

**Danger Menu Item Hover (.dropdown-item.danger:hover):**

* `background-color`: Change the background color to `#f1bcb9` on hover for the dangerous items (e.g., delete option).

**Divider (.dropdown-divider):**

* `border-bottom`: Add a `1px` `solid` border at the `bottom` to separate menu items.

---

## Preview

![Preview](https://github.com/Ensign-College/CS220-CC-10/assets/4071288/c2637699-3161-49cd-9bb0-d56f4a77132c)


