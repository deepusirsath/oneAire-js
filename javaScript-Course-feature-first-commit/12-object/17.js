// rest and spread opertaor in object


// rest

const student = {
    name: "deepali",
    age: "20",
    city: "indore",
    hobbies: "cooking"
}

const { name, age, ...rest } = student;

console.log(name, age)

console.log(rest)

// spread
const newStudent = {
    ...student,
    age: "24"
}

console.log(newStudent)