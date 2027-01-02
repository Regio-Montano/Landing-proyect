import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { generateKeyPairSync, sign } from 'node:crypto';

const code = await readFile(new URL('../functions/_middleware.js', import.meta.url));
const { onRequest } = await import(`data:text/javascript;base64,${code.toString('base64')}`);
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'test', alg: 'RS256', use: 'sig' };
globalThis.fetch = async () => Response.json({ keys: [jwk] });
const env = { CF_ACCESS_TEAM_DOMAIN: 'example.cloudflareaccess.com', CF_ACCESS_AUD: 'test-audience' };
const enc = x => Buffer.from(JSON.stringify(x)).toString('base64url');
function token(claims) {
  const body = `${enc({ alg: 'RS256', kid: 'test' })}.${enc(claims)}`;
  return `${body}.${sign('RSA-SHA256', Buffer.from(body), privateKey).toString('base64url')}`;
}
const claims = { iss: `https://${env.CF_ACCESS_TEAM_DOMAIN}`, aud: [env.CF_ACCESS_AUD], exp: Math.floor(Date.now()/1000)+60 };
async function status(path, jwt, config = env) {
  const request = new Request(`https://example.org${path}`, { headers: jwt ? { 'Cf-Access-Jwt-Assertion': jwt } : {} });
  return (await onRequest({ request, env: config, next: () => new Response('ok') })).status;
}
assert.equal(await status('/'), 200);
for (const path of ['/growth-studio.html','/growth-dashboard','/growth-studio/file.jpg']) {
  assert.equal(await status(path), 404);
  assert.equal(await status(path, token(claims), {}), 404);
  assert.equal(await status(path, token({ ...claims, aud: 'wrong' })), 404);
  assert.equal(await status(path, token({ ...claims, exp: 1 })), 404);
  assert.equal(await status(path, token(claims)), 200);
}
console.log('Privacy guard: public route, fail closed and signed claims verified locally.');
