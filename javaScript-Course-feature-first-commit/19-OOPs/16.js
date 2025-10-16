// extends keyword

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


class Dog extends Animal { }


const dogOneData = new Animal("tom", 2)
console.log(dogOneData)
console.log(dogOneData.eat())