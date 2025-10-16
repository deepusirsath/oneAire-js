// converting callback hell into promise channning

const heading1 = document.querySelector(".heading1");
const heading2 = document.querySelector(".heading2");
const heading3 = document.querySelector(".heading3");
const heading4 = document.querySelector(".heading4");
const heading5 = document.querySelector(".heading5");
const heading6 = document.querySelector(".heading6");
const heading7 = document.querySelector(".heading7");


function changeText(element, text, color, time) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (element) {
                element.textContent = text;
                element.style.color = color;
                resolve();
            } else {
                reject("something went wrong")
            }
        }, time);
    })
}

changeText(heading1, "helo", "pink", 1000)
    .then(() => changeText(heading2, "helo", "pink", 1000))
    .then(() => changeText(heading3, "helo", "pink", 1000))
    .then(() => changeText(heading4, "helo", "pink", 1000))
    .then(() => changeText(heading5, "helo", "pink", 1000))
    .then(() => changeText(heading6, "helo", "pink", 1000))
    .then(() => changeText(heading7, "helo", "pink", 1000))
    .catch((error) => {
        alert(error)
    })


// error- jis line p error aaegi uske bad se code execute hona bnd ho jata h