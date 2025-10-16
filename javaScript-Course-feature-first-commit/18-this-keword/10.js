// this keyword in arrow function


const user1 = {
    name: "deepali",
    age: 18,
    about: () => {
        console.log(this)
        console.log(this.name, this.age)
    }

}

const user2 = {
    name: "rohini",
    age: 26
}

user1.about() // undefined, undefined

user1.about.call(user2) // undefined, undefined



