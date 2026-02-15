"use client";
import { useEffect, useState } from "react";

const User = () => {
  const [users, setUsers] = useState([]);
  const url = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(url);
      const data = await res.json();
      setUsers(data);
    };
    fetchUser();
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const url = "https://jsonplaceholder.typicode.com/todos";

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(url);
      const data = await res.json();
      setTodos(data);
    };
    fetchUser();
  }, []);

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
};

const IndexPage = () => {
  return (
    <div>
      <User></User>
      <Todo></Todo>
    </div>
  );
};
export default IndexPage;

//mounted
//updated
//unmounting
