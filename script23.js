// Input: s = "1 + 1"
// Output: 2

let s = "1 + 1+(2+1)";
let a = s.split("+");
let regex = /[+^/-]/;
console.log(regex.test(s));
console.log(typeof a.join(" "));
const output = a.reduce((acc, el) => {
  return Number(el) + acc;
}, 0);
console.log(output);
// console.log(eval(s));  // A String value that contains valid JavaScript code.
console.log(">>>>>>>>>>>");
console.log(s.split(regex));
for (let i = 0; i < s.length; i++) {
  if (regex.test(s[i])) {
    var operator = s[i];
    let left = s.slice(0, i);
    let right = s.slice(i + 1);
    console.log(left, right, operator);
    if (operator === "+") {
      console.log(Number(left) + Number(right));
    } else if (operator === "-") {
      console.log(Number(left) - Number(right));
    }
  }
}

// input = "a3b12"
const decodeString = (s) => {
  let result = "";
  let num = "";
  let char = "";
  let i = 0
   while (i < s.length) {
        if (/[a-zA-Z]/.test(s[i])) {
            char = s[i]
            i++
        }
        else {
            while (Number(s[i])) {
                num = num + s[i]
                i++
            }
        }
        for (let x = 0; x < Number(num); x++) {
            result = result + char
        }
        num = ""
    }
    console.log(result);
};

decodeString("a3b12");
