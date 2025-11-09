# Guía de Imágenes - Invitación de Cumpleaños

Esta guía explica dónde colocar las imágenes y qué nombres usar para que aparezcan correctamente en la aplicación.

## 📁 Estructura de Carpetas

Crea las siguientes carpetas dentro de `public/`:

```
public/
├── images/
│   ├── carousel/          # Fotos principales para el carousel
│   ├── header/            # Imágenes para el encabezado (opcional)
│   └── decorations/       # Imágenes decorativas (opcional)
├── crown.svg              # Icono de la corona (ya existe)
└── og-image.jpg           # Imagen para compartir en redes sociales
```

## 🎠 Imágenes del Carousel

**Ubicación:** `public/images/carousel/`

**Nombres de archivo:**
- `carousel-1.jpeg` (o `.jpg`, `.png`)
- `carousel-2.jpeg`
- `carousel-3.jpeg`
- `carousel-4.jpeg`
- `carousel-5.jpeg`
- ... (puedes agregar hasta 33 fotos)

**Recomendaciones:**
- Formato: JPG o PNG
- Tamaño recomendado: 1200x800 píxeles (o proporción 3:2)
- Peso: Optimiza las imágenes para web (máximo 500KB cada una)
- Contenido: Fotos de Alexa Victoria en diferentes momentos especiales

**Nota:** El componente detecta automáticamente hasta 33 fotos. Si agregas más, actualiza la variable `maxPhotos` en `src/components/Gallery.tsx`

## 🖼️ Imágenes del Encabezado (Opcional)

**Ubicación:** `public/images/header/`

Si quieres usar tus propias imágenes de castillo o princesas en lugar de las de Unsplash:

**Nombres sugeridos:**
- `castle-background.jpg` - Imagen de castillo para el fondo
- `princess-decoration.png` - Elementos decorativos de princesas

Para usarlas, actualiza las URLs en:
- `src/index.css` (variable `--castle-bg`)
- `src/components/Header.css` (clase `.castle-background`)

## 🎨 Imagen para Redes Sociales

**Ubicación:** `public/og-image.jpg`

**Especificaciones:**
- Tamaño: 1200x630 píxeles (proporción 1.91:1)
- Formato: JPG o PNG
- Contenido: Imagen representativa de la invitación (castillo, corona, o foto de Alexa)

Esta imagen aparece cuando compartes el enlace en WhatsApp, Facebook, etc.

## 📝 Actualizar Referencias

Si agregas más fotos al carousel, edita `src/components/Gallery.tsx`:

```typescript
const carouselPhotos = [
  { id: 1, src: '/images/carousel/carousel-1.jpg', alt: 'Alexa Victoria' },
  { id: 2, src: '/images/carousel/carousel-2.jpg', alt: 'Alexa Victoria' },
  // Agrega más aquí...
]
```

## 🎵 Música de Fondo (Opcional)

**Ubicación:** `public/audio/`

**Nombre sugerido:** `background-music.mp3`

Para usar tu propia música:
1. Coloca el archivo en `public/audio/background-music.mp3`
2. Edita `src/components/MusicPlayer.tsx` y cambia la línea:
   ```typescript
   const musicUrl = '/audio/background-music.mp3'
   ```

**Recomendaciones:**
- Formato: MP3
- Duración: 2-3 minutos (se repetirá en loop)
- Peso: Optimiza el archivo (máximo 2MB)
- Contenido: Música suave tipo cuento de hadas o música instrumental

## ✅ Checklist de Imágenes

- [ ] Crear carpeta `public/images/carousel/`
- [ ] Agregar al menos 3-5 fotos con nombres `carousel-1.jpg` a `carousel-5.jpg`
- [ ] (Opcional) Agregar `public/og-image.jpg` para compartir en redes
- [ ] (Opcional) Agregar música en `public/audio/background-music.mp3`
- [ ] Verificar que todas las imágenes se vean correctamente en la aplicación

## 🔗 Imágenes Actuales

Actualmente, la aplicación usa imágenes públicas de Unsplash como placeholders. Estas se reemplazarán automáticamente cuando agregues tus propias imágenes en las carpetas mencionadas.

Las imágenes de Unsplash que se usan son:
- Castillos: Para el fondo del encabezado
- Princesas: Para elementos decorativos
- Iconos: Para las tarjetas de información

Todas estas pueden ser reemplazadas con tus propias imágenes siguiendo la estructura de carpetas descrita arriba.

