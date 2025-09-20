import { TodoType } from "@/types/dataType";

export class TodoModel {
  static getTodos() {
    const GetTodos = localStorage.getItem("Todos");
    const TodosList: TodoType[] | [] = GetTodos ? JSON.parse(GetTodos) : [];
    return TodosList
  }

  static addTodo(param: TodoType[]) {
    return new Promise((resolve, reject) => {
      resolve(localStorage.setItem("Todos", JSON.stringify(param)));
    })
  }

}