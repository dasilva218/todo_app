'use client'

import { useTodosContext } from "@/context/todos";
import { TodoModel } from "@/model/todoModel";
import { Priority, TodoType } from "@/types/dataType";
import { Dispatch, SetStateAction, useState } from "react";

type typeProps = {
  handleFilter: (paramFilter: string) => void;
  handleReset: (paramReset: string) => void;
  selectedTodos: Set<number>;
  setSelectedTodos: Dispatch<SetStateAction<Set<number>>>
}

export default function BtnFilter({ handleFilter, handleReset, selectedTodos, setSelectedTodos }: typeProps) {
  const { todos, setTodos } = useTodosContext()
  const [inputFilter, setinputFilter] = useState<string>("true")
  const Filter: Priority[] = ["Urgente", "Moyen", "Basse"];

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFilter(e.target.value)
  }

  const onReset = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleReset(e.target.value);

  }

  const deleteAllTodos = async () => {

    const todoDeleted = todos.filter((todo) => {
      if (selectedTodos.has(todo.id)) {
        return false
      } else { return true }

    })
    setTodos(todoDeleted)
    setSelectedTodos(new Set())
    await TodoModel.addTodo(todoDeleted)
  }

  return (
    <div className="flex flex-col">
      <div className="filter flex-1">
        <input value={inputFilter} onChange={onReset} className="btn filter-reset" type="radio" name="metaframeworks" aria-label={"All"} />
        {
          Filter
            .map((filter) =>
              <input key={filter} value={filter} onChange={handleSelect} className="btn" type="radio" name="metaframeworks" aria-label={`${filter} : ( ${compteFilter(todos, filter)} ) `} />
            )
        }
      </div>
      <button onClick={deleteAllTodos} disabled={selectedTodos.size === 0} className="btn btn-primary rounded-md">
        supprimer toutes les tâches ( {selectedTodos.size} )
      </button>
    </div>
  );
}

function compteFilter(todos: TodoType[], filter: string) {
  switch (filter) {
    case "Urgente": return todos.filter((item) => item.priority === filter).length

      break;
    case "Moyen": return todos.filter((item) => item.priority === filter).length

      break;
    case "Basse": return todos.filter((item) => item.priority === filter).length

      break;

    default:
      break;
  }
}