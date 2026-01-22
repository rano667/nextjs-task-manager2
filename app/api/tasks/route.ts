import { NextResponse } from "next/server";

type Task = {
  id: number;
  title: string;
  status: "todo" | "in-progress" | "done";
};

let tasks: Task[] = [
  { id: 1, title: "Setup Next.js project", status: "done" },
  { id: 2, title: "Create Task API", status: "in-progress" },
  { id: 3, title: "Build Frontend UI", status: "todo" },
];

// GET /api/tasks
export async function GET() {
  return NextResponse.json(tasks);
}

// POST /api/tasks
export async function POST(request: Request) {
  const body = await request.json();

  const newTask: Task = {
    id: Date.now(),
    title: body.title,
    status: "todo",
  };

  tasks.push(newTask);

  return NextResponse.json(newTask, { status: 201 });
}
