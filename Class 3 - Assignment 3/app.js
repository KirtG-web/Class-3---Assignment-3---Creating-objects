// app.js
$(document).ready(function () {
  console.log("App initialized");
  $("#btnSave").click(readContent);
  loadTasks();

  // Event delegation for dynamically created delete buttons
  $(document).on("click", ".btn-delete", function () {
    const taskCard = $(this).closest(".task-card");
    const idToDelete = Number(taskCard.data("id"));

    // Remove from DOM
    taskCard.remove();

    // Remove from localStorage
    deleteTask(idToDelete);
  });
});

// Read form, create task, display, and save
function readContent() {
  const title = $("#txtTitle").val().trim();
  const desc = $("#txtDescription").val().trim();
  const color = $("#selColor").val();
  const date = $("#selDate").val();
  const status = $("#selStatus").val();
  const budget = $("#numBudget").val();

  if (!title) {
    alert("Please enter a title for the task!");
    return;
  }

  const task = new Task(title, desc, color, date, status, budget);

  displayTask(task);
  saveTask(task);
  clearForm();
}

// Display task on screen
function displayTask(task) {
  const taskHtml = `
    <div class="task-card" style="border:1px solid #333; padding:10px; margin-bottom:10px; background-color:${task.color}" data-id="${task.id}">
      <h5>${task.title}</h5>
      <p>${task.description}</p>
      <p><strong>Status:</strong> ${task.status}</p>
      <p><strong>Due:</strong> ${task.date}</p>
      <p><strong>Budget:</strong> $${task.budget}</p>
      <button class="btn btn-danger btn-sm btn-delete">Delete</button>
    </div>
  `;
  $(".pending-task").append(taskHtml);
}

// Save task to localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load all tasks on page load
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  for (let task of tasks) {
    displayTask(task);
  }
}

// Delete task from localStorage
function deleteTask(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((task) => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Clear form after saving
function clearForm() {
  $("#txtTitle").val("");
  $("#txtDescription").val("");
  $("#selColor").val("#000000");
  $("#selDate").val("");
  $("#selStatus").val("New");
  $("#numBudget").val("");
}





