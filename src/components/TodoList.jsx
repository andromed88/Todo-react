import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ tasks, onToggle, onDelete }) => {
  if (!tasks.length)
    return <div className="todo__empty-message">No tasks yet</div>;

  return (
    <ul className="todo__list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          id={task.id}
          title={task.title}
          isDone={task.isDone}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TodoList;
