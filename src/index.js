import "./styles.css";
import Todo from "./todo.js";
import Project from "./project.js";

const defaultProject = new Project("Default");
const myTodo = new Todo("Study Odin", "Finish Todo List", "2026-12-10", "high");

defaultProject.addTodo(myTodo);
console.log(defaultProject);

defaultProject.removeTodo(myTodo.id);
console.log(defaultProject.todos);