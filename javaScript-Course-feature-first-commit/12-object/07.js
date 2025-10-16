// //object.keys -- it returns the array of key that is define in object
const person = {
    name: "deepu",
    age: 24,
    email: "deepu@gmail.com"
}

console.log(Object.keys(person));//['name','age','email']

const val = Object.keys(person)// ye ek array return krega
console.log(Array.isArray(val));

for (let key of val) { // array par hmne for of loop chalaya jisse hme value mil gyi direct
    console.log(key);// name,age,email
    console.log(person[key]);// ye hmko ek ek krke value return kr dega . person[name] = deepu
}


