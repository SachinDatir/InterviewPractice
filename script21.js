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
