const arr1 = [1, 2, 3, 4, 5];

// let a = arr1[0];
// let b = arr1[1];
// console.log(a,b);

const [first, second, ...rest_arguments] = arr1;

console.log(first); // 1
console.log(second); // 2
console.log(rest_arguments); // [3,4,5]

const obj1 = { one: 10, two: 20, three: 30, four: 40, five: 50 };
// const { one, two, ...rest_obj } = obj1;
const { one:x, two, ...rest_obj } = obj1;


console.log(x); // 10
console.log(two); // 20
console.log(rest_obj); // {three:30, four:40, five:50}