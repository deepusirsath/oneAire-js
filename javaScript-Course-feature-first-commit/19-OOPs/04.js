//  Object.create() - 

// ita is a static method creates a new object, using an existing object as the prototype of the newly created object.


const user = { name: "deepali", age: 18 }

console.log(user)

const user2 = Object.create(user)

console.log(user2.__proto__)

user2.city = "indore"


console.log(user2)
console.log(user2.city)

console.log(user2.name)

// __proto__

// official document[[prototype]]

//__proto__ and[[prototype]] in browers both are same