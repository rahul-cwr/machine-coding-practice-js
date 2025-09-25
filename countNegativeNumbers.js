//Write the function countNegativeNumbers that takes an array of numbers as an argument.
//The function should return the count of negative numbers in the array.
//You are not allowed to use built-in methods like filter or reduce.

function countNegativeNumbers(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            count++;
        }
    }
    return count;
}
console.log(countNegativeNumbers([1, -2, 3, -4, -5])); // Output: 3
console.log(countNegativeNumbers([1, 2, 3, 4, 5])); // Output: 0
console.log(countNegativeNumbers([-1, -2, -3, -4, -5])); // Output: 5
console.log(countNegativeNumbers([])); // Output: 0