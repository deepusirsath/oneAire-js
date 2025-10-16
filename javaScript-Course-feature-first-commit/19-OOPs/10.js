// new keyword

function createUser(fname, age) {
    // this = {}  - empty object
    this.fname = fname;
    this.age = age;
}

createUser.prototype.sing = function () {
    console.log("jksdskd")
}

const user1 = new createUser("deepali", 18)

console.log(user1)
user1.sing()