export function displayTasks(tasks){
    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if(tasks.length === 0){
        taskList.textContent = "No tasks yet.Add a new task!";

        const taskCount= document.getElementById("taskCount");
        taskCount.textContent= "0 of 0 completed";

        return;
    }   

    tasks.forEach(function(task){

        const taskCount = document.getElementById("taskCount");

        const completedTasks = tasks.filter(function(task){
            return task.completed;
        }).length;

        taskCount.textContent = completedTasks + " of " + tasks.length + " completed";

        const taskItem = document.createElement("p");

        taskItem.textContent = task.title;

        if(task.completed){
            taskItem.style.textDecoration = "line-through";
        }

        const completeButton = document.createElement("button");
        completeButton.textContent ="Complete";
        completeButton.className ="complete-btn";
        completeButton.dataset.id =task.id;


        const deleteButton = document.createElement("button");
        deleteButton.textContent ="Delete";
        deleteButton.className ="delete-btn";
        deleteButton.dataset.id =task.id;

        //taskItem.appendChild(deleteButton);
         const buttonGroup = document.createElement("div");
        buttonGroup.className = "task-actions";

        buttonGroup.appendChild(completeButton);
        buttonGroup.appendChild(deleteButton);

        taskItem.appendChild(buttonGroup);

        taskList.appendChild(taskItem);

    });
}

export function showError() {
    const taskList = document.getElementById("taskList");

    taskList.textContent = "Sorry! Unable to load tasks. Please try again.";
}

export function showLoading(){
    const taskList = document.getElementById("taskList");

    taskList.textContent = "Loading task...";
}