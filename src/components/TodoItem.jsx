import React from "react";

const TodoItem = ({ id, title, isDone, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${isDone ? "done" : ""}`}>
      <label>
        <input type="checkbox" checked={isDone} onChange={() => onToggle(id)} />
        <span>{title}</span>
      </label>
      <button className="todo__delete-button" onClick={() => onDelete(id)}>
        ✖
      </button>
    </li>
  );
};

export default TodoItem;
