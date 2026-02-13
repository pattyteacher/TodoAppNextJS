"use client";
import { useState } from "react";

const Home = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([
    { id: 1, content: "Todo1" },
    { id: 2, content: "Todo2" },
  ]);

  const addTodo = () => {
    setTodos([{ id: todos.length + 1, content: todo }, ...todos]);
    setTodo("");
  };

  return (
    <>
      <div className="flex flex-col mt-10 items-center justify-center p-5">
        <h1 className="text-3xl font-bold mb-2">Todo App</h1>
        <div className="flex flex-col w-[500] items-center justify-center border-2 border-gray-400 rounded-2xl shadow-2xl">
          <div>{todo}</div>

          <div className="flex gap-4 p-4">
            <label htmlFor="">Task: </label>
            <input
              type="text"
              onChange={(event) => setTodo(event.target.value)}
              className="border-2 p-2"
            />
            <button onClick={addTodo} className="bg-amber-200 p-3">
              Add Todo
            </button>
          </div>
        </div>
        <div className="flex flex-col mt-5 w-[500] p-10 justify-center border-2 border-gray-400 rounded-2xl shadow-2xl">
          <ul className="list-disc">
            {todos.map((todo) => (
              <li key={todo.id}>{todo.content}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};
export default Home;
