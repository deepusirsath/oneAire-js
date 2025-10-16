const newobj = { ..."abc" }
console.log(newobj); // { '0': 'a', '1': 'b', '2': 'c' }

const newobj2 = { ...["item1", "item2"] }
console.log(newobj2); // { '0': 'item1', '1': 'item2' }
