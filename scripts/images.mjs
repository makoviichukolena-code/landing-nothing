import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const inputDir = 'src-images';
const outputDir = 'src/assets/images';

await fs.mkdir(outputDir, { recursive: true });
const files = await fs.readdir(inputDir);

for (const file of files) {
    if (!/\.(png|jpe?g|webp)$/i.test(file)) {
        continue;
    }

    const name = path.parse(file).name;
    const srcPath = path.join(inputDir, file);

    await sharp(srcPath)
        .resize({ width: 1200, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(outputDir, name + '.webp'));

    await sharp(srcPath)
        .resize({ width: 1200, withoutEnlargement: true })
        .avif({ quality: 65 })
        .toFile(path.join(outputDir, name + '.avif'));

    await sharp(srcPath)
        .resize({ width: 1200, withoutEnlargement: true })
        .jpeg({ quality: 82 })
        .toFile(path.join(outputDir, name + '.jpg'));
}