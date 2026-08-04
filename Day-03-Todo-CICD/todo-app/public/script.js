const API = "/todos";

async function loadTodos() {

    const response = await fetch(API);

    const todos = await response.json();

    const list = document.getElementById("todoList");

    list.innerHTML = "";

    todos.forEach(todo => {

        const li = document.createElement("li");

        if(todo.completed){

            li.classList.add("completed");

        }

        li.innerHTML = `

            <span>${todo.task}</span>

            <div class="actions">

                <button
                    class="complete"
                    onclick="toggleTodo(${todo.id})">

                    ✓

                </button>

                <button
                    class="delete"
                    onclick="deleteTodo(${todo.id})">

                    Delete

                </button>

            </div>

        `;

        list.appendChild(li);

    });

}



async function addTodo(){

    const task=document.getElementById("task").value;

    if(task===""){

        alert("Enter a task");

        return;

    }

    await fetch(API,{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({task})

    });

    document.getElementById("task").value="";

    loadTodos();

}



async function toggleTodo(id){

    await fetch(`${API}/${id}`,{

        method:"PUT"

    });

    loadTodos();

}



async function deleteTodo(id){

    await fetch(`${API}/${id}`,{

        method:"DELETE"

    });

    loadTodos();

}



loadTodos();