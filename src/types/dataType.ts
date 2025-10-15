export type Priority = "Urgente" | "Moyen" | "Basse";

export type TodoType = {
  id: number;
  title: string;
  priority: Priority;
  completed?: boolean;
}