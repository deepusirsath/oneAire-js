// class- prototype use krna bhut difficult hota h.

// isliye es6 me new feature aaya class

// iski help se hm easily apna work kr skte h


class CreateUser {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }


    about() {
        return `${this.name}, ${this.age}`
    }

    sing() {
        return "helo"
    }

    hobby(value1) {
        return value1
    }

}




const user1 = new CreateUser("deepali", 18)
console.log(Object.getPrototypeOf(user1))

console.log(user1)
console.log(user1.about())
console.log(user1.name)
console.log(user1.hobby("cricket")) // we can also pass the agrument