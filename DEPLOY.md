# Guía de Despliegue en Firebase Hosting

## Pasos para desplegar la aplicación

### 1. Verificar que estás autenticado en Firebase

```bash
firebase login
```

Si ya estás autenticado, este paso se puede omitir.

### 2. Verificar el proyecto de Firebase

El proyecto configurado es: `cumple-de-alexa-96c8f`

Si necesitas cambiar el proyecto:
```bash
firebase use --add
```

### 3. Construir la aplicación

```bash
npm run build
```

Esto generará la carpeta `dist/` con los archivos optimizados para producción.

### 4. Desplegar a Firebase Hosting

**Opción A: Usar el script de deploy (recomendado)**
```bash
npm run deploy
```

**Opción B: Desplegar manualmente**
```bash
npm run build
firebase deploy --only hosting
```

### 5. Verificar el despliegue

Después del despliegue, Firebase te dará una URL como:
```
https://cumple-de-alexa-96c8f.web.app
```
o
```
https://cumple-de-alexa-96c8f.firebaseapp.com
```

## Configuración actual

- **Directorio de build**: `dist/`
- **Proyecto Firebase**: `cumple-de-alexa-96c8f`
- **Base path**: `/` (raíz)
- **SPA Routing**: Configurado para redirigir todas las rutas a `index.html`

## Notas importantes

1. **Primera vez**: Si es la primera vez que despliegas, Firebase puede pedirte que inicialices el hosting:
   ```bash
   firebase init hosting
   ```
   Pero como ya está configurado, no debería ser necesario.

2. **Actualizaciones futuras**: Solo necesitas ejecutar `npm run deploy` para actualizar el sitio.

3. **Dominio personalizado**: Puedes configurar un dominio personalizado desde la consola de Firebase.

## Solución de problemas

Si encuentras errores:

1. **Error de autenticación**: Ejecuta `firebase login` nuevamente
2. **Error de proyecto**: Verifica que el proyecto en `.firebaserc` sea correcto
3. **Error de build**: Asegúrate de que todas las dependencias estén instaladas: `npm install`
4. **Rutas no funcionan**: Verifica que `firebase.json` tenga el rewrite a `/index.html`

