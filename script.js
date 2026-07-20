const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const themeBtn = document.getElementById("theme-btn");
const taskInput =document.getElementById("task-input");
const priority = document.getElementById("priority");
const status = document.getElementById("status");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.querySelector(".task-list");
const totalTaskCount = document.getElementById("total-task-count");
const notStartedCount = document.getElementById("not-started-count");
const ongoingCount = document.getElementById("ongoing-count");
const completedCount = document.getElementById("completed-count");
const cancelBtn = document.getElementById("cancel-btn");
const confirmDeleteBtn = document.getElementById("confirm-delete-btn");
const deleteModal = document.getElementById("delete-modal")

const tasks=JSON.parse(localStorage.getItem("tasks"))||[];

let taskToDelete = null;
let taskToEdit = null;
let searchText = "";
let currentFilter = "all";
renderTasks();

if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-theme");
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

function renderTasks(){
    taskList.innerHTML="";

    if (tasks.length === 0) {
    taskList.innerHTML = `
        <div class="empty-state">
            <i class="fa-solid fa-clipboard-list"></i>
            <h2>No Tasks Yet</h2>
            <p>Add your first task to get started.</p>
        </div>
    `;

    totalTaskCount.innerHTML = 0;
    notStartedCount.innerHTML = 0;
    ongoingCount.innerHTML = 0;
    completedCount.innerHTML = 0;

    return;
}

    totalTaskCount.innerHTML = tasks.length;

    let notStarted =0;
    let ongoing = 0;
    let completed =0;

    tasks.forEach (function (currentTask,index){
        if(
    !currentTask.task.toLowerCase().includes(searchText)
){
    return;
}

if(
    currentFilter !== "all" &&
    currentTask.status !== currentFilter
){
    return;
}

        taskList.innerHTML += `
<div class="task-card" data-index="${index}"> 
<h2>${currentTask.task}</h2>
<p>
    Priority:
    <span class="priority ${currentTask.priority}">
        ${currentTask.priority}
    </span>
</p>
<p>
    Status:
    <span class="status ${currentTask.status}">
        ${currentTask.status}
    </span>
</p>
<div class="task-buttons">
    <button class="edit-btn">
        <i class="fa-solid fa-pen"></i> Edit
    </button>

    <button class="delete-btn">
        <i class="fa-solid fa-trash"></i> Delete
    </button>
</div>

</div>
`;


    if(currentTask.status === "not-started"){
        notStarted++;
    }
    else if(currentTask.status === "ongoing"){
        ongoing++;
    }
    else{
        completed++;
    }



    });

    notStartedCount.innerHTML =notStarted;
    ongoingCount.innerHTML=ongoing;
    completedCount.innerHTML=completed;

    
}

addTaskBtn.addEventListener("click",function(){
    const taskName = taskInput.value;
    const priorityValue = priority.value;
    const statusValue = status.value;
    
    
    if (taskName.trim() === "") {
    alert("Please enter a task.");
    return;
}

    if(taskToEdit !== null){

    tasks[taskToEdit].task = taskName;
    tasks[taskToEdit].priority = priorityValue;
    tasks[taskToEdit].status = statusValue;

    taskToEdit = null;

    addTaskBtn.innerHTML = "Add Task";

}
else{

    tasks.push({
        task: taskName,
        priority: priorityValue,
        status: statusValue
    });

}

localStorage.setItem("tasks",JSON.stringify(tasks));

renderTasks();

 taskInput.value = "";
    
    priority.selectedIndex =0;
    status.selectedIndex =0;


console.log(tasks)



});
taskList.addEventListener("click", function(event){
    console.log(event.target);

    
    if(event.target.closest(".edit-btn")){
        console.log("EDIT CLICKED")

    taskToEdit = event.target.closest(".task-card").dataset.index;
    console.log(taskToEdit);
console.log(tasks[taskToEdit]);

    taskInput.value = tasks[taskToEdit].task;
    priority.value = tasks[taskToEdit].priority;
    status.value = tasks[taskToEdit].status;

    addTaskBtn.innerHTML = "Update Task";
    }

    if(event.target.closest(".delete-btn")){
        taskToDelete = event.target.closest(".task-card").dataset.index;
        deleteModal.style.display="flex";
    }

});
cancelBtn.addEventListener("click",function(){
    deleteModal.style.display = "none";

});
confirmDeleteBtn.addEventListener("click",function(){
tasks.splice(taskToDelete, 1);
localStorage.setItem("tasks",JSON.stringify(tasks));
renderTasks();
  deleteModal.style.display = "none";
});

themeBtn.addEventListener("click", function(){

    document.body.classList.toggle("light-theme");

    if(document.body.classList.contains("light-theme")){
        localStorage.setItem("theme","light");
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
    else{
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

});
searchInput.addEventListener("input", function(){

    searchText = searchInput.value.toLowerCase();

    renderTasks();

});

filterButtons.forEach(function(button){

    button.addEventListener("click", function(){

        filterButtons.forEach(function(btn){
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});