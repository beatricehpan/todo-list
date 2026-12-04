// src/storage.js
import Project from "./project.js";
import Todo from "./todo.js";

const KEY = "todo-list-projects";

export function saveProjects(projects) {
  localStorage.setItem(KEY, JSON.stringify(projects));
}

export function loadProjects() {
  const data = localStorage.getItem(KEY);
  if (!data) return null; // nothing saved yet, so the app won't crash

  // JSON can't store methods, so we rebuild real Project and Todo objects
  return JSON.parse(data).map((p) => {
    const project = Object.assign(new Project(p.name), p);
    project.todos = p.todos.map((t) => Object.assign(new Todo(), t));
    return project;
  });
}