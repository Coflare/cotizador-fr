import { configureStore } from "@reduxjs/toolkit"
import employeesReducer from "../../features/presentation/employees-slice"

export const store = configureStore({
  reducer: {
    employees: employeesReducer,
  },
})
