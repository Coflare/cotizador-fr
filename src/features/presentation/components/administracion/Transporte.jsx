"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function Transporte() {
  const { register, control, handleSubmit, watch } = useForm({
    defaultValues: {
      transportes: [
        {
          tipo: "",
          valorDia: 0,
          cantidad: 0,
          valor: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "transportes",
  })

  const onSubmit = (data) => {
    console.log("Transporte:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Transporte</h2>
          <p className="seccion-descripcion">Registre los costos de transporte para la cotización</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-transporte">
              <thead>
                <tr className="header-titulo">
                  <th colSpan="5" className="titulo-tabla">
                    TRANSPORTE
                  </th>
                </tr>
                <tr>
                  <th>Tipo</th>
                  <th>Valor Día</th>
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
                        {...register(`transportes.${index}.tipo`)}
                        className="input-tabla"
                        placeholder="Ej: Camioneta, Bus, etc."
                      />
                    </td>
                    <td>
                      <input
                        {...register(`transportes.${index}.valorDia`)}
                        type="number"
                        className="input-tabla input-moneda"
                        placeholder="$0"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`transportes.${index}.cantidad`)}
                        type="number"
                        className="input-tabla input-cantidad"
                        placeholder="0"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`transportes.${index}.valor`)}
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
              onClick={() =>
                append({
                  tipo: "",
                  valorDia: 0,
                  cantidad: 0,
                  valor: 0,
                })
              }
              className="btn-agregar"
            >
              + Agregar Transporte
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Transporte
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
