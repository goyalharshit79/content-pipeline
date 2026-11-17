import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const kit = path.join(root,'studio/tools/kit.mjs');
const env = {...process.env, CHROME_PATH:'C:/Program Files/Google/Chrome/Application/chrome.exe', PYTHONIOENCODING:'utf-8'};

function run(...args) {
  const result = spawnSync(process.execPath,[kit,...args],{cwd:root,env,stdio:'inherit'});
  if (result.status!==0) process.exit(result.status||1);
}

for (const part of [1,2]) {
  const project = path.join(root,`reels/kharch-ai-part-${part}`);
  run('review',project);
  run('render',project,'--final');
  run('export',project);
  const name = `kharch-ai-part-${part}-v2.mp4`;
  const target = path.join(project,'out/v2',name);
  if (fs.existsSync(target)) throw new Error('A v2 release already exists; preserve it and choose the next revision.');
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.renameSync(path.join(project,'out',name),target);
  console.log(`Revised release: ${target}`);
}
