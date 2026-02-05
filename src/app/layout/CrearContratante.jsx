import Marco from "./Marco";
import { useForm } from 'react-hook-form'

function CrearContratante() {
    const { register, handleSubmit } = useForm();
    const onSubmit = async (data) => {
        console.log(data);
        try {
            const response = await postData(data);
            console.log("Backend: ".response)
        } catch (error) {
            console.error("Error al enviar:", error);
        }
    }
    
    async function postData(data) {
        // Opciones por defecto estan marcadas con un *
        const response = await fetch("http://localhost:8080/api/contratante", {
            method: 'POST',
            mode: 'cors',
            credentials: 'same-origin', // include, *same-origin, omit
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data) // body data type must match "Content-Type" header
        });
        return response.json(); // parses JSON response into native JavaScript objects
    }

    return (
        <>
            <Marco titulo="Agrega un nuevo Contratante" subtitulo="Diligencia los datos necesarios del nuevo contratante, en zona de imagen puedes arrastrar el archivo.">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-list">
                        <div className="form-item">
                            <label>Contratante</label>
                            <input {...register("nombre", { required: true })} placeholder="Nombre de contratista" ></input>
                        </div>
                        <div className="form-item">
                            <label>Imagen</label>
                            <input {...register("image", { required: true })} placeholder="URL de la Imagen" ></input>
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
    );
}

export default CrearContratante;