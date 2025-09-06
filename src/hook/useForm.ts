export default function useForm() {

  const GetTodos = localStorage.getItem("Todos");
  const TodosList = GetTodos ? JSON.parse(GetTodos) : [];


  return {
    TodosList
  };
}