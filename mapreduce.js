const fruits = ['Apple', 'Banana', 'Apple', 'Orange' , 'Carrot', 'Carrot'];

const countFruits = fruits.map(
(current, index, fruits) => {  
          let count = fruits.reduce(
        (pre , element) => {        
            
            if(element === current){
                return pre + 1;
            }else{
                return pre;
            }
        } 
    ,0);

    
    const temp = {};
    temp[current] = count;
    return {[current]: count};

    //lack of practice for object literals
    //coming form java background

    // only contain single nome of the fruit
    
    
}
);

console.log(fruits);
console.log(countFruits);

