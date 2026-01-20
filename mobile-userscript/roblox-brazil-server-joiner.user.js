// ==UserScript==
// @name         Roblox Brazil Server Joiner - Mobile
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  Une automáticamente a servidores de Brasil en Roblox (Móvil) 🇧🇷
// @author       marianonube-cpu
// @match        https://www.roblox.com/*
// @icon         https://www.roblox.com/favicon.ico
// @grant        GM_notification
// @grant        GM_getValue
// @grant        GM_setValue
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    console.log('[Roblox Brazil Server Joiner Mobile] Cargando...');

    // Configuración
    let config = {
        enabled: GM_getValue('enabled', true),
        targetCountryCode: GM_getValue('targetCountryCode', 'BR'),
        autoJoin: GM_getValue('autoJoin', true),
        debug: GM_getValue('debug', true)
    };

    function log(message, data = null) {
        if (config.debug) {
            console.log('[Brazil Server Joiner Mobile]', message, data || '');
        }
    }

    // Función para obtener servidores
    async function getGameServers(placeId, cursor = null) {
        try {
            let url = `https://games.roblox.com/v1/games/${placeId}/servers/Public?sortOrder=Asc&limit=100`;
            if (cursor) url += `&cursor=${cursor}`;
            
            const response = await fetch(url);
            const data = await response.json();
            log('Servidores obtenidos:', data);
            return data;
        } catch (error) {
            log('Error al obtener servidores:', error);
            return null;
        }
    }

    // Función para detectar servidor de Brasil
    function isBrazilServer(server) {
        if (!server.location) return false;
        
        if (server.location.countryCode === config.targetCountryCode) {
            return true;
        }
        
        const brazilKeywords = ['brazil', 'brasil', 'south america', 'sao paulo', 'rio'];
        const locationName = (server.location.name || '').toLowerCase();
        return brazilKeywords.some(keyword => locationName.includes(keyword));
    }

    // Función para unirse al servidor
    function joinServer(placeId, jobId) {
        log(`Uniendo al servidor: ${jobId}`);
        
        const joinUrl = `roblox://placeId=${placeId}&gameInstanceId=${jobId}`;
        
        // Mostrar notificación móvil
        showMobileNotification('¡Servidor encontrado!', 'Abriendo Roblox...');
        
        // Intentar abrir Roblox
        window.location.href = joinUrl;
        
        // Fallback: crear link
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = joinUrl;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }, 500);
    }

    // Notificación móvil adaptada
    function showMobileNotification(title, message) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 10px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #00a86b 0%, #00c851 100%);
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
            z-index: 999999;
            font-family: Arial, sans-serif;
            font-size: 14px;
            max-width: 90%;
            text-align: center;
            animation: slideDown 0.3s ease-out;
        `;
        
        notification.innerHTML = `
            <div style="font-weight: bold; margin-bottom: 4px;">
                🇧🇷 ${title}
            </div>
            <div style="font-size: 12px; opacity: 0.95;">
                ${message}
            </div>
        `;
        
        // Agregar CSS de animación si no existe
        if (!document.getElementById('brazil-joiner-mobile-css')) {
            const style = document.createElement('style');
            style.id = 'brazil-joiner-mobile-css';
            style.textContent = `
                @keyframes slideDown {
                    from {
                        transform: translateX(-50%) translateY(-100px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(-50%) translateY(0);
                        opacity: 1;
                    }
                }
                @keyframes slideUp {
                    from {
                        transform: translateX(-50%) translateY(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(-50%) translateY(-100px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideUp 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Función principal para buscar y unirse
    async function findAndJoinBrazilServer(placeId) {
        if (!config.enabled) {
            log('Script deshabilitado');
            return false;
        }

        log(`Buscando servidores de Brasil para: ${placeId}`);
        showMobileNotification('Buscando servidor...', 'Buscando servidores de Brasil 🔍');
        
        let cursor = null;
        let attempts = 0;
        const maxAttempts = 5;
        
        while (attempts < maxAttempts) {
            const serversData = await getGameServers(placeId, cursor);
            
            if (!serversData || !serversData.data || serversData.data.length === 0) {
                log('No hay más servidores');
                break;
            }
            
            // Buscar servidor de Brasil
            for (const server of serversData.data) {
                if (isBrazilServer(server)) {
                    log('¡Servidor de Brasil encontrado!', server);
                    joinServer(placeId, server.id);
                    return true;
                }
            }
            
            if (serversData.nextPageCursor) {
                cursor = serversData.nextPageCursor;
            } else {
                break;
            }
            
            attempts++;
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        
        log('No se encontró servidor de Brasil');
        showMobileNotification('Sin servidores', 'No hay servidores de Brasil disponibles 😔');
        return false;
    }

    // Interceptar clics en juegos
    function setupGameInterceptor() {
        log('Configurando interceptor...');
        
        document.addEventListener('click', async function(event) {
            if (!config.enabled || !config.autoJoin) return;
            
            const target = event.target.closest('[data-placeid], [data-place-id], .game-card-link, .game-card, [class*="play"]');
            
            if (target) {
                let placeId = target.getAttribute('data-placeid') || 
                             target.getAttribute('data-place-id');
                
                if (!placeId) {
                    const href = target.getAttribute('href') || target.closest('a')?.getAttribute('href');
                    if (href) {
                        const match = href.match(/games\/(\d+)/);
                        if (match) placeId = match[1];
                    }
                }
                
                if (placeId) {
                    log(`Place ID detectado: ${placeId}`);
                    event.preventDefault();
                    event.stopPropagation();
                    await findAndJoinBrazilServer(placeId);
                    return false;
                }
            }
        }, true);
        
        log('Interceptor activo');
    }

    // Crear botón flotante de configuración
    function createFloatingButton() {
        const button = document.createElement('div');
        button.style.cssText = `
            position: fixed;
            bottom: 80px;
            right: 20px;
            width: 56px;
            height: 56px;
            background: linear-gradient(135deg, #00a86b 0%, #00c851 100%);
            border-radius: 50%;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 999998;
            cursor: pointer;
            font-size: 24px;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
        `;
        button.innerHTML = '🇧🇷';
        button.onclick = toggleMenu;
        document.body.appendChild(button);
        return button;
    }

    // Menú de configuración móvil
    function toggleMenu() {
        let menu = document.getElementById('brazil-joiner-menu');
        
        if (menu) {
            menu.remove();
            return;
        }
        
        menu = document.createElement('div');
        menu.id = 'brazil-joiner-menu';
        menu.style.cssText = `
            position: fixed;
            bottom: 150px;
            right: 20px;
            background: #1a1a2e;
            color: white;
            padding: 16px;
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
            z-index: 999999;
            font-family: Arial, sans-serif;
            min-width: 200px;
        `;
        
        menu.innerHTML = `
            <div style="font-weight: bold; margin-bottom: 12px; text-align: center;">
                🇧🇷 Brazil Server Joiner
            </div>
            <div style="margin-bottom: 8px;">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                    <input type="checkbox" id="enabledCheck" ${config.enabled ? 'checked' : ''}>
                    <span>Activado</span>
                </label>
            </div>
            <div style="margin-bottom: 8px;">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                    <input type="checkbox" id="autoJoinCheck" ${config.autoJoin ? 'checked' : ''}>
                    <span>Auto-unirse</span>
                </label>
            </div>
            <div style="margin-bottom: 8px;">
                <label style="display: block; margin-bottom: 4px; font-size: 12px;">País:</label>
                <select id="countrySelect" style="width: 100%; padding: 4px; background: #2a2a3e; color: white; border: 1px solid #444; border-radius: 4px;">
                    <option value="BR" ${config.targetCountryCode === 'BR' ? 'selected' : ''}>🇧🇷 Brasil</option>
                    <option value="US" ${config.targetCountryCode === 'US' ? 'selected' : ''}>🇺🇸 USA</option>
                    <option value="MX" ${config.targetCountryCode === 'MX' ? 'selected' : ''}>🇲🇽 México</option>
                    <option value="AR" ${config.targetCountryCode === 'AR' ? 'selected' : ''}>🇦🇷 Argentina</option>
                </select>
            </div>
        `;
        
        document.body.appendChild(menu);
        
        // Event listeners
        document.getElementById('enabledCheck').onchange = (e) => {
            config.enabled = e.target.checked;
            GM_setValue('enabled', config.enabled);
            showMobileNotification('Configuración', config.enabled ? 'Activado ✅' : 'Desactivado ❌');
        };
        
        document.getElementById('autoJoinCheck').onchange = (e) => {
            config.autoJoin = e.target.checked;
            GM_setValue('autoJoin', config.autoJoin);
        };
        
        document.getElementById('countrySelect').onchange = (e) => {
            config.targetCountryCode = e.target.value;
            GM_setValue('targetCountryCode', config.targetCountryCode);
            showMobileNotification('País cambiado', `Buscando servidores de ${e.target.selectedOptions[0].text}`);
        };
    }

    // Inicializar
    function init() {
        log('Brazil Server Joiner Mobile inicializado');
        setupGameInterceptor();
        createFloatingButton();
        showMobileNotification('Script cargado', 'Toca un juego para buscar servidores de Brasil');
    }

    // Esperar a que cargue la página
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // API global
    window.BrazilServerJoinerMobile = {
        findAndJoin: findAndJoinBrazilServer,
        config: config
    };
    
    log('Script listo para móvil! 🇧🇷📱');
})();
