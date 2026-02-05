"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"


export default function Servicios() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      servicios: [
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
    name: "servicios",
  })

  const onSubmit = (data) => {
    console.log("Servicios:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Servicios</h2>
          <p className="seccion-descripcion">Registre los servicios adicionales requeridos</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-servicios">
              <thead>
                <tr className="header-titulo">
                  <th colSpan="6" className="titulo-tabla">
                    SERVICIOS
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
                        {...register(`servicios.${index}.descripcion`)}
                        className="input-tabla"
                        placeholder="Descripción del servicio"
                      />
                    </td>
                    <td>
                      <select {...register(`servicios.${index}.unidad`)} className="select-tabla">
                        <option value="">Seleccionar</option>
                        <option value="Glb">Global</option>
                        <option value="Hr">Hora</option>
                        <option value="Día">Día</option>
                        <option value="Mes">Mes</option>
                      </select>
                    </td>
                    <td>
                      <input
                        {...register(`servicios.${index}.cantidad`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`servicios.${index}.valorUnitario`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`servicios.${index}.valor`)}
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
              + Agregar Servicio
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Servicios
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
