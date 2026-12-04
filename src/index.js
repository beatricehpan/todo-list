import "./styles.css";
import { getProjects, addProject, addTodoToProject } from "./app.js";

const work = addProject("Work");
addTodoToProject(getProjects()[0].id, "Study Odin", "Todo List", "2026-12-10", "high");
addTodoToProject(work.id, "Check emails", "Morning inbox", "2026-12-05", "low");

console.log(getProjects());