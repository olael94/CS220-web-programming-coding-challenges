function updateForm() {
  // Your code to handle the form update goes here
  // For now, let's log a message indicating that the function is called
  console.log('updateForm function called.');
}

function updatePage() {
  //TO-DO: select all the forms by their tag name and assign them to an array constant
  const forms = document.querySelectorAll('form');
  //TO-DO: use the .forEach method on the array constant to do the following for each form:
  forms.forEach((form) => {
    //TO-DO: add an event listener to each form on the 'submit' event
    form.addEventListener('submit', (event) => {
      //TO-DO: prevent the form from posting automatically (call event.preventDefault())
      event.preventDefault();
      //TO-DO: call the function updateForm, passing the event as an argument
      updateForm(event);
      //TO-DO: select the submit button from the updateForm, and assign it to a constant
      const submitButton = event.target.querySelector('button[type="submit"]');
      //TO-DO: using the data-target tag from the Submit button, get the target of the event and assign it to a constant
      const target = submitButton.dataset.target;
      //TO-DO: using the id of the input, locate the input element and assign it to a constant
      const inputId = event.target.querySelector('input').id;
      const inputElement = document.getElementById(inputId);
      //TO-DO: Locate the span inside the paragraph tag, using its class name - the .value means class=value, and assign it to a constant
      const valueSpan = document.querySelector(`#${target} .value`);
      //TO-DO: assign the value of textContent to the input element value
      valueSpan.textContent = inputElement.value;
    });
  });
}
export { updatePage };
