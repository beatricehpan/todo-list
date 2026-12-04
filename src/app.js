// src/app.js
import Project from "./project.js";
import Todo from "./todo.js";
import { saveProjects, loadProjects } from "./storage.js";

const projects = loadProjects() || [new Project("Default")];

export function getProjects() {
    return projects;
}

export function getProject(projectId) {
    return projects.find((project) => project.id === projectId);
}

export function addProject(name) {
    const project = new Project(name);
    projects.push(project);
    saveProjects(projects);
    return project;
}

export function addTodoToProject(projectId, title, description, dueDate, priority, notes) {
    const todo = new Todo(title, description, dueDate, priority, notes);
    getProject(projectId).addTodo(todo);
    saveProjects(projects);
    return todo;
}

export function deleteTodo(projectId, todoId) {
    getProject(projectId).removeTodo(todoId);
    saveProjects(projects);
}

export function updateTodo(projectId, todoId, changes) {
    const todo = getProject(projectId).getTodo(todoId);
    Object.assign(todo, changes);
    saveProjects(projects);
}

export function toggleTodo(projectId, todoId) {
    getProject(projectId).getTodo(todoId).toggleComplete();
    saveProjects(projects);
}