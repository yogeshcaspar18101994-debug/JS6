// task 1: Employee Bonus Calculator
let Name = "Ravi";
let Salary = 40000;
let Experience = 6;

console.log("Employee Name:" + Name);
console.log("Employee Salary:" + Salary);
console.log("Employee Experience:" + Experience  + "Years");

if (Experience >= 5){
    Bonus = (40000 * 0.2);
}else if( Experience >= 2){
    Bonus = (40000 * 0.1);
}else {
    Bonus = (40000 * 0.05);
}

console.log("Final Salary:" + (Salary + Bonus));

// task 2: College Admission System

let name = "Surya";
let age = 18;
let percentage = 80;

if (age >= 17){
    if (percentage >= 60){
        console.log("Admission Approved");
    }
} else {
    console.log("Admission Rejected");
}

// Task 3: Food Delivery Menu

let menu = 3;

switch (menu){
    case 1: 
        console.log("Order confirmed : Pizza"); break
    case 2:
        console.log("Order confirmed : Burger"); break
    case 3:
        console.log("Order confirmed : chicken roll"); break
    case 4:
        console.log("Order confirmed : Fried Rice"); break
    default:
        console.log(" Invalid selection");
}

// Task 4: Attendance Tracker

const students = [
    "Ram", "Rajiv", "Elango", "Pream", "John", 
    "Ethan", "Grant", "Brain", "Jackson", "Kennedy"
];
let totalStudents = 0;
for (const student of students){
    console.log(student);
    totalStudents++;
}
    console.log("Total Students:"+ totalStudents);

// Task 5: E-Commerce Cart

let cart = [
    { product: "Mobile", price: 15000 },
    { product: "Headset", price: 2000 },
    {product: "Charger", price: 1000 }
];
let totalCartValue = 0;
let mostExpensiveProduct = cart[0];

for (let item of cart){
    console.log("Product:"+ item.product + "Price:"+ item.price);
    totalCartValue += item.price;
    if(item.price > mostExpensiveProduct.price){
        mostExpensiveProduct = item;
    }
}
console.log("Total Cart Value:"+ totalCartValue);
console.log("Most Expensive Products:"+ mostExpensiveProduct.product);

// Task 6: Bank Account Management

let balance =10000;

function deposit (amount){
    if (amount >0){
        balance += amount;
            console.log("Deposited Amount:"+ amount);
    } else {
        console.log("Invalid Deposit Amount");
    }
}

function withdraw(amount){
    if (amount <= balance){
        balance -= amount;
            console.log("withdrew Amount:"+ amount);
    } else {
        console.log("Insufficient Balance!!");
    }
}

function checkBalance(){
    console.log("Remaining Balance:"+ balance);
}

checkBalance();

deposit(3000);
checkBalance();

withdraw(5000);
checkBalance();

// Task 7: Movie Ticket Booking

let Age = 15;

if (Age >= 0 && Age <= 5){
    console.log("Free Ticket");
} else if (Age >=6 && Age <=18){
    console.log("Ticket amount per person = 100");
} else if (Age >=19 && Age <=60){
    console.log("Ticket amount per person = 200");
} else {
    console.log("Ticket amount per Person = 120");
}

// Task 8: Online Shopping Discount

let PurchaseAmount = 7000;

if (PurchaseAmount >= 5000){
    discount = (PurchaseAmount * 0.2)
} else if (PurchaseAmount >= 3000){
    discount = (PurchaseAmount * 0.2)
} else if (PurchaseAmount >= 1000){
    discount = (PurchaseAmount * 0.05)
} else {
    console.log("NO Discount");
}

console.log("Original Amount:"+ PurchaseAmount);
console.log("Discount:"+ discount);
console.log("Final Amount:"+ (PurchaseAmount + discount));

// Task 9: Food Inventory System

let GroceryItems = ["Rice","Oil","Sugar","Milk","Egg"];
console.log("Initial Grocery Items:"+ GroceryItems);

GroceryItems.push("Salt", "Bread");
console.log("After adding 2 items:"+ GroceryItems);

GroceryItems.shift();
console.log("After removing first Item:"+GroceryItems);

GroceryItems.pop();
console.log("After removing the last Item:"+ GroceryItems);

let hasMilk = GroceryItems.includes("Milk");
console.log("Does Milk exits in the GroceryItems?:" , hasMilk);
console.log("Final GroceryItems:"+ GroceryItems);

// Task 10: Hospital Patient Management

const Patient = {
  patientName: "Eithan",
  patientAge: 27,
  disease: "Flu",
  doctor: "Dr. Adam",
};

for (const C in Patient){
    console.log(C, Patient[C]);
}

const {patientName, patientAge, disease, doctor}= Patient;
    console.log(patientName, patientAge, disease, doctor);

console.log("Patient Name:"+ patientName);
console.log("Patient Age:"+ patientAge);
console.log("Disease:"+ disease);
console.log("Consultant Doctor:"+ doctor);

// Task 11: Amazon Order Tracker

function sendSMS(){
    console.log("SMS Sent to customer");
}
function placeOrder(callback){
    console.log("Order Placed Successfully");

if (typeof callback === `function`){
    callback();
}
}
placeOrder(sendSMS);

// Task 12: Cashback Offer Generator

function* cashbackOfferGenerator(){
    yield "10% Cashback";
    yield "20% Cashback";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

const Offers = cashbackOfferGenerator();
    console.log(Offers.next().value);
    console.log(Offers.next().value);
    console.log(Offers.next().value);
    console.log(Offers.next().value);

// Task 13: Employee Database

const employees = [
    {id:1,name:"Rahul",salary:25000},
    {id:2,name:"Kavin",salary:30000},
    {id:3,name:"John",salary:40000}
];

const employeeNames = employees.map(emplyee => employees.name);
console.log("Employee Names:"+ employeeNames);
for (let i = 0; i < employees.length; i++){
    console.log(employees[i].name);
}
let totalSalary = 0;
for (const employee of employees){
    totalSalary += employee.salary;
}
console.log("Total Salary Expenses:"+ totalSalary);
let highestPaidEmployee = employees[0];
for (const employee of employees) {
    if (employee.salary > highestPaidEmployee.salary) {
        highestPaidEmployee = employee;
    }
}

console.log("Highest Paid Employee:", highestPaidEmployee.name);
console.log("Highest Salary:", highestPaidEmployee.salary);

// Task 14: Railway Reservation System

let availableSeats = 50;
console.log("Total Seats:" + availableSeats);

function bookSeats(requiredSeats){
    if (requiredSeats > availableSeats){
        console.log("Booking Rejected.. only " + availableSeats + " are available");
    } else {
        availableSeats -= requiredSeats;
        console.log("Successfully booked " + requiredSeats + " seats.");
        console.log("Remaining Seats:" + availableSeats);
    }
}
bookSeats(56);

// Task 15: Mobile Store Billing System
const products ={
    Mobile : 20000,
    Laptop : 55000,
    Headphone : 1500,
    Smartwatch : 4000
}
const requiredProducts =["Mobile", "Headphone", "Smartwatch"];
function generateBill(selectedItems){
    let totalAmount = 0;
    selectedItems.forEach(item => {
        if (products[item]){
            console.log("Item:" + item + ", Price:" + products[item]);
            totalAmount += products[item];
        }
    });
    return totalAmount;
}

const totalAmount = generateBill(requiredProducts);
const GSTRate = totalAmount * 0.18;
const finalBill = totalAmount + GSTRate;

console.log("Selected Products:" + requiredProducts);
console.log("Total Amount:" + totalAmount);
console.log("GST:" + GSTRate);
console.log("Final Bill:" + finalBill);




