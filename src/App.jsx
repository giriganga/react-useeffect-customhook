// App.jsx
import { useState } from "react";
import useList from "./hooks/useList";
import UserList from "./UserLIst";

function App() {
  const { list, addItem, removeItem, clearList } = useList([
    "Apple",
    "Banana",
  ]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    addItem(input);
    setInput("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>useList with useReducer</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter item"
      />
      <button onClick={handleAdd}>Add</button>
      <button onClick={clearList}>Clear All</button>

      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => removeItem(index)}> ❌</button>
          </li>
        ))}
      </ul>
      <h2>User List</h2>
      <UserList />
    </div>
  );
}

export default App;