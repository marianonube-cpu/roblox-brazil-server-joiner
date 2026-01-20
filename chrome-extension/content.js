// Content script - Se ejecuta en páginas de Roblox
(function() {
    'use strict';

    console.log('[Roblox Brazil Server Joiner] Extensión cargada');

    // Obtener configuración desde storage
    let config = {
        enabled: true,
        targetCountryCode: 'BR',
        debug: true,
        autoJoin: true
    };

    // Cargar configuración guardada
    chrome.storage.sync.get(['config'], function(result) {
        if (result.config) {
            config = { ...config, ...result.config };
        }
    });

    function log(message, data = null) {
        if (config.debug) {
            console.log('[Brazil Server Joiner]', message, data || '');
        }
    }

    // Función para obtener servidores de un juego
    async function getGameServers(placeId, cursor = null) {
        try {
            let url = `https://games.roblox.com/v1/games/${placeId}/servers/Public?sortOrder=Asc&limit=100`;
            if (cursor) {
                url += `&cursor=${cursor}`;
            }
            
            const response = await fetch(url);
            const data = await response.json();
            log('Servidores obtenidos:', data);
            return data;
        } catch (error) {
            log('Error al obtener servidores:', error);
            return null;
        }
    }

    // Función para detectar si un servidor está en Brasil
    function isBrazilServer(server) {
        if (!server.location) return false;
        
        // Verificar código de país
        if (server.location.countryCode === config.targetCountryCode) {
            return true;
        }
        
        // Verificar por nombre de ubicación
        const brazilKeywords = ['brazil', 'brasil', 'south america', 'sao paulo', 'rio'];
        const locationName = (server.location.name || '').toLowerCase();
        
        return brazilKeywords.some(keyword => locationName.includes(keyword));
    }

    // Función para unirse a un servidor específico
    function joinServer(placeId, jobId) {
        log(`Uniendo al servidor: ${jobId} del juego: ${placeId}`);
        
        // Crear el deep link de Roblox
        const joinUrl = `roblox://placeId=${placeId}&gameInstanceId=${jobId}`;
        
        // Crear elemento temporal para abrir el link
        const link = document.createElement('a');
        link.href = joinUrl;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        log('Comando de unión enviado');
        
        // Notificar al usuario
        showNotification('¡Servidor de Brasil encontrado!', 'Abriendo Roblox...');
    }

    // Función para mostrar notificaciones
    function showNotification(title, message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #00a86b 0%, #00c851 100%);
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 999999;
            font-family: 'Segoe UI', Arial, sans-serif;
            font-size: 14px;
            max-width: 300px;
            animation: slideIn 0.3s ease-out;
        `;
        
        notification.innerHTML = `
            <div style="font-weight: bold; margin-bottom: 4px; display: flex; align-items: center; gap: 8px;">
                <span>🇧🇷</span>
                <span>${title}</span>
            </div>
            <div style="font-size: 13px; opacity: 0.95;">${message}</div>
        `;
        
        document.body.appendChild(notification);
        
        // Remover después de 4 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }

    // Función principal para buscar y unirse a servidor de Brasil
    async function findAndJoinBrazilServer(placeId) {
        if (!config.enabled) {
            log('Extensión deshabilitada');
            return false;
        }

        log(`Buscando servidores de Brasil para el juego: ${placeId}`);
        showNotification('Buscando servidor...', 'Buscando servidores de Brasil 🔍');
        
        let cursor = null;
        let attempts = 0;
        const maxAttempts = 5;
        
        while (attempts < maxAttempts) {
            const serversData = await getGameServers(placeId, cursor);
            
            if (!serversData || !serversData.data || serversData.data.length === 0) {
                log('No se encontraron más servidores');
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
            
            // Si hay más páginas, continuar
            if (serversData.nextPageCursor) {
                cursor = serversData.nextPageCursor;
            } else {
                break;
            }
            
            attempts++;
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        
        log('No se encontró ningún servidor de Brasil disponible');
        showNotification('Sin servidores', 'No hay servidores de Brasil disponibles 😔');
        return false;
    }

    // Interceptar clics en botones de juego
    function setupGameInterceptor() {
        log('Configurando interceptor de juegos...');
        
        document.addEventListener('click', async function(event) {
            if (!config.enabled || !config.autoJoin) return;
            
            const target = event.target.closest('[data-placeid], [data-place-id], .game-card-link, .play-button, [class*="play"]');
            
            if (target) {
                // Intentar extraer el Place ID
                let placeId = target.getAttribute('data-placeid') || 
                             target.getAttribute('data-place-id');
                
                // Intentar desde href
                if (!placeId) {
                    const href = target.getAttribute('href') || target.closest('a')?.getAttribute('href');
                    if (href) {
                        const match = href.match(/games\/(\d+)/);
                        if (match) {
                            placeId = match[1];
                        }
                    }
                }
                
                // Intentar desde onclick
                if (!placeId) {
                    const onclick = target.getAttribute('onclick');
                    if (onclick) {
                        const match = onclick.match(/placeId[=:](\d+)/i);
                        if (match) {
                            placeId = match[1];
                        }
                    }
                }
                
                if (placeId) {
                    log(`Place ID detectado: ${placeId}`);
                    
                    // Prevenir comportamiento por defecto
                    event.preventDefault();
                    event.stopPropagation();
                    
                    // Buscar y unirse a servidor de Brasil
                    await findAndJoinBrazilServer(placeId);
                    
                    return false;
                }
            }
        }, true);
        
        log('Interceptor activo');
    }

    // Agregar CSS para animaciones
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Inicializar
    setupGameInterceptor();
    
    // Exponer API para uso manual
    window.BrazilServerJoiner = {
        findAndJoin: findAndJoinBrazilServer,
        config: config,
        updateConfig: function(newConfig) {
            config = { ...config, ...newConfig };
            chrome.storage.sync.set({ config: config });
        }
    };
    
    log('Extensión lista. Auto-unión a servidores de Brasil activa! 🇧🇷');
})();
