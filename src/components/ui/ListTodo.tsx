'use client'
import { useTodosContext } from "@/context/todos";
import { Construction } from "lucide-react";
import { useState } from "react";
import BtnFilter from "./BtnFilter";
import CardTodo from "./CardTodo";

export default function ListTodo() {
  const { todos } = useTodosContext()
  const [filter, setFilter] = useState("")
  const [resetFilter, setResetFilter] = useState("true")
  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set([]))
  let todosFilter = []

  const handleFilter = (paramFilter: string) => {
    setFilter(paramFilter)
    setResetFilter("false")
  }

  const handleReset = (paramReset: string) => {
    setResetFilter(paramReset)
  }

  const toggleSelectetTodo = (id: number) => {
    const newSelected = new Set(selectedTodos)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedTodos(newSelected)

  }
 


  if (resetFilter === "true") {
    todosFilter = todos
  } else {
    todosFilter = todos.filter((todo) => todo.priority === filter)
  }

  return (
    <>
      <BtnFilter setSelectedTodos={setSelectedTodos} selectedTodos={selectedTodos} handleReset={handleReset} handleFilter={handleFilter} />
      {todosFilter.length > 0 ? (<section className="overflow-y-auto h-fit">
        <ul className="divide-y divide-primary/20 ">
          {todosFilter
            .sort((a, b) => a.id - b.id)
            // .filter((todo) => todo.priority == 'Urgente')
            .map((todo) => <CardTodo key={todo.id} onToggleSelect={toggleSelectetTodo} isSelected={selectedTodos.has(todo.id)} todo={todo} />)
          }
        </ul>
      </section>) : (<NoTodo />)}

    </>
  );
}

function NoTodo() {
  return (
    <div className="flex justify-center items-center flex-col p-5">
      <div className="">
        <Construction strokeWidth={1} className="w-40 h-40 text-primary" />
      </div>
      <p className="text-sm">Aucune tâche pour ce filtre</p>
    </div>
  )
}