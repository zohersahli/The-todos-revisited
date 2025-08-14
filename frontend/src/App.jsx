import React from "react";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div style={appStyle}>
      <div style={containerStyle}>
        <TodoList />
      </div>
    </div>
  );
}

const appStyle = {
  minHeight: "100vh",
  margin: "0",
  backgroundColor: "#313866",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
};

const containerStyle = {
  width: "100%",
  maxWidth: "600px",
  backgroundColor: "#50409A", // خلفية البوكس الرئيسي
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 0 20px rgba(0, 0, 0, 0.2)",
  fontFamily: "sans-serif",
  color: "#fff", // النص داخل البوكس يكون أبيض
};

export default App;
