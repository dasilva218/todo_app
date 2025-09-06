'use client';
import useForm from "@/hook/useForm";
import { Priority, TodoType } from "@/types/dataType";
import { useEffect, useState } from "react";

function Form() {
  const { TodosList } = useForm();
  // state
  const [NewTodo, setNewTodo] = useState<string>("");
  const [Priority, setPriority] = useState<Priority>("urgente");
  const [Todos, setTodos] = useState<TodoType[]>(TodosList);
  const Option: Priority[] = ["urgente", "moyen", "basse"];
  // action
  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(Todos));
  }, [Todos]);
  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTodo(e.target.value);
    // console.log(NewTodo);
  }
  const HandleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPriority(e.target.value as Priority);
    // console.log(Priority);
  }
  const AddNewTodo = () => {
    if (NewTodo === "") {
      return
    }
    const AddNewTodo = {
      id: Math.floor(Math.random() * 1000),
      title: NewTodo.trim(),
      priority: Priority,
      completed: false
    }
    const NewTableTodos = [...Todos, AddNewTodo];
    setTodos(NewTableTodos);
    setNewTodo("");
    setPriority("urgente");
  }
  // vue
  return (
    <div className="flex gap-4">
      <input value={NewTodo} onChange={HandleChange} type="text" placeholder="Ajouter une tâche..." className="input w-full" />
      <select value={Priority} onChange={HandleSelect} defaultValue="choisir une priorité" className="select w-full">
        <option disabled={true}>choisir une priorité</option>
        {Option.map((option) => <option key={option}>{option}</option>)}
      </select>
      <button onClick={AddNewTodo} className="btn btn-soft rounded btn-primary">Ajouter</button>
    </div>
  );
}

export default Form;