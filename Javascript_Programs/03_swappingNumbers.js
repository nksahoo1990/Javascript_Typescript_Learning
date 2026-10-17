let a = 10, b = 20;
console.log(`Before swapping: a = ${a}, b = ${b}`);

// temporary variable to hold the value of a

let temp = a;
a = b;
b = temp;

console.log(`After swapping: a = ${a}, b = ${b}`);

// Swapping without using a temporary variable
// Destructuring assignment

let x = 30, y = 40;
console.log(`Before swapping: x = ${x}, y = ${y}`);

[x, y] = [y, x]
console.log(`After swapping: x = ${x}, y = ${y}`);
