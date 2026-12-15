// Exercise 1: Declare variables
// Create these variables with let or const, then print each one:

// your name (string)
// your age (number)
// whether you are a student (boolean)

let string = "Kea Somneang";
let age = 21;
let isStudent = true;

// console.log("Name: " + string);
// console.log("age: " + age);
// console.log("isStudent: " + isStudent);


//Exercise 2: Check data types
// Use typeof to print the type of each value:


let a = 25;
let b = "Hello";
let c = true;
let d = null;
let e = undefined;
console.log("Type of a: " + typeof a);
console.log("Type of b: " + typeof b);
console.log("Type of c: " + typeof c);
console.log("Type of d: " + typeof d);
console.log("Type of e: " + typeof e);

// //Exercise 3: let vs const
// //Create let score = 10 and change it to 20.
// //Then create const country = "Cambodia" and try to change it to another value.
// //Read the error message and write one sentence explaining why it happened.

let score = 10;
score = 20

console.log("Socre: " + score)

const country = "Camdodia";
country = "vietname"

console.log("Country: " + country)

// Answer
//let can change the value of the variable,
//  but const cannot be reassigned after its initial assignment.
//  In the example above, trying to reassign the value of the constant variable 'country' will result in an error.


// Exercise 4: Simple calculation
// Make variables price = 12 and quantity = 5. Calculate total = price * quantity. Print this sentence using a template string:
// The total price is 60 dollars. (the numbers must come from your variables, not typed by hand)
let price = 12;
let quantity = 5;

let total = price * quantity; 

console.log(`Total is : ${total} dollars`)

// Exercise 5: Mini profile
// Create one object called student with these properties: name, age, isStudent, and hobbies (an array with 3 items). Then print:
// the student's name
// the second hobby
// the type of student.hobbies (hint: it may surprise you)

let object = {
    name: "Kea Somneang",
    age: 21,
    isStudent: true,
    hobbies: ["reading", "coding", "traveling"],
};

console.log("Mini Profile:" + 
    "\nName: " + object.name +
    "\nSecond hobby: " + object.hobbies[1] +
    "\nIs Student: " + object.isStudent);



