class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}

const student1 = new Student(18, "Viraj");

console.log("Student Id : ", student1.id);
console.log("Student Name : ", student1.name);