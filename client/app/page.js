"use client";
import React, { useState, useEffect } from "react";

const Page = () => {
  const [title, settitle] = useState("");
  const [desc, setdesc] = useState("");
  const [mainTask, setmainTask] = useState([]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (title.trim() === "" || desc.trim() === "") {
      alert("Both Title and Description are required to add a task!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description: desc }),
      });

      if (response.ok) {
        const data = await response.json();
        fetchTasks();
        settitle("");
        setdesc("");
      } else {
        console.error("Failed to add task:", response.status);
      }
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const deleteHandler = async (id) => {
    try {
      await fetch(`http://localhost:5000/tasks/${id}`, { method: "DELETE" });
      setmainTask(mainTask.filter((task) => task._id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const fetchTasks = async () => {
    try {
      const response = await fetch("http://localhost:5000/tasks");
      const data = await response.json();
      setmainTask(data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <>
      <h1>Ahmad's Todo List</h1>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter Title Here"
          value={title}
          onChange={(e) => settitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Description Here"
          value={desc}
          onChange={(e) => setdesc(e.target.value)}
        />
        <button>Add Task</button>
      </form>
      <hr />
      <div>
        {mainTask.length > 0 ? (
          mainTask.map((task) => (
            <div key={task._id}>
              <h3>{task.title}</h3>
              <h4>{task.description}</h4>
              <button onClick={() => deleteHandler(task._id)}>Delete</button>
            </div>
          ))
        ) : (
          <h3>No Task Available</h3>
        )}
      </div>
    </>
  );
};

export default Page;