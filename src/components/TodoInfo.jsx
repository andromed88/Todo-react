import React from "react";

const TodoInfo = ({ total, onDeleteAll }) => (
  <div className="todo__info">
    <div className="todo__total-tasks">
      Total tasks: <span>{total}</span>
    </div>
    <button className="todo__delete-all-button" onClick={onDeleteAll}>
      Delete All
    </button>
  </div>
);

export default TodoInfo;
