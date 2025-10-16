// synchronous programming

// In synchronous programming, operations are executed one after another.
// Each operation must complete before the next one begins.
// This means that if one operation takes a long time to complete,
// it will block the execution of the subsequent operations until it finishes.

// exmaple -

console.log("helo")

for (let i = 0; i <= 10; i++) {
    console.log(i)
}

console.log("by by")


// output

// helo
// 0
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9
// 10
// by by