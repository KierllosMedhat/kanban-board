// Modal Input
var taskName = document.querySelector("#task-title");
var taskPriority = document.querySelector("#task-priority");
var taskDueDate = document.querySelector("#task-due-date");
var taskDescription = document.querySelector("#task-description");
// Buttons
var addTaskBtn = document.querySelector("#add-task-btn");
var closeBtn = document.querySelector("#close-modal-btn");
var cancelBtn = document.querySelector("#cancel-btn");
var saveBtn = document.querySelector("#save-btn");
var submitBtn = document.querySelector("#submit-btn");
// Sections
var modalOverlay = document.querySelector("#modal-overlay");
var todoSection = document.querySelector("#todo-section");
var inProgressSection = document.querySelector("#in-progress-section");
var completedSection = document.querySelector("#completed-section");
// Data
var tasksString = localStorage.getItem("tasks");
var tasks = JSON.parse(tasksString || "[]");
var currTaskIndex = 0;
// Events
addTaskBtn.addEventListener("click", function () {
    modalOverlay.classList.remove("d-none");
});
closeBtn.addEventListener("click", function () {
    modalOverlay.classList.add("d-none");
});
cancelBtn.addEventListener("click", function () {
    modalOverlay.classList.add("d-none");
    clearModal();
});
submitBtn.addEventListener("click", function () {
    var newTask = {
        name: taskName.value,
        priority: taskPriority.value,
        dueDate: taskDueDate.value,
        description: taskDescription.value,
        status: "to-do"
    };
    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    modalOverlay === null || modalOverlay === void 0 ? void 0 : modalOverlay.classList.add("d-none");
    displayTodo();
    clearModal();
});
saveBtn.addEventListener("click", function () {
    tasks[currTaskIndex] = {
        name: taskName.value,
        priority: taskPriority.value,
        dueDate: taskDueDate.value,
        description: taskDescription.value,
        status: "to-do"
    };
    localStorage.setItem("tasks", JSON.stringify(tasks));
    modalOverlay === null || modalOverlay === void 0 ? void 0 : modalOverlay.classList.add("d-none");
    saveBtn.classList.add("d-none");
    submitBtn.classList.remove('d-none');
    displayTodo();
    clearModal();
});
// Functions
function clearModal() {
    if (taskName != null)
        taskName.textContent = "";
}
function displayInProgress() {
    var inProgressContent = "";
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].status != "in-progress")
            continue;
        inProgressContent += "\n    <div class=\"d-flex overflow-y-auto\" id=\"tasks-in-progress\">\n        <div class=\"bg-dark-subtle rounded-3 p-4 d-flex flex-column gap-2 shadow-lg border border-2 secondary-subtle\" data-task-id=\"".concat(i, "\">\n        <!-- Top Bar -->\n        <div class=\"d-flex align-items-center justify-content-between\">\n          <div class=\"d-flex justify-content-between gap-2\">\n            <span class=\"fs-6 uppercase\">Task #").concat(i + 1, "</span>\n          </div>\n          <div class=\"d-flex justify-content-center gap-1\">\n            <button class=\"btn btn-secondary d-flex justify-content-center\" data-task-id=\"").concat(i, "\" onclick=\"editTodo(").concat(i, ")\" title=\"Edit task\">\n              <i class=\"fa-solid fa-pen fs-6 w-auto pointer-events-none\"></i>\n            </button>\n            <button class=\"btn btn-secondary d-flex justify-content-center\" data-task-id=\"").concat(i, "\" onclick=\"deleteTodo(").concat(i, ")\" title=\"Delete task\">\n              <i class=\"fa-solid fa-trash-can fs-6 w-auto pointer-events-none\"></i>\n            </button>\n          </div>\n        </div>\n\n        <!-- Title -->\n        <h3 class=\"fw-semibold\">\n          ").concat(tasks[i].name, "\n        </h3>\n\n        <!-- Description -->\n        <div class=\"d-flex gap-3 fs-6 p-3 bg-white border border-secondary-subtle\">\n            <span>").concat(tasks[i].description, "</span>\n        </div>        \n\n        <!-- Tags Row -->\n        <div class=\"d-flex flex-wrap justify-content-center gap-2\">\n          <!-- Priority Badge -->\n          <span class=\"bg-warning border border-2 shadow-sm border-black fs-6 fw-semibold px-2 py-1 rounded-pill\">\n            <span class=\"w-1.5 h-1.5 rounded-full bg-amber-500\"></span>\n            ").concat(tasks[i].status, "\n          </span>\n        </div>\n\n\n        \n        <!-- Action Buttons -->\n        <div class=\"row gap-2 justify-content-center\">\n          \n        <button class=\"col-6 status-btn btn btn-secondary fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center\" data-task-id=\"").concat(i, "\" onclick=\"resetTodo(").concat(i, ")\" data-status=\"completed\">\n          <i class=\"fa-solid fa-circle pointer-events-none\"></i> <span class=\"pointer-events-none\">To-do</span>\n        </button>\n\n        <button class=\"col-6 status-btn btn btn-success fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center bg-success\" data-task-id=\"").concat(i, "\" onclick=\"completeTodo(").concat(i, ")\" data-status=\"completed\">\n          <i class=\"fa-solid fa-check pointer-events-none\"></i> <span class=\"pointer-events-none\">Complete</span>\n        </button>\n      \n        </div>\n      </div>\n    \n      </div>\n        ");
    }
    ;
    if (inProgressContent == "") {
        inProgressContent = "\n                    <div class=\"d-flex align-items-center gap-3 mb-1 p-1\">\n              <div class=\"text-center bg-secondary-subtle p-2 rounded-3\">\n                <i class=\"fa-solid fa-clipboard-list fs-5 w-auto\"></i>\n              </div>\n              <div class=\"\">\n                <h2 class=\"fs-4 m-0\">To Do</h2>\n                <p class=\"fs-6 m-0\">0 tasks</p>\n              </div>\n            </div>\n            <div class=\"d-flex justify-content-center  gap-4 overflow-y-auto \" id=\"tasks-todo\">\n              <div class=\"d-flex flex-column align-items-center gap-2 text-secondary m-3\">\n                <i class=\"fa-regular fa-folder-open opacity-50 fs-1 m-1\"></i>\n                <p class=\"fs-6 m-0\">No tasks yet</p>\n                <p class=\"fs-6 m-0\">Click + to add one</p>\n              </div>\n            </div>\n        ";
    }
    inProgressSection.innerHTML = inProgressContent;
}
function displayTodo() {
    var todoContent = "";
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].status != "to-do")
            continue;
        todoContent += "\n    <div class=\"d-flex overflow-y-auto\" id=\"tasks-todo\">\n        <div class=\"bg-dark-subtle rounded-3 p-4 d-flex flex-column gap-2 shadow-lg border border-2 secondary-subtle\" data-task-id=\"".concat(i, "\">\n        <!-- Top Bar -->\n        <div class=\"d-flex align-items-center justify-content-between\">\n          <div class=\"d-flex justify-content-between gap-2\">\n            <span class=\"fs-6 uppercase\">Task #").concat(i + 1, "</span>\n          </div>\n          <div class=\"d-flex justify-content-center gap-1\">\n            <button class=\"btn btn-secondary d-flex justify-content-center\" data-task-id=\"").concat(i, "\" onclick=\"editTodo(").concat(i, ")\" title=\"Edit task\">\n              <i class=\"fa-solid fa-pen fs-6 w-auto pointer-events-none\"></i>\n            </button>\n            <button class=\"btn btn-secondary d-flex justify-content-center\" data-task-id=\"").concat(i, "\" onclick=\"deleteTodo(").concat(i, ")\" title=\"Delete task\">\n              <i class=\"fa-solid fa-trash-can fs-6 w-auto pointer-events-none\"></i>\n            </button>\n          </div>\n        </div>\n\n        <!-- Title -->\n        <h3 class=\"fw-semibold\">\n          ").concat(tasks[i].name, "\n        </h3>\n\n        <!-- Description -->\n        <div class=\"d-flex gap-3 fs-6 p-3 bg-white border border-secondary-subtle\">\n            <span>").concat(tasks[i].description, "</span>\n        </div>        \n\n        <!-- Tags Row -->\n        <div class=\"d-flex flex-wrap justify-content-center gap-2\">\n          <!-- Priority Badge -->\n          <span class=\"bg-warning border border-2 shadow-sm border-black fs-6 fw-semibold px-2 py-1 rounded-pill\">\n            <span class=\"w-1.5 h-1.5 rounded-full bg-amber-500\"></span>\n            ").concat(tasks[i].status, "\n          </span>\n        </div>\n\n\n        \n        <!-- Action Buttons -->\n        <div class=\"row gap-2 justify-content-center\">\n          \n        <button class=\"col-5 status-btn btn btn-danger fs-6 p-2 gap-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center bg-danger\" data-task-id=\"").concat(i, "\" onclick=\"startTodo(").concat(i, ")\" data-status=\"in-progress\">\n          <i class=\"fa-solid fa-play pointer-events-none\"></i> <span class=\"pointer-events-none\">Start</span>\n        </button>\n      \n        <button class=\"col-6 status-btn btn btn-success fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center bg-success\" data-task-id=\"").concat(i, "\" onclick=\"completeTodo(").concat(i, ")\" data-status=\"completed\">\n          <i class=\"fa-solid fa-check pointer-events-none\"></i> <span class=\"pointer-events-none\">Complete</span>\n        </button>\n      \n        </div>\n      </div>\n    \n      </div>\n        ");
    }
    ;
    if (todoContent == "") {
        todoContent = "\n                    <div class=\"d-flex align-items-center gap-3 mb-1 p-1\">\n              <div class=\"text-center bg-secondary-subtle p-2 rounded-3\">\n                <i class=\"fa-solid fa-clipboard-list fs-5 w-auto\"></i>\n              </div>\n              <div class=\"\">\n                <h2 class=\"fs-4 m-0\">To Do</h2>\n                <p class=\"fs-6 m-0\">0 tasks</p>\n              </div>\n            </div>\n            <div class=\"d-flex justify-content-center  gap-4 overflow-y-auto \" id=\"tasks-todo\">\n              <div class=\"d-flex flex-column align-items-center gap-2 text-secondary m-3\">\n                <i class=\"fa-regular fa-folder-open opacity-50 fs-1 m-1\"></i>\n                <p class=\"fs-6 m-0\">No tasks yet</p>\n                <p class=\"fs-6 m-0\">Click + to add one</p>\n              </div>\n            </div>\n        ";
    }
    todoSection.innerHTML = todoContent;
    displayInProgress();
    displayCompleted();
}
function displayCompleted() {
    var completedContent = "";
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].status != "completed")
            continue;
        completedContent += "\n    <div class=\"d-flex overflow-y-auto\" id=\"tasks-in-progress\">\n        <div class=\"bg-dark-subtle rounded-3 p-4 d-flex flex-column gap-2 shadow-lg border border-2 secondary-subtle\" data-task-id=\"".concat(i, "\">\n        <!-- Top Bar -->\n        <div class=\"d-flex align-items-center justify-content-between\">\n          <div class=\"d-flex justify-content-between gap-2\">\n            <span class=\"fs-6 uppercase\">Task #").concat(i + 1, "</span>\n          </div>\n          <div class=\"d-flex justify-content-center gap-1\">\n            <button class=\"btn btn-secondary d-flex justify-content-center\" data-task-id=\"").concat(i, "\" onclick=\"editTodo(").concat(i, ")\" title=\"Edit task\">\n              <i class=\"fa-solid fa-pen fs-6 w-auto pointer-events-none\"></i>\n            </button>\n            <button class=\"btn btn-secondary d-flex justify-content-center\" data-task-id=\"").concat(i, "\" onclick=\"deleteTodo(").concat(i, ")\" title=\"Delete task\">\n              <i class=\"fa-solid fa-trash-can fs-6 w-auto pointer-events-none\"></i>\n            </button>\n          </div>\n        </div>\n\n        <!-- Title -->\n        <h3 class=\"fw-semibold\">\n          ").concat(tasks[i].name, "\n        </h3>\n\n        <!-- Description -->\n        <div class=\"d-flex gap-3 fs-6 p-3 bg-white border border-secondary-subtle\">\n            <span>").concat(tasks[i].description, "</span>\n        </div>        \n\n        <!-- Tags Row -->\n        <div class=\"d-flex flex-wrap justify-content-center gap-2\">\n          <!-- Priority Badge -->\n          <span class=\"bg-warning border border-2 shadow-sm border-black fs-6 fw-semibold px-2 py-1 rounded-pill\">\n            <span class=\"w-1.5 h-1.5 rounded-full bg-amber-500\"></span>\n            ").concat(tasks[i].status, "\n          </span>\n        </div>\n\n\n        \n        <!-- Action Buttons -->\n        <div class=\"row gap-2 justify-content-center\">\n          \n        <button class=\"col-6 status-btn btn btn-secondary fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center\" data-task-id=\"").concat(i, "\" onclick=\"resetTodo(").concat(i, ")\" data-status=\"completed\">\n          <i class=\"fa-solid fa-circle pointer-events-none\"></i> <span class=\"pointer-events-none\">To-do</span>\n        </button>\n      \n        <button class=\"col-6 d-none status-btn btn btn-success fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center bg-success\" data-task-id=\"").concat(i, "\" data-status=\"completed\">\n          <i class=\"fa-solid fa-check pointer-events-none\"></i> <span class=\"pointer-events-none\">Complete</span>\n        </button>\n      \n        </div>\n      </div>\n    \n      </div>\n        ");
    }
    ;
    if (completedContent == "") {
        completedContent = "\n                    <div class=\"d-flex align-items-center gap-3 mb-1 p-1\">\n              <div class=\"text-center bg-secondary-subtle p-2 rounded-3\">\n                <i class=\"fa-solid fa-clipboard-list fs-5 w-auto\"></i>\n              </div>\n              <div class=\"\">\n                <h2 class=\"fs-4 m-0\">To Do</h2>\n                <p class=\"fs-6 m-0\">0 tasks</p>\n              </div>\n            </div>\n            <div class=\"d-flex justify-content-center  gap-4 overflow-y-auto \" id=\"tasks-todo\">\n              <div class=\"d-flex flex-column align-items-center gap-2 text-secondary m-3\">\n                <i class=\"fa-regular fa-folder-open opacity-50 fs-1 m-1\"></i>\n                <p class=\"fs-6 m-0\">No tasks yet</p>\n                <p class=\"fs-6 m-0\">Click + to add one</p>\n              </div>\n            </div>\n        ";
    }
    completedSection.innerHTML = completedContent;
}
function deleteTodo(index) {
    tasks.splice(index);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTodo();
}
function editTodo(index) {
    currTaskIndex = index;
    modalOverlay.classList.remove("d-none");
    saveBtn.classList.remove("d-none");
    submitBtn.classList.add('d-none');
    taskName.value = tasks[index].name ? tasks[index].name : "";
    taskPriority.value = tasks[index].priority ? tasks[index].priority : "";
    taskDueDate.value = tasks[index].dueDate ? tasks[index].dueDate : "";
    taskDescription.value = tasks[index].description ? tasks[index].description : "";
}
function startTodo(index) {
    tasks[index].status = "in-progress";
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTodo();
}
function resetTodo(index) {
    tasks[index].status = "to-do";
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTodo();
}
function completeTodo(index) {
    tasks[index].status = "completed";
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTodo();
}
displayTodo();
