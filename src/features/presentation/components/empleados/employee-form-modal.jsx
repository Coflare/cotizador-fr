import { useForm } from "react-hook-form"
import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks"
import { employeeAdded, employeeUpdated } from "../../../presentation/employees-slice"
import { isCedulaUnique } from "../../../application/useCases"
import { Plus, Upload, ChevronDown } from "lucide-react"
import { useState, useEffect, useRef } from "react"

export function EmployeeFormModal({ initialData, isOpen, onOpenChange, trigger }) {
  const [open, setOpen] = useState(false)
  const [imagePreview, setImagePreview] = useState("")
  const [tipoDocOpen, setTipoDocOpen] = useState(false)
  const tipoDocRef = useRef(null)
  const dispatch = useAppDispatch()
  const employees = useAppSelector((state) => state.employees.employees)

  const isControlled = isOpen !== undefined
  const modalOpen = isControlled ? isOpen : open
  const setModalOpen = isControlled ? onOpenChange : setOpen

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: initialData || {
      rh: undefined,
      tipoDocumento: "cedula",
      cedula: "",
      img: "",
      nombres: "",
      apellidos: "",
      edad: undefined,
    },
  })

  const watchImg = watch("img")
  const watchTipoDoc = watch("tipoDocumento")

  useEffect(() => {
    if (watchImg) {
      setImagePreview(watchImg)
    }
  }, [watchImg])

  useEffect(() => {
    if (initialData) {
      reset(initialData)
      setImagePreview(initialData.img)
    }
  }, [initialData, reset])

  // Close tipo documento dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (tipoDocRef.current && !tipoDocRef.current.contains(e.target)) {
        setTipoDocOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const validateCedulaUnique = (cedula) => {
    return (
      isCedulaUnique(employees, cedula, initialData?.id) ||
      "Esta cédula ya existe"
    )
  }

  const onSubmit = (data) => {
    if (initialData) {
      dispatch(employeeAdded({ ...data, id: initialData.id }))
    } else {
      dispatch(employeeUpdated({ ...data, id: crypto.randomUUID() }))
    }
    reset()
    setImagePreview("")
    setModalOpen(false)
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("La imagen no puede ser mayor a 2MB")
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result
        setValue("img", result)
        setImagePreview(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const tipoDocLabels = {
    cedula: "Cédula",
    pasaporte: "Pasaporte",
    otro: "Otro",
  }

  const triggerElement = trigger || (
    <button className="btn btn--primary" onClick={() => setModalOpen(true)}>
      <Plus size={16} />
      Crear Empleado
    </button>
  )

  if (!modalOpen) {
    return <div onClick={() => setModalOpen(true)}>{triggerElement}</div>
  }

  return (
    <>
      <div onClick={() => setModalOpen(true)}>{triggerElement}</div>
      <div className="gap-2" onClick={() => setModalOpen(false)}>
        <div className="h4 w-4" onClick={(e) => e.stopPropagation()}>
          <div className="max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-primary">{initialData ? "Editar Empleado" : "Crear Nuevo Empleado"}</h2>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="">
              {/* Image Upload - duplicar tailwnd arriba*/}
              <div className="flex flex-col items-center gap-3">
                <div className="h-24 w-24 border-2 border-primary">
                  {imagePreview ? (
                    <img src={imagePreview || "/placeholder.svg"} alt="Preview" className="avatar__image" />
                  ) : (
                    <span className="bg-primary/10 text-primary text-2xl">{watch("nombres")?.[0]?.toUpperCase() || "E"}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 text-sm bg-secondary rounded-md hover:bg-secondary/80 transition-colors">
                    <Upload className="h-4 w-4" />
                    Subir imagen
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="w-full" style={{ width: "100%" }}>
                  <label className="text-sm text-muted-foreground" style={{ color: "#6c757d", fontSize: "0.75rem" }}>
                    O ingrese URL de imagen
                  </label>
                  <input {...register("img")} placeholder="https://ejemplo.com/imagen.jpg" className="mt-1" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* RH */}
                <div className="space-y-2">
                  <label htmlFor="rh">RH *</label>
                  <input
                    type="number"
                    {...register("rh", { required: "Campo requerido", valueAsNumber: true })}
                    placeholder="RH"
                  />
                  {errors.rh && <span className="text-xs text-destructive">{errors.rh.message}</span>}
                </div>

                {/* Tipo Documento */}
                <div className="space-y-2">
                  <label>Tipo Documento *</label>
                  <div className={`select ${tipoDocOpen ? "select--open" : ""}`} ref={tipoDocRef}>
                    <button type="button" className="select__trigger" onClick={() => setTipoDocOpen(!tipoDocOpen)}>
                      {tipoDocLabels[watchTipoDoc] || "Seleccionar"}
                      <ChevronDown size={16} className="select__icon" />
                    </button>
                    {tipoDocOpen && (
                      <div className="select__content">
                        {Object.entries(tipoDocLabels).map(([value, label]) => (
                          <div
                            key={value}
                            className={`select__item ${watchTipoDoc === value ? "select__item--selected" : ""}`}
                            onClick={() => {
                              setValue("tipoDocumento", value)
                              setTipoDocOpen(false)
                            }}
                          >
                            {label}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Cédula */}
              <div className="space-y-2">
                <label htmlFor="cedula">Cédula *</label>
                <input
                  {...register("cedula", {
                    required: "Campo requerido",
                    validate: validateCedulaUnique,
                  })}
                  placeholder="Número de identificación"
                />
                {errors.cedula && <span className="text-xs text-destructive">{errors.cedula.message}</span>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Nombres */}
                <div className="space-y-2">
                  <label className="form-group__label">Nombres *</label>
                  <input
                    {...register("nombres", { required: "Campo requerido" })}
                    placeholder="Nombres"
                  />
                  {errors.nombres && <span className="text-xs text-destructive">{errors.nombres.message}</span>}
                </div>

                {/* Apellidos */}
                <div className="space-y-2">
                  <label className="">Apellidos *</label>
                  <input
                    {...register("apellidos", { required: "Campo requerido" })}
                    placeholder="Apellidos"
                  />
                  {errors.apellidos && <span className="text-xs text-destructive">{errors.apellidos.message}</span>}
                </div>
              </div>

              {/* Edad */}
              <div className="space-y-2">
                <label className="form-group__label">Edad *</label>
                <input
                  type="number"
                  {...register("edad", {
                    required: "Campo requerido",
                    valueAsNumber: true,
                    min: { value: 18, message: "Mínimo 18 años" },
                    max: { value: 70, message: "Máximo 70 años" },
                  })}
                  placeholder="Edad (18-70)"
                />
                {errors.edad && <span className="text-xs text-destructive">{errors.edad.message}</span>}
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" className="flex-1 bg-transparent" onClick={() => setModalOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="flex-1">
                  {initialData ? "Actualizar" : "Guardar"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
