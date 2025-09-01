const debounce = (func, delay=500) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this,args);
        },delay)
    }
}

const showSuggestions = (input) => console.log(input);

const callApi = debounce(() => showSuggestions("API call made"),5000);
callApi();  

//

// function debounce(func, timeout = 300) {
// This defines a function named debounce.

// It takes:

// func: the function to debounce (i.e. delay its execution),

// timeout: optional time in milliseconds to delay. Default is 300 ms.

//  let timer;
// Declares a timer variable (will hold the ID of the timeout).

// Used to keep track of the delayed function call.

//  return (...args) => {
//     clearTimeout(timer);
//     timer = setTimeout(() => { func.apply(this, args); }, timeout);
//   };
// Let's break this part down:

//  return (...args) => { ... }
// Returns a new function (a closure).

// ...args means it accepts any number of arguments (rest operator).

//  clearTimeout(timer);
// Cancels any previous timer.

// Ensures that if the function is called again within the delay period, the previous timer is cleared.

// This is what prevents the function from executing too frequently.

//  timer = setTimeout(() => { ... }, timeout);
// Starts a new timer to run func after the delay (timeout ms).

//  func.apply(this, args);
// Executes func, passing in the original this context and arguments.

// apply is used to call the function with a specific this and argument array.

//  This pattern means: the function won't run until the user stops calling it for X ms.

// }
// Closes the debounce function.

// function saveInput() {
//   console.log('Saving data');
// }
// Defines a function saveInput that just logs "Saving data" to the console.

// Imagine this is something you only want to do after the user has stopped typing (e.g., auto-save form input).

// const processChange = debounce(() => saveInput());
// Creates a debounced version of saveInput, and stores it in processChange.

// This means: when processChange() is called many times quickly, saveInput() will only be triggered once after the last call, and after 300ms of silence.

//  Note: This line immediately invokes saveInput() once during creation due to the ():

// javascript
// Copy code
// () => saveInput()
// ...calls saveInput() right away when debounce() is called, which is probably a mistake.
// FIX: Don't immediately call saveInput()

// If your intent was to pass saveInput as a function, not the result of calling it, use:

// const processChange = debounce(saveInput);

// This way, saveInput will be called only after debouncing, not immediately.

//  Summary

// debounce() delays the execution of a function until a period of inactivity has passed.

// Useful for things like:

// Auto-saving form data

// Handling scroll or resize events

// Preventing excessive API calls