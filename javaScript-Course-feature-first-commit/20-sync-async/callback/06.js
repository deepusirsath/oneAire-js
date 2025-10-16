// callback use in asynchronous programming


// problem with setTimeout - 

// ye ek sath execute ho jaega jbmi hm chahte h ki ek secend bd phle heading1 me changes ho

// and fir uske bad heading2 me changes hoga

console.log("helo world");
const heading1 = document.querySelector(".heading1");
const heading2 = document.querySelector(".heading2");

setTimeout(() => {
    heading1.textContent = "Helo Indore";
    heading1.style.color = "red";
    setTimeout(() => {
        heading2.textContent = "Helo Indore";
        heading2.style.color = "red";
        setTimeout(() => {
            heading2.textContent = "Helo Indore";
            heading2.style.color = "red";
            setTimeout(() => {
                heading2.textContent = "Helo Indore";
                heading2.style.color = "red";
                setTimeout(() => {
                    heading2.textContent = "Helo Indore";
                    heading2.style.color = "red";
                    setTimeout(() => {
                        heading2.textContent = "Helo Indore";
                        heading2.style.color = "red";
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    },
        1000);
}, 1000);




// isko overcome hmm callback ki help se krege

// for that see 08.js
