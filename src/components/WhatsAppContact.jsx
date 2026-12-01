import { useMemo, useState } from 'react'

function normalizeWhatsAppNumber(value) {
  return value.replace(/[^\d]/g, '')
}

export function WhatsAppContact({ configuredNumber = '', message }) {
  const [testNumber, setTestNumber] = useState(configuredNumber)
  const number = normalizeWhatsAppNumber(testNumber)
  const text = encodeURIComponent(message)

  const href = useMemo(() => {
    if (!number) return null
    return `https://wa.me/${number}?text=${text}`
  }, [number, text])

  return (
    <div className="whatsapp-box">
      <label htmlFor="whatsapp-number">Número destino o número de prueba</label>
      <input
        id="whatsapp-number"
        type="tel"
        inputMode="tel"
        placeholder="Ej. 5215512345678"
        value={testNumber}
        onChange={(event) => setTestNumber(event.target.value)}
      />

      <p className="hint">
        Usa código de país, sin <code>+</code>, espacios ni guiones. Número destino configurado:{' '}
        {normalizeWhatsAppNumber(configuredNumber) || 'pendiente'}.
      </p>

      {href ? (
        <a className="button primary whatsapp-button" href={href} target="_blank" rel="noreferrer">
          Abrir WhatsApp con mensaje
        </a>
      ) : (
        <button className="button primary whatsapp-button" type="button" disabled>
          Abrir WhatsApp con mensaje
        </button>
      )}

      <p className="notice">
        <strong>Demo honesta:</strong> <code>wa.me</code> no envía el mensaje por ti. Abre WhatsApp con el mensaje
        prellenado; debes pulsar Enviar. No garantiza entrega, lectura ni respuesta. Si pruebas con tu propio número,
        te envías el mensaje a ti.
      </p>
    </div>
  )
}
