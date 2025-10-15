'use client'
import { useTodosContext } from "@/context/todos";
import { TodoModel } from "@/model/todoModel";
import { Priority } from "@/types/dataType";
import { ChangeEvent, useState } from "react";

export default function Form() {
  const { todos, setTodos } = useTodosContext()
  const [task, setTask] = useState<string>('')
  const [error, setError] = useState(false)
  const [priority, setPriority] = useState<Priority>('Basse')
  const Options: Array<Priority> = ["Urgente", "Moyen", "Basse"];

  const handleChangeTask = (e: ChangeEvent<HTMLInputElement>) => {
    setTask(e.target.value)
    // const isValidRegex = /^[A-Za-z]+$/.test(task.trim())
    // if (!isValidRegex) {
    //   setError(true)
    // } else { setError(false) }
  }

  const onSubmit = async () => {
    const newTask = new TodoModel(Math.floor(Math.random() * 1000), task.trim(), priority, false)
    setTodos([...todos, newTask]);
    await TodoModel.addTodo([...todos, newTask])
    setTask('')
  }

  return (
    <section className="flex flex-col gap-2 lg:flex-row " >
      <input value={task} onChange={handleChangeTask} type="text" placeholder="Entrer une tâche..." className="input w-full" />
      <select onChange={(e) => setPriority(e.target.value as Priority)} defaultValue={`choisir une priorité`} className="select w-full lg:w-[40%]" >
        <option disabled={true}>choisir une priorité</option>
        {Options.map((option) => <option key={option} > {option} </option>)}
      </select>
      <p>   {error && <span className=" badge badge-error " >"Les valeurs numériques ne sont pas requis"</span>} </p>
      <button onClick={onSubmit} disabled={task === ''} className="btn btn-soft rounded btn-primary" >Ajouter une tâche</button>
    </section>
  );
}