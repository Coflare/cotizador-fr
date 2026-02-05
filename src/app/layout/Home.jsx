import { useEffect, useState } from "react"

function Home() {
    const [cotizaciones, setCotizaciones] = useState([])

    useEffect(() => {
        fetch('http://localhost:8080/api/cotizacion')
            .then(response => response.json())
            .then(data => setCotizaciones(data))
            .catch(err => console.error("Error en consola", err));
    }, [])
    return (
        <>
            <header class="logo">
                <h1>SUMSER J&F</h1>
            </header>
            
            <section class="welcome-section">
                <h2 class="welcome-title">Bienvenido, aquí puedes realizar las cotizaciones.</h2>
                <p class="welcome-description">
                    Diligencia los datos y valores que se requieran para hacer tu cotización. Procura usar valores y no dejar ningún espacio en blanco.
                </p>
            </section>

            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Cotización</th>
                            <th>Código</th>
                            <th>Estado</th>
                            <th>Contratante</th>
                            <th>Ubicación</th>
                            <th>Fechas</th>
                            <th>Valor</th>
                            <th>Funcionalidades</th>
                        </tr>
                    </thead>
                    {cotizaciones.length > 0 ? (
                        <tbody>
                            {cotizaciones.map((cotizacion, index) => (
                                <tr key={cotizacion.cotizacionId}>
                                    <td>{index + 1}</td>
                                    <td>{cotizacion.nombre}</td>
                                    <td>{cotizacion.codigo}</td>
                                    <td>Pendiente</td>
                                    <td>{cotizacion.cotizacionId}</td>
                                    <td>{cotizacion.ubicacion}</td>
                                    <td>{cotizacion.fechaInicio} - {cotizacion.fechaFin}</td>
                                    <td>100.000.000</td>
                                    <td>
                                        <ul>
                                            <li><a href="/cronograma">Continuar</a></li>
                                        </ul>
                                    </td>
                                </tr>
                            ))
                            }
                        </tbody>
                    ) : (
                        <p> </p>
                    )
                    }
                </table>
            </div >

            <a href="/crearCotizacion" className="btn-cotizacion">+ Nueva Cotización</a>
            <a href="/" className="btn-visualizacion">+ Visualizar</a>

        </>
    )
}

export default Home