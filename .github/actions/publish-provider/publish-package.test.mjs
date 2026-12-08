import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { publishPackage } from './publish-package.mjs';

for (const state of ['matching', 'conflicting', 'missing', 'unauthorized', 'beta']) {
  test(`handles a ${state} registry result without replacing a published version`, async () => {
    const temporary = await mkdtemp(join(tmpdir(), 'provider-publish-'));
    try {
      const archive = join(temporary, 'provider.tgz');
      await writeFile(archive, 'fixture');
      const integrity = 'sha512-' + createHash('sha512').update('fixture').digest('base64');
      const found = { status: 0, stdout: JSON.stringify(integrity) };
      const missing = { status: 1, stdout: '{"error":{"code":"E404"}}' };
      const responses = {
        matching: [found],
        conflicting: [{ status: 0, stdout: '"different"' }],
        missing: [missing, { status: 0 }, missing, found],
        unauthorized: [{ status: 1, stdout: '{"error":{"code":"E401"}}', stderr: 'registry failure' }],
        beta: [missing, { status: 0 }, missing, found],
      }[state];
      const calls = [];
      const delays = [];
      const version = state === 'beta' ? '1.0.0-beta.1' : '1.0.0';
      const result = publishPackage(archive, { name: '@example/provider', version }, (_command, args) => {
        calls.push(args);
        return responses.shift();
      }, async milliseconds => { delays.push(milliseconds); });

      if (state === 'conflicting' || state === 'unauthorized') await assert.rejects(result);
      else assert.equal(await result, state === 'matching' ? 'already-published' : 'published');
      assert.equal(responses.length, 0);
      if (state === 'missing' || state === 'beta') {
        assert.deepEqual(calls[1], ['publish', archive, '--access', 'public', '--tag',
          state === 'beta' ? 'beta' : 'latest', '--registry=https://registry.npmjs.org/']);
        assert.deepEqual(delays, [15_000]);
      }
    } finally {
      await rm(temporary, { recursive: true, force: true });
    }
  });
}
