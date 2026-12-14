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

const deepArray = [1, [2, [3, [4]]]];

function nestedArray(arr) {
  let newArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (!Array.isArray(arr[i])) {
      newArr.push(arr[i]);
    } else {
      newArr.push(...nestedArray(arr[i]));
    }
  }
  return newArr;
}

console.log(nestedArray(deepArray));
