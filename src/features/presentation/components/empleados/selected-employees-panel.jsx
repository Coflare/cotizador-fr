import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks"
import { employeeDeleted } from "../../../presentation/employees-slice"
import { X, Users } from "lucide-react"

export function SelectedEmployeesPanel() {
  const dispatch = useAppDispatch()
  const selectedIds = useAppSelector((state) => state.employees.selected)
  const employees = useAppSelector((state) => state.employees.list)

  const selectedEmployees = employees.filter((e) => selectedIds.includes(e.id))

  if (selectedEmployees.length === 0) {
    return (
      <div className="border-dashed">
        <div className="py-8 text-center text-muted-foreground">
          <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p className="font-medium">No hay empleados seleccionados</p>
          <p className="text-sm">Seleccione hasta 5 empleados de la tabla</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="pb-3">
        <h3 className="text-lg flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Empleados Seleccionados ({selectedEmployees.length}/5)
        </h3>
      </div>
      <div className="">
        <div className="flex flex-wrap gap-3">
          {selectedEmployees.map((employee) => (
            <div key={employee.id} className="flex items-center gap-3 bg-secondary/50 rounded-lg px-3 py-2 pr-2">
              <div className="h-10 w-10 border border-primary/20">
                {employee.img ? (
                  <img src={employee.img || "/placeholder.svg"} alt={employee.nombres} />
                ) : (
                  <span className="bg-primary/10 text-primary text-sm">
                    {employee.nombres[0]}
                    {employee.apellidos[0]}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm truncate">
                  {employee.nombres} {employee.apellidos}
                </p>
                <p className="text-xs text-muted-foreground">{employee.cedula}</p>
              </div>
              <button
                onClick={() => dispatch(employeeDeleted(employee.id))}
                className="p-1 rounded-full hover:bg-destructive/10 hover:text-destructive transition-colors"
                aria-label="Remover de seleccionados"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
