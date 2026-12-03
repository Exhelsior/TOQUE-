import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { Tag } from 'primereact/tag'
import { Timeline } from 'primereact/timeline'
import './SeguimientoPedido.css'

const formatoPrecio = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
})

const pasosPedido = [
    {
        estado: 'confirmado',
        titulo: 'Pedido confirmado',
        detalle: 'Recibimos tu pedido y lo estamos enviando al equipo.',
        icono: 'pi pi-check',
    },
    {
        estado: 'preparacion',
        titulo: 'En preparación',
        detalle: 'El equipo comenzará a preparar tu orden.',
        icono: 'pi pi-spin pi-spinner',
    },
    {
        estado: 'listo',
        titulo: 'Listo para disfrutar',
        detalle: 'Te avisaremos cuando tu pedido esté listo.',
        icono: 'pi pi-bell',
    },
]

function SeguimientoPedido() {
    const { state } = useLocation()
    const navigate = useNavigate()
    const [pedidos, setPedidos] = useState(() => state?.pedidos || (state?.pedido ? [state.pedido] : []))
    const [cancelarId, setCancelarId] = useState(null)
    const [pagarId, setPagarId] = useState(null)
    const [finalizarVisible, setFinalizarVisible] = useState(false)
    const pedidoParaCancelar = pedidos.find((pedido) => pedido.id === cancelarId)
    const pedidoParaPagar = pedidos.find((pedido) => pedido.id === pagarId)
    const puedeAgregarPedido = pedidos.some((pedido) => !pedido.pagado && !pedido.cancelado)
    const irAlMenu = () => navigate('/pedidos', { state: { pedidos } })
    const finalizarSalida = () => {
        setPedidos([])
        setFinalizarVisible(false)
        sessionStorage.removeItem('pedidos')
        window.history.replaceState({}, '', '/')
        window.location.replace('/')
    }

    if (!pedidos.length) {
        return (
            <main className="seguimiento-page">
                <header className="pedidos-topbar">
                    <Link className="pedidos-brand" to="/" aria-label="TOQUE, inicio">
                        <span className="pedidos-brand-mark" aria-hidden="true">t</span>
                        <span>toque</span>
                    </Link>
                </header>
                <section className="seguimiento-vacio">
                    <span className="pi pi-receipt" aria-hidden="true" />
                    <h1>No encontramos tu pedido</h1>
                    <p>Vuelve al menú para crear un pedido y seguir su estado aquí.</p>
                    <Button label="Ir al menú" icon="pi pi-arrow-left" onClick={() => navigate('/pedidos')} />
                </section>
            </main>
        )
    }

    return (
        <main className="seguimiento-page">
            <header className="pedidos-topbar">
                <Link className="pedidos-brand" to="/" aria-label="TOQUE, inicio">
                    <span className="pedidos-brand-mark" aria-hidden="true">t</span>
                    <span>toque</span>
                </Link>
                <div className="pedidos-topbar-note"><span /> PEDIDO EN MESA</div>
                <div className="seguimiento-topbar-actions">
                    {puedeAgregarPedido && (
                        <Button
                            className="seguimiento-volver"
                            label="Hacer otro pedido"
                            icon="pi pi-plus"
                            text
                            onClick={irAlMenu}
                        />
                    )}
                    <Button
                        className="seguimiento-finalizar"
                        label="Terminar y salir"
                        icon="pi pi-sign-out"
                        outlined
                        type="button"
                        onClick={() => setFinalizarVisible(true)}
                    />
                </div>
            </header>

            <div className="seguimiento-layout">
                <div className="seguimiento-heading">
                    <p className="pedidos-eyebrow"><span /> ACTUALIZACIÓN DEL PEDIDO</p>
                    <h1 id="seguimiento-title">Tus pedidos</h1>
                    <p>Sigue el estado y revisa el resumen de cada pedido que has confirmado.</p>
                </div>

                <div className="seguimiento-orders" aria-labelledby="seguimiento-title">
                    {pedidos.map((pedido, index) => {
                        const pasos = pedido.cancelado
                            ? [
                                ...pasosPedido.slice(0, 1),
                                {
                                    estado: 'cancelado',
                                    titulo: 'Pedido cancelado',
                                    detalle: 'El pedido fue cancelado. Si necesitas ayuda, habla con el equipo.',
                                    icono: 'pi pi-times',
                                },
                            ]
                            : pasosPedido

                        const renderMarcador = (paso) => (
                            <span className={`seguimiento-marker ${paso.estado}`}>
                                <i className={paso.icono} aria-hidden="true" />
                            </span>
                        )

                        const renderContenido = (paso, pasoIndex) => {
                            const actual = pasoIndex === 0 && !pedido.cancelado
                            return (
                                <article className={`seguimiento-evento${actual ? ' es-actual' : ''}`}>
                                    <div className="seguimiento-evento-heading">
                                        <h3>{paso.titulo}</h3>
                                        {actual && <Tag value="ACTUAL" severity="info" />}
                                    </div>
                                    <p>{paso.detalle}</p>
                                </article>
                            )
                        }

                        const estadoPedido = pedido.cancelado
                            ? { value: 'CANCELADO', severity: 'danger' }
                            : pedido.pagado
                                ? { value: 'PAGADO', severity: 'success' }
                                : { value: 'PENDIENTE DE PAGO', severity: 'warning' }

                        return (
                            <article className="seguimiento-order" key={pedido.id}>
                                <div className="seguimiento-order-heading">
                                    <div>
                                        <span className="seguimiento-card-kicker">PEDIDO {String(index + 1).padStart(2, '0')}</span>
                                        <h2>#{pedido.id}</h2>
                                        <p className="seguimiento-nombre">
                                            Pedido realizado por <strong>{pedido.nombre || 'Nombre no disponible'}</strong>
                                        </p>
                                    </div>
                                    <Tag
                                        className="seguimiento-status"
                                        value={estadoPedido.value}
                                        severity={estadoPedido.severity}
                                    />
                                </div>

                                <div className="seguimiento-order-layout">
                                    <section className="seguimiento-main" aria-label={`Estado del pedido ${pedido.id}`}>
                                        <section className="seguimiento-card seguimiento-timeline-card">
                                            <div className="seguimiento-card-heading">
                                                <div>
                                                    <span className="seguimiento-card-kicker">EN QUÉ VAMOS</span>
                                                    <h3>{pedido.cancelado ? 'Pedido cancelado' : 'Tu pedido está confirmado'}</h3>
                                                </div>
                                                <span className={`seguimiento-live${pedido.cancelado ? ' is-cancelled' : ''}`}>
                                                    <i /> {pedido.cancelado ? 'FINALIZADO' : 'EN CURSO'}
                                                </span>
                                            </div>
                                            <Timeline
                                                value={pasos}
                                                align="left"
                                                marker={renderMarcador}
                                                content={renderContenido}
                                                className="seguimiento-timeline"
                                            />
                                        </section>
                                        <div className="seguimiento-nota">
                                            <span className="pi pi-info-circle" aria-hidden="true" />
                                            <p>El estado se actualizará cuando el equipo del restaurante avance tu pedido.</p>
                                        </div>
                                    </section>

                                    <aside className="seguimiento-resumen" aria-label={`Resumen del pedido ${pedido.id}`}>
                                        <div className="seguimiento-resumen-heading">
                                            <div>
                                                <span className="seguimiento-card-kicker">TU ORDEN</span>
                                                <h3>Resumen</h3>
                                            </div>
                                            <span className="seguimiento-count">
                                                {pedido.productos.reduce((sum, producto) => sum + producto.cantidad, 0)}
                                            </span>
                                        </div>

                                        <ul className="seguimiento-productos">
                                            {pedido.productos.map((producto) => (
                                                <li key={producto.id}>
                                                    <span className="seguimiento-producto-icono" aria-hidden="true">{producto.icono}</span>
                                                    <span className="seguimiento-producto-detalle">
                                                        <strong>{producto.nombre}</strong>
                                                        <small>{producto.cantidad} × {formatoPrecio.format(producto.precio)}</small>
                                                    </span>
                                                    <strong className="seguimiento-producto-total">
                                                        {formatoPrecio.format(producto.cantidad * producto.precio)}
                                                    </strong>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="seguimiento-total">
                                            <span>Total del pedido</span>
                                            <strong>{formatoPrecio.format(pedido.total)}</strong>
                                        </div>

                                        <div className="seguimiento-acciones">
                                            <Button
                                                label="Pagar"
                                                icon="pi pi-wallet"
                                                className="seguimiento-pagar"
                                                disabled={pedido.cancelado || pedido.pagado}
                                                onClick={() => setPagarId(pedido.id)}
                                            />
                                            {!pedido.cancelado && !pedido.pagado && (
                                                <Button
                                                    label="Cancelar pedido"
                                                    icon="pi pi-times"
                                                    outlined
                                                    className="seguimiento-cancelar"
                                                    onClick={() => setCancelarId(pedido.id)}
                                                />
                                            )}
                                        </div>
                                        <p className="seguimiento-ayuda">¿Necesitas ayuda? Acércate al equipo del restaurante.</p>
                                    </aside>
                                </div>
                            </article>
                        )
                    })}

                    {puedeAgregarPedido && (
                        <Button
                            className="seguimiento-nuevo-pedido"
                            label="Hacer otro pedido"
                            icon="pi pi-plus"
                            outlined
                            onClick={irAlMenu}
                        />
                    )}
                </div>
            </div>

            <Dialog
                header="¿Cancelar este pedido?"
                visible={Boolean(pedidoParaCancelar)}
                onHide={() => setCancelarId(null)}
                modal
                className="seguimiento-dialog"
                style={{ width: 'min(430px, 92vw)' }}
                footer={
                    <div className="seguimiento-dialog-footer">
                        <Button label="Seguir con mi pedido" outlined onClick={() => setCancelarId(null)} />
                        <Button
                            label="Sí, cancelar"
                            severity="danger"
                            onClick={() => {
                                setPedidos((actuales) => actuales.map((pedido) => (
                                    pedido.id === cancelarId ? { ...pedido, cancelado: true } : pedido
                                )))
                                setCancelarId(null)
                            }}
                        />
                    </div>
                }
            >
                <p>¿Estás seguro? El equipo del restaurante ya recibió tu pedido.</p>
            </Dialog>

            <Dialog
                header="Pagar pedido"
                visible={Boolean(pedidoParaPagar)}
                onHide={() => setPagarId(null)}
                modal
                className="seguimiento-dialog"
                style={{ width: 'min(430px, 92vw)' }}
                footer={<Button label="Entendido" onClick={() => setPagarId(null)} />}
            >
                <div className="seguimiento-pago-info">
                    <span className="pi pi-wallet" aria-hidden="true" />
                    <p>
                        El pago en línea aún no está disponible. Puedes pagar los{' '}
                        {formatoPrecio.format(pedidoParaPagar?.total || 0)} directamente con el equipo del restaurante.
                    </p>
                </div>
            </Dialog>

            <Dialog
                header="¿Terminar la atención?"
                visible={finalizarVisible}
                onHide={() => setFinalizarVisible(false)}
                modal
                className="seguimiento-dialog"
                style={{ width: 'min(430px, 92vw)' }}
                footer={
                    <div className="seguimiento-dialog-footer">
                        <Button label="Seguir aquí" outlined onClick={() => setFinalizarVisible(false)} />
                        <Button
                            label="Sí, terminar y salir"
                            severity="danger"
                            icon="pi pi-sign-out"
                            type="button"
                            onClick={finalizarSalida}
                        />
                    </div>
                }
            >
                <p>Se borrarán los datos de los pedidos de esta sesión antes de salir.</p>
            </Dialog>
        </main>
    )
}

export default SeguimientoPedido
