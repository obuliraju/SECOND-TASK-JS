// task 1
let name = prompt("Enter your name:");
let age = prompt("Enter your age:");
console.log("My name is " + name);
console.log("I am " + age + " years old.");

// task 2
let completedDegree = confirm("Did you complete degree?");
if (completedDegree) {
    console.log("Degree completed.");
}
else {
    console.log("Degree not completed.");
}

// task 3
let mobilePrice = 15000;
let discount = 2000;

let finalPrice = mobilePrice - discount;
console.log ("Final price: " + finalPrice);

// task 4
let AGE =prompt("age: ");
if (AGE >= 18) {
    console.log("You are eligible to vote.");
}
else {
    console.log("You are not eligible to vote.");
}

// task 5
let cart = [
  "Rice",
  "Milk",
  "Sugar",
  "Tea Powder"
]
console.log("First product: " + cart[0]);
console.log("Last product: " + cart[cart.length - 1]);
console.log("Total products: " + cart.length);


// task 6
let student = {
    name : "Naveen",
    age : 18,
    course : "MERN"
}
console.log("Student name: " + student.name);
console.log("Student course: " + student.course);

// task 7
let salary = 25000;
let bonus  = 5000;
let totalSalary = salary + bonus;
console.log("Total salary: " + totalSalary);

// task 8
let username = prompt("Enter your username:");
let password = prompt("Enter your password:");
if (username === "admin" && password === "1234") {
    document.writeln("Login successful.");
} else {
    document.writeln("Invalid Credentials.");
}

// task 9
let foodPrice = 350;
let deliveryCharge = 50;
let totalBill = foodPrice + deliveryCharge;
let GST = totalBill * 0.05;
let grandTotal = totalBill + GST;   
console.log("Total bill: " + totalBill);
console.log("GST: " + GST);
console.log("Grand total: " + grandTotal);


// task 10
let product = {
   name : "Laptop",
   price : 50000,
   brand : "ASUS",
   stock : true
}
console.log("Product name: " + product.name);
console.log("Product brand: " + product.brand);
console.log("Product price: " + product.price);
console.log("Stock Available: " + product.stock);


// task 11

let isPresent = confirm("Present?");
if (isPresent) {
    console.log("Attendance marked.");
}else {
    console.log("Absent");
}


// task 12
let currentBalance = prompt("Enter your Current Balance");
let withdrawAmount = prompt("Enter the amount you want to withdraw");

if (withdrawAmount <= currentBalance) {
    let remainingBalance = currentBalance - withdrawAmount;
    console.log("Withdrawal successful.");
    console.log("Remaining balance: " + remainingBalance);
} else {
    console.log("Insufficient balance.");
}


// task 13
let employee = {
   name : prompt("Enter employee name:"),
   age : prompt("Enter employee age:"),
   department : prompt("Enter employee department:"),
   salary : prompt("Enter employee salary:")
}

console.log("Employee name: " + employee.name);
console.log("Employee age: " + employee.age);
console.log("Department: " + employee.department);
console.log("Annual Salary: " + employee.salary);

if (employee.salary >= 30000) {
    console.log("Senior Employee");
} else {
    console.log("Junior Employee");
}
