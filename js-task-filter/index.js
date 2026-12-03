// 1
let numbers = [10, 20, 30, 20, 40, 10, 50, 30];
let output = [];
for (let i = 0; i < numbers.length; i++) {
  let count = 0;
  for (let j = 0; j < numbers.length; j++) {
    if (numbers[i] == numbers[j]) {
      count++;
    }
  }
  if (count > 1 && !output.includes(numbers[i])) {
    output.push(numbers[i]);
  }
}
console.log(output);
//filter()
let values = [10, 20, 30, 20, 40, 10, 50, 30];
let result = values.filter((a1, b1) => {
  return (
    (values.indexOf(a1) != b1 &&
      values.indexOf(a1) == values.lastIndexOf(a1)) ||
    (values.indexOf(a1) == b1 && values.lastIndexOf(a1) != b1)
  );
});
console.log([...new Set(result)]);

// 2.
let numbers2 = [2, 4, 5, 8, 11, 15, 17, 20, 23];
let output2 = [];
for (let i = 0; i < numbers2.length; i++) {
  let count = 0;
  for (let j = 1; j <= numbers2[i]; j++) {
    if (numbers2[i] % j == 0) {
      count++;
    }
  }
  if (count == 2) {
    output2.push(numbers2[i]);
  }
}
console.log(output2);
// filter()
let values2 = [2, 4, 5, 8, 11, 15, 17, 20, 23];
let result2 = values2.filter((a1) => {
  let count = 0;
  for (let i = 1; i <= a1; i++) {
    if (a1 % i == 0) {
      count++;
    }
  }
  return count == 2;
});
console.log(result2);
// 3.
let words = ["madam", "hello", "level", "world", "radar"];
let output3 = [];
for (let i = 0; i < words.length; i++) {
  let reverse = "";
  for (let j = words[i].length - 1; j >= 0; j--) {
    reverse = reverse + words[i][j];
  }
  if (words[i] == reverse) {
    output3.push(words[i]);
  }
}
console.log(output3);
// filter()
let words2 = ["madam", "hello", "level", "world", "radar"];
let result3 = words2.filter((a1) => {
  let reverse = a1.split("").reverse().join("");
  return a1 == reverse;
});
console.log(result3);
// 4
let students = [
  { name: "Rahul", marks: 85, age: 21 },
  { name: "Priya", marks: 65, age: 20 },
  { name: "Arjun", marks: 92, age: 23 },
  { name: "Sneha", marks: 78, age: 19 },
  { name: "Kiran", marks: 88, age: 21 },
];
let output4 = [];
for (let i = 0; i < students.length; i++) {
  if (students[i].marks > 70 && students[i].age < 22) {
    output4.push(students[i].name);
  }
}
console.log(output4);

// filter()
let result4 = students.filter((a1) => {
  return a1.marks > 70 && a1.age < 22;
});
console.log(result4);

// 5.
let products = [
  { name: "Laptop", price: 50000, rating: 4.5, stock: true },
  { name: "Mouse", price: 800, rating: 4.2, stock: true },
  { name: "Keyboard", price: 1500, rating: 3.8, stock: true },
  { name: "Headphones", price: 1800, rating: 4.5, stock: false },
  { name: "Speaker", price: 1200, rating: 4.3, stock: true },
];
let output5 = [];
for (let i = 0; i < products.length; i++) {
  if (
    products[i].price < 2000 &&
    products[i].rating > 4 &&
    products[i].stock == true
  ) {
    output5.push(products[i].name);
  }
}
console.log(output5);
// filter()
let result5 = products.filter((a1) => {
  return a1.price < 2000 && a1.rating > 4 && a1.stock == true;
});
console.log(result5);
