//Dates
 
let myDate = new Date();    //creating new date object
console.log(myDate);  // Output: Current date and time
console.log(myDate.toString());  // Output: Current date and time in string format
console.log(myDate.toDateString());  // Output: Current date in a human-readable format
console.log(myDate.toLocaleString());  // Output: Current date and time in a locale-specific format

console.log(typeof myDate);  // Output: "object"

//let myCreatedDate = new Date('2023-01-01');  //creating new date object with a specific date
//let myCreatedDate = new Date(2023, 0, 1);  //creating new date object with a specific date (January is month 0)
//console.log(myCreatedDate); // Output: Sun Jan 01 2023 00:00:00 GMT+0000 (Coordinated Universal Time)
//let myCreatedDate = new Date(2023, 0, 23, 5, 3);  //creating new date object with a specific date and time
let myCreatedDate=new Date("01-14-2023");  //creating new date object with a specific date and time
//console.log(myCreatedDate.toLocaleString());  // Output: 1/1/2023, 12:00:00 AM (format may vary based on locale)

let myTimeStamp = Date.now();  //getting the current timestamp in milliseconds
//console.log(myTimeStamp);  // Output: Current timestamp in milliseconds since January 1, 1970
//console.log(myCreatedDate.getTime());  // Output: Timestamp of the created date in milliseconds since January 1, 1970
console.log(Date.now());  // Output: Current timestamp in milliseconds since January 1, 1970
console.log(Date.now()/1000);  // Output: Current timestamp in seconds since January 1, 1970
console.log(Math.floor(Date.now()/1000));  // Output: Current timestamp in seconds since January 1, 1970 (rounded down to the nearest integer)

let newDate = new Date();
console.log(newDate);
console.log(newDate.getFullYear());  // Output: Current year
console.log(newDate.getMonth());  // Output: Current month (0-11, where 0 is January and 11 is December)
console.log(newDate.getDate());  // Output: Current day of the month (1-31)
console.log(newDate.getMonth()+1);  // Output: Current month (1-12, where 1 is January and 12 is December)

//'${newdDate.getDay()}';  // Output: Current day of the week (0-6, where 0 is Sunday and 6 is Saturday)

newDate.toLocaleString('default', { 
    weekday: 'long' });  // Output: Current day of the week in long format (e.g., "Monday")
    console.log(newDate.toLocaleString('default'))