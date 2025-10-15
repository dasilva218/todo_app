'use client'

import { TodoModel } from "@/model/todoModel";
import { useEffect, useState } from "react";

export default function useTodos() {

  const [todos, setTodos] = useState<TodoModel[]>([])

  useEffect(() => {
    TodoModel.getTodos().then((data) => setTodos(data))
  }, [])

  return {
    todos,
    setTodos
  };

}