// function inside function

function helo() {
    console.log("this side deepu")
    const sum = ((a, b) => {
        console.log(a + b)
    })

    sum(20, 30);
}

console.log(helo())
