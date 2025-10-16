//then()

// then () method hmesha promise hi return krega


function myPromise(){
    return new Promise((resolve,reject)=>{
        resolve("helo")
    })
}

myPromise().then((value)=>{
    return value+"helo"
}).then((value)=>{
    return value+"byby"
}).then((value)=>{
    return value+"nacho";
}).then((value)=>{
    console.log(value)
})
