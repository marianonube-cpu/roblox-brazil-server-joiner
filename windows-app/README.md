# 💻 Roblox Brazil Server Joiner - Aplicación Windows (.exe)

## 📝 Nota importante

Crear un `.exe` para este proyecto requiere instalar herramientas adicionales. Por el momento, **recomendamos usar la extensión de Chrome** que es más fácil y funciona igual de bien.

Sin embargo, aquí están las instrucciones si quieres crear una versión .exe.

---

## 🛠️ Opción 1: Usar la Extensión de Chrome (RECOMENDADO)

La extensión de Chrome es mucho más fácil de usar y no requiere crear un .exe:
- ✅ No necesita instalación compleja
- ✅ Se actualiza fácilmente
- ✅ Funciona en segundo plano
- ✅ No consume recursos extra

**[👉 Ver instrucciones de la extensión](../chrome-extension/README.md)**

---

## 💡 ¿Por qué una app .exe?

Ventajas de una aplicación de escritorio:
- ✅ No requiere tener Chrome abierto
- ✅ Puede iniciar automáticamente con Windows
- ✅ Interfaz de ventana independiente
- ✅ Puede ser más intuitiva para algunos usuarios

Desventajas:
- ❌ Más complejo de crear
- ❌ Requiere instalar herramientas de desarrollo
- ❌ Más difícil de actualizar
- ❌ Ocupa más espacio

---

## 🏗️ Cómo crear el .exe (Para desarrolladores)

### Opción 1: Electron (Recomendado)

Electron permite crear aplicaciones de escritorio usando tecnologías web.

#### Requisitos:
- Node.js instalado
- npm (viene con Node.js)

#### Pasos:

1. **Instala Node.js**
   - Descarga desde: https://nodejs.org/
   - Instala la versión LTS

2. **Crea el proyecto Electron**
   ```bash
   # Crear carpeta del proyecto
   mkdir roblox-brazil-joiner-app
   cd roblox-brazil-joiner-app
   
   # Inicializar proyecto
   npm init -y
   
   # Instalar Electron
   npm install electron --save-dev
   npm install electron-builder --save-dev
   ```

3. **Crea los archivos necesarios**

   **package.json:**
   ```json
   {
     "name": "roblox-brazil-joiner",
     "version": "1.0.0",
     "description": "Roblox Brazil Server Joiner",
     "main": "main.js",
     "scripts": {
       "start": "electron .",
       "build": "electron-builder"
     },
     "build": {
       "appId": "com.roblox.braziljoiner",
       "productName": "Roblox Brazil Server Joiner",
       "win": {
         "target": "nsis",
         "icon": "icon.ico"
       }
     }
   }
   ```

   **main.js:**
   ```javascript
   const { app, BrowserWindow } = require('electron');
   const path = require('path');

   function createWindow() {
     const win = new BrowserWindow({
       width: 1200,
       height: 800,
       webPreferences: {
         nodeIntegration: false,
         contextIsolation: true
       },
       icon: path.join(__dirname, 'icon.ico')
     });

     // Cargar la página HTML modificada de Roblox
     win.loadFile('Inicia sesión en Roblox.html');
   }

   app.whenReady().then(createWindow);

   app.on('window-all-closed', () => {
     if (process.platform !== 'darwin') {
       app.quit();
     }
   });
   ```

4. **Copia los archivos del proyecto**
   - Copia `Inicia sesión en Roblox.html`
   - Copia la carpeta `Inicia sesión en Roblox_files`
   - Copia `brazil_server_joiner.js`

5. **Construye el .exe**
   ```bash
   npm run build
   ```

   El .exe estará en la carpeta `dist/`

### Opción 2: Python + PyInstaller

Crear una aplicación de escritorio con Python.

#### Requisitos:
- Python 3.8 o superior
- pip (gestor de paquetes de Python)

#### Pasos:

1. **Instala las dependencias**
   ```bash
   pip install pywebview
   pip install pyinstaller
   ```

2. **Crea el script Python** (`main.py`):
   ```python
   import webview
   import os

   def main():
       # Obtener la ruta del archivo HTML
       html_path = os.path.join(os.getcwd(), 'Inicia sesión en Roblox.html')
       
       # Crear ventana
       window = webview.create_window(
           'Roblox Brazil Server Joiner',
           html_path,
           width=1200,
           height=800
       )
       
       webview.start()

   if __name__ == '__main__':
       main()
   ```

3. **Crear el .exe**
   ```bash
   pyinstaller --onefile --windowed --icon=icon.ico main.py
   ```

   El .exe estará en la carpeta `dist/`

---

## 📦 Estructura de archivos para .exe

```
roblox-brazil-joiner-app/
├── main.js (o main.py)
├── package.json
├── icon.ico
├── Inicia sesión en Roblox.html
├── brazil_server_joiner.js
└── Inicia sesión en Roblox_files/
    └── [todos los archivos de recursos]
```

---

## 🎨 Crear un icono para la app

1. **Online**:
   - Usa https://www.icoconverter.com/
   - Sube una imagen con la bandera de Brasil 🇧🇷
   - Descarga como `icon.ico`

2. **Crear tu propio icono**:
   - Usa GIMP o Photoshop
   - Crea una imagen 256x256px
   - Exporta como .ico

---

## ⚡ Alternativa rápida: Usar el HTML directamente

En lugar de crear un .exe, puedes:

1. **Crear un atajo en el escritorio**
   - Haz clic derecho en `Inicia sesión en Roblox.html`
   - Enviar a → Escritorio (crear acceso directo)
   - Renombra a "Roblox Brazil Joiner"

2. **Hacer que se abra con tu navegador**
   - Clic derecho en el archivo
   - Abrir con → Elegir otra aplicación
   - Selecciona tu navegador (Chrome, Edge, etc.)
   - Marca "Usar siempre esta aplicación"

3. **¡Listo!** Ahora puedes hacer doble clic en el icono para abrir

---

## 🆚 Comparación: .exe vs Extensión

| Característica | App .exe | Extensión Chrome |
|---------------|----------|------------------|
| **Instalación** | Más compleja | Simple |
| **Uso de memoria** | ~100-150 MB | ~10-20 MB |
| **Actualización** | Manual | Automática |
| **Navegador requerido** | No | Sí |
| **Ventana independiente** | ✅ | ❌ |
| **Inicio automático** | ✅ Posible | ❌ |
| **Facilidad de creación** | ❌ Complejo | ✅ Simple |
| **Recomendado** | Para usuarios avanzados | Para todos |

---

## 💡 Recomendación final

**Para la mayoría de usuarios**, recomendamos usar:
1. 🥇 **Extensión de Chrome** (PC)
2. 🥈 **Userscript de Tampermonkey** (Móvil)
3. 🥉 **HTML directo con atajo** (Si no quieres extensión)
4. 🏅 **App .exe** (Solo si realmente la necesitas)

---

## 🤝 ¿Necesitas ayuda?

Si quieres crear el .exe pero tienes problemas:
1. Abre un issue en GitHub
2. Describe tu problema
3. Incluye capturas de pantalla si es posible

---

## 📚 Recursos adicionales

- [Documentación de Electron](https://www.electronjs.org/docs/latest)
- [PyInstaller Tutorial](https://pyinstaller.org/en/stable/)
- [Node.js Downloads](https://nodejs.org/)
- [Python Downloads](https://www.python.org/downloads/)

---

## ❤️ Créditos

Guía para crear versión .exe del Roblox Brazil Server Joiner.

**Nota**: Por ahora no incluimos un .exe pre-compilado por razones de seguridad. Los usuarios deben compilarlo ellos mismos siguiendo estas instrucciones.
