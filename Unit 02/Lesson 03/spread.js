const arr1 = [1, 2, 3];
const arr2 = ['x', 'y', 'z'];

console.log(arr1, arr2); // [1,2,3] ['x','y','z']

function sum(a, b, c) {
    console.log(a + b + c); 
}

// sum(10,20,30);

// sum(arr1[0], arr1[1], arr1[2]);

sum(...arr1); // 6
