// const groupAnagrams = (arr) => {
//   let newArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = arr.length; j > 0; j--) {
//       console.log(arr[i].split("").reverse().join(""));
//       console.log(arr[j],">////")
//       if (arr[i].split("").reverse().join("") === arr[j]) {
//        newArr.push(arr[i])
//       }
//     }
//   }

//   console.log(newArr,">>>>>>>>>")

// };

// groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);

// // Expected output:
// [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]];

const groupAnagrams = (arr) => {
  const map = new Map();

  for (const word of arr) {
    const key = word.split("").sort().join("");

    if (map.has(key)) {
      map.get(key).push(word);
    } else {
      map.set(key, [word]);
    }
  }

  return [...map.values()];
};

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

// console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))

const checkAnagramString = (str1, str2) => {
  if (str1.length !== str2.length) {
    return false;
  }

  let a = str1.split("").sort().join("");
  let b = str2.split("").sort().join("");

  return a === b;
};

console.log(checkAnagramString("eat", "tea"));

console.log(">>>>>>>>>>");

longestCommonPrefix = (arr) => {
  let prefix = arr[0];

  for (let i = 0; i < arr.length; i++) {
    prefix = prefix.substring(0, prefix.length - 1);
  }
  if (prefix == "") {
    return null;
  }

  return prefix;
};
console.log(longestCommonPrefix(["flower", "flow", "flight"]));

console.log(longestCommonPrefix(["dog", "racecar", "car"])); // //selection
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

<<<<<<< HEAD
let arr = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]];

const flatArr = (arr, depth) => {
  if (depth == 0) {
    return arr;
  }

  if (depth >= 1) {
    return arr.flat(depth);
  }
};
console.log(flatArr(arr, 0));
console.log(flatArr(arr, 1)); 

let newArr=  [{"id": 21, "name": "Gauva"}, {"id": 2, "name": "Strawberry"}]

console.log(newArr[0].name)
=======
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
>>>>>>> 5ed8972f0567de6c14144e537477171c7f2551c9
