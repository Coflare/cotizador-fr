"use client"

import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks"
import { currentTableChanged } from "../../../presentation/employees-slice"
import { Database, ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"

export function TableSelector() {
  const dispatch = useAppDispatch()
  const currentTable = useAppSelector((state) => state.employees.currentTable)
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const tables = {
    cenit: "Tabla Cenit",
    ocensa: "Tabla Ocensa",
  }

  return (
    <div className="flex items-center gap-2">
      <Database className="h-4 w-4 text-muted-foreground" />
      <div className={`select ${open ? "select--open" : ""}`} ref={ref}>
        <button type="button" className="select__trigger" onClick={() => setOpen(!open)} style={{ minWidth: "180px" }}>
          {tables[currentTable]}
          <ChevronDown size={16} className="select__icon" />
        </button>
        {open && (
          <div className="select__content">
            {Object.entries(tables).map(([value, label]) => (
              <div
                key={value}
                className={`select__item ${currentTable === value ? "select__item--selected" : ""}`}
                onClick={() => {
                  dispatch(currentTableChanged(value))
                  setOpen(false)
                }}
              >
                {label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
