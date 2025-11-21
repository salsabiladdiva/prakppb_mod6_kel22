const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const assetsDir = path.join(__dirname, '..', 'assets');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

async function resize() {
  ensureDir(assetsDir);

  const inputSplash = path.join(assetsDir, 'naruto-logo.png');
  const splashOut = path.join(assetsDir, 'naruto-logo-splash.png');

  const inputIcon = path.join(assetsDir, 'icon.png');
  const iconOut = path.join(assetsDir, 'icon-1024.png');

  const adaptiveIn = path.join(assetsDir, 'adaptive-icon.png');
  const adaptiveOut = path.join(assetsDir, 'adaptive-foreground-1080.png');

  try {
    // Splash: target 1242x2436 (portrait). Use contain with black background to preserve aspect ratio.
    await sharp(inputSplash)
      .resize(1242, 2436, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 1 } })
      .png()
      .toFile(splashOut);
    console.log('Created', splashOut);

    // Icon: 1024x1024 PNG
    await sharp(inputIcon)
      .resize(1024, 1024, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(iconOut);
    console.log('Created', iconOut);

    // Adaptive icon foreground: 1080x1080 PNG
    await sharp(adaptiveIn)
      .resize(1080, 1080, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(adaptiveOut);
    console.log('Created', adaptiveOut);

    console.log('All assets resized successfully.');
  } catch (err) {
    console.error('Error resizing images:', err);
    process.exit(1);
  }
}

resize();
