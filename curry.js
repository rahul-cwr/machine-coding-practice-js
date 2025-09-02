

/**
 * Problem 1: Infinite Currying
 * Company: Amazon, Microsoft
 * Description: Sum function that can be called infinitely
 */
const sum = (a) => {
    if(!a) return null;
    return (b) => {
        if(!b) return a;
        return sum(a+b)
    }
}
console.log('Problem 1 - Infinite Sum:');
console.log(sum(1)(2)(3)(9)()); // 15

/**
 * Problem 2: Curry with Fixed Arguments
 * Company: Google
 * Description: Convert normal function to curried version
 */
function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        }
        return (...more) => curried(...args, ...more);
    };
}

// Test curry with fixed arguments
function multiply(a, b, c) {
    return a * b * c;
}
const curriedMultiply = curry(multiply);
console.log('\nProblem 2 - Fixed Arguments:');
console.log(curriedMultiply(2)(3)(4)); // 24
console.log(curriedMultiply(2, 3)(4)); // 24

/**
 * Problem 3: Curry with Placeholder
 * Company: Facebook (Meta)
 * Description: Support partial application with placeholder
 */
const PLACEHOLDER = Symbol('_');
function curryWithPlaceholder(fn) {
    return function curried(...args) {
        const hasPlaceholder = args.slice(0, fn.length).includes(PLACEHOLDER);
        const enough = args.length >= fn.length;
        
        if (enough && !hasPlaceholder) {
            return fn.apply(this, args);
        }

        return function(...nextArgs) {
            const newArgs = args.map(arg => 
                arg === PLACEHOLDER && nextArgs.length ? nextArgs.shift() : arg
            );
            return curried(...newArgs, ...nextArgs);
        }
    }
}

// Test curry with placeholder
const format = curryWithPlaceholder((a, b, c) => `${a}${b}${c}`);
console.log('\nProblem 3 - Placeholder:');
console.log(format(PLACEHOLDER, 2, 3)(1)); // "123"
console.log(format(1, PLACEHOLDER, 3)(2)); // "123"

/**
 * Problem 4: Chainable Calculator
 * Company: Uber
 * Description: Implement calculator with chainable methods
 */
class Calculator {
    constructor(value = 0) {
        this.value = value;
    }

    add(n) {
        return new Calculator(this.value + n);
    }

    subtract(n) {
        return new Calculator(this.value - n);
    }

    multiply(n) {
        return new Calculator(this.value * n);
    }

    divide(n) {
        return new Calculator(this.value / n);
    }

    result() {
        return this.value;
    }
}

const calc = new Calculator();
console.log('\nProblem 4 - Chainable Calculator:');
console.log(calc.add(5).multiply(2).subtract(3).result()); // 7

/**
 * Problem 5: Memoized Curry
 * Company: Netflix
 * Description: Implement currying with result caching
 */
function memoizedCurry(fn) {
    const cache = new Map();
    return function curried(...args) {
        if (args.length >= fn.length) {
            const key = JSON.stringify(args);
            if (cache.has(key)) {
                console.log('Returning from cache');
                return cache.get(key);
            }
            const result = fn.apply(this, args);
            cache.set(key, result);
            return result;
        }
        return (...more) => curried(...args, ...more);
    };
}

// Test memoized curry
const expensiveOp = (a, b, c) => {
    console.log('Calculating...');
    return a * b * c;
};

const memoizedCalc = memoizedCurry(expensiveOp);
console.log('\nProblem 5 - Memoized Curry:');
console.log(memoizedCalc(2)(3)(4)); // Calculates first time
console.log(memoizedCalc(2)(3)(4)); // Returns from cache

/**
 * Problem 6: Function Composition with Curry
 * Company: Apple
 * Description: Implement compose and pipe with currying
 */
const compose = (...fns) => x => fns.reduceRight((acc, fn) => fn(acc), x);
const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);

const addCurry = x => y => x + y;
const multiplyCurry = x => y => x * y;

const calculation = compose(
    addCurry(5),
    multiplyCurry(2)
);

console.log('\nProblem 6 - Function Composition:');
console.log(calculation(10)); // 25 (10 * 2 + 5)

/**
 * Problem 7: Partial Application
 * Company: LinkedIn
 * Description: Create partial function with context preservation
 */
Function.prototype.partial = function(...args) {
    const fn = this;
    return function(...moreArgs) {
        const newArgs = args.map(arg => 
            arg === PLACEHOLDER ? moreArgs.shift() : arg
        ).concat(moreArgs);
        return fn.apply(this, newArgs);
    };
};

// Test partial application
function greet(greeting, name) {
    return `${greeting}, ${name}!`;
}

const sayHello = greet.partial('Hello', PLACEHOLDER);
console.log('\nProblem 7 - Partial Application:');
console.log(sayHello('World')); // "Hello, World!"