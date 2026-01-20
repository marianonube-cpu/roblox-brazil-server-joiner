// Script para unirse automáticamente a servidores de Brasil en Roblox
(function() {
    'use strict';

    // Configuración
    const CONFIG = {
        targetCountryCode: 'BR', // Código de país para Brasil
        checkInterval: 1000, // Intervalo de verificación en milisegundos
        maxRetries: 5, // Máximo de reintentos
        debug: true // Modo debug para ver logs
    };

    // Función para log en consola
    function log(message, data = null) {
        if (CONFIG.debug) {
            console.log('[Brazil Server Joiner]', message, data || '');
        }
    }

    // Función para obtener servidores de un juego
    async function getGameServers(placeId, startIndex = 0) {
        try {
            const url = `https://games.roblox.com/v1/games/${placeId}/servers/Public?sortOrder=Asc&limit=100&startIndex=${startIndex}`;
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
        // Los servidores de Brasil generalmente tienen:
        // - location.countryCode === 'BR'
        // - O nombres de región como 'South America' o específicos de Brasil
        
        if (server.location && server.location.countryCode === CONFIG.targetCountryCode) {
            return true;
        }
        
        // Verificar por nombre de ubicación
        const brazilKeywords = ['brazil', 'brasil', 'south america', 'sao paulo', 'rio'];
        const locationName = (server.location?.name || '').toLowerCase();
        
        return brazilKeywords.some(keyword => locationName.includes(keyword));
    }

    // Función para unirse a un servidor específico
    function joinServer(placeId, jobId) {
        log(`Intentando unirse al servidor: ${jobId} del juego: ${placeId}`);
        
        // Usar la API de Roblox para unirse al servidor
        const joinUrl = `roblox://placeId=${placeId}&gameInstanceId=${jobId}`;
        
        // Crear un iframe oculto para iniciar el join
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = joinUrl;
        document.body.appendChild(iframe);
        
        // Opcional: También intentar con ventana
        setTimeout(() => {
            window.location.href = joinUrl;
        }, 500);
        
        log('Comando de unión enviado');
    }

    // Función principal para buscar y unirse a servidor de Brasil
    async function findAndJoinBrazilServer(placeId) {
        log(`Buscando servidores de Brasil para el juego: ${placeId}`);
        
        let attempts = 0;
        let startIndex = 0;
        const maxServersToCheck = 500; // Revisar hasta 500 servidores
        
        while (attempts < CONFIG.maxRetries && startIndex < maxServersToCheck) {
            const serversData = await getGameServers(placeId, startIndex);
            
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
            
            // Avanzar al siguiente lote de servidores
            if (serversData.nextPageCursor) {
                startIndex += 100;
            } else {
                break;
            }
            
            attempts++;
            
            // Pequeña pausa entre solicitudes
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        
        log('No se encontró ningún servidor de Brasil disponible');
        return false;
    }

    // Interceptar clics en botones de juego
    function interceptGameJoin() {
        log('Iniciando interceptor de unión a juegos...');
        
        // Interceptar clics en elementos de juego
        document.addEventListener('click', async function(event) {
            const target = event.target.closest('[data-placeid], [data-place-id], .game-card-link, .play-button');
            
            if (target) {
                // Extraer el Place ID
                let placeId = target.getAttribute('data-placeid') || 
                             target.getAttribute('data-place-id');
                
                // Si no se encuentra, intentar extraer de la URL
                if (!placeId) {
                    const href = target.getAttribute('href');
                    if (href) {
                        const match = href.match(/games\/(\d+)\//);
                        if (match) {
                            placeId = match[1];
                        }
                    }
                }
                
                if (placeId) {
                    log(`Place ID detectado: ${placeId}`);
                    
                    // Prevenir el comportamiento por defecto
                    event.preventDefault();
                    event.stopPropagation();
                    
                    // Buscar y unirse a servidor de Brasil
                    await findAndJoinBrazilServer(placeId);
                }
            }
        }, true);
        
        log('Interceptor activo. Haz clic en cualquier juego para unirte a un servidor de Brasil.');
    }

    // Observador de mutaciones para detectar cuando se cargan nuevas páginas de juegos
    function setupMutationObserver() {
        const observer = new MutationObserver(function(mutations) {
            // Verificar si hay nuevos elementos de juego
            const gameElements = document.querySelectorAll('[data-placeid], [data-place-id], .game-card-link');
            if (gameElements.length > 0) {
                log(`${gameElements.length} elementos de juego detectados`);
            }
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Inicializar el script
    function init() {
        log('Brazil Server Joiner inicializado');
        
        // Esperar a que la página cargue completamente
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                interceptGameJoin();
                setupMutationObserver();
            });
        } else {
            interceptGameJoin();
            setupMutationObserver();
        }
    }

    // Iniciar
    init();

    // Exponer funciones globalmente para uso manual
    window.BrazilServerJoiner = {
        findAndJoin: findAndJoinBrazilServer,
        config: CONFIG
    };
    
    log('Para usar manualmente: BrazilServerJoiner.findAndJoin(placeId)');
})();
