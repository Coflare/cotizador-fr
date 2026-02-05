// features/employees/presentation/employees.slice.js
import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  list: [],
  selected: [],
  currentTable: "cenit",
  tableData: {
    cenit: [],
    ocensa: [],
  },
  filters: {
    cargo: "",
    tipoDocumento: "todos",
  },
}

const employeesSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    employeeAdded: (state, action) => {
      const employee = action.payload

      state.list.push(employee)

      Object.keys(state.tableData).forEach((key) => {
        state.tableData[key].push({
          empleadoId: employee.id,
          cargo: "",
          nivelCargo: 1,
        })
      })
    },

    employeeUpdated: (state, action) => {
      const index = state.list.findIndex(e => e.id === action.payload.id)
      if (index !== -1) {
        state.list[index] = action.payload
      }
    },

    employeeDeleted: (state, action) => {
      const id = action.payload
      state.list = state.list.filter(e => e.id !== id)
      state.selected = state.selected.filter(eid => eid !== id)

      Object.keys(state.tableData).forEach((key) => {
        state.tableData[key] = state.tableData[key].filter(t => t.empleadoId !== id)
      })
    },

    employeeToggled: (state, action) => {
      const id = action.payload
      const exists = state.selected.includes(id)

      if (!exists && state.selected.length < 5) {
        state.selected.push(id)
      } else if (exists) {
        state.selected = state.selected.filter(eid => eid !== id)
      }
    },

    currentTableChanged: (state, action) => {
      state.currentTable = action.payload
    },

    tableDataUpdated: (state, action) => {
      const table = state.tableData[state.currentTable]
      const index = table.findIndex(t => t.empleadoId === action.payload.empleadoId)
      if (index !== -1) {
        table[index] = action.payload
      }
    },

    cargoFilterSet: (state, action) => {
      state.filters.cargo = action.payload
    },

    tipoDocumentoFilterSet: (state, action) => {
      state.filters.tipoDocumento = action.payload
    },
  },
})

export const {
  employeeAdded,
  employeeUpdated,
  employeeDeleted,
  employeeToggled,
  currentTableChanged,
  tableDataUpdated,
  cargoFilterSet,
  tipoDocumentoFilterSet,
} = employeesSlice.actions

export default employeesSlice.reducer
