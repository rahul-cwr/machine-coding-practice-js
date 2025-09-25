//Write the function largestNumber that takes an array of numbers as an argument.
//The function should return the largest number in the array.
//You are not allowed to use built-in methods like Math.max or sort.

function largestNumber(arr) {
    let largest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
}

console.log(largestNumber([1, 2, 3, 4, 5])); // Output: 5
console.log(largestNumber([-1, -2, -3, -4, -5])); // Output: -1
console.log(largestNumber([3, 1, 4, 1, 5, 9, 2, 6, 5]));