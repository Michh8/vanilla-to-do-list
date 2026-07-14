export class TaskService {
  constructor({ storage, filterStrategies, validateTaskText }) {
    this.storage = storage;
    this.filterStrategies = filterStrategies;
    this.validateTaskText = validateTaskText;
    this.tasks = this.storage.getTasks();
    this.nextTaskId = this.getNextTaskId();
  }

  addTask(taskText) {
    try {
      const text = this.validateTaskText(taskText);
      const newTask = {
        id: this.nextTaskId,
        text,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      this.tasks = [...this.tasks, newTask];
      this.nextTaskId += 1;
      this.saveTasks();

      return { success: true, task: newTask };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  toggleTask(taskId) {
    this.tasks = this.tasks.map((task) => (
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
    this.saveTasks();
  }

  deleteTask(taskId) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
    this.saveTasks();
  }

  getTasksByFilter(filter) {
    const filterStrategy = this.filterStrategies[filter] ?? this.filterStrategies.all;
    return this.tasks.filter(filterStrategy);
  }

  getStats() {
    const completed = this.tasks.filter((task) => task.completed).length;

    return {
      total: this.tasks.length,
      completed,
      active: this.tasks.length - completed,
    };
  }

  saveTasks() {
    this.storage.saveTasks(this.tasks);
  }

  getNextTaskId() {
    if (this.tasks.length === 0) {
      return 1;
    }

    return Math.max(...this.tasks.map((task) => task.id)) + 1;
  }
}
