const processArray = deskArray => {

    let newDeskArr = [...deskArray];

    //TO-DO:remove the last item
    //TO-DO: sort alphabetically
    //Hint: U goes before a, because in Unicode U is first in order as an upper case letter
    //Hint: unshift adds to the beginning of the array
    //Hint: pop() removes the last item and returns it
    //Hint: concat adds one array to another, but doesn't change the original array, it instead returns the combined array
    //Hint: splice() removes elements from an array, returning an array with the removed elements
    //Hint: splice() removes elements from an array, starting at the position in the first parameter

    return newDeskArr;
};

export {processArray};