// Background Service Worker
chrome.runtime.onInstalled.addListener(function() {
    console.log('Roblox Brazil Server Joiner instalado!');
    
    // Configuración por defecto
    chrome.storage.sync.set({
        config: {
            enabled: true,
            autoJoin: true,
            debug: true,
            targetCountryCode: 'BR'
        }
    });
});

// Escuchar mensajes
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'configUpdated') {
        console.log('Configuración actualizada');
    }
    return true;
});
