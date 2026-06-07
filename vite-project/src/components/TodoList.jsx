import { useState } from "react";

function TodoList() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  function addTodo() {
    setItems([...items, inputValue]);
    setInputValue("");
  }

  function resetTodos() {
    setItems([]);
  }

  function removeTodo(indexToRemove) {
    setItems(items.filter((item, index) => index !== indexToRemove));
  }

  return (
    <div>
      <input
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
      />

      <button onClick={addTodo}>add</button>
      <button onClick={resetTodos}>reset</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => removeTodo(index)}>remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;