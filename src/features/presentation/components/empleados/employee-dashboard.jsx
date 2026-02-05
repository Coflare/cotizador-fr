"use client"

import { EmployeeFormModal } from "./employee-form-modal"
import { SelectedEmployeesPanel } from "./selected-employees-panel"
import { EmployeeTable } from "./employee-table"
import { useAppSelector } from "../../../../app/store/hooks"

export function EmployeeDashboard() {
  const employeeCount = useAppSelector((state) => state.employees.selected.length)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Gestión de Empleados</h1>
            <p className="text-sm text-primary-foreground/80">{employeeCount} empleados registrados</p>
          </div>
          <EmployeeFormModal />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Selected Employees Panel */}
        <SelectedEmployeesPanel />

        {/* Employee Table */}
        <EmployeeTable />
      </main>
    </div>
  )
}
