//Empty array
const colors = [];

//Adding three colours to the array using push()
colors.push("orange","blue","green");

//console.log(colors);

//Numbers Array
const numbers = [2, 4, 6 , 8, 10];

//Removing last colour from colors array
colors.pop();

//Adding a new colour to the beginning of the colors array 
colors.unshift("pink");


//Printing the length of both arrays 
console.log(`The 'colors' array has ${colors.length} items.`);
console.log(`The 'numbers' array has ${numbers.length} items.`);