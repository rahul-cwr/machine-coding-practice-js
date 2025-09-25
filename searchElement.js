//Write the function searchElement that takes an array and a value as arguments.
//The function should return the index of the value in the array if found, otherwise it should return -1.
//You are not allowed to use built-in methods like indexOf, find, or includes.
function searchElement(arr, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return i;
        }
    }
    return -1;
}

console