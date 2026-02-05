"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function Examenes() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      examenes: [
        {
          cargo: "",
          nombres: "",
          audiometria: 0,
          examenMedicoOcupacional: 0,
          glicemia: 0,
          valoracionVisual: 0,
          espirometria: 0,
          perfilLipidico: 0,
          totalUnitario: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "examenes",
  })

  const onSubmit = (data) => {
    console.log("Exámenes:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Exámenes Médicos</h2>
          <p className="seccion-descripcion">Registre los exámenes médicos ocupacionales del personal</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-examenes">
              <thead>
                <tr className="header-titulo">
                  <th colSpan="10" className="titulo-tabla">
                    EXÁMENES
                  </th>
                </tr>
                <tr>
                  <th>Cargo</th>
                  <th>Nombres</th>
                  <th>Audiometría</th>
                  <th>Examen Médico Ocupacional</th>
                  <th>Glicemia</th>
                  <th>Valoración Visual</th>
                  <th>Espirometría</th>
                  <th>Perfil Lipídico</th>
                  <th>Total Unitario</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td>
                      <input {...register(`examenes.${index}.cargo`)} className="input-tabla" placeholder="Cargo" />
                    </td>
                    <td>
                      <input {...register(`examenes.${index}.nombres`)} className="input-tabla" placeholder="Nombres" />
                    </td>
                    <td>
                      <input
                        {...register(`examenes.${index}.audiometria`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`examenes.${index}.examenMedicoOcupacional`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`examenes.${index}.glicemia`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`examenes.${index}.valoracionVisual`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`examenes.${index}.espirometria`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`examenes.${index}.perfilLipidico`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`examenes.${index}.totalUnitario`)}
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
                <tr>
                  <td colSpan="10" className="td-comprobante">
                    <a href="#" className="link-comprobante">
                      VER COMPROBANTE
                    </a>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() =>
                append({
                  cargo: "",
                  nombres: "",
                  audiometria: 0,
                  examenMedicoOcupacional: 0,
                  glicemia: 0,
                  valoracionVisual: 0,
                  espirometria: 0,
                  perfilLipidico: 0,
                  totalUnitario: 0,
                })
              }
              className="btn-agregar"
            >
              + Agregar Empleado
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Exámenes
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
