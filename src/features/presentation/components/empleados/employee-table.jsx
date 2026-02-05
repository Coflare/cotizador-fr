import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks"
import { employeeToggled, employeeDeleted, tableDataUpdated} from "../../../presentation/employees-slice"
import { EmployeeFormModal } from "./employee-form-modal"
import { TableSelector } from "./table-selector"
import { CargoFilter } from "./cargo-filter"
import { Pencil, Trash2, TableIcon } from "lucide-react"
import { useState, useMemo } from "react"

const tipoDocumentoLabels = {
  cedula: "Cédula",
  pasaporte: "Pasaporte",
  otro: "Otro",
}

export function EmployeeTable() {
  const dispatch = useAppDispatch()
  const employees = useAppSelector((state) => state.employees.list)
  const selectedEmployees = useAppSelector((state) => state.employees.selected)
  const currentTable = useAppSelector((state) => state.employees.currentTable)
  const tableData = useAppSelector((state) => state.employees.tableData[state.employees.currentTable])
  const filterCargo = useAppSelector((state) => state.employees.filters.cargo)

  const [editingEmployee, setEditingEmployee] = useState(null)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [employeeToDelete, setEmployeeToDelete] = useState(null)

  const getTableDataForEmployee = (empleadoId) => {
    return tableData.find((t) => t.empleadoId === empleadoId) || { cargo: "", nivelCargo: 1 }
  }

  const filteredEmployees = useMemo(() => {
    if (!filterCargo.trim()) return employees
    return employees.filter((employee) => {
      const data = getTableDataForEmployee(employee.id)
      return data.cargo.toLowerCase().includes(filterCargo.toLowerCase())
    })
  }, [employees, filterCargo, tableData])

  const handleCargoChange = (empleadoId, cargo) => {
    const currentData = getTableDataForEmployee(empleadoId)
    dispatch(tableDataUpdated({ empleadoId, cargo, nivelCargo: currentData.nivelCargo }))
  }

  const handleNivelChange = (empleadoId, nivelCargo) => {
    const currentData = getTableDataForEmployee(empleadoId)
    dispatch(tableDataUpdated({ empleadoId, cargo: currentData.cargo, nivelCargo }))
  }

  const handleEdit = (employee) => {
    setEditingEmployee(employee)
    setEditModalOpen(true)
  }

  const handleDeleteClick = (employee) => {
    setEmployeeToDelete(employee)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (employeeToDelete) {
      dispatch(employeeDeleted(employeeToDelete.id))
    }
    setDeleteDialogOpen(false)
    setEmployeeToDelete(null)
  }

  return (
    <div className="card">
      <div className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="text-lg flex items-center gap-2"
          >
            <h3 className="text-lg">
              <TableIcon className="h-5 w-5 text-primary" />
              Lista de Empleados
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <TableSelector />
              <CargoFilter />
            </div>
          </div>
        </div>
      </div>
      <div className="p-0">
        <div className="overflow-x-auto">
          <table className="table">
            <thead className="bg-muted/50">
              <tr className="bg-muted/50">
                <th className="w-[50px]">
                  <span className="sr-only">Seleccionar</span>
                </th>
                <th className="w-[70px]">RH</th>
                <th>Tipo Doc.</th>
                <th>Cédula</th>
                <th className="w-[60px]">Foto</th>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th className="w-[70px]">
                  Edad
                </th>
                <th className="bg-primary/5">Cargo ({currentTable === "cenit" ? "Cenit" : "Ocensa"})</th>
                <th className="bg-primary/5 w-[80px]">
                  Nivel
                </th>
                <th className="w-[100px] text-right">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="">
              {filteredEmployees.length === 0 ? (
                <tr className="">
                  <td colSpan={11} className="h-24 text-center text-muted-foreground">
                    {employees.length === 0
                      ? "No hay empleados registrados. Cree uno nuevo para comenzar."
                      : "No se encontraron empleados con ese cargo."}
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((employee) => {
                  const tableInfo = getTableDataForEmployee(employee.id)
                  const isSelected = selectedEmployees.includes(employee.id)
                  const isDisabled = !isSelected && selectedEmployees.length >= 5

                  return (
                    <tr key={employee.id} className={isSelected ? "bg-primary/5" : undefined}>
                      <td>
                        <label className="checkbox">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            disabled={isDisabled}
                            onChange={() => dispatch(employeeToggled(employee.id))}
                            aria-label={`Seleccionar ${employee.nombres} ${employee.apellidos}`}
                          />
                        </label>
                      </td>
                      <td className="font-medium">{employee.rh}</td>
                      <td>{tipoDocumentoLabels[employee.tipoDocumento]}</td>
                      <td className="font-mono text-sm">{employee.cedula}</td>
                      <td>
                        <div className="h-10 w-10">
                          {employee.img ? (
                            <img
                              src={employee.img || "/placeholder.svg"}
                              alt={employee.nombres}
                              className="avatar__image"
                            />
                          ) : (
                            <span className="bg-primary/10 text-primary text-xs">
                              {employee.nombres[0]}
                              {employee.apellidos[0]}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>{employee.nombres}</td>
                      <td>{employee.apellidos}</td>
                      <td className="text-center">{employee.edad}</td>
                      <td className="bg-primary/5">
                        <input
                          value={tableInfo.cargo}
                          onChange={(e) => handleCargoChange(employee.id, e.target.value)}
                          placeholder="Cargo..."
                          className="h-8 text-sm"
                        />
                      </td>
                      <td className="bg-primary/5">
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={tableInfo.nivelCargo}
                          onChange={(e) => handleNivelChange(employee.id, Number.parseInt(e.target.value) || 1)}
                          className="h-8 w-16 text-sm text-center"
                          style={{ width: "4rem", textAlign: "center" }}
                        />
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          <button
                            className="h-8 w-8"
                            onClick={() => handleEdit(employee)}
                            aria-label="Editar empleado"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleDeleteClick(employee)}
                            aria-label="Eliminar empleado"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingEmployee && (
        <EmployeeFormModal
          initialData={editingEmployee}
          isOpen={editModalOpen}
          onOpenChange={(open) => {
            setEditModalOpen(open)
            if (!open) setEditingEmployee(null)
          }}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deleteDialogOpen && (
        <div onClick={() => setDeleteDialogOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: "24rem" }}>
            <div className="">
              <div className="font-medium">
                <h3 className="font-medium">
                  ¿Eliminar empleado?
                </h3>
                <p>
                  Esta acción no se puede deshacer. Se eliminará permanentemente a{" "}
                  <strong>
                    {employeeToDelete?.nombres} {employeeToDelete?.apellidos}
                  </strong>{" "}
                  del sistema.
                </p>
                <div className="">
                  <button className="bg-destructive text-destructive-foreground hover:bg-destructive/90bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => setDeleteDialogOpen(false)}>
                    Cancelar
                  </button>
                  <button className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={confirmDelete}>
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
