"use client"
import useFilter from "@/hook/useFilter"
import useTasksSelect from "@/hook/useTasksSelect"
import useTodos from "@/hook/useTodos"
import { TodoModel } from "@/model/todoModel"
import React, { createContext, Dispatch, SetStateAction, useContext } from "react"


type dataContext = {
  todos: TodoModel[];
  setTodos: Dispatch<SetStateAction<TodoModel[]>>;
  filter: string;
  handleFilter: (item: string) => void;
  tasksSelect: Set<number>;
  selectAllTask: (id: number) => void;
  setTasksSelect: Dispatch<SetStateAction<Set<number>>>
}

const data: dataContext = {
  todos: [],
  setTodos: () => { },
  filter: "",
  handleFilter: () => { },
  tasksSelect: new Set([]),
  selectAllTask: () => { },
  setTasksSelect: () => { }
}

const TodoContext = createContext(data)

export const useTodosContext = () => useContext(TodoContext)

export default function TodoProvider({ children }: Readonly<{ children: React.ReactNode }>) {

  const { todos, setTodos } = useTodos();
  const { filter, handleFilter } = useFilter()
  const { tasksSelect, selectAllTask, setTasksSelect } = useTasksSelect()

  return (
    <TodoContext.Provider value={{ todos, setTodos, filter, handleFilter, tasksSelect, selectAllTask, setTasksSelect }} >
      {children}
    </TodoContext.Provider>)
} 