// short syntax



const user1 = {
    name: "deepali",
    age: 18,
    // we can also defined method like this
    about() {
        //   console.log(this)
        console.log(this.name, this.age)
    }

}

user1.about() // undefined, undefined



