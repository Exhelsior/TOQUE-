import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Tag } from 'primereact/tag'
import './Pedidos.css'
import ConfirmacionPedido from './ConfirmacionPedido'

const productos = [
    {
        id: 'cold-brew',
        nombre: 'Cold brew',
        descripcion: 'Café de origen, extraído en frío durante 18 horas.',
        precio: 14000,
        categoria: 'Café',
        etiqueta: 'Favorito',
        icono: '🧊',
    },
    {
        id: 'latte-avellana',
        nombre: 'Latte de avellana',
        descripcion: 'Espresso doble, leche cremosa y un toque de avellana.',
        precio: 16000,
        categoria: 'Café',
        etiqueta: 'De la casa',
        icono: '☕',
    },
    {
        id: 'capuccino',
        nombre: 'Capuccino',
        descripcion: 'Espresso intenso con espuma suave y cacao.',
        precio: 13000,
        categoria: 'Café',
        etiqueta: '',
        icono: '☕',
    },
    {
        id: 'sandwich',
        nombre: 'Sándwich de la casa',
        descripcion: 'Pan artesanal, pollo grillado, aguacate y hojas frescas.',
        precio: 24000,
        categoria: 'Comida',
        etiqueta: 'Más pedido',
        icono: '🥪',
    },
    {
        id: 'tostada',
        nombre: 'Tostada de aguacate',
        descripcion: 'Masa madre tostada, aguacate y semillas.',
        precio: 19000,
        categoria: 'Comida',
        etiqueta: 'Vegetariano',
        icono: '🥑',
    },
    {
        id: 'cheesecake',
        nombre: 'Cheesecake de frutos rojos',
        descripcion: 'Cremoso cheesecake con salsa de frutos rojos.',
        precio: 15000,
        categoria: 'Postres',
        etiqueta: '',
        icono: '🍰',
    },
]

const categorias = ['Todos', 'Café', 'Comida', 'Postres']
const formatoPrecio = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
})


function Pedidos() {
    const navigate = useNavigate()
    const { state } = useLocation()
    const pedidosPrevios = state?.pedidos || []
    const [confirmacionVisible, setConfirmacionVisible] = useState(false)
    const [carrito, setCarrito] = useState({})
    const [categoriaActiva, setCategoriaActiva] = useState('Todos')
    const [busqueda, setBusqueda] = useState('')
    const [aviso, setAviso] = useState('')

    const productosFiltrados = productos.filter((producto) => {
        const coincideCategoria = categoriaActiva === 'Todos' || producto.categoria === categoriaActiva
        const termino = busqueda.trim().toLocaleLowerCase('es')
        const coincideBusqueda = `${producto.nombre} ${producto.descripcion}`.toLocaleLowerCase('es').includes(termino)
        return coincideCategoria && coincideBusqueda
    })

    const productosEnCarrito = productos.filter((producto) => carrito[producto.id])
    const cantidadTotal = productosEnCarrito.reduce((total, producto) => total + carrito[producto.id], 0)
    const total = productosEnCarrito.reduce((suma, producto) => suma + producto.precio * carrito[producto.id], 0)
    const productosParaConfirmar = productosEnCarrito.map((producto) => ({
        ...producto,
        cantidad: carrito[producto.id],
    }))

    const actualizarCantidad = (id, cambio) => {
        setCarrito((actual) => {
            const nuevaCantidad = (actual[id] || 0) + cambio
            const siguiente = { ...actual }

            if (nuevaCantidad <= 0) {
                delete siguiente[id]
            } else {
                siguiente[id] = nuevaCantidad
            }

            return siguiente
        })
        setAviso('')
    }

    const confirmarPedido = () => {
        setConfirmacionVisible(true)
        setAviso('')
    }

    const enviarPedido = (nombre) => {
        const ultimoId = pedidosPrevios.reduce(
            (maximo, pedido) => Math.max(maximo, Number(pedido.id) || 0),
            0,
        )
        const pedido = {
            id: String(ultimoId + 1).padStart(4, '0'),
            nombre,
            productos: productosParaConfirmar,
            total,
            pagado: false,
            cancelado: false,
        }

        setConfirmacionVisible(false)
        setCarrito({})
        navigate('/pedido', { state: { pedidos: [...pedidosPrevios, pedido] } })
    }

    return (
        <main className="pedidos-page">
            <header className="pedidos-topbar">
                <a className="pedidos-brand" href="/" aria-label="TOQUE, inicio">
                    <span className="pedidos-brand-mark" aria-hidden="true">t</span>
                    <span>toque</span>
                </a>
                <div className="pedidos-topbar-note"><span /> PEDIDO EN MESA</div>
                <div className="pedidos-topbar-actions">
                    <Button
                        className="pedidos-help-button"
                        type="button"
                        label="Pedir ayuda"
                        icon="pi pi-bell"
                        outlined
                        aria-label="Pedir ayuda a un mesero"
                    />
                    <a className="pedidos-cart-link" href="#mi-carrito" aria-label={`Ver carrito, ${cantidadTotal} productos`}>
                        <span className="pi pi-shopping-bag" aria-hidden="true" />
                        <span>Mi carrito</span>
                        <b>{cantidadTotal}</b>
                    </a>
                </div>
            </header>

            <div className="pedidos-layout">
                <section className="catalogo" aria-labelledby="catalogo-title">
                    <div className="catalogo-heading">
                        <p className="pedidos-eyebrow"><span /> CAFÉ · COMIDA · BUENOS MOMENTOS</p>
                        <h1 id="catalogo-title">Algo rico<br />te está <em>esperando.</em></h1>
                        <p className="catalogo-intro">Explora el menú y agrega tus favoritos al carrito.</p>
                    </div>

                    <div className="catalogo-tools">
                        <div className="catalogo-categorias" aria-label="Filtrar por categoría">
                            {categorias.map((categoria) => (
                                <Button
                                    label={categoria}
                                    className={`categoria-chip${categoriaActiva === categoria ? ' is-active' : ''}`}
                                    key={categoria}
                                    type="button"
                                    outlined={categoriaActiva !== categoria}
                                    aria-pressed={categoriaActiva === categoria}
                                    onClick={() => setCategoriaActiva(categoria)}
                                />
                            ))}
                        </div>
                        <label className="catalogo-search">
                            <span className="pi pi-search" aria-hidden="true" />
                            <span className="sr-only">Buscar en el menú</span>
                            <InputText
                                type="search"
                                placeholder="Buscar algo rico..."
                                value={busqueda}
                                onChange={(event) => setBusqueda(event.target.value)}
                            />
                            {busqueda && (
                                <Button
                                    type="button"
                                    icon="pi pi-times"
                                    text
                                    rounded
                                    aria-label="Limpiar búsqueda"
                                    onClick={() => setBusqueda('')}
                                />
                            )}
                        </label>
                    </div>

                    <div className="catalogo-section-heading">
                        <h2>{categoriaActiva === 'Todos' ? 'El menú' : categoriaActiva}</h2>
                        <span>{productosFiltrados.length} {productosFiltrados.length === 1 ? 'opción' : 'opciones'}</span>
                    </div>

                    {productosFiltrados.length > 0 ? (
                        <div className="productos-grid">
                            {productosFiltrados.map((producto) => (
                                <article className="producto-card" key={producto.id}>
                                    <div className={`producto-art producto-art-${producto.categoria.toLocaleLowerCase('es')}`}>
                                        <span aria-hidden="true">{producto.icono}</span>
                                        {producto.etiqueta && <Tag className="producto-tag" value={producto.etiqueta} />}
                                    </div>
                                    <div className="producto-info">
                                        <div className="producto-title-row">
                                            <h3>{producto.nombre}</h3>
                                            <span className="producto-precio">{formatoPrecio.format(producto.precio)}</span>
                                        </div>
                                        <p>{producto.descripcion}</p>
                                        <Button
                                            className="producto-add"
                                            type="button"
                                            icon="pi pi-plus"
                                            label="Add"
                                            onClick={() => actualizarCantidad(producto.id, 1)}
                                            aria-label={`Agregar ${producto.nombre} al carrito`}
                                        />
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="catalogo-empty">
                            <span className="pi pi-search" aria-hidden="true" />
                            <h3>No encontramos eso</h3>
                            <p>Prueba con otro nombre o elige una categoría diferente.</p>
                        </div>
                    )}
                </section>

                <aside className="carrito-panel" id="mi-carrito" aria-labelledby="carrito-title">
                    <div className="carrito-heading">
                        <div>
                            <p className="pedidos-eyebrow">TU SELECCIÓN</p>
                            <h2 id="carrito-title">Mi carrito</h2>
                        </div>
                        <span className="carrito-count">{cantidadTotal}</span>
                    </div>

                    {productosEnCarrito.length ? (
                        <>
                            <div className="carrito-items">
                                {productosEnCarrito.map((producto) => (
                                    <div className="carrito-item" key={producto.id}>
                                        <div className="carrito-item-icon" aria-hidden="true">{producto.icono}</div>
                                        <div className="carrito-item-info">
                                            <strong>{producto.nombre}</strong>
                                            <span>{formatoPrecio.format(producto.precio * carrito[producto.id])}</span>
                                            <div className="carrito-quantity" aria-label={`Cantidad de ${producto.nombre}`}>
                                                <Button
                                                    text
                                                    rounded
                                                    icon="pi pi-minus"
                                                    className="carrito-quantity-button"
                                                    type="button"
                                                    aria-label={`Quitar uno de ${producto.nombre}`}
                                                    onClick={() => actualizarCantidad(producto.id, -1)}
                                                />
                                                <span>{carrito[producto.id]}</span>
                                                <Button
                                                    text
                                                    rounded
                                                    icon="pi pi-plus"
                                                    className="carrito-quantity-button"
                                                    type="button"
                                                    aria-label={`Agregar uno de ${producto.nombre}`}
                                                    onClick={() => actualizarCantidad(producto.id, 1)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="carrito-total">
                                <span>Subtotal</span>
                                <strong>{formatoPrecio.format(total)}</strong>
                            </div>
                            <p className="carrito-disclaimer">Impuestos incluidos. El total se confirma al finalizar.</p>
                            <Button
                                className="carrito-checkout"
                                type="button"
                                label="Continuar con el pedido"
                                icon="pi pi-arrow-right"
                                iconPos="right"
                                onClick={confirmarPedido}
                            />
                            {aviso && <p className="carrito-notice" role="status">{aviso}</p>}
                        </>
                    ) : (
                        <div className="carrito-empty">
                            <span className="carrito-empty-icon pi pi-shopping-bag" aria-hidden="true" />
                            <h3>Tu carrito está vacío</h3>
                            <p>Cuando encuentres algo que te guste, agrégalo aquí.</p>
                            <a href="#catalogo-title">Explorar el menú <span aria-hidden="true">↗</span></a>
                        </div>
                    )}

                    <div className="carrito-help">
                        <span className="pi pi-heart" aria-hidden="true" />
                        <span>Hecho con cariño,<br />para disfrutar sin prisa.</span>
                    </div>
                </aside>
            </div>
            <ConfirmacionPedido
                visible={confirmacionVisible}
                productos={productosParaConfirmar}
                total={total}
                onCerrar={() => setConfirmacionVisible(false)}
                onConfirmar={enviarPedido}
            />
        </main>
    )
}

export default Pedidos
