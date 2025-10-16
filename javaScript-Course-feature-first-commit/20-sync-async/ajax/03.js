// handle multiple request with XHR


const URL = "https://jsonplaceholder.typicode.com/posts";

const xhr = new XMLHttpRequest();
xhr.open("GET", URL);

// when readyState =4 = this function will run
xhr.onload = function () {
    const response = xhr.response;
    const data = JSON.parse(response);
    const id = data[3].id

    const xhr2 = new XMLHttpRequest();
    const URL2 = `${URL}/${id}`
    xhr2.open("GET", URL2);
    xhr2.onload = (() => {
        const data2 = JSON.parse(xhr2.response);
        console.log(data2)

    })
    xhr2.send()
};

xhr.send();
