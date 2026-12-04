import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from 'primereact/button'
import { Tag } from 'primereact/tag'
import './Mesas.css'

const Dropdown = lazy(() => import('primereact/dropdown').then((modulo) => ({ default: modulo.Dropdown })))

const mesas = [
    {
        numero: '08',
        pedido: '1042',
        nombre: 'María Gómez',
        hora: '12:35',
        estado: 'En preparación',
        severidad: 'warning',
        metodoPago: 'Tarjeta',
        pagoEstado: 'Pendiente',
    },
    {
        numero: '03',
        pedido: '1043',
        nombre: 'Andrés Ruiz',
        hora: '12:28',
        estado: 'En preparación',
        severidad: 'warning',
        metodoPago: 'Efectivo',
        pagoEstado: 'Al finalizar',
    },
    {
        numero: '02',
        pedido: '1041',
        nombre: 'Laura Pérez',
        hora: '12:21',
        estado: 'Listo para entregar',
        severidad: 'success',
        metodoPago: 'Transferencia',
        pagoEstado: 'Pagado',
    },
    {
        numero: '05',
        pedido: '1040',
        nombre: 'Carlos Mendoza',
        hora: '12:16',
        estado: 'Pedido recibido',
        severidad: 'info',
        metodoPago: 'Pago en mesa',
        pagoEstado: 'Pendiente',
    },
]

const opcionesEstado = [
    { label: 'Todos los estados', value: '' },
    ...[...new Set(mesas.map((mesa) => mesa.estado))].map((estado) => ({
        label: estado,
        value: estado,
    })),
]

const opcionesMetodoPago = [
    { label: 'Todos los métodos', value: '' },
    ...[...new Set(mesas.map((mesa) => mesa.metodoPago))].map((metodoPago) => ({
        label: metodoPago,
        value: metodoPago,
    })),
]

function Mesas() {
    const [estadoFiltro, setEstadoFiltro] = useState('')
    const [metodoPagoFiltro, setMetodoPagoFiltro] = useState('')
    const mesasFiltradas = mesas.filter((mesa) => (
        (!estadoFiltro || mesa.estado === estadoFiltro)
        && (!metodoPagoFiltro || mesa.metodoPago === metodoPagoFiltro)
    ))

    return (
        <main className="mesas-page">
            <header className="mesas-topbar">
                <Link className="mesas-brand" to="/" aria-label="TOQUE, inicio">
                    <span className="mesas-brand-mark" aria-hidden="true">t</span>
                    <span>toque</span>
                </Link>
                <div className="mesas-topbar-note"><span /> PANEL DE MESERO</div>
                <span className="mesas-live"><i /> TURNO ACTIVO</span>
            </header>

            <section className="mesas-content" aria-labelledby="mesas-title">
                <div className="mesas-heading">
                    <div>
                        <p className="mesas-eyebrow"><span /> SERVICIO EN SALÓN</p>
                        <h1 id="mesas-title">Mesas <em>activas.</em></h1>
                        <p>Consulta los pedidos, su estado y la información de pago de cada mesa.</p>
                    </div>
                    <div className="mesas-summary">
                        <strong>{String(mesasFiltradas.length).padStart(2, '0')}</strong>
                        <span>mesas con pedido</span>
                    </div>
                </div>

                <div className="mesas-filters" aria-label="Filtros de mesas">
                    <label className="mesas-filter-field" htmlFor="mesas-filtro-estado">
                        <span>Estado del pedido</span>
                        <Suspense fallback={<span className="mesas-filter-loading">Cargando filtro...</span>}>
                            <Dropdown
                                inputId="mesas-filtro-estado"
                                value={estadoFiltro}
                                options={opcionesEstado}
                                onChange={(event) => setEstadoFiltro(event.value)}
                                optionLabel="label"
                                optionValue="value"
                                aria-label="Filtrar por estado del pedido"
                            />
                        </Suspense>
                    </label>
                    <label className="mesas-filter-field" htmlFor="mesas-filtro-pago">
                        <span>Método de pago</span>
                        <Suspense fallback={<span className="mesas-filter-loading">Cargando filtro...</span>}>
                            <Dropdown
                                inputId="mesas-filtro-pago"
                                value={metodoPagoFiltro}
                                options={opcionesMetodoPago}
                                onChange={(event) => setMetodoPagoFiltro(event.value)}
                                optionLabel="label"
                                optionValue="value"
                                aria-label="Filtrar por método de pago"
                            />
                        </Suspense>
                    </label>
                    {(estadoFiltro || metodoPagoFiltro) && (
                        <Button
                            type="button"
                            className="mesas-clear-filters"
                            label="Limpiar filtros"
                            icon="pi pi-times"
                            text
                            onClick={() => {
                                setEstadoFiltro('')
                                setMetodoPagoFiltro('')
                            }}
                        />
                    )}
                    <span className="mesas-filter-results">
                        {mesasFiltradas.length} {mesasFiltradas.length === 1 ? 'mesa' : 'mesas'}
                    </span>
                </div>

                <div className="mesas-grid">
                    {mesasFiltradas.map((mesa) => (
                        <article className="mesa-card" key={mesa.numero}>
                            <header className="mesa-card-header">
                                <div className="mesa-card-number">
                                    <span>MESA</span>
                                    <strong>{mesa.numero}</strong>
                                </div>
                                <Tag value={mesa.estado} severity={mesa.severidad} className="mesa-status-tag" />
                            </header>

                            <div className="mesa-card-order">
                                <span className="mesa-card-label">PEDIDO</span>
                                <strong>#{mesa.pedido}</strong>
                            </div>

                            <div className="mesa-card-customer">
                                <span className="pi pi-user" aria-hidden="true" />
                                <div>
                                    <span className="mesa-card-label">A nombre de</span>
                                    <strong>{mesa.nombre}</strong>
                                </div>
                                <div className="mesa-card-time">
                                    <span className="pi pi-clock" aria-hidden="true" />
                                    <time>{mesa.hora}</time>
                                </div>
                            </div>

                            <div className="mesa-card-payment">
                                <div>
                                    <span className="mesa-card-label">MÉTODO DE PAGO</span>
                                    <strong><i className="pi pi-wallet" aria-hidden="true" /> {mesa.metodoPago}</strong>
                                </div>
                                <span className={`mesa-payment-status${mesa.pagoEstado === 'Pagado' ? ' is-paid' : ''}`}>
                                    {mesa.pagoEstado}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
                {mesasFiltradas.length === 0 && (
                    <div className="mesas-empty">
                        <i className="pi pi-filter-slash" aria-hidden="true" />
                        <strong>No hay mesas con esos filtros</strong>
                        <span>Prueba otra combinación de estado y método de pago.</span>
                    </div>
                )}
            </section>
        </main>
    )
}

export default Mesas