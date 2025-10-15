import { TodoModel } from "@/model/todoModel";

export function formatPriority(param: string) {
  switch (param) {
    case "Urgente": return "badge-error"

      break;
    case "Moyen": return "badge-warning"

      break;
    case "Basse": return "badge-success"

      break;
    default:
      return ""
      break;
  }
}

export function compteFilter(todos: TodoModel[], filter: string) {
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