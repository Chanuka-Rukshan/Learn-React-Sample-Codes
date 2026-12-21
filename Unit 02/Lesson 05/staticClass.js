class Square {
    constructor(_width) {
        this.width = _width;
        this.height = _width;
    }

    getArea() {
        return this.width * this.height;
    }

    // static function
    static calArea(a, b) {
        return a * b;
    }
}

console.log(Square.calArea(5,6));