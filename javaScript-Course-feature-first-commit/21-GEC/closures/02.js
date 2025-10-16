function hello(x) {
    const a = "deepali";
    const b = "sirsath";

    return function () {
        console.log(a, b, x)
    }
}

const result = hello("girl")

result()