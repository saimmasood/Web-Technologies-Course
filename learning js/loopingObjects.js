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
};




let student2 = {
    name: "Saim",
    age: 20,

    education: {
        university: "UCP",
        department: "Computer Science",
        semester: 5
    },

    subjectsAndMarks: {
        programming: 85,
        database: 90,
        web: 88
    }
};

for (let key in student2) {

    if (typeof student2[key] === "object") {

        console.log(key + ":");

        // Looping the nested 
        for (let innerKey in student2[key]) {
            console.log(innerKey + ":", student2[key][innerKey]);
        }

    } else {
        console.log(key + ":", student2[key]);
    }
}