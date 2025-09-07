tasksList = []

function addNewTask() {
    let allTasksBox = document.getElementById("all_tasks_box")
    let newTaskText = document.getElementById("add_task_input").value
    if (!newTaskText.trim()) {
        alert("Введите текст задачи.")
        return
    }
    if (newTaskText.length > 70) {
        alert("Текст задачи превышает 70 символов.")
        return
    }

    let contentWrapper = allTasksBox.getElementsByClassName("content_wrapper")[0]

    let taskWrapper = document.createElement("div")
    taskWrapper.className = "task_content_wrapper"

    let newTask = document.createElement("div")
    newTask.className = "task"

    let newTaskParagraph = document.createElement("p")
    newTaskParagraph.textContent = newTaskText

    let newTaskButton = document.createElement("button")
    newTaskButton.className = "task_button"
    newTaskButton.textContent = "-"

    newTask.append(newTaskParagraph)
    newTask.append(newTaskButton)
    taskWrapper.append(newTask)
    contentWrapper.append(taskWrapper)

    console.log("New task with text: " + newTaskText + " was successfully added")
}

document.addEventListener("click", handleClick)

function handleClick(event) {
    if (event.target.className == "task_button") {
        deleteTask(event)
    }
}

function deleteTask(event) {
    event.target.parentNode.parentNode.remove()
}

