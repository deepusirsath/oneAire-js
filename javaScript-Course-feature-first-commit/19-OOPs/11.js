// new keyword

function userData(name, age) {
    this.name = name;
    this.age = age;
}

userData.prototype.about = function () {
    console.log(`my name is ${this.name} and ${this.age}`)
}

console.log(userData.prototype)


const user1 = new userData("deepali", 18)

user1.about()
