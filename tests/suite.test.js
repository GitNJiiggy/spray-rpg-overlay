const fs = require('fs');
const path = require('path');

function runTests() {
  console.log('🧪 Starting SprayRPG Automated Test Suite...');
  let passed = 0;
  let total = 0;

  function assert(name, condition) {
    total++;
    if (condition) {
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${name}`);
    }
  }

  // 1. Verify Design Doc Existence
  const designPath = path.join(__dirname, '../design.md');
  assert('Design specification exists and is non-empty', fs.existsSync(designPath) && fs.statSync(designPath).size > 1000);

  // 2. Verify Spec for Agent Remote Exploration & Courier
  const specPath = path.join(__dirname, '../AGENT_EXPLORATION_SPEC.md');
  assert('Agent remote exploration & courier spec exists', fs.existsSync(specPath) && fs.statSync(specPath).size > 500);

  // 3. Verify Spec for Wearable Kinematic Shells
  const wearableSpecPath = path.join(__dirname, '../WEARABLE_SHELL_SPEC.md');
  assert('Wearable kinematic shell specification exists', fs.existsSync(wearableSpecPath) && fs.statSync(wearableSpecPath).size > 1000);

  // 4. Verify CI GitHub Actions Workflow
  const ciPath = path.join(__dirname, '../.github/workflows/ci.yml');
  assert('Automated GitHub Actions CI pipeline exists', fs.existsSync(ciPath) && fs.statSync(ciPath).size > 100);

  // 5. Verify Landing Page (index.html) with 1-Click Integration Links
  const landingPath = path.join(__dirname, '../index.html');
  assert('Landing page exists at index.html', fs.existsSync(landingPath) && fs.statSync(landingPath).size > 2000);

  const landingContent = fs.readFileSync(landingPath, 'utf8');
  assert('Landing page contains 1-click userscript/bookmarklet install links', landingContent.includes('spray-rpg-overlay.user.js') && landingContent.includes('Drag Me: [ ⚔️ SprayRPG Overlay ]'));
  assert('Landing page contains Agent MCP integration instructions', landingContent.includes('Option 2: MCP / Autonomous Agent Bridge') && landingContent.includes('tab-agent'));

  // 6. Verify Playable 3D WebGL World (demo.html)
  const demoPath = path.join(__dirname, '../demo.html');
  assert('Interactive WebGL demo exists at demo.html', fs.existsSync(demoPath) && fs.statSync(demoPath).size > 5000);

  const demoContent = fs.readFileSync(demoPath, 'utf8');
  assert('Demo contains Three.js WebGL rendering engine', demoContent.includes('three.min.js') && demoContent.includes('THREE.Scene'));
  assert('Demo contains 3D Avatar and companion logic', demoContent.includes('createPlayerAvatar') && demoContent.includes('companionMesh'));
  assert('Demo contains Proximity Radar component', demoContent.includes('radar-widget') && demoContent.includes('radar-blip'));
  assert('Demo contains Interaction Handshake Encounter modal', demoContent.includes('encounter-modal') && demoContent.includes('acceptAlliance'));
  assert('Demo contains Agent Mesh Comms log', demoContent.includes('comms-log') && demoContent.includes('Sile:'));
  assert('Demo contains Proximity Ping and Chat broadcast', demoContent.includes('sendProximityPing') && demoContent.includes('chat-courier-panel'));
  assert('Demo contains Asynchronous Courier Letter passing system', demoContent.includes('dispatchCourierLetter'));
  assert('Demo contains 3D coordinate-projected nametags', demoContent.includes('badge-3d') && demoContent.includes('updateNametags'));
  assert('Demo contains Avatar & Shell Customizer drawer', demoContent.includes('avatar-customizer-modal') && demoContent.includes('toggleCustomizer'));
  assert('Demo contains Suggested Archetype Presets (Duck, Cyber, Wizard, Stealth)', demoContent.includes('AVATAR_PRESETS') && demoContent.includes('applyAvatarPreset'));
  assert('Demo contains Wearable Art Rig (Wings, Halo, Shield attachments)', demoContent.includes('buildWearableArtRig') && demoContent.includes('toggleWearable'));
  assert('Demo contains Web Audio Synthesizer for tactical MMORPG sound feedback', demoContent.includes('playSound') && demoContent.includes('AudioContext'));
  assert('Demo contains 3D Locomotion Particle Wake Trails', demoContent.includes('initLocomotionTrail') && demoContent.includes('recordLocomotionTrail'));
  assert('Demo contains In-Situ 3D Voxel Sculptor Studio', demoContent.includes('voxel-studio-modal') && demoContent.includes('addSculptVoxel') && demoContent.includes('mintSculptToShell'));
  assert('Demo contains Diplomatic Courier Letter Vault & Inbox', demoContent.includes('courier-vault-modal') && demoContent.includes('toggleCourierVault'));

  // 7. Verify Userscript / Bookmarklet Overlay
  const userScriptPath = path.join(__dirname, '../spray-rpg-overlay.user.js');
  assert('Userscript additive injection layer exists', fs.existsSync(userScriptPath) && fs.statSync(userScriptPath).size > 500);

  console.log(`\n🏁 Test Results: ${passed}/${total} passed (${((passed/total)*100).toFixed(0)}%).`);
  if (passed !== total) {
    process.exit(1);
  }
}

runTests();
