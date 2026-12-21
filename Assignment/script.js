
// Employee details

const employees = [
    { id: 1, name: "Rahul Sharma", department: "IT", salary: 65000 },
    { id: 2, name: "Priya Reddy", department: "HR", salary: 45000 },
    { id: 3, name: "Arjun Kumar", department: "Finance", salary: 55000 },
    { id: 4, name: "Sneha Patel", department: "Marketing", salary: 40000 },
    { id: 5, name: "Kiran Rao", department: "IT", salary: 75000 },
    { id: 6, name: "Ananya Das", department: "Sales", salary: 35000 },
    { id: 7, name: "Vikram Singh", department: "Finance", salary: 60000 },
    { id: 8, name: "Divya Nair", department: "HR", salary: 50000 },
    { id: 9, name: "Rohit Verma", department: "Marketing", salary: 48000 },
    { id: 10, name: "Meera Joshi", department: "IT", salary: 85000 }
];

// Get HTML elements

const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const salarySort = document.getElementById("salarySort");
const employeeList = document.getElementById("employeeList");
const noResults = document.getElementById("noResults");
const resultCount = document.getElementById("resultCount");

// Display dashboard information

document.getElementById("totalEmployees").textContent = employees.length;

document.getElementById("totalDepartments").textContent =
    new Set(employees.map(employee => employee.department)).size;

document.getElementById("activeEmployees").textContent = employees.length;


// Function to display employees

function displayEmployees(employeeData) {

    employeeList.innerHTML = "";

    // Check if employees are available

    if (employeeData.length === 0) {

        noResults.style.display = "block";
        resultCount.textContent = "0 Employees";

    } else {

        noResults.style.display = "none";
        resultCount.textContent =
            employeeData.length + " Employees";

    }

    // Convert employee names into initials using map()

    const employeeInitials = employeeData.map(employee => {
        return employee.name
            .split(" ")
            .map(name => name[0])
            .join("");
    });

    // Display employee details using forEach()

    employeeData.forEach(function(employee, index) {

        const card = document.createElement("div");

        card.className = "employee-card";

        card.innerHTML = `
            <div class="employee-info">

                <div class="avatar">
                    ${employeeInitials[index]}
                </div>

                <div>
                    <h3>${employee.name}</h3>
                    <p>${employee.department} Department</p>
                </div>

            </div>

            <div class="salary">
                <span>Monthly Salary</span>
                <h3>₹${employee.salary.toLocaleString("en-IN")}</h3>
            </div>
        `;

        employeeList.appendChild(card);

    });

}


// Function to search, filter and sort employees

function filterEmployees() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedDepartment = departmentFilter.value;

    const selectedSort = salarySort.value;

    // Filter employees by name and department

    let filteredEmployees = employees.filter(function(employee) {

        const matchesName = employee.name
            .toLowerCase()
            .includes(searchValue);

        const matchesDepartment =
            selectedDepartment === "all" ||
            employee.department === selectedDepartment;

        return matchesName && matchesDepartment;

    });


    // Sort employees by salary

    if (selectedSort === "low") {

        filteredEmployees.sort(function(a, b) {
            return a.salary - b.salary;
        });

    } else if (selectedSort === "high") {

        filteredEmployees.sort(function(a, b) {
            return b.salary - a.salary;
        });

    }

    // Display filtered employee details

    displayEmployees(filteredEmployees);

}


// Event listeners

searchInput.addEventListener("input", filterEmployees);

departmentFilter.addEventListener("change", filterEmployees);

salarySort.addEventListener("change", filterEmployees);


// Display all employees when page loads

displayEmployees(employees);
