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
      <label htmlFor="whatsapp-number">Número de WhatsApp (destino o prueba)</label>
      <input
        id="whatsapp-number"
        type="tel"
        inputMode="tel"
        placeholder="Código de país + número"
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
        <code>wa.me</code> no envía el mensaje por ti: abre WhatsApp con el texto ya puesto y tú pulsas Enviar. No hay
        garantía de entrega, lectura ni respuesta. Si pruebas con tu propio número, el mensaje te llega a ti.
      </p>
    </div>
  )
}
