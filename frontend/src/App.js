import React, { useState, useCallback, useMemo } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 5;

  const handleAddTodo = useCallback(() => {
    if (!input.trim()) return;

    if (editIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = input;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      setTodos([input, ...todos]); // Add to top
    }

    setInput("");
  }, [input, todos, editIndex]);

  const handleDelete = useCallback((index) => {
    const updatedTodos = [...todos];
    updatedTodos.splice(index, 1);
    setTodos(updatedTodos);
  }, [todos]);

  const handleEdit = useCallback((index) => {
    setInput(todos[index]);
    setEditIndex(index);
  }, [todos]);

  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;

  const currentTodos = useMemo(() => {
    return todos.slice(indexOfFirstTodo, indexOfLastTodo);
  }, [todos, indexOfFirstTodo, indexOfLastTodo]);

  const totalPages = useMemo(() => {
    return Math.ceil(todos.length / todosPerPage);
  }, [todos.length]);

  return (
    <div className="main-wrapper">
      <div className="container">
        <h2>🌟 My ToDo List</h2>
        <div className="form-group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter a task"
          />
          <button onClick={handleAddTodo}>
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        <ul className="todo-list">
          {currentTodos.map((todo, index) => (
            <li key={index}>
              <span className="task-text">{todo}</span>
              <div className="task-buttons">
                <button onClick={() => handleEdit(index + indexOfFirstTodo)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(index + indexOfFirstTodo)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              style={{
                backgroundColor: currentPage === i + 1 ? "#ffa000" : "#ffb300",
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
