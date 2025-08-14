import { ethers } from "ethers";
import TodoListABI from "../abis/TodoList.json"; // هذا ملف ABI سنضيفه لاحقًا بعد نشر العقد

// استبدله بعنوان العقد الذكي بعد نشره
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

let provider;
let signer;
let contract;

// 🟢 ربط React مع Metamask والعقد
export const initBlockchain = async () => {
    if (window.ethereum) {
      provider = new ethers.providers.Web3Provider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      signer = provider.getSigner();
      contract = new ethers.Contract(CONTRACT_ADDRESS, TodoListABI.abi, signer);
    } else {
      alert("Please install MetaMask!");
    }
  };

// 🔵 جلب عدد todos
export const getTodoCount = async () => {
  const count = await contract.todoCount();
  return count.toNumber();
};

// 🟠 جلب جميع todos
export const getTodos = async (todoCount) => {
  const todos = [];
  for (let i = 1; i <= todoCount; i++) {
    const todo = await contract.todos(i);
    if (todo.id.toNumber() !== 0) {
      todos.push({
        id: todo.id.toNumber(),
        text: todo.text,
        completed: todo.completed,
      });
    }
  }
  return todos;
};

// 🟣 إنشاء مهمة جديدة
export const createTodo = async (text) => {
  const tx = await contract.createTodo(text);
  await tx.wait();
};

// 🔴 تبديل حالة المهمة
export const toggleTodo = async (id) => {
  const tx = await contract.toggleTodo(id);
  await tx.wait();
};

// ❌ حذف مهمة
export const removeTodo = async (id) => {
  const tx = await contract.removeTodo(id);
  await tx.wait();
};
