"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function Certificaciones() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      certificaciones: [
        {
          cargo: "",
          espacioConfinado: 0,
          valorEspacioConfinado: 0,
          alturas: 0,
          supervisorConfinado: 0,
          coordinadorAlturas: 0,
          supervisorConfinadoValor: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "certificaciones",
  })

  const onSubmit = (data) => {
    console.log("Certificaciones:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Certificaciones</h2>
          <p className="seccion-descripcion">Registre las certificaciones requeridas por el personal</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-certificaciones">
              <thead>
                <tr className="header-titulo">
                  <th colSpan="8" className="titulo-tabla">
                    CERTIFICACIONES
                  </th>
                </tr>
                <tr>
                  <th>Cargo</th>
                  <th>Espacio Confinado</th>
                  <th>Valor</th>
                  <th>Alturas</th>
                  <th>Supervisor Confinado</th>
                  <th>Coordinador de Alturas</th>
                  <th>Supervisor Confinado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td>
                      <input
                        {...register(`certificaciones.${index}.cargo`)}
                        className="input-tabla"
                        placeholder="Cargo"
                      />
                    </td>
                    <td>
                      <select {...register(`certificaciones.${index}.espacioConfinado`)} className="select-tabla">
                        <option value={0}>No</option>
                        <option value={1}>Sí</option>
                      </select>
                    </td>
                    <td>
                      <input
                        {...register(`certificaciones.${index}.valorEspacioConfinado`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <select {...register(`certificaciones.${index}.alturas`)} className="select-tabla">
                        <option value={0}>No</option>
                        <option value={1}>Sí</option>
                      </select>
                    </td>
                    <td>
                      <input
                        {...register(`certificaciones.${index}.supervisorConfinado`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`certificaciones.${index}.coordinadorAlturas`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`certificaciones.${index}.supervisorConfinadoValor`)}
                        type="number"
                        className="input-tabla input-moneda"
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
            </table>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() =>
                append({
                  cargo: "",
                  espacioConfinado: 0,
                  valorEspacioConfinado: 0,
                  alturas: 0,
                  supervisorConfinado: 0,
                  coordinadorAlturas: 0,
                  supervisorConfinadoValor: 0,
                })
              }
              className="btn-agregar"
            >
              + Agregar Certificación
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Certificaciones
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
