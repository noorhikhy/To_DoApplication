import { getTasks } from "./api.js";
import { displayTasks,showLoading ,showError} from "./ui.js";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const message = document.getElementById("message");

taskForm.addEventListener("submit", function(event){

    event.preventDefault();

    const title = taskInput.value.trim();

    if(title === ""){
        message.textContent = "Please enter a task!";
        return;
    }

    //console.log(title);
    const newTask = {
        id: Date.now(),
        title:title,
        completed: false
    };

    tasks.push(newTask);

    displayTasks(tasks);

    message.textContent = "Task added successfully!";

    taskInput.value = "";
});

let tasks = [];

async function loadTasks() {

    showLoading();
    try{
        tasks = await getTasks();
        displayTasks(tasks);
    }
    catch(error){
        showError();
    }
    
}

loadTasks();

const taskList = document.getElementById("taskList");
taskList.addEventListener("click", function(event){
    if(event.target.classList.contains("complete-btn")) {
       
        const taskId = Number(event.target.dataset.id);

        const selectedTask = tasks.find(function(task){
            return task.id === taskId;
            
        });

        selectedTask.completed = true;
        displayTasks(tasks);
    }

    else if(event.target.classList.contains("delete-btn")){

        const taskId = Number(event.target.dataset.id);

        tasks = tasks.filter(function(task){
            return task.id !== taskId;
        });

        displayTasks(tasks);
    }
});