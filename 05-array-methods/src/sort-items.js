const processArray = (deskArray) => {
  let newDeskArr = [...deskArray];

  //TO-DO:remove the last item
  newDeskArr.pop();
  //TO-DO: sort alphabetically
  newDeskArr.sort();
  //TO-DO: move the last item to the beginning
  newDeskArr.unshift(newDeskArr.pop());
  //TO-DO: Find the "USB drive" item in the array and move it to the last position
  //1. Find the index of the USB drive
  const usbIndex = newDeskArr.indexOf('USB drive');
  //2. Go in and find usbIndex position, grab only that item and pull it out of the array
  let usbDrive = newDeskArr.splice(usbIndex, 1);
  //3. Add it to the end of the array
  newDeskArr.push(...usbDrive);
  //TO-DO: Find the "laptop" item in the array and remove it
  //1. Find the index of the laptop
  const laptopIndex = newDeskArr.indexOf('laptop');
  //2. Go in and find laptopIndex position, grab only that item and pull it out of the array
  newDeskArr.splice(laptopIndex, 1);

  //Hint: U goes before a, because in Unicode U is first in order as an upper case letter
  //Hint: unshift adds to the beginning of the array
  //Hint: pop() removes the last item and returns it
  //Hint: concat adds one array to another, but doesn't change the original array, it instead returns the combined array
  //Hint: splice() removes elements from an array, returning an array with the removed elements
  //Hint: splice() removes elements from an array, starting at the position in the first parameter

  return newDeskArr;
};

export { processArray };
