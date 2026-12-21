class Square {
    constructor(_width) {
        this.width = _width;
        this.height = _width;
    }

    getArea() {
        console.log(this.width,this.height);
        return this.width * this.height;
    }

    // Getter
    get area() {
        return this.width * this.height;
    }

    // Setter
    set area(newArea) {
        this.width = Math.sqrt(newArea);
        this.height = Math.sqrt(newArea);
    }

}

const newSquare = new Square(10);

console.log(newSquare.getArea()); // 100

console.log(newSquare.area); // 100

newSquare.area = 25;

console.log(newSquare.getArea());