"use strict";
class Student {
    name;
    constructor(name) {
        this.name = name;
    }
    display() {
        console.log(this.name);
    }
}
const s = new Student("Alice");
s.display();
