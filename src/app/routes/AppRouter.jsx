import Home from '../layout/Home'
import {EmployeeLayout} from "../layout/EmployeeLayout"
import { Routes, Route } from 'react-router-dom'
import CrearCotizacion from '../layout/CrearCotizacion'
import CrearContratante from '../layout/CrearContratante'
import Cronograma from '../../features/presentation/components/administracion/Cronograma'
import SeguridadSocialNomina from '../../features/presentation/components/administracion/SeguridadSocialNomina'
import Admon from '../../features/presentation/components/administracion/Admon'
import Examenes from '../../features/presentation/components/administracion/Examenes'
import Dotacion from '../../features/presentation/components/administracion/Dotacion'
import Transporte from '../../features/presentation/components/administracion/Transporte'
import Certificaciones from '../../features/presentation/components/administracion/Certificaciones'
import Equipos from '../../features/presentation/components/administracion/Equipos'
import Alimentacion from '../../features/presentation/components/administracion/Alimentacion'
import Hidratacion from '../../features/presentation/components/administracion/Hidratacion'
import Materiales from '../../features/presentation/components/administracion/Materiales'
import ImpuestosIntereses from '../../features/presentation/components/administracion/ImpuestosIntereses'
import Servicios from '../../features/presentation/components/administracion/Servicios'
import EmployeePage from "../../features/presentation/pages/EmployeePage"

export const AppRouter = () => {
    return (
        <Routes>
            <Route element={<EmployeeLayout/>}>
                <Route path='/empleados' element={<EmployeePage/>}></Route>
            </Route>
            <Route index element={<Home />}></Route>
            <Route path='/crearCotizacion' element={<CrearCotizacion />}></Route>
            <Route path='/crearContratante' element={<CrearContratante />}></Route>
            <Route path='/cronograma' element={<Cronograma />}></Route>
            <Route path='/seguridadsocial' element={<SeguridadSocialNomina />}></Route>
            <Route path='/administracion' element={<Admon />}></Route>
            <Route path='/examenes' element={<Examenes />}></Route>
            <Route path='/dotacion' element={<Dotacion />}></Route>
            <Route path='/transporte' element={<Transporte />}></Route>
            <Route path='/certificaciones' element={<Certificaciones />}></Route>
            <Route path='/equipos' element={<Equipos />}></Route>
            <Route path='/alimentacion' element={<Alimentacion />}></Route>
            <Route path='/hidratacion' element={<Hidratacion />}></Route>
            <Route path='/materiales' element={<Materiales />}></Route>
            <Route path='/impuestos' element={<ImpuestosIntereses />}></Route>
            <Route path='/servicios' element={<Servicios />}></Route>
        </Routes>
    )
}