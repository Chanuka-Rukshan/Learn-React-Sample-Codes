const arr1 = [5, 5, 5, 5, 10, 15, 100];

function sum(...args) {
    // args = [1,2,3,4,5,6] 
    let sum = 0;

    for (const arg of args) {
        // sum = sum + arg;
        sum += arg; 
    }
    console.log(sum);
}

sum(...arr1); // 145