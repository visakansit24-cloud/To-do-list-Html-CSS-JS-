let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const list = document.getElementById("list");
const search = document.getElementById("search");
const progressBar = document.getElementById("progressBar");

taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  if (!taskInput.value.trim()) return;

  tasks.push({
    text: taskInput.value,
    priority: priority.value,
    done: false
  });

  taskInput.value = "";
  save();
  render();
}

function toggle(index) {
  tasks[index].done = !tasks[index].done;
  save();
  render();
}

function del(index) {
  tasks.splice(index, 1);
  save();
  render();
}

function render() {
  const query = search.value.toLowerCase();
  list.innerHTML = "";

  tasks
    .filter(task => task.text.toLowerCase().includes(query))
    .forEach((task, index) => {
      list.innerHTML += `
        <li class="${task.done ? "completed" : ""}">
         <div>
         <b>${task.text}</b>
         <div class="badge ${task.priority}">${task.priority}</div>
         </div>
         <div class="actions">
         <button class="complete" onclick="toggle(${index})">✔</button>
         <button class="delete" onclick="del(${index})">✖</button>
         </div>
         </li>
      `;
    });

  const done = tasks.filter(t => t.done).length;
  progressBar.style.width = tasks.length
    ? (done / tasks.length) * 100 + "%"
    : "0%";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
render();