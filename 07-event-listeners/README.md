[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14263747)
## Add event listeners to elements in a document
You are given an existing DOM displaying the values of Name, Description, Color, and Volume of an item. Under each value is a form field and an "Update" button. Below is the HTML structure:

```
<div id="info">
  <p class="info-item" id="name">Name: <span class="value">-</span></p>
  <form id="update-name">
    <label for="name-input">Update Name:</label>
    <input type="text" id="name-input">
    <button type="submit" data-target="name">Update</button>    
  </form>
  <p class="info-item" id="description">Description: <span class="value">-</span></p>
  <form id="update-description">
    <label for="description-input">Update Description:</label>
    <input type="text" id="description-input">
    <button type="submit" data-target="description">Update</button>
  </form>
  <p class="info-item" id="color">Color: <span class="value">-</span></p>
  <form id="update-color">
    <label for="color-input">Update Color:</label>
    <input type="text" id="color-input">
    <button type="submit" data-target="color">Update</button>
  </form>
  <p class="info-item" id="volume">Volume: <span class="value">-</span></p>
  <form id="update-volume">
    <label for="volume-input">Update Volume:</label>
    <input type="text" id="volume-input">
    <button type="submit" data-target="volume">Update</button>
  </form>
</div>
```

**Your task:**
- In the `updatePage()` function, add an event listener to each of the four forms in the HTML.
- Each event listener should listen for a submit event on the form the button belongs to.
- When the button is clicked, the event listener should update the contents inside `<span class="value">` for the relevant value.

**Parameters**
- `document` : The `document` property of the project DOM. This represents the HTML document or page.


**Result**
The final HTML for the first paragraph `<p>` tag should be as follows:
```
<p class="info-item" id="name">Name: <span class="value">Adventure Backpack</span></p>
```

**Constraints**
- The test code automatically tries to fire a "submit" event for each item in the `inputs` array.
- Do not attemt to change the HTML of the reference document.

Learn about creating new DOM elements in (https://www.linkedin.com/learning/javascript-essential-training/)[this course] on LinkedIn Learning.

**Want a hint?**
Learn about creating new DOM elements in [this course](https://www.linkedin.com/learning/javascript-essential-training/) on LinkedIn Learning.