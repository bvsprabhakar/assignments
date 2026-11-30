//debugging inn javascript

//debugging is a process of executing the program manually to identify the errors and to resolve the issues

console.log("executing line 1");
console.log("executing line 2");
console.log("executing line 3");
sumofnumbers(5,10);
console.log("executing line 5");
console.log("executing line 6");
console.log("executing line 7");
console.log("executing line 8");
console.log("executing line 9");
console.log("executing line 10");

//debugging the program step by step in visual studio code
//1.add the break point before the line where you are getting the error (click on the line number where you to manually start the execution)





//continue (f5) : continue the auto execution till the next breakpoint.
// stop (shift+f5) : stop the debugging process.
//restart (ctrl+shift+f5) : restart the debugging process.

//step over (f10) : Execute the current line and move to the next line.
//step into (f11) : Go inside the step to understand the background logic.
//step out (shift+f11) : Complete the execution of background logic and go back to the main program..








function sumofnumbers(a,b){
    let c = a+b;
    console.log(c);
}
