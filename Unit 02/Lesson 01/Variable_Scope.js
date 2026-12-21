// Global Variables
var _var = 10;
let _let = 20;
const _const = 30;

console.log(_var,_let,_const); // 10 20 30

function scopeTest() {
    // Local Variables
    var _var2 = 100;
    let _let2 = 200;
    const _const2 = 300;

    if (true) {
        // Local Variables
        var _var3 = 'one';
        let _let3 = 'two';
        const _const3 = 'three';

        console.log(_var3, _let3, _const3); // one two three
    }

    console.log(_var2, _let2, _const2); // 100 200 300

}

scopeTest();

