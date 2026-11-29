const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
for (const filename of [
  'questions.js', 'roster-elysion-missilis.js', 'roster-tetra.js',
  'roster-pilgrim-standards.js', 'matching.js',
]) {
  vm.runInContext(readFileSync(path.join(__dirname, filename), 'utf8'), context, { filename });
}
const { questions, roster, findMatch, describeMatch, shuffledOptionIndices } = vm.runInContext(
  '({ questions, roster, findMatch, describeMatch, shuffledOptionIndices })', context
);

test('each of the 12 questions has four options with distinct compatible partners', () => {
  assert.equal(questions.length, 12);
  for (const question of questions) {
    assert.equal(question.options.length, 4);
    assert.equal(question.compatible.length, 4);
    question.compatible.forEach((partner, index) => {
      assert.notEqual(partner, index);
      assert.equal(question.compatible[partner], index);
    });
  }
});

test('shuffling changes display positions and keeps canonical option indices', () => {
  const math = vm.runInContext('Math', context);
  const random = math.random;
  const options = questions[0].options;
  const before = options.slice();
  try {
    math.random = () => 0;
    assert.deepEqual(Array.from(shuffledOptionIndices(options)), [1, 2, 3, 0]);
    math.random = () => 0.5;
    assert.deepEqual(Array.from(shuffledOptionIndices(options)), [0, 3, 1, 2]);
    assert.deepEqual(options, before);
  } finally {
    math.random = random;
  }
});

test('all 179 roster entries have unique identities and can win outright', () => {
  assert.equal(roster.length, 179);
  assert.equal(new Set(roster.map(unit => unit.id)).size, roster.length);
  assert.equal(new Set(roster.map(unit => unit.preferences)).size, roster.length);

  for (const unit of roster) {
    assert.match(unit.preferences, /^[0-3]{12}$/, unit.name);
    assert.ok(unit.squad.trim() && unit.description.trim(), unit.name);
    const answers = Array.from(unit.preferences, Number);
    const match = findMatch(roster, questions, answers);
    assert.equal(match.unit.id, unit.id);
    assert.equal(match.score, 24);
    assert.equal(describeMatch(match, questions, answers).length, 2);
  }
});

test('a points tie prioritizes exact partner preferences, then stable unit ID', () => {
  const prompts = Array(12).fill({ compatible: [1, 0, 3, 2] });
  const answers = Array(12).fill(0);
  const compatible = { id: 'a', preferences: '113333333333' };
  const exact = { id: 'b', preferences: '033333333333' };
  const exactWithEarlierId = { id: 'c', preferences: '303333333333' };
  const later = { id: 'd', preferences: '330333333333' };

  assert.equal(findMatch([compatible, exact], prompts, answers).unit.id, 'b');
  assert.equal(findMatch([later, exactWithEarlierId], prompts, answers).unit.id, 'c');
  assert.equal(findMatch([exactWithEarlierId, later], prompts, answers).unit.id, 'c');
});

test('artwork links distinguish unit versions and handle alternate source slugs', () => {
  const links = new Map(roster.map(unit => [unit.id, unit.artworkUrl]));
  assert.equal(new Set(links.values()).size, roster.length);
  assert.equal(links.get('rapi'), 'https://enikk.app/characters/rapi');
  assert.equal(links.get('rapi-red-hood'), 'https://enikk.app/characters/rapi-red-hood');
  assert.equal(links.get('sky'), 'https://www.prydwen.gg/nikke/characters/sky');
  assert.equal(links.get('anne-miracle-fairy'), 'https://www.prydwen.gg/nikke/characters/miracle-fairy-anne');
  assert.equal(links.get('mary-bay-goddess'), 'https://www.prydwen.gg/nikke/characters/bay-goddess-mary');
});
