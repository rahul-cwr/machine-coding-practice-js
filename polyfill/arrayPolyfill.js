// Polyfills for Map, Filter, and Reduce

// In JavaScript, polyfills are custom implementations of built-in methods that we write ourselves. This helps us understand how these methods actually work under the hood.

// 1. map

// What it does:
// Creates a new array by applying a function (callback) to every element of the original array.

// Returns: A new array of the same length.

//  Polyfill:
Array.prototype.myMap = function(cb){
    let newArr = [];
    for(let i = 0; i < this.length; i++){
        newArr.push(cb(this[i], i, this));
    }
    return newArr;
}

// Example:
const mapArr = [1, 2, 3];
const doubled = mapArr.myMap(el => el * 2);
console.log(doubled); // [2, 4, 6]

// 2. filter

// What it does:
// Creates a new array with only those elements that satisfy the condition (callback returns true).

// Returns: A new array with filtered values.

//  Polyfill:
Array.prototype.myFilter = function(cb){
    let newArr = [];
    for(let i = 0; i < this.length; i++){
        if(cb(this[i], i, this)){
            newArr.push(this[i]);
        }
    }
    return newArr;
}

// Example:
const filterArr = [1, 2, 3, 4];
const greaterThanTwo = filterArr.myFilter(el => el > 2);
console.log(greaterThanTwo); // [3, 4]

// 3. reduce

// What it does:
// Executes a callback on each element of the array to reduce it to a single value.

// Returns: A single accumulated value.

//  Polyfill:
Array.prototype.myReduce = function(cb, initialVal){
    let acc = initialVal;

    for(let i = 0; i < this.length; i++){
        if(acc !== undefined){
            acc = cb(acc, this[i], i, this);
        } else {
            acc = this[i]; // first element if no initial value
        }
    }

    return acc;
}

// Example:
const reduceArr = [1, 2, 3, 4];

// with initial value
const sum = reduceArr.myReduce((acc, el) => acc + el, 0);
console.log(sum); // 10

// without initial value
const product = reduceArr.myReduce((acc, el) => acc * el);
console.log(product); // 24



// map → transforms each element → returns a new array (same length).

// filter → selects elements that match a condition → returns a new (smaller) array.

// reduce → combines all elements into one value (sum, product, etc.).