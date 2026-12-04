import { lazy, Suspense, useMemo, useState } from 'react'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { InputText } from 'primereact/inputtext'
import { useNavigate } from 'react-router-dom'
import './Admin.css'

const Dropdown = lazy(() => import('primereact/dropdown').then((modulo) => ({ default: modulo.Dropdown })))
const FileUpload = lazy(() => import('primereact/fileupload').then((modulo) => ({ default: modulo.FileUpload })))
const InputNumber = lazy(() => import('primereact/inputnumber').then((modulo) => ({ default: modulo.InputNumber })))



const secciones = [
  { id: 'dashboard', label: 'Dashboard', icono: 'pi pi-home' },
  { id: 'usuarios', label: 'Usuarios', singular: 'usuario', icono: 'pi pi-users' },
  { id: 'mesas', label: 'Mesas', singular: 'mesa', icono: 'pi pi-table' },
  { id: 'catalogo', label: 'Catálogo', singular: 'elemento', icono: 'pi pi-th-large' },
  { id: 'productos', label: 'Productos', singular: 'producto', icono: 'pi pi-box' },
  { id: 'insumos', label: 'Insumos', singular: 'insumo', icono: 'pi pi-shopping-bag' },
]

const opcionesFiltroEstado = [
  { label: 'Todos', value: 'todos' },
  { label: 'Activos', value: 'activos' },
  { label: 'Inactivos / por reponer', value: 'inactivos' },
]

const opcionesRolUsuario = ['Administradora', 'Mesero', 'Barista', 'Cajera', 'Cocina']
  .map((rol) => ({ label: rol, value: rol }))

const datosEjemplo = {
  dashboard: {
    metricas: [
      { titulo: 'Ventas del día', valor: '$486.000', detalle: '18 pedidos', indicador: '+12,4%', icono: 'pi pi-wallet', estado: 'positivo' },
      { titulo: 'Pedidos de hoy', valor: '18', detalle: 'Promedio de $27.000', indicador: '+8,2%', icono: 'pi pi-sync', estado: 'positivo' },
      { titulo: 'Pedidos abiertos', valor: '3', detalle: '2 en preparación', indicador: 'En vivo', icono: 'pi pi-bolt', estado: 'informativo' },
      { titulo: 'Mesas ocupadas', valor: '5 / 12', detalle: '42% de ocupación', indicador: '42%', icono: 'pi pi-table', estado: 'positivo' },
    ],
    columnas: [
      { key: 'pedido', label: 'Pedido' },
      { key: 'cliente', label: 'Cliente' },
      { key: 'hora', label: 'Hora' },
      { key: 'total', label: 'Total' },
      { key: 'estado', label: 'Estado' },
    ],
    filas: [
      { id: 'p-1042', pedido: '#1042', cliente: 'María Gómez', hora: '12:35', total: '$ 42.000', estado: 'En preparación' },
      { id: 'p-1041', pedido: '#1041', cliente: 'Andrés Ruiz', hora: '12:28', total: '$ 28.000', estado: 'Listo' },
      { id: 'p-1040', pedido: '#1040', cliente: 'Laura Pérez', hora: '12:16', total: '$ 19.000', estado: 'Entregado' },
    ],
  },
  usuarios: {
    columnas: [
      { key: 'nombre', label: 'Nombre' },
      { key: 'correo', label: 'Correo electrónico' },
      { key: 'rol', label: 'Rol' },
      { key: 'ultimoAcceso', label: 'Último acceso' },
      { key: 'estado', label: 'Estado' },
    ],
    filas: [
      { id: 'u-1', nombre: 'Camila Torres', correo: 'camila@toque.co', rol: 'Administradora', ultimoAcceso: '12:41 p. m.', estado: 'Activo' },
      { id: 'u-2', nombre: 'Diego Martínez', correo: 'diego@toque.co', rol: 'Barista', ultimoAcceso: '12:35 p. m.', estado: 'Activo' },
      { id: 'u-5', nombre: 'Valentina Rojas', correo: 'valentina@toque.co', rol: 'Mesero', ultimoAcceso: '12:32 p. m.', estado: 'Activo' },
      { id: 'u-6', nombre: 'Mateo Castro', correo: 'mateo@toque.co', rol: 'Mesero', ultimoAcceso: '12:12 p. m.', estado: 'Activo' },
      { id: 'u-3', nombre: 'Sofía Ramírez', correo: 'sofia@toque.co', rol: 'Cajera', ultimoAcceso: '11:58 a. m.', estado: 'Activo' },
      { id: 'u-7', nombre: 'Natalia Herrera', correo: 'natalia@toque.co', rol: 'Barista', ultimoAcceso: '10:47 a. m.', estado: 'Activo' },
      { id: 'u-8', nombre: 'Samuel Vargas', correo: 'samuel@toque.co', rol: 'Cocina', ultimoAcceso: '9:16 a. m.', estado: 'Inactivo' },
      { id: 'u-4', nombre: 'Juan López', correo: 'juan@toque.co', rol: 'Cocina', ultimoAcceso: 'Sin registro', estado: 'Invitado' },
    ],
  },
  mesas: {
    columnas: [
      { key: 'nombre', label: 'Mesa' },
      { key: 'capacidad', label: 'Capacidad' },
      { key: 'ubicacion', label: 'Ubicación' },
      { key: 'estado', label: 'Estado' },
      { key: 'qr', label: 'QR' },
    ],
    filas: [
      { id: 'm-1', nombre: 'Mesa 01', capacidad: '2 personas', ubicacion: 'Interior', estado: 'Disponible' },
      { id: 'm-2', nombre: 'Mesa 02', capacidad: '4 personas', ubicacion: 'Ventana', estado: 'Ocupada' },
      { id: 'm-3', nombre: 'Mesa 03', capacidad: '2 personas', ubicacion: 'Terraza', estado: 'Ocupada' },
      { id: 'm-4', nombre: 'Mesa 04', capacidad: '6 personas', ubicacion: 'Interior', estado: 'Disponible' },
    ],
  },
  catalogo: {
    columnas: [
      { key: 'categoria', label: 'Categoría' },
      { key: 'descripcion', label: 'Descripción' },
      { key: 'productos', label: 'Productos' },
      { key: 'estado', label: 'Estado' },
    ],
    filas: [
      { id: 'c-1', categoria: 'Café', descripcion: 'Espresso, filtrados y bebidas frías', productos: '10 productos', estado: 'Visible' },
      { id: 'c-2', categoria: 'Comida', descripcion: 'Opciones para cualquier momento', productos: '8 productos', estado: 'Visible' },
      { id: 'c-3', categoria: 'Postres', descripcion: 'Preparaciones dulces de la casa', productos: '6 productos', estado: 'Visible' },
    ],
  },
  productos: {
    columnas: [
      { key: 'imagen', label: 'Imagen' },
      { key: 'producto', label: 'Producto' },
      { key: 'categoria', label: 'Categoría' },
      { key: 'precio', label: 'Precio' },
      { key: 'disponibilidad', label: 'Disponibilidad' },
    ],
    filas: [
      { id: 'pr-1', producto: 'Cold brew', categoria: 'Café', precio: '$ 14.000', disponibilidad: 'Disponible' },
      { id: 'pr-2', producto: 'Latte de avellana', categoria: 'Café', precio: '$ 16.000', disponibilidad: 'Disponible' },
      { id: 'pr-3', producto: 'Sándwich de la casa', categoria: 'Comida', precio: '$ 24.000', disponibilidad: 'Pocas unidades' },
      { id: 'pr-4', producto: 'Cheesecake de frutos rojos', categoria: 'Postres', precio: '$ 15.000', disponibilidad: 'Disponible' },
    ],
  },
  insumos: {
    columnas: [
      { key: 'insumo', label: 'Insumo' },
      { key: 'existencia', label: 'Existencia' },
      { key: 'minimo', label: 'Mínimo' },
      { key: 'estado', label: 'Estado' },
    ],
    filas: [
      { id: 'i-1', insumo: 'Café de origen', existencia: '4.5 kg', minimo: '2 kg', estado: 'En stock' },
      { id: 'i-2', insumo: 'Leche entera', existencia: '8 L', minimo: '5 L', estado: 'En stock' },
      { id: 'i-3', insumo: 'Vasos 12 oz', existencia: '18 unidades', minimo: '30 unidades', estado: 'Reponer' },
      { id: 'i-4', insumo: 'Pan artesanal', existencia: '6 unidades', minimo: '10 unidades', estado: 'Reponer' },
    ],
  },
}

const segmentosVentas = [
  { key: 'salon', label: 'Salón' },
  { key: 'domicilio', label: 'Domicilio' },
  { key: 'llevar', label: 'Para llevar' },
]

const ventasMensuales = [
  { mes: 'Ene', salon: 45, domicilio: 30, llevar: 20 },
  { mes: 'Feb', salon: 100, domicilio: 85, llevar: 50 },
  { mes: 'Mar', salon: 150, domicilio: 25, llevar: 25 },
  { mes: 'Abr', salon: 40, domicilio: 75, llevar: 78 },
  { mes: 'May', salon: 160, domicilio: 60, llevar: 15 },
  { mes: 'Jun', salon: 80, domicilio: 70, llevar: 40 },
  { mes: 'Jul', salon: 120, domicilio: 80, llevar: 70 },
  { mes: 'Ago', salon: 140, domicilio: 85, llevar: 80 },
  { mes: 'Sep', salon: 170, domicilio: 50, llevar: 50 },
  { mes: 'Oct', salon: 50, domicilio: 85, llevar: 100 },
  { mes: 'Nov', salon: 120, domicilio: 75, llevar: 80 },
  { mes: 'Dic', salon: 60, domicilio: 45, llevar: 40 },
]

const camposCrud = {
  usuarios: [
    { key: 'nombre', label: 'Nombre completo' },
    { key: 'correo', label: 'Correo electrónico', type: 'email' },
    { key: 'rol', label: 'Rol' },
    { key: 'estado', label: 'Estado' },
  ],
  mesas: [
    { key: 'nombre', label: 'Nombre de la mesa' },
    { key: 'capacidad', label: 'Capacidad' },
    { key: 'ubicacion', label: 'Ubicación' },
    { key: 'estado', label: 'Estado' },
  ],
  catalogo: [
    { key: 'categoria', label: 'Categoría' },
    { key: 'descripcion', label: 'Descripción' },
    { key: 'productos', label: 'Cantidad de productos' },
    { key: 'estado', label: 'Estado' },
  ],
  productos: [
    { key: 'producto', label: 'Nombre del producto' },
    { key: 'categoria', label: 'Categoría' },
    { key: 'precio', label: 'Precio' },
    { key: 'disponibilidad', label: 'Disponibilidad' },
  ],
  insumos: [
    { key: 'insumo', label: 'Nombre del insumo' },
    { key: 'existencia', label: 'Existencia' },
    { key: 'minimo', label: 'Stock mínimo' },
    { key: 'estado', label: 'Estado' },
  ],
}

const campoPasswordUsuario = { key: 'password', label: 'Contraseña', type: 'password' }

const PAGE_SIZE = 5

function tipoEstado(valor) {
  if (typeof valor === 'boolean') return valor ? 'listo' : 'alerta'
  const estado = String(valor).toLocaleLowerCase('es')
  if (['activo', 'disponible', 'visible', 'en stock', 'listo', 'entregado'].includes(estado)) return 'listo'
  if (['inactivo', 'invitado', 'reponer', 'pocas unidades'].includes(estado)) return 'alerta'
  return 'neutral'
}

function TablaEjemplos({
  datos,
  filas,
  seccionActiva,
  seleccionados,
  onSeleccionar,
  onSeleccionarTodos,
  onEditar,
  onCambiarEstado,
  onSubirImagen,
  onGestionarQr,
}) {
  const esCrud = seccionActiva !== 'dashboard'

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            {esCrud && (
              <th className="admin-select-column">
                <input
                  type="checkbox"
                  aria-label="Seleccionar todos los registros"
                  checked={filas.length > 0 && filas.every((fila) => seleccionados.includes(fila.id))}
                  onChange={(event) => onSeleccionarTodos(event.target.checked)}
                />
              </th>
            )}
            {datos.columnas.map((columna) => <th key={columna.key}>{columna.label}</th>)}
            {esCrud && <th className="admin-actions-column">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {filas.map((fila) => (
            <tr key={fila.id}>
              {esCrud && (
                <td className="admin-select-column">
                  <input
                    type="checkbox"
                    aria-label={`Seleccionar ${fila[datos.columnas[0].key]}`}
                    checked={seleccionados.includes(fila.id)}
                    onChange={() => onSeleccionar(fila.id)}
                  />
                </td>
              )}
              {datos.columnas.map((columna, index) => {
                const valor = fila[columna.key]
                const esEstado = columna.key === 'estado' || columna.key === 'disponibilidad' || columna.key === 'activo'
                return (
                  <td className={index === 0 ? 'admin-primary-cell' : ''} key={columna.key}>
                    {columna.key === 'qr'
                      ? (
                        <Button
                          type="button"
                          className="admin-show-qr-button"
                          icon="pi pi-qrcode"
                          label="Mostrar QR"
                          outlined
                          onClick={() => onGestionarQr(fila)}
                        />
                      )
                      : columna.key === 'imagen'
                      ? (
                        <span className="admin-product-image">
                          {valor
                            ? <img src={valor} alt={`Imagen de ${fila.producto}`} />
                            : <i className="pi pi-image" aria-label="Sin imagen" />}
                        </span>
                      )
                      : columna.key === 'activo'
                      ? <span className={`admin-badge ${tipoEstado(valor)}`}>{valor ? 'Activo' : 'Inactivo'}</span>
                      : esEstado
                        ? <span className={`admin-badge ${tipoEstado(valor)}`}>{valor}</span>
                      : valor}
                  </td>
                )
              })}
              {esCrud && (
                <td className="admin-row-actions-cell">
                  <div className="admin-row-actions">
                    <Button
                      type="button"
                      text
                      icon="pi pi-pencil"
                      label="Editar"
                      className="admin-edit-button"
                      onClick={() => onEditar(fila)}
                    />
                    {seccionActiva === 'productos' && (
                      <Button
                        type="button"
                        text
                        rounded
                        icon="pi pi-image"
                        aria-label={`Subir imagen para ${fila.producto}`}
                        onClick={() => onSubirImagen(fila)}
                      />
                    )}
                    <Button
                      type="button"
                      text
                      icon={fila.activo ? 'pi pi-ban' : 'pi pi-check-circle'}
                      label={fila.activo ? 'Desactivar' : 'Activar'}
                      className={`admin-toggle-button${fila.activo ? ' is-active' : ''}`}
                      aria-label={`${fila.activo ? 'Desactivar' : 'Activar'} registro`}
                      onClick={() => onCambiarEstado(fila.id, !fila.activo)}
                    />
                  </div>
                </td>
              )}
            </tr>
          ))}
          {!filas.length && (
            <tr>
              <td className="admin-no-results" colSpan={datos.columnas.length + (esCrud ? 2 : 0)}>
                No hay registros que coincidan con la búsqueda.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

function Admin() {
  const [seccionActiva, setSeccionActiva] = useState('dashboard')
  const [registros, setRegistros] = useState(() => Object.fromEntries(
    Object.entries(datosEjemplo).map(([id, datos]) => [
      id,
      datos.filas.map((fila) => (id === 'dashboard' ? { ...fila } : {
        ...fila,
        ...(id === 'productos' ? { imagen: '' } : {}),
        activo: true,
      })),
    ]),
  ))
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('todos')
  const [pagina, setPagina] = useState(0)
  const [seleccionados, setSeleccionados] = useState([])
  const [dialogo, setDialogo] = useState('')
  const [registroActivo, setRegistroActivo] = useState(null)
  const [formulario, setFormulario] = useState({})
  const [errorFormulario, setErrorFormulario] = useState('')
  const [accionCatalogo, setAccionCatalogo] = useState('')
  const [productoSeleccionadoId, setProductoSeleccionadoId] = useState('')
  const [precioCatalogo, setPrecioCatalogo] = useState(null)
  const [imagenCatalogo, setImagenCatalogo] = useState('')
  const [errorCatalogo, setErrorCatalogo] = useState('')
  const [mesaQr, setMesaQr] = useState(null)
  const [codigosQr, setCodigosQr] = useState({})
  const [mostrarQr, setMostrarQr] = useState(false)
  const [errorQr, setErrorQr] = useState('')
  const seccion = secciones.find((item) => item.id === seccionActiva)
  const datos = datosEjemplo[seccionActiva]
  const campos = camposCrud[seccionActiva] || []
  const camposFormulario = seccionActiva === 'usuarios' && !registroActivo
    ? [...campos, campoPasswordUsuario]
    : campos
  const productos = registros.productos
  const productoSeleccionado = productos.find((producto) => producto.id === productoSeleccionadoId)

  const filasFiltradas = useMemo(() => {
    return registros[seccionActiva].filter((fila) => {
      const coincideBusqueda = Object.values(fila)
        .join(' ')
        .toLocaleLowerCase('es')
        .includes(busqueda.trim().toLocaleLowerCase('es'))
      const coincideEstado = filtroEstado === 'todos'
        || (filtroEstado === 'activos' && fila.activo)
        || (filtroEstado === 'inactivos' && !fila.activo)
      return coincideBusqueda && coincideEstado
    })
  }, [busqueda, filtroEstado, registros, seccionActiva])

  const totalPaginas = Math.max(1, Math.ceil(filasFiltradas.length / PAGE_SIZE))
  const filasPagina = filasFiltradas.slice(pagina * PAGE_SIZE, (pagina + 1) * PAGE_SIZE)

  const cambiarSeccion = (id) => {
    setSeccionActiva(id)
    setBusqueda('')
    setFiltroEstado('todos')
    setPagina(0)
    setSeleccionados([])
  }

  const abrirCrear = () => {
    setRegistroActivo(null)
    const camposCrear = seccionActiva === 'usuarios' ? [...campos, campoPasswordUsuario] : campos
    setFormulario(Object.fromEntries(camposCrear.map((campo) => [
      campo.key,
      seccionActiva === 'usuarios' && campo.key === 'estado' ? 'Activo' : '',
    ])))
    setErrorFormulario('')
    setDialogo('formulario')
  }

  const abrirEditar = (fila) => {
    setRegistroActivo(fila)
    setFormulario(Object.fromEntries(campos.map((campo) => [campo.key, fila[campo.key] || ''])))
    setErrorFormulario('')
    setDialogo('formulario')
  }

  const abrirEditorCatalogo = (accion, fila = null) => {
    const producto = fila || productos[0]
    if (!producto) return
    setAccionCatalogo(accion)
    setProductoSeleccionadoId(producto.id)
    setPrecioCatalogo(Number(String(producto.precio).replace(/[^\d]/g, '')) || 0)
    setImagenCatalogo(producto.imagen || '')
    setErrorCatalogo('')
  }

  const seleccionarImagen = (event) => {
    const archivo = event.files[0]
    if (!archivo) return

    const lector = new FileReader()
    lector.onload = () => {
      if (typeof lector.result === 'string') setImagenCatalogo(lector.result)
    }
    lector.onerror = () => setErrorCatalogo('No se pudo leer la imagen seleccionada.')
    lector.readAsDataURL(archivo)
    setErrorCatalogo('')
  }

  const guardarEdicionCatalogo = () => {
    if (!productoSeleccionadoId) {
      setErrorCatalogo('Selecciona un producto.')
      return
    }
    if (accionCatalogo === 'precio' && (!precioCatalogo || precioCatalogo <= 0)) {
      setErrorCatalogo('Ingresa un precio mayor que cero.')
      return
    }
    if (accionCatalogo === 'imagen' && !imagenCatalogo) {
      setErrorCatalogo('Selecciona una imagen antes de guardar.')
      return
    }

    setRegistros((actuales) => ({
      ...actuales,
      productos: actuales.productos.map((producto) => {
        if (producto.id !== productoSeleccionadoId) return producto
        if (accionCatalogo === 'precio') {
          return {
            ...producto,
            precio: new Intl.NumberFormat('es-CO', {
              style: 'currency',
              currency: 'COP',
              maximumFractionDigits: 0,
            }).format(precioCatalogo),
          }
        }
        return { ...producto, imagen: imagenCatalogo }
      }),
    }))
    setAccionCatalogo('')
  }

  const guardarRegistro = (event) => {
    event.preventDefault()
    if (camposFormulario.some((campo) => !String(formulario[campo.key] || '').trim())) {
      setErrorFormulario('Completa todos los campos para guardar.')
      return
    }

    const datosFormulario = { ...formulario }
    delete datosFormulario.password
    const cambios = seccionActiva === 'usuarios'
      ? { ...datosFormulario, activo: datosFormulario.estado.toLocaleLowerCase('es') !== 'inactivo' }
      : datosFormulario

    if (registroActivo) {
      setRegistros((actuales) => ({
        ...actuales,
        [seccionActiva]: actuales[seccionActiva].map((fila) => (
          fila.id === registroActivo.id ? { ...fila, ...cambios } : fila
        )),
      }))
    } else {
      setRegistros((actuales) => ({
        ...actuales,
        [seccionActiva]: [...actuales[seccionActiva], {
          id: `${seccionActiva}-${Date.now()}`,
          ...cambios,
          ...(seccionActiva === 'usuarios' ? { ultimoAcceso: 'Sin registro' } : {}),
          activo: seccionActiva === 'usuarios' ? cambios.activo : true,
        }],
      }))
    }

    setDialogo('')
    setSeleccionados([])
    setPagina(0)
  }

  const cambiarEstado = (id, activo) => {
    setRegistros((actuales) => ({
      ...actuales,
      [seccionActiva]: actuales[seccionActiva].map((fila) => (
        fila.id === id
          ? { ...fila, activo, ...(seccionActiva === 'usuarios' ? { estado: activo ? 'Activo' : 'Inactivo' } : {}) }
          : fila
      )),
    }))
  }

  const cambiarEstadoSeleccionados = (activo) => {
    setRegistros((actuales) => ({
      ...actuales,
      [seccionActiva]: actuales[seccionActiva].map((fila) => (
        seleccionados.includes(fila.id)
          ? { ...fila, activo, ...(seccionActiva === 'usuarios' ? { estado: activo ? 'Activo' : 'Inactivo' } : {}) }
          : fila
      )),
    }))
    setSeleccionados([])
  }

  const abrirQrMesa = (mesa) => {
    setMesaQr(mesa)
    setMostrarQr(Boolean(codigosQr[mesa.id]))
    setErrorQr('')
  }

  const generarQrMesa = async () => {
    if (!mesaQr) return
    try {
      const { default: qrCodeGenerator } = await import('qrcode')
      const urlMesa = new URL('/pedidos', window.location.origin)
      urlMesa.searchParams.set('mesa', mesaQr.id)
      const codigo = await qrCodeGenerator.toDataURL(urlMesa.toString(), {
        width: 320,
        margin: 2,
        errorCorrectionLevel: 'M',
      })
      setCodigosQr((actuales) => ({ ...actuales, [mesaQr.id]: codigo }))
      setMostrarQr(true)
      setErrorQr('')
    } catch {
      setErrorQr('No se pudo generar el código QR. Intenta nuevamente.')
    }
  }

  const imprimirQrMesa = () => {
    const codigo = mesaQr && codigosQr[mesaQr.id]
    if (!codigo || !mesaQr) {
      setErrorQr('Genera el código QR antes de imprimirlo.')
      return
    }

    const ventana = window.open('', '_blank', 'width=600,height=700')
    if (!ventana) {
      setErrorQr('El navegador bloqueó la ventana de impresión. Permite las ventanas emergentes e inténtalo de nuevo.')
      return
    }

    const nombreMesaSeguro = mesaQr.nombre.replace(/[&<>"']/g, (caracter) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[caracter])
    ventana.document.write(`<!doctype html>
      <html lang="es">
        <head>
          <meta charset="utf-8">
          <title>QR ${nombreMesaSeguro}</title>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 32px; color: #111; }
            img { display: block; width: 320px; height: 320px; margin: 20px auto; }
            p { color: #555; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          <h1>${nombreMesaSeguro}</h1>
          <img src="${codigo}" alt="Código QR de ${nombreMesaSeguro}">
          <p>Escanea para abrir el menú de esta mesa</p>
        </body>
      </html>`)
    ventana.document.close()
    ventana.setTimeout(() => {
      ventana.focus()
      ventana.print()
    }, 250)
  }

  const seleccionarFila = (id) => {
    setSeleccionados((actuales) => (
      actuales.includes(id) ? actuales.filter((item) => item !== id) : [...actuales, id]
    ))
  }

  const seleccionarTodos = (marcar) => {
    setSeleccionados((actuales) => {
      if (!marcar) return actuales.filter((id) => !filasPagina.some((fila) => fila.id === id))
      return [...new Set([...actuales, ...filasPagina.map((fila) => fila.id)])]
    })
  }

  const reiniciarTabla = () => {
    setBusqueda('')
    setFiltroEstado('todos')
    setPagina(0)
    setSeleccionados([])
  }

  const navigate = useNavigate();

  return (
    <main className="admin-page">
      <aside className="admin-sidebar" aria-label="Navegación de administración">
        <div className="admin-brand">
          <span className="admin-brand-mark" aria-hidden="true">T</span>
          <div><strong>TOQUE</strong><small>Administración</small></div>
        </div>

        <nav className="admin-nav" aria-label="Secciones administrativas">
          {secciones.map((item) => (
            <Button
              key={item.id}
              type="button"
              text
              icon={item.icono}
              label={item.label}
              className={`admin-nav-button${seccionActiva === item.id ? ' is-active' : ''}`}
              aria-current={seccionActiva === item.id ? 'page' : undefined}
              onClick={() => cambiarSeccion(item.id)}
            />
          ))}
        </nav>

        <div className="admin-user">
          <span className="admin-user-avatar" aria-hidden="true">AD</span>
          <div><strong>Administrador</strong><small>Cuenta principal</small></div>
          <Button type="button" text rounded icon="pi pi-sign-out" aria-label="Cerrar sesión" onClick={() => navigate('/login')}/>
        </div>
      </aside>

      <section className="admin-content">
        <header className="admin-header">
          <div>
            <p className="admin-eyebrow">PANEL DE CONTROL</p>
            <h1>{seccion.label}</h1>
          </div>
          <div className="admin-header-actions">
            <span className="admin-demo-label"><i className="pi pi-info-circle" /> Datos de ejemplo</span>
            <Button type="button" text rounded icon="pi pi-bell" aria-label="Ver notificaciones" />
            <span className="admin-status"><i /> Sistema operativo</span>
          </div>
        </header>

        {seccionActiva === 'dashboard' ? (
          <>
            <div className="admin-metrics">
              {datos.metricas.map((metrica) => (
                <article className="admin-metric-card" key={metrica.titulo}>
                  <div className="admin-metric-heading">
                    <span>{metrica.titulo}</span>
                    <i className={metrica.icono} aria-hidden="true" />
                  </div>
                  <strong>{metrica.valor}</strong>
                  <small>{metrica.detalle}</small>
                  <b className={`admin-metric-indicator ${metrica.estado}`}>{metrica.indicador}</b>
                </article>
              ))}
            </div>
            <article className="admin-panel admin-dashboard-chart">
              <div className="admin-panel-heading">
                <div><span>RENDIMIENTO</span><h2>Ventas por mes</h2></div>
                <div className="admin-chart-legend">
                  {segmentosVentas.map((segmento) => (
                    <span key={segmento.key}>
                      <i className={`admin-chart-dot ${segmento.key}`} />
                      {segmento.label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="admin-chart-scroll">
                <div className="admin-chart" role="img" aria-label="Gráfico de ventas mensuales por canal, en miles de pesos">
                  <div className="admin-chart-axis" aria-hidden="true">
                    <span>$300 mil</span><span>$200 mil</span><span>$100 mil</span><span>$0</span>
                  </div>
                  <div className="admin-chart-plot">
                    {ventasMensuales.map((mes) => {
                      const total = segmentosVentas.reduce((suma, segmento) => suma + mes[segmento.key], 0)
                      return (
                        <div className="admin-chart-column" key={mes.mes} title={`${mes.mes}: $${total}.000`}>
                          <div className="admin-chart-track">
                            <div className="admin-chart-bar" style={{ height: `${(total / 320) * 100}%` }}>
                              {segmentosVentas.map((segmento) => (
                                <span
                                  className={`admin-chart-segment ${segmento.key}`}
                                  key={segmento.key}
                                  style={{ height: `${(mes[segmento.key] / total) * 100}%` }}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="admin-chart-month">{mes.mes}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </article>
            <div className="admin-dashboard-bottom">
              <article className="admin-panel admin-dashboard-orders">
                <div className="admin-panel-heading">
                  <div><span>ACTIVIDAD</span><h2>Pedidos recientes</h2></div>
                  <span className="admin-dashboard-count">18 hoy</span>
                </div>
                <TablaEjemplos
                  datos={datos}
                  filas={filasPagina}
                  seccionActiva={seccionActiva}
                />
              </article>
              <article className="admin-panel admin-dashboard-access">
                <div className="admin-panel-heading">
                  <div><span>ACTIVIDAD DEL EQUIPO</span><h2>Últimos accesos</h2></div>
                  <span className="admin-dashboard-count">{registros.usuarios.filter((usuario) => usuario.ultimoAcceso !== 'Sin registro').length} activos</span>
                </div>
                <div className="admin-access-list">
                  {registros.usuarios
                    .filter((usuario) => usuario.ultimoAcceso !== 'Sin registro')
                    .slice(0, 5)
                    .map((usuario) => (
                      <div className="admin-access-row" key={usuario.id}>
                        <span className="admin-access-avatar">
                          {usuario.nombre.split(' ').map((parte) => parte[0]).slice(0, 2).join('')}
                        </span>
                        <span className="admin-access-person">
                          <strong>{usuario.nombre}</strong>
                          <small>{usuario.rol}</small>
                        </span>
                        <time>{usuario.ultimoAcceso}</time>
                      </div>
                    ))}
                </div>
              </article>
            </div>
          </>
        ) : (
          <article className="admin-panel admin-section-panel">
            <div className="admin-management-heading">
              <div>
                <p>Consulta, busca y administra los registros de {seccion.label.toLocaleLowerCase('es')}.</p>
              </div>
              <span className="admin-record-count"><i /> {filasFiltradas.length} registros</span>
            </div>

            <div className="admin-table-toolbar">
              <div className="admin-table-filters">
                <label className="admin-filter-field" htmlFor="admin-filter-status">
                  <span>Estado</span>
                  <Suspense fallback={<span className="admin-filter-loading">Cargando filtro...</span>}>
                    <Dropdown
                      inputId="admin-filter-status"
                      className="admin-filter-dropdown"
                      value={filtroEstado}
                      onChange={(event) => {
                        setFiltroEstado(event.value)
                        setPagina(0)
                      }}
                      options={opcionesFiltroEstado}
                      optionLabel="label"
                      optionValue="value"
                      aria-label="Filtrar por estado"
                    />
                  </Suspense>
                </label>
                <label className="admin-search">
                  <i className="pi pi-search" aria-hidden="true" />
                  <InputText
                    value={busqueda}
                    onChange={(event) => { setBusqueda(event.target.value); setPagina(0) }}
                    placeholder="Buscar"
                    aria-label={`Buscar en ${seccion.label}`}
                  />
                </label>
              </div>
              <div className="admin-table-tools">
                {seleccionados.length > 0 && (
                  <>
                    <Button
                      type="button"
                      text
                      icon="pi pi-check-circle"
                      label={`Activar (${seleccionados.length})`}
                      onClick={() => cambiarEstadoSeleccionados(true)}
                    />
                    <Button
                      type="button"
                      text
                      icon="pi pi-ban"
                      label={`Desactivar (${seleccionados.length})`}
                      onClick={() => cambiarEstadoSeleccionados(false)}
                    />
                  </>
                )}
                <Button type="button" text rounded icon="pi pi-refresh" aria-label="Restablecer tabla" onClick={reiniciarTabla} />
                <span className="admin-pagination-count">
                  {filasFiltradas.length ? pagina * PAGE_SIZE + 1 : 0}-{Math.min((pagina + 1) * PAGE_SIZE, filasFiltradas.length)} de {filasFiltradas.length}
                </span>
                <Button
                  type="button"
                  text
                  rounded
                  icon="pi pi-angle-left"
                  aria-label="Página anterior"
                  disabled={pagina === 0}
                  onClick={() => setPagina((actual) => Math.max(0, actual - 1))}
                />
                <Button
                  type="button"
                  text
                  rounded
                  icon="pi pi-angle-right"
                  aria-label="Página siguiente"
                  disabled={pagina + 1 >= totalPaginas}
                  onClick={() => setPagina((actual) => Math.min(totalPaginas - 1, actual + 1))}
                />
                <Button
                  type="button"
                  className="admin-add-button"
                  icon="pi pi-plus"
                  label={`Agregar ${seccion.singular}`}
                  onClick={abrirCrear}
                />
              </div>
            </div>

            <TablaEjemplos
              datos={datos}
              filas={filasPagina}
              seccionActiva={seccionActiva}
              seleccionados={seleccionados}
              onSeleccionar={seleccionarFila}
              onSeleccionarTodos={seleccionarTodos}
              onEditar={abrirEditar}
              onCambiarEstado={cambiarEstado}
              onSubirImagen={(fila) => abrirEditorCatalogo('imagen', fila)}
              onGestionarQr={abrirQrMesa}
            />
          </article>
        )}
      </section>

      <Dialog
        header={`${registroActivo ? 'Editar' : 'Agregar'} ${seccion.singular || 'registro'}`}
        visible={dialogo === 'formulario'}
        onHide={() => setDialogo('')}
        modal
        className="admin-dialog"
        style={{ width: 'min(480px, 92vw)' }}
        footer={
          <div className="admin-dialog-footer">
            <Button type="button" label="Cancelar" text onClick={() => setDialogo('')} />
            <Button type="submit" form="admin-record-form" label="Guardar" icon="pi pi-check" />
          </div>
        }
      >
        <form id="admin-record-form" className="admin-record-form" onSubmit={guardarRegistro}>
          {camposFormulario.map((campo) => (
            <label key={campo.key} htmlFor={`admin-${campo.key}`}>
              {campo.label}
              {seccionActiva === 'usuarios' && campo.key === 'rol' ? (
                <Suspense fallback={<span className="admin-role-loading">Cargando roles...</span>}>
                  <Dropdown
                    inputId={`admin-${campo.key}`}
                    className="admin-role-dropdown"
                    value={formulario[campo.key] || null}
                    options={opcionesRolUsuario}
                    onChange={(event) => {
                      setFormulario((actual) => ({ ...actual, [campo.key]: event.value }))
                      setErrorFormulario('')
                    }}
                    optionLabel="label"
                    optionValue="value"
                    placeholder="Selecciona un rol"
                    aria-label="Rol del usuario"
                    aria-required="true"
                  />
                </Suspense>
              ) : (
                <InputText
                  id={`admin-${campo.key}`}
                  type={campo.type || 'text'}
                  autoComplete={campo.key === 'password' ? 'new-password' : undefined}
                  value={formulario[campo.key] || ''}
                  onChange={(event) => {
                    setFormulario((actual) => ({ ...actual, [campo.key]: event.target.value }))
                    setErrorFormulario('')
                  }}
                  required
                />
              )}
            </label>
          ))}
          {errorFormulario && <p className="admin-form-error" role="alert">{errorFormulario}</p>}
        </form>
      </Dialog>

    <Dialog
      header="Actualizar precio"
      visible={accionCatalogo === 'precio'}
      onHide={() => setAccionCatalogo('')}
      modal
      className="admin-dialog"
      style={{ width: 'min(480px, 92vw)' }}
      footer={
        <div className="admin-dialog-footer">
          <Button type="button" label="Cancelar" text onClick={() => setAccionCatalogo('')} />
          <Button type="button" label="Guardar precio" icon="pi pi-check" onClick={guardarEdicionCatalogo} />
        </div>
      }
    >
      <div className="admin-catalog-form">
        <p className="admin-selected-product">Producto: <strong>{productoSeleccionado?.producto}</strong></p>
        <label htmlFor="catalogo-precio">Nuevo precio</label>
        <Suspense fallback={<small className="admin-upload-note">Cargando campo de precio...</small>}>
          <InputNumber
            inputId="catalogo-precio"
            value={precioCatalogo}
            onValueChange={(event) => setPrecioCatalogo(event.value)}
            mode="currency"
            currency="COP"
            locale="es-CO"
            min={1}
          />
        </Suspense>
        {errorCatalogo && <p className="admin-form-error" role="alert">{errorCatalogo}</p>}
      </div>
    </Dialog>

    <Dialog
      header="Subir imagen del producto"
      visible={accionCatalogo === 'imagen'}
      onHide={() => setAccionCatalogo('')}
      modal
      className="admin-dialog"
      style={{ width: 'min(480px, 92vw)' }}
      footer={
        <div className="admin-dialog-footer">
          <Button type="button" label="Cancelar" text onClick={() => setAccionCatalogo('')} />
          <Button type="button" label="Guardar imagen" icon="pi pi-check" onClick={guardarEdicionCatalogo} />
        </div>
      }
    >
      <div className="admin-catalog-form">
        <p className="admin-selected-product">Producto: <strong>{productoSeleccionado?.producto}</strong></p>
        <span className="admin-upload-label">Imagen del producto</span>
        <Suspense fallback={<small className="admin-upload-note">Cargando selector de imágenes...</small>}>
          <FileUpload
            mode="basic"
            name="imagen-producto"
            accept="image/*"
            maxFileSize={3000000}
            chooseLabel="Seleccionar imagen"
            chooseOptions={{ icon: 'pi pi-upload' }}
            onSelect={seleccionarImagen}
            onError={() => setErrorCatalogo('No se pudo cargar el archivo. Verifica que sea una imagen de máximo 3 MB.')}
            onClear={() => setImagenCatalogo('')}
            auto={false}
          />
        </Suspense>
        {imagenCatalogo && (
          <img className="admin-upload-preview" src={imagenCatalogo} alt={`Vista previa de ${productoSeleccionado?.producto || 'producto'}`} />
        )}
        {errorCatalogo && <p className="admin-form-error" role="alert">{errorCatalogo}</p>}
        <small className="admin-upload-note">Imagen JPG, PNG o WEBP. Máximo 3 MB. Se conserva solo en este mockup.</small>
      </div>
    </Dialog>

    <Dialog
      header={`QR de ${mesaQr?.nombre || 'la mesa'}`}
      visible={Boolean(mesaQr)}
      onHide={() => { setMesaQr(null); setErrorQr('') }}
      modal
      className="admin-dialog admin-qr-dialog"
      style={{ width: 'min(460px, 92vw)' }}
      footer={
        <div className="admin-dialog-footer">
          <Button type="button" label="Cerrar" text onClick={() => setMesaQr(null)} />
          <Button
            type="button"
            label="Imprimir QR"
            icon="pi pi-print"
            outlined
            disabled={!mesaQr || !codigosQr[mesaQr.id]}
            onClick={imprimirQrMesa}
          />
        </div>
      }
    >
      <div className="admin-qr-content">
        {mostrarQr && mesaQr && codigosQr[mesaQr.id]
          ? <img className="admin-qr-image" src={codigosQr[mesaQr.id]} alt={`Código QR de ${mesaQr.nombre}`} />
          : (
            <div className="admin-qr-placeholder">
              <i className="pi pi-qrcode" aria-hidden="true" />
              <p>Genera el código QR para esta mesa.</p>
            </div>
          )}
        <p>El QR abrirá el menú de pedidos asociado a esta mesa.</p>
        <div className="admin-qr-actions">
          <Button type="button" label="Generar QR" icon="pi pi-sync" onClick={generarQrMesa} />
          <Button
            type="button"
            label="Mostrar QR"
            icon="pi pi-eye"
            outlined
            disabled={!mesaQr || !codigosQr[mesaQr.id]}
            onClick={() => setMostrarQr(true)}
          />
        </div>
        {errorQr && <p className="admin-form-error" role="alert">{errorQr}</p>}
      </div>
    </Dialog>

    </main>
  )
}

export default Admin
