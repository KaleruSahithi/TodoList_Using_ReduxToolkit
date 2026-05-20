import React, { useState } from "react";

import { useSelector, useDispatch } from "react-redux";

import {
  addTodo,
  deleteTodo,
  updateTodo
} from "./features/todoSlice";

function App() {

  const [task, setTask] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  const todos = useSelector((state) => state.todos.list);

  const dispatch = useDispatch();

  function handleSubmit(e) {

    e.preventDefault();

    if (task === "") {
      alert("Enter task");
      return;
    }
    if (editIndex !== null) {

      dispatch(

        updateTodo({
          index: editIndex,
          newValue: task
        })

      );

      setEditIndex(null);

    }
    else {

      dispatch(addTodo(task));

    }

    setTask("");

  }
  function handleDelete(index) {

    dispatch(deleteTodo(index));

  }
  function handleEdit(item, index) {

    setTask(item);

    setEditIndex(index);

  }

  return (

    <div>

      <h1>Todo List Using Toolkit</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button>
          {
            editIndex !== null
              ? "Update"
              : "Add"
          }
        </button>

      </form>

      <ul>

        {
          todos.map((item, index) => (

            <li key={index}>

              {item}

              <button onClick={() => handleEdit(item, index)}>
                Edit
              </button>

              <button onClick={() => handleDelete(index)}>
                Delete
              </button>

            </li>

          ))
        }

      </ul>

    </div>

  );
}

export default App;