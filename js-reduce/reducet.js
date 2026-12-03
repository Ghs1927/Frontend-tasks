// FIND THE SMALLEST NUMBERS
let arr = [45, 12, 78, 5, 34, 9];
let smallest = Infinity;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < smallest) {
    smallest = arr[i];
  }
}

console.log("Normal Smallest:", smallest);

// Using reduce()

let arr1 = [45, 12, 78, 5, 34, 9];

let smallest1 = arr1.reduce((acc, n) => (n < acc ? n : acc), Infinity);

console.log("Reduce Smallest:", smallest1);

// 2. SEPARATE EVEN AND ODD NUMBERS
let arr2 = [10, 15, 20, 25, 30, 35, 40];

let result = {
  even: [],
  odd: [],
};

for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] % 2 === 0) {
    result.even.push(arr2[i]);
  } else {
    result.odd.push(arr2[i]);
  }
}

console.log("Normal Separation:", result);

// Using reduce()

let arr3 = [10, 15, 20, 25, 30, 35, 40];

let result1 = arr3.reduce(
  (acc, n) => {
    if (n % 2 === 0) {
      acc.even.push(n);
    } else {
      acc.odd.push(n);
    }

    return acc;
  },
  {
    even: [],
    odd: [],
  },
);

console.log("Reduce Separation:", result1);

// 3. GROUP STUDENTS BY PASS AND FAIL
let students = [
  { name: "Rahul", marks: 85 },
  { name: "Priya", marks: 32 },
  { name: "Arjun", marks: 65 },
  { name: "Sneha", marks: 25 },
  { name: "Kiran", marks: 90 },
];

let result2 = {
  pass: [],
  fail: [],
};

for (let i = 0; i < students.length; i++) {
  if (students[i].marks >= 40) {
    result2.pass.push(students[i].name);
  } else {
    result2.fail.push(students[i].name);
  }
}

console.log("Normal Grouping:", result2);

// Using reduce()

let students1 = [
  { name: "Rahul", marks: 85 },
  { name: "Priya", marks: 32 },
  { name: "Arjun", marks: 65 },
  { name: "Sneha", marks: 25 },
  { name: "Kiran", marks: 90 },
];

let result3 = students1.reduce(
  (acc, student) => {
    if (student.marks >= 40) {
      acc.pass.push(student.name);
    } else {
      acc.fail.push(student.name);
    }

    return acc;
  },
  {
    pass: [],
    fail: [],
  },
);

console.log("Reduce Grouping:", result3);

// 4. FIND TOTAL SALARY BY DEPARTMENT
let employees = [
  { name: "Rahul", department: "IT", salary: 30000 },
  { name: "Priya", department: "HR", salary: 40000 },
  { name: "Arjun", department: "IT", salary: 50000 },
  { name: "Sneha", department: "HR", salary: 35000 },
  { name: "Kiran", department: "Finance", salary: 45000 },
];

let result4 = {};

for (let i = 0; i < employees.length; i++) {
  let dept = employees[i].department;

  if (result4[dept]) {
    result4[dept] += employees[i].salary;
  } else {
    result4[dept] = employees[i].salary;
  }
}

console.log("Normal Department Salary:", result4);

// Using reduce()

let employees1 = [
  { name: "Rahul", department: "IT", salary: 30000 },
  { name: "Priya", department: "HR", salary: 40000 },
  { name: "Arjun", department: "IT", salary: 50000 },
  { name: "Sneha", department: "HR", salary: 35000 },
  { name: "Kiran", department: "Finance", salary: 45000 },
];

let result5 = employees1.reduce((acc, emp) => {
  acc[emp.department] = (acc[emp.department] || 0) + emp.salary;

  return acc;
}, {});

console.log("Reduce Department Salary:", result5);

// 5. FLATTEN A NESTED ARRAY
let arr4 = [1, [2, 3], [4, 5], [6, 7]];
let result6 = [];

for (let i = 0; i < arr4.length; i++) {
  if (Array.isArray(arr4[i])) {
    for (let j = 0; j < arr4[i].length; j++) {
      result6.push(arr4[i][j]);
    }
  } else {
    result6.push(arr4[i]);
  }
}

console.log("Normal Flatten:", result6);

// Using reduce()

let arr5 = [1, [2, 3], [4, 5], [6, 7]];

let result7 = arr5.reduce((acc, value) => {
  return acc.concat(value);
}, []);

console.log("Reduce Flatten:", result7);
// 6. FIND THE LONGEST STRING
let arr6 = ["apple", "javascript", "react", "programming", "java"];

let longest = "";

for (let i = 0; i < arr6.length; i++) {
  if (arr6[i].length > longest.length) {
    longest = arr6[i];
  }
}

console.log("Normal Longest String:", longest);

// Using reduce()

let arr7 = ["apple", "javascript", "react", "programming", "java"];

let longest1 = arr7.reduce(
  (acc, str) => (str.length > acc.length ? str : acc),
  "",
);

console.log("Reduce Longest String:", longest1);

// 7. COUNT WORDS IN A SENTENCE
let sentence = "javascript is a powerful programming language";

let words = sentence.split(" ");
let result8 = {};

for (let i = 0; i < words.length; i++) {
  if (result8[words[i]]) {
    result8[words[i]]++;
  } else {
    result8[words[i]] = 1;
  }
}

console.log("Normal Word Count:", result8);

// Using reduce()

let sentence1 = "javascript is a powerful programming language";

let result9 = sentence1.split(" ").reduce((acc, word) => {
  acc[word] = (acc[word] || 0) + 1;
  return acc;
}, {});

console.log("Reduce Word Count:", result9);

// 8. CALCULATE TOTAL SALES BY PRODUCT
let sales = [
  { product: "Laptop", amount: 50000 },
  { product: "Mobile", amount: 20000 },
  { product: "Laptop", amount: 30000 },
  { product: "Mouse", amount: 1000 },
  { product: "Mobile", amount: 15000 },
];

let result10 = {};

for (let i = 0; i < sales.length; i++) {
  let name = sales[i].product;

  if (result10[name]) {
    result10[name] += sales[i].amount;
  } else {
    result10[name] = sales[i].amount;
  }
}

console.log("Normal Sales:", result10);

// Using reduce()

let sales1 = [
  { product: "Laptop", amount: 50000 },
  { product: "Mobile", amount: 20000 },
  { product: "Laptop", amount: 30000 },
  { product: "Mouse", amount: 1000 },
  { product: "Mobile", amount: 15000 },
];

let result11 = sales1.reduce((acc, item) => {
  acc[item.product] = (acc[item.product] || 0) + item.amount;

  return acc;
}, {});

console.log("Reduce Sales:", result11);
