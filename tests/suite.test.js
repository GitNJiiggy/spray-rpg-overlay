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

  // 2. Verify Prototype HTML
  const htmlPath = path.join(__dirname, '../index.html');
  assert('Interactive WebGL prototype exists', fs.existsSync(htmlPath) && fs.statSync(htmlPath).size > 5000);

  const htmlContent = fs.readFileSync(htmlPath, 'utf8');
  assert('Contains Three.js WebGL rendering engine', htmlContent.includes('three.min.js') && htmlContent.includes('THREE.Scene'));
  assert('Contains 3D Avatar and companion logic', htmlContent.includes('createPlayerAvatar') && htmlContent.includes('companionMesh'));
  assert('Contains Proximity Radar component', htmlContent.includes('radar-widget') && htmlContent.includes('radar-blip'));
  assert('Contains Interaction Handshake Encounter modal', htmlContent.includes('encounter-modal') && htmlContent.includes('acceptAlliance'));
  assert('Contains Agent Mesh Comms log', htmlContent.includes('comms-log') && htmlContent.includes('Sile:'));
  assert('Contains 3D coordinate-projected nametags', htmlContent.includes('badge-3d') && htmlContent.includes('updateNametags'));

  // 3. Verify Userscript / Bookmarklet Overlay
  const userScriptPath = path.join(__dirname, '../spray-rpg-overlay.user.js');
  assert('Userscript additive injection layer exists', fs.existsSync(userScriptPath) && fs.statSync(userScriptPath).size > 500);

  console.log(`\n🏁 Test Results: ${passed}/${total} passed (${((passed/total)*100).toFixed(0)}%).`);
  if (passed !== total) {
    process.exit(1);
  }
}

runTests();
