import React from "react";

const PasswordItem = ({ item, onDelete }) => {
  return (
    <li className="password-item">
      <span className="item-text">
        <strong>Website:</strong> {item.website} |{" "}
        <strong>Username:</strong> {item.username} |{" "}
        <strong>Password:</strong> {item.password}
      </span>
      <button className="delete-btn" onClick={() => onDelete(item.id)}>
        Delete
      </button>
    </li>
  );
};

export default PasswordItem;

