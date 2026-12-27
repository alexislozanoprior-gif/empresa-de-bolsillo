// An agent may edit code, but a change only stays if the tests say so.
// Simplified from the real code. Run: node undo-if-worse.mjs

/** Applies exact-text edits. An edit that matches zero or several places is refused, never guessed. */
export function apply(files, edits) {
  const next = { ...files };
  for (const { file, find, replace } of edits) {
    const hits = (next[file] ?? '').split(find).length - 1;
    if (!find || hits !== 1) throw new Error(`${file}: the text to replace appears ${hits} times`);
    next[file] = next[file].replace(find, () => replace);
  }
  return next;
}

/** Keeps the fix only if nothing that used to pass breaks and there are fewer failures than before. */
export async function tryFix({ files, askForFix, runTests }) {
  const before = await runTests(files), failing = before.filter((t) => !t.ok);
  if (!failing.length) return { files, kept: false, why: 'Nothing to fix' };

  let candidate;
  try { candidate = apply(files, await askForFix(failing, files)); } catch (e) { return { files, kept: false, why: e.message }; }

  const after = await runTests(candidate), passed = new Set(before.filter((t) => t.ok).map((t) => t.name));
  const broken = after.filter((t) => !t.ok && passed.has(t.name));
  if (broken.length) return { files, kept: false, why: `It breaks: ${broken.map((t) => t.name).join(', ')}` };
  if (after.filter((t) => !t.ok).length >= failing.length) return { files, kept: false, why: 'It does not fix anything' };
  return { files: candidate, kept: true, why: 'Fewer failures, nothing broken' };
}

if (import.meta.main) {
  const files = { 'sum.js': 'export const sum = (a, b) => a - b;' };
  const runTests = async (f) => [{ name: 'adds', ok: f['sum.js'].includes('a + b') }, { name: 'still exports sum', ok: f['sum.js'].includes('export const sum') }];
  const good = async () => [{ file: 'sum.js', find: 'a - b', replace: 'a + b' }];
  const bad = async () => [{ file: 'sum.js', find: 'export const sum = (a, b) => a - b', replace: 'const total = (a, b) => a + b' }];
  console.log((await tryFix({ files, askForFix: bad, runTests })).why);
  console.log((await tryFix({ files, askForFix: good, runTests })).why);
}
