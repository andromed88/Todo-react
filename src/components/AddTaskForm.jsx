import React, { useState } from "react";

const AddTaskForm = ({ onAdd }) => {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(value);
    setValue("");
  };

  return (
    <form className="todo__form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo__input"
        placeholder="Enter task"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className="todo__button" type="submit">
        Add
      </button>
    </form>
  );
};

export default AddTaskForm;
