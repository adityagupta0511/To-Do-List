let inputBox = document.querySelector(".task-input");
let timeInput = document.querySelector(".task-time-input");
let addBtn = document.querySelector(".add-task");
let taskList = document.querySelector(".task-list");
let filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render tasks
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  let now = new Date();

  tasks.forEach((task, index) => {
    if (filter === "pending" && task.done) return;
    if (filter === "done" && !task.done) return;

    let li = document.createElement("li");
    li.className = task.done ? "done" : "";

    let deadline = new Date(task.deadline);

    // Check overdue
    if (!task.done && deadline < now) {
      li.classList.add("overdue");
    }

    li.innerHTML = `
      <div>
        <span class="task-text">${task.text}</span>
        <div class="task-deadline">Deadline: ${deadline.toLocaleString()}</div>
      </div>
      <div class="actions">
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;

    // Toggle done
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.done = !task.done;
      saveTasks();
    });

    // Delete
    li.querySelector(".delete").addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
    });

    // Edit
    li.querySelector(".edit").addEventListener("click", () => {
      let newText = prompt("Edit your task:", task.text);
      let newTime = prompt("Edit deadline (YYYY-MM-DD HH:MM):", task.deadline);
      if (newText) task.text = newText;
      if (newTime) task.deadline = newTime;
      saveTasks();
    });

    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks(document.querySelector(".filter-btn.active").dataset.filter);
}

// Add task
addBtn.addEventListener("click", () => {
  let taskText = inputBox.value.trim();
  let taskTime = timeInput.value;

  if (taskText === "" || taskTime === "") {
    alert("Please enter task and deadline!");
    return;
  }

  tasks.push({ text: taskText, deadline: taskTime, done: false });
  inputBox.value = "";
  timeInput.value = "";
  saveTasks();
});

// Filters
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    renderTasks(btn.dataset.filter);
  });
});

// Check deadlines every minute
setInterval(() => renderTasks(document.querySelector(".filter-btn.active").dataset.filter), 60000);

// Initial render
renderTasks();
