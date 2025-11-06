// TODO: 1.
function multiply(a, b, c) {
  if (a === b || b === c || a === c) {
    return "Error: Numbers must not be the same.";
  }
  return a * b * c;
}

// TODO: 2
const convertToSeconds = function(minutes) {
  return minutes * 60;
};

// TODO: 3
function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}

// TODO: 4
function reverseString(str) {
  return str.split('').reverse().join('');
}

// TODO: 5
function countVowels(str) {
  const vowels = 'aeiouAEIOU';
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// TODO: 6
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Testing the functions
console.log(multiply(2, 3, 4));            
console.log(convertToSeconds(5));          
console.log(fahrenheitToCelsius(100));     
console.log(reverseString("JavaScript"));  
console.log(countVowels("JavaScript"));   
console.log(isPrime(2));                   
console.log(isPrime(4));                  
console.log(isPrime(17));                  
console.log(isPrime(18));                  
