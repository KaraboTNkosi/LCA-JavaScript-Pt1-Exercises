//Numbers Array Variable 
const numbers = [1, 2, 3, 4, 5];

//for loop to print each number in the array
for (const number of numbers) {
  console.log(number);
  
}

//while loop that counts backwards
console.log("--- While Loop ---");

let count = 5;
while (count > 0) {
  console.log(count);
  count--;

}

//Loop that only prints even numbers in numbers array
console.log("--- Even Numbers Only Loop ---");

for (const number of numbers) {
  if (number % 2 == 0) {
    console.log(number);
    
  }
}

//Loop that calculates the sum of all the numbers in the Numbers Array
console.log("--- Sum Loop ---");

let sum = 0;

for (let i = 0; 
  i < numbers.length; i++) {
  sum += numbers[i];
}

console.log(`This is the sum of the numbers array: ${sum}`);

