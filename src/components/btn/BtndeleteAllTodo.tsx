"use client"
import { useTodosContext } from "@/context/todos";
import { TodoModel } from "@/model/todoModel";

export default function BtndeleteAllTodo() {

  const { tasksSelect, setTasksSelect, todos, setTodos } = useTodosContext()

  const deleteAllTodos = async () => {
    const todoDeleted = todos.filter((todo) => {
      if (tasksSelect.has(todo.id)) {
        return false
      } else { return true }
    })
    setTodos(todoDeleted)
    setTasksSelect(new Set())
    await TodoModel.addTodo(todoDeleted)

  }

  return (
    <button onClick={deleteAllTodos} disabled={tasksSelect.size === 0} className="btn btn-primary rounded-md">
      {`supprimer toutes les tâches ( ${tasksSelect.size} ) `}
    </button>
  );
}