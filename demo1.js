const numbers = [151,122,213,1454,5];

const max = numbers.reduce(
    //sum
    (pre, current) => {
        
        console.log(pre);

        
       
        
      return pre + current;  
    }
);

console.log(max);


// check for Math.min
const min = Math.min(...numbers);

console.log(min);

console.log(...numbers);

const newNumbers = [...numbers, 56, 45, 8974];

console.log(newNumbers);


// map
const salaries = [50000,60000,20000,35000];

// increase salary of each employee for jan 10%

const janSalaries = salaries.map(
        (salary) => salary + salary * 0.10
);
console.log(janSalaries);
console.log(salaries);

// find the total cost increase in salary cost for the company
//16500
//ex1
const people = [
    { name: "Alice", age: 25 },
   { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 }
];
const names = people.map( p => p.name);
console.log(names);




