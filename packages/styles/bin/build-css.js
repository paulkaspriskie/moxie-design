/**
 *  @fileOverview Builds @moxie-design/styles into dist/.
 *
 *  dist/index.css                    every token, base style and component
 *  dist/tokens.css, dist/base.css    standalone pieces of index.css
 *  dist/components/<name>.css        one component, for global use (React)
 *  dist/components/<name>.css.js     the same CSS as a default-exported
 *                                    string, for Lit's static styles
 *  dist/components/<name>.css.d.ts   types for the module above
 */
import fs from 'node:fs';
import path from 'node:path';
import cssnano from 'cssnano';
import postcss from 'postcss';
import postcssConfig from '../postcss.config.js';

const packageDir = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(packageDir, 'src/css');
const outDir = path.join(packageDir, 'dist');
const processor = postcss([...postcssConfig.plugins, cssnano()]);

/**
 * Compiles one source file and writes it to the same relative path in dist/.
 * @param {string} relativePath path of the source file inside src/css.
 *
 * @returns {Promise<string>} the compiled CSS.
 */
const buildFile = async (relativePath) => {
  const from = path.join(srcDir, relativePath);
  const to = path.join(outDir, relativePath);
  const css = await fs.promises.readFile(from, 'utf8');
  const result = await processor.process(css, { from, to });

  await fs.promises.mkdir(path.dirname(to), { recursive: true });
  await fs.promises.writeFile(to, result.css);

  return result.css;
};

/**
 * Writes the JS string module and its type declaration for a component.
 * @param {string} relativePath path of the component's CSS inside src/css.
 * @param {string} css          the compiled CSS.
 */
const writeCssModule = async (relativePath, css) => {
  const to = path.join(outDir, relativePath);

  await fs.promises.writeFile(
    `${to}.js`,
    `export default ${JSON.stringify(css)};\n`
  );
  await fs.promises.writeFile(
    `${to}.d.ts`,
    'declare const styles: string;\nexport default styles;\n'
  );
};

(async function build() {
  try {
    console.log('🔨 Building: @moxie-design/styles...');

    await fs.promises.rm(outDir, { recursive: true, force: true });

    const components = (
      await fs.promises.readdir(path.join(srcDir, 'components'))
    )
      .filter((file) => file.endsWith('.css'))
      .map((file) => path.join('components', file));

    await Promise.all(
      ['index.css', 'tokens.css', 'base.css'].map((file) => buildFile(file))
    );
    await Promise.all(
      components.map(async (file) =>
        writeCssModule(file, await buildFile(file))
      )
    );

    console.log('🎉 Build completed successfully: @moxie-design/styles!');
  } catch (error) {
    console.error('❌ Build failed:', error);
    process.exit(1);
  }
})();
