import { useState } from "react";

const getCurrentUser = () => {
  const storedUser =
    JSON.parse(localStorage.getItem("currentUser") || "null") ||
    JSON.parse(localStorage.getItem("correntUser") || "null");

  return storedUser;
};

const getUserTodos = () => {
  const currentUser = getCurrentUser();
  const allTodos = JSON.parse(localStorage.getItem("todos") || "[]");

  if (!currentUser?.email) {
    return [];
  }

  return allTodos.filter((item) => item.userEmail === currentUser.email);
};

function Todo() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(() => getUserTodos());

  const handleAddTool = () => {
    const trimmedTodo = todo.trim();
    const currentUser = getCurrentUser();

    if (!trimmedTodo || !currentUser?.email) return;

    const allTodos = JSON.parse(localStorage.getItem("todos") || "[]");
    const newTodo = {
      id: Date.now(),
      text: trimmedTodo,
      completed: false,
      userEmail: currentUser.email,
    };

    const updatedTodos = [...allTodos, newTodo];
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTodos(getUserTodos());
    setTodo("");
  };

  const handleToggleTodo = (id) => {
    const allTodos = JSON.parse(localStorage.getItem("todos") || "[]");
    const updatedTodos = allTodos.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );

    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTodos(getUserTodos());
  };

  const handleDeleteTodo = (id) => {
    const allTodos = JSON.parse(localStorage.getItem("todos") || "[]");
    const updatedTodos = allTodos.filter((item) => item.id !== id);

    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTodos(getUserTodos());
  };

  return (
    <div className="p-6">
      <h1 className="mb-4 text-3xl font-bold">TODO App</h1>
      <input
        className="p-3"
        type="text"
        placeholder="Enter your Todo"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button className="ml-3 px-4 py-3" onClick={handleAddTool}>
        Add Todo
      </button>

      <ul className="mt-5">
        {todos.map((item) => (
          <li key={item.id} className="mb-2 flex items-center gap-3">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => handleToggleTodo(item.id)}
            />
            <span style={{ textDecoration: item.completed ? "line-through" : "none" }}>
              {item.text}
            </span>
            <button onClick={() => handleDeleteTodo(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
