// ============================================
// DO NOT MODIFY THIS FILE
// This frontend interacts with YOUR server API.
// If your server is implemented correctly, this
// app will work without any changes.
// ============================================

let selectedTaskId = null;

const fetchAllTasks = async () => {
  try {
    const response = await fetch('/api/tasks');
    if (!response.ok) throw new Error('Failed to fetch tasks');
    return await response.json();
  } catch (error) {
    showError(error.message);
    return [];
  }
};

const fetchTaskById = async (id) => {
  try {
    const response = await fetch(`/api/tasks/${id}`);
    if (!response.ok) throw new Error(`Task with id ${id} not found`);
    return await response.json();
  } catch (error) {
    showError(error.message);
    return null;
  }
};

const createTask = async (title) => {
  try {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error('Failed to create task');
    return await response.json();
  } catch (error) {
    showError(error.message);
    return null;
  }
};

const updateTask = async (id, updates) => {
  try {
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update task');
    return await response.json();
  } catch (error) {
    showError(error.message);
    return null;
  }
};

const deleteTask = async (id) => {
  try {
    const response = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Failed to delete task');
    return await response.json();
  } catch (error) {
    showError(error.message);
    return null;
  }
};

const showError = (message) => {
  document.querySelector('#error-message').textContent = message;
};

const clearError = () => {
  document.querySelector('#error-message').textContent = '';
};

const renderTasks = (tasks) => {
  const list = document.querySelector('#tasks-list');
  const count = document.querySelector('#task-count');

  list.innerHTML = '';
  count.textContent = tasks.length;

  tasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');
    li.dataset.taskId = task.id;

    const titleSpan = document.createElement('span');
    titleSpan.classList.add('task-title');
    titleSpan.textContent = `${task.title} (id: ${task.id})`;

    const statusSpan = document.createElement('span');
    statusSpan.classList.add('task-status');
    if (task.completed) {
      statusSpan.classList.add('done');
      statusSpan.textContent = 'Done';
    } else {
      statusSpan.textContent = 'Pending';
    }

    li.append(titleSpan, statusSpan);
    list.append(li);
  });
};

const renderTaskDetails = (task) => {
  const detailsSection = document.querySelector('#task-details');
  detailsSection.classList.remove('hidden');
  document.querySelector('#detail-id').textContent = task.id;
  document.querySelector('#detail-title').textContent = task.title;
  document.querySelector('#detail-status').textContent = task.completed ? 'Completed' : 'Pending';
  document.querySelector('#new-title').value = task.title;
  document.querySelector('#completed').checked = task.completed;
  selectedTaskId = task.id;
};

const hideDetails = () => {
  document.querySelector('#task-details').classList.add('hidden');
  selectedTaskId = null;
};

const main = async () => {
  const tasks = await fetchAllTasks();
  renderTasks(tasks);

  document.querySelector('#tasks-list').addEventListener('click', async (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    clearError();

    const id = Number(li.dataset.taskId);
    const task = await fetchTaskById(id);
    if (task) renderTaskDetails(task);
  });

  document.querySelector('#task-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();

    const title = e.target.title.value;
    await createTask(title);

    const updated = await fetchAllTasks();
    renderTasks(updated);
    e.target.reset();
  });

  document.querySelector('#update-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();
    if (!selectedTaskId) return;

    const newTitle = e.target.newTitle.value.trim();
    const completed = e.target.completed.checked;

    const updates = { completed };
    if (newTitle) updates.title = newTitle;

    const updated = await updateTask(selectedTaskId, updates);
    if (updated) {
      renderTaskDetails(updated);
      const allTasks = await fetchAllTasks();
      renderTasks(allTasks);
    }
    e.target.reset();
  });

  document.querySelector('#delete-btn').addEventListener('click', async () => {
    clearError();
    if (!selectedTaskId) return;

    await deleteTask(selectedTaskId);
    hideDetails();

    const updated = await fetchAllTasks();
    renderTasks(updated);
  });
};

main();
