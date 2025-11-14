// 1)All Arithmetic operation using functions

// 2)Calculate total cart value

// a) parameter we need to pass array [199, 299, 499]

// b) Discount (Ex:10%)

// 3) Convert Celsius – Fahrenheit






function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  return a / b;
}

console.log("Addition:", add(31, 97));
console.log("Subtraction:", sub(31, 97));
console.log("Multiplication:", multiplication(31, 97));
console.log("Division:", division(31, 97));




function add(a,b,c){
    return a+b+c;      
}
let results = add(199,299,499);
console.log("Before-Discount:$", results);

let discount = (results/100)*10;
let totalamount = results-discount;
console.log("After-Discount:$", discount);
console.log("Final-Amount:$",totalamount);



















