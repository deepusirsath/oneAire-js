// promise and setTimeout



function friedRice(){
    return new Promise((resolve,reject)=>{
        const value=true;
        setTimeout(()=>{
            if(value){
                console.log("resolved")
            }else{
                console.log("not resolved")
            }
        },2000)
    })
}


friedRice().then((data)=>{
    console.log(data)
}).catch((error)=>{
    console.error(error);
})

// output - resolved // after two second