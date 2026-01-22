// async function getTasks(): Promise<Task[]> {
//   const res = await fetch("http://localhost:3000/api/tasks", {
//     cache: "no-store",
//   });
//   return res.json();
// }


import AddTaskForm from "@/src/components/AddTaskForm";
import { getTasks } from "../actions/tasks";


export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Tasks</h1>

      <AddTaskForm />

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="border p-3 rounded-md flex justify-between"
          >
            <span>{task.title}</span>
            <span className="text-sm text-gray-500">{task.status}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
