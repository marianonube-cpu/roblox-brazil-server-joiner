# Roblox Brasil Server Joiner

## Descripción
Esta es una modificación de la página web de Roblox que detecta automáticamente servidores de Brasil y se une a ellos cuando intentas jugar un juego.

## Archivos
- `Inicia sesión en Roblox.html` - Página principal modificada
- `brazil_server_joiner.js` - Script que detecta y se une a servidores de Brasil
- `Inicia sesión en Roblox_files/` - Carpeta con recursos necesarios (CSS, JS, imágenes)

## Cómo usar

### Método 1: Abrir directamente
1. Abre el archivo `Inicia sesión en Roblox.html` en tu navegador
2. Inicia sesión con tu cuenta de Roblox
3. Busca un juego y haz clic para jugar
4. El script automáticamente buscará servidores de Brasil y se unirá a uno

### Método 2: Usar la consola del navegador
1. Abre cualquier página de Roblox
2. Presiona F12 para abrir las herramientas de desarrollador
3. Ve a la pestaña "Console"
4. Copia y pega el contenido de `brazil_server_joiner.js`
5. Presiona Enter
6. El script estará activo en esa página

### Uso manual
Si quieres buscar manualmente un servidor de Brasil para un juego específico:

1. Abre la consola del navegador (F12)
2. Usa el comando:
```javascript
BrazilServerJoiner.findAndJoin(PLACE_ID)
```
Reemplaza `PLACE_ID` con el ID del juego de Roblox.

## Cómo funciona

El script:
1. **Intercepta** cuando haces clic en un juego
2. **Consulta** la API de Roblox para obtener lista de servidores públicos
3. **Filtra** servidores que están ubicados en Brasil (código de país 'BR')
4. **Se une** automáticamente al primer servidor brasileño encontrado

### Detección de servidores de Brasil
El script detecta servidores de Brasil mediante:
- Código de país: `BR` (Brasil)
- Palabras clave en ubicación: brazil, brasil, south america, sao paulo, rio

## Configuración

Puedes modificar el comportamiento editando el objeto `CONFIG` en `brazil_server_joiner.js`:

```javascript
const CONFIG = {
    targetCountryCode: 'BR',  // Código de país (BR = Brasil)
    checkInterval: 1000,      // Intervalo de verificación en ms
    maxRetries: 5,            // Máximo de reintentos
    debug: true               // Mostrar logs en consola
};
```

### Cambiar a otro país
Si quieres servidores de otro país, cambia `targetCountryCode`:
- `'BR'` - Brasil
- `'US'` - Estados Unidos
- `'JP'` - Japón
- `'DE'` - Alemania
- `'ES'` - España
- etc.

## Logs y depuración

Con `debug: true`, verás mensajes en la consola como:
- `[Brazil Server Joiner] Iniciado`
- `[Brazil Server Joiner] Place ID detectado: 123456`
- `[Brazil Server Joiner] Servidores obtenidos`
- `[Brazil Server Joiner] ¡Servidor de Brasil encontrado!`

Para ver los logs:
1. Presiona F12
2. Ve a la pestaña "Console"

## Notas importantes

⚠️ **Advertencias:**
- Este script modifica el comportamiento de unión a juegos
- Solo funciona con servidores públicos (no privados)
- Necesitas tener Roblox instalado en tu PC
- Si no hay servidores de Brasil disponibles, no se unirá a ninguno

✅ **Ventajas:**
- Automático - no necesitas buscar manualmente
- Configurable - puedes cambiar el país objetivo
- Debug mode - puedes ver qué está haciendo el script

## Solución de problemas

### El script no funciona
1. Verifica que `brazil_server_joiner.js` esté en la misma carpeta que el HTML
2. Abre la consola (F12) y busca errores
3. Verifica que `debug: true` esté activado para ver los logs

### No encuentra servidores de Brasil
- El juego podría no tener servidores activos en Brasil
- Intenta con otro juego más popular
- Verifica en la consola si está buscando correctamente

### No se une al servidor
- Asegúrate de tener Roblox instalado
- Verifica que tu navegador permita el protocolo `roblox://`
- Algunas extensiones del navegador podrían bloquear la acción

## API utilizada

El script usa la API pública de Roblox:
```
https://games.roblox.com/v1/games/{placeId}/servers/Public
```

Esta API retorna información de servidores incluyendo:
- `id` - ID del servidor (jobId)
- `location` - Ubicación del servidor
- `playing` - Jugadores actuales
- `playerTokens` - Lista de jugadores

## Créditos
Modificación creada para detectar y unirse automáticamente a servidores de Brasil en Roblox.
