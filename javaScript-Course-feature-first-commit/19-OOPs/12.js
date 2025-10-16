// ab hme pta kese chlega ki hmko function ko new keyword lga k call krne

// to iske hm convention follow krege 

// hm functionko capital letter se start krege



function UserData(name, age) {
    this.name = name;
    this.age = age;
}

UserData.prototype.about = function () {
    console.log(`my name is ${this.name} and ${this.age}`)
}

console.log(UserData.prototype)


const user1 = new UserData("deepali", 18)

user1.about()
