export class TodoModel {

  id: number;
  title: string;
  priority: string;
  completed?: boolean;

  constructor(id: number, title: string, priority: string, completed: boolean = false) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.completed = completed
  }

  static getTodos(): Promise<TodoModel[]> {
    return new Promise((resolve, reject) => {
      const dataLocalStorage = localStorage.getItem("Todos")
      const TodosList = dataLocalStorage ? JSON.parse(dataLocalStorage) : [];
      resolve(TodosList)
    })
  }

  static addTodo(param: TodoModel[]) {
    return new Promise((resolve, reject) => {
      resolve(localStorage.setItem("Todos", JSON.stringify(param)));
    })
  }

}