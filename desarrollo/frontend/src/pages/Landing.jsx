import './Landing.css'

const estados = [
  { numero: '01', titulo: 'Pedido recibido', detalle: 'Tu pedido ya está en el sistema.', estado: 'completado' },
  { numero: '02', titulo: 'En preparación', detalle: 'El equipo está preparando tu orden.', estado: 'actual' },
  { numero: '03', titulo: 'Listo para disfrutar', detalle: 'Te avisaremos cuando esté listo.', estado: '' },
]

function Landing() {
  return (
    <main className="landing-page">
      <header className="landing-topbar">
        <a className="landing-brand" href="#inicio" aria-label="TOQUE, inicio">
          <span className="landing-brand-mark" aria-hidden="true">t</span>
          <span>toque</span>
        </a>

        <nav className="landing-nav" aria-label="Navegación principal">
          <a href="#qr">QR</a>
          <a href="#estados">Estados</a>
          <a href="#ayuda">Ayuda</a>
          <a className="landing-nav-primary" href="/pedidos">Pedir</a>
        </nav>
      </header>

      <section className="landing-hero" id="inicio">
        <div className="landing-hero-copy">
          <p className="landing-eyebrow"><span /> TU MESA · TU PEDIDO · TU TIEMPO</p>
          <h1>
            Disfruta el momento.<br />
            Tu pedido, <em>siempre</em><br />
            bajo control.
          </h1>
          <p className="landing-intro">
            Pide desde el QR de tu mesa y mantente al tanto en todo momento de lo que ordenaste.
            Sigue cada paso y paga cuando quieras, sin esperar la cuenta y sin salir del restaurante.
          </p>
          <div className="landing-actions" id="pedir">
            <a className="landing-button landing-button-primary" href="#qr">Pedir desde mi mesa <span aria-hidden="true">↗</span></a>
            <a className="landing-button landing-button-secondary" href="#estados">Ver cómo funciona</a>
          </div>
          <p className="landing-assurance">
            <span>ESCANEA</span><i /> <span>ORDENA</span><i /> <span>SIGUE TU PEDIDO</span><i /> <span>PAGA A TU RITMO</span>
          </p>
        </div>

        <div className="landing-preview" aria-label="Ejemplo de seguimiento de pedido">
          <div className="preview-window">
            <div className="preview-topline">
              <span>MI MESA <b>·</b> MESA 08</span>
              <span className="preview-live"><i /> ACTUALIZADO</span>
            </div>
            <div className="preview-order">
              <div className="preview-order-head">
                <div>
                  <span className="preview-label">PEDIDO #1042</span>
                  <h2>Hola, María</h2>
                </div>
                <span className="preview-count">3 ARTÍCULOS</span>
              </div>

              <div className="preview-status">
                <div className="preview-status-line">
                  {estados.map((paso) => (
                    <span className={`preview-status-dot ${paso.estado}`} key={paso.numero} />
                  ))}
                </div>
                <div className="preview-status-copy">
                  {estados.map((paso) => (
                    <div className={paso.estado ? 'is-reached' : ''} key={paso.numero}>
                      <strong>{paso.titulo}</strong>
                      <span>{paso.detalle}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="preview-items">
                <div><span>Cold brew <small>× 2</small></span><strong>$ 28.000</strong></div>
                <div><span>Sándwich de la casa <small>× 1</small></span><strong>$ 18.000</strong></div>
                <div className="preview-discount"><span>Descuento QR</span><strong>− $ 4.600</strong></div>
              </div>

              <div className="preview-total">
                <span>TOTAL DEL PEDIDO</span>
                <strong>$ 41.400</strong>
              </div>

              <div className="preview-pay">
                <span className="preview-pay-icon" aria-hidden="true">✓</span>
                <span><strong>¿Ya quieres pagar?</strong><small>Puedes hacerlo desde tu mesa, cuando quieras.</small></span>
                <span className="preview-pay-arrow" aria-hidden="true">↗</span>
              </div>
            </div>
          </div>

          <div className="preview-note">
            <span className="preview-note-icon" aria-hidden="true">●</span>
            <span><strong>Tu pedido, en vivo</strong><small>Del restaurante a tu mesa, paso a paso.</small></span>
          </div>
        </div>
      </section>

      <section className="landing-steps" aria-label="Cómo funciona TOQUE">
        <div className="landing-steps-heading" id="qr">
          <p className="landing-eyebrow">FÁCIL DESDE TU MESA</p>
          <h2>Todo en tus manos.</h2>
        </div>
        <article className="landing-step">
          <span>01 / QR</span>
          <h3>Abre el menú</h3>
          <p>Escanea el código QR de tu mesa y explora lo que ofrece el restaurante.</p>
        </article>
        <article className="landing-step" id="estados">
          <span>02 / ESTADOS</span>
          <h3>Sigue tu orden</h3>
          <p>Consulta el avance de tu pedido desde que lo envías hasta que está listo.</p>
        </article>
        <article className="landing-step" id="ayuda">
          <span>03 / PAGO</span>
          <h3>Paga a tu ritmo</h3>
          <p>Paga desde tu mesa cuando quieras. Si necesitas ayuda, nuestro equipo está cerca.</p>
        </article>
      </section>

      <footer className="landing-footer">
        <a className="landing-brand" href="#inicio" aria-label="Volver al inicio">
          <span className="landing-brand-mark" aria-hidden="true">t</span>
          <span>toque</span>
        </a>
        <span>DISFRUTA. NOSOTROS NOS ENCARGAMOS DEL RESTO.</span>
      </footer>
    </main>
  )
}

export default Landing