// asynchronous programming

// In asynchronous programming, operations can be executed without waiting for other operations to complete.

// This allows for more efficient use of time, as operations can continue running in the background while other code executes.

// JavaScript handles asynchronous operations using mechanisms like callbacks, promises, and async/await.

// example


console.log("helo")

setTimeout(() => {
    console.log("inside set timeout")
}, 1000);

console.log("by by")

// output

// helo
// by by
// inside set timeout