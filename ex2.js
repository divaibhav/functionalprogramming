const numbers = [1,2,3,4,5];

const updatedArray = (numbers) =>{
    let temp = [];
    numbers.forEach(element => {
        temp.push(element + 1);
    });
    return temp;
};

const updatedArray1 = numbers.map(x => x+1);
console.log(updatedArray(numbers));
console.log(updatedArray1);
console.log(numbers);


