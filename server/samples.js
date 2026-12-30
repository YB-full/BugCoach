// Training samples: code + the correct answer, decided before testing the AI.
// expectedLine and expectedCategory are null when the code has no bug.

export const samples = [
  {
    id: 1,
    language: "JavaScript",
    code: `const notes = [12, 15, 9];
let total = 0;
for (let i = 0; i <= notes.length; i++) {
  total += notes[i];
}
console.log(total / notes.length);`,
    errorMessage: "",
    expectedLine: 3,
    expectedCategory: "off-by-one",
  },
  {
    id: 2,
    language: "JavaScript",
    code: `let price = 10;
let quantity = 2;
const multiply = (e, b) => a * b;
const total = multiply(price, quantity);
console.log(total);`,
    errorMessage: "",
    expectedLine: 3,
    expectedCategory: "undefined-or-null",
  },
  {
    id: 3,
    language: "JavaScript",
    code: `const notes = [12, 15, 9];
let total = 0;
for (let i = 0; i < notes.length; i++) {
  total += notes[i];
}
console.log(total / notes.length);`,
    errorMessage: "",
    expectedLine: null,
    expectedCategory: null,
  },
  {
    id: 4,
    language: "Python",
    code: `price = 10
quantity = 2
total = 0
def multiply(a, b):
    a * b
print(total + multiply(price, quantity))`,
    errorMessage:
      "TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'",
    expectedLine: 5,
    expectedCategory: "logic",
  },
  {
    id: 5,
    language: "Python",
    code: `ages = [20, 31, 45]
total = 0
for age in ages:
    total = age
print(total / len(ages))`,
    errorMessage: "",
    expectedLine: 4,
    expectedCategory: "logic",
  },
  {
    id: 6,
    language: "JavaScript",
    code: `const language = "Python";
if (language !== "Python" || language !== "JavaScript") {
  console.log("Please choose JavaScript or Python.");
} else {
  console.log("Language accepted.");
}`,
    errorMessage: "",
    expectedLine: 2,
    expectedCategory: "logic",
  },
  {
    id: 7,
    language: "Python",
    // Two bugs: the loop skips the last grade, and text is added to a number.
    code: `def average(numbers):
    total = 0
    for i in range(len(numbers) - 1):
        total += numbers[i]
    return total / len(numbers)
grades = [12, 15, 9]
print("Average: " + average(grades))`,
    errorMessage: "",
    expectedLine: [3, 7],
    expectedCategory: ["off-by-one", "wrong-type"],
  },
  {
    id: 8,
    language: "Python",
    code: `def count_even(numbers):
    count = 0
    for number in numbers:
        if number % 2 == 0:
            count += 1
    return count
print(count_even([3, 4, 8, 11]))`,
    errorMessage: "",
    expectedLine: null,
    expectedCategory: null,
  },
];