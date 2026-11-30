//syntax to store the data in javascript
//syntax : Daclaration Variable = data ;

//Operators : Operators are a set of special caracters used in the javascript program to perform different types of operation.

//Based on the nature of the operation that we are perform, we can divide these operators into five different categories.

//1. Arithmetic Operators
//2. Assignment Operators
//3. Comparison Operators
//4. Logical Operators
//5. Ternary Operators


//1. Arithmetic Operators : Arithmetic operators are all about , st of special characters used to perform mathematical operations.
console.log("1. Arithmetic Operators");
// + => Addition
// - => Subtraction
// * => Multiplication
/// => Division
// % => Modulus (Remainder of the division)
// ++ => Increment (increase of the value by 1)
// -- => Decrement (decrease of the value by 1)

let a = 10;
let b = 20;

//a++ => Post-increment => post execution of current line, increase the value.
//++a => Pre-increment => First, increase the value, then execute the current line.

console.log(++a);
console.log(a);
console.log(--b);
console.log(b);

//2. Assignment operators => set of special characters used to assign the value to the variable.
console.log("2. Assignment Operators");

// =
// +=
// -=
// *=
// /=
// %=

let i = 10;
console.log(i);

i+=5; //i+=5 = i = i + 5; 10+5 = 15
console.log(i);

i-=10; //i-=10 = i = i - 10; 15-10 = 5
console.log(i);

i*=20;
console.log(i);

i/=5;
console.log(i);

i%=2;
console.log(i);

//3. Comparison Operators => set of special characters used a programing language to compare two different values.
console.log("3. Comparison Operators");

// ==(loose equality), === (strict equality), != (not equal), !== (strict not equal), >, <, >=, <=
// ==(Loose equality) => Loose equality can verify only data without considering the data type.
// ===(Strict equality) => Strict equality can verify both data and data type.

let x = 10; //number
let y = 10; //number
let z = "10"; //text
console.log(x+y);
console.log(x+z);

console.log(x==y);
console.log(x==z);

console.log(x===y);
console.log(x===z);

console.log(x!=y);

console.log(x!==z);


//4. Logical Operators => set of special characters used to build logic by combining multiple conditions together.
console.log("4. Logical Operators");

// && => Logical AND => It will return true if all conditions are true.
// || => Logical OR => It will return true if any one condition is true.
// ! => Logical NOT => It will return opposite result.

let p = 10;
let q = 20;
let r = 30;

console.log(p<q && q>r); //true and false => false
console.log(p<q || q>r); //true or false => true
console.log(!(p<q)); //not (true or false) => not (true) => false

//5. Ternary Operators => Ternary operator is a special character used to perform conditional operation. It's a shorthand of an if-else conditional statement.
console.log("5. Ternary Operators");

//syntax : let result = (condition) ? value-if-true : value-if-false

let age = 37;
let result = (age>=18) ? "Eligible" : "Not Eligible";
console.log(result);
















