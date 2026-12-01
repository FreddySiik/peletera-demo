import { site } from './data/site.js'
import { WhatsAppContact } from './components/WhatsAppContact.jsx'

export default function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio">
          {site.name}
        </a>
        <nav aria-label="Navegación principal">
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero">
          <p className="eyebrow">{site.tagline}</p>
          <h1>{site.name}</h1>
          <p className="lead">{site.description}</p>
          <div className="hero-actions">
            <a className="button primary" href="#contacto">
              Contactar por WhatsApp
            </a>
            <a className="button secondary" href="#servicios">
              Ver servicios
            </a>
          </div>
          <p className="notice">
            Proyecto demo. Todos los textos son ejemplos; no hay datos reales ni número configurado.
          </p>
        </section>

        <section id="servicios" className="section">
          <div className="container">
            <p className="eyebrow">Servicios</p>
            <h2>Ejemplos de servicios</h2>
            <p className="section-note">
              Los textos de abajo son ejemplos, no servicios confirmados. Reemplázalos por lo que la peletera
              ofrece de verdad; lo que no se pueda confirmar, quítalo.
            </p>

            <div className="services-grid">
              {site.services.map((service) => (
                <article className="service-card" key={service.title}>
                  <span className="badge">Ejemplo</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section section-contact">
          <div className="container narrow">
            <p className="eyebrow">Contacto</p>
            <h2>WhatsApp</h2>
            <p>
              Se abre WhatsApp con un mensaje ya escrito. No se envía nada automáticamente; tú pulsas{' '}
              <strong>Enviar</strong>.
            </p>
            <WhatsAppContact
              configuredNumber={site.whatsappNumber}
              message={site.whatsappMessage}
            />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>{site.name} · Proyecto demo; textos de ejemplo, sin datos reales.</p>
      </footer>
    </>
  )
}
