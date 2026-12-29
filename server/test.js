import { analyzeCode } from "./gemini.js";

const testCode1=`const notes = [12, 15, 9];
let total = 0;
for (let i = 0; i < notes.length; i++) {
  total += notes[i];
}
console.log(total / notes.length);`

const testCode2=`let price = 10;
let quantity = 2 ;
const multiply = (e,b) => a*b;
const total = multiply(price ,quantity);
console.log(total);
`
const testCode3=`price =10 
quantity=2
total=0
def multiply (a,b):
    a*b
print(total + multiply(price,quantity) )    `;

console.time("analysis");
const result1 = await analyzeCode("JavaScript", testCode1, "");
console.timeEnd("analysis");
console.log(result1);

console.time("analysis");
const result2 = await analyzeCode("JavaScript", testCode2, "");
console.timeEnd("analysis");
console.log(result2);

console.time("analysis");
const result3 = await analyzeCode("Python", testCode3, "TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'");
console.timeEnd("analysis");
console.log(result3);


