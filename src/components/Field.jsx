import React from "react";

const Field = ({ value, onChange, placeholder }) => {
  return (
    <input
      className="field__input"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
};

export default Field;
