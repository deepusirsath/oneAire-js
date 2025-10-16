function helo() {
    function byby() {
        console.log("byby")
    }
    return byby;
}

const res = helo()

res();

function helo2() {
    function byby() {
        return "byby";
    }
    return byby;
}

const res2 = helo2()

const finalRes = res2();

console.log(finalRes)