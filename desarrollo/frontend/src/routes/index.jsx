import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Landing from '../pages/Landing'
import Login from '../pages/Login'
import Pedidos from '../pages/Pedidos'
import SeguimientoPedido from '../pages/SeguimientoPedido'

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Landing /> },
      { path: '/login', element: <Login /> },
      { path: '/pedidos', element: <Pedidos /> },
      { path: '/pedido', element: <SeguimientoPedido /> },
      { path: '*', element: <h2>Página no encontrada</h2> },
    ],
  },
])