// continue call method()....

const user1 = {
    name: "deepali",
    age: 18,
    about: function () {
        console.log(this.name);
        console.log(this.age);
    }
}

const user2 = {
    name: "Nisha",
    age: 18,
}


user1.about.call(user1)


user1.about.call(user2)// we want the about function in user2 obj so when use like that