// Polyfills for Call, Apply, and Bind
// 1. call

// What it does:
// Calls a function with a specific this value and arguments passed individually.

//  Polyfill
Function.prototype.myCall = function(context = {}, ...args){
    context = context || this;   // fallback
    context.fn = this;                 // attach function temporarily
    let result = context.fn(...args);  // call function
    delete context.fn;                 // cleanup
    return result;
}

//Example
const myServices = { interviewPrep: "Interview Preparation", source: "codewithrahul.com" };

function purchaseMyServices(price, currency){
    console.log(`Program: ${this.interviewPrep}, Source: ${this.source}, Price: ${price} ${currency}`);
}

purchaseMyServices.myCall(myServices, 1599, "INR");
// Program: Interview Preparation, Source: codewithrahul.com, Price: 1599 INR

// 2. apply

// What it does:
// Calls a function with a specific this value and arguments passed as an array.

//  Polyfill
Function.prototype.myApply = function(context = {}, args = []){
    context = context || this;

    if (!Array.isArray(args)) {
        throw new TypeError("CreateListFromArrayLike called on non-object");
    }

    context.fn = this;
    let result = context.fn(...args);
    delete context.fn;
    return result;
}

// Example
purchaseMyServices.myApply(myServices, [1599, "INR"]);
// Program: Interview Preparation, Source: codewithrahul.com, Price: 1599 INR

//  Throws error
purchaseMyServices.myApply(myServices, 1599); 

// 3. bind

// What it does:
// Returns a new function with a fixed this value and optional preset arguments.

// Polyfill
Function.prototype.myBind = function(context = {}, ...args){
    if (typeof this !== "function") {
        throw new TypeError("myBind can only be called on functions");
    }

    const fn = this;
    return function(...newArgs){
        return fn.apply(context, [...args, ...newArgs]);
    }
}

//Example
const boundFn = purchaseMyServices.myBind(myServices, 1599);
boundFn("INR");
// Program: Interview Preparation, Source: codewithrahul.com, Price: 1599 INR



// call → Pass args one by one → fn.call(context, arg1, arg2, …)

// apply → Pass args as array → fn.apply(context, [arg1, arg2, …])

// bind → Returns new function with fixed context → const newFn = fn.bind(context, arg1)