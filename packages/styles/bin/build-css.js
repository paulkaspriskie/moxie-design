const fs = require('fs');
const path = require('path');
const autoprefixer = require('autoprefixer');
const postcss = require('postcss');
const cssnano = require('cssnano');

const inputFile = path.resolve(__dirname, '../src/css/index.css');
const outputDir = path.resolve(__dirname, '../dist');
const outputFile = path.join(outputDir, 'index.css');

(async function build() {
  try {
    console.log('🔨 Building: @moxie-design/styles...');

    const css = await fs.promises.readFile(inputFile, 'utf8');
    const result = await postcss([autoprefixer, cssnano]).process(css, {
      from: inputFile,
      to: outputFile,
    });

    await fs.promises.mkdir(outputDir, { recursive: true });
    await fs.promises.writeFile(outputFile, result.css);

    console.log('🎉 Build completed successfully: @moxie-design/styles!');
  } catch (error) {
    console.error('❌ Build failed:', error);
    process.exit(1);
  }
})();
