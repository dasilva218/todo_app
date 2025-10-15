import { useTodosContext } from "@/context/todos";
import { formatPriority } from "@/libs/helpers";
import { TodoModel } from "@/model/todoModel";
import { Trash2 } from "lucide-react";

type todoProps = {
  todo: TodoModel
}

export default function LiTodo({ todo }: todoProps) {
  const { selectAllTask, todos, setTodos } = useTodosContext()

  const deleteTask = async (id: number) => {
    const newTodos = todos.filter((todo) => todo.id != id)
    setTodos(newTodos)
    await TodoModel.addTodo(newTodos)
  }

  return (
    <li className="p-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <input onChange={() => selectAllTask(todo.id)}
            type="checkbox" className="checkbox checkbox-sm checkbox-primary" />
          <span className="text-md font-bold" >
            <span>{todo.title}</span>
          </span>
          <span className={`badge badge-sm badge-soft ${formatPriority(todo.priority)} `}>
            {todo.priority}
          </span>
        </div>
        <button onClick={() => deleteTask(todo.id)} className="btn btn-sm btn-error btn-soft">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </li>
  );
}