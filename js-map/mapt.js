// CALCULATE AGE FROM BIRTH YEAR
let birthYears = [2000, 2002, 1998, 2005];
let result4 = [];

for (let i = 0; i < birthYears.length; i++) {
  result4.push(2026 - birthYears[i]);
}

console.log("Using for loop:", result4);

// Using map()

let result5 = birthYears.map((year) => 2026 - year);

console.log("Using map:", result5);

// 2.ADD GST TO MULTIPLE PRODUCTS
let items = [
  { name: "TV", price: 30000 },
  { name: "Fridge", price: 25000 },
  { name: "Washing Machine", price: 18000 },
];

let result6 = [];

for (let i = 0; i < items.length; i++) {
  let obj = {
    name: items[i].name,
    originalPrice: items[i].price,
    gst: items[i].price * 0.18,
    totalPrice: items[i].price * 1.18,
  };

  result6.push(obj);
}

console.log("Using for loop:", result6);

// Using map()

let result7 = items.map((item) => ({
  name: item.name,
  originalPrice: item.price,
  gst: item.price * 0.18,
  totalPrice: item.price * 1.18,
}));

console.log("Using map:", result7);

// 3.EXTRACT PRODUCT NAMES AND PRICES
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Mouse", price: 800 },
];

let result2 = [];

for (let i = 0; i < products.length; i++) {
  let obj = {
    productName: products[i].name,
    productPrice: products[i].price,
  };

  result2.push(obj);
}

console.log("Using for loop:", result2);

// Using map()

let result3 = products.map((p) => ({
  productName: p.name,
  productPrice: p.price,
}));

console.log("Using map:", result3);

// 4.TRANSFORM EMPLOYEE DETAILS
let employees = [
  { name: "Rahul", salary: 30000, department: "IT" },
  { name: "Priya", salary: 40000, department: "HR" },
  { name: "Arjun", salary: 50000, department: "Finance" },
];

let result10 = [];

for (let i = 0; i < employees.length; i++) {
  let obj = {
    employeeName: employees[i].name.toUpperCase(),
    annualSalary: employees[i].salary * 12,
    department: employees[i].department,
  };

  result10.push(obj);
}

console.log("Using for loop:", result10);

// Using map()

let result11 = employees.map((emp) => ({
  employeeName: emp.name.toUpperCase(),
  annualSalary: emp.salary * 12,
  department: emp.department,
}));

console.log("Using map:", result11);
