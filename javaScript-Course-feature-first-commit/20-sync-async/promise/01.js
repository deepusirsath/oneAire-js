// promise

// A Promise in JavaScript is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value. 

// Promises provide a more elegant way to handle asynchronous operations compared to traditional callbacks,

// helping to avoid "callback hell" and making the code easier to read and maintain.


// Promise States - 

// A Promise can be in one of three states:

// Pending: The initial state, neither fulfilled nor rejected.

// Fulfilled: The operation completed successfully.

// Rejected: The operation failed.


const bucket=["rice","salt","oil","vegitables"]

const friedRice=new Promise((resolve,reject)=>{
    if(bucket.includes("rice") && bucket.includes("salt")&& bucket.includes("oil")&& bucket.includes("vegitables")){
        resolve("fried rice")
    }else{
        reject("can not cook")
    }
})

friedRice.then((data)=>{
    console.log(data)
}).catch((error)=>{
    console.log(error)
})





