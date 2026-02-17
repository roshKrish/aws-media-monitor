/**
 * AWS MediaLive Module
 * 
 * This module handles all MediaLive-related functionality including:
 * - Fetching channel data from AWS MediaLive
 * - Displaying channel status and information
 * - Managing MediaLive UI updates
 */

const MediaLiveModule = (function() {
    'use strict';
    
    const PANEL_ID = 'medialive';
    let isInitialized = false;
    
    /**
     * Initialize the MediaLive module
     */
    function init() {
        console.log('MediaLive module: Initializing...');
        isInitialized = true;
        
        // Initial data load
        refresh();
    }
    
    /**
     * Refresh MediaLive data
     */
    function refresh() {
        if (!isInitialized) {
            console.warn('MediaLive module: Not initialized');
            return;
        }
        
        console.log('MediaLive module: Refreshing data...');
        
        // Show loading state
        window.AppUtils.showLoading(PANEL_ID);
        
        // Simulate API call with placeholder data
        // TODO: Replace with actual AWS MediaLive API call
        setTimeout(() => {
            fetchMediaLiveData();
        }, 1500);
    }
    
    /**
     * Fetch MediaLive data from AWS
     * TODO: Implement actual AWS SDK call
     */
    function fetchMediaLiveData() {
        try {
            // Placeholder data - simulating API response
            const placeholderData = {
                channels: [
                    {
                        id: 'ch-001',
                        name: 'Live Channel 1',
                        state: 'RUNNING',
                        inputAttachments: 2,
                        destinations: 1,
                        codec: 'H.264'
                    },
                    {
                        id: 'ch-002',
                        name: 'Live Channel 2',
                        state: 'IDLE',
                        inputAttachments: 1,
                        destinations: 2,
                        codec: 'H.265'
                    },
                    {
                        id: 'ch-003',
                        name: 'Backup Channel',
                        state: 'RUNNING',
                        inputAttachments: 2,
                        destinations: 1,
                        codec: 'H.264'
                    }
                ],
                totalChannels: 3,
                runningChannels: 2,
                idleChannels: 1
            };
            
            // Process and display the data
            displayMediaLiveData(placeholderData);
            
            // Update status indicator
            window.AppUtils.updateStatusIndicator(PANEL_ID, 'healthy');
            
            // Update timestamp
            window.AppUtils.updateTimestamp(PANEL_ID, Date.now());
            
            console.log('MediaLive module: Data loaded successfully');
            
        } catch (error) {
            console.error('MediaLive module: Error fetching data', error);
            window.AppUtils.showError(PANEL_ID, `Failed to load MediaLive data: ${error.message}`);
        }
    }
    
    /**
     * Display MediaLive data in the UI
     */
    function displayMediaLiveData(data) {
        const contentElement = document.getElementById(`${PANEL_ID}-content`);
        
        if (!contentElement) {
            console.error('MediaLive module: Content element not found');
            return;
        }
        
        // Build HTML for the data
        let html = `
            <div class="data-card">
                <h3>Summary</h3>
                <div class="data-row">
                    <span class="data-label">Total Channels</span>
                    <span class="data-value">${data.totalChannels}</span>
                </div>
                <div class="data-row">
                    <span class="data-label">Running</span>
                    <span class="data-value" style="color: var(--status-healthy);">${data.runningChannels}</span>
                </div>
                <div class="data-row">
                    <span class="data-label">Idle</span>
                    <span class="data-value">${data.idleChannels}</span>
                </div>
            </div>
        `;
        
        // Add channel details
        data.channels.forEach(channel => {
            const stateColor = channel.state === 'RUNNING' 
                ? 'var(--status-healthy)' 
                : 'var(--text-secondary)';
            
            html += `
                <div class="data-card">
                    <h3>${channel.name}</h3>
                    <div class="data-row">
                        <span class="data-label">Channel ID</span>
                        <span class="data-value">${channel.id}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">State</span>
                        <span class="data-value" style="color: ${stateColor};">${channel.state}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">Codec</span>
                        <span class="data-value">${channel.codec}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">Input Attachments</span>
                        <span class="data-value">${channel.inputAttachments}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">Destinations</span>
                        <span class="data-value">${channel.destinations}</span>
                    </div>
                </div>
            `;
        });
        
        // Update the content
        contentElement.innerHTML = html;
        
        // Show the content
        window.AppUtils.showContent(PANEL_ID);
    }
    
    // Public API
    return {
        init,
        refresh
    };
})();
