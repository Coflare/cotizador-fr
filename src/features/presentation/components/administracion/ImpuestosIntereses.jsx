"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"


export default function ImpuestosIntereses() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      impuestos: [
        {
          descripcion: "",
          porcentaje: 0,
          baseCalculo: 0,
          valor: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "impuestos",
  })

  const onSubmit = (data) => {
    console.log("Impuestos e Intereses:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Impuestos e Intereses</h2>
          <p className="seccion-descripcion">Configure los impuestos e intereses aplicables</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-impuestos">
              <thead>
                <tr className="header-titulo">
                  <th colSpan="5" className="titulo-tabla">
                    IMPUESTOS E INTERESES
                  </th>
                </tr>
                <tr>
                  <th>Descripción</th>
                  <th>Porcentaje %</th>
                  <th>Base de Cálculo</th>
                  <th>Valor</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td>
                      <input
                        {...register(`impuestos.${index}.descripcion`)}
                        className="input-tabla"
                        placeholder="Ej: IVA, Retención"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`impuestos.${index}.porcentaje`)}
                        type="number"
                        step="0.01"
                        className="input-tabla input-porcentaje"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`impuestos.${index}.baseCalculo`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`impuestos.${index}.valor`)}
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
              onClick={() => append({ descripcion: "", porcentaje: 0, baseCalculo: 0, valor: 0 })}
              className="btn-agregar"
            >
              + Agregar Impuesto
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Impuestos
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
