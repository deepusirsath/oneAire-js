const userDataMethod = {
    about: function () {
        console.log(`my name is ${this.name} and ${this.age}`)
    }
}

function userData(name, age) {
    const user = Object.create(userDataMethod)// yh  userDataMethod wale object me function ko check krega
    user.name = name;
    user.age = age;
    return user;
}


const user3 = userData("roshni", 26)
console.log(user3)
user3.about()


const user4 = userData("ragini", 56)
console.log(user4)
user4.about()