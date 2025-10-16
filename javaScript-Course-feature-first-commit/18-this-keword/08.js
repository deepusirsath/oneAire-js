// apply() method- its similar to call()  method.

// The apply method in JavaScript is similar to the call method, but it handles arguments differently

// difference -  we have to pass extra argumentt in the form of array at the time of function calling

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


about.apply(user1, ["photography", "indore"])


about.apply(user2, ["cooking", "dewas"]) // we want the about function in user2 obj so when use like that