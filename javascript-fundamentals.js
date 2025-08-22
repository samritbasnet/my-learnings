// 🚀 JavaScript Fundamentals - Complete Junior Developer Guide
// Master these concepts to become a proficient JavaScript developer

console.log("=== JAVASCRIPT FUNDAMENTALS FOR JUNIOR DEVELOPERS ===");

// ==========================================
// 📝 1. VARIABLES & DATA TYPES
// ==========================================
console.log("\n📝 1. VARIABLES & DATA TYPES");

// Variable declarations
var oldWay = "var is function-scoped";  // Avoid using var
let modernWay = "let is block-scoped";  // Use let for variables that change
const constant = "const is block-scoped and immutable"; // Use const when value won't change

console.log("Variable declarations:", { oldWay, modernWay, constant });

// Primitive Data Types (stored by value)
let number = 42;                    // Number
let bigNumber = 123n;              // BigInt
let text = "Hello World";          // String
let isTrue = true;                 // Boolean
let nothing = null;                // Null (intentional absence)
let notDefined;                    // Undefined (not assigned)
let unique = Symbol('id');         // Symbol (unique identifier)

console.log("Primitive types:");
console.log("Number:", number, typeof number);
console.log("BigInt:", bigNumber, typeof bigNumber);
console.log("String:", text, typeof text);
console.log("Boolean:", isTrue, typeof isTrue);
console.log("Null:", nothing, typeof nothing);
console.log("Undefined:", notDefined, typeof notDefined);
console.log("Symbol:", unique, typeof unique);

// Reference Data Types (stored by reference)
let array = [1, 2, 3, 4, 5];
let object = { name: "John", age: 30 };
let func = function() { return "I'm a function"; };

console.log("Reference types:");
console.log("Array:", array, typeof array);
console.log("Object:", object, typeof object);
console.log("Function:", func, typeof func);

// Type coercion examples
console.log("Type coercion:");
console.log("'5' + 3 =", '5' + 3);           // String concatenation
console.log("'5' - 3 =", '5' - 3);           // Number subtraction
console.log("true + 1 =", true + 1);         // Boolean to number
console.log("false + 1 =", false + 1);       // Boolean to number

// ==========================================
// 🔧 2. FUNCTIONS (ESSENTIAL FOR INTERVIEWS)
// ==========================================
console.log("\n🔧 2. FUNCTIONS");

// Function Declaration (hoisted)
function declaration(name) {
    return `Hello, ${name}!`;
}

// Function Expression (not hoisted)
const expression = function(a, b) {
    return a + b;
};

// Arrow Functions (ES6+) - most modern
const arrow = (a, b) => a * b;

// Arrow function with block body
const complexArrow = (a, b, operation) => {
    switch(operation) {
        case 'add': return a + b;
        case 'subtract': return a - b;
        case 'multiply': return a * b;
        case 'divide': return b !== 0 ? a / b : 'Cannot divide by zero';
        default: return 'Invalid operation';
    }
};

// Higher-order functions (functions that take/return functions)
const higherOrder = (fn, a, b) => fn(a, b);

// IIFE (Immediately Invoked Function Expression)
const iifeResult = (function(name) {
    return `IIFE says hello to ${name}`;
})("World");

console.log("Function examples:");
console.log("Declaration:", declaration("Alice"));
console.log("Expression:", expression(5, 3));
console.log("Arrow:", arrow(4, 3));
console.log("Complex arrow:", complexArrow(10, 5, 'divide'));
console.log("Higher-order:", higherOrder(expression, 8, 2));
console.log("IIFE:", iifeResult);

// Function scope and closures (IMPORTANT for interviews)
function outerFunction(x) {
    // Closure: inner function has access to outer function's variables
    function innerFunction(y) {
        return x + y; // x is from outer scope
    }
    return innerFunction;
}

const closureExample = outerFunction(10);
console.log("Closure example:", closureExample(5)); // Returns 15

// Default parameters
function greetWithDefault(name = "Guest", greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log("Default params:", greetWithDefault());
console.log("Default params:", greetWithDefault("John", "Hi"));

// Rest parameters
function sumAll(...numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}

console.log("Rest params:", sumAll(1, 2, 3, 4, 5));

// ==========================================
// 📋 3. ARRAYS & ARRAY METHODS (CRUCIAL!)
// ==========================================
console.log("\n📋 3. ARRAYS & ARRAY METHODS");

const fruits = ['apple', 'banana', 'orange'];
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Mutating methods (change original array)
console.log("Mutating methods:");
const fruitsCopy = [...fruits]; // Spread operator for copying
fruitsCopy.push('grape');       // Add to end
fruitsCopy.unshift('mango');    // Add to beginning
console.log("After push/unshift:", fruitsCopy);

const lastFruit = fruitsCopy.pop();     // Remove from end
const firstFruit = fruitsCopy.shift();  // Remove from beginning
console.log("Removed:", { firstFruit, lastFruit }, "Remaining:", fruitsCopy);

// Non-mutating methods (return new array) - PREFERRED in modern JS
console.log("Non-mutating methods:");

// map() - transform each element
const doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);

// filter() - keep elements that pass condition
const evens = numbers.filter(num => num % 2 === 0);
console.log("Even numbers:", evens);

// reduce() - reduce array to single value
const sum = numbers.reduce((accumulator, current) => accumulator + current, 0);
const max = numbers.reduce((max, current) => current > max ? current : max);
console.log("Sum:", sum, "Max:", max);

// find() - first element that matches
const found = numbers.find(num => num > 5);
console.log("First number > 5:", found);

// some() & every() - boolean checks
const hasEven = numbers.some(num => num % 2 === 0);
const allPositive = numbers.every(num => num > 0);
console.log("Has even:", hasEven, "All positive:", allPositive);

// includes() - check if element exists
console.log("Includes 5:", numbers.includes(5));

// forEach() - execute function for each element (no return value)
console.log("forEach output:");
numbers.slice(0, 3).forEach((num, index) => {
    console.log(`Index ${index}: ${num}`);
});

// Advanced array methods
const nested = [[1, 2], [3, 4], [5, 6]];
const flattened = nested.flat();
console.log("Flattened:", flattened);

const mapped = numbers.slice(0, 3).flatMap(x => [x, x * 2]);
console.log("FlatMap:", mapped);

// Array destructuring
const [first, second, ...rest] = numbers;
console.log("Destructuring:", { first, second, rest: rest.slice(0, 3) });

// ==========================================
// 🏢 4. OBJECTS (ESSENTIAL FOR REAL APPS)
// ==========================================
console.log("\n🏢 4. OBJECTS");

// Object creation methods
const person1 = {
    name: 'John',
    age: 30,
    city: 'New York',
    hobbies: ['reading', 'swimming'],
    
    // Method (function inside object)
    introduce() {  // ES6 shorthand
        return `Hi, I'm ${this.name}, ${this.age} years old.`;
    },
    
    // Traditional method syntax
    greet: function() {
        return `Hello from ${this.name}`;
    }
};

// Object property access
console.log("Dot notation:", person1.name);
console.log("Bracket notation:", person1['age']);
console.log("Method call:", person1.introduce());

// Dynamic property access
const prop = 'city';
console.log("Dynamic access:", person1[prop]);

// Object methods (IMPORTANT for interviews)
console.log("Object static methods:");
console.log("Keys:", Object.keys(person1));
console.log("Values:", Object.values(person1).slice(0, 4)); // Limit output
console.log("Entries:", Object.entries(person1).slice(0, 3));

// Object destructuring
const { name, age, city } = person1;
console.log("Destructured:", { name, age, city });

// Nested destructuring
const user = {
    id: 1,
    profile: {
        name: 'Alice',
        settings: { theme: 'dark', lang: 'en' }
    }
};

const { profile: { name: userName, settings: { theme } } } = user;
console.log("Nested destructuring:", { userName, theme });

// Object spread operator
const person2 = { ...person1, age: 31, email: 'john@example.com' };
console.log("Spread operator:", person2.email, person2.age);

// Object.assign()
const merged = Object.assign({}, person1, { occupation: 'Developer' });
console.log("Object.assign:", merged.occupation);

// ==========================================
// 🔀 5. CONTROL FLOW & CONDITIONALS
// ==========================================
console.log("\n🔀 5. CONTROL FLOW");

const userAge = 25;
const userRole = 'admin';

// If-else statements
if (userAge >= 21) {
    console.log("Can drink alcohol");
} else if (userAge >= 18) {
    console.log("Adult but cannot drink");
} else {
    console.log("Minor");
}

// Switch statement
switch(userRole) {
    case 'admin':
        console.log("Full access granted");
        break;
    case 'user':
        console.log("Limited access");
        break;
    case 'guest':
        console.log("Read-only access");
        break;
    default:
        console.log("No access");
}

// Ternary operator (condition ? true : false)
const accessLevel = userAge >= 18 ? 'full' : 'restricted';
console.log("Access level:", accessLevel);

// Logical operators
const isLoggedIn = true;
const isPremium = false;

console.log("Logical AND:", isLoggedIn && isPremium);
console.log("Logical OR:", isLoggedIn || isPremium);
console.log("Logical NOT:", !isPremium);

// Short-circuit evaluation
const defaultName = null || undefined || "Anonymous";
console.log("Default name:", defaultName);

// Nullish coalescing (??) - ES2020
const userName2 = null ?? "Guest";
console.log("Nullish coalescing:", userName2);

// Optional chaining (?.) - ES2020
const userData = { profile: { name: "Alice" } };
console.log("Optional chaining:", userData?.profile?.name);
console.log("Safe access:", userData?.profile?.age ?? "Not provided");

// ==========================================
// 🔄 6. LOOPS (IMPORTANT FOR ALGORITHMS)
// ==========================================
console.log("\n🔄 6. LOOPS");

// For loop - traditional
console.log("Traditional for loop:");
for (let i = 0; i < 3; i++) {
    console.log(`Iteration ${i}`);
}

// While loop
console.log("While loop:");
let count = 0;
while (count < 3) {
    console.log(`Count: ${count}`);
    count++;
}

// Do-while loop
console.log("Do-while loop:");
let num = 0;
do {
    console.log(`Do-while: ${num}`);
    num++;
} while (num < 2);

// For...of loop (for iterables like arrays, strings)
console.log("For...of loop (arrays):");
const colors = ['red', 'green', 'blue'];
for (let color of colors) {
    console.log(`Color: ${color}`);
}

console.log("For...of loop (strings):");
for (let char of "Hello") {
    console.log(`Char: ${char}`);
}

// For...in loop (for object properties)
console.log("For...in loop (objects):");
const car = { brand: 'Toyota', model: 'Camry', year: 2021 };
for (let key in car) {
    console.log(`${key}: ${car[key]}`);
}

// Break and continue
console.log("Break and continue:");
for (let i = 0; i < 5; i++) {
    if (i === 2) continue; // Skip iteration
    if (i === 4) break;    // Exit loop
    console.log(`Loop value: ${i}`);
}

// ==========================================
// ❌ 7. ERROR HANDLING (CRITICAL FOR PRODUCTION)
// ==========================================
console.log("\n❌ 7. ERROR HANDLING");

// Try-catch-finally
try {
    let result = 10 / 2;
    console.log("Division result:", result);
    
    // Intentional error
    throw new Error("Something went wrong!");
    
} catch (error) {
    console.error("Caught error:", error.message);
} finally {
    console.log("Finally block always executes");
}

// Custom error handling function
function safeDivision(a, b) {
    try {
        if (b === 0) {
            throw new Error("Division by zero is not allowed");
        }
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new TypeError("Both arguments must be numbers");
        }
        return a / b;
    } catch (error) {
        console.error("Error in safeDivision:", error.message);
        return null;
    }
}

console.log("Safe division examples:");
console.log("10 / 2 =", safeDivision(10, 2));
console.log("10 / 0 =", safeDivision(10, 0));
console.log("'10' / 2 =", safeDivision('10', 2));

// ==========================================
// 🧠 8. ADVANCED CONCEPTS (INTERVIEW FAVORITES)
// ==========================================
console.log("\n🧠 8. ADVANCED CONCEPTS");

// Hoisting example
console.log("Hoisting:");
console.log("Before declaration:", typeof hoistedVar); // undefined (not error)
var hoistedVar = "I'm hoisted";

// hoistedFunction(); // This would work due to hoisting
function hoistedFunction() {
    return "Function declarations are hoisted";
}

// Scope chain
function outerScope() {
    const outerVar = "I'm in outer scope";
    
    function innerScope() {
        const innerVar = "I'm in inner scope";
        console.log("Inner can access:", outerVar);
        console.log("Inner var:", innerVar);
    }
    
    innerScope();
    // console.log(innerVar); // Would cause error - not accessible
}

outerScope();

// Callback functions
function processData(data, callback) {
    console.log("Processing:", data);
    callback(data.toUpperCase());
}

processData("hello world", function(result) {
    console.log("Callback result:", result);
});

// Array callback methods combined
const students = [
    { name: 'Alice', grade: 85 },
    { name: 'Bob', grade: 92 },
    { name: 'Charlie', grade: 78 },
    { name: 'Diana', grade: 96 }
];

const topStudents = students
    .filter(student => student.grade >= 90)
    .map(student => student.name)
    .sort();

console.log("Top students:", topStudents);

// ==========================================
// 💪 9. PRACTICAL PROBLEMS & PATTERNS
// ==========================================
console.log("\n💪 9. PRACTICAL PROBLEMS");

// Problem 1: Find maximum number in array
function findMax(arr) {
    if (arr.length === 0) return undefined;
    return arr.reduce((max, current) => current > max ? current : max);
}

console.log("Max in [3, 7, 2, 9, 1]:", findMax([3, 7, 2, 9, 1]));

// Problem 2: Count word frequency
function wordFrequency(str) {
    return str.toLowerCase()
              .split(' ')
              .reduce((freq, word) => {
                  freq[word] = (freq[word] || 0) + 1;
                  return freq;
              }, {});
}

console.log("Word frequency:", wordFrequency("hello world hello"));

// Problem 3: Remove duplicates from array
function removeDuplicates(arr) {
    return [...new Set(arr)]; // Using Set
}

// Alternative method
function removeDuplicatesFilter(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
}

console.log("Remove duplicates:", removeDuplicates([1, 2, 2, 3, 3, 4]));

// Problem 4: Flatten nested array
function flattenArray(arr) {
    return arr.reduce((flat, item) => {
        return flat.concat(Array.isArray(item) ? flattenArray(item) : item);
    }, []);
}

console.log("Flatten nested:", flattenArray([1, [2, 3], [4, [5, 6]]]));

// Problem 5: Group objects by property
function groupBy(arr, key) {
    return arr.reduce((groups, item) => {
        const group = item[key];
        groups[group] = groups[group] || [];
        groups[group].push(item);
        return groups;
    }, {});
}

const people = [
    { name: 'Alice', department: 'Engineering' },
    { name: 'Bob', department: 'Marketing' },
    { name: 'Charlie', department: 'Engineering' }
];

console.log("Group by department:", groupBy(people, 'department'));

// Problem 6: Deep clone object
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj);
    if (obj instanceof Array) return obj.map(item => deepClone(item));
    
    const cloned = {};
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            cloned[key] = deepClone(obj[key]);
        }
    }
    return cloned;
}

const original = { a: 1, b: { c: 2, d: [3, 4] } };
const cloned = deepClone(original);
cloned.b.c = 999;
console.log("Original:", original.b.c); // Still 2
console.log("Cloned:", cloned.b.c);     // Now 999

console.log("\n🎉 JavaScript Fundamentals Complete!");
console.log("✅ You now know the essential concepts for junior developer interviews!");
console.log("🚀 Next steps: Practice LeetCode problems and solve real coding challenges!");

// ==========================================
// 🎯 QUICK REFERENCE CHEAT SHEET
// ==========================================
console.log("\n🎯 QUICK REFERENCE FOR INTERVIEWS:");
console.log(`
📋 ARRAY METHODS (Most Important):
• map() - transform elements
• filter() - select elements
• reduce() - combine to single value
• find() - first matching element
• some()/every() - boolean checks
• forEach() - execute for each

🏢 OBJECT OPERATIONS:
• Object.keys(obj) - get property names
• Object.values(obj) - get property values
• Object.entries(obj) - get [key, value] pairs
• {...obj} - spread operator (copy/merge)

🔧 FUNCTION TYPES:
• function name() {} - declaration (hoisted)
• const name = () => {} - arrow function
• const name = function() {} - expression

❌ ERROR HANDLING:
• try/catch/finally - handle errors
• throw new Error() - create custom errors
• typeof operator - check data types

🔄 LOOP PATTERNS:
• for...of - iterate over values
• for...in - iterate over keys
• Array.forEach() - functional iteration
• while/do-while - conditional loops
`);

console.log("\n💡 Remember: Practice these concepts daily and you'll master JavaScript!");