// static methods and properties - jinko access krne k liye hme object ki need nhi hoti

// isko directly class k through access kr skte h

// same method in base class


class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    static eat() {
        return `this is eat class`
    }

    isSuperCute() {
        return this.age <= 1;
    }

    static a = "static property"
}


console.log(Animal.eat())
console.log(Animal.a)



