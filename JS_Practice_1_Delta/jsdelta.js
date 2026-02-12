// 1. Write a JavaScript function that declares a variable using let, const, and var. What is the difference in scope for each?

function jsvariable () {
    let letVariable = "I'm declared with let & let is block scoped";
    const constVariable = "I'm declared with const & let is block scoped";
    var varVariable = "I'm declared with var & let is function scoped";
  

    console.log("let:", letVariable);
    console.log("const:", constVariable);
    console.log("var:", varVariable);
}
console.log("Answer 1");
jsvariable();
console.log("\n");


// 2. Create an array called fruits that contains five different fruit names. Write a function that returns the second fruit in the array.

const fruits = ["Apple", "Banana", "Cherry", "Mango", "Orange"];

function return2ndFruit (fruits) {
    return fruits[1];
}

console.log("Answer 2");
console.log(return2ndFruit(fruits),"\n");


// 3. Write a function that takes an array as an argument, adds a new element to the end of the array using push(), and then removes the last element using pop(). Return the modified array.

function modifiedArray (fruits) {
    fruits.push("Kiwi");
    fruits.pop();
    return fruits;
}
console.log("Answer 3");
console.log(modifiedArray(fruits),"\n");


// 4. Create an array of numbers and write a function that uses the map() method to return a new array containing each number squared.

const arr = [2, 3, 4, 5, 6];

function squareArray (arr) {
    return arr.map(ele => ele * ele);
}

console.log("Answer 4");
console.log(squareArray(arr),"\n");


// 5. Write a function that filters out all even numbers from an array of numbers using the filter() method. Return the new array of odd numbers

const arr2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

function oddArr (arr) {
    return arr.filter(ele => ele % 2 !== 0);
}

console.log("Answer 5");
console.log(oddArr(arr2),"\n");


// 6. Create an object called person with properties for name, age, and occupation. Write a function that logs a greeting message using these properties.

const person = {
    name: "Binod Bihari",
    age: 30,
    occupation: "Software Developer"
};

function greetings(obj) {
    console.log(`Hello ${obj.name}, you are ${obj.age} years old and work as a ${obj.occupation}.`);
}

console.log("Answer 6");
greetings(person);
console.log("\n");


// 7. Write a function that takes an object with properties width and height and returns the area of a rectangle (width * height).

const properties = {
    width: 10,
    height: 10,
}

function areaOfRectangle (obj) {
    return `Area of Rectangle: ${obj.width * obj.height} sq. cm`
}

console.log("Answer 7");
console.log(areaOfRectangle(properties),"\n");


// 8. Given an object with various properties, write a function that returns an array of the object’s keys using Object.keys().

function objKeysArray (obj) {
    return Object.keys(obj);
}

console.log("Answer 8");
console.log(objKeysArray(person),"\n");


// 9. Write a function that takes two objects as arguments and merges them into one object using Object.assign(). Return the new object.

function mergeObj (obj1, obj2) {
    return Object.assign(obj1, obj2);
}

console.log("Answer 9");
console.log(mergeObj(person, properties),"\n");

// 10. Create an array of numbers and write a function that uses the reduce() method to calculate the sum of all the numbers in the array.

function arrSum (arr) {
    return arr.reduce((acc, ele) => acc + ele, 0);
}

console.log("Answer 10");
console.log(arrSum(arr2),"\n");