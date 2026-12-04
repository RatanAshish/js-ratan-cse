//Primitive data types
//7 types of primitive data types in JavaScript
//1. String
//2. Number
//3. BigInt
//4. Boolean
//5. Undefined
//6. Null
//7. Symbol 

const score = 100; //Number
const scoreValue = 100.5; //Number
const isLoggedIn = false; //Boolean
const outsideTemp = null; //Null
let userEmail; //Undefined
const id = Symbol("123"); //Symbol
const anotherId = Symbol("123"); //Symbol
console.log(id===anotherId); //false
const bigNumber = 3456789012345678901234567890n; //BigInt

//Non-primitive data types (reference types)
//1. Object
//2. Array
//3. Function     

const heros = ["shaktiman", "naagraj", "doga", "daredevil"]; //Array
let myObj = {
    name: "Rohit",
    age: 22,
}  //Object

const myFunction = function() {  //Function
    console.log("Hello World");
}   
console.log(typeof score);
console.log(typeof scoreValue);
console.log(typeof isLoggedIn);
console.log(typeof outsideTemp);
console.log(typeof userEmail);
console.log(typeof id);
console.log(typeof bigNumber);
console.log(typeof heros);
console.log(typeof myObj);
console.log(typeof myFunction);     

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//Stack(Primitives) vs Heap(Non-Primitives) memory allocation
 
let myYoutubeChannel = "Codevolution"; //Primitive data type
let anotherChannel = myYoutubeChannel; //Copy of the value is stored in anotherChannel
anotherChannel = "Codevolution 2.0"; //Change the value of anotherChannel
console.log(myYoutubeChannel); //Codevolution
console.log(anotherChannel); //Codevolution 2.0

let userOne = {
    email: "user@google.com",
    upi: "user@upi"
}
let userTwo = userOne; //Reference of the object is stored in userTwo
userTwo.email = "ratan@google.com"; //Change the value of email in userTwo
console.log(userOne.email); 
console.log(userTwo.email);
    
