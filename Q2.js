const students = [];

students.push({ id: 1, name: "Viraj" }, { id: 2, name: "Rahul" }, { id: 3, name: "Amit" });

console.log("Student List : ");

students.forEach((e) => console.log(e));

let isStudent = students.findIndex((s) => s.id === 2);

if (isStudent !== -1) {
    console.log("Delet Student : ", students[isStudent])
    students.splice(isStudent, 1);
} else {
    console.log("Student not found");
}

let find = students.find((e) => e.id === 1)

if (find) {
    console.log("Search Student : ", find)
} else {
    console.log("Search Student not found");
}