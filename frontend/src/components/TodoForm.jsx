import React, { useState } from "react";
import { createTodo } from "../services/todoService";

const TodoForm = ({ onTodoCreated }) => {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      await createTodo(text);
      setText(""); // نرجّع الحقل فاضي
      onTodoCreated(); // نحدّث القائمة بعد الإضافة
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <input
        type="text"
        placeholder="Write a new task"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={inputStyle}
      />
      <button type="submit" style={buttonStyle}>Add</button>
    </form>
  );
};

// تنسيقات CSS بسيطة داخل نفس الملف
const formStyle = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px",
};

const inputStyle = {
  flex: "1",
  padding: "10px",
  fontSize: "16px",
};

const buttonStyle = {
  padding: "10px 20px",
  fontSize: "16px",
  backgroundColor: "#964EC2",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

export default TodoForm;
