"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function SeguridadSocialNomina() {
  const { register, control, handleSubmit, watch } = useForm({
    defaultValues: {
      empleados: [
        {
          cargo: "",
          valorDiario: 0,
          nivelTablaSalarial: "",
          diasLaborados: 0,
          pension12: 0,
          salud85: 0,
          ccfIcbf4: 0,
          riesgo6960: 0,
          totalParaFiscales: 0,
          bonoAlimentacion: 0,
          bonoTransporte: 0,
          auxSinIncidencia: 0,
          totalNomina: 0,
          salarioBase: 0,
          cesantias: 0,
          interesesCesantias: 0,
          vacaciones: 0,
          prima: 0,
          totalLiquidacion: 0,
          total: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "empleados",
  })

  const onSubmit = (data) => {
    console.log("Seguridad Social y Nómina:", data)
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Seguridad Social y Nómina</h2>
          <p className="seccion-descripcion">Gestione la información de seguridad social y nómina del personal</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-nomina">
              <thead>
                <tr className="header-grupo">
                  <th colSpan="4" className="grupo-header"></th>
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
                  <th>Nivel Tabla Salarial</th>
                  <th>Días Laborados</th>
                  <th>Pensión 12%</th>
                  <th>Salud 8.5%</th>
                  <th>CCF-ICBF 4%</th>
                  <th>Riesgo 6.960%</th>
                  <th>Total Parafiscales</th>
                  <th>Bono Alimentación</th>
                  <th>Bono Transporte</th>
                  <th>Aux Sin Incidencia</th>
                  <th>Total Nómina</th>
                  <th>Salario Base</th>
                  <th>Cesantías</th>
                  <th>Int. Cesantías</th>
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
                      <input {...register(`empleados.${index}.cargo`)} placeholder="Cargo" className="input-tabla" />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.valorDiario`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input {...register(`empleados.${index}.nivelTablaSalarial`)} className="input-tabla" />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.diasLaborados`)}
                        type="number"
                        className="input-tabla input-numero"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.pension12`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.salud85`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.ccfIcbf4`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.riesgo6960`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`empleados.${index}.totalParaFiscales`)}
                        type="number"
                        className="input-tabla input-total"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.bonoAlimentacion`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.bonoTransporte`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.auxSinIncidencia`)}
                        type="number"
                        className="input-tabla input-moneda"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`empleados.${index}.totalNomina`)}
                        type="number"
                        className="input-tabla input-total"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.salarioBase`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.cesantias`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.interesesCesantias`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.vacaciones`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.prima`)}
                        type="number"
                        className="input-tabla input-moneda"
                        readOnly
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`empleados.${index}.totalLiquidacion`)}
                        type="number"
                        className="input-tabla input-total"
                        readOnly
                      />
                    </td>
                    <td className="td-total-final">
                      <input
                        {...register(`empleados.${index}.total`)}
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
                  <td colSpan="19" className="td-label-total">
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
                  nivelTablaSalarial: "",
                  diasLaborados: 0,
                  pension12: 0,
                  salud85: 0,
                  ccfIcbf4: 0,
                  riesgo6960: 0,
                  totalParaFiscales: 0,
                  bonoAlimentacion: 0,
                  bonoTransporte: 0,
                  auxSinIncidencia: 0,
                  totalNomina: 0,
                  salarioBase: 0,
                  cesantias: 0,
                  interesesCesantias: 0,
                  vacaciones: 0,
                  prima: 0,
                  totalLiquidacion: 0,
                  total: 0,
                })
              }
              className="btn-agregar"
            >
              + Agregar Empleado
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Nómina
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
