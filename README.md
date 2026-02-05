# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


/* ===================================
   RESET Y BASE
   =================================== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-family);
  background-color: var(--gray-50);
  color: var(--gray-800);
  line-height: 1.6;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  display: flex;
  justify-content: center;
}

/* ===================================
   PÁGINA HOME - DASHBOARD
   =================================== */
.logo {
  text-align: center;
  padding: 48px 24px 32px;
}

.logo h1 {
  color: var(--primary-blue);
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  display: inline-block;
  position: relative;
  padding-bottom: 12px;
}

.logo h1::after {
  content: "";
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, var(--primary-blue), var(--accent-orange));
  border-radius: var(--radius-full);
}

/* Sección de bienvenida */
.welcome-section {
  max-width: 600px;
  margin: 0 auto 40px;
  padding: 0 24px;
  text-align: center;
}

.welcome-title {
  color: var(--gray-800);
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 16px;
  letter-spacing: -0.025em;
}

.welcome-description {
  color: var(--gray-500);
  font-size: clamp(0.875rem, 2vw, 0.975rem);
  line-height: 1.7;
  max-width: 480px;
  margin: 0 auto;
}

/* Contenedor de tabla */
.table-container {
  max-width: 1200px;
  margin: 0 auto 100px;
  padding: 0 16px;
}

table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: var(--white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  display: block;
  overflow-x: auto;
}

thead th {
  background-color: var(--gray-50);
  color: var(--gray-700);
  font-weight: 600;
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid var(--gray-200);
  white-space: nowrap;
}

tbody tr {
  transition: background-color 0.15s ease;
  display: table-row;
}

tbody tr:hover {
  background-color: var(--gray-50);
}

tbody td {
  padding: 12px 16px;
  font-size: clamp(0.8rem, 1.8vw, 0.875rem);
  color: var(--gray-700);
  border-bottom: 1px solid var(--gray-100);
  vertical-align: middle;
  background-color: var(--white);
}

tbody tr:last-child td {
  border-bottom: none;
}

tbody td:first-child {
  font-weight: 600;
  color: var(--gray-400);
  font-size: clamp(0.75rem, 1.5vw, 0.8rem);
}

tbody td:nth-child(2) {
  font-weight: 600;
  color: var(--gray-800);
}

tbody td ul {
  list-style: none;
}

tbody td ul li a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: 500;
  font-size: clamp(0.75rem, 1.8vw, 0.85rem);
  padding: 6px 12px;
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
  background: var(--gray-50);
}

tbody td ul li a:hover {
  background: var(--primary-blue);
  color: var(--white);
}

/* Botón nueva cotización */
.btn-cotizacion {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  color: var(--white);
  border: none;
  padding: 12px 24px;
  border-radius: var(--radius-full);
  font-size: clamp(0.85rem, 2vw, 0.95rem);
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  box-shadow: var(--shadow-lg);
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  z-index: 100;
}

.btn-cotizacion:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-xl);
}

/* Botón nueva cotización */
.btn-visualizacion {
  position: fixed;
  bottom: 80px;
  right: 24px;
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  color: var(--white);
  border: none;
  padding: 12px 24px;
  border-radius: var(--radius-full);
  font-size: clamp(0.85rem, 2vw, 0.95rem);
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  box-shadow: var(--shadow-lg);
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  z-index: 100;
}

.btn-visualizacion:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-xl);
}

/* ===================================
   FORMULARIOS - MARCO LAYOUT
   =================================== */
.container {
  width: 100%;
  max-width: 1400px;
  min-height: 600px;
  display: flex;
  background-color: var(--white);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  overflow: hidden;
  margin: 40px auto;
  padding: 0;
  flex: 1;
  padding: 32px 40px;
  display: flex;
  flex-direction: column;
  background: var(--white);
  overflow-y: auto;
  overflow-x: auto;
  min-width: 0;
  margin-left: 280px;
}

/* Sección Izquierda - Panel azul */
.section-left {
  flex: 0 0 280px;
  background: linear-gradient(180deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  color: var(--white);
  padding: 48px 36px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}
.main-content {
 /* Espacio para el sidebar fijo */
}

.section-left::before {
  content: "";
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 60%);
  pointer-events: none;
}

.section-left h1 {
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.3;
  letter-spacing: -0.025em;
  position: relative;
}

.section-left h1::after {
  content: "";
  display: block;
  width: 48px;
  height: 3px;
  background: var(--accent-orange);
  margin-top: 16px;
  border-radius: var(--radius-full);
}

.section-left p {
  margin-top: 24px;
  font-size: clamp(0.85rem, 2vw, 0.9rem);
  line-height: 1.7;
  font-weight: 400;
  opacity: 0.9;
}

/* Sección Derecha - Contenido principal */
.main-content {
  flex: 1;
  padding: 32px 40px;
  display: flex;
  flex-direction: column;
  background: var(--white);
  overflow-y: auto;
  overflow-x: auto;
  min-width: 0;
}

.header-logo {
  text-align: right;
  margin-bottom: 24px;
}

.header-logo h2 {
  color: var(--primary-blue);
  font-size: clamp(1.1rem, 2.5vw, 1.25rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  display: inline-block;
  position: relative;
  padding-bottom: 8px;
}

.header-logo h2::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-blue), var(--accent-orange));
  border-radius: var(--radius-full);
}

/* ===================================
   FORMULARIOS - CAMPOS
   =================================== */
.form-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-item {
  display: flex;
  flex-direction: column;
  padding: 16px 0;
  border-bottom: 1px solid var(--gray-200);
  transition: border-color 0.2s ease;
}

.form-item:hover {
  border-bottom-color: var(--primary-blue);
}

.form-item:last-child {
  border-bottom: none;
  padding-top: 24px;
}

.form-item label {
  color: var(--gray-700);
  font-size: clamp(0.75rem, 1.8vw, 0.8rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 10px;
}

.form-item input[type="text"],
.form-item input[type="date"],
.form-item input:not([type="submit"]) {
  width: 100%;
  padding: 12px 16px;
  font-size: clamp(0.9rem, 2vw, 0.95rem);
  color: var(--gray-800);
  background: var(--gray-50);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
  font-family: inherit;
}

.form-item input:not([type="submit"]):focus {
  outline: none;
  background: var(--white);
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

.form-item input::placeholder {
  color: var(--gray-400);
  font-weight: 400;
}

/* Select */
.form-item select {
  width: 100%;
  padding: 12px 16px;
  font-size: clamp(0.9rem, 2vw, 0.95rem);
  color: var(--gray-800);
  background: var(--gray-50);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 40px;
}

.form-item select:focus {
  outline: none;
  background-color: var(--white);
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

/* Link secundario */
.btn-dos {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 12px;
  color: var(--primary-blue);
  font-size: clamp(0.8rem, 1.8vw, 0.85rem);
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-dos:hover {
  color: var(--primary-blue-dark);
  text-decoration: underline;
}

/* ===================================
   BOTONES
   =================================== */
.footer-action {
  display: flex;
  justify-content: flex-end;
  margin-top: auto;
  padding-top: 16px;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-next {
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  color: var(--white);
  border: none;
  padding: 12px 32px;
  border-radius: var(--radius-full);
  font-size: clamp(0.9rem, 2vw, 0.95rem);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
}

.btn-next:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-next:active {
  transform: translateY(0);
}

#btn-submit {
  width: auto;
  min-width: 160px;
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  color: var(--white);
  border: none;
  padding: 12px 32px;
  border-radius: var(--radius-full);
  font-size: clamp(0.9rem, 2vw, 0.95rem);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
}

#btn-submit:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* ===================================
   SIDEBAR NAVIGATION
   =================================== */
.sidebar {
  width: 280px;
  min-height: 100vh;
  background: linear-gradient(180deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-xl);
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1000;
  transition: transform 0.3s ease;
}

.sidebar-logo {
  padding: 8px 24px 32px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
  margin-bottom: 24px;
}

.sidebar-logo h2 {
  color: var(--white);
  font-size: clamp(1.2rem, 2.5vw, 1.35rem);
  font-weight: 800;
  letter-spacing: -0.025em;
}

.sidebar-logo span {
  color: rgba(255, 255, 255, 0.7);
  font-size: clamp(0.75rem, 1.5vw, 0.8rem);
  font-weight: 500;
  display: block;
  margin-top: 6px;
}

.nav-menu {
  list-style: none;
  flex: 1;
  overflow-y: auto;
  padding: 0 16px;
}

.nav-menu::-webkit-scrollbar {
  width: 4px;
}

.nav-menu::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: var(--radius-full);
}

.nav-item {
  margin-bottom: 6px;
}

.nav-link {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
  font-size: clamp(0.8rem, 1.8vw, 0.875rem);
  font-weight: 500;
  gap: 14px;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.15);
  color: var(--white);
  transform: translateX(4px);
}

.nav-link.active {
  background: var(--white);
  color: var(--primary-blue);
  font-weight: 600;
  box-shadow: var(--shadow-md);
}

.nav-number {
  width: 28px;
  height: 28px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
}

.nav-link.active .nav-number {
  background: var(--primary-blue);
  color: var(--white);
}

/* Sidebar Footer */
.sidebar-footer {
  padding: 20px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  margin-top: auto;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: var(--radius-md);
  transition: background 0.2s ease;
  cursor: pointer;
}

.user-profile:hover {
  background: rgba(255, 255, 255, 0.1);
}

.user-avatar {
  width: 40px;
  height: 40px;
  background: var(--accent-orange);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1rem;
  color: var(--white);
  flex-shrink: 0;
}

.user-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.user-info span {
  color: var(--white);
  font-size: clamp(0.8rem, 1.8vw, 0.875rem);
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-info small {
  color: rgba(255, 255, 255, 0.6);
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ===================================
   BADGES DE ESTADO
   =================================== */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  white-space: nowrap;
}

.badge-pending {
  background: rgba(245, 158, 11, 0.15);
  color: var(--warning);
}

.badge-success {
  background: rgba(16, 185, 129, 0.15);
  color: var(--success);
}

.badge-error {
  background: rgba(239, 68, 68, 0.15);
  color: var(--error);
}

/* ===================================
   ANIMACIONES
   =================================== */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.form-item {
  animation: fadeIn 0.3s ease forwards;
}

.form-item:nth-child(1) { animation-delay: 0.05s; }
.form-item:nth-child(2) { animation-delay: 0.1s; }
.form-item:nth-child(3) { animation-delay: 0.15s; }
.form-item:nth-child(4) { animation-delay: 0.2s; }
.form-item:nth-child(5) { animation-delay: 0.25s; }

/* ===================================
   SECCIONES DE COTIZACIÓN - CONTENEDOR
   =================================== */
.seccion-container {
  width: 100%;
}

.seccion-header {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid var(--gray-100);
}

.seccion-titulo {
  font-size: clamp(1.1rem, 2.5vw, 1.25rem);
  font-weight: 700;
  color: var(--gray-900);
  letter-spacing: -0.025em;
  margin-bottom: 6px;
}

.seccion-descripcion {
  font-size: clamp(0.8rem, 1.8vw, 0.85rem);
  color: var(--gray-500);
  font-weight: 400;
}

.subtitulo {
  font-size: clamp(0.85rem, 2vw, 0.9rem);
  font-weight: 600;
  color: var(--gray-700);
  margin-bottom: 12px;
}

.form-seccion {
  width: 100%;
}

/* ===================================
   TABLAS DE SECCIONES
   =================================== */
.tabla-responsive {
  overflow-x: auto;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  background: var(--white);
  margin-bottom: 20px;
  border: 1px solid var(--gray-200);
  -webkit-overflow-scrolling: touch;
}

.tabla-responsive::-webkit-scrollbar {
  height: 8px;
}

.tabla-responsive::-webkit-scrollbar-track {
  background: var(--gray-100);
}

.tabla-responsive::-webkit-scrollbar-thumb {
  background: var(--gray-300);
  border-radius: var(--radius-full);
}

/* Tablas base */
.tabla-cronograma,
.tabla-nomina,
.tabla-admin,
.tabla-examenes,
.tabla-dotacion,
.tabla-transporte,
.tabla-certificaciones,
.tabla-equipos,
.tabla-alimentacion,
.tabla-hidratacion,
.tabla-materiales,
.tabla-impuestos,
.tabla-servicios,
.tabla-resumen {
  width: 100%;
  min-width: 600px;
  border-collapse: collapse;
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
}

/* Header título */
.header-titulo .titulo-tabla {
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  color: var(--white);
  font-size: clamp(0.75rem, 1.8vw, 0.8rem);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 12px 16px;
  text-align: center;
}

/* Headers de grupo */
.header-grupo th {
  background: var(--gray-100);
  color: var(--gray-600);
  font-size: clamp(0.6rem, 1.2vw, 0.65rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 6px 8px;
  text-align: center;
  border-bottom: 1px solid var(--gray-200);
}

.grupo-header {
  background: var(--gray-50) !important;
}

.grupo-parafiscales {
  background: rgba(245, 158, 11, 0.1) !important;
  color: var(--warning) !important;
}

.grupo-nomina {
  background: rgba(16, 185, 129, 0.1) !important;
  color: var(--success) !important;
}

.grupo-liquidacion {
  background: rgba(37, 99, 235, 0.1) !important;
  color: var(--primary-blue) !important;
}

/* Headers de columna */
.tabla-cronograma thead th,
.tabla-nomina thead tr:last-child th,
.tabla-admin thead tr:last-child th,
.tabla-examenes thead tr:last-child th,
.tabla-dotacion thead th,
.tabla-transporte thead tr:last-child th,
.tabla-certificaciones thead tr:last-child th,
.tabla-equipos thead tr:last-child th,
.tabla-alimentacion thead tr:last-child th,
.tabla-hidratacion thead tr:last-child th,
.tabla-materiales thead tr:last-child th,
.tabla-impuestos thead tr:last-child th,
.tabla-servicios thead tr:last-child th,
.tabla-resumen thead th {
  background: var(--gray-800);
  color: var(--white);
  font-size: clamp(0.6rem, 1.2vw, 0.65rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  padding: 10px 6px;
  text-align: center;
  white-space: nowrap;
  border: 1px solid var(--gray-700);
}

/* Celdas de tabla */
.tabla-cronograma tbody td,
.tabla-nomina tbody td,
.tabla-admin tbody td,
.tabla-examenes tbody td,
.tabla-dotacion tbody td,
.tabla-transporte tbody td,
.tabla-certificaciones tbody td,
.tabla-equipos tbody td,
.tabla-alimentacion tbody td,
.tabla-hidratacion tbody td,
.tabla-materiales tbody td,
.tabla-impuestos tbody td,
.tabla-servicios tbody td {
  padding: 4px 3px;
  text-align: center;
  border: 1px solid var(--gray-200);
  background: var(--white);
  vertical-align: middle;
}

.tabla-cronograma tbody tr:hover td,
.tabla-nomina tbody tr:hover td,
.tabla-admin tbody tr:hover td,
.tabla-examenes tbody tr:hover td,
.tabla-dotacion tbody tr:hover td,
.tabla-transporte tbody tr:hover td,
.tabla-certificaciones tbody tr:hover td,
.tabla-equipos tbody tr:hover td,
.tabla-alimentacion tbody tr:hover td,
.tabla-hidratacion tbody tr:hover td,
.tabla-materiales tbody tr:hover td,
.tabla-impuestos tbody tr:hover td,
.tabla-servicios tbody tr:hover td {
  background: var(--gray-50);
}

/* ===================================
   INPUTS DENTRO DE TABLAS
   =================================== */
.input-tabla {
  width: 100%;
  min-width: 60px;
  padding: 6px 8px;
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
  color: var(--gray-800);
  background: var(--white);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-sm);
  text-align: center;
  transition: all 0.15s ease;
  font-family: inherit;
}

.input-tabla:focus {
  outline: none;
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
  background: var(--white);
}

.input-tabla::placeholder {
  color: var(--gray-400);
  font-size: 0.7rem;
}

.input-cargo {
  min-width: 100px;
  text-align: left;
}

.input-moneda {
  min-width: 70px;
  text-align: right;
  font-family: "SF Mono", "Monaco", "Inconsolata", monospace;
}

.input-cantidad {
  min-width: 45px;
  width: 45px;
}

.input-numero {
  min-width: 45px;
  width: 45px;
}

.input-porcentaje {
  min-width: 55px;
  width: 55px;
}

/* Inputs de totales */
.input-total {
  background: rgba(16, 185, 129, 0.1) !important;
  border-color: var(--success) !important;
  font-weight: 600;
  color: var(--success);
}

.input-total-final {
  background: rgba(245, 158, 11, 0.15) !important;
  border-color: var(--warning) !important;
  font-weight: 700;
  color: var(--gray-900);
}

/* Celdas de total */
.td-total {
  background: rgba(16, 185, 129, 0.05) !important;
}

.td-total-final {
  background: rgba(245, 158, 11, 0.1) !important;
}

/* Select en tablas */
.select-tabla {
  width: 100%;
  min-width: 70px;
  padding: 6px 24px 6px 8px;
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
  color: var(--gray-800);
  background: var(--white);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-sm);
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 6px center;
}

.select-tabla:focus {
  outline: none;
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
}

/* Checkbox en tabla */
.td-checkbox {
  padding: 2px !important;
}

.checkbox-dia {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: var(--primary-blue);
}

/* Header especial para cronograma */
.th-cargo {
  min-width: 120px;
  text-align: left !important;
  padding-left: 12px !important;
}

.th-dia {
  min-width: 28px;
  width: 28px;
}

.th-acciones {
  min-width: 60px;
  width: 60px;
}

/* ===================================
   FOOTER DE TABLAS
   =================================== */
.fila-total td {
  background: var(--gray-100) !important;
  font-weight: 600;
  padding: 12px 8px !important;
  border-top: 2px solid var(--gray-300);
}

.td-label-total {
  text-align: right !important;
  padding-right: 16px !important;
  color: var(--gray-700);
  font-size: clamp(0.75rem, 1.8vw, 0.8rem);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.td-total-general {
  background: rgba(245, 158, 11, 0.2) !important;
  color: var(--gray-900);
  font-weight: 700;
  font-size: clamp(0.8rem, 1.8vw, 0.85rem);
  font-family: "SF Mono", "Monaco", "Inconsolata", monospace;
}

/* Comprobante link */
.td-comprobante {
  text-align: right !important;
  padding: 12px 16px !important;
  background: var(--gray-50) !important;
}

.link-comprobante {
  color: var(--primary-blue);
  font-weight: 600;
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.link-comprobante:hover {
  text-decoration: underline;
}

/* ===================================
   BOTONES DE ACCIÓN
   =================================== */
.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-start;
  align-items: center;
  padding-top: 16px;
  flex-wrap: wrap;
}

.btn-agregar {
  background: var(--white);
  color: var(--primary-blue);
  border: 2px solid var(--primary-blue);
  padding: 10px 20px;
  border-radius: var(--radius-full);
  font-size: clamp(0.8rem, 1.8vw, 0.85rem);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.btn-agregar:hover {
  background: var(--primary-blue);
  color: var(--white);
}

.btn-guardar {
  background: linear-gradient(135deg, var(--success) 0%, #059669 100%);
  color: var(--white);
  border: none;
  padding: 10px 24px;
  border-radius: var(--radius-full);
  font-size: clamp(0.8rem, 1.8vw, 0.85rem);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: var(--shadow-sm);
  white-space: nowrap;
}

.btn-guardar:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-eliminar {
  background: rgba(239, 68, 68, 0.1);
  color: var(--error);
  border: 1px solid var(--error);
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.btn-eliminar:hover {
  background: var(--error);
  color: var(--white);
}

.btn-generar {
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  padding: 12px 32px;
  font-size: clamp(0.85rem, 2vw, 0.9rem);
}

/* ===================================
   TABLA DE VALORES EPP
   =================================== */
.tabla-valores-epp {
  background: var(--gray-50);
  border-radius: var(--radius-md);
  padding: 16px;
  margin-bottom: 24px;
  border: 1px solid var(--gray-200);
}

.grid-valores-epp {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 8px;
}

.item-epp {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: var(--white);
  border-radius: var(--radius-sm);
  border: 1px solid var(--gray-200);
}

.nombre-epp {
  font-size: clamp(0.6rem, 1.2vw, 0.65rem);
  font-weight: 500;
  color: var(--gray-600);
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.valor-epp {
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
  font-weight: 700;
  color: var(--gray-800);
  font-family: "SF Mono", "Monaco", "Inconsolata", monospace;
}

/* ===================================
   TABLA RESUMEN DE COSTOS
   =================================== */
.resumen-costos .tabla-resumen {
  font-size: clamp(0.8rem, 1.8vw, 0.85rem);
  min-width: 700px;
}

.resumen-costos .tabla-resumen thead th {
  background: var(--gray-800);
  color: var(--white);
  font-size: clamp(0.7rem, 1.5vw, 0.75rem);
  padding: 14px 12px;
}

.resumen-costos .tabla-resumen tbody td {
  padding: 12px;
  border: 1px solid var(--gray-200);
}

.fila-item .td-item {
  font-weight: 700;
  color: var(--gray-500);
  width: 60px;
}

.link-seccion {
  color: var(--primary-blue);
  text-decoration: underline;
  font-weight: 500;
}

.link-seccion:hover {
  color: var(--primary-blue-dark);
}

.td-cantidad,
.td-unidad {
  text-align: center;
  color: var(--gray-600);
}

.td-valor,
.td-valor-total {
  text-align: right;
  font-family: "SF Mono", "Monaco", "Inconsolata", monospace;
}

.moneda {
  color: var(--gray-500);
  margin-right: 4px;
}

.valor-numero {
  font-weight: 600;
  color: var(--gray-800);
}

/* Footer resumen */
.fila-subtotal td,
.fila-iva td {
  background: var(--gray-50) !important;
  padding: 10px 12px !important;
  border: 1px solid var(--gray-200);
}

.label-subtotal,
.label-iva {
  text-align: right !important;
  font-weight: 600;
  color: var(--gray-700);
}

.valor-subtotal,
.valor-iva {
  text-align: right !important;
  font-family: "SF Mono", "Monaco", "Inconsolata", monospace;
  font-weight: 600;
}

.fila-total-final td {
  background: rgba(245, 158, 11, 0.15) !important;
  padding: 14px 12px !important;
  border: 2px solid var(--warning);
}

.label-total-final {
  text-align: right !important;
  font-weight: 700;
  font-size: clamp(0.85rem, 2vw, 0.9rem);
  color: var(--gray-800);
  text-transform: uppercase;
}

.valor-total-final {
  text-align: right !important;
  font-family: "SF Mono", "Monaco", "Inconsolata", monospace;
  font-weight: 700;
  font-size: clamp(0.95rem, 2vw, 1rem);
  color: var(--error);
}

/* ===================================
   RESPONSIVE - TABLETS Y MÓVILES
   =================================== */

/* Tablets - 1200px */
@media (max-width: 1200px) {
  .container {
    max-width: calc(100% - 32px);
    margin: 20px 16px;
  }

  .section-left {
    flex: 0 0 240px;
    padding: 36px 28px;
  }

  .main-content {
    padding: 24px 32px;
  }

  .sidebar {
    width: 240px;
  }
}

/* Tablets pequeñas - 900px */
@media (max-width: 900px) {
  .container {
    flex-direction: column;
    margin: 16px 12px;
    border-radius: var(--radius-md);
  }

  .section-left {
    flex: none;
    padding: 24px 20px;
    border-radius: var(--radius-md) var(--radius-md) 0 0;
  }

  .section-left h1 {
    font-size: 1.35rem;
  }

  .section-left p {
    font-size: 0.875rem;
    max-width: 100%;
  }

  .main-content {
    padding: 24px 20px;
    border-radius: 0 0 var(--radius-md) var(--radius-md);
  }

  .header-logo {
    text-align: center;
    margin-bottom: 20px;
  }

  .grid-valores-epp {
    grid-template-columns: repeat(2, 1fr);
  }

  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .table-container {
    padding: 0 12px;
    margin-bottom: 60px;
  }

  table {
    display: block;
    font-size: 0.8rem;
  }

  thead th {
    padding: 10px 12px;
  }

  tbody td {
    padding: 10px 12px;
  }

  .btn-cotizacion {
    bottom: 16px;
    right: 16px;
    padding: 10px 20px;
    font-size: 0.875rem;
  }

  .footer-action {
    justify-content: center;
  }
}

/* Móviles - 600px */
@media (max-width: 600px) {
  body {
    font-size: 14px;
  }

  .logo {
    padding: 32px 16px 24px;
  }

  .logo h1 {
    font-size: 1.5rem;
  }

  .welcome-section {
    padding: 0 16px;
    margin-bottom: 32px;
  }

  .welcome-title {
    font-size: 1.25rem;
    margin-bottom: 12px;
  }

  .welcome-description {
    font-size: 0.875rem;
  }

  .container {
    margin: 12px 8px;
    border-radius: var(--radius-md);
  }

  .section-left {
    padding: 20px 16px;
  }

  .section-left h1 {
    font-size: 1.25rem;
  }

  .section-left p {
    font-size: 0.85rem;
    margin-top: 16px;
  }

  .main-content {
    padding: 20px 16px;
  }

  .header-logo h2 {
    font-size: 1.1rem;
  }

  .seccion-titulo {
    font-size: 1.1rem;
  }

  .seccion-descripcion {
    font-size: 0.8rem;
  }

  .form-item {
    padding: 12px 0;
  }

  .form-item label {
    font-size: 0.75rem;
    margin-bottom: 8px;
  }

  .form-item input,
  .form-item select {
    padding: 10px 14px;
    font-size: 0.9rem;
  }

  .form-actions {
    flex-direction: column;
    gap: 10px;
  }

  .btn-agregar,
  .btn-guardar,
  .btn-next,
  #btn-submit {
    width: 100%;
    justify-content: center;
    padding: 12px 20px;
  }

  .footer-action {
    padding-top: 12px;
  }

  .grid-valores-epp {
    grid-template-columns: 1fr;
  }

  .tabla-responsive {
    margin-bottom: 16px;
  }

  .tabla-cronograma,
  .tabla-nomina,
  .tabla-admin,
  .tabla-examenes,
  .tabla-dotacion,
  .tabla-transporte,
  .tabla-certificaciones,
  .tabla-equipos,
  .tabla-alimentacion,
  .tabla-hidratacion,
  .tabla-materiales,
  .tabla-impuestos,
  .tabla-servicios,
  .tabla-resumen {
    font-size: 0.7rem;
    min-width: 500px;
  }

  .input-tabla {
    font-size: 0.7rem;
    padding: 5px 6px;
  }

  .input-cargo {
    min-width: 90px;
  }

  .input-moneda {
    min-width: 65px;
  }

  .btn-cotizacion {
    bottom: 12px;
    right: 12px;
    padding: 10px 18px;
    font-size: 0.85rem;
    gap: 6px;
  }

  .table-container {
    padding: 0 8px;
    margin-bottom: 70px;
  }

  .sidebar {
    width: 100%;
    max-width: 280px;
  }

  .nav-link {
    font-size: 0.85rem;
    padding: 10px 14px;
  }

  .user-info span {
    font-size: 0.85rem;
  }

  .user-info small {
    font-size: 0.7rem;
  }
}

/* Móviles muy pequeños - 380px */
@media (max-width: 380px) {
  .logo h1 {
    font-size: 1.35rem;
  }

  .welcome-title {
    font-size: 1.15rem;
  }

  .container {
    margin: 8px 4px;
  }

  .section-left,
  .main-content {
    padding: 16px 12px;
  }

  .tabla-cronograma,
  .tabla-nomina,
  .tabla-admin,
  .tabla-examenes,
  .tabla-dotacion,
  .tabla-transporte,
  .tabla-certificaciones,
  .tabla-equipos,
  .tabla-alimentacion,
  .tabla-hidratacion,
  .tabla-materiales,
  .tabla-impuestos,
  .tabla-servicios,
  .tabla-resumen {
    font-size: 0.65rem;
    min-width: 450px;
  }

  .btn-cotizacion {
    bottom: 8px;
    right: 8px;
    padding: 8px 16px;
    font-size: 0.8rem;
  }

  .input-tabla {
    font-size: 0.65rem;
    padding: 4px 5px;
  }

  .btn-agregar,
  .btn-guardar {
    font-size: 0.8rem;
    padding: 10px 16px;
  }
}

/* ===================================
   UTILIDADES ADICIONALES
   =================================== */

/* Ocultar scrollbar pero mantener funcionalidad */
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Overflow touch para mejor experiencia en móviles */
.scroll-touch {
  -webkit-overflow-scrolling: touch;
}

/* Evitar zoom en inputs en iOS */
@media screen and (max-width: 600px) {
  input[type="text"],
  input[type="date"],
  input:not([type="submit"]),
  select,
  textarea {
    font-size: 16px !important;
  }
}

/* Mejorar toque en botones móviles */
@media (hover: none) and (pointer: coarse) {
  .btn-cotizacion,
  .btn-visualizacion,
  .btn-next,
  .btn-guardar,
  .btn-agregar,
  #btn-submit {
    min-height: 44px;
  }

  .nav-link {
    min-height: 44px;
  }

  .btn-eliminar {
    min-width: 44px;
    min-height: 44px;
    width: 44px;
    height: 44px;
  }
}