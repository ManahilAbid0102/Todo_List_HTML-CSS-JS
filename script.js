let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.isEditing) {
      const input = document.createElement("input");
      input.type = "text";
      input.value = task.text;
      input.style.backgroundColor = "#555";
      input.style.color = "white";
      li.appendChild(input);

      const undoBtn = document.createElement("button");
      undoBtn.textContent = "Undo";
      undoBtn.className = "blue";
      undoBtn.onclick = () => {
        task.isEditing = false;
        renderTasks();
      };
      li.appendChild(undoBtn);

      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save";
      saveBtn.className = "green";
      saveBtn.onclick = () => {
        const updatedText = input.value.trim();
        if (updatedText === "") {
          alert("Task cannot be empty.");
          return;
        }
        task.text = updatedText;
        task.isEditing = false;
        saveTasks();
        renderTasks();
      };
      li.appendChild(saveBtn);

    } else {
  const textSpan = document.createElement("span");
  textSpan.textContent = task.text;
  li.appendChild(textSpan);

  const buttonGroup = document.createElement("div");
  buttonGroup.className = "button-group";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "blue";
  editBtn.onclick = () => {
    task.isEditing = true;
    renderTasks();
  };
  buttonGroup.appendChild(editBtn);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "red";
  deleteBtn.onclick = () => {
    const confirmDelete = confirm("Are you sure you want to delete this task?");
    if (confirmDelete) {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }
  };
  buttonGroup.appendChild(deleteBtn);

  li.appendChild(buttonGroup);
}


    list.appendChild(li);
  });
}

document.getElementById("addBtn").addEventListener("click", () => {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") {
    alert("Please enter a task before adding.");
    return;
  }

  tasks.push({ text, isEditing: false });
  saveTasks();
  renderTasks();
  input.value = "";
});

renderTasks();
