const decodeString = (encodedString) => {
  let regex = /^(100|[1-9]?[0-9])$/;
  let result = "";
  for (let i = 0; i < encodedString.length; i++) {
    console.log(regex.test(encodedString[i]));
    if (regex.test(encodedString[i])) {
      let count = Number(encodedString[i]);
      let char = encodedString[i - 1];

      result += char.repeat(count);
    }
  }
  return result;
};
console.log(decodeString("a3b12"));
console.log(">....................");

function mutliply(s) {
  let result = "";
  let i = 0;
  let num = "";
  let char = "";
  while (i < s.length) {
    if (/[a-zA-Z]/.test(s[i])) {
      char = s[i];
      i++;
    } else {
      while (Number(s[i])) {
        num = num + s[i];
        i++;
      }
    }
    for (let x = 0; x < Number(num); x++) {
      result = result + char;
    }
    num = "";
  }

  console.log(char, num);
  return result;
}

console.log(mutliply("a4b12s"));
console.log(".........next.............");
const isValid = (str) => {
  const stack = [];

  const brackets = {
    ")": "(",
    "]": "[",
    "}": "{",
  };
  for (const char of str) {
    if (char === "(" || char === "[" || char === "{") {
      stack.push(char);
    } else {
      console.log(brackets[char]);
      if (stack.pop() !== brackets[char]) {
        return false;
      }
    }
  }
  return stack.length === 0;
};

// console.log(isValid("((("));

// console.log(isValid("{[()]}"));
console.log(isValid("(]"));

const flattenArray = (arr) => {
  let newArr = [];
  for (char of arr) {
    if (!Array.isArray(char)) {
      newArr.push(char);
    } else {
      newArr.push(...flattenArray(char));
    }
  }

  return newArr;
};
console.log(flattenArray([1, [2, 3], [4, 5]]));

console.log(flattenArray([1, [2, [3, [4, 5]]], 6]));

//find the missing character
const firstMissingPositive = (arr, n) => {
  let existing = new Set(arr);

  for (let i = 1; i <= arr.length + 1; i++) {
    if (!existing.has(i)) {
      return i;
    }
  }
};
console.log(firstMissingPositive([1, 2, 3, 4, 5]));

console.log(">>>>>>>>>");
const findIntersection = (obj1, obj2) => {
  const result = {};
  for (let values of Object.keys(obj1)) {
   
    if (Object.hasOwn(obj2, values) &&obj1[values] === obj2[values]) {
      result[values] = obj1[values];
    } 

  }
    return result;

};
const obj1 = { a: 1, b: 2, c: 3 };
const obj2 = { a: 1, b: 5, c: 3, d: 4 };

console.log(findIntersection(obj1, obj2));
