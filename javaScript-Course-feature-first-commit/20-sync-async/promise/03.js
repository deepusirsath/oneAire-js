// function returnning a promise

const bucket=["rice","salt","oil","vegitables"]


function friedRice(){
    return new Promise((resolve,reject)=>{
        if(bucket.includes("rice") && bucket.includes("salt")&& bucket.includes("oil")&& bucket.includes("vegitables")){
            resolve("fried rice")
        }else{
            reject("can not cook")
        }
    })
}


friedRice().then((data)=>{
    console.log(data)
}).catch((error)=>{
    console.error(error);
})