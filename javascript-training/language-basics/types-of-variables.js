// How to store data in javascripet?

// syntax: Declaration Variable = Data;

// Variable : A variable is nothing but the name of memory location where we are going to store the data. At a later point in time is going 

// In javascript, variables are divided into two different categories.

// 1. Local variables => The variable declared inside thr block => can be accessed only inside the block.
// 2. Global variables => The varible declared outside the block => can be accessed anywhere.

let empName = "Surya"; //Global variable

{
    let empAge = 41; // Local variable
    // console.log(empName); // able to access
    // console.log(empAge); // able to access
}

console.log(empName); // able to access
console.log(empAge); // not able to access

