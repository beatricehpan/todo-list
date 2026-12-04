// src/todo.js
export default class Todo {
  constructor(title, description, dueDate, priority, notes = "") {
    this.id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority; // "low", "medium", "high"
    this.notes = notes;
    this.completed = false;
  }

  toggleComplete() {
    this.completed = !this.completed;
  }

  setPriority(newPriority) {
    this.priority = newPriority;
  }
}