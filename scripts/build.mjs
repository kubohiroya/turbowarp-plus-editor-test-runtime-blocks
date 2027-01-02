// The upstream entry installs window.Blockly. Keep the classic script URL for existing consumers.
import {build} from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {scripts} from '../index.js';

const source = path.dirname(createRequire(import.meta.url).resolve('scratch-blocks/package.json'));
fs.rmSync('dist', {recursive: true, force: true});
await build({entryPoints: ['scratch-blocks'], bundle: true, platform: 'browser', format: 'iife',
    outfile: path.join('dist', scripts[0]), legalComments: 'eof'});
fs.cpSync(path.join(source, 'media'), 'dist/media', {recursive: true});
const {version} = JSON.parse(fs.readFileSync(path.join(source, 'package.json'), 'utf8'));
const pinned = JSON.parse(fs.readFileSync('package.json', 'utf8')).devDependencies['scratch-blocks'];
fs.writeFileSync('dist/source.json', `${JSON.stringify({package: 'scratch-blocks', version, source: pinned}, null, 2)}\n`);
