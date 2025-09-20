import { useTodosContext } from "@/context/todos";
import { formatPriority } from "@/libs/helpers";
import { TodoModel } from "@/model/todoModel";
import { TodoType } from "@/types/dataType";
import { Trash } from "lucide-react";

type cardTodoProps = {
  todo: TodoType;
  isSelected: boolean;
  onToggleSelect: (id: number) => void
}

export default function CardTodo({ todo, onToggleSelect, isSelected }: cardTodoProps) {

  const { todos, setTodos } = useTodosContext()
  // const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set([]))

  /**
   * fontion qui suprime un todo
   * @param idParam 
   */
  const deleteTodo = async (idParam: number) => {
    const newTodos = todos.filter((todo) => todo.id != idParam)
    setTodos(newTodos)
    await TodoModel.addTodo(newTodos)
  }





  return (
    <li className="p-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <input checked={isSelected} onChange={() => onToggleSelect(todo.id)} type="checkbox" className="checkbox checkbox-sm checkbox-primary" />
          <span className="text-md font-bold" >
            <span>{todo.title}</span>
          </span>
          <span className={`badge badge-sm badge-soft ${formatPriority(todo.priority)} `}>
            {todo.priority}
          </span>
        </div>
        <button onClick={() => deleteTodo(todo.id)} className="btn btn-sm btn-error btn-soft">
          <Trash className="w-4 h-4" />
        </button>
      </div>
    </li>

  );
}