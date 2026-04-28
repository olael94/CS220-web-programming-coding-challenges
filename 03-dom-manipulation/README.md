[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14106114)
# Code Challenge 3: DOM (Domain Object Model)

## Running Tests

```bash
npm install
npm test
```

## Running the Application

```bash
npm run dev
```

**Create new elements to populate a navigation menu**
You are given an existing DOM containing a `<header class="siteheader">` element, and a JavaScript template literal containing list items to be used in a navigation menu.

**Your task:**
- Add the list items into an unordered list
- Add the unordered list into a `<nav>` container
- Give the `<nav>` container the class `.main-navigation`
- Return the `<nav>`

The final HTML for your `<nav>` element should follow the structure below:
```
    <nav class="main-navigation">
        <ul>
            <li><a href="#">Home</a></li>
        </ul>
    </nav>
```

**Parameters**
`document`: The 'document' property of the project DOM
 
**Result**
Serialized HTML fragment describing the `<header class="siteheader">` element and its descendants.

**Constraints**
- The `navContent` variable contains a template literal containing HTML list items and should be added as innerHTML to a `<ul>` element.
