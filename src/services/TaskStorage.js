export class TaskStorage {
  constructor(storageKey, storage = window.localStorage) {
    this.storageKey = storageKey;
    this.storage = storage;
  }

  getTasks() {
    try {
      const savedTasks = this.storage.getItem(this.storageKey);
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error('No se pudieron cargar las tareas guardadas.', error);
      return [];
    }
  }

  saveTasks(tasks) {
    try {
      this.storage.setItem(this.storageKey, JSON.stringify(tasks));
    } catch (error) {
      console.error('No se pudieron guardar las tareas.', error);
    }
  }
}
