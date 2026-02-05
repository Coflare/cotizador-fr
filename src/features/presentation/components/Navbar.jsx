
function Navbar() {
    return (
        <>
            {/* Sidebar Navigation */}
            <nav class="sidebar">
                <div class="sidebar-logo">
                    <h2>SUMSER J&F</h2>
                    <span>Sistema de Costos</span>
                </div>

                <ul class="nav-menu">
                    <li class="nav-item">
                        <a href="/empleados" class="nav-link">
                            <span class="nav-number">+</span>
                            Gestionar Empleados
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/cronograma" class="nav-link active">
                            <span class="nav-number">1</span>
                            Crono y Horas
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/seguridadsocial" class="nav-link">
                            <span class="nav-number">2</span>
                            Seguridad social-Nomina
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/administracion" class="nav-link">
                            <span class="nav-number">3</span>
                            Admon
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/examenes" class="nav-link">
                            <span class="nav-number">4</span>
                            Examenes
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/dotacion" class="nav-link">
                            <span class="nav-number">5</span>
                            Dotacion
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/transporte" class="nav-link">
                            <span class="nav-number">6</span>
                            Transporte
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/certificaciones" class="nav-link">
                            <span class="nav-number">7</span>
                            Certificaciones
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/equipos" class="nav-link">
                            <span class="nav-number">8</span>
                            Equipos
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/alimentacion" class="nav-link">
                            <span class="nav-number">9</span>
                            Alimentacion
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/hidratacion" class="nav-link">
                            <span class="nav-number">10</span>
                            Hidratacion
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/materiales" class="nav-link">
                            <span class="nav-number">11</span>
                            Materiales
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/impuestos" class="nav-link">
                            <span class="nav-number">12</span>
                            Impuestos
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="/servicios" class="nav-link">
                            <span class="nav-number">13</span>
                            Servicios
                        </a>
                    </li>
                </ul>

                <div class="sidebar-footer">
                    <div class="user-profile">
                        <div class="user-avatar">S</div>
                        <div class="user-info">
                            <span>Sumser Admin</span>
                            <small>Ver perfil</small>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar