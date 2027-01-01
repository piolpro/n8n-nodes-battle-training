const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const manifest = require('../package.json');
const entry = path.resolve(root, manifest.n8n.nodes[0]);
const {description} = new (require(entry).BattleTraining)();
test('n8n can load the declared node and its packaged icon', () => {
  assert.equal(description.name, 'battleTraining');
  assert.ok(fs.statSync(path.join(path.dirname(entry), description.icon.slice(5))).isFile());
});
test('all four operations route public GET requests to the intended API', () => {
  assert.equal(description.requestDefaults.baseURL, 'https://api.battle.training');
  const ops = description.properties.find(p => p.name === 'operation').options;
  assert.deepEqual(ops.map(o => o.value), ['ladder', 'bot', 'matches', 'live']);
  assert.ok(ops.every(o => o.routing.request.method === 'GET'));
  assert.equal(ops[2].routing.request.qs.limit, '={{$parameter.limit}}');
});
