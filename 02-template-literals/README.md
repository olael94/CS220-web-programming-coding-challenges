[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-7f7980b617ed060a017424585567c406b6ee15c891e84e1186181d67ecf80aa0.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=14082209)
# Code Challenge 2: Template Literals

## Running Tests

```bash
npm install
npm test
```

## Starting the Application

```bash
npm run dev
```

## Create a string from object data using template literals

Your starting code in `src/lib/camera.js` contains a constructor for the `Camera` object capturing information about cameras, and a function `cameraAge()` to calculate the age of a camera. The test code has a constant `myCamera` using the `Camera` object constructor to create a new object.

**Your task**: Add a template literal to the `cameraStory` constant matching the Result template below, populated with the data from the `myCamera` object.

**Parameters**

`myCamera`: An object genrated from the `Camera` object constructor:

**Result**
`string`: "My camera is a [brand][model] made in [year] making it [camera age] years old. It's a [format] camera with a [lens] lens using [film type] film."

**Constraints**

- The output must match the Result example above exactly.
- Camera age is calculated using the `cameraAge()` function which receives a number as an argument.

**Result:**
"My camera is a Hasselbad 500C/M made in 1963 making it 60 years old. It's a medium format camera with a Carl Zeiss 80 mm f/2.8 Planar T lens using 120 film."
