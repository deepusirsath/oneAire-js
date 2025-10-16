function print({ a = 10, b = 20 } = {}) {
    console.log(a, b);
}
 
print();           
print({});         
print({ a: 30 });   