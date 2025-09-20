'use client'
import { TodoModel } from "@/model/todoModel";
import { TodoType } from "@/types/dataType";
import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";

type contextType = {
  todos: Array<TodoType>;
  setTodos: Dispatch<SetStateAction<TodoType[]>>
}

const data: contextType = {
  todos: [],
  setTodos: () => { }
}

const TodoContext = createContext(data)

export default function TodosContextProvider({ children }: Readonly<{
  children: React.ReactNode;
}>) {

  const [todos, setTodos] = useState<TodoType[]>([])

  useEffect(() => {
    const TodoList = TodoModel.getTodos()
    setTodos(TodoList)
  }, [])

  return (
    <TodoContext.Provider value={{ todos, setTodos }}>
      {children}
    </TodoContext.Provider>
  );

}

export const useTodosContext = () => useContext(TodoContext)