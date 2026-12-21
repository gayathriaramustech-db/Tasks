// Sample tasks to show when the page opens
let tasks = [
    {
        id: 1,
        title: "Set up project folder structure",
        description: "Create index.html, style.css, script.js, and README.md files.",
        priority: "Medium",
        dueDate: "2026-12-02",
        completed: true
    },
    {
        id: 2,
        title: "Complete JavaScript practice",
        description: "Practice array methods and DOM manipulation.",
        priority: "High",
        dueDate: "2026-12-04",
        completed: false
    },
    {
        id: 3,
        title: "Design dashboard layout",
        description: "Create the main dashboard page.",
        priority: "Medium",
        dueDate: "2026-12-05",
        completed: false
    },
    {
        id: 4,
        title: "Review CSS concepts",
        description: "Practice flexbox, grid and media queries.",
        priority: "Low",
        dueDate: "2026-12-06",
        completed: false
    },
    {
        id: 5,
        title: "Prepare project README",
        description: "Write project details and instructions.",
        priority: "Medium",
        dueDate: "2026-12-07",
        completed: true
    },
    {
        id: 6,
        title: "Test all task actions",
        description: "Test add, edit, delete and search options.",
        priority: "High",
        dueDate: "2026-12-08",
        completed: false
    }
];

let currentFilter = "all";
let editId = null;

// Show today's date
document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });

// Show the tasks and update the dashboard
function displayTasks() {
    let list = document.getElementById("taskList");
    let searchText = document.getElementById("search").value.toLowerCase();

    let total = tasks.length;
    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;
    let pending = total - completed;
    let rate = total === 0 ? 0 : Math.round(completed / total * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("rate").textContent = rate + "%";
    document.getElementById("progressBar").style.width = rate + "%";

    document.getElementById("allCount").textContent = total;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("completedCount").textContent = completed;

    let filteredTasks = tasks.filter(function(task) {
        let correctStatus = currentFilter === "all" ||
            (currentFilter === "pending" && !task.completed) ||
            (currentFilter === "completed" && task.completed);

        let correctSearch = task.title.toLowerCase().includes(searchText) ||
            task.description.toLowerCase().includes(searchText);

        return correctStatus && correctSearch;
    });

    let sortType = document.getElementById("sort").value;

    if (sortType === "priority") {
        let order = { High: 1, Medium: 2, Low: 3 };
        filteredTasks.sort(function(a, b) {
            return order[a.priority] - order[b.priority];
        });
    } else if (sortType === "oldest") {
        filteredTasks.reverse();
    }

    document.getElementById("shownCount").textContent =
        filteredTasks.length + (filteredTasks.length === 1 ? " task shown" : " tasks shown");

    list.innerHTML = "";

    if (filteredTasks.length === 0) {
        list.innerHTML = '<div class="empty">No tasks found. Try another search.</div>';
        return;
    }

    filteredTasks.forEach(function(task) {
        let dateText = task.dueDate ? new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-US", {
            month: "short", day: "numeric", year: "numeric"
        }) : "No due date";

        let taskBox = document.createElement("div");
        taskBox.className = task.completed ? "task completed" : "task";

        taskBox.innerHTML = `
            <input type="checkbox" ${task.completed ? "checked" : ""}
                onchange="changeStatus(${task.id})">
            <div class="task-info">
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <div class="task-details">
                    <span class="priority ${task.priority}">● ${task.priority} Priority</span>
                    <span>▢ &nbsp;${dateText}</span>
                </div>
            </div>
            <div class="task-actions">
                <button onclick="editTask(${task.id})">✎ Edit</button>
                <button onclick="deleteTask(${task.id})">▤ Delete</button>
            </div>
        `;

        list.appendChild(taskBox);
    });
}

// Filter tasks using the sidebar and the buttons
function showTasks(filter) {
    currentFilter = filter;

    document.querySelectorAll(".menu").forEach(function(button) {
        button.classList.remove("active");
    });

    document.querySelectorAll(".tab").forEach(function(button) {
        button.classList.remove("active");
    });

    document.querySelectorAll(".menu, .tab").forEach(function(button) {
        if (button.textContent.toLowerCase().includes(filter === "all" ? "all tasks" : filter)) {
            button.classList.add("active");
        }
    });

    displayTasks();
}

// Open the add task form
function openForm() {
    editId = null;
    document.getElementById("formHeading").textContent = "Add New Task";
    document.getElementById("saveButton").textContent = "Save Task";
    document.querySelector("form").reset();
    document.getElementById("taskModal").classList.add("show");
}

// Close the form
function closeForm() {
    document.getElementById("taskModal").classList.remove("show");
}

// Save a new task or update an old task
function saveTask(event) {
    event.preventDefault();

    let title = document.getElementById("title").value.trim();
    let description = document.getElementById("description").value.trim();
    let priority = document.getElementById("priority").value;
    let dueDate = document.getElementById("dueDate").value;

    if (editId === null) {
        tasks.push({
            id: Date.now(),
            title: title,
            description: description,
            priority: priority,
            dueDate: dueDate,
            completed: false
        });
    } else {
        tasks = tasks.map(function(task) {
            if (task.id === editId) {
                task.title = title;
                task.description = description;
                task.priority = priority;
                task.dueDate = dueDate;
            }
            return task;
        });
    }

    closeForm();
    displayTasks();
}

// Put selected task details into the form
function editTask(id) {
    let task = tasks.find(function(item) {
        return item.id === id;
    });

    editId = id;
    document.getElementById("formHeading").textContent = "Edit Task";
    document.getElementById("saveButton").textContent = "Update Task";
    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description;
    document.getElementById("priority").value = task.priority;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("taskModal").classList.add("show");
}

// Change task to completed or pending
function changeStatus(id) {
    tasks = tasks.map(function(task) {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });

    displayTasks();
}

// Delete a task
function deleteTask(id) {
    if (confirm("Do you want to delete this task?")) {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

        displayTasks();
    }
}

// First page display
displayTasks();
