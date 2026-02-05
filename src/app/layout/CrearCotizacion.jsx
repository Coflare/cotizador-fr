import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import Marco from "./Marco";

export default function CrearCotizacion() {
    const { register, handleSubmit } = useForm();
    const [contratantes, setContratantes] = useState([]);

    const onSubmit = async (data) => {
        const payload = {
            nombre: data.cotizacion,
            contratanteId: data.contratistaId,
            codigo: data.codigo,
            ubicacion: data.ubicacion,
            fechaInicio: data.fechainicio,
            fechaFin: data.fechafin,
        }
        try {
            const response = await postData(payload);
            console.log("Backend: ", response)
            console.log("Payload: ", payload)
        } catch (error) {
            console.error("Error al enviar:", error);
        }
    }

    async function postData(payload) {
        // Opciones por defecto estan marcadas con un *
        const response = await fetch("http://localhost:8080/api/cotizacion", {
            method: 'POST',
            mode: 'cors',
            credentials: 'same-origin', // include, *same-origin, omit
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload) // body data type must match "Content-Type" header
        });
        return response.json(); // parses JSON response into native JavaScript objects
    }

    useEffect(() => {
        fetch('http://localhost:8080/api/contratante')
            .then(response => response.json())
            .then(data => setContratantes(data))
            .catch(error => console.error('Error al cargar los datos:', error));
    }, [])


    return (
        <>
            <Marco>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-list">
                        <div className="form-item">
                            <label>Cotización</label>
                            <input {...register("cotizacion", { required: true })} placeholder="Nombre de la cotización" ></input>
                        </div>
                        <div className="form-item">
                            <label>Codigo</label>
                            <input {...register("codigo", { required: true })} placeholder="Codigo de Cotización" ></input>
                        </div>
                        <div className="form-item">
                            <label>Contratante</label>
                            {contratantes.length > 0 ? (
                                <select {...register("contratante", { required: true })} placeholder="Nombre de Contratante" >
                                    <option key="">Seleccione un contratante</option>
                                    {contratantes.map(contratante => (
                                        <option
                                            key={contratante.contratistaId}
                                            value={contratante.contratistaId}
                                        >
                                            {contratante.nombre}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <p></p>
                            )
                            }
                            <a href="/crearContratante" className="btn-dos">+ Nueva Contratante</a>
                        </div>
                        <div className="form-item">
                            <label>Ubicación</label>
                            <input {...register("ubicacion", { required: true })} placeholder="Ubicación" ></input>
                        </div>
                        <div className="form-item">
                            <label>Fechas</label>
                            <input type="date" {...register("fechainicio", { required: true })} placeholder="Ubicación" ></input>
                            <input type="date" {...register("fechafin", { required: true })} placeholder="Ubicación" ></input>
                        </div>
                        <div className="form-item">
                            <div className="footer-action">
                                <input type="submit" className="btn-next" href="/"></input>
                            </div>
                        </div>
                    </div>
                </form>
            </Marco>
        </>
    )
}

