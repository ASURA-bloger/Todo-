const btn = document.getElementById("btn")
const input = document.getElementById("input")
const list = document.getElementById("list")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

let filter = "all"
let categoryFilter = "all"
let draggedIndex = null

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

// RENDER
function render() {
    list.innerHTML = ""

    let filteredTasks = tasks.filter(task => {
        let filterOk =
            filter === "all" ||
            (filter === "active" && !task.done) ||
            (filter === "done" && task.done)

        let categoryOk =
            categoryFilter === "all" ||
            task.category === categoryFilter

        return filterOk && categoryOk
    })

    filteredTasks.forEach(function(task, index) {
        list.innerHTML += `
            <li draggable="true" data-index="${index}">
                
                <span 
                    onclick="toggleTask(${index})"
                    class="${task.done ? "done" : ""}"
                >
                    ${task.text}
                </span>

                <small>${task.category}</small>

                <div class="actions">
                    <button onclick="editTask(${index})">✏️</button>
                    <button onclick="removeTask(${index})">❌</button>
                </div>
            </li>
        `
    })
}

// ADD
btn.addEventListener("click", function () {
    let value = input.value.trim()
    if (!value) return

    tasks.push({
        text: value,
        done: false,
        category: "work"
    })

    input.value = ""
    save()
    render()
})

// ENTER
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") btn.click()
})

// DELETE
function removeTask(index) {
    tasks.splice(index, 1)
    save()
    render()
}

// DONE
function toggleTask(index) {
    tasks[index].done = !tasks[index].done
    save()
    render()
}

// EDIT
function editTask(index) {
    let newValue = prompt("Edit task:", tasks[index].text)

    if (!newValue || newValue.trim() === "") return

    tasks[index].text = newValue
    save()
    render()
}

// FILTER
function setFilter(value) {
    filter = value
    render()
}

// CATEGORY
function setCategory(value) {
    categoryFilter = value
    render()
}

// DRAG & DROP
list.addEventListener("dragstart", function (e) {
    draggedIndex = e.target.dataset.index
})

list.addEventListener("dragover", function (e) {
    e.preventDefault()
})

list.addEventListener("drop", function (e) {
    let target = e.target.closest("li")
    if (!target) return

    let targetIndex = target.dataset.index

    let temp = tasks[draggedIndex]
    tasks[draggedIndex] = tasks[targetIndex]
    tasks[targetIndex] = temp

    save()
    render()
})

render()






























































