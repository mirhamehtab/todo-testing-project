import { useState, useEffect } from "react";

const API = (import.meta.env.VITE_API_URL || "") + "/api/todos";

export default function Todos() {
  const [list, setList] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch(API).then((r) => r.json()).then(setList);
  }, []);

  const add = async () => {
    if (!text.trim()) return;
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const todo = await res.json();
    setList([...list, todo]);
    setText("");
  };

  return (
    <main>
      <h1>My Todos</h1>
      <div className="row">
        <input
          placeholder="New todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={add}>Add</button>
      </div>
      <ul>
        {list.map((t) => <li key={t.id}>{t.text}</li>)}
      </ul>
    </main>
  );
}
