// Modal Input
const taskName = document.querySelector("#task-title") as HTMLInputElement;
const taskPriority =
	document.querySelector("#task-priority") as HTMLInputElement;
const taskDueDate = 
	document.querySelector("#task-due-date") as HTMLInputElement;
const taskDescription =
	document.querySelector("#task-description") as HTMLInputElement;

// Task Interface
interface Task {
	name: string | null | undefined;
	priority: string | null | undefined;
	dueDate: string | null | undefined;
	description: string | null | undefined;
	status: string | null | undefined;
}

// Buttons
const addTaskBtn = document.querySelector("#add-task-btn") as HTMLButtonElement;
const closeBtn = document.querySelector("#close-modal-btn") as HTMLButtonElement;
const cancelBtn = document.querySelector("#cancel-btn") as HTMLButtonElement;
const saveBtn = document.querySelector("#save-btn") as HTMLButtonElement;
const submitBtn = document.querySelector("#submit-btn") as HTMLButtonElement;


// Sections
const modalOverlay = document.querySelector("#modal-overlay") as HTMLElement;
const todoSection = document.querySelector("#todo-section") as HTMLElement;
const inProgressSection = document.querySelector("#in-progress-section") as HTMLElement;
const completedSection = document.querySelector("#completed-section") as HTMLElement;

// Data
var tasksString: string | null = localStorage.getItem("tasks");
var tasks: Task[] = JSON.parse(tasksString || "[]");
var currTaskIndex:number = 0;

// Events
addTaskBtn.addEventListener("click", () => {
	modalOverlay.classList.remove("d-none");
});

closeBtn.addEventListener("click", () => {
	modalOverlay.classList.add("d-none");
});

cancelBtn.addEventListener("click", () => {
	modalOverlay.classList.add("d-none");
	clearModal();
});

submitBtn.addEventListener("click", () => {
	let newTask: Task = {
		name: taskName.value,
		priority: taskPriority.value,
		dueDate: taskDueDate.value,
		description: taskDescription.value,
		status: "to-do"
	};

	tasks.push(newTask);
	localStorage.setItem("tasks", JSON.stringify(tasks));

	modalOverlay?.classList.add("d-none");
    displayTodo();
	clearModal();
});

saveBtn.addEventListener("click", () => {
	tasks[currTaskIndex] = {
		name: taskName.value,
		priority: taskPriority.value,
		dueDate: taskDueDate.value,
		description: taskDescription.value,
		status: "to-do"
	};

	localStorage.setItem("tasks", JSON.stringify(tasks));

	modalOverlay?.classList.add("d-none");
    saveBtn.classList.add("d-none");
    submitBtn.classList.remove('d-none');
    displayTodo();
	clearModal();
});

// Functions
function clearModal() {
	if (taskName != null) taskName.textContent = "";
}

function displayInProgress(){
    let inProgressContent = ""
    for(let i:number = 0; i < tasks.length; i++)
    {        
        if(tasks[i].status != "in-progress") continue;
        inProgressContent += `
    <div class="d-flex overflow-y-auto" id="tasks-in-progress">
        <div class="bg-dark-subtle rounded-3 p-4 d-flex flex-column gap-2 shadow-lg border border-2 secondary-subtle" data-task-id="${i}">
        <!-- Top Bar -->
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex justify-content-between gap-2">
            <span class="fs-6 uppercase">Task #${i+1}</span>
          </div>
          <div class="d-flex justify-content-center gap-1">
            <button class="btn btn-secondary d-flex justify-content-center" data-task-id="${i}" onclick="editTodo(${i})" title="Edit task">
              <i class="fa-solid fa-pen fs-6 w-auto pointer-events-none"></i>
            </button>
            <button class="btn btn-secondary d-flex justify-content-center" data-task-id="${i}" onclick="deleteTodo(${i})" title="Delete task">
              <i class="fa-solid fa-trash-can fs-6 w-auto pointer-events-none"></i>
            </button>
          </div>
        </div>

        <!-- Title -->
        <h3 class="fw-semibold">
          ${tasks[i].name}
        </h3>

        <!-- Description -->
        <div class="d-flex gap-3 fs-6 p-3 bg-white border border-secondary-subtle">
            <span>${tasks[i].description}</span>
        </div>        

        <!-- Tags Row -->
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <!-- Priority Badge -->
          <span class="bg-warning border border-2 shadow-sm border-black fs-6 fw-semibold px-2 py-1 rounded-pill">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            ${tasks[i].status}
          </span>
        </div>


        
        <!-- Action Buttons -->
        <div class="row gap-2 justify-content-center">
          
        <button class="col-6 status-btn btn btn-secondary fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center" data-task-id="${i}" onclick="resetTodo(${i})" data-status="completed">
          <i class="fa-solid fa-circle pointer-events-none"></i> <span class="pointer-events-none">To-do</span>
        </button>

        <button class="col-6 status-btn btn btn-success fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center bg-success" data-task-id="${i}" onclick="completeTodo(${i})" data-status="completed">
          <i class="fa-solid fa-check pointer-events-none"></i> <span class="pointer-events-none">Complete</span>
        </button>
      
        </div>
      </div>
    
      </div>
        `
    };
    if(inProgressContent == ""){
        inProgressContent = `
                    <div class="d-flex align-items-center gap-3 mb-1 p-1">
              <div class="text-center bg-secondary-subtle p-2 rounded-3">
                <i class="fa-solid fa-clipboard-list fs-5 w-auto"></i>
              </div>
              <div class="">
                <h2 class="fs-4 m-0">To Do</h2>
                <p class="fs-6 m-0">0 tasks</p>
              </div>
            </div>
            <div class="d-flex justify-content-center  gap-4 overflow-y-auto " id="tasks-todo">
              <div class="d-flex flex-column align-items-center gap-2 text-secondary m-3">
                <i class="fa-regular fa-folder-open opacity-50 fs-1 m-1"></i>
                <p class="fs-6 m-0">No tasks yet</p>
                <p class="fs-6 m-0">Click + to add one</p>
              </div>
            </div>
        `
    }
    inProgressSection.innerHTML = inProgressContent;
}

function displayTodo(){
    let todoContent = ""
    for(let i:number = 0; i < tasks.length; i++)
    {        
        if(tasks[i].status != "to-do") continue;
        todoContent += `
    <div class="d-flex overflow-y-auto" id="tasks-todo">
        <div class="bg-dark-subtle rounded-3 p-4 d-flex flex-column gap-2 shadow-lg border border-2 secondary-subtle" data-task-id="${i}">
        <!-- Top Bar -->
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex justify-content-between gap-2">
            <span class="fs-6 uppercase">Task #${i+1}</span>
          </div>
          <div class="d-flex justify-content-center gap-1">
            <button class="btn btn-secondary d-flex justify-content-center" data-task-id="${i}" onclick="editTodo(${i})" title="Edit task">
              <i class="fa-solid fa-pen fs-6 w-auto pointer-events-none"></i>
            </button>
            <button class="btn btn-secondary d-flex justify-content-center" data-task-id="${i}" onclick="deleteTodo(${i})" title="Delete task">
              <i class="fa-solid fa-trash-can fs-6 w-auto pointer-events-none"></i>
            </button>
          </div>
        </div>

        <!-- Title -->
        <h3 class="fw-semibold">
          ${tasks[i].name}
        </h3>

        <!-- Description -->
        <div class="d-flex gap-3 fs-6 p-3 bg-white border border-secondary-subtle">
            <span>${tasks[i].description}</span>
        </div>        

        <!-- Tags Row -->
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <!-- Priority Badge -->
          <span class="bg-warning border border-2 shadow-sm border-black fs-6 fw-semibold px-2 py-1 rounded-pill">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            ${tasks[i].status}
          </span>
        </div>


        
        <!-- Action Buttons -->
        <div class="row gap-2 justify-content-center">
          
        <button class="col-5 status-btn btn btn-danger fs-6 p-2 gap-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center bg-danger" data-task-id="${i}" onclick="startTodo(${i})" data-status="in-progress">
          <i class="fa-solid fa-play pointer-events-none"></i> <span class="pointer-events-none">Start</span>
        </button>
      
        <button class="col-6 status-btn btn btn-success fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center bg-success" data-task-id="${i}" onclick="completeTodo(${i})" data-status="completed">
          <i class="fa-solid fa-check pointer-events-none"></i> <span class="pointer-events-none">Complete</span>
        </button>
      
        </div>
      </div>
    
      </div>
        `
    };
    if(todoContent == ""){
        todoContent = `
                    <div class="d-flex align-items-center gap-3 mb-1 p-1">
              <div class="text-center bg-secondary-subtle p-2 rounded-3">
                <i class="fa-solid fa-clipboard-list fs-5 w-auto"></i>
              </div>
              <div class="">
                <h2 class="fs-4 m-0">To Do</h2>
                <p class="fs-6 m-0">0 tasks</p>
              </div>
            </div>
            <div class="d-flex justify-content-center  gap-4 overflow-y-auto " id="tasks-todo">
              <div class="d-flex flex-column align-items-center gap-2 text-secondary m-3">
                <i class="fa-regular fa-folder-open opacity-50 fs-1 m-1"></i>
                <p class="fs-6 m-0">No tasks yet</p>
                <p class="fs-6 m-0">Click + to add one</p>
              </div>
            </div>
        `
    }
    todoSection.innerHTML = todoContent;
    displayInProgress();
    displayCompleted();
}

function displayCompleted(){
    let completedContent = ""
    for(let i:number = 0; i < tasks.length; i++)
    {        
        if(tasks[i].status != "completed") continue;
        completedContent += `
    <div class="d-flex overflow-y-auto" id="tasks-in-progress">
        <div class="bg-dark-subtle rounded-3 p-4 d-flex flex-column gap-2 shadow-lg border border-2 secondary-subtle" data-task-id="${i}">
        <!-- Top Bar -->
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex justify-content-between gap-2">
            <span class="fs-6 uppercase">Task #${i+1}</span>
          </div>
          <div class="d-flex justify-content-center gap-1">
            <button class="btn btn-secondary d-flex justify-content-center" data-task-id="${i}" onclick="editTodo(${i})" title="Edit task">
              <i class="fa-solid fa-pen fs-6 w-auto pointer-events-none"></i>
            </button>
            <button class="btn btn-secondary d-flex justify-content-center" data-task-id="${i}" onclick="deleteTodo(${i})" title="Delete task">
              <i class="fa-solid fa-trash-can fs-6 w-auto pointer-events-none"></i>
            </button>
          </div>
        </div>

        <!-- Title -->
        <h3 class="fw-semibold">
          ${tasks[i].name}
        </h3>

        <!-- Description -->
        <div class="d-flex gap-3 fs-6 p-3 bg-white border border-secondary-subtle">
            <span>${tasks[i].description}</span>
        </div>        

        <!-- Tags Row -->
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <!-- Priority Badge -->
          <span class="bg-warning border border-2 shadow-sm border-black fs-6 fw-semibold px-2 py-1 rounded-pill">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            ${tasks[i].status}
          </span>
        </div>


        
        <!-- Action Buttons -->
        <div class="row gap-2 justify-content-center">
          
        <button class="col-6 status-btn btn btn-secondary fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center" data-task-id="${i}" onclick="resetTodo(${i})" data-status="completed">
          <i class="fa-solid fa-circle pointer-events-none"></i> <span class="pointer-events-none">To-do</span>
        </button>
      
        <button class="col-6 d-none status-btn btn btn-success fs-6 p-2 rounded-3 fw-semibold d-flex align-items-center justify-content-center bg-success" data-task-id="${i}" data-status="completed">
          <i class="fa-solid fa-check pointer-events-none"></i> <span class="pointer-events-none">Complete</span>
        </button>
      
        </div>
      </div>
    
      </div>
        `
    };
    if(completedContent == ""){
        completedContent = `
                    <div class="d-flex align-items-center gap-3 mb-1 p-1">
              <div class="text-center bg-secondary-subtle p-2 rounded-3">
                <i class="fa-solid fa-clipboard-list fs-5 w-auto"></i>
              </div>
              <div class="">
                <h2 class="fs-4 m-0">To Do</h2>
                <p class="fs-6 m-0">0 tasks</p>
              </div>
            </div>
            <div class="d-flex justify-content-center  gap-4 overflow-y-auto " id="tasks-todo">
              <div class="d-flex flex-column align-items-center gap-2 text-secondary m-3">
                <i class="fa-regular fa-folder-open opacity-50 fs-1 m-1"></i>
                <p class="fs-6 m-0">No tasks yet</p>
                <p class="fs-6 m-0">Click + to add one</p>
              </div>
            </div>
        `
    }
    completedSection.innerHTML = completedContent;
}

function deleteTodo(index:number){
    tasks.splice(index);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTodo();
}

function editTodo(index:number){
    currTaskIndex = index;
    modalOverlay.classList.remove("d-none");
    saveBtn.classList.remove("d-none");
    submitBtn.classList.add('d-none');
    taskName.value = tasks[index].name ? tasks[index].name : "";
    taskPriority.value = tasks[index].priority ? tasks[index].priority : "";
    taskDueDate.value = tasks[index].dueDate ? tasks[index].dueDate : "";
    taskDescription.value = tasks[index].description ? tasks[index].description : "";
}

function startTodo(index:number){
    tasks[index].status = "in-progress"
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTodo();
}

function resetTodo(index:number){
    tasks[index].status = "to-do"
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTodo();
}

function completeTodo(index:number){
    tasks[index].status = "completed"
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTodo();
}

displayTodo();