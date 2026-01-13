import { execSync } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

function runCommand(command) {
  console.log(`\n> ${command}`);
  execSync(command, { stdio: 'inherit' });
}

function parseVersionArgument() {
  const args = process.argv.slice(2);
  const versionIndex = args.indexOf('--version');
  
  if (versionIndex === -1 || versionIndex === args.length - 1) {
    return 'minor'; // default
  }
  
  const versionValue = args[versionIndex + 1].toLowerCase();
  
  if (versionValue === 'major' || versionValue === 'minor' || versionValue === 'patch') {
    return versionValue;
  }
  
  throw new Error(`Invalid --version value: ${versionValue}. Must be 'major', 'minor', or 'patch'.`);
}

async function main() {
  console.log('Starting build and package process...\n');

  // Parse version type argument
  const versionType = parseVersionArgument();
  console.log(`Version type: ${versionType}`);

  // Step 1: Update version based on type
  let updatedVersion = 'minor';
  switch(versionType) {
    case 'major':
      updatedVersion = 'major';
      break;
    case 'minor':
      updatedVersion = 'minor';
      break;
    case 'patch':
      updatedVersion = 'patch';
      break;
  }
  runCommand(`npm version ${updatedVersion}`);

  // Step 2: Run npm pack with the new version
  console.log('\nStep 2: Creating package with new version...');
  runCommand('npm run build && npm pack --pack-destination ./versions');
  
  console.log(`\n✓ Build complete!`);
  console.log(`  - Built package with version ${updatedVersion}`);
  console.log(`  - Created package: @isara-search-${updatedVersion}.tgz`);
}

main().catch((error) => {
  console.error('Build failed:', error);
  process.exit(1);
});
