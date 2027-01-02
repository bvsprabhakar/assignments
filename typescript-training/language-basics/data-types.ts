//Syntax to store data :
//Declaration variable :datatype = Data;

//In Typescript, There are two different categories of data types.

//1. Primitive Data Types
//2. Non-Primitive Data Types

/************************ */
/*******Primitive-Datatypes*/
/*********************** */

//Number => The data type that can store number with decimals or without decimals is called the number data types.
// Number should be stored without any quotation.
let num1: number = 10;
let num2: number = 10.65; 

//num1="Surya";
console.log(num1);

//string => The datatype that can store a collection of the characters or text value.
//String value must be stored with quotation either single quotes, double quotes or backticks.
let name1: string = '"Mr" Surya Prabhakar';
let name2: string = "'Mr' Surya Prabhakar";
console.log(name1);
console.log(name2);

//backticks will be used to store the dynmic string.
let firstName: string = "Mounika";
let lastName: string = "Rajamahanti";

//Normal
let empInfo: string = "Employee first name is "+firstName+", and last name is "+lastName;

//with backticks
let newEmpInfo: string = `Employee first name is ${firstName}, and last name is ${lastName}`;
console.log(newEmpInfo);

//boolean => A boolean represents the result of a condition in the form of true or false.
let isJavascriptFun: boolean = true;
let isSkyGreen: boolean = false;

//undefined => `undefined` repersents a variable that has been declared but not assigned any value.
let empAge:undefined;
console.log(empAge);

//null => `null` represents a variable that has been declared and assigned to a `nill` value intentionally.
let salary:null = null;
console.log(salary);

//union ( | )
//union represents more then one data type within the same variable.
let address : string | number | boolean ;
address = "Hyderabad";
address = true;
address = 500081;

//any:
//`any` represents any data type is allowed. Basically, we are removing the type safety from typescript. 
let empAddress : any; 
empAddress = "Hyderabad";
empAddress = true;
empAddress = 500081;

/************************ */
/****Non-Primitive-Datatypes*/
/*********************** */

//object => object Datatype represents a collection of key-value pairs stored together.

interface empinfo {
    "empName" : string,
    "empId" : number,
    "visaStatus" : boolean,
    "address" : {
        "city" : string,
        "state" : string,
        "country" : string
    }
}
//object
let empDate  : empinfo = {
    "empName" : "Surya prabhakar",
    "empId" : 1234,
    "visaStatus" : true,
    "address" : {
        "city" : "Visakhapatnam",
        "state" : "Andhra Pradesh",
        "country" : "India"
    }
};


console.log(empDate);

console.log(empDate.empName);
console.log(empDate.address.city);

console.log(empDate["empName"]);
console.log(empDate["address"]["city"]);

//Array => Array Datatype can represent a collection of values stored together.

let fruits: string [] = ["Apple", "Banana", "Orange"];
let prices: number [] = [100, 200, 300];
let fruitsAndPrices: (string | number) [] = ["Apple", 100, "Banana", 200, "Orange", 300];

console.log(fruits);
console.log(prices);
console.log(fruitsAndPrices);

//Accessing Array Elements
console.log(fruits[0]); // Apple
console.log(prices[1]); // 200
console.log(fruitsAndPrices[2]); // Banana
console.log(fruitsAndPrices[3]); // 200

//tuple : Tuple is an ordered array.

// tuple vs normal array.

//Problem statement : store the employee name, the employee Id, and visa status within the array.

//Array :
let employeeInfo : (string | number | boolean) [] = ["Surya Prabhakar", 1234, true];

//Tuple :
let employeeInfoTuple : [string, number, boolean] = ["Surya Prabhakar", 1234, true];

//Function => A function represents a block of code or a collection of statements written together to complete a specific task.

function lanchBrowserAndlogin(browerName: string, url: string) : void {
    console.log(`Lanch the ${browerName} browser`);
    console.log(`Enter the URL: ${url}`);
    console.log("Enter the username as 'Surya' and password as 'Surya@123'");
    console.log("Click on the login button");
}

function logoutAndCloseBrowser() : void {
    console.log("Logout from the application");
    console.log("Close the browser");
}

function getAccountBalance(): number {
    console.log("Nagivate to the account balance page");
let accountBalance: number = 10000;
return accountBalance;  
}
function getAccountStatement(): (string | number) [] {
    console.log("Nagivate to the account statement page");
    let accountStatement: (string | number)[] = ["savings", 10000, "current", 12000];
    return accountStatement;
}


//Below are three data types from the ES6 version and part of non-primitive data types.

//1. Set => set Represents a collection of unique values.
//2. Map => map Represents a collection of key-value pairs.
//3. Date => Date Represents a specific point in time


//1. set
let empIds: Set<number> = new Set();
empIds.add(1234);
empIds.add(5678);
empIds.add(7890);
empIds.add(1234); // Duplicate value, will not be added
console.log(empIds);

//2. Map
let empDataMap: Map<string, string | number | boolean> = new Map();
empDataMap.set("empName", "Surya Prabhakar");
empDataMap.set("empId", 1234);
empDataMap.set("visaStatus", true);
empDataMap.set("empId", 2345); // Adding duplicate key
empDataMap.set("newEmpId", 1234); // Adding duplicate value.
console.log(empDataMap);


//3. Date

let date = new Date();
console.log(date);

//current Date
let currentDate = date.getDate();
console.log(currentDate); 


//current Day
let currentDay = date.getDay()+1; // 0-6
console.log(currentDay); 

//current Year
let currentYear = date.getFullYear();
console.log(currentYear);

const IndianDate = new Date();
console.log(IndianDate.toLocaleTimeString("en-IN", {
    timezone: "Asia/Kolkata"
    }));
