import "./styles.css";
import Todo from "./todo.js";

const myTodo = new Todo("Study Odin", "Finish Todo List", "2026-12-10", "high");
console.log(myTodo);

myTodo.toggleComplete();
console.log(myTodo.completed);