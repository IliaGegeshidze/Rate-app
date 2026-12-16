console.log("Hello, World!");
const prompt = require("prompt-sync")();
const age = prompt("Please enter your age: ");
const name = prompt("Please enter your name: ");
console.log(`Hello, ${name}! You are ${age} years old.`);
function greetUser(name, age) {
  return `Hello, ${name}! You are ${age} years old.`;
}
greetUser(name, age);
for (let i = 0; i < 5; i++) {
  console.log(`This is message number ${i + 1}`);
}
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map((num) => num * num);
console.log("Squared Numbers:", squaredNumbers);
document.getElementById("greetButton").addEventListener("click", function () {
  const userName = document.getElementById("nameInput").value;
  const userAge = document.getElementById("ageInput").value;
  alert(greetUser(userName, userAge));
});
