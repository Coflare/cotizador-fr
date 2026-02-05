"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function Equipos() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      equipos: [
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
    name: "equipos",
  })

  const onSubmit = (data) => {
    console.log("Equipos:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Equipos</h2>
          <p className="seccion-descripcion">Registre los equipos necesarios para la operación</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-equipos">
              <thead>
                <tr className="header-titulo">
                  <th colSpan="5" className="titulo-tabla">
                    EQUIPOS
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
                        {...register(`equipos.${index}.tipo`)}
                        className="input-tabla"
                        placeholder="Ej: Máquina martillo, Explosímetro"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`equipos.${index}.valorDia`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`equipos.${index}.cantidad`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`equipos.${index}.valor`)}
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
              + Agregar Equipo
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Equipos
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
