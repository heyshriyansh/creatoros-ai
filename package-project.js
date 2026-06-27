const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Configuration
const TEMP_DIR_NAME = 'creatoros-ai-submission';
const ZIP_FILE_NAME = 'creatoros-ai-submission.zip';

const EXCLUDE_DIRS = new Set([
  'node_modules',
  'dist',
  '.git',
  '.system_generated',
  TEMP_DIR_NAME,
  '.github',
  '.vscode',
  '.idea',
  'brain'
]);

const EXCLUDE_FILES = new Set([
  ZIP_FILE_NAME,
  '.env',
  '.DS_Store'
]);

const rootDir = __dirname;
const tempDir = path.join(rootDir, TEMP_DIR_NAME);
const zipPath = path.join(rootDir, ZIP_FILE_NAME);

function deleteFolderRecursive(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.readdirSync(dirPath).forEach((file) => {
      const curPath = path.join(dirPath, file);
      if (fs.lstatSync(curPath).isDirectory()) {
        deleteFolderRecursive(curPath);
      } else {
        fs.unlinkSync(curPath);
      }
    });
    fs.rmdirSync(dirPath);
  }
}

function copyRecursive(src, dest) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    const baseName = path.basename(src);
    if (EXCLUDE_DIRS.has(baseName)) {
      return;
    }
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const files = fs.readdirSync(src);
    files.forEach((file) => {
      copyRecursive(path.join(src, file), path.join(dest, file));
    });
  } else {
    const baseName = path.basename(src);
    if (EXCLUDE_FILES.has(baseName)) {
      return;
    }
    fs.copyFileSync(src, dest);
  }
}

console.log('📦 CreatorOS AI School Project Packager');
console.log('=========================================');

try {
  // Clean up any existing temp folder or zip
  if (fs.existsSync(tempDir)) {
    console.log('🧹 Cleaning previous temporary folders...');
    deleteFolderRecursive(tempDir);
  }
  if (fs.existsSync(zipPath)) {
    console.log('🧹 Removing old ZIP archive...');
    fs.unlinkSync(zipPath);
  }

  // Copy files to temp folder
  console.log('📂 Copying project source code (excluding node_modules)...');
  copyRecursive(rootDir, tempDir);

  // Compress using PowerShell (built-in on Windows)
  console.log('🗜️ Creating ZIP archive...');
  const powershellCommand = `powershell -Command "Compress-Archive -Path '${tempDir}\\*' -DestinationPath '${zipPath}' -Force"`;
  execSync(powershellCommand, { stdio: 'inherit' });

  // Clean up temp folder
  console.log('🧹 Cleaning up temporary files...');
  deleteFolderRecursive(tempDir);

  console.log('\n✅ Success!');
  console.log(`📁 Your submission-ready ZIP file has been created at:`);
  console.log(`👉 ${zipPath}`);
  console.log('\nYou can now share this ZIP file with your teacher or upload it as your school project!');
} catch (error) {
  console.error('\n❌ Packaging failed:', error.message);
  // Clean up on failure
  if (fs.existsSync(tempDir)) {
    deleteFolderRecursive(tempDir);
  }
}
