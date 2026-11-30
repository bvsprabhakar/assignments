//How to store data in javascript?

//syntax : Declaration variable = Data;

//Declaration is all about specifying the nature of the data by using a set of keywords in javascript.

//In javascript, we can declare the variables by using three different keywords.

//1. var / empty (we should avoid) => var will be used to store the data which can be changed any time.
//2.let => Let will be used to store the data which can be changed any time, bus it has blocked scope.
//3.const => const will be used to store the data which connot be changed later.

//1.Initialization.
//2.Ressignment.
//3.Redeclaration.
//4.Scope of the data.

//1.Initialization
//Initialization is all about adding the value at the time of declaring, that is, stroing the data while creating the variable inself.

var a; //it is not mandatory to initialize the variable when we are declaring with 'var'.
let b; //It is not mandatory to initialize the variable when we are declaring with 'let'.
const pi = 3.14; //It is mandatory to initialize the variable when we are going to declare with a 'const'.

//2.Reassignment

//Reassignment is all aboout modifying the original value during the execution process.
a = 100; //Reassignment is possible with the variable diclared with 'var'.
b = 200; //Reassignment is possible with the variable diclared with 'let'.
//pi = 3.15; //Reassignment is not possible with the variable diclared with 'const'.

//3.Redeclaration.
//Declaration the varible once again to store different data.
var a = "Surya";//Redeclaration is possible with the variable diclared with 'var'.
//let b = "Kumar";//Redeclaration is not possible with the variable diclared with 'let'.
//const pi = 500;//Redeclaration is not possible with the variable diclared with 'const'.


console.log(a);
console.log(b);
console.log(pi);

//4.scope of the data

//once we are going to store the data, where can we access this data?

//when we declare the varible with either 'let' or 'const', it will act like a block-scope variable
//when we declare the varible with 'var', it will act like a non block-scoped varible


{
    var x = 100;
    let y = 200;
    const z = 300;
//console.log(x);
//console.log(y);
//console.log(z);
}


console.log(x); // This will work because 'x' is not block-scoped
console.log(y); // This will throw an error 'y' is block-scoped
console.log(z); // This will throw an error because 'z' is block-scoped



