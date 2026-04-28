import { createBackpackMarkup } from './backpack.js'; //import createBackpackMarkup function
const articleElementObjects = createBackpackMarkup();
//reduce collects output from each iteration and builds on
//here we are taking the array of articles and appending them to each other
//to make an HTML string
let htmlString = '';
if (Array.isArray(articleElementObjects)) {
  htmlString = articleElementObjects.reduce((combinedHTML, backpack) => {
    return combinedHTML + backpack.outerHTML; //outerHTML returns the string
  }, ''); //'' is the initial value of combinedHTML
} else {
  htmlString = articleElementObjects;
}
document.getElementById('root').innerHTML = htmlString; //update page
