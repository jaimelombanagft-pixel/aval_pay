const path = require('path');
const fs = require('fs');
const video = require('wdio-video-reporter');

// Ensure ffmpeg path is set for the video reporter
try {
    const ffmpeg = require('@ffmpeg-installer/ffmpeg');
    process.env.FFMPEG_PATH = ffmpeg.path;
} catch (e) {
    console.warn('FFMPEG installer not found, relying on system ffmpeg');
}

exports.config = {
    runner: 'local',
    specs: [
        path.join(__dirname, 'test', 'specs', 'desktop-web.e2e.js')
    ],
    maxInstances: 2,
    capabilities: [
        {
            maxInstances: 1,
            browserName: 'chrome',
            acceptInsecureCerts: true,
            'goog:chromeOptions': {
                args: ['--window-size=1920,1080']
            }
        },
        /*
        {
            maxInstances: 1,
            browserName: 'MicrosoftEdge',
            acceptInsecureCerts: true,
            'ms:edgeOptions': {
                args: ['--window-size=1920,1080']
            }
        }
        */
    ],
    logLevel: 'info',
    bail: 0,
    baseUrl: 'http://localhost:4200',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: [], // WDIO should auto-detect drivers
    framework: 'mocha',
    reporters: [
        'spec',
        ['video', {
            saveAllVideos: true,
            videoSlowdownMultiplier: 3, 
            outputDir: path.join(__dirname, 'evidencias', 'web-videos')
        }]
    ],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    onPrepare: function (config, capabilities) {
        console.log('--- Starting Web Desktop Test Session ---');
    },
};
