// create functions to create multiple objects

// we can alo use method in it

function userData(name, age) {
    const user = {}
    user.name = name;
    user.age = age

    //method

    user.about = function () {
        console.log(`my name is ${this.name} and ${this.age}`)
    }

    return user;
}


const user3 = userData("roshni", 26)
console.log(user3)
user3.about()



const user4 = userData("ragini", 56)
console.log(user4)
user4.about()



// but isme b ek problem h.. hm jitni b bar userData k andr ki method ko call krege memory me uske utne hi instance bn jaege.

// isko overcome hm 03.js wali file me krege