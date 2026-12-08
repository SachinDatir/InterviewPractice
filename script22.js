const obj1 = {
    name: "John",
    address: {
        city: "Pune"
    }
};

const obj2 = obj1

obj2.name = "David";
obj2.address.city = "Mumbai";
// everything is changed in obj1 as well because both obj1 and obj2 are pointing to the same object in memory.
console.log(obj1.name);         // John
console.log(obj1.address.city); // Mumbai
console.log(obj1 === obj2);     // false
//The spread operator creates a shallow copy, 
// meaning it copies only the first level of the object.
//  Nested objects continue to share the same reference.


// const obj2 = structuredClone(obj1);

// obj2.address.city = "Mumbai";

// console.log(obj1.address.city); // Pune



console.log("5" + 2);     // "52"
console.log("5" - 2);     // 3
console.log("5" * 2);     // 10
console.log("5" / 2);     // 2.5
console.log(true + true); // 2

// During numeric operations, JavaScript converts Boolean values into numbers.
Number(true);  // 1
Number(false); // 0

console.log(0 && 1) // 0
console.log(">>>>")


console.log(0 || 100);           // 100
console.log(0 ?? 100);           // 0
console.log(null ?? 100);        // 100
console.log("" || "Default");    // Default
console.log("" ?? "Default");    // ""



// || returns the right operand when the left operand is falsy.
// ?? returns the right operand only when the left operand is null or undefined.

const configuredRetries = 0;

const retries = configuredRetries || 2;

console.log(retries); // 2 


const retries1 = configuredRetries ?? 2;

console.log(retries1); // 0

// The logical OR operator evaluates falsy values, whereas the nullish coalescing operator checks only for null and undefined. 
// Nullish coalescing is useful when zero, false or an empty string are valid configuration values.


console.log("" && "1") // "" return the left operand when the left operand is falsy.




// Key Differences 

// Feature   	  Function Declaration	                     Function Expression

// Syntax	      Starts with function name()	             Assigned to a variable or passed as a value
// Hoisting	      Yes — can be called before definition	     No — must be defined before calling
// Function Name  Mandatory	Optional (can be anonymous)
// Arrow Syntax	  Not supported	                              Supported (const fn = () => {})
// Best Use CasesTop-level, reusable utility functions	 Callbacks, event handlers, closures, and IIFEs
