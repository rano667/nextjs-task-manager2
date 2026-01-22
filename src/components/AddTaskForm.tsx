"use client";

import { useState, useTransition } from "react";
import { addTask } from "@/app/actions/tasks";

export default function AddTaskForm() {
  const [title, setTitle] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleAdd() {
    if (!title.trim()) return;

    startTransition(async () => {
      await addTask(title);
      setTitle("");
    });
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
        onClick={handleAdd}
        disabled={isPending}
        className="bg-black text-white px-4 rounded disabled:opacity-50"
      >
        {isPending ? "Adding..." : "Add"}
      </button>
    </div>
  );
}
