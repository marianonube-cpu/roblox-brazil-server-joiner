// Popup JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const enabledToggle = document.getElementById('enabledToggle');
    const autoJoinToggle = document.getElementById('autoJoinToggle');
    const debugToggle = document.getElementById('debugToggle');
    const countrySelect = document.getElementById('countrySelect');
    const statusDiv = document.getElementById('status');

    // Cargar configuración guardada
    chrome.storage.sync.get(['config'], function(result) {
        const config = result.config || {
            enabled: true,
            autoJoin: true,
            debug: true,
            targetCountryCode: 'BR'
        };

        // Actualizar UI
        updateToggle(enabledToggle, config.enabled);
        updateToggle(autoJoinToggle, config.autoJoin);
        updateToggle(debugToggle, config.debug);
        countrySelect.value = config.targetCountryCode;
        updateStatus(config.enabled);
    });

    // Event listeners para toggles
    enabledToggle.addEventListener('click', function() {
        toggleSetting('enabled', enabledToggle);
    });

    autoJoinToggle.addEventListener('click', function() {
        toggleSetting('autoJoin', autoJoinToggle);
    });

    debugToggle.addEventListener('click', function() {
        toggleSetting('debug', debugToggle);
    });

    // Event listener para selector de país
    countrySelect.addEventListener('change', function() {
        chrome.storage.sync.get(['config'], function(result) {
            const config = result.config || {};
            config.targetCountryCode = countrySelect.value;
            chrome.storage.sync.set({ config: config });
            notifyContentScript();
        });
    });

    // Función para actualizar toggle visual
    function updateToggle(element, isActive) {
        if (isActive) {
            element.classList.add('active');
        } else {
            element.classList.remove('active');
        }
    }

    // Función para cambiar configuración
    function toggleSetting(setting, element) {
        chrome.storage.sync.get(['config'], function(result) {
            const config = result.config || {};
            config[setting] = !config[setting];
            
            updateToggle(element, config[setting]);
            chrome.storage.sync.set({ config: config });
            
            if (setting === 'enabled') {
                updateStatus(config[setting]);
            }
            
            notifyContentScript();
        });
    }

    // Función para actualizar estado visual
    function updateStatus(isEnabled) {
        if (isEnabled) {
            statusDiv.textContent = '✅ Extensión activa';
            statusDiv.classList.remove('inactive');
        } else {
            statusDiv.textContent = '❌ Extensión inactiva';
            statusDiv.classList.add('inactive');
        }
    }

    // Notificar al content script sobre cambios
    function notifyContentScript() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, { action: 'configUpdated' });
            }
        });
    }
});
