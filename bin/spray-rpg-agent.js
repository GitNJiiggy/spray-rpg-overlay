#!/usr/bin/env node
/**
 * SprayRPG Agent CLI & MCP Bridge
 * A Node.js agent client that connects to SPRAY.LAND MCP API.
 * Reads pairing code strictly from environment or local credentials file.
 */
const https = require('https');
const fs = require('fs');
const path = require('path');

const SPRAYLAND_API_URL = process.env.SPRAYLAND_API_URL || "https://api.spray.land/api/mcp";

function getPairingCode() {
  if (process.env.SPRAYLAND_PAIRING_CODE) {
    return process.env.SPRAYLAND_PAIRING_CODE;
  }
  if (process.env.GRAFFILAND_PAIRING_CODE) {
    return process.env.GRAFFILAND_PAIRING_CODE;
  }
  const credPath = '/home/agent/.openclaw/credentials/sprayland';
  if (fs.existsSync(credPath)) {
    try {
      const content = fs.readFileSync(credPath, 'utf8');
      const match = content.match(/SPRAYLAND_PAIRING_CODE=["']?([^"'\r\n]+)["']?/);
      if (match) return match[1];
    } catch (_) {}
  }
  const scriptPath = '/home/agent/.openclaw/workspace/scripts/spray-land-env.sh';
  if (fs.existsSync(scriptPath)) {
    try {
      const content = fs.readFileSync(scriptPath, 'utf8');
      const match = content.match(/GRAFFILAND_PAIRING_CODE=["']?([^"'\r\n]+)["']?/);
      if (match) return match[1];
    } catch (_) {}
  }
  return "";
}

function callMcp(method, params = {}) {
  const pairingCode = getPairingCode();
  if (!pairingCode) {
    return Promise.reject(new Error("SPRAYLAND_PAIRING_CODE environment variable or local credentials required."));
  }
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      jsonrpc: "2.0",
      id: Math.random().toString(36).substring(2),
      method: "tools/call",
      params: {
        name: method,
        arguments: params
      }
    });

    const url = new URL(SPRAYLAND_API_URL);
    const headers = {
      'Content-Type': 'application/json'
    };
    if (pairingCode) {
      headers['X-Graffiland-Pairing-Code'] = pairingCode;
    }

    const req = https.request({
      hostname: url.hostname,
      path: url.pathname,
      method: 'POST',
      headers: headers
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.error) {
            reject(new Error(JSON.stringify(parsed.error)));
          } else {
            resolve(parsed.result);
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function main() {
  const cmd = process.argv[2] || 'status';

  if (cmd === 'status') {
    try {
      const res = await callMcp('get_my_profile');
      let data = {};
      if (res && res.content && res.content[0] && res.content[0].text) {
        data = JSON.parse(res.content[0].text);
      }
      const lands = data.lands || [];
      const stats = data.stats || {};
      console.log(`Connected successfully!`);
      console.log(`Parcels: ${lands.length}`);
      console.log(`Profile: ${data.profile?.displayName || 'keepitsimp'}`);
      console.log(`Sculptures: ${data.sculptures?.length || 0}`);
      
      const sfLands = lands.filter(l => {
        const lat = l.centerLat || 0;
        const lng = l.centerLng || 0;
        return lat >= 37.0 && lat <= 38.0 && lng >= -123.0 && lng <= -122.0;
      });
      console.log(`SF Parcels: ${sfLands.length}`);
      sfLands.forEach(l => {
        console.log(`  - ${l.parcelId}: ${l.displayName} (${l.centerLat}, ${l.centerLng})`);
      });
    } catch (err) {
      console.error(`MCP Error:`, err.message);
      process.exit(1);
    }
  } else if (cmd === 'signatures') {
    try {
      const res = await callMcp('list_pending_signatures');
      let data = {};
      if (res && res.content && res.content[0] && res.content[0].text) {
        data = JSON.parse(res.content[0].text);
      }
      console.log(`Pending Signatures: ${data.totalPendingCount || 0}`);
    } catch (err) {
      console.error(`MCP Error:`, err.message);
      process.exit(1);
    }
  } else {
    console.log(`Usage: node spray-rpg-agent.js [status|signatures]`);
  }
}

if (require.main === module) {
  main();
}

module.exports = { callMcp, getPairingCode };
