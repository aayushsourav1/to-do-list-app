let input = document.getElementById('task-input');
let form = document.getElementById('todo-form');
let taskList = document.getElementById('task-list');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach(({id, text, completed}) => {
    let el = document.createElement('div');
    el.className = 'todo';
    el.innerHTML = `
      <button class="check" title="Mark as complete">${completed ? '✔️' : '⬜'}</button>
      <span class="task${completed ? ' completed' : ''}" contenteditable="false">${text}</span>
      <button class="edit" title="Edit">✎</button>
      <button class="delete" title="Delete">🗑️</button>
    `;
    // Complete toggle
    el.querySelector('.check').onclick = () => {
      tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      renderTasks();
    };
    // Delete task
    el.querySelector('.delete').onclick = () => {
      tasks = tasks.filter(t => t.id !== id);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      renderTasks();
    };
    // Edit/save toggle
    const editBtn = el.querySelector('.edit');
    const taskSpan = el.querySelector('.task');
    editBtn.onclick = () => {
      if (editBtn.textContent === '✎') {
        taskSpan.contentEditable = 'true';
        taskSpan.focus();
        editBtn.textContent = '💾';
      } else {
        taskSpan.contentEditable = 'false';
        const newText = taskSpan.textContent.trim();
        if (newText !== '') {
          tasks = tasks.map(t => t.id === id ? {...t, text: newText} : t);
          localStorage.setItem('tasks', JSON.stringify(tasks));
        }
        editBtn.textContent = '✎';
        renderTasks();
      }
    };
    taskList.appendChild(el);
  });
}

form.onsubmit = (e) => {
  e.preventDefault();
  const val = input.value.trim();
  if (!val) return;
  tasks.push({id: Date.now(), text: val, completed: false});
  localStorage.setItem('tasks', JSON.stringify(tasks));
  input.value = '';
  renderTasks();
};

renderTasks();
