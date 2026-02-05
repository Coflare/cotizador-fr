"use client"

import { useForm, useFieldArray } from "react-hook-form"
import Marco from "../../../../app/layout/Marco"



export default function Dotacion() {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      empleados: [
        {
          cargo: "",
          nombres: "",
          casco: 0,
          valorUnitarioCasco: 22000,
          tapaoIdoInsercion: 0,
          tapaoIdoCopa: 0,
          overol: 0,
          gafasClaras: 0,
          gafasOscuras: 0,
          botaIndustrialSoldadorTubero: 0,
          botaIndustrialOperativa: 0,
          botaIndustrialAdministrativa: 0,
          botaCaucho: 0,
          guantesSoldadorAmarillo: 0,
          guanteVaqueta: 0,
          guantesPresicion: 0,
          guanteNitrilo: 0,
          petoMangas: 0,
          impermeable: 0,
          mascarillaFiltros: 0,
          portaCarnet: 0,
          camisaJean: 0,
          pantalonJean: 0,
          trajeTyvek: 0,
          valorOperario: 0,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "empleados",
  })

  const onSubmit = (data) => {
    console.log("Dotación:", data)
  }

  // Valores unitarios de EPP
  const valoresEPP = {
    casco: 22000,
    tapaoIdoInsercion: 1000,
    tapaoIdoCopa: 30000,
    overol: 230000,
    gafasClaras: 5000,
    gafasOscuras: 5000,
    botaIndustrialSoldadorTubero: 150000,
    botaIndustrialOperativa: 70000,
    botaIndustrialAdministrativa: 180000,
    botaCaucho: 70000,
    guantesSoldadorAmarillo: 45000,
    guanteVaqueta: 5150,
    guantesPresicion: 1800,
    guanteNitrilo: 10000,
    petoMangas: 45000,
    impermeable: 51149,
    mascarillaFiltros: 100000,
    portaCarnet: 3000,
    camisaJean: 45000,
    pantalonJean: 55000,
    trajeTyvek: 20000,
  }

  return (
    <Marco>
      <div className="seccion-container">
        <div className="seccion-header">
          <h2 className="seccion-titulo">Dotación y EPP</h2>
          <p className="seccion-descripcion">Asigne la dotación y elementos de protección personal</p>
        </div>

        {/* Tabla de valores unitarios EPP */}
        <div className="tabla-valores-epp">
          <h3 className="subtitulo">Valores Unitarios EPP</h3>
          <div className="grid-valores-epp">
            {Object.entries(valoresEPP).map(([key, valor]) => (
              <div key={key} className="item-epp">
                <span className="nombre-epp">{key.replace(/([A-Z])/g, " $1").toUpperCase()}</span>
                <span className="valor-epp">${valor.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="form-seccion">
          <div className="tabla-responsive">
            <table className="tabla-dotacion">
              <thead>
                <tr>
                  <th>Cargo</th>
                  <th>Nombres</th>
                  <th>Casco</th>
                  <th>Tapaoído Inserción</th>
                  <th>Tapaoído Copa</th>
                  <th>Overol</th>
                  <th>Gafas Claras</th>
                  <th>Gafas Oscuras</th>
                  <th>Bota Soldador/Tubero</th>
                  <th>Bota Operativa</th>
                  <th>Bota Administrativa</th>
                  <th>Bota Caucho</th>
                  <th>Guantes Soldador</th>
                  <th>Guante Vaqueta</th>
                  <th>Guantes Precisión</th>
                  <th>Guante Nitrilo</th>
                  <th>Peto/Mangas</th>
                  <th>Impermeable</th>
                  <th>Mascarilla + Filtros</th>
                  <th>Porta Carnet</th>
                  <th>Camisa Jean</th>
                  <th>Pantalón Jean</th>
                  <th>Traje Tyvek</th>
                  <th>Valor Operario</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td>
                      <input {...register(`empleados.${index}.cargo`)} className="input-tabla" placeholder="Cargo" />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.nombres`)}
                        className="input-tabla"
                        placeholder="Nombres"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.casco`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.tapaoIdoInsercion`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.tapaoIdoCopa`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.overol`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.gafasClaras`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.gafasOscuras`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.botaIndustrialSoldadorTubero`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.botaIndustrialOperativa`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.botaIndustrialAdministrativa`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.botaCaucho`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.guantesSoldadorAmarillo`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.guanteVaqueta`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.guantesPresicion`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.guanteNitrilo`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.petoMangas`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.impermeable`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.mascarillaFiltros`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.portaCarnet`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.camisaJean`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.pantalonJean`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td>
                      <input
                        {...register(`empleados.${index}.trajeTyvek`)}
                        type="number"
                        className="input-tabla input-cantidad"
                      />
                    </td>
                    <td className="td-total">
                      <input
                        {...register(`empleados.${index}.valorOperario`)}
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
            </table>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() =>
                append({
                  cargo: "",
                  nombres: "",
                  casco: 0,
                  tapaoIdoInsercion: 0,
                  tapaoIdoCopa: 0,
                  overol: 0,
                  gafasClaras: 0,
                  gafasOscuras: 0,
                  botaIndustrialSoldadorTubero: 0,
                  botaIndustrialOperativa: 0,
                  botaIndustrialAdministrativa: 0,
                  botaCaucho: 0,
                  guantesSoldadorAmarillo: 0,
                  guanteVaqueta: 0,
                  guantesPresicion: 0,
                  guanteNitrilo: 0,
                  petoMangas: 0,
                  impermeable: 0,
                  mascarillaFiltros: 0,
                  portaCarnet: 0,
                  camisaJean: 0,
                  pantalonJean: 0,
                  trajeTyvek: 0,
                  valorOperario: 0,
                })
              }
              className="btn-agregar"
            >
              + Agregar Empleado
            </button>
            <button type="submit" className="btn-guardar">
              Guardar Dotación
            </button>
          </div>
        </form>
      </div>
    </Marco>
  )
}
