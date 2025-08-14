import React, { useEffect, useState } from "react";
import { initBlockchain, getTodoCount, getTodos } from "../services/todoService";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");

  const loadTodos = async () => {
    setLoading(true);
    try {
      await initBlockchain();
      const count = await getTodoCount();
      const allTodos = await getTodos(count);
      setTodos(allTodos);
    } catch (error) {
      console.error("Error loading todos:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // Filter logic
  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "incomplete") return !todo.completed;
    return true;
  });

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}> Blockchain Todo List</h1>
      <TodoForm onTodoCreated={loadTodos} />

      <div style={filterButtons}>
        <button onClick={() => setFilter("all")} style={filter === "all" ? activeBtn : filterBtn}>All</button>
        <button onClick={() => setFilter("completed")} style={filter === "completed" ? activeBtn : filterBtn}>Completed</button>
        <button onClick={() => setFilter("incomplete")} style={filter === "incomplete" ? activeBtn : filterBtn}>Incomplete</button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onChange={loadTodos} />
        ))
      )}
    </div>
  );
};

const containerStyle = {
  textAlign: "center",
};

const titleStyle = {
  marginBottom: "20px",
};

const filterButtons = {
  display: "flex",
  justifyContent: "center",
  gap: "10px",
  margin: "20px 0",
};

const filterBtn = {
  padding: "8px 16px",
  backgroundColor: "#964EC2",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  borderRadius: "5px",
  fontWeight: "bold",
};

const activeBtn = {
  ...filterBtn,
  backgroundColor: "#FF7BBF",
};

export default TodoList;
