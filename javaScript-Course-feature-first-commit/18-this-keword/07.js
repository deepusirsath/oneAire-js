// continue call method()....


// we can also pass the agrument at the time of fucntion calling

function about(hobby, city) {
    console.log(this.name);
    console.log(this.age);
    console.log(hobby);
    console.log(city);
}

const user1 = {
    name: "deepali",
    age: 18,

}

const user2 = {
    name: "Nisha",
    age: 18,
}


about.call(user1, "photography", "indore")


about.call(user2, "cooking", "dewas") // we want the about function in user2 obj so when use like that