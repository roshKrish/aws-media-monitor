/**
 * AWS Media Monitor - Main Application
 * 
 * This is the main entry point for the application.
 * It initializes all modules and manages the overall application state.
 */

// Application State
const AppState = {
    initialized: false,
    config: null,
    lastUpdate: {
        medialive: null,
        mediapackage: null,
        slates: null
    }
};

/**
 * Initialize the application
 */
function initApp() {
    console.log('Initializing AWS Media Monitor...');
    
    // Load configuration (placeholder - will be implemented with actual config)
    loadConfiguration();
    
    // Initialize each module
    initializeModules();
    
    // Set up event listeners
    setupEventListeners();
    
    // Mark as initialized
    AppState.initialized = true;
    
    console.log('AWS Media Monitor initialized successfully');
}

/**
 * Load application configuration
 * TODO: Load from config.js file when AWS integration is added
 */
function loadConfiguration() {
    // Placeholder configuration
    AppState.config = {
        region: 'us-east-1',
        refreshInterval: 30000, // 30 seconds
        autoRefresh: false
    };
    
    console.log('Configuration loaded:', AppState.config);
}

/**
 * Initialize all application modules
 */
function initializeModules() {
    console.log('Initializing modules...');
    
    // Initialize MediaLive module
    if (typeof MediaLiveModule !== 'undefined') {
        MediaLiveModule.init();
        console.log('MediaLive module initialized');
    }
    
    // Initialize MediaPackage module
    if (typeof MediaPackageModule !== 'undefined') {
        MediaPackageModule.init();
        console.log('MediaPackage module initialized');
    }
    
    // Initialize Slates module
    if (typeof SlatesModule !== 'undefined') {
        SlatesModule.init();
        console.log('Slates module initialized');
    }
}

/**
 * Set up event listeners for UI interactions
 */
function setupEventListeners() {
    // MediaLive refresh button
    const mediaLiveRefresh = document.getElementById('medialive-refresh');
    if (mediaLiveRefresh) {
        mediaLiveRefresh.addEventListener('click', () => {
            console.log('Manual refresh: MediaLive');
            if (typeof MediaLiveModule !== 'undefined') {
                MediaLiveModule.refresh();
            }
        });
    }
    
    // MediaPackage refresh button
    const mediaPackageRefresh = document.getElementById('mediapackage-refresh');
    if (mediaPackageRefresh) {
        mediaPackageRefresh.addEventListener('click', () => {
            console.log('Manual refresh: MediaPackage');
            if (typeof MediaPackageModule !== 'undefined') {
                MediaPackageModule.refresh();
            }
        });
    }
    
    // Slates refresh button
    const slatesRefresh = document.getElementById('slates-refresh');
    if (slatesRefresh) {
        slatesRefresh.addEventListener('click', () => {
            console.log('Manual refresh: Slates');
            if (typeof SlatesModule !== 'undefined') {
                SlatesModule.refresh();
            }
        });
    }
    
    console.log('Event listeners set up');
}

/**
 * Update timestamp display for a panel
 */
function updateTimestamp(panelId, timestamp) {
    const timestampElement = document.getElementById(`${panelId}-timestamp`);
    if (timestampElement) {
        const formattedTime = new Date(timestamp).toLocaleString();
        timestampElement.textContent = `Last updated: ${formattedTime}`;
        AppState.lastUpdate[panelId] = timestamp;
    }
}

/**
 * Update status indicator for a panel
 */
function updateStatusIndicator(panelId, status) {
    const statusElement = document.getElementById(`${panelId}-status`);
    if (statusElement) {
        // Remove all status classes
        statusElement.classList.remove('healthy', 'warning', 'error');
        
        // Add the new status class
        if (status) {
            statusElement.classList.add(status);
        }
    }
}

/**
 * Show loading state for a panel
 */
function showLoading(panelId) {
    const loadingElement = document.getElementById(`${panelId}-loading`);
    const contentElement = document.getElementById(`${panelId}-content`);
    const errorElement = document.getElementById(`${panelId}-error`);
    
    if (loadingElement) loadingElement.classList.remove('hidden');
    if (contentElement) contentElement.classList.add('hidden');
    if (errorElement) errorElement.classList.add('hidden');
}

/**
 * Show content for a panel
 */
function showContent(panelId) {
    const loadingElement = document.getElementById(`${panelId}-loading`);
    const contentElement = document.getElementById(`${panelId}-content`);
    const errorElement = document.getElementById(`${panelId}-error`);
    
    if (loadingElement) loadingElement.classList.add('hidden');
    if (contentElement) contentElement.classList.remove('hidden');
    if (errorElement) errorElement.classList.add('hidden');
}

/**
 * Show error state for a panel
 */
function showError(panelId, errorMessage) {
    const loadingElement = document.getElementById(`${panelId}-loading`);
    const contentElement = document.getElementById(`${panelId}-content`);
    const errorElement = document.getElementById(`${panelId}-error`);
    
    if (loadingElement) loadingElement.classList.add('hidden');
    if (contentElement) contentElement.classList.add('hidden');
    if (errorElement) {
        errorElement.classList.remove('hidden');
        const errorMessageElement = errorElement.querySelector('.error-message');
        if (errorMessageElement) {
            errorMessageElement.textContent = errorMessage;
        }
    }
    
    updateStatusIndicator(panelId, 'error');
}

// Initialize the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Export functions for use by modules
window.AppUtils = {
    updateTimestamp,
    updateStatusIndicator,
    showLoading,
    showContent,
    showError,
    getConfig: () => AppState.config
};
