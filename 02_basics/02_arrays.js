const marvel_Heroes = ['Iron Man', 'Captain America', 'Thor'];
const dc_Heroes = ['Batman', 'Superman', 'Flash'];

// marvel_Heroes.push(dc_Heroes); //adding the dc_Heroes array as a single element to the end of the marvel_Heroes array
// console.log(marvel_Heroes); // Output: ['Iron Man', 'Captain America', 'Thor', ['Batman', 'Superman', 'Flash']]
// console.log(marvel_Heroes[3][1]); // Output: 'Superman' (accessing the second element of the dc_Heroes array within marvel_Heroes)  

//concatenating arrays
// const allHeroes= marvel_Heroes.concat(dc_Heroes);
// console.log(allHeroes);

//spread
// const all_new_Heroes=[...marvel_Heroes, ...dc_Heroes]
// console.log(all_new_Heroes);

const another_array=[1,2,3,[5,6,7],8,[3,3,[5,9]]]

const real_another_array=another_array.flat(Infinity)
console.log(real_another_array);



console.log(Array.isArray("Ratan"));
console.log(Array.from("Ratan"));
console.log(Array.from({name:"Ratan"})) //interesting

let score1=100
let score2=200
let score3=300

console.log(Array.of(score1, score2, score3))



