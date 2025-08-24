str = "hello world";
arr = [22, 40, 15, 34, 99, 61];
n = 25;

/* Exercise 1: Reverse a string */
function reverseString(str) {
    return str.split('').reverse().join('');

}
console.log(reverseString(str));


function countcharacters(str) {
    return str.length;
}   
console.log(countcharacters(str));


function CapitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
console.log(CapitalizeFirstLetter(str));


/*Exercise 2: Array Functions */
function findMaxMin(arr) {
    return {
        max: Math.max(...arr),
        min: Math.min(...arr)
    };
}
console.log(`The maximum value in the array is: ${findMaxMin(arr).max}`);
console.log(`The minimum value in the array is: ${findMaxMin(arr).min}`);


function SumOfArray(arr) {
    return arr.reduce((acc, curr) => acc + curr, 0);
}
console.log(`The sum of the array elements is: ${SumOfArray(arr)}`);


function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}
console.log(`The even numbers in the array are: ${filterEvenNumbers(arr)}`);


/*Exercise 3: Math Functions */

function findFactorial(n) {
    if (n === 0) {
        return 1;
    }
    return n * findFactorial(n - 1);
}
console.log(`The factorial of ${n} is: ${findFactorial(n)}`);



function isPrime(n) {
    if (n <= 1) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}
console.log(`Is ${n} a prime number? ${isPrime(n)}`);



function generateFibonacci(n) {
    const sequence = [0, 1]; 

    if (n <= 0) {
        return [];
    }
    if (n === 1) {
        return [0];
    }
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}
console.log(`The first ${n} terms of the Fibonacci sequence are: ${generateFibonacci(n)}`);





