"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



function Cronograma() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      empleados: [{ cargo: "", dias: Array(31).fill(false) }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "empleados",
  })

  const onSubmit = (data) => {
    console.log("Cronograma:", data)
  }

  const diasDelMes = Array.from({ length: 31 }, (_, i) => i + 1)

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Cronograma de Días y Turnos Laborados</h2>
          <p className="seccion-descripcion">Registre los días laborados por cada empleado</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-cronograma">
              <thead>
                <tr>
                  <th className="th-cargo">Cargo</th>
                  {diasDelMes.map((dia) => (
                    <th key={dia} className="th-dia">
                      {dia}
                    </th>
                  ))}
                  <th className="th-acciones">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td>
                      <input
                        {...register(`empleados.${index}.cargo`)}
                        className="input-cargo"
                        placeholder="Nombre del cargo"
                      />
                    </td>
                    {diasDelMes.map((dia) => (
                      <td key={dia} className="td-checkbox">
                        <input
                          type="checkbox"
                          {...register(`empleados.${index}.dias.${dia - 1}`)}
                          className="checkbox-dia"
                        />
                      </td>
                    ))}
                    <td>
                      <button type="button" onClick={() => remove(index)} className="btn-eliminar">
                        X
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => append({ cargo: "", dias: Array(31).fill(false) })}
              className="btn-agregar"
            >
              + Agregar Empleado
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Cronograma
            </button>
          </div>
        </form>
      </div>      
    </Marco>
  )
}

export default Cronograma