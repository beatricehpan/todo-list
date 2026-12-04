// src/dom.js
import { getProjects, getProject, addProject, addTodoToProject, deleteTodo } from "./app.js";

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
    const newBtn = document.createElement("button");
    newBtn.textContent = "+ New Project";
    newBtn.addEventListener("click", () => {
        const name = prompt("Project name?");
        if (!name) return; // stops if they cancel or type nothing
        const project = addProject(name);
        currentProjectId = project.id;
        renderProjects();
        renderTodos();
    });
    sidebar.appendChild(newBtn);
}

export function renderTodos() {
    const content = document.querySelector("#content");
    content.textContent = "";

    const project = getProject(currentProjectId);
    const heading = document.createElement("h2");
    heading.textContent = project.name;
    content.appendChild(heading);

    const addBtn = document.createElement("button");
    addBtn.textContent = "+ Add Todo";
    addBtn.addEventListener("click", () => document.querySelector("#todo-dialog").showModal());
    content.appendChild(addBtn);

    project.todos.forEach((todo) => {
        const card = document.createElement("div");
        card.classList.add("todo", todo.priority);

        const summary = document.createElement("p");
        summary.textContent = `${todo.title} (due ${todo.dueDate})`;

        const details = document.createElement("div");
        details.classList.add("details");
        details.hidden = true;
        details.innerHTML = `
      <p>Description: ${todo.description}</p>
      <p>Priority: ${todo.priority}</p>
      <p>Notes: ${todo.notes}</p>
    `;

        // click the title to show/hide details
        summary.addEventListener("click", () => {
            details.hidden = !details.hidden;
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            deleteTodo(currentProjectId, todo.id);
            renderTodos();
        });

        card.append(summary, details, deleteBtn);
        content.appendChild(card);
    });
}

document.querySelector("#todo-form").addEventListener("submit", () => {
    addTodoToProject(
        currentProjectId,
        document.querySelector("#title").value,
        document.querySelector("#description").value,
        document.querySelector("#dueDate").value,
        document.querySelector("#priority").value,
        document.querySelector("#notes").value
    );
    document.querySelector("#todo-form").reset();
    renderTodos();
});