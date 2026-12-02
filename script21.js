// //selection
const replaceWithSymbol = (str) => {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] === "e") {
      result += "#".repeat(i);
    } else {
      result += str[i];
    }
  }
  return result;
};

console.log(replaceWithSymbol("selection"));

const addOneInLastElement = (arr) => {
  let newArr = [];

  for (const num of arr) {
    newArr.push(num);
  }
  newArr[newArr.length - 1] = newArr[newArr.length - 1] + 1;

  if (newArr.length == 1 && newArr[0] == 10) {
    for (let i = 0; i < newArr.length; i++) {
      return newArr[i].toString().split("").map(Number);
    }
  }
  return newArr;
};
console.log(addOneInLastElement([1, 2, 3]));
console.log(addOneInLastElement([9]));

let name = undefined;

if (name) {
    console.log("Name exists");
} else {
    console.log("Name is empty");
}

let a = 10;

{
    let a = 20;
    console.log(a);
}

console.log(a);

console.log(1 + "2" + 3);
console.log(1 + 2 + "3");

console.log(Boolean(""));
console.log(Boolean("false"));
console.log(Boolean([]));
console.log(Boolean({}));


// Expression	Output	Reason
// Boolean("")	false	Empty string
// Boolean("false")	true	Non-empty string
// Boolean([])	true	Array is an object
// Boolean({})	true	Object is truthy
// Boolean(false)	false	Boolean false
// Boolean(0)	false	Zero
// Boolean(null)	false	Null value
// Boolean(undefined)	false	Undefined value
// Boolean(NaN)	false	Invalid numeric result

const products = [];

if (products) {
    console.log("Products are available");
}

// Even though the array is empty, the condition returns true.

if (products.length > 0) {
    console.log("Products are available");
}