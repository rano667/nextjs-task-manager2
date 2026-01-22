"use client";

import { useState } from "react";

export default function AddTaskForm() {
  const [title, setTitle] = useState("");

  async function addTask() {
    if (!title.trim()) return;

    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }), 
    });

    setTitle("");
    location.reload(); // temporary
  }

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="border px-3 py-2 rounded w-full"
        placeholder="New task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        onClick={addTask}
        className="bg-black text-white px-4 rounded"
      >
        Add
      </button>
    </div>
  );
}
