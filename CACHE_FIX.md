# Solución para Problemas de Cache en Firebase

## Problema
Las imágenes aparecen antiguas en Firebase debido al cache del navegador y CDN.

## Soluciones

### Opción 1: Redesplegar con headers de cache reducidos (RECOMENDADO)
Ya se actualizó `firebase.json` para reducir el cache de imágenes a 1 hora con `must-revalidate`.

**Pasos:**
```bash
# 1. Reconstruir la aplicación
npm run build

# 2. Redesplegar
firebase deploy --only hosting
```

### Opción 2: Limpiar cache del navegador
**En Chrome/Edge:**
- Presiona `Ctrl+Shift+Delete` (Windows) o `Cmd+Shift+Delete` (Mac)
- Selecciona "Imágenes y archivos en caché"
- Haz clic en "Borrar datos"

**O usar modo incógnito:**
- `Ctrl+Shift+N` (Windows) o `Cmd+Shift+N` (Mac)

### Opción 3: Forzar recarga sin cache
- `Ctrl+F5` (Windows) o `Cmd+Shift+R` (Mac) para recargar sin cache

### Opción 4: Limpiar cache de Firebase Hosting (Avanzado)
Si el problema persiste después de redesplegar:

```bash
# Ver canales de hosting
firebase hosting:channel:list

# Si hay canales de preview, puedes eliminarlos
firebase hosting:channel:delete CHANNEL_ID
```

### Opción 5: Agregar versioning a las imágenes (Solución permanente)
Si quieres evitar problemas de cache en el futuro, puedes agregar versioning a las imágenes en el código:

```typescript
// Ejemplo: agregar timestamp o versión
const imageUrl = `/images/carousel/carousel-1.jpeg?v=${Date.now()}`
```

## Nota sobre Cache
- **Cache del navegador**: Se limpia con las opciones 2 y 3
- **Cache de Firebase CDN**: Se actualiza automáticamente al redesplegar
- **Cache de imágenes**: Ahora está configurado para 1 hora con `must-revalidate`, lo que significa que el navegador verificará si hay una versión nueva después de 1 hora

## Después de redesplegar
1. Espera 1-2 minutos para que el CDN se actualice
2. Limpia el cache de tu navegador (Opción 2)
3. Recarga la página con `Ctrl+F5` o `Cmd+Shift+R`

