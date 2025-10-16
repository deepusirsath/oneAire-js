//Promise.resolve  

// it is used to create a promise that is resolved with a given value.


// yh koi b ek value lega as argument. 

//yh return me ek promise dega jo ki resolve hoga  or jiski value hogi 5 means resolve krne k bad output dega

 const myPromise = Promise.resolve(4) // value le li as a argument  yh return me ek promise dega jo ki resolve hoga  

 myPromise.then((value)=>console.log(value)) //or jiski value hogi 5 means resolve krne k bad output dega