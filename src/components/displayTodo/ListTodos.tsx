'use client'
import { useTodosContext } from "@/context/todos";
import { TodoModel } from "@/model/todoModel";
import LiTodo from "./LiTodo";

export default function ListTodos() {
  const { todos, filter } = useTodosContext()
  let tasks: TodoModel[] = []

  if (filter === "on") {
    tasks = [...todos]
  } else {
    tasks = todos.filter((todo) => todo.priority === filter)
  }

  return (
    <section className="h-full overflow-y-scroll">
      <ul className="divide-y divide-primary/20">
        {
          tasks
            .map((todo) => <LiTodo key={todo.id} todo={todo} />)
        }
      </ul>
    </section>
  );
} 