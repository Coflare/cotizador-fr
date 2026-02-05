"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function Admon() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      personal: [
        {
          cargo: "",
          valorDiario: 0,
          diasLaborados: 0,
          pension16: 0,
          salud125: 0,
          ccfIcbf4: 0,
          riesgo6960: 0,
          totalParafiscales: 0,
          bonoAlimentacion: 0,
          bonoTransporte: 0,
          auxSinIncidencia: 0,
          total: 0,
          base: 0,
          cesantias: 0,
          intCesantias: 0,
          vacaciones: 0,
          prima: 0,
          totalLiquidacion: 0,
          totalFinal: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "personal",
  })

  const onSubmit = (data) => {
    console.log("Administración:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Administración</h2>
          <p className="seccion-descripcion">Gestione los costos del personal administrativo</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-admin">
              <thead>
                <tr className="header-grupo">
                  <th colSpan="3" className="grupo-header">
                    Personal Administrativo
                  </th>
                  <th colSpan="5" className="grupo-header grupo-parafiscales">
                    Parafiscales
                  </th>
                  <th colSpan="4" className="grupo-header grupo-nomina">
                    Nómina
                  </th>
                  <th colSpan="6" className="grupo-header grupo-liquidacion">
                    Liquidación
                  </th>
                  <th></th>
                </tr>
                <tr>
                  <th>Cargo</th>
                  <th>Valor Diario</th>
                  <th>Días Laborados</th>
                  <th>Pensión 16%</th>
                  <th>Salud 12.5%</th>
                  <th>CCF-ICBF 4%</th>
                  <th>Riesgo 6.960%</th>
                  <th>Total Parafiscales</th>
                  <th>Bono Alimentación</th>
                  <th>Bono Transporte</th>
                  <th>Aux Sin Incidencia</th>
                  <th>Total</th>
                  <th>Base</th>
                  <th>Cesantías</th>
                  <th>Int / Cesantías</th>
                  <th>Vacaciones</th>
                  <th>Prima</th>
                  <th>Total Liquidación</th>
                  <th>Total</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td>
                      <input {...register(`personal.${index}.cargo`)} className="input-tabla" placeholder="Cargo" />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.valorDiario`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.diasLaborados`)}
                        type="number"
                        className="input-tabla input-numero"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.pension16`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.salud125`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.ccfIcbf4`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.riesgo6960`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`personal.${index}.totalParafiscales`)}
                        type="number"
                        className="input-tabla input-total"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.bonoAlimentacion`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.bonoTransporte`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.auxSinIncidencia`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`personal.${index}.total`)}
                        type="number"
                        className="input-tabla input-total"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.base`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.cesantias`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.intCesantias`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.vacaciones`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`personal.${index}.prima`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`personal.${index}.totalLiquidacion`)}
                        type="number"
                        className="input-tabla input-total"
                        readOnly
                      />
                    </td>
                    <td className="td-total-final">
                      <input
                        {...register(`personal.${index}.totalFinal`)}
                        type="number"
                        className="input-tabla input-total-final"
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
                  <td colSpan="18" className="td-label-total">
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
                  cargo: "",
                  valorDiario: 0,
                  diasLaborados: 0,
                  pension16: 0,
                  salud125: 0,
                  ccfIcbf4: 0,
                  riesgo6960: 0,
                  totalParafiscales: 0,
                  bonoAlimentacion: 0,
                  bonoTransporte: 0,
                  auxSinIncidencia: 0,
                  total: 0,
                  base: 0,
                  cesantias: 0,
                  intCesantias: 0,
                  vacaciones: 0,
                  prima: 0,
                  totalLiquidacion: 0,
                  totalFinal: 0,
                })
              }
              className="btn-agregar"
            >
              + Agregar Personal
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Administración
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
