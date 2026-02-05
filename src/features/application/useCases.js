import { fetchEmployees } from "../infrastructure/employees.api";

export const getEmployeesUseCase = async () => {
    return await fetchEmployees();
}

export const isCedulaUnique = (employees, cedula, currentId) => {
  return !employees.some(
    e => e.cedula === cedula && e.id !== currentId
  )
}

export const canSelectEmployee = (selected) => {
  return selected.length < 5
}
