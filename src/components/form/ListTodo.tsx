'use client'
import useForm from "@/hook/useForm";
import { TodoType } from "@/types/dataType";
import { Trash } from "lucide-react";
import { useState } from "react";

function ListTodo() {
  // state
  const { TodosList } = useForm();
  const [Todos, setTodos] = useState<TodoType[]>(TodosList);
  console.log(Todos);

  // render
  return (
    <div className="h-fit flex-1 space-y-2 ">
      <BtnFilter />
      {Todos.length === 0 ? <p className="text-center">Aucune tâche</p> : <TableList Todos={Todos} />}
    </div>
  );
}

export default ListTodo;


function BtnFilter() {
  const Filter = ["Tous", "Urgente", "Moyen", "Basse"];
  return (
    <div className="filter">
      <input className="btn filter-reset" type="radio" name="metaframeworks" aria-label="All" />
      {Filter.map((filter) => <input key={filter} className="btn" type="radio" name="metaframeworks" aria-label={filter} />)}
    </div>
  )
}


function TableList({ Todos }: { Todos: TodoType[] }) {
  return (
    <ul className="divide-y divide-primary/20">
      {Todos.map((todo) => <li className="p-3" key={todo.id}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <input type="checkbox" className="checkbox checkbox-sm checkbox-primary" />
            <span className="text-md font-bold" >
              <span>{todo.title}</span>
            </span>
            <span className={`badge badge-sm badge-soft ${todo.priority === "urgente" ? "badge-error" : todo.priority === "moyen" ? "badge-warning" : "badge-success"}`}>
              {todo.priority}
            </span>
          </div>
          <button className="btn btn-sm btn-error btn-soft">
            <Trash className="w-4 h-4" />
          </button>
        </div>
      </li>)}
    </ul>
  )
}