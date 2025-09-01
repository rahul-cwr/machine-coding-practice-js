/**
 * Throttle Function Implementation
 * 
 * @param {Function} func - The function to be throttled
 * @param {number} delay - The delay in milliseconds (default: 500ms)
 * @returns {Function} - Returns a throttled version of the input function
 * 
 * What is Throttling?
 * - Throttling ensures a function is called at most once in a specified time period
 * - Unlike debouncing, throttled functions execute immediately for the first call
 * - Subsequent calls during the delay period are ignored
 * - Useful for rate-limiting events that fire rapidly (scroll, resize, mousemove)
 */
const throttle = (func, delay = 500) => {
    // Timer to track the delay period
    let timer = null;

    // Return the wrapped function with throttling logic
    return function(...args) {
        // Only execute if no timer is running (i.e., not in throttle period)
        if (timer === null) {
            // Execute the function immediately with provided arguments
            func.apply(this, args);
            
            // Set the timer to prevent subsequent calls
            timer = setTimeout(() => {
                // Reset timer after delay period
                timer = null;
            }, delay);
        }
        // If timer exists, function call is ignored
    };
};

/**
 * Example 1: API Call Throttling
 * - Simulates an API call that we want to rate-limit
 * - Useful for preventing API rate limit violations
 * - Common in search-as-you-type implementations
 */
function fetchData() {
    console.log(" Fetching data...", new Date().toLocaleTimeString());
    // Simulate an API call with a random delay
    setTimeout(() => {
        console.log(" Data fetched!", new Date().toLocaleTimeString());
    }, Math.random() * 1000);
}

// Create a throttled version that only allows one call every 5 seconds
const throttledFetchData = throttle(fetchData, 5000);

// Test Case 1: Basic Throttling
console.log('\n=== Test Case 1: Basic Throttling ===');
console.log('Attempting multiple rapid calls...');
throttledFetchData(); // Will execute immediately
throttledFetchData(); // Will be ignored
throttledFetchData(); // Will be ignored

// Test Case 2: Demonstrating Throttling Over Time
console.log('\n=== Test Case 2: Throttling Over Time ===');
console.log('Scheduling calls over time...');

// Schedule multiple calls
setTimeout(() => {
    console.log('\nAttempting call after 2 seconds...');
    throttledFetchData(); // Will be ignored (still within 5s window)
}, 2000);

setTimeout(() => {
    console.log('\nAttempting call after 6 seconds...');
    throttledFetchData(); // Will execute (5s window has passed)
}, 6000);

/**
 * Example 2: Scroll Event Throttling
 * - Common use case for throttling
 * - Prevents performance issues with rapid scroll events
 */
const handleScroll = () => {
    console.log(' Scroll position:', window.scrollY);
};

// Throttle scroll handler to execute at most once every 500ms
const throttledScrollHandler = throttle(handleScroll, 500);

// Add scroll event listener (if running in browser)
if (typeof window !== 'undefined') {
    window.addEventListener('scroll', throttledScrollHandler);
}

/**
 * Example 3: Window Resize Throttling
 * - Another common use case
 * - Prevents excessive calculations during window resizing
 */
const handleResize = () => {
    console.log(' Window size:', {
        width: window.innerWidth,
        height: window.innerHeight
    });
};

// Throttle resize handler to execute at most once every second
const throttledResizeHandler = throttle(handleResize, 1000);

// Add resize event listener (if running in browser)
if (typeof window !== 'undefined') {
    window.addEventListener('resize', throttledResizeHandler);
}

/**
 * Key Differences between Throttle and Debounce:
 * 
 * Throttle:
 * - Executes the first call immediately
 * - Ignores subsequent calls during delay period
 * - Guarantees function won't be called more than once in delay period
 * - Best for regular rate-limiting (e.g., every X seconds)
 * 
 * Debounce:
 * - Delays execution until after delay period of inactivity
 * - Resets timer on each call
 * - May never execute if calls keep coming
 * - Best for waiting for a "final" event (e.g., typing finished)
 */