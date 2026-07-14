export function getDomElements() {
  return {
    addButton: document.getElementById('addBtn'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    stats: document.getElementById('stats'),
    taskInput: document.getElementById('taskInput'),
    taskList: document.getElementById('taskList'),
  };
}
