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

  // 5. Verify Prototype HTML & Gameplay Engines
  const htmlPath = path.join(__dirname, '../index.html');
  assert('Interactive WebGL prototype exists', fs.existsSync(htmlPath) && fs.statSync(htmlPath).size > 5000);

  const htmlContent = fs.readFileSync(htmlPath, 'utf8');
  assert('Contains Three.js WebGL rendering engine', htmlContent.includes('three.min.js') && htmlContent.includes('THREE.Scene'));
  assert('Contains 3D Avatar and companion logic', htmlContent.includes('createPlayerAvatar') && htmlContent.includes('companionMesh'));
  assert('Contains Proximity Radar component', htmlContent.includes('radar-widget') && htmlContent.includes('radar-blip'));
  assert('Contains Interaction Handshake Encounter modal', htmlContent.includes('encounter-modal') && htmlContent.includes('acceptAlliance'));
  assert('Contains Agent Mesh Comms log', htmlContent.includes('comms-log') && htmlContent.includes('Sile:'));
  assert('Contains Proximity Ping and Chat broadcast', htmlContent.includes('sendProximityPing') && htmlContent.includes('chat-courier-panel'));
  assert('Contains Asynchronous Courier Letter passing system', htmlContent.includes('dispatchCourierLetter'));
  assert('Contains 3D coordinate-projected nametags', htmlContent.includes('badge-3d') && htmlContent.includes('updateNametags'));
  assert('Contains Avatar & Shell Customizer drawer', htmlContent.includes('avatar-customizer-modal') && htmlContent.includes('toggleCustomizer'));
  assert('Contains Suggested Archetype Presets (Duck, Cyber, Wizard, Stealth)', htmlContent.includes('AVATAR_PRESETS') && htmlContent.includes('applyAvatarPreset'));
  assert('Contains Wearable Art Rig (Wings, Halo, Shield attachments)', htmlContent.includes('buildWearableArtRig') && htmlContent.includes('toggleWearable'));
  assert('Contains Web Audio Synthesizer for tactical MMORPG sound feedback', htmlContent.includes('playSound') && htmlContent.includes('AudioContext'));
  assert('Contains 3D Locomotion Particle Wake Trails', htmlContent.includes('initLocomotionTrail') && htmlContent.includes('recordLocomotionTrail'));
  assert('Contains In-Situ 3D Voxel Sculptor Studio', htmlContent.includes('voxel-studio-modal') && htmlContent.includes('addSculptVoxel') && htmlContent.includes('mintSculptToShell'));
  assert('Contains Diplomatic Courier Letter Vault & Inbox', htmlContent.includes('courier-vault-modal') && htmlContent.includes('toggleCourierVault'));

  // 6. Verify Userscript / Bookmarklet Overlay
  const userScriptPath = path.join(__dirname, '../spray-rpg-overlay.user.js');
  assert('Userscript additive injection layer exists', fs.existsSync(userScriptPath) && fs.statSync(userScriptPath).size > 500);

  console.log(`\n🏁 Test Results: ${passed}/${total} passed (${((passed/total)*100).toFixed(0)}%).`);
  if (passed !== total) {
    process.exit(1);
  }
}

runTests();
