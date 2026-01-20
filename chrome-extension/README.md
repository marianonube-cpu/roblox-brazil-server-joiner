# 🇧🇷 Roblox Brazil Server Joiner - Extensión de Chrome

Extensión de Chrome que detecta automáticamente servidores de Brasil en Roblox y se une a ellos.

## 🚀 Características

- ✅ **Auto-detección** - Detecta automáticamente cuando haces clic en un juego
- 🇧🇷 **Servidores de Brasil** - Busca y se une a servidores brasileños
- 🌎 **Multi-país** - Soporta servidores de otros países también
- 🎨 **Interfaz bonita** - Popup moderno y fácil de usar
- 🔔 **Notificaciones** - Te avisa cuando encuentra un servidor
- ⚙️ **Configurable** - Activa/desactiva funciones a tu gusto

## 📦 Instalación

### Opción 1: Cargar extensión sin empaquetar (Desarrollo)

1. **Descarga la carpeta `chrome-extension`**

2. **Abre Chrome** y ve a:
   ```
   chrome://extensions/
   ```

3. **Activa el "Modo de desarrollador"** (esquina superior derecha)

4. **Haz clic en "Cargar extensión sin empaquetar"**

5. **Selecciona la carpeta `chrome-extension`**

6. **¡Listo!** La extensión aparecerá en tu barra de herramientas

### Nota sobre los iconos

Los archivos de iconos (`icon16.png`, `icon48.png`, `icon128.png`) deben estar en la carpeta `icons/`.
Puedes crearlos tú mismo o usar cualquier imagen PNG con las dimensiones correspondientes.

Para crear iconos rápidos:
- Crea imágenes PNG de 16x16, 48x48 y 128x128 píxeles
- Usa la bandera de Brasil 🇧🇷 o el logo de Roblox
- Guárdalos en la carpeta `chrome-extension/icons/`

## 🎮 Cómo usar

1. **Instala la extensión** siguiendo los pasos anteriores

2. **Ve a Roblox.com** e inicia sesión

3. **Haz clic en cualquier juego** - La extensión automáticamente:
   - Buscará servidores del país seleccionado (Brasil por defecto)
   - Te mostrará una notificación
   - Abrirá Roblox y te unirá al servidor

4. **Configura la extensión** haciendo clic en el icono de la extensión:
   - Activa/desactiva la extensión
   - Cambia el país objetivo
   - Activa/desactiva auto-unirse
   - Activa/desactiva debug mode

## ⚙️ Configuración

### Panel de control

Haz clic en el icono de la extensión para ver:

- **Activar extensión** - Activa o desactiva completamente
- **Auto-unirse** - Une automáticamente al servidor encontrado
- **Debug Mode** - Muestra logs en la consola (F12)
- **País objetivo** - Selecciona el país de los servidores:
  - 🇧🇷 Brasil (por defecto)
  - 🇺🇸 Estados Unidos
  - 🇲🇽 México
  - 🇦🇷 Argentina
  - 🇪🇸 España
  - 🇯🇵 Japón
  - 🇩🇪 Alemania
  - 🇫🇷 Francia
  - 🇬🇧 Reino Unido

## 🔍 Ver logs

Para ver qué está haciendo la extensión:

1. Ve a cualquier página de Roblox
2. Presiona **F12** para abrir DevTools
3. Ve a la pestaña **Console**
4. Verás mensajes como:
   - `[Brazil Server Joiner] Extensión cargada`
   - `[Brazil Server Joiner] Place ID detectado: 123456`
   - `[Brazil Server Joiner] ¡Servidor de Brasil encontrado!`

## 📁 Estructura de archivos

```
chrome-extension/
├── manifest.json          # Configuración de la extensión
├── content.js            # Script que se ejecuta en Roblox
├── background.js         # Service worker de fondo
├── popup.html            # Interfaz del popup
├── popup.js              # Lógica del popup
├── icons/                # Iconos de la extensión
│   ├── icon16.png       # 16x16 px
│   ├── icon48.png       # 48x48 px
│   └── icon128.png      # 128x128 px
└── README.md            # Este archivo
```

## 🛠️ Desarrollo

### Modificar la extensión

1. Edita los archivos según necesites
2. Ve a `chrome://extensions/`
3. Haz clic en el botón de **recargar** (🔄) en la extensión
4. Recarga la página de Roblox

### Cambiar el código del país

En `content.js`, busca:
```javascript
targetCountryCode: 'BR'
```

Cámbialo por:
- `'US'` para Estados Unidos
- `'MX'` para México
- `'JP'` para Japón
- etc.

## ❓ Solución de problemas

### La extensión no aparece
- Asegúrate de haber activado el "Modo de desarrollador"
- Verifica que seleccionaste la carpeta correcta
- Recarga Chrome

### No detecta los juegos
- Abre la consola (F12) y busca errores
- Verifica que la extensión esté activada en el popup
- Asegúrate de que "Auto-unirse" esté activado

### No encuentra servidores de Brasil
- El juego podría no tener servidores en ese país
- Intenta con juegos más populares
- Verifica en la consola si está buscando correctamente

### No abre Roblox
- Asegúrate de tener Roblox instalado
- Verifica que Chrome pueda abrir enlaces `roblox://`
- Prueba permitir manualmente los links de Roblox

## 🌟 Características futuras

- [ ] Filtrar por cantidad de jugadores
- [ ] Mostrar ping del servidor
- [ ] Lista de servidores favoritos
- [ ] Historial de servidores
- [ ] Notificaciones cuando hay servidores disponibles

## 📝 Notas

- Solo funciona con servidores públicos
- Necesitas tener Roblox instalado
- Funciona en Chrome, Edge y otros navegadores basados en Chromium

## 🤝 Contribuir

Si quieres mejorar la extensión:

1. Haz fork del repositorio
2. Crea una rama para tu feature
3. Haz commit de tus cambios
4. Haz push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## ❤️ Créditos

Creado con ❤️ para la comunidad de Roblox
