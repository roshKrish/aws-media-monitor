/**
 * AWS MediaPackage Module
 * 
 * This module handles all MediaPackage-related functionality including:
 * - Fetching channel and origin endpoint data from AWS MediaPackage
 * - Displaying packaging configurations
 * - Managing MediaPackage UI updates
 */

const MediaPackageModule = (function() {
    'use strict';
    
    const PANEL_ID = 'mediapackage';
    let isInitialized = false;
    
    /**
     * Initialize the MediaPackage module
     */
    function init() {
        console.log('MediaPackage module: Initializing...');
        isInitialized = true;
        
        // Initial data load
        refresh();
    }
    
    /**
     * Refresh MediaPackage data
     */
    function refresh() {
        if (!isInitialized) {
            console.warn('MediaPackage module: Not initialized');
            return;
        }
        
        console.log('MediaPackage module: Refreshing data...');
        
        // Show loading state
        window.AppUtils.showLoading(PANEL_ID);
        
        // Simulate API call with placeholder data
        // TODO: Replace with actual AWS MediaPackage API call
        setTimeout(() => {
            fetchMediaPackageData();
        }, 1800);
    }
    
    /**
     * Fetch MediaPackage data from AWS
     * TODO: Implement actual AWS SDK call
     */
    function fetchMediaPackageData() {
        try {
            // Placeholder data - simulating API response
            const placeholderData = {
                channels: [
                    {
                        id: 'pkg-001',
                        name: 'HLS Package Channel',
                        description: 'Primary HLS packaging',
                        endpoints: 2,
                        status: 'ACTIVE'
                    },
                    {
                        id: 'pkg-002',
                        name: 'DASH Package Channel',
                        description: 'DASH streaming package',
                        endpoints: 1,
                        status: 'ACTIVE'
                    }
                ],
                endpoints: [
                    {
                        id: 'ep-001',
                        channelId: 'pkg-001',
                        type: 'HLS',
                        url: 'https://example.cloudfront.net/out/v1/abc123.m3u8',
                        status: 'ACTIVE'
                    },
                    {
                        id: 'ep-002',
                        channelId: 'pkg-001',
                        type: 'CMAF',
                        url: 'https://example.cloudfront.net/out/v1/def456.m3u8',
                        status: 'ACTIVE'
                    },
                    {
                        id: 'ep-003',
                        channelId: 'pkg-002',
                        type: 'DASH',
                        url: 'https://example.cloudfront.net/out/v1/ghi789.mpd',
                        status: 'ACTIVE'
                    }
                ],
                totalChannels: 2,
                totalEndpoints: 3,
                activeEndpoints: 3
            };
            
            // Process and display the data
            displayMediaPackageData(placeholderData);
            
            // Update status indicator
            window.AppUtils.updateStatusIndicator(PANEL_ID, 'healthy');
            
            // Update timestamp
            window.AppUtils.updateTimestamp(PANEL_ID, Date.now());
            
            console.log('MediaPackage module: Data loaded successfully');
            
        } catch (error) {
            console.error('MediaPackage module: Error fetching data', error);
            window.AppUtils.showError(PANEL_ID, `Failed to load MediaPackage data: ${error.message}`);
        }
    }
    
    /**
     * Display MediaPackage data in the UI
     */
    function displayMediaPackageData(data) {
        const contentElement = document.getElementById(`${PANEL_ID}-content`);
        
        if (!contentElement) {
            console.error('MediaPackage module: Content element not found');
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
                    <span class="data-label">Total Endpoints</span>
                    <span class="data-value">${data.totalEndpoints}</span>
                </div>
                <div class="data-row">
                    <span class="data-label">Active Endpoints</span>
                    <span class="data-value" style="color: var(--status-healthy);">${data.activeEndpoints}</span>
                </div>
            </div>
        `;
        
        // Add channel details
        data.channels.forEach(channel => {
            html += `
                <div class="data-card">
                    <h3>${channel.name}</h3>
                    <div class="data-row">
                        <span class="data-label">Channel ID</span>
                        <span class="data-value">${channel.id}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">Description</span>
                        <span class="data-value">${channel.description}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">Status</span>
                        <span class="data-value" style="color: var(--status-healthy);">${channel.status}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">Endpoints</span>
                        <span class="data-value">${channel.endpoints}</span>
                    </div>
                </div>
            `;
        });
        
        // Add endpoints section
        html += `
            <div class="data-card">
                <h3>Origin Endpoints</h3>
        `;
        
        data.endpoints.forEach(endpoint => {
            html += `
                <div style="margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <div class="data-row">
                        <span class="data-label">Type</span>
                        <span class="data-value">${endpoint.type}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">Endpoint ID</span>
                        <span class="data-value">${endpoint.id}</span>
                    </div>
                    <div class="data-row">
                        <span class="data-label">URL</span>
                        <span class="data-value" style="font-size: 0.75rem; word-break: break-all;">${endpoint.url}</span>
                    </div>
                </div>
            `;
        });
        
        html += `</div>`;
        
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
