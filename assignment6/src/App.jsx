import { useState, useEffect } from "react";
import { nanoid } from "nanoid";

const App = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!text.trim()) return;
    setTodos((prev) => [
      ...prev,
      {
        id: nanoid(),
        text: text,
        completed: false,
        isEditing: false,
      },
    ]);

    setText("");
 }

  const deleteTodo = (id) => {
   setTodos((prev) => prev.filter(todo => todo.id !== id));
  };

  const rederTodo = () => 
    todos.map(item => (
      <li
        key={item.id}
      >
        <span>{item.text}</span>

        <button
          onClick={() => deleteTodo(item.id)}
          style={{ margin: "10px" }}
        >Delete Todo</button>
      </li>
    ));
  


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="todoIn">Enter Todo:</label>
        <input
          type="text"
          id="todoIn"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" style={{ margin: "10px" }}>Add Todo</button>
      </form>
      <ul>
        {rederTodo()}
      </ul>
    </div>
  )
}

export default App
