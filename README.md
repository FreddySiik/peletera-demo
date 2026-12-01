# Peletera Demo

Proyecto demo. No es una peletera real, no tiene cliente real, no tiene número de WhatsApp configurado, no incluye fotos reales.

Construido con React + Vite.

## Servicios

Los servicios en `src/data/site.js` son ejemplos editables. Reemplazar por servicios reales antes de publicar como proyecto no demo.

## Textos

- Todos los textos visibles son **ejemplos**, no datos reales. Están marcados como tales en la página.
- Están escritos en tono natural y breve, sin lenguaje de marketing ni relleno. No inventan hechos, precios, plazos, materiales ni números.
- Cualquier texto **sujeto a la realidad** hay que verificarlo contra el proyecto real antes de publicar; si no se puede confirmar, **quitarlo** en vez de inventarlo.
- Si al editar un texto suena genérico o "de IA" (frases hechas, adjetivos vacíos, repeticiones), reescribirlo con palabras sencillas.

## Contacto WhatsApp

`src/components/WhatsAppContact.jsx`

- Usa `https://wa.me/NUMERO?text=MENSAJE`.
- No envía mensaje automáticamente; abre WhatsApp con texto prellenado.
- El visitante debe pulsar Enviar.
- `src/data/site.js` → `whatsappNumber`.
- Formato número: código de país, sin `+`, espacios ni guiones.
- Sin número configurado, el botón queda desactivado.
- Modo prueba: visitante puede introducir su propio número.
- No garantiza entrega, lectura ni respuesta.

## Requisitos

- Node.js 20+
- npm

## Local

En PowerShell en Windows:

```powershell
npm.cmd install
npm.cmd run dev
```

## Build

```powershell
npm.cmd run build
npm.cmd run preview
```

Salida estática en `dist/`.

## Editar

- Datos/servicios/número: `src/data/site.js`
- Layout: `src/App.jsx`
- WhatsApp: `src/components/WhatsAppContact.jsx`
- Estilos: `src/styles.css`

## Pendientes

- Nombre real.
- Servicios reales.
- Número WhatsApp real.
- Fotos reales o eliminar espacio de imágenes.
- Deploy separado.
- Agregar tarjeta en portafolio con repo + demo.
