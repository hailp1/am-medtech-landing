const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');

// Images to convert
const imagesToConvert = [
    'banner.png',
    'logo_medtech.png',
    'dms_map_bg.png',
    'hex-bg.png',
    'competency_growth_chart.png',
    'halo_network_bg.png'
];

async function convertToWebP() {
    console.log('🎨 Starting image conversion to WebP...\n');

    for (const imageName of imagesToConvert) {
        const inputPath = path.join(publicDir, imageName);
        const outputPath = path.join(publicDir, imageName.replace(/\.(png|jpg|jpeg)$/i, '.webp'));

        if (!fs.existsSync(inputPath)) {
            console.log(`⚠️  Skipping ${imageName} - file not found`);
            continue;
        }

        try {
            const inputStats = fs.statSync(inputPath);
            const inputSizeKB = (inputStats.size / 1024).toFixed(2);

            await sharp(inputPath)
                .webp({ quality: 85, effort: 6 })
                .toFile(outputPath);

            const outputStats = fs.statSync(outputPath);
            const outputSizeKB = (outputStats.size / 1024).toFixed(2);
            const reduction = (((inputStats.size - outputStats.size) / inputStats.size) * 100).toFixed(1);

            console.log(`✅ ${imageName}`);
            console.log(`   Before: ${inputSizeKB} KB`);
            console.log(`   After:  ${outputSizeKB} KB`);
            console.log(`   Saved:  ${reduction}% reduction\n`);
        } catch (error) {
            console.error(`❌ Error converting ${imageName}:`, error.message);
        }
    }

    console.log('🎉 Image conversion complete!');
}

convertToWebP().catch(console.error);
