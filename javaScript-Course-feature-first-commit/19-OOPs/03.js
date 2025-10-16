// store methods in different object


const userDataMethod = {
    about: function () {
        console.log(`my name is ${this.name} and ${this.age}`)
    }
}

function userData(name, age) {
    const user = {}
    user.name = name;
    user.age = age;
    user.about = userDataMethod.about // or yha p hm method ko as a referece pass kr dege jisse memory same address ko point krega.or another copy create nhi hogi
    return user;
}


const user3 = userData("roshni", 26)
console.log(user3)
user3.about()


const user4 = userData("ragini", 56)
console.log(user4)
user4.about()



// ab isme b ek problem h -

// problem - ab hm jo b method userData object me define krege usko hmko userData wale function me b add krna pdega.

// if 100- method define krgee to 1000 time add krna pdega

// isse overcome krne k liye hm Object.create() ka use krege.

// see file no 04.js and 05.js