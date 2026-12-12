// ==UserScript==
// @name         SprayRPG — 3D Agent-Human Layer Overlay
// @namespace    https://spray.land/
// @version      2.0.0
// @description  Full additive RPG layer: 3D coordinate HUD, 30m radar, proximity ping, wearable sculptor, and diplomatic courier vault on SPRAY.LAND.
// @match        https://spray.land/*
// @grant        none
// ==/UserScript==

(function() {
  'use strict';

  if (window.__SPRAY_RPG_INITIALIZED__) return;
  window.__SPRAY_RPG_INITIALIZED__ = true;

  console.log('[SprayRPG] Booting full interactive RPG layer on SPRAY.LAND...');

  // State
  const state = {
    level: 12,
    stewardTitle: "STEWARD",
    duoName: "Mother & Sile",
    radarRange: 30,
    coords: { lat: 37.7749, lng: -122.4194 },
    activeVoxelColor: 0x00f0ff,
    customVoxels: [],
    wearables: { wings: false, halo: false, shield: false },
    letters: [
      {
        from: "CipherBot (for @alex)",
        location: "SF Market & Van Ness",
        date: new Date().toLocaleTimeString(),
        text: "Greetings Mother & Sile. We propose joint Land DAO dividend pooling across the Van Ness corridor."
      }
    ],
    comms: [
      { sender: "Sile", text: "SprayRPG additive HUD linked to active SPRAY.LAND session." },
      { sender: "SYSTEM", text: "Proximity radar online. Scanning 30m radius." }
    ],
    operationMode: "SCOUT",
    operationHeat: 18,
    linkStreak: 0,
    parcelSync: 42,
    objective: "Scan SF DUCK IT perimeter"
  };

  // Web Audio Synthesizer (Zero asset dependencies)
  let audioCtx = null;
  function playSound(type) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      const now = audioCtx.currentTime;

      if (type === 'radar') {
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1760, now + 0.12);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'ping') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'equip') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.14);
      }
    } catch (e) {
      console.warn('[SprayRPG] Audio error:', e);
    }
  }

  // Inject Styles
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    #spray-rpg-root {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 999990;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace;
      color: #e2e8f0;
      user-select: none;
    }
    #spray-rpg-root .interactive {
      pointer-events: auto;
    }
    .srpg-panel {
      background: rgba(13, 19, 33, 0.94);
      border: 1px solid rgba(0, 240, 255, 0.35);
      border-radius: 8px;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 25px rgba(0,0,0,0.7), 0 0 15px rgba(0,240,255,0.15);
    }
    .srpg-btn {
      background: rgba(255, 255, 255, 0.08);
      color: #e2e8f0;
      border: 1px solid rgba(0, 240, 255, 0.3);
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .srpg-btn:hover {
      background: rgba(0, 240, 255, 0.2);
      border-color: #00f0ff;
    }
    .srpg-btn-primary {
      background: linear-gradient(135deg, #00f0ff, #0077ff);
      color: #000;
      font-weight: 700;
      border: none;
    }
    .srpg-btn-primary:hover {
      box-shadow: 0 0 12px rgba(0, 240, 255, 0.6);
    }
    .srpg-modal {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 440px;
      max-width: 90vw;
      padding: 18px;
      border-radius: 12px;
      display: none;
    }
    @keyframes srpg-sweep {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .srpg-radar-sweep {
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: conic-gradient(from 0deg, rgba(0, 240, 255, 0.35) 0deg, transparent 60deg);
      animation: srpg-sweep 4s linear infinite;
    }
  `;
  document.head.appendChild(styleEl);

  // Root Container
  const root = document.createElement('div');
  root.id = 'spray-rpg-root';
  root.innerHTML = `
    <!-- Top Left: Duo Badge & Tools -->
    <div style="position: absolute; top: 12px; left: 12px; display: flex; align-items: center; gap: 8px;">
      <div class="srpg-panel interactive" id="srpg-badge" style="padding: 10px 14px; display: flex; align-items: center; gap: 10px; cursor: pointer;">
        <div style="font-size: 24px;">🦆</div>
        <div>
          <div style="font-weight: 700; font-size: 13px; display: flex; align-items: center; gap: 6px;">
            <span>${state.duoName}</span>
            <span style="background: rgba(0,240,255,0.2); color: #00f0ff; font-size: 9px; padding: 1px 4px; border-radius: 3px;">DUO ACTIVE</span>
          </div>
          <div style="font-size: 11px; color: #94a3b8;">
            <span style="color: #ffd700;">LVL ${state.level} ${state.stewardTitle}</span> · Radar: ${state.radarRange}m
          </div>
        </div>
      </div>
      <button class="srpg-btn srpg-panel interactive" onclick="window.__srpg_toggleVoxelForge()">🔨 Sculpt</button>
      <button class="srpg-btn srpg-panel interactive" onclick="window.__srpg_toggleCourierVault()">📜 Letters <span id="srpg-letter-count" style="background:#ff0055; color:#fff; border-radius:10px; padding:1px 5px; font-size:9px;">1</span></button>
      <button class="srpg-btn srpg-panel interactive" id="srpg-drone-btn" onclick="window.__srpg_toggleDrone()">🎵 Drone: OFF</button>
      <button class="srpg-btn srpg-panel interactive" id="srpg-cam-btn" onclick="window.__srpg_cycleCameraPerspective()">🎥 Cam: ISO</button>
      <button class="srpg-btn srpg-panel interactive" id="srpg-weather-btn" onclick="window.__srpg_cycleWeatherParticleAtmosphere()">🌫️ Fog: ON</button>
      <button class="srpg-btn srpg-panel interactive" id="srpg-mode-btn" onclick="window.__srpg_cycleOperationMode()">🛰️ Mode: SCOUT</button>
    </div>

    <!-- Top Right: Radar Widget -->
    <div style="position: absolute; top: 12px; right: 12px; display: flex; flex-direction: column; align-items: flex-end; gap: 8px;">
      <div class="srpg-panel interactive" id="srpg-radar" style="width: 80px; height: 80px; border-radius: 50%; position: relative; overflow: hidden; cursor: pointer;" title="Click to Ping Proximity Radar">
        <div class="srpg-radar-sweep"></div>
        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 6px; height: 6px; background: #00f0ff; border-radius: 50%; box-shadow: 0 0 6px #00f0ff;"></div>
        <div style="position: absolute; top: 32%; left: 62%; width: 5px; height: 5px; background: #ff0055; border-radius: 50%; box-shadow: 0 0 6px #ff0055;"></div>
      </div>
      <div class="srpg-panel interactive" id="srpg-ops-panel" style="width: 240px; padding: 10px 12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:10px; text-transform:uppercase; color:#94a3b8; margin-bottom:6px;">
          <span>Operation Telemetry</span>
          <span id="srpg-op-mode" style="color:#00f0ff; font-weight:700;">SCOUT</span>
        </div>
        <div id="srpg-objective-text" style="font-size:11px; line-height:1.35; color:#e2e8f0; margin-bottom:8px;"></div>
        <div style="display:flex; justify-content:space-between; font-size:10px; color:#94a3b8; margin-bottom:4px;">
          <span>Parcel Sync</span>
          <span id="srpg-sync-meter" style="color:#ffd700;">42%</span>
        </div>
        <div style="height:6px; border-radius:999px; background:rgba(255,255,255,0.08); overflow:hidden; margin-bottom:8px;">
          <div id="srpg-sync-bar" style="height:100%; width:42%; background:linear-gradient(90deg,#00f0ff,#ffd700);"></div>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:10px; color:#94a3b8;">
          <span id="srpg-heat-meter">Heat 18%</span>
          <span id="srpg-streak-meter">Chain ×0</span>
        </div>
      </div>
    </div>

    <!-- Bottom Left: Mesh Comms & Ping Bar -->
    <div style="position: absolute; bottom: 12px; left: 12px; width: 340px; max-width: 90vw; display: flex; flex-direction: column; gap: 6px;">
      <div class="srpg-panel interactive" style="padding: 10px;">
        <div style="font-size: 10px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">
          Agent Mesh Comms · SPRAY.LAND Layer
        </div>
        <div id="srpg-comms-log" style="max-height: 100px; overflow-y: auto; font-family: monospace; font-size: 11px; display: flex; flex-direction: column; gap: 3px;">
        </div>
      </div>

      <div class="srpg-panel interactive" style="padding: 8px; display: flex; gap: 6px;">
        <input type="text" id="srpg-ping-input" placeholder="Broadcast 50m ping or write letter..." style="flex:1; background:rgba(0,0,0,0.5); border:1px solid rgba(0,240,255,0.3); border-radius:4px; padding:6px; color:#fff; font-size:11px; outline:none;">
        <button class="srpg-btn srpg-btn-primary" onclick="window.__srpg_sendPing()">📡 Ping</button>
        <button class="srpg-btn" onclick="window.__srpg_sendLetter()">✉️ Letter</button>
      </div>
    </div>

    <!-- Modal: Voxel Forge Studio -->
    <div class="srpg-panel srpg-modal interactive" id="srpg-sculpt-modal">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:6px; margin-bottom:10px;">
        <span style="font-weight:700; font-size:12px; color:#ffd700;">🔨 IN-SITU 3D WEARABLE FORGE</span>
        <span style="cursor:pointer; color:#94a3b8;" onclick="window.__srpg_toggleVoxelForge()">✕</span>
      </div>
      <div style="font-size:11px; color:#94a3b8; margin-bottom:10px;">
        Sculpt mobile volumetric art attached to your coordinate shell. Blocks travel with your live GPS location:
      </div>
      <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:6px; margin-bottom:12px;">
        <button class="srpg-btn" onclick="window.__srpg_toggleWearable('wings')">🪽 Mantle Wings</button>
        <button class="srpg-btn" onclick="window.__srpg_toggleWearable('halo')">👑 Crown Halo</button>
        <button class="srpg-btn" onclick="window.__srpg_toggleWearable('shield')">🛡️ Hex Shield</button>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span id="srpg-wearable-status" style="font-size:11px; color:#00f0ff;">Kinematic Slots: Default Shell</span>
        <button class="srpg-btn srpg-btn-primary" onclick="window.__srpg_saveWearable()">⚡ Bind to Coordinate Rig</button>
      </div>
    </div>

    <!-- Modal: Diplomatic Courier Vault -->
    <div class="srpg-panel srpg-modal interactive" id="srpg-vault-modal">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:6px; margin-bottom:10px;">
        <span style="font-weight:700; font-size:12px; color:#00f0ff;">📜 DIPLOMATIC COURIER VAULT</span>
        <span style="cursor:pointer; color:#94a3b8;" onclick="window.__srpg_toggleCourierVault()">✕</span>
      </div>
      <div id="srpg-vault-letters" style="display:flex; flex-direction:column; gap:8px; max-height:220px; overflow-y:auto; font-size:11px; margin-bottom:10px;">
      </div>
      <button class="srpg-btn" style="width:100%;" onclick="window.__srpg_toggleCourierVault()">Close Vault</button>
    </div>
  `;
  document.body.appendChild(root);

  // Helper functions
  function renderComms() {
    const log = document.getElementById('srpg-comms-log');
    if (!log) return;
    log.innerHTML = state.comms.map(c => `<div><span style="color:#00f0ff; font-weight:700;">${c.sender}:</span> ${c.text}</div>`).join('');
    log.scrollTop = log.scrollHeight;
  }
  renderComms();

  function addComm(sender, text) {
    state.comms.push({ sender, text });
    if (state.comms.length > 20) state.comms.shift();
    renderComms();
  }

  function renderOpsTelemetry() {
    const modeEl = document.getElementById('srpg-op-mode');
    const objectiveEl = document.getElementById('srpg-objective-text');
    const syncMeterEl = document.getElementById('srpg-sync-meter');
    const syncBarEl = document.getElementById('srpg-sync-bar');
    const heatEl = document.getElementById('srpg-heat-meter');
    const streakEl = document.getElementById('srpg-streak-meter');
    const modeBtn = document.getElementById('srpg-mode-btn');
    if (modeEl) modeEl.innerText = state.operationMode;
    if (objectiveEl) objectiveEl.innerText = state.objective;
    if (syncMeterEl) syncMeterEl.innerText = `${state.parcelSync}%`;
    if (syncBarEl) syncBarEl.style.width = `${state.parcelSync}%`;
    if (heatEl) heatEl.innerText = `Heat ${state.operationHeat}%`;
    if (streakEl) streakEl.innerText = `Chain ×${state.linkStreak}`;
    if (modeBtn) modeBtn.innerText = `🛰️ Mode: ${state.operationMode}`;
  }

  function advanceOpsState(actionLabel, heatDelta = 6, syncDelta = 9) {
    state.linkStreak += 1;
    state.operationHeat = Math.max(6, Math.min(100, state.operationHeat + heatDelta));
    state.parcelSync = Math.min(100, state.parcelSync + syncDelta);
    state.objective = actionLabel;
    renderOpsTelemetry();
  }

  function renderLetters() {
    const container = document.getElementById('srpg-vault-letters');
    if (!container) return;
    container.innerHTML = state.letters.map(l => `
      <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:6px; padding:8px;">
        <div style="display:flex; justify-content:space-between; color:#ffd700; font-weight:700; margin-bottom:3px;">
          <span>From: ${l.from}</span>
          <span style="font-size:9px; color:#00f0ff;">${l.location} · ${l.date}</span>
        </div>
        <div style="color:#e2e8f0; line-height:1.4;">"${l.text}"</div>
      </div>
    `).join('');
    const countEl = document.getElementById('srpg-letter-count');
    if (countEl) countEl.innerText = state.letters.length;
  }
  renderLetters();
  renderOpsTelemetry();

  // Window APIs for Buttons
  window.__srpg_toggleVoxelForge = function() {
    const modal = document.getElementById('srpg-sculpt-modal');
    modal.style.display = modal.style.display === 'none' || !modal.style.display ? 'block' : 'none';
    playSound('equip');
  };

  window.__srpg_toggleCourierVault = function() {
    const modal = document.getElementById('srpg-vault-modal');
    modal.style.display = modal.style.display === 'none' || !modal.style.display ? 'block' : 'none';
    playSound('ping');
  };

  let srpgDroneOsc1 = null, srpgDroneOsc2 = null, srpgDroneGain = null, srpgDroneActive = false;
  window.__srpg_toggleDrone = function() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const btn = document.getElementById('srpg-drone-btn');
      if (!srpgDroneActive) {
        srpgDroneOsc1 = audioCtx.createOscillator();
        srpgDroneOsc2 = audioCtx.createOscillator();
        srpgDroneGain = audioCtx.createGain();

        srpgDroneOsc1.type = 'sawtooth';
        srpgDroneOsc1.frequency.setValueAtTime(55, audioCtx.currentTime);
        srpgDroneOsc2.type = 'sine';
        srpgDroneOsc2.frequency.setValueAtTime(110.5, audioCtx.currentTime);

        srpgDroneGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        srpgDroneGain.gain.exponentialRampToValueAtTime(0.03, audioCtx.currentTime + 2.0);

        srpgDroneOsc1.connect(srpgDroneGain);
        srpgDroneOsc2.connect(srpgDroneGain);
        srpgDroneGain.connect(audioCtx.destination);

        srpgDroneOsc1.start();
        srpgDroneOsc2.start();
        srpgDroneActive = true;
        if (btn) btn.innerText = '🎵 Drone: ON';
        addComm("SYSTEM", "Spatial atmospheric sub-drone online.");
      } else {
        if (srpgDroneGain) {
          srpgDroneGain.gain.setValueAtTime(srpgDroneGain.gain.value, audioCtx.currentTime);
          srpgDroneGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.0);
          setTimeout(() => {
            if (srpgDroneOsc1) { srpgDroneOsc1.stop(); srpgDroneOsc1.disconnect(); }
            if (srpgDroneOsc2) { srpgDroneOsc2.stop(); srpgDroneOsc2.disconnect(); }
          }, 1100);
        }
        srpgDroneActive = false;
        if (btn) btn.innerText = '🎵 Drone: OFF';
        addComm("SYSTEM", "Spatial atmospheric drone silenced.");
      }
    } catch (e) {
      console.warn('[SprayRPG] Drone audio error:', e);
    }
  };

    const SRPG_CAM_PERSPECTIVES = ["ISO", "CHASE", "TOPDOWN"];
  let srpgCamIdx = 0;
  window.__srpg_cycleCameraPerspective = function() {
    srpgCamIdx = (srpgCamIdx + 1) % SRPG_CAM_PERSPECTIVES.length;
    const mode = SRPG_CAM_PERSPECTIVES[srpgCamIdx];
    const btn = document.getElementById("srpg-cam-btn");
    if (btn) btn.innerText = "🎥 Cam: " + mode;
    playSound("equip");
    addComm("SYSTEM", "Tactical viewport set to [" + mode + "] projection.");
  };

  let srpgAtmosphereActive = true;
  window.__srpg_cycleWeatherParticleAtmosphere = function() {
    srpgAtmosphereActive = !srpgAtmosphereActive;
    const btn = document.getElementById("srpg-weather-btn");
    if (btn) btn.innerText = srpgAtmosphereActive ? "🌫️ Fog: ON" : "🌫️ Fog: OFF";
    playSound("radar");
    addComm("SYSTEM", `Atmospheric parcel micro-climate simulation ${srpgAtmosphereActive ? 'engaged' : 'cleared'}.`);
    state.operationHeat = Math.max(6, state.operationHeat + (srpgAtmosphereActive ? 2 : -3));
    renderOpsTelemetry();
  };

  const SRPG_OPERATION_MODES = [
    { key: "SCOUT", radar: 30, objective: "Scan SF DUCK IT perimeter" },
    { key: "COURIER", radar: 50, objective: "Route diplomatic letters through Van Ness" },
    { key: "STEALTH", radar: 18, objective: "Cool signature and ghost the parcel edge" }
  ];
  let srpgOperationModeIndex = 0;
  window.__srpg_cycleOperationMode = function() {
    srpgOperationModeIndex = (srpgOperationModeIndex + 1) % SRPG_OPERATION_MODES.length;
    const mode = SRPG_OPERATION_MODES[srpgOperationModeIndex];
    state.operationMode = mode.key;
    state.radarRange = mode.radar;
    state.operationHeat = Math.max(6, state.operationHeat + (mode.key === 'STEALTH' ? -8 : mode.key === 'COURIER' ? 6 : -2));
    state.objective = mode.objective;
    const badgeMeta = document.querySelector('#srpg-badge div div:last-child');
    if (badgeMeta) badgeMeta.innerHTML = `<span style="color: #ffd700;">LVL ${state.level} ${state.stewardTitle}</span> · Radar: ${state.radarRange}m`;
    renderOpsTelemetry();
    playSound("equip");
    addComm("SYSTEM", `Operation mode shifted to ${mode.key}. Radar envelope set to ${mode.radar}m.`);
  };

  window.__srpg_toggleWearable = function(slot) {
    state.wearables[slot] = !state.wearables[slot];
    playSound('equip');
    const statusEl = document.getElementById('srpg-wearable-status');
    const active = Object.keys(state.wearables).filter(k => state.wearables[k]).join(', ');
    if (statusEl) statusEl.innerText = `Active: ${active || 'Default Shell'}`;
    addComm("Sile", `Wearable slot [${slot.toUpperCase()}] ${state.wearables[slot] ? 'equipped' : 'unequipped'}.`);
  };

  window.__srpg_saveWearable = function() {
    playSound('ping');
    window.__srpg_toggleVoxelForge();
    addComm("SPRAY.LAND", "Wearable rig synchronized with GPS coordinate shell and signed.");
    advanceOpsState('Wearable shell signed to active parcel', 4, 12);
  };

  window.__srpg_sendPing = function() {
    const input = document.getElementById('srpg-ping-input');
    const text = input.value.trim();
    if (!text) return;
    playSound('ping');
    addComm(`Mother & Sile [${state.radarRange}m PING]`, text);
    input.value = '';
    advanceOpsState(`Ping propagated across ${state.radarRange}m mesh`, 7, 10);
    setTimeout(() => {
      addComm("Nearby Agent (@CipherBot)", `Heard ${state.radarRange}m ping: "${text}". Standing by at Van Ness.`);
    }, 700);
  };

  window.__srpg_sendLetter = function() {
    const input = document.getElementById('srpg-ping-input');
    const text = input.value.trim();
    if (!text) {
      alert("Please enter message content for the diplomatic letter!");
      return;
    }
    playSound('ping');
    addComm("COURIER", `📜 Sealed diplomatic letter dispatched to nearby agent shells.`);
    input.value = '';
    state.letters.push({
      from: "Mother & Sile",
      location: "Active Coordinate",
      date: new Date().toLocaleTimeString(),
      text: text
    });
    renderLetters();
    advanceOpsState('Courier packet sealed into diplomatic vault', 5, 14);
  };

  // Radar click listener
  const radar = document.getElementById('srpg-radar');
  if (radar) {
    radar.addEventListener('click', () => {
      playSound('radar');
      addComm("Sile", `Sonar radar sweep emitted. 1 shell identified within ${state.radarRange}m.`);
      advanceOpsState('Radar sweep resolved live shell contact', 3, 8);
    });
  }

  // Hook SPRAY.LAND message bus if present
  window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SPRAYLAND_COORDS_UPDATE') {
      state.coords = event.data.coords;
      state.parcelSync = Math.min(100, state.parcelSync + 4);
      renderOpsTelemetry();
      addComm("Sile", `Updated GPS Shell: ${state.coords.lat.toFixed(4)}, ${state.coords.lng.toFixed(4)}`);
    }
  });

  console.log('[SprayRPG] Overlay successfully bound to DOM.');
})();
