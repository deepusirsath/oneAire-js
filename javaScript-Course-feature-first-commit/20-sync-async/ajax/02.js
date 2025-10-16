const URL = "https://jsonplaceholder.typicode.com/posts";
const xhr = new XMLHttpRequest();

xhr.open("GET", URL);

// when readyState =4 = this function will run
xhr.onload = function () {
    const response = xhr.response;
    const data = JSON.parse(response);
    console.log(data);
};

xhr.send();
