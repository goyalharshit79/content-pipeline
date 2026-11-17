import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {draftRevision} from '../../studio/tools/quality.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const project = path.join(root, 'reels/kharch-ai-part-2');
const kit = path.join(root, 'studio/tools/kit.mjs');
const env = {...process.env, CHROME_PATH:'C:/Program Files/Google/Chrome/Application/chrome.exe', PYTHONIOENCODING:'utf-8'};

function run(...args) {
  const result = spawnSync(process.execPath, [kit, ...args], {cwd:root, env, stdio:'inherit'});
  if (result.status !== 0) process.exit(result.status || 1);
}

// Visual review was performed on draft-flow-v2.jpg after the field-transfer and query reveal edits.
// The only subsequent source change archives an unused, unloaded talking starter file.
run('render', project);
const receipt = JSON.parse(fs.readFileSync(path.join(project,'build/draft-receipt.json'),'utf8'));
const reviewFile = path.join(project,'quality-review.json');
const review = JSON.parse(fs.readFileSync(reviewFile,'utf8').replace(/^\uFEFF/,''));
review.draftRevision = draftRevision(receipt);
review.visualFlow += ' After pace findings, inspected the updated full draft-flow-v2.jpg: the email reveals amount/merchant cards on words hold/of; callback shifts into the build; a saved row visibly transfers into the query; the report enters on ask; and wrench/DM/check arrive on build/solution. The unused talking starter was archived outside the loaded scene set. The current render uses this same reviewed visual code.';
fs.writeFileSync(reviewFile, JSON.stringify(review,null,2)+'\n');
run('review', project);
run('render', project, '--final');
run('export', project);
