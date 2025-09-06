export type Priority = "urgente" | "moyen" | "basse";
export type TodoType = {
  id: number;
  title: string;
  priority: Priority;
  completed: boolean;
}