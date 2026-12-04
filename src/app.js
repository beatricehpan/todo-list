// src/app.js
import Project from "./project.js";
import Todo from "./todo.js";

const projects = [new Project("Default")];

export function getProjects() {
  return projects;
}

export function getProject(projectId) {
  return projects.find((project) => project.id === projectId);
}

export function addProject(name) {
  const project = new Project(name);
  projects.push(project);
  return project;
}

export function addTodoToProject(projectId, title, description, dueDate, priority, notes) {
  const todo = new Todo(title, description, dueDate, priority, notes);
  getProject(projectId).addTodo(todo);
  return todo;
}

export function deleteTodo(projectId, todoId) {
  getProject(projectId).removeTodo(todoId);
}