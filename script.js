const form = document.getElementById('form');
const input = document.getElementById('input');
const taskList = document.getElementById('todos');

const tasks = JSON.parse(localStorage.getItem('tasks'));

if (tasks) {
    tasks.forEach((task) => addTask(task));
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask();
});

function addTask(task) {
    let taskText = input.value.trim();

    if (task) {
        taskText = task.text;
    }

    if (taskText) {
        const taskEl = document.createElement('li');

        if (task && task.completed) {
            taskEl.classList.add('completed');
        }

        // ✅ Updated structure with delete button
        taskEl.innerHTML = `
      <span>${taskText}</span>
      <button class="delete-btn">❌</button>
    `;

        // ✅ Toggle complete on text click
        taskEl.querySelector('span').addEventListener('click', () => {
            taskEl.classList.toggle('completed');
            updateLocalStorage();
        });

        // ✅ Delete button
        const deleteBtn = taskEl.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            taskEl.remove();
            updateLocalStorage();
        });

        taskList.appendChild(taskEl);
        input.value = '';

        updateLocalStorage();
    }
}

function updateLocalStorage() {
    const taskElements = document.querySelectorAll('#todos li');

    const tasks = [];

    taskElements.forEach((taskEl) => {
        tasks.push({
            text: taskEl.querySelector('span').innerText,
            completed: taskEl.classList.contains('completed')
        });
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}