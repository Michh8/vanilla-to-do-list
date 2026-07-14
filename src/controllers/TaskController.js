export class TaskController {
  constructor({ taskService, taskRenderer, defaultFilter }) {
    this.taskService = taskService;
    this.taskRenderer = taskRenderer;
    this.currentFilter = defaultFilter;
  }

  init() {
    this.taskRenderer.bindAddTask(() => this.handleAddTask());
    this.taskRenderer.bindFilterTasks((filter) => this.handleFilterTasks(filter));
    this.refreshView();
  }

  handleAddTask() {
    const taskText = this.taskRenderer.getTaskInputValue();
    const result = this.taskService.addTask(taskText);

    if (!result.success) {
      this.taskRenderer.showError(result.error);
      return;
    }

    this.taskRenderer.clearTaskInput();
    this.refreshView();
  }

  handleToggleTask(taskId) {
    this.taskService.toggleTask(taskId);
    this.refreshView();
  }

  handleDeleteTask(taskId) {
    this.taskService.deleteTask(taskId);
    this.refreshView();
  }

  handleFilterTasks(filter) {
    this.currentFilter = filter;
    this.refreshView();
  }

  refreshView() {
    const filteredTasks = this.taskService.getTasksByFilter(this.currentFilter);

    this.taskRenderer.renderTasks(filteredTasks, {
      onToggleTask: (taskId) => this.handleToggleTask(taskId),
      onDeleteTask: (taskId) => this.handleDeleteTask(taskId),
    });
    this.taskRenderer.renderStats(this.taskService.getStats());
    this.taskRenderer.renderActiveFilter(this.currentFilter);
  }
}
