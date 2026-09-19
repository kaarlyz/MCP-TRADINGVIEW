#!/usr/bin/env node

/**
 * MCP-TRADINGVIEW Wrapper
 * This script launches the @ferroxlabs/tvcontrol MCP server
 * and connects directly to your TradingView Desktop instance.
 */

const { spawn } = require('child_process');
const path = require('path');

const tvcontrolPath = path.join(__dirname, 'node_modules', '.bin', 'tvcontrol');

const child = spawn('node', [tvcontrolPath], {
    stdio: 'inherit'
});

child.on('error', (err) => {
    console.error('Failed to start TradingView MCP Server:', err);
});

child.on('exit', (code) => {
    process.exit(code);
});
