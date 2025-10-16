// create functions to create multiple objects


// - problem  hmme alg alf object bna diye qki hmko user1 and user2 ka data chahiye tha

const user1 = {
    name: "deepali",
    age: "16"
}

const user2 = {
    name: "deepali",
    age: "16"
}


console.log(user1)

console.log(user2)

// lekin  kl ko hme 1000 user ka data chahiye rhega to ky hm 1000 object bnaege , so ans hai iska - no.

// iske liye hm ek common function bna lege jo ki ek object return krega

function userData(name, age) {
    const user = {}
    user.name = name;
    user.age = age
    return user;
}


const user3 = userData("roshni", 26)
console.log(user3)

const user4 = userData("ragini", 56)
console.log(user4)


