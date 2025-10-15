import { useState } from "react"

export default function useTasksSelect() {
  const [tasksSelect, setTasksSelect] = useState<Set<number>>(new Set([]))


  const selectAllTask = (id: number) => {
    const newSelected = new Set(tasksSelect)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setTasksSelect(newSelected)
  }

  return {
    tasksSelect,
    selectAllTask,
    setTasksSelect
  }
}