// callback use in asynchronous programming

// callback hell

console.log("helo world");
const heading1 = document.querySelector(".heading1");
const heading2 = document.querySelector(".heading2");
const heading3 = document.querySelector(".heading3");
const heading4 = document.querySelector(".heading4");
const heading5 = document.querySelector(".heading5");
const heading6 = document.querySelector(".heading6");
const heading7 = document.querySelector(".heading7");

setTimeout(() => {
    heading1.textContent = "Helo Indore";
    heading1.style.color = "red";
    setTimeout(() => {
        heading2.textContent = "Helo Indore";
        heading2.style.color = "red";
        setTimeout(() => {
            heading3.textContent = "Helo Indore";
            heading3.style.color = "red";
            setTimeout(() => {
                heading4.textContent = "Helo Indore";
                heading4.style.color = "red";
                setTimeout(() => {
                    heading5.textContent = "Helo Indore";
                    heading5.style.color = "red";
                    setTimeout(() => {
                        heading6.textContent = "Helo Indore";
                        heading6.style.color = "red";
                        setTimeout(() => {
                            heading7.textContent = "Helo Indore";
                            heading7.style.color = "red";
                        }, 1000);
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    }, 1000);
}, 1000);




// isko overcome hmm callback ki help se krege

// for that see 08.js
