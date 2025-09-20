"use client"

import { useTodosContext } from "@/context/todos";
import { TodoModel } from "@/model/todoModel";
import { Priority } from "@/types/dataType";
import { useState } from "react";

export default function Form() {
  const { todos, setTodos } = useTodosContext()
  const [NewTodo, setNewTodo] = useState<string>("");
  const [Priority, setPriority] = useState<Priority>("Urgente");
  const placeholder: string = "Ajouter une tâche..."
  const Options: Priority[] = ["Urgente", "Moyen", "Basse"];

  const handleSubmit = async () => {
    const AddNewTodo = {
      id: Math.floor(Math.random() * 1000),
      title: NewTodo.trim(),
      priority: Priority,
      completed: false
    }
    const newTableTodos = [...todos, AddNewTodo]
    setTodos(newTableTodos);
    setNewTodo("");
    setPriority("Urgente");
    await TodoModel.addTodo(newTableTodos)
  }


  return (
    <section className="flex flex-col gap-2 md:flex-row justify-evenly ">
      <input value={NewTodo} onChange={(e) => setNewTodo(e.target.value)} type={`text`} placeholder={`${placeholder}`} className=" input " />
      <select onChange={(e) => setPriority(e.target.value as Priority)} defaultValue={`choisir une priorité`} className="select" >
        <option disabled={true}>choisir une priorité</option>
        {Options.map((option) => <option key={option}>{option}</option>)}
      </select>
      <button onClick={handleSubmit} className="btn btn-soft rounded btn-primary" >Ajouter une tâche</button>
    </section>
  );
}