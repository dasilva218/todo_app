'use client'
import { useTodosContext } from "@/context/todos";
import { compteFilter } from "@/libs/helpers";
import { Priority } from "@/types/dataType";

export default function BtnFilter() {
  const Filter: Priority[] = ["Urgente", "Moyen", "Basse"];
  const { todos, handleFilter } = useTodosContext()

  return (
    <div className="filter flex justify-center-safe flex-1 md:block ">
      <input onChange={(e) => handleFilter(e.target.value)} className="btn filter-reset" type="radio" name="metaframeworks" aria-label={"All"} />
      {
        Filter.map((btn) => <input key={btn} onChange={() => handleFilter(btn)} className="btn" type="radio" name="metaframeworks" aria-label={`${btn} ( ${compteFilter(todos, btn)} )  `} />)
      }
    </div>
  );
}