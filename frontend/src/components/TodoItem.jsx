import React from "react";
import { toggleTodo, removeTodo } from "../services/todoService";
import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";

const TodoItem = ({ todo, onChange }) => {
  const handleToggle = async () => {
    try {
      await toggleTodo(todo.id);
      onChange();
    } catch (error) {
      console.error("Error toggling todo:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await removeTodo(todo.id);
      onChange();
    } catch (error) {
      console.error("Error removing todo:", error);
    }
  };

  return (
    <div style={itemStyle}>
      <div style={buttonGroupStyle}>
        <button onClick={handleDelete} style={deleteButtonStyle}>
          <FaTrash />
        </button>
        <button onClick={handleToggle} style={toggleButtonStyle}>
          <FaCheck />
        </button>
      </div>
      <span
        style={{
          
            ...textStyle,
            textDecoration: todo.completed ? "line-through" : "none",
            color: todo.completed ? "#ff7bbf" : "#fff",
            backgroundColor: "#50409A",
            padding: "10px",
            borderRadius: "8px",
            display: "inline-block",
            maxWidth: "100%",
            wordWrap: "break-word",
            marginLeft: "10px"
          
        }}
      >
        {todo.text}
      </span>
    </div>
  );
};

const itemStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: "#313866", // لون كارت المهمة
  padding: "10px 15px",
  marginBottom: "10px",
  borderRadius: "12px",
  color: "#fff",
  maxWidth: "100%",
  wordBreak: "break-word",
};

const textStyle = {
  flex: 1,
  fontSize: "16px",
  paddingLeft: "15px",
  overflowWrap: "break-word",
  whiteSpace: "normal",
};

const buttonGroupStyle = {
  display: "flex",
  gap: "10px",
};

const baseButtonStyle = {
  border: "none",
  padding: "8px",
  borderRadius: "50%",
  cursor: "pointer",
  fontSize: "14px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

// 🎨 ألوان الأزرار باستخدام الـ Velvet palette
const deleteButtonStyle = {
  ...baseButtonStyle,
  backgroundColor: "#FF7BBF",
  color: "#fff",
};


const toggleButtonStyle = {
  ...baseButtonStyle,
  backgroundColor: "#4CAF50",
  color: "#fff",
};

export default TodoItem;
