const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const arr3 = [...arr1, ...arr2];

console.log(arr3); // [1,2,3,4,5,6]

const obj1 = { first: 10, second: 20 };
const obj2 = { third: 30, fourth: 40 };

const obj3 = { ...obj1, ...obj2 }; 

console.log(obj3); // {first:10,second:20,third:30,fourth:40}