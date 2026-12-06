// Front-end: komunikacja z API i obsługa interfejsu
const API = '/api/tasks';
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const stats = document.getElementById('stats');
const error = document.getElementById('error');

async function loadTasks() {
  const res = await fetch(API);
  render(await res.json());
}

function render(tasks) {
  list.innerHTML = '';
  tasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');
    const text = document.createElement('span');
    text.textContent = task.title;
    text.onclick = () => toggleTask(task.id);
    const del = document.createElement('button');
    del.textContent = 'Usuń';
    del.onclick = () => deleteTask(task.id);
    li.append(text, del);
    list.appendChild(li);
  });
  const done = tasks.filter((t) => t.done).length;
  stats.textContent = tasks.length ? `Zrobione: ${done} / ${tasks.length}` : 'Brak zadań';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: input.value }),
  });
  const data = await res.json();
  error.textContent = res.ok ? '' : data.error;
  if (res.ok) input.value = '';
  loadTasks();
});

async function toggleTask(id) {
  await fetch(`${API}/${id}`, { method: 'PATCH' });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  loadTasks();
}

loadTasks();
