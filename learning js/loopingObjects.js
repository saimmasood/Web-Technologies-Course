let student = {
    name: "Saim",
    age: 20,
    department: "Computer Science",
    semester: 5
};

// looping thorugh
for (let key in student) {
    console.log("Key:", key);
    console.log("Value:", student[key]);
}