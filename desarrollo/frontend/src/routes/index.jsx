import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Landing from '../pages/Landing'
import Login from '../pages/Login'
import Pedidos from '../pages/Pedidos'
import SeguimientoPedido from '../pages/SeguimientoPedido'
import Admin from '../pages/Admin'
import Cocina from '../pages/Cocina'
import Mesas from '../pages/Mesas'

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Landing /> },
      { path: '/login', element: <Login /> },
      { path: '/pedidos', element: <Pedidos /> },
      { path: '/pedido', element: <SeguimientoPedido /> },
      { path: '/cocina', element: <Cocina /> },
      { path: '/mesas', element: <Mesas /> },
      { path: '/admin', element: <Admin /> },
      { path: '*', element: <h2>Página no encontrada</h2> },
    ],
  },
])