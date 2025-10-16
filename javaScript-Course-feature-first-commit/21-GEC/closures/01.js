function printFullName(firstName, lastName) {
    function printName() {
        console.log(firstName, lastName)
    }

    return printName
}


const result = printFullName("deepali", "sirsath")
result();


// when the function return a function  then function will retrun with  local memory variable.

