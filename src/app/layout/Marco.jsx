import Navbar from '../../features/presentation/components/Navbar.jsx'

function Marco({ children, titulo = "Bienvenido al Formato de Costos", subtitulo = "Diligencia los datos y valores que se requieran para hacer tu cotización." }) {

    return (
        <>
            <div className="container">
                <Navbar></Navbar>
                <div className="section-left">
                    <h1>{titulo}</h1>
                    <p>{subtitulo}</p>
                </div>
                <div className="main-content">
                    <div className="header-logo">
                        <h2>SUMSER J&F</h2>
                    </div>
                    {children}
                </div>
            </div>
        </>
    )
}

export default Marco