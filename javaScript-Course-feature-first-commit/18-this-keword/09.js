// bind() method- 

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


const user1Data = about.bind(user1, "photography", "indore")

user1Data()


const user2Data = about.bind(user2, "cooking", "dewas") // we want the about function in user2 obj so when use like that

user2Data()
