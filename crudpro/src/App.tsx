import { useState, useEffect } from "react";
import "./App.css";

interface Todo {
  id: number;
  text: string;
}

function App() {

  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [task, setTask] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!task.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: task,
    };

    setTodos((prev) => [...prev, newTodo]);
    setTask("");
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const startEdit = (id: number, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: editText } : todo
      )
    );

    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🖊️ What To Do 🧾</h1>
      </div>

      <div className="inputSection">
        <input
          type="text"
          placeholder="Add a Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTodo}>Add Todo</button>
      </div>

      <div className="todoList">
        {todos.map((todo) => (
          <div key={todo.id} className="todoItem">

            {editingId === todo.id ? (
              <div className="editSection">

                <input
                  className="editInput"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />

                <button
                  className="saveBtn"
                  onClick={() => saveEdit(todo.id)}
                >
                  ✔
                </button>

                <button
                  className="cancelBtn"
                  onClick={cancelEdit}
                >
                  ❌
                </button>

              </div>
            ) : (
              <span onClick={() => startEdit(todo.id, todo.text)}>
                {todo.text}
              </span>
            )}

            <button
              className="deleteBtn"
              onClick={() => deleteTodo(todo.id)}
            >
              🗑
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;