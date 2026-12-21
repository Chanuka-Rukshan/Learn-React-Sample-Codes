function randomNumberAdd(a,b){
    let time = Date.now();
    return a + b + time;
}

// console.log(randomNumberAdd(10,15));

for(let i = 0; i<1000; i++){
    console.log(randomNumberAdd(10,15));
}