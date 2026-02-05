"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function Alimentacion() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      items: [
        {
          descripcion: "",
          valorUnitario: 0,
          cantidad: 0,
          valor: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  })

  const onSubmit = (data) => {
    console.log("Alimentación:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Alimentación</h2>
          <p className="seccion-descripcion">Registre los costos de alimentación del personal</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-alimentacion">
              <thead>
                <tr className="header-titulo">
                  <th colSpan="5" className="titulo-tabla">
                    ALIMENTACIÓN
                  </th>
                </tr>
                <tr>
                  <th>Descripción</th>
                  <th>Valor Unitario</th>
                  <th>Cantidad</th>
                  <th>Valor</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td>
                      <input
                        {...register(`items.${index}.descripcion`)}
                        className="input-tabla"
                        placeholder="Descripción"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`items.${index}.valorUnitario`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`items.${index}.cantidad`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`items.${index}.valor`)}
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
                  <td colSpan="3" className="td-label-total">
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
              onClick={() => append({ descripcion: "", valorUnitario: 0, cantidad: 0, valor: 0 })}
              className="btn-agregar"
            >
              + Agregar Item
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Alimentación
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
