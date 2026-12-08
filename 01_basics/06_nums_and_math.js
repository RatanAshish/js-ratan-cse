const score = 100;  // This is a number

const balance=new Number(1000);  // This is a Number object
console.log(score);  // Output: 100
console.log(balance);  // Output: [Number: 1000]

console.log(balance.toString());  // Output: "1000"
console.log(balance.toFixed(2));  // Output: "1000.00"

const otherNumber = 23.222222 //
console.log(otherNumber.toPrecision(4));  // Output: "23.22"

const hundreds=1000000; // This is a number
console.log(hundreds.toLocaleString());  // Output: "1,000,000" (format may vary based on locale)
console.log(hundreds.toLocaleString('en-IN'));  // Output: "10,00,000" (Indian numbering format)    

//************************Maths********************************//
console.log(Math);  // Output: [Math: Math]
console.log(Math.PI);  // Output: 3.141592653589793
console.log(Math.abs(-5));  // Output: 5
console.log(Math.ceil(4.2));    // Output: 5 note-: Math.ceil() rounds a number up to the nearest integer.
console.log(Math.floor(4.8));   // Output: 4 note-: Math.floor() rounds a number down to the nearest integer.   
console.log(Math.round(4.5));   // Output: 5
console.log(Math.max(1, 2, 3, 4, 5));  // Output: 5
console.log(Math.min(1, 2, 3, 4, 5));  // Output: 1


console.log(Math.random());  // Output: A random number between 0 (inclusive) and 1 (exclusive)
console.log((Math.random() * 10)+1); // Output: A random number between 1 (inclusive) and 11 (exclusive)
console.log((Math.random() * 100)+1); // Output: A random number between 1 (inclusive) and 101 (exclusive)

const min = 1;
const max = 100;
console.log (Math.floor(Math.random() * (max - min + 1)) + min);  // Output: A random integer between 1 and 100 (inclusive)  