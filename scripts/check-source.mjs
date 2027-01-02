import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';

/** @param {string} guiResolved */
export function checkSource(guiResolved) {
    const {source} = JSON.parse(fs.readFileSync('dist/source.json', 'utf8'));
    const declared = JSON.parse(fs.readFileSync('package.json', 'utf8')).devDependencies['scratch-blocks'];
    const locked = JSON.parse(fs.readFileSync('package-lock.json', 'utf8')).packages['node_modules/scratch-blocks'].resolved;
    const expected = guiResolved.replace(/^git\+ssh:\/\/git@github\.com\//, 'git+https://github.com/');
    assert.match(expected, /^git\+https:\/\/github\.com\/TurboWarp\/scratch-blocks\.git#[0-9a-f]{40}$/);
    assert.equal(declared, expected, 'scratch-blocks in package.json differs from the GUI');
    assert.equal(locked.replace(/^git\+ssh:\/\/git@github\.com\//, 'git+https://github.com/'), expected, 'scratch-blocks lock differs from the GUI');
    assert.equal(source, expected, 'scratch-blocks in dist/source.json differs from the GUI');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const gui = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
    checkSource(gui.packages['node_modules/scratch-blocks'].resolved);
}
