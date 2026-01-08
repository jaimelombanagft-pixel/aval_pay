const path = require('path');
const fs = require('fs');

// Environment variables or defaults
const SERVER_URL = process.env['APPIUM_SERVER_URL'] || 'http://127.0.0.1:4723';
const SERVER_PORT = parseInt(process.env['APPIUM_SERVER_PORT'] || '4723', 10);
const SERVER_PATH = process.env['APPIUM_SERVER_PATH'] || '/';

exports.config = {
    //
    // ====================
    // Runner Configuration
    // ====================
    //
    runner: 'local',
    autoCompileOpts: {
        autoCompile: true,
        tsNodeOpts: {
            project: './tsconfig.e2e.json',
            transpileOnly: true
        }
    },
    //
    // ==================
    // Specify Test Files
    // ==================
    //
    specs: [
        './test/specs/debug.e2e.js'
    ],
    //
    // ============
    // Capabilities
    // ============
    //
    maxInstances: 1,
    capabilities: [{
        // capabilities for local Appium web tests on an Android Emulator
        platformName: 'Android',
        // browserName: 'Chrome', // Removed to avoid conflict with appPackage
        'appium:options': {
            deviceName: 'Android Emulator',
            automationName: 'UiAutomator2',
            newCommandTimeout: 240,
            ignoreHiddenApiPolicyError: true,
            noReset: true,
            // skipServerInstallation: true,
            // skipDeviceInitialization: true,
            appPackage: 'com.android.chrome',
            appActivity: 'com.google.android.apps.chrome.Main',
            // autoWebview: true, // Optional: attempts to switch to webview
        }
    }],
    //
    // ===================
    // Test Configurations
    // ===================
    //
    logLevel: 'debug',
    bail: 0,
    baseUrl: 'http://10.0.2.2:4200', // Localhost for Android Emulator
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    port: 4723,
    path: '/',
    // services: [
    //     ['appium', {
    //         logPath: './',
    //         args: {
    //             address: '127.0.0.1',
    //             port: 4723
    //         }
    //     }]
    // ],
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    //
    // =====
    // Hooks
    // =====
    //
    onPrepare: function (config, capabilities) {
        console.log('--- Starting Test Session ---');
        console.log(`Targeting Appium Server at ${SERVER_URL}`);
    },

    beforeSession: function (config, capabilities, specs) {
    },

    before: function (capabilities, specs) {
    },

    beforeTest: function (test, context) {
    },

    afterTest: async function (test, context, { error, result, duration, passed, retries }) {
        // Evidence capture will be handled within the test steps using EvidenceManager
        // but we can add a fallback here for failures
        if (!passed) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const screenshotName = `FAILURE_${test.title.replace(/\s+/g, '_')}_${timestamp}.png`;
            // We'll rely on the test file to use EvidenceManager, but this is a safety net
            try {
                await browser.saveScreenshot(`./evidencias/failures/${screenshotName}`);
            } catch (e) {
                console.error('Failed to save failure screenshot', e);
            }
        }
    },

    onComplete: function (exitCode, config, capabilities, results) {
    }
};
