console.log("helo this side")

const bucket = ["rice", "oil", "vegitable"];

const data = new Promise((resolve, reject) => {
    if (bucket.includes("rice")) {
        resolve("aj fried rice bnege")
    } else {
        reject("aj fried rice nhi bnege")
    }
})

data.then((data) => { console.log(data) }).catch((error) => { console.log(error) })

setTimeout(() => { console.log("inside setTimeout") }, 0)

for (let i = 0; i <= 10; i++) {
    console.log(i)
}

console.log("by by")


{
    var a = 10;
}

console.log(a)