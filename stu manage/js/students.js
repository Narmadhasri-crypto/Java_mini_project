// Default students (only first load)
const defaultStudents = [
    { name: "Arun Kumar", dept: "CSE", father: "Ravi Kumar" },
    { name: "Priya Sharma", dept: "ECE", father: "Mahesh Sharma" },
    { name: "Karthik S", dept: "MECH", father: "Suresh" },
    { name: "Divya R", dept: "CSE", father: "Rajendran" },
    { name: "Anand V", dept: "EEE", father: "Venkatesh" }
];

let students = JSON.parse(localStorage.getItem("students"));

if (!students) {
    students = defaultStudents;
    localStorage.setItem("students", JSON.stringify(students));
}

document.addEventListener("DOMContentLoaded", () => {

    // Add student page
    const form = document.getElementById("studentForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let student = {
                name: document.getElementById("name").value,
                dept: document.getElementById("dept").value,
                father: document.getElementById("father").value
            };

            students.push(student);
            localStorage.setItem("students", JSON.stringify(students));

            alert("Student added successfully!");
            this.reset();
        });
    }

    // View students page
    displayStudents();
});

function displayStudents() {
    const table = document.getElementById("studentTable");
    if (!table) return;

    table.innerHTML = "";
    students.forEach(s => {
        table.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.dept}</td>
                <td>${s.father}</td>
            </tr>
        `;
    });
}

function searchStudent() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(input)
            ? "" : "none";
    });
}