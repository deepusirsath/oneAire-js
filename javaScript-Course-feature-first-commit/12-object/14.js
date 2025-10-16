//object inside array

const users = [
    { userId: 1, fname: "deepali" },
    { userId: 2, fname: "pipu" },
    { userId: 3, fname: "deepu" },
    { userId: 4, fname: "ranu" },
    { userId: 4, fname: "mohit" },
]


//for of loop 

for (let user of users) {
    console.log(user)
    console.log(user.userId)
    console.log(user.fname)
}

// nested desturcturing


const users2 = [
    { userId: 1, fname: "deepali" },
    { userId: 2, fname: "pipu" },
    { userId: 3, fname: "deepu" },
    { userId: 4, fname: "ranu" },
    { userId: 4, fname: "mohit" },
]

const [user1, user3] = users2

console.log(user1)
console.log(user3)

const [{ fname }, { userId }] = users2

console.log(fname)

console.log(userId)