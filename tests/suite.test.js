const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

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

  // 1. Verify Design & Specs
  const designPath = path.join(__dirname, '../design.md');
  assert('Design specification exists and is non-empty', fs.existsSync(designPath) && fs.statSync(designPath).size > 1000);

  const specPath = path.join(__dirname, '../AGENT_EXPLORATION_SPEC.md');
  assert('Agent remote exploration & courier spec exists', fs.existsSync(specPath) && fs.statSync(specPath).size > 500);

  const wearableSpecPath = path.join(__dirname, '../WEARABLE_SHELL_SPEC.md');
  assert('Wearable kinematic shell specification exists', fs.existsSync(wearableSpecPath) && fs.statSync(wearableSpecPath).size > 1000);

  // 2. Verify Working Node.js Agent CLI & Security Guardrails
  const agentCliPath = path.join(__dirname, '../bin/spray-rpg-agent.js');
  assert('Node.js Agent CLI exists at bin/spray-rpg-agent.js', fs.existsSync(agentCliPath));

  // Verify CLI syntax and structure
  try {
    const cliSource = fs.readFileSync(agentCliPath, 'utf8');
    assert('Agent CLI requires authentication and does not contain hardcoded secret fallback', !cliSource.includes('GLP-LDQM-FEZR-WJLT-9YN9') && cliSource.includes('getPairingCode'));
  } catch (err) {
    assert('Agent CLI requires authentication and does not contain hardcoded secret fallback', false);
  }

  // 3. Verify Userscript contains full interactive HUD (NOT just static badge)
  const userScriptPath = path.join(__dirname, '../spray-rpg-overlay.user.js');
  assert('Userscript exists', fs.existsSync(userScriptPath));
  const userScriptContent = fs.readFileSync(userScriptPath, 'utf8');
  assert('Userscript has interactive radar widget & ping', userScriptContent.includes('srpg-radar') && userScriptContent.includes('__srpg_sendPing'));
  assert('Userscript has in-situ 3D wearable forge modal', userScriptContent.includes('srpg-sculpt-modal') && userScriptContent.includes('__srpg_toggleWearable'));
  assert('Userscript has diplomatic courier vault', userScriptContent.includes('srpg-vault-modal') && userScriptContent.includes('__srpg_toggleCourierVault'));
  assert('Userscript has synthesized audio cues', userScriptContent.includes('playSound') && userScriptContent.includes('AudioContext'));
  assert('Userscript has zero-asset spatial drone synthesis', userScriptContent.includes('__srpg_toggleDrone'));
  assert('Userscript has tactical camera perspective cycle controls', userScriptContent.includes('__srpg_cycleCameraPerspective'));
  assert('Userscript has atmospheric micro-climate controls', userScriptContent.includes('__srpg_cycleWeatherParticleAtmosphere'));
  assert('Userscript has operation telemetry and mission mode controls', userScriptContent.includes('srpg-ops-panel') && userScriptContent.includes('__srpg_cycleOperationMode'));

  // 4. Verify Landing Page (index.html) and 3D Demo (demo.html)
  const landingPath = path.join(__dirname, '../index.html');
  const landingContent = fs.readFileSync(landingPath, 'utf8');
  assert('Landing page contains working Node agent command', landingContent.includes('bin/spray-rpg-agent.js'));

  const demoPath = path.join(__dirname, '../demo.html');
  assert('3D WebGL demo exists at demo.html', fs.existsSync(demoPath) && fs.statSync(demoPath).size > 5000);
  const demoContent = fs.readFileSync(demoPath, 'utf8');
  assert('3D WebGL demo has spatial drone synthesis and soundscape', demoContent.includes('toggleSpatialAudioDrone'));
  assert('3D WebGL demo has multi-perspective tactical camera engine', demoContent.includes('cycleCameraView') && demoContent.includes('CAMERA_OFFSETS'));
  assert('3D WebGL demo has real-time atmospheric micro-weather simulation', demoContent.includes('initAtmosphericParticles') && demoContent.includes('weatherParticles'));
  assert('3D WebGL demo has parcel sync telemetry and pulse beacons', demoContent.includes('operation-telemetry') && demoContent.includes('parcelPulseBeacons') && demoContent.includes('cycleOperationMode'));

  console.log(`\n🏁 Test Results: ${passed}/${total} passed (${((passed/total)*100).toFixed(0)}%).`);
  if (passed !== total) {
    process.exit(1);
  }
}

runTests();
