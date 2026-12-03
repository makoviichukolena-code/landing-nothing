import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const inputImagesDir = 'src/assets/images';
const outputImagesDir = 'public/images';
const inputIconsDir = 'src/assets/icons';
const outputIconsDir = 'public/icons';

await fs.mkdir(outputImagesDir, { recursive: true });
const imageEntries = await fs.readdir(inputImagesDir, { withFileTypes: true });

for (const entry of imageEntries) {
    if (!entry.isFile()) continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (ext !== '.png') continue;

    const fullPath = path.join(inputImagesDir, entry.name);
    const outPath = path.join(outputImagesDir, entry.name.toLowerCase());

    await sharp(fullPath)
        .png({ quality: 85, compressionLevel: 8 })
        .toFile(outPath);
}

await fs.mkdir(outputIconsDir, { recursive: true });
const iconEntries = await fs.readdir(inputIconsDir, { withFileTypes: true });

for (const entry of iconEntries) {
    if (!entry.isFile()) continue;
    if (path.extname(entry.name).toLowerCase() !== '.svg') continue;

    const srcIcon = path.join(inputIconsDir, entry.name);
    const destIcon = path.join(outputIconsDir, entry.name);
    await fs.copyFile(srcIcon, destIcon);
}