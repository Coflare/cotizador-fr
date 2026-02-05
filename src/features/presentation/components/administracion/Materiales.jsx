"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function Materiales() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      materiales: [
        {
          descripcion: "",
          unidad: "",
          cantidad: 0,
          valorUnitario: 0,
          valor: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "materiales",
  })

  const onSubmit = (data) => {
    console.log("Materiales:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Materiales</h2>
          <p className="seccion-descripcion">Registre los materiales necesarios para el proyecto</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-materiales">
              <thead>
                <tr className="header-titulo">
                  <th colSpan="6" className="titulo-tabla">
                    MATERIALES
                  </th>
                </tr>
                <tr>
                  <th>Descripción</th>
                  <th>Unidad</th>
                  <th>Cantidad</th>
                  <th>Valor Unitario</th>
                  <th>Valor</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td>
                      <input
                        {...register(`materiales.${index}.descripcion`)}
                        className="input-tabla"
                        placeholder="Descripción"
                      />
                    </td>
                    <td>
                      <select {...register(`materiales.${index}.unidad`)} className="select-tabla">
                        <option value="">Seleccionar</option>
                        <option value="Und">Und</option>
                        <option value="Kg">Kg</option>
                        <option value="Mt">Mt</option>
                        <option value="Glb">Glb</option>
                        <option value="Lt">Lt</option>
                      </select>
                    </td>
                    <td>
                      <input
                        {...register(`materiales.${index}.cantidad`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`materiales.${index}.valorUnitario`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`materiales.${index}.valor`)}
                        type="number"
                        className="input-tabla input-total"
                        readOnly
                      />
                    </td>
                    <td>
                      <button type="button" onClick={() => remove(index)} className="btn-eliminar">
                        X
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="fila-total">
                  <td colSpan="4" className="td-label-total">
                    TOTAL
                  </td>
                  <td className="td-total-general">$0</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => append({ descripcion: "", unidad: "", cantidad: 0, valorUnitario: 0, valor: 0 })}
              className="btn-agregar"
            >
              + Agregar Material
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Materiales
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
