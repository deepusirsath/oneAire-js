// this keyword

// - this refers to the object from which the function was called.

// this us object of refer krta h jisse ki function call kiya gya ho


const myObj = {
    name: "deepali",
    age: 26,
    // about: function () {
    //     console.log(`my name is ${name} and age is ${age}`)
    // }  - throw error
    about: function () {
        console.log(this)
        console.log(`my name is ${this.name} and age is ${this.age}`)
    }
}
myObj.about()