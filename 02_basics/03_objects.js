//singleton
//objects.create

//objects literals
   //  ||below are
const mySym= Symbol("key1") //symbol

const JsUser= {
    name: "Hitesh",
    "full name": "Hitesh Baniya",
    mySym: "mykey1",
    [mySym]:"mykey1", //for refer symbol add []
    age: 18,
    location:"Jaipur",
    email:"hitesh@google.com",
    isLoggedin: false,
    lastLoginDays:["Monday", "Saturday"]
}
 
console.log(JsUser.email)
console.log(JsUser["email"])
console.log(JsUser["full name"])// only allow in this condition
console.log(JsUser[mySym])

JsUser.email="hites@google.com"
//Object.freeze(JsUser)
JsUser.email="hites@chatgpt.com"
console.log(JsUser);

JsUser.greeting=function(){
    console.log("Hello JS user");
}
JsUser.greeting2=function(){
    console.log(`Hello JS user, ${this.name}`);  
}
console.log(JsUser.greeting())
console.log(JsUser.greeting2())



