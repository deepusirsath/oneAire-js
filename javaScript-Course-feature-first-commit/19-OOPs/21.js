// getters an setters

// setter - suppose hmne ek bar ovject define kr diya h and hame uski value ko cahneg krna h to hm setter ka use krege



class UserData {
    constructor(name, lastName) {
        this.name = name
        this.lastName = lastName
    }

    // getter
    get getFullName() {
        return `${this.name} ${this.lastName}`
    }

    //setter
    set getFullName(fullName) {
        const [name, lastName] = fullName.split(" ")// ["dipika", "sharma"]
        this.name = name;
        this.lastName = lastName
    }


}

const User1 = new UserData("deepali", "sirsath")


User1.getFullName = "dipika sharma" // i want this

console.log(User1.getFullName)
