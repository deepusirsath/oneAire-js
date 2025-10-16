const funcs = [];
for (var i = 0; i < 3; i++) {
    console.log(i)
    funcs.push(() => console.log(i));
}
funcs[0]();
funcs[1]();
funcs[2]();