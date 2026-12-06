// Logika aplikacji: zarządzanie listą zadań (warstwa danych)
class TaskStore {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  static validateTitle(title) {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new Error('Tytuł zadania nie może być pusty');
    }
    if (title.trim().length > 100) {
      throw new Error('Tytuł może mieć maksymalnie 100 znaków');
    }
    return title.trim();
  }

  list() {
    return [...this.tasks];
  }

  add(title) {
    const task = { id: this.nextId++, title: TaskStore.validateTitle(title), done: false };
    this.tasks.push(task);
    return task;
  }

  toggle(id) {
    const task = this.tasks.find((t) => t.id === Number(id));
    if (!task) return null;
    task.done = !task.done;
    return task;
  }

  remove(id) {
    const before = this.tasks.length;
    this.tasks = this.tasks.filter((t) => t.id !== Number(id));
    return this.tasks.length < before;
  }

  stats() {
    const done = this.tasks.filter((t) => t.done).length;
    return { total: this.tasks.length, done, open: this.tasks.length - done };
  }
}

module.exports = { TaskStore };
