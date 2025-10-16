// call , apply and bind method

// call() method  - With the call() method, you can write a method that can be used on different objects.


// In JavaScript, the value of this inside a function can change depending on how the function is called.


// means hm kis object se us method ko call rhe h


function helo() {
    console.log("this is helo function")
}

helo();

helo.call(); // we can also called function like this