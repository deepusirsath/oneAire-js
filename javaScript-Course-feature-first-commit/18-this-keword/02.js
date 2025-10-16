
function myInfo() {
    console.log(this)
    console.log(`my name is ${this.name} and age is ${this.age}`)
}


const myObj = {
    name: "deepali",
    age: 26,
    about: myInfo
}


const myObj2 = {
    name: "deepu",
    age: 26,
    about: myInfo
}


const myObj3 = {
    name: "deepshikha",
    age: 26,
    about: myInfo
}

myObj.about()
myObj2.about()
myObj3.about()
