import { useState } from "react";

export default function useFilter() {
  const [filter, setFilter] = useState<string>('on')

  const handleFilter = (item: string) => {
    setFilter(item)
  }

  return {
    handleFilter,
    filter,
  };
}