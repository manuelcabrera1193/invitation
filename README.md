# Invitación de Cumpleaños - Alexa Victoria

Una aplicación web moderna y mágica para la invitación del 5° cumpleaños de Alexa Victoria Cabrera Ramírez, con tema de Princesas de Disney.

## 🚀 Características

- ✨ Diseño elegante inspirado en princesas de Disney
- 🎨 Paleta de colores rosado pastel, blanco, dorado y toques lilas/celestes
- 📱 Totalmente responsivo (móvil, tablet y escritorio)
- 🎭 Animaciones mágicas y suaves con efectos de partículas avanzados
- ⏰ Contador regresivo en tiempo real
- 📅 Integración con Google Calendar
- 💌 Confirmación de asistencia vía WhatsApp
- 🎁 Sección de regalos opcionales
- 📸 Galería con carousel interactivo y automático
- 🔗 Personalización mediante parámetros URL
- 🎵 Música de fondo opcional con controles
- 🌙 Modo oscuro/claro con toggle
- 🖼️ Imágenes de castillos y princesas de fondo
- 👥 Sección de invitados personalizada con nombres y pases

## 🛠️ Tecnologías

- React 18
- TypeScript
- Vite
- CSS3 con animaciones modernas

## 📦 Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Construye para producción:
```bash
npm run build
```

## 🔧 Configuración

Todas las configuraciones del evento se encuentran centralizadas en el archivo `src/constants/eventConfig.ts`. 

### Personalizar el evento

Edita `src/constants/eventConfig.ts` y actualiza los siguientes valores:

- `EVENT_DATE`: Fecha y hora de inicio del evento (formato: `new Date('YYYY-MM-DDTHH:mm:ss')`)
- `EVENT_END_DATE`: Fecha y hora de finalización del evento
- `EVENT_LOCATION`: Nombre del lugar del evento
- `EVENT_ADDRESS`: Dirección completa del evento
- `WHATSAPP_NUMBER`: Número de WhatsApp para confirmaciones (sin espacios ni caracteres especiales)
- `EVENT_TITLE`: Título del evento para el calendario
- `EVENT_DESCRIPTION`: Descripción del evento
- `BIRTHDAY_GIRL_NAME`: Nombre completo de la cumpleañera
- `BIRTHDAY_AGE`: Edad que cumple

### Agregar fotos

Consulta el archivo `IMAGENES.md` para una guía completa sobre dónde colocar las imágenes y qué nombres usar.

**Resumen rápido:**
- Fotos del carousel: `public/images/carousel/carousel-1.jpeg` a `carousel-33.jpeg` (o más)
- Imagen para redes sociales: `public/og-image.jpg`
- Música de fondo (opcional): `public/audio/background-music.mp3`

## 🔗 Personalización por URL

La aplicación acepta parámetros URL para personalizar la invitación:

- `?nombre=Ana` - Personaliza el saludo con el nombre del invitado
- `?nombres=Ana,Maria,Pedro` - Múltiples nombres separados por comas
- `?invitados=3` - Especifica el número de pases/invitados

**Ejemplos:**
- `https://tu-dominio.com/?nombre=Ana&invitados=3`
- `https://tu-dominio.com/?nombres=Ana,Maria&invitados=4`

La sección de invitados aparecerá automáticamente cuando se proporcionen estos parámetros.

## 📝 Notas

- Las imágenes de la galería son placeholders. Reemplázalas con fotos reales de Alexa.
- Actualiza la fecha del evento en todos los componentes mencionados.
- Personaliza el número de WhatsApp y la ubicación del evento.

## 🎨 Fuentes

La aplicación utiliza las siguientes fuentes de Google Fonts:
- Great Vibes (títulos principales)
- Playfair Display (subtítulos y textos elegantes)
- Poppins (texto general)

## 📄 Licencia

Este proyecto es privado y está creado exclusivamente para la celebración del cumpleaños de Alexa Victoria.

