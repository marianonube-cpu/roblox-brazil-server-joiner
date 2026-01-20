# 🇧🇷 Roblox Brasil Server Joiner

## Descripción
Proyecto que detecta automáticamente servidores de Brasil en Roblox y se une a ellos. Disponible en **múltiples formatos**:

| Plataforma | Formato | Recomendación |
|------------|---------|----------------|
| 🖥️ PC/Laptop | Extensión de Chrome | ⭐ Recomendado |
| 📱 Android | Userscript (Tampermonkey) | ⭐ Recomendado |
| 💻 Windows | Aplicación .exe | Para usuarios avanzados |
| 🌐 Universal | Página web modificada | Alternativa simple |

---

## 🚀 Opción 1: Extensión de Chrome (RECOMENDADO)

### ✨ La forma más fácil de usar

La extensión de Chrome funciona automáticamente en **todas las páginas de Roblox**.

### 📦 Instalación

1. **Descarga la carpeta** `chrome-extension` de este repositorio

2. **Abre Chrome** y ve a:
   ```
   chrome://extensions/
   ```

3. **Activa "Modo de desarrollador"** (esquina superior derecha)

4. **Haz clic en "Cargar extensión sin empaquetar"**

5. **Selecciona la carpeta** `chrome-extension`

6. **Genera los iconos**: Abre `chrome-extension/crear_iconos.html` en tu navegador, descarga los 3 iconos y guárdalos en `chrome-extension/icons/`

### 🎮 Uso de la extensión

1. Una vez instalada, simplemente ve a **Roblox.com**
2. Haz clic en cualquier juego
3. La extensión **automáticamente**:
   - 🔍 Buscará servidores de Brasil
   - 🔔 Te mostrará notificaciones
   - 🚀 Te unirá al servidor encontrado

### ⚙️ Configuración de la extensión

Haz clic en el icono de la extensión para:
- ✅ Activar/desactivar la extensión
- 🌎 Cambiar país objetivo (Brasil, USA, México, etc.)
- 🔄 Activar/desactivar auto-unirse
- 🐛 Activar modo debug

**[📖 Ver documentación completa de la extensión →](chrome-extension/README.md)**

---

## 📱 Opción 2: Android (Móvil)

### ✨ Para tu celular Android

Usa el script en tu dispositivo móvil con **Kiwi Browser** o **Firefox**.

### 📦 Instalación en Android

1. **Instala Kiwi Browser** desde Google Play Store

2. **Instala Tampermonkey** en Kiwi Browser

3. **Instala el script** `roblox-brazil-server-joiner.user.js`

4. **¡Listo!** Verás un botón flotante 🇧🇷 en Roblox.com

### 🎮 Uso en móvil

- 👆 Toca cualquier juego para buscar servidores de Brasil
- 🇧🇷 Toca el botón flotante para configurar
- 🔔 Verás notificaciones en pantalla
- 🚀 Se abrirá automáticamente la app de Roblox

**[📖 Ver guía completa para Android →](mobile-userscript/README.md)**

---

## 💻 Opción 3: Aplicación Windows (.exe)

### 🛠️ Para desarrolladores

Si quieres crear una aplicación de escritorio independiente:

- **Electron** - Aplicación web empaquetada
- **Python + PyInstaller** - Aplicación Python compilada
- **Atajo directo** - Forma rápida sin compilar

**[📖 Ver instrucciones para crear .exe →](windows-app/README.md)**

⚠️ **Nota**: Por facilidad, recomendamos usar la extensión de Chrome en lugar del .exe

---

## 🌐 Opción 4: Página Web Modificada

### Archivos
- `Inicia sesión en Roblox.html` - Página principal modificada
- `brazil_server_joiner.js` - Script que detecta y se une a servidores de Brasil
- `Inicia sesión en Roblox_files/` - Carpeta con recursos necesarios (CSS, JS, imágenes)

### Cómo usar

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

---

## 🆚 Comparación: Todas las versiones

| Característica | Extensión Chrome | Android (Móvil) | App .exe | Página Web |
|---------------|---------------------|------------------|----------|-------------|
| **Plataforma** | PC/Laptop | Android | Windows | Universal |
| **Instalación** | Simple | Media | Compleja | Muy simple |
| **Automatismo** | ✅ 100% | ✅ 100% | ✅ 100% | ✅ Sí |
| **Notificaciones** | ✅ Visuales | ✅ Optimizadas móvil | ✅ Nativas | ❌ Consola |
| **Configuración** | ✅ Popup | ✅ Botón flotante | ✅ Interfaz | ⚠️ Editar código |
| **Multi-país** | ✅ 9 países | ✅ 4 países | ✅ Configurable | ⚠️ Editar código |
| **Uso de memoria** | ~10-20 MB | ~5-10 MB | ~100-150 MB | Ninguno |
| **Actualizaciones** | Automáticas | Automáticas | Manual | No aplica |
| **Recomendado** | ⭐⭐⭐ PC | ⭐⭐⭐ Móvil | ⭐ Avanzados | ⭐ Testing |

---

## 📚 Recursos

### 💻 Para PC/Laptop
- [Extensión de Chrome - Documentación completa](chrome-extension/README.md)
- [Extensión de Chrome - Archivos](chrome-extension/)
- [Generador de Iconos para la extensión](chrome-extension/crear_iconos.html)

### 📱 Para Android
- [Userscript para móvil - Documentación](mobile-userscript/README.md)
- [Archivo .user.js para Tampermonkey](mobile-userscript/roblox-brazil-server-joiner.user.js)

### 💻 Para Windows (.exe)
- [Guía para crear aplicación .exe](windows-app/README.md)

### 🌐 Universal
- [Script JavaScript base](brazil_server_joiner.js)
- [Página HTML modificada](Inicia%20sesión%20en%20Roblox.html)

## 👥 Contribuir

Las contribuciones son bienvenidas! Si tienes ideas para mejorar:
1. Fork el repositorio
2. Crea una rama para tu feature
3. Haz commit de tus cambios
4. Haz push y abre un Pull Request

## Créditos

Proyecto creado con ❤️ para la comunidad de Roblox.
Detecta y une automáticamente a servidores de Brasil (y otros países).
