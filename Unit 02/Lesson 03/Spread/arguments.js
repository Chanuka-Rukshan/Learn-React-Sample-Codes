function sum(a, b, c) {
    console.log(a + b + c);
}

const arr = [1, 2, 3];
const obj = { one: 10, two: 20, three: 30 };

sum(...arr); // 6

sum(...Object.values(obj)); // 60
