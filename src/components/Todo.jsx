import React, { useState, useEffect } from "react";
import TodoInfo from "./TodoInfo";
import TodoList from "./TodoList";
import AddTaskForm from "./AddTaskForm";
import SearchTaskForm from "./SearchTaskForm";

const Todo = () => {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (e) {
      console.error("Ошибка сохранения задач в localStorage:", e);
    }
  }, [tasks]);

  const addTask = (title) => {
    if (!title.trim()) return;
    const newTask = { id: Date.now(), title, isDone: false };
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const deleteAll = () => {
    if (window.confirm("Удалить все задачи?")) setTasks([]);
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="todo-container">
      <TodoInfo total={tasks.length} onDeleteAll={deleteAll} />
      <AddTaskForm onAdd={addTask} />
      <SearchTaskForm searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <TodoList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
};

export default Todo;
