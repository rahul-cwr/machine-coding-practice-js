/**
 * Deep Array Flattening
 * 
 * Purpose: Converts a nested array into a single-level array
 * Input Example: [[1,2],[3,[4,5]]] 
 * Output Example: [1,2,3,4,5]
 * 
 * Time Complexity: O(n), where n is the total number of elements
 * Space Complexity: O(d), where d is the maximum depth of nesting
 */
const flattenArray = (arr) => {
    let result = [];
    arr.map(item => {
        if(Array.isArray(item)){
            // Spread operator (...) is used to spread the recursive result
            result.push(...flattenArray(item));
        } else {
            result.push(item)
        }
    })
    return result;
}

/**
 * Basic Object Flattening
 * 
 * Purpose: Converts a nested object into a flat object with dot notation
 * Example: { a: { b: 1 } } → { "a.b": 1 }
 * 
 * @param {Object} obj - The object to flatten
 * @param {string} prefix - The current key prefix for nested properties
 * @param {Object} res - The accumulator object for results
 * @returns {Object} - Flattened object
 */
function flattenObj(obj, prefix = '', res = {}) {
    for (const key in obj) {
        const value = obj[key];
        // Create the full key path using dot notation
        const fullKey = prefix ? `${prefix}.${key}` : key;

        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            // Recursively flatten nested objects
            flattenObj(value, fullKey, res);
        } else {
            // Add leaf values to result
            res[fullKey] = value;
        }
    }
    return res;
}

/**
 * Advanced Object Flattening (with Array Support)
 * 
 * Purpose: Flattens objects while properly handling arrays using bracket notation
 * Example: { arr: [1, 2] } → { "arr[0]": 1, "arr[1]": 2 }
 * 
 * @param {Object} obj - The object to flatten
 * @param {string} prefix - The current key prefix
 * @param {Object} res - The accumulator object
 * @returns {Object} - Flattened object with array notation
 */
function flattenObjectWithArrays(obj, prefix = '', res = {}) {
    for (const key in obj) {
        const value = obj[key];
        // Handle array indices with brackets, otherwise use dot notation
        const fullKey = prefix
            ? Array.isArray(obj)
                ? `${prefix}[${key}]`
                : `${prefix}.${key}`
            : key;

        if (typeof value === 'object' && value !== null) {
            flattenObjectWithArrays(value, fullKey, res);
        } else {
            res[fullKey] = value;
        }
    }
    return res;
}

// Test case for object flattening with arrays
const input = {
    name: "Eve",
    skills: ["JS", "Python"],
    education: {
        degree: "BSc",
        year: 2020
    }
};

console.log('Flattened object with arrays:', flattenObjectWithArrays(input));

/**
 * Value Extraction from Nested Objects
 * 
 * Purpose: Extracts all primitive values from a nested object structure
 * Note: Only returns values, not keys
 * 
 * @param {Object} obj - The object to extract values from
 * @param {Array} result - Accumulator for the extracted values
 * @returns {Array} - Array of all primitive values
 */
function extractValues(obj, result = []) {
    for (const key in obj) {
        const value = obj[key];
        if (typeof value === 'object' && value !== null) {
            // Recursively extract values from nested objects
            result.push(...extractValues(value));
        } else {
            // Add primitive values to result
            result.push(value);
        }
    }
    return result;
}

// Test case for value extraction
const input2 = {
    name: "Tom",
    data: {
        age: 25,
        contact: {
            phone: "1234"
        }
    }
};

console.log('Extracted values:', extractValues(input2));

/**
 * TODO: Shallow Array Flattening
 * 
 * Requirements:
 * 1. Flatten only the first level of nested arrays
 * 2. Leave deeper levels nested
 * 
 * Example:
 * Input: [1, [2, 3], [4, [5, 6]]]
 * Output: [1, 2, 3, 4, [5, 6]]
 */

// ✅ You can use array methods like for, push, or spread (...).

// ❌ No use of .flat() (let’s do it manually).

// 💡 Hint:

// Loop through the array:

// If item is an array → push its elements (spread them).

// If not → push the item as is.

function shallowFlatten(arr) {
    const result = [];
    for (const item of arr) {
        if (Array.isArray(item)) {
            result.push(...item);
        } else {
            result.push(item);
        }
    }
    return result;
}
