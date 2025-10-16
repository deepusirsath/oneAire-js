// more practice on class


class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    eat() {
        return `${this.name} is eating`
    }

    isSuperCute() {
        return this.age <= 1;
    }
}

const animal1 = new Animal("tom", 2)
console.log(animal1)
console.log(animal1.eat())



class Dog {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    eat() {
        return `${this.name} is eating`
    }

    isSuperCute() {
        return this.age <= 1;
    }
}


const dogOneData = new Dog1("tom", 2)
console.log(dogOneData)
console.log(dogOneData.eat())


// hm dog class me same method or varibale ko use kr rhe h..lekin ye work repitative ho rha h
// ise prevent krne k liye hm extend keyword ka use kr lege