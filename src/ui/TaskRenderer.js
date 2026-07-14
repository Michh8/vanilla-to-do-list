export class TaskRenderer {
  constructor(elements) {
    this.elements = elements;
  }

  bindAddTask(onAddTask) {
    this.elements.addButton.addEventListener('click', onAddTask);
    this.elements.taskInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        onAddTask();
      }
    });
  }

  bindFilterTasks(onFilterTasks) {
    this.elements.filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        onFilterTasks(button.dataset.filter);
      });
    });
  }

  getTaskInputValue() {
    return this.elements.taskInput.value;
  }

  clearTaskInput() {
    this.elements.taskInput.value = '';
    this.elements.taskInput.focus();
  }

  showError(message) {
    alert(message);
  }

  renderTasks(tasks, taskActions) {
    this.elements.taskList.replaceChildren();

    if (tasks.length === 0) {
      this.elements.taskList.appendChild(this.createEmptyMessage());
      return;
    }

    tasks.forEach((task) => {
      this.elements.taskList.appendChild(this.createTaskElement(task, taskActions));
    });
  }

  renderStats({ total, completed, active }) {
    this.elements.stats.textContent = `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
  }

  renderActiveFilter(currentFilter) {
    this.elements.filterButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.filter === currentFilter);
    });
  }

  createTaskElement(task, { onToggleTask, onDeleteTask }) {
    const taskItem = document.createElement('div');
    taskItem.className = task.completed ? 'task-item completed' : 'task-item';

    const taskText = document.createElement('span');
    taskText.textContent = task.text;

    const taskButtons = document.createElement('div');
    taskButtons.className = 'task-buttons';

    const completeButton = this.createButton({
      className: 'complete-btn',
      text: task.completed ? 'Reactivar' : 'Completar',
      onClick: () => onToggleTask(task.id),
    });

    const deleteButton = this.createButton({
      className: 'delete-btn',
      text: 'Eliminar',
      onClick: () => onDeleteTask(task.id),
    });

    taskButtons.append(completeButton, deleteButton);
    taskItem.append(taskText, taskButtons);

    return taskItem;
  }

  createButton({ className, text, onClick }) {
    const button = document.createElement('button');
    button.className = className;
    button.type = 'button';
    button.textContent = text;
    button.addEventListener('click', onClick);

    return button;
  }

  createEmptyMessage() {
    const message = document.createElement('p');
    message.className = 'empty-message';
    message.textContent = 'No hay tareas para mostrar';

    return message;
  }
}
