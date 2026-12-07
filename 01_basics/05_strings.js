const name="ratan";
const repoCount=50;
//console.log(name + repoCount + "Value");

console.log(`Hello my name is ${name} my repo Count is ${repoCount}`); //Template literals

const gameName=new String("Ratannn"); //String object
console.log(gameName[0]); //R
console.log(gameName.__proto__); //String.prototype

console.log(gameName.length); //7
console.log(gameName.toUpperCase()); //RATANNN
console.log(gameName.charAt(2)); //t
console.log(gameName.indexOf("n")); //4

const newString=gameName.substring(0,4); //Ratannn
console.log(newString); //Rata

const anotherString=gameName.slice(-8,4); //Ratannn
console.log(anotherString);//Rata

const newStringOne= "   Ratan   ";
console.log(newStringOne); //   Ratan
console.log(newStringOne.trim()); //Ratan

const url="https://ratancinema.com/ratan%20cinema";
console.log(url.replace("%20","-")); //https://ratancinema.com/ratan-cinema
console.log(url.includes("ratancinema")); //true
console.log(url.includes("sdf")); //false

console.log(url.split('/')); //[ 'https:', '', 'ratancinema.com', 'ratan%20cinema' ]