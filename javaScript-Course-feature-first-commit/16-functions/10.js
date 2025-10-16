// lexical scope

function helo() {
    console.log("outer scope")
    const a = 10;
    const innerFunction = () => {
        console.log("inner function", a)
    }

    innerFunction()

}

helo()