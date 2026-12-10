const myArray = [1, 2, 3, 4, 5];
const myHeros = ["Iron Man", "Thor", "Hulk", "Captain America"];

const myArray2 = new Array(1, 2, 3, 4, 5); //creating an array using the Array constructor
console.log(myArray[2]); // Output: 3

//Array methods
// myArray.push(6); //adding an element to the end of the array
// myArray.push(7); //adding an element to the end of the array
// myArray.pop(); //removing the last element from the array
// console.log(myArray); // Output: [1, 2, 3, 4, 5, 6]


// myArray.unshift(9); //adding an element to the beginning of the array
// myArray.shift();
console.log(myArray); // Output: [1, 2, 3, 4, 5]

// console.log(myArray.includes(3)); // Output: true
// console.log(myArray.indexOf(3)); // Output: 2

// const newArray = myArray.join(); //joining the elements of the array into a string
// console.log(newArray); // Output: "1,2,3,4,5"
// console.log(typeof newArray); // Output: "string"

// slice method AND splice method
console.log("A", myArray);

const myn1 = myArray.slice(1, 3); //slicing the array from index 1 to index 3 (not including index 3)
console.log(myn1); // Output: [2, 3]
console.log("B", myArray); // Output: [1, 2, 3, 4, 5] (original array is not modified)

const myn2 = myArray.splice(1, 3);
console.log(myn1); // Output: [2, 3] (elements removed from the original array)
console.log(myn2); // Output: [2, 3, 4] (elements removed from the original array)