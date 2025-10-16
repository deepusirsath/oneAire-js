// Prototype

// function hme free space dete h wo free space ek object h or us object bolte h prototype


// in a javascript a prototype is an object that is associated with every function  by default

// when a function is created in javascript, then javascript engine adds a prototypeproperty to the function.

// this prototype property is an object, which can be used to attact properties and method.


function hello() {
    console.log("this is helo function")
}


console.log(hello.prototype) // {} ye hme use krne k liye de rkha h

// ye isliye diya hua taki is hello function se related hmko kuch key value pair add krna ho to hm kr ske

// hm isme propery b add kr skte h 

// or funcytion b add kr skte as a key value k pair me

// attach own property

hello.prototype.myOwnProperty = "hi there"

console.log(hello.prototype.myOwnProperty)

// attach function

hello.prototype.sing = function () {
    console.log("la la la")
}
hello.prototype.sing()


// hme check krna h ki prototype hai ya nhi 

if (hello.prototype) {
    console.log("prototype is present")
}


const newData = {}

if (newData.prototype) {
    console.log("prototype is present")
} else {
    console.log("prototype is not present")
}