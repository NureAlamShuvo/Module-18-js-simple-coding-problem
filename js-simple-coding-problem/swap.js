let a = 5; //a er man 7 korte hobe 
let b = 7; // b er man 5 korte hobe
console.log(a, b);
const temp = a;
a = b;
b = temp;
console.log(a, b);

// another system
let x = 2;
let y = 1;
console.log(x, y);
[x, y] = [y, x];
console.log(x, y);