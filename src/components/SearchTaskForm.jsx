import React from "react";

const SearchTaskForm = ({ searchTerm, setSearchTerm }) => (
  <form className="todo__form">
    <input
      type="search"
      className="todo__input"
      placeholder="Search tasks..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </form>
);

export default SearchTaskForm;
