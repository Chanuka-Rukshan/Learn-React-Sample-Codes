this.name = 'Amoda';

console.log(this.name); // Amoda

const obj1 = {
    name: 'John', // 'fname' wenuwata 'name'
    normalfunction: function () {
        console.log(this.name);
    },
    arrowfunction: () => {
        console.log(this.name);
    }
};

obj1.normalfunction(); // John
obj1.arrowfunction();  // Amoda