let str1 = "I love";
let str2 = "coding";
let result = str1.concat(" ", str2, " ", "in", " ", "JavaScript");
console.log(result); // "I love coding in JavaScript"


//Key Points

//Non-Mutating: The concat method does not modify the original strings; it creates and returns a new string.
//Arguments: You can pass multiple strings to concat, and they will be joined together in the order they are provided.
//Alternative Methods: In modern JavaScript, you might use template literals or the + operator for string concatenation. 
