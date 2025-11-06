// JavaScript Learning Guide - Complete JavaScript File

// ============================================================================
// 1. JAVASCRIPT BASICS
// ============================================================================

console.log("=== JavaScript Basics ===");

// This is a single-line comment
/* This is a multi-line comment */

// Output to console
console.log("Hello, World!");

// Alert popup
function showAlert() {
    alert("Welcome to JavaScript!");
}

// Basic arithmetic
function addNumbers() {
    console.log(5 + 3); // 8
    console.log(10 - 4); // 6
    return 5 + 3;
}

// ============================================================================
// 2. VARIABLES & DATA TYPES
// ============================================================================

console.log("\n=== Variables & Data Types ===");

// Variable declaration
let name = "John"; // String
const age = 25; // Constant number
var isStudent = true; // Boolean (older way)

// Data Types
let stringType = "Hello"; // String
let numberType = 42; // Number
let booleanType = true; // Boolean
let arrayType = [1, 2, 3]; // Array
let objectType = {name: "John", age: 25}; // Object
let nullType = null; // Null
let undefinedType; // Undefined

// Type checking
console.log("Type of name:", typeof name); // "string"
console.log("Type of age:", typeof age); // "number"

function createUser(userName, userAge) {
    const name = userName || "Anonymous";
    const age = userAge || "unknown";
    console.log(`User created: ${name}, ${age} years old`);
    console.log("Type of name:", typeof name);
    return { name, age };
}

// ============================================================================
// 3. FUNCTIONS
// ============================================================================

console.log("\n=== Functions ===");

// Function declaration
function greet(name) {
    return "Hello, " + name + "!";
}

// Function expression
const multiply = function(a, b) {
    return a * b;
};

// Arrow function (ES6)
const divide = (a, b) => a / b;

// Function with default parameters
function introduce(name = "Guest", age = 0) {
    return `My name is ${name} and I'm ${age} years old.`;
}

// Calling functions
console.log(greet("Alice")); // "Hello, Alice!"
console.log(multiply(4, 5)); // 20
console.log(divide(10, 2)); // 5
console.log(introduce()); // "My name is Guest and I'm 0 years old."

function calculate(num1, num2) {
    const add = (a, b) => a + b;
    const subtract = (a, b) => a - b;
    const multiply = (a, b) => a * b;
    const divide = (a, b) => b !== 0 ? a / b : "Cannot divide by zero";
    
    return {
        addition: add(num1, num2),
        subtraction: subtract(num1, num2),
        multiplication: multiply(num1, num2),
        division: divide(num1, num2)
    };
}

// ============================================================================
// 4. ARRAYS & OBJECTS
// ============================================================================

console.log("\n=== Arrays & Objects ===");

// Arrays
let fruits = ['apple', 'banana', 'orange'];
fruits.push('grape'); // Add to end
fruits.pop(); // Remove from end
fruits[0] = 'pear'; // Modify element

// Array methods
console.log("Original fruits:", fruits);
fruits.forEach(fruit => console.log("Fruit:", fruit));

let upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log("Uppercase fruits:", upperFruits);

let filteredFruits = fruits.filter(fruit => fruit.length > 5);
console.log("Filtered fruits (length > 5):", filteredFruits);

// Array reduction
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum of numbers:", sum);

// Objects
let person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    hobbies: ['reading', 'coding'],
    
    // Method
    getFullName: function() {
        return this.firstName + ' ' + this.lastName;
    },
    
    // ES6 method shorthand
    introduce() {
        return `Hi, I'm ${this.getFullName()} and I'm ${this.age} years old.`;
    }
};

// Accessing object properties
console.log("First name:", person.firstName); // "John"
console.log("Last name:", person['lastName']); // "Doe"
console.log("Full name:", person.getFullName());
console.log("Introduction:", person.introduce());

// ============================================================================
// 5. LOOPS & CONDITIONALS
// ============================================================================

console.log("\n=== Loops & Conditionals ===");

// If-else statements
function checkTemperature(temp) {
    if (temp > 30) {
        return "It's hot!";
    } else if (temp > 20) {
        return "It's warm!";
    } else {
        return "It's cold!";
    }
}

console.log("Temperature check (25°):", checkTemperature(25));

// Switch statement
function getDayMessage(day) {
    switch(day) {
        case "Monday":
            return "Start of week";
        case "Friday":
            return "Weekend is near!";
        case "Saturday":
        case "Sunday":
            return "It's weekend!";
        default:
            return "Regular day";
    }
}

console.log("Monday:", getDayMessage("Monday"));
console.log("Friday:", getDayMessage("Friday"));

// For loop
function runForLoop(limit) {
    console.log(`For loop up to ${limit}:`);
    for (let i = 0; i < limit; i++) {
        console.log("Count:", i);
    }
}

// While loop
function runWhileLoop(limit) {
    console.log(`While loop up to ${limit}:`);
    let count = 0;
    while (count < limit) {
        console.log("While count:", count);
        count++;
    }
}

// For...of loop (arrays)
function demonstrateForOf() {
    console.log("For...of loop with fruits:");
    for (let fruit of fruits) {
        console.log("Fruit:", fruit);
    }
}

// ============================================================================
// 6. DOM MANIPULATION FUNCTIONS
// ============================================================================

// These functions would be used in an HTML file

function changeText(elementId, newText) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = newText;
    }
}

function changeColor(elementId, color, backgroundColor) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.color = color;
        element.style.backgroundColor = backgroundColor;
    }
}

function addElement(parentId, tag, text) {
    const parent = document.getElementById(parentId);
    if (parent) {
        const newElement = document.createElement(tag);
        newElement.textContent = text;
        parent.appendChild(newElement);
        return newElement;
    }
}

// ============================================================================
// 7. EVENT HANDLING FUNCTIONS
// ============================================================================

function setupEventListeners() {
    // This would be called when the DOM is loaded
    const eventBox = document.getElementById('event-box');
    const eventInput = document.getElementById('event-input');
    const eventButton = document.getElementById('event-button');
    
    if (eventBox) {
        eventBox.addEventListener('click', function() {
            this.style.backgroundColor = this.style.backgroundColor === 'red' ? '#3498db' : 'red';
            this.textContent = this.style.backgroundColor === 'red' ? 'Clicked!' : 'Click Me!';
        });
    }
    
    if (eventInput) {
        eventInput.addEventListener('input', function(e) {
            const output = document.getElementById('event-output');
            if (output) {
                output.textContent = 'You typed: ' + e.target.value;
            }
        });
    }
    
    if (eventButton) {
        eventButton.addEventListener('click', function() {
            alert('Button clicked! Event listener working.');
        });
    }
}

// ============================================================================
// 8. ARRAY DEMONSTRATION FUNCTIONS
// ============================================================================

function demoArrays() {
    let numbers = [1, 2, 3, 4, 5];
    let doubled = numbers.map(n => n * 2);
    let evenNumbers = numbers.filter(n => n % 2 === 0);
    let sum = numbers.reduce((total, num) => total + num, 0);
    
    console.log("Array demonstration:");
    console.log("Original array:", numbers);
    console.log("Doubled:", doubled);
    console.log("Even numbers:", evenNumbers);
    console.log("Sum:", sum);
    
    return { numbers, doubled, evenNumbers, sum };
}

function demoObjects() {
    let car = {
        brand: 'Toyota',
        model: 'Camry',
        year: 2020,
        start: function() {
            return `${this.brand} ${this.model} is starting...`;
        },
        getAge: function() {
            return new Date().getFullYear() - this.year;
        }
    };
    
    console.log("Object demonstration:");
    console.log("Car:", car.brand, car.model);
    console.log(car.start());
    console.log("Car age:", car.getAge());
    
    return car;
}

// ============================================================================
// 9. CONTROL FLOW DEMONSTRATION
// ============================================================================

function runLoops(limit) {
    console.log(`Running loops with limit ${limit}:`);
    runForLoop(limit);
    runWhileLoop(limit);
    demonstrateForOf();
}

function checkDay(day) {
    return getDayMessage(day);
}

// ============================================================================
// 10. MODERN JAVASCRIPT FEATURES (ES6+)
// ============================================================================

console.log("\n=== Modern JavaScript Features ===");

// Destructuring
const [firstFruit, secondFruit] = fruits;
console.log("Destructured fruits:", firstFruit, secondFruit);

const { firstName, age: personAge } = person;
console.log("Destructured person:", firstName, personAge);

// Spread operator
const newFruits = [...fruits, 'mango'];
console.log("Spread operator:", newFruits);

const newPerson = { ...person, city: 'New York' };
console.log("Spread with objects:", newPerson);

// Template literals
const message = `
    Hello ${firstName}!
    You have ${fruits.length} fruits.
    Today is ${new Date().toLocaleDateString()}
`;
console.log("Template literal:", message);

// Promises and async/await
function simulateAsyncOperation() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Async operation completed!");
        }, 1000);
    });
}

async function runAsyncDemo() {
    console.log("Starting async operation...");
    const result = await simulateAsyncOperation();
    console.log("Async result:", result);
}

// ============================================================================
// DEMONSTRATION OF ALL FEATURES
// ============================================================================

// Run all demonstrations
function runAllDemos() {
    console.log("🚀 RUNNING ALL JAVASCRIPT DEMONSTRATIONS 🚀");
    
    // Basics
    addNumbers();
    
    // Variables
    createUser("Demo User", 30);
    
    // Functions
    console.log("Calculation:", calculate(10, 5));
    
    // Arrays & Objects
    demoArrays();
    demoObjects();
    
    // Loops & Conditionals
    runLoops(3);
    
    // Modern Features
    runAsyncDemo();
    
    console.log("✅ ALL DEMONSTRATIONS COMPLETED ✅");
}

// Export functions for use in HTML (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showAlert,
        addNumbers,
        createUser,
        calculate,
        changeText,
        changeColor,
        addElement,
        setupEventListeners,
        demoArrays,
        demoObjects,
        runLoops,
        checkDay,
        runAllDemos
    };
}

// Run demonstrations when script loads
console.log("📖 JAVASCRIPT LEARNING GUIDE LOADED 📖");
console.log("Call runAllDemos() to see all examples in action!");

// Uncomment the line below to run all demos automatically:
// runAllDemos();