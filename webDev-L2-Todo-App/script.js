const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const pendingList = document.getElementById("pending-list");
const completedList = document.getElementById("completed-list");
const pendingCount = document.getElementById("pending-count");
const completedCount = document.getElementById("completed-count");

const STORAGE_KEY = "todo-app-tasks";

let tasks = loadTasks();

/* ---------- Persistence ---------- */
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/* ---------- Rendering ---------- */
function setEmptyState(listEl, isEmpty, message) {
  const existing = listEl.querySelector(".empty-state");
  if (existing) existing.remove();

  if (isEmpty) {
    const li = document.createElement("li");
    li.className = "empty-state";
    li.textContent = message;
    listEl.appendChild(li);
  }
}

function createTaskItem(task) {
  const li = document.createElement("li");
  li.className = task.completed ? "completed" : "";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.addEventListener("change", () => toggleComplete(task.id));

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = task.text;

  const meta = document.createElement("small");
  meta.className = "task-meta";
  const createdStr = task.createdAt
    ? new Date(task.createdAt).toLocaleString()
    : "unknown";
  meta.textContent =
    task.completed && task.completedAt
      ? `Added ${createdStr} • Completed ${new Date(task.completedAt).toLocaleString()}`
      : `Added ${createdStr}`;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "btn-edit";
  editBtn.addEventListener("click", () => startEdit(li, span, task));

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn-delete";
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  li.append(checkbox, span, meta, editBtn, deleteBtn);
  return li;
}

function render() {
  pendingList.innerHTML = "";
  completedList.innerHTML = "";

  const pending = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);

  pending.forEach((t) => pendingList.appendChild(createTaskItem(t)));
  completed.forEach((t) => completedList.appendChild(createTaskItem(t)));

  setEmptyState(
    pendingList,
    pending.length === 0,
    "Nothing pending. Add a task!",
  );
  setEmptyState(
    completedList,
    completed.length === 0,
    "No completed tasks yet.",
  );

  pendingCount.textContent = `(${pending.length} pending)`;
  completedCount.textContent = `(${completed.length} completed)`;

  saveTasks();
}

/* ---------- Task actions ---------- */
function toggleComplete(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.completed = !task.completed;
  task.completedAt = task.completed ? Date.now() : null;
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  render();
}

function startEdit(li, span, task) {
  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.value = task.text;
  editInput.className = "edit-input";

  li.replaceChild(editInput, span);
  editInput.focus();

  let done = false;
  const save = () => {
    if (done) return;
    done = true;
    const value = editInput.value.trim();
    if (value) task.text = value;
    render();
  };

  editInput.addEventListener("blur", save);
  editInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") {
      done = true;
      render();
    }
  });
}

/* ---------- Add task ---------- */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false,
    createdAt: Date.now(),
    completedAt: null,
  });

  input.value = "";
  render();
});

/* ---------- Boot ---------- */
render();
