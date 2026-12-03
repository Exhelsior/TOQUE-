import { useState } from 'react'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { InputText } from 'primereact/inputtext'
import './ConfirmacionPedido.css'

const formatoPrecio = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
})

function ConfirmacionPedido({ visible, productos, total, onCerrar, onConfirmar }) {
    const [nombre, setNombre] = useState('')
    const [errorNombre, setErrorNombre] = useState('')

    const validarYConfirmar = (event) => {
        event.preventDefault()
        const nombreLimpio = nombre.trim()

        if (!nombreLimpio) {
            setErrorNombre('Escribe tu nombre para continuar.')
            return
        }

        setErrorNombre('')
        onConfirmar(nombreLimpio)
    }

    return (
        <Dialog
            header="Revisa tu pedido"
            visible={visible}
            onHide={onCerrar}
            modal
            className="confirmacion-dialog"
            breakpoints={{ '640px': '95vw' }}
            style={{ width: 'min(480px, 90vw)' }}
            footer={
                <div className="confirmacion-dialog-footer">
                    <Button label="Volver al carrito" outlined type="button" onClick={onCerrar} />
                    <Button label="Confirmar pedido" type="submit" form="confirmacion-pedido-form" />
                </div>
            }
        >
            <form id="confirmacion-pedido-form" className="confirmacion-form" onSubmit={validarYConfirmar}>
                <p className="confirmacion-intro">Revisa los productos e indica tu nombre para identificar tu pedido.</p>

                <div className="confirmacion-campo">
                    <label htmlFor="nombre-pedido">¿A nombre de quién va el pedido?</label>
                    <InputText
                        id="nombre-pedido"
                        name="nombre"
                        value={nombre}
                        onChange={(event) => {
                            setNombre(event.target.value)
                            setErrorNombre('')
                        }}
                        placeholder="Tu nombre"
                        autoComplete="given-name"
                        maxLength={60}
                        required
                        aria-invalid={Boolean(errorNombre)}
                        aria-describedby={errorNombre ? 'nombre-pedido-error' : undefined}
                    />
                    {errorNombre && <small id="nombre-pedido-error" className="confirmacion-error" role="alert">{errorNombre}</small>}
                </div>

                <ul className="confirmacion-productos">
                    {productos.map((producto) => (
                        <li key={producto.id}>
                            <span>{producto.cantidad} × {producto.nombre}</span>
                            <strong>{formatoPrecio.format(producto.precio * producto.cantidad)}</strong>
                        </li>
                    ))}
                </ul>

                <p className="confirmacion-total">
                    <span>Total</span>
                    <strong>{formatoPrecio.format(total)}</strong>
                </p>
            </form>
        </Dialog>
    )
}

export default ConfirmacionPedido