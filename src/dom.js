// src/dom.js
import { getProjects, getProject } from "./app.js";

let currentProjectId = getProjects()[0].id;

export function renderProjects() {
  const sidebar = document.querySelector("#sidebar");
  sidebar.textContent = "";

  const heading = document.createElement("h2");
  heading.textContent = "Projects";
  sidebar.appendChild(heading);

  getProjects().forEach((project) => {
    const btn = document.createElement("button");
    btn.textContent = project.name;
    btn.classList.add("project-btn");
    btn.addEventListener("click", () => {
      currentProjectId = project.id;
      renderTodos();
    });
    sidebar.appendChild(btn);
  });
}

export function renderTodos() {
  const content = document.querySelector("#content");
  content.textContent = "";

  const project = getProject(currentProjectId);
  const heading = document.createElement("h2");
  heading.textContent = project.name;
  content.appendChild(heading);

  project.todos.forEach((todo) => {
    const card = document.createElement("div");
    card.classList.add("todo", todo.priority);
    card.textContent = `${todo.title} (due ${todo.dueDate})`;
    content.appendChild(card);
  });
}