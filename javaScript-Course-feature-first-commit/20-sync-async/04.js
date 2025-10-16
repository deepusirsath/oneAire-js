// example - 4

console.log("helo")

const id = setTimeout(() => {
    console.log("inside set timeout")
}, 0);

clearInterval(id)

console.log("by by")

// output

// helo
// by by