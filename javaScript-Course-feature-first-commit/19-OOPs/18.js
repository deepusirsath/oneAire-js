// same method in base class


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


class Dog extends Animal {

    constructor(name, age, speed) {
        super(name, age);// parent class ki property ko access krne k liye hm use krte h
        this.speed = speed

    }

    eat() {
        return `modified data : ${this.name} is eating`
    }
}


const dogOneData = new Dog("tom", 2, 45)
console.log(dogOneData)
console.log(dogOneData.eat())

console.log(dogOneData.speed)