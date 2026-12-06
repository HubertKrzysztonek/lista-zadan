// Testy automatyczne (wbudowany runner Node.js: node --test)
const test = require('node:test');
const assert = require('node:assert');
const { TaskStore } = require('../backend/tasks');
const { createServer } = require('../backend/server');

test('TC1: dodanie zadania', () => {
  const store = new TaskStore();
  const task = store.add('  Kupić mleko  ');
  assert.strictEqual(task.title, 'Kupić mleko');
  assert.strictEqual(task.done, false);
  assert.strictEqual(store.list().length, 1);
});

test('TC2: pusty tytuł jest odrzucany', () => {
  const store = new TaskStore();
  assert.throws(() => store.add('   '), /pusty/);
});

test('TC3: zbyt długi tytuł jest odrzucany', () => {
  const store = new TaskStore();
  assert.throws(() => store.add('a'.repeat(101)), /100 znaków/);
});

test('TC4: oznaczanie zadania jako zrobione', () => {
  const store = new TaskStore();
  const task = store.add('Napisać testy');
  assert.strictEqual(store.toggle(task.id).done, true);
  assert.deepStrictEqual(store.stats(), { total: 1, done: 1, open: 0 });
});

test('TC5: usuwanie zadania', () => {
  const store = new TaskStore();
  const task = store.add('Do usunięcia');
  assert.strictEqual(store.remove(task.id), true);
  assert.strictEqual(store.remove(999), false);
});

test('TC6: API - dodanie i pobranie zadań', async () => {
  const server = createServer().listen(0);
  const base = `http://localhost:${server.address().port}/api/tasks`;
  const created = await fetch(base, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Test API' }),
  });
  assert.strictEqual(created.status, 201);
  const tasks = await (await fetch(base)).json();
  assert.strictEqual(tasks[0].title, 'Test API');
  const bad = await fetch(base, { method: 'POST', body: '{}' });
  assert.strictEqual(bad.status, 400);
  server.close();
});
