// getters an setters

// getter- suppose hme kisi class me function ko varibale trh call krna h - to hm get method use krege

// like this - User1.getFullName


class UserData {
    constructor(name, lastName) {
        this.name = name
        this.lastName = lastName
    }

    // getter
    get getFullName() {
        return `${this.name} ${this.lastName}`
    }
}

const User1 = new UserData("deepali", "sirsath")

console.log(User1.getFullName)