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
          <p className="notice">Proyecto demo. Sin número real, sin cliente real, sin fotos reales.</p>
        </section>

        <section id="servicios" className="section">
          <div className="container">
            <p className="eyebrow">Servicios</p>
            <h2>Ejemplos editables</h2>
            <p className="section-note">
              Los servicios de abajo son ejemplos. Reemplázalos por los servicios reales de la peletera.
            </p>

            <div className="services-grid">
              {site.services.map((service) => (
                <article className="service-card" key={service.title}>
                  <span className="badge">Demo</span>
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
              Abre WhatsApp con un mensaje prellenado. No se envía automáticamente; debes pulsar <strong>Enviar</strong>.
            </p>
            <WhatsAppContact
              configuredNumber={site.whatsappNumber}
              message={site.whatsappMessage}
            />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>{site.name} · Proyecto demo sin datos reales.</p>
      </footer>
    </>
  )
}
