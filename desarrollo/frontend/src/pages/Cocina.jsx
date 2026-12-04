import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import './Cocina.css'

const estados = [
    { id: 'recibido', titulo: 'Por preparar', icono: 'pi pi-inbox' },
    { id: 'preparando', titulo: 'En preparación', icono: 'pi pi-spin pi-spinner' },
    { id: 'listo', titulo: 'Listos', icono: 'pi pi-check-circle' },
]

const recetas = {
    'cold-brew': {
        ingredientes: ['Café molido grueso', 'Agua fría', 'Hielo'],
        preparacion: 'Deja infusionar el café en agua fría durante 18 horas. Filtra y sirve con hielo.',
    },
    'latte-avellana': {
        ingredientes: ['Espresso doble', 'Leche', 'Sirope de avellana'],
        preparacion: 'Prepara el espresso, añade el sirope y completa con leche vaporizada.',
    },
    capuccino: {
        ingredientes: ['Espresso', 'Leche', 'Espuma de leche', 'Cacao'],
        preparacion: 'Sirve el espresso y agrega partes iguales de leche vaporizada y espuma. Termina con cacao.',
    },
    sandwich: {
        ingredientes: ['Pan artesanal', 'Pollo', 'Aguacate', 'Hojas frescas'],
        preparacion: 'Grilla el pollo. Tuesta el pan y arma el sándwich con aguacate y hojas frescas.',
    },
    tostada: {
        ingredientes: ['Pan de masa madre', 'Aguacate', 'Semillas'],
        preparacion: 'Tuesta el pan, agrega el aguacate y termina con semillas.',
    },
    cheesecake: {
        ingredientes: ['Cheesecake', 'Salsa de frutos rojos'],
        preparacion: 'Sirve una porción fría y acompaña con salsa de frutos rojos.',
    },
}

const pedidos = [
    {
        id: '1042',
        nombre: 'María Gómez',
        mesa: 'Mesa 08',
        hora: '12:35',
        estado: 'recibido',
        productos: [
            { id: 'sandwich', nombre: 'Sándwich de la casa', cantidad: 1, icono: '🥪' },
            { id: 'capuccino', nombre: 'Capuccino', cantidad: 2, icono: '☕' },
        ],
    },
    {
        id: '1043',
        nombre: 'Andrés Ruiz',
        mesa: 'Mesa 03',
        hora: '12:28',
        estado: 'preparando',
        productos: [
            { id: 'latte-avellana', nombre: 'Latte de avellana', cantidad: 2, icono: '☕' },
            { id: 'tostada', nombre: 'Tostada de aguacate', cantidad: 1, icono: '🥑' },
        ],
    },
    {
        id: '1041',
        nombre: 'Laura Pérez',
        mesa: 'Mesa 02',
        hora: '12:21',
        estado: 'listo',
        productos: [
            { id: 'cold-brew', nombre: 'Cold brew', cantidad: 1, icono: '🧊' },
            { id: 'cheesecake', nombre: 'Cheesecake de frutos rojos', cantidad: 1, icono: '🍰' },
        ],
    },
    {
        id: '1040',
        nombre: 'Carlos Mendoza',
        mesa: 'Mesa 05',
        hora: '12:16',
        estado: 'preparando',
        productos: [
            { id: 'sandwich', nombre: 'Sándwich de la casa', cantidad: 2, icono: '🥪' },
        ],
    },
]

function Cocina() {
    const [pedidoSeleccionadoId, setPedidoSeleccionadoId] = useState(null)
    const [recetaProducto, setRecetaProducto] = useState(null)
    const pedidoSeleccionado = pedidos.find((pedido) => pedido.id === pedidoSeleccionadoId)

    return (
        <main className="cocina-page">
            <header className="cocina-topbar">
                <Link className="cocina-brand" to="/" aria-label="TOQUE, inicio">
                    <span className="cocina-brand-mark" aria-hidden="true">t</span>
                    <span>toque</span>
                </Link>
                <div className="cocina-topbar-note"><span /> PANEL DE COCINA</div>
                <span className="cocina-live"><i /> EN VIVO</span>
            </header>

            <section className="cocina-content" aria-labelledby="cocina-title">
                <div className="cocina-heading">
                    <div>
                        <p className="cocina-eyebrow"><span /> COMANDAS DEL RESTAURANTE</p>
                        <h1 id="cocina-title">Pase de <em>cocina.</em></h1>
                        <p>Revisa las comandas y consulta el detalle de cada pedido.</p>
                    </div>
                    <div className="cocina-total">
                        <strong>{pedidos.filter((pedido) => pedido.estado !== 'listo').length}</strong>
                        <span>pedidos activos</span>
                    </div>
                </div>

                <div className="cocina-board">
                    {estados.map((estado) => {
                        const pedidosEnEstado = pedidos
                            .filter((pedido) => (pedido.estado || 'recibido') === estado.id)

                        return (
                            <section className={`cocina-column cocina-column-${estado.id}`} key={estado.id}>
                                <header className="cocina-column-heading">
                                    <div>
                                        <span className="cocina-column-icon"><i className={estado.icono} aria-hidden="true" /></span>
                                        <h2>{estado.titulo}</h2>
                                    </div>
                                    <span className="cocina-column-count">{pedidosEnEstado.length}</span>
                                </header>

                                <div className="cocina-order-list">
                                    {pedidosEnEstado.map((pedido) => {
                                        const cantidad = (pedido.productos || []).reduce(
                                            (total, producto) => total + (Number(producto.cantidad) || 0),
                                            0,
                                        )
                                        const esListo = pedido.estado === 'listo'

                                        return (
                                            <article className="cocina-order" key={pedido.id}>
                                                <button
                                                    type="button"
                                                    className="cocina-order-summary"
                                                    onClick={() => setPedidoSeleccionadoId(pedido.id)}
                                                    aria-label={`Ver pedido ${pedido.id} de ${pedido.nombre || 'cliente'}, ${pedido.mesa || 'sin mesa asignada'}`}
                                                >
                                                    <span className="cocina-order-meta">
                                                        <span>#{pedido.id}</span>
                                                        <span>{pedido.hora}</span>
                                                    </span>
                                                    <span className="cocina-table-number">
                                                        {pedido.mesa?.replace(/^Mesa\s*/i, '') || '—'}
                                                    </span>
                                                    <strong className="cocina-order-name">{pedido.nombre || 'Cliente'}</strong>
                                                    <span className="cocina-order-items">
                                                        {cantidad} {cantidad === 1 ? 'producto' : 'productos'}
                                                        <i className="pi pi-arrow-up-right" aria-hidden="true" />
                                                    </span>
                                                </button>
                                                <Button
                                                    className={`cocina-advance${esListo ? ' is-ready' : ''}`}
                                                    type="button"
                                                    label={esListo ? 'Pedido listo' : estado.id === 'recibido' ? 'Empezar a preparar' : 'Marcar como listo'}
                                                    icon={esListo ? 'pi pi-check' : 'pi pi-arrow-right'}
                                                    iconPos="right"
                                                    disabled={esListo}
                                                />
                                            </article>
                                        )
                                    })}

                                    {pedidosEnEstado.length === 0 && (
                                        <div className="cocina-column-empty">
                                            <i className="pi pi-inbox" aria-hidden="true" />
                                            <p>{estado.id === 'recibido' ? 'No hay pedidos nuevos.' : 'Todavía no hay pedidos aquí.'}</p>
                                        </div>
                                    )}
                                </div>
                            </section>
                        )
                    })}
                </div>
            </section>

            <Dialog
                className="cocina-dialog"
                header={pedidoSeleccionado ? `Pedido #${pedidoSeleccionado.id}` : 'Detalle del pedido'}
                visible={Boolean(pedidoSeleccionado)}
                onHide={() => setPedidoSeleccionadoId(null)}
                modal
                breakpoints={{ '640px': '95vw' }}
                style={{ width: 'min(520px, 90vw)' }}
            >
                {pedidoSeleccionado && (
                    <div className="cocina-detail">
                        <div className="cocina-detail-customer">
                            <span className="pi pi-user" aria-hidden="true" />
                            <div>
                                <strong>{pedidoSeleccionado.nombre || 'Cliente'}</strong>
                                <span>{pedidoSeleccionado.mesa} · {pedidoSeleccionado.hora}</span>
                            </div>
                        </div>

                        <h3>Productos del pedido</h3>
                        <ul className="cocina-detail-items">
                            {(pedidoSeleccionado.productos || []).map((producto) => (
                                <li key={producto.id}>
                                    <span className="cocina-detail-icon" aria-hidden="true">{producto.icono || '🍽️'}</span>
                                    <span>
                                        <strong>{producto.nombre}</strong>
                                        <small>Cantidad: {producto.cantidad}</small>
                                    </span>
                                    <Button
                                        type="button"
                                        className="cocina-recipe-button"
                                        label="Ver receta"
                                        icon="pi pi-book"
                                        text
                                        onClick={() => setRecetaProducto(producto)}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </Dialog>

            <Dialog
                className="cocina-dialog cocina-recipe-dialog"
                header={recetaProducto ? `Receta · ${recetaProducto.nombre}` : 'Receta'}
                visible={Boolean(recetaProducto)}
                onHide={() => setRecetaProducto(null)}
                modal
                breakpoints={{ '640px': '95vw' }}
                style={{ width: 'min(480px, 90vw)' }}
            >
                {recetaProducto && (() => {
                    const receta = recetas[recetaProducto.id]
                    return receta ? (
                        <div className="cocina-recipe">
                            <h3>Ingredientes</h3>
                            <ul>{receta.ingredientes.map((ingrediente) => <li key={ingrediente}>{ingrediente}</li>)}</ul>
                            <h3>Preparación</h3>
                            <p>{receta.preparacion}</p>
                        </div>
                    ) : (
                        <p className="cocina-recipe-unavailable">No hay una receta disponible para este producto.</p>
                    )
                })()}
            </Dialog>
        </main>
    )
}

export default Cocina
