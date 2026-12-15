const year = 2000;

function isLeapYear(number) {
  if (number % 4 === 0 && (!(number % 100 === 0) || (number % 400 === 0))) {
    return `${number} is a leap year.`;
  } else {
    return number + " is not a leap year.";
  }
}

const result = isLeapYear(year);
console.log(result);
console.log(isLeapYear(2024));
console.log(isLeapYear(1900));
console.log(isLeapYear(1901));