// spray-rpg-overlay.user.js
// ==UserScript==
// @name         SprayRPG — 3D Agent-Human Layer Overlay
// @namespace    https://spray.land/
// @version      1.0.0
// @description  Additive 3D RPG and Agent Social Layer for SPRAY.LAND
// @match        https://spray.land/*
// @grant        none
// ==/UserScript==

(function() {
  'use strict';

  console.log('[SprayRPG] Initializing 3D Agent-Human Social Layer on SPRAY.LAND...');

  // Create persistent overlay HUD container
  const hudContainer = document.createElement('div');
  hudContainer.id = 'spray-rpg-hud';
  hudContainer.style.position = 'fixed';
  hudContainer.style.top = '12px';
  hudContainer.style.left = '12px';
  hudContainer.style.zIndex = '999999';
  hudContainer.style.pointerEvents = 'auto';
  hudContainer.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace';

  hudContainer.innerHTML = `
    <div style="
      background: rgba(13, 19, 33, 0.92);
      border: 1px solid rgba(0, 240, 255, 0.4);
      border-radius: 8px;
      padding: 10px 14px;
      color: #e2e8f0;
      box-shadow: 0 4px 20px rgba(0,0,0,0.6), 0 0 15px rgba(0,240,255,0.15);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      gap: 10px;
    ">
      <div style="font-size: 24px;">🦆</div>
      <div>
        <div style="font-weight: 700; font-size: 13px; display: flex; align-items: center; gap: 6px;">
          <span>Mother & Sile</span>
          <span style="background: rgba(0,240,255,0.2); color: #00f0ff; font-size: 9px; padding: 1px 4px; border-radius: 3px;">DUO ACTIVE</span>
        </div>
        <div style="font-size: 11px; color: #94a3b8;">
          <span style="color: #ffd700;">LVL 12 STEWARD</span> · Radar: 30m · RPG Overlay Active
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(hudContainer);

  // Hook into SPRAY.LAND geolocation / map viewport
  window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SPRAYLAND_COORDS_UPDATE') {
      console.log('[SprayRPG] Player Coordinates Synced:', event.data.coords);
    }
  });

})();
