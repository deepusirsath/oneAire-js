function helo(callback) {

    setTimeout(() => {
        callback();
    }, 2000);
    console.log("helo this side");
}

function byby() {
    console.log("by by");
}

helo(byby)