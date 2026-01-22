"use server";

import { Task } from "@/src/generated/prisma/browser";
import prisma from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";

// type Task = {
//   id: number;
//   title: string;
//   status: "todo" | "in-progress" | "done";
// };

// let tasks: Task[] = [{ id: 1, title: "Learn Next.js", status: "todo" }];

export async function getTasks(): Promise<Task[]> {
  // return tasks;
  return prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function addTask(title: string) {
  // const newTask = {
  //   id: Date.now(),
  //   title,
  //   status: "todo" as const,
  // };

  // tasks.push(newTask);

  await prisma.task.create({
    data: {
      title,
      status: "todo",
    },
  });

  revalidatePath("/tasks");
}
