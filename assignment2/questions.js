// 1. Write code to display from 1 to 100 but just even numbers.

const evenArray = [];
for(let i = 1; i <= 100; i++) {
    if(i % 2 === 0) {
        evenArray.push(i);
    }
}
console.log("Answer 1");
console.log(evenArray,"\n");


// 2. Write a function to calculate which can add, subtract, multiply and divide two numbers. Use switch inside function.

function calculate(num1, num2, operator) {
    switch(operator) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if(num2 !== 0) {
                return num1 / num2;
            } else {
                return 'Cannot divide by zero';
            }
        default:
            return 'Invalid operator';
    }
}

console.log("Answer 2");
console.log(calculate(10, 5, '+'),"\n");



/* 3. You need to write a function findTax() that takes a number type variable as an argument which is the salary of a person. You need to calculate the tax amount on his salary by using the Js switch control flow. The tax rates are given below.

if 500000 >= salary > 0 then 0% tax on the entire salary.
If 1000000 >= salary > 500000 then 10% tax on the entire salary.
If 1500000 >= salary > 1000000 then 20% tax on the entire salary.
If the salary > 1500000 then 30% tax on the entire salary. */

const findTax = (salary) => {
    let taxRate;

    switch(true) {
        case (salary > 0 && salary <= 500000):
            taxRate = 0;
            break;
        case (salary > 500000 && salary <= 1000000):
            taxRate = salary * 0.10;
            break;
        case (salary > 1000000 && salary <= 1500000):
            taxRate = salary * 0.20;
            break;
        case (salary > 1500000):
            taxRate = salary * 0.30;
            break;
        default:
            taxRate = 'Invalid salary amount';
    }
    return taxRate;
}

console.log("Answer 3");
console.log(findTax(750000),"\n");

/* 4. Write a function to perform this. You are given two numbers n1 and n2. You need to find the sum of the products of their corresponding digits. So, for a number n1= 6 and n2 = 34, you'll do (6*4)+(0*3) = 24. */

function sumOfProducts(n1, n2) {
    let sum = 0;

    while(n1 > 0 || n2 > 0) {
        let d1 = n1 % 10;
        let d2 = n2 % 10;

        sum += d1 * d2;

        n1 = Math.floor(n1 / 10);
        n2 = Math.floor(n2 / 10);
    }

    return sum;
}

console.log("Answer 4");
console.log(sumOfProducts(6, 34));