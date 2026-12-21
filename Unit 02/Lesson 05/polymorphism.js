class Animal {
    constructor() {
        console.log('An Animal is Created.');
    }

    makeSound() {
        console.log('Animals Genarally make sounds.');
    }
}

class Dog extends Animal {
    constructor() {
        super();
        console.log('A Dog is Created.')
    }

    // polymorphism
    makeSound() {
        console.log('Dogs Normaly Bark.');
    }

}

class Cat extends Animal {
    constructor() {
        super();
        console.log('A Cat Created.')
    }

    // polymorphism
    makeSound() {
        console.log('Cats Normaly Meow Meow...');
    }
}

// const someAnimal = new Animal;

// someAnimal.makeSound();

const tommy = new Dog;

tommy.makeSound();

const lassy = new Cat;
lassy.makeSound();