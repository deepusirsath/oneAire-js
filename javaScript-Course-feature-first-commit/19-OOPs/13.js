function UserData(name, age) {
    this.name = name;
    this.age = age;
}

UserData.prototype.about = function () {
    console.log(`my name is ${this.name} and ${this.age}`)
}

console.log(UserData.prototype)


const user1 = new UserData("deepali", 18)

user1.about()


// suppose hme key dekhna h object me ki toatl kitni h


for (let key in user1) {
    console.log(key)
    // output
    // name
    //age
    //about
} // ye hme sari ki sari key return kr dega mtlb user1 object ki b key return kr dega or prototype ki

// suppose hme only user1 object ki key chahiye to hm hasOwnProperty ka use kr lege


for (let key in user1) {

    // user1.hasOwnProperty(key) -will return boolean value like true and false

    if (user1.hasOwnProperty(key)) {
        console.log(key)
    }
}