"use client"

import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks"
import { cargoFilterSet } from "../../../presentation/employees-slice"
import { Search } from "lucide-react"
import { useEffect, useState } from "react"

export function CargoFilter() {
  const dispatch = useAppDispatch()
  const filterCargo = useAppSelector((state) => state.employees.filters.cargo)
  const [localValue, setLocalValue] = useState(filterCargo)

  useEffect(() => {
    const timeout = setTimeout(() => {
      dispatch(cargoFilterSet(localValue))
    }, 300)
    return () => clearTimeout(timeout)
  }, [localValue, dispatch])

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <input
        type="text"
        placeholder="Buscar por cargo..."
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        className="pl-9 w-[220px]"
      />
    </div>
  )
}
