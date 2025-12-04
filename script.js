document.addEventListener('DOMContentLoaded',()=>{
    const addTask=document.querySelector(".add-task");
    const submitBtn=document.querySelector(".submit-btn");
    const taskList=document.querySelector(".todo-list");
    const container=document.querySelector(".container");
    const progressNumber=document.getElementById("numbers");


    const toggleTheme=()=>{
        container.style.width=taskList.children.length>0?"100%":"50%";
    }

    const updateProgress =(checkCompletion=true)=>{
        const totalTasks=taskList.children.length;
        const completedTasks=taskList.querySelectorAll(".checkbox:checked").length;
        progressNumber.textContent=`${completedTasks} / ${totalTasks}`;


        if(checkCompletion && totalTasks>0 && completedTasks===totalTasks){
            confitti();
        }
    }

    const saveTasksToLocalStorage = ()=>{
        const tasks=Array.from(taskList.querySelectorAll("li")).map(list=>{
            return {
                text: list.querySelector("span").textContent ,
                completed: list.querySelector(".checkbox").checked
            };
        });
        localStorage.setItem("tasks",JSON.stringify(tasks));
    }

    const loadTasksFromLocalStorage=()=>{
        const savedTasks=JSON.parse(localStorage.getItem("tasks"))||[];
         savedTasks.forEach(({text,completed})=>addTaskToTodoList(text,completed,false));
         updateProgress();
    }

    const addTaskToTodoList=(task,completed=false,checkCompletion=true)=>{
        const taskText=task || addTask.value.trim();
        if(!taskText){
            alert("Please enter a task!");
  return;
        }

        const list=document.createElement("li");
        list.innerHTML=`
        <input type="checkbox" class="checkbox" ${completed? "checked":" "} />
        <span>${taskText}</span>
        <div class="task-buttons">
        <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
        <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        </div>
        `
        ;

       

        const checkbox=list.querySelector(".checkbox");
        const editBtn=list.querySelector(".edit-btn")



        list.querySelector(".delete-btn").addEventListener("click",()=>{
            taskList.removeChild(list);
            updateProgress();
            saveTasksToLocalStorage();
        });

         if(completed){
            list.classList.add("completed");
            editBtn.disabled=true;
            editBtn.style.opacity=0.5;
            editBtn.style.pointerEvents="none";
        }

        checkbox.addEventListener("change",()=>{
            const isChecked=checkbox.checked;
            list.classList.toggle("completed",isChecked);
            editBtn.disabled=isChecked;
            editBtn.style.opacity=isChecked?0.5:1;
            editBtn.style.pointerEvents=isChecked?"none":"auto";
            updateProgress();
            saveTasksToLocalStorage(); 
        });


editBtn.addEventListener("click",()=>{
           if(!checkbox.checked){
            addTask.value=list.querySelector("span").textContent;
            toggleTheme();
           taskList.removeChild(list);
           updateProgress(false);
           saveTasksToLocalStorage();
           }
        });

        taskList.appendChild(list);
        addTask.value="";
        toggleTheme();
        updateProgress(checkCompletion);
        saveTasksToLocalStorage();
    }

    submitBtn.addEventListener("click", () =>
        addTaskToTodoList());
    addTask.addEventListener("keypress",(e)=>{
        if(e.key==="Enter"){
            e.preventDefault();
            addTaskToTodoList();
        }
    });
      loadTasksFromLocalStorage();
})



const confitti =()=>{



const defaults = {
  spread: 360,
  ticks: 100,
  gravity: 0,
  decay: 0.94,
  startVelocity: 30,
};

function shoot() {
  confetti({
    ...defaults,
    particleCount: 30,
    scalar: 1.2,
    shapes: ["circle", "square"],
    colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"],
  });

  confetti({
    ...defaults,
    particleCount: 20,
    scalar: 2,
    shapes: ["emoji"],
    shapeOptions: {
      emoji: {
        value: ["🦄", "🌈"],
      },
    },
  });
}

setTimeout(shoot, 0);
setTimeout(shoot, 100);
setTimeout(shoot, 200);
}