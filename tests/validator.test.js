const test = require('node:test');
const assert = require('node:assert/strict');
const { scanTextForAddresses } = require('../src/scanner');

test('detects valid EVM and Bitcoin Bech32 donation addresses', () => {
  const html = 'Donate: 0x71C7656EC7ab88b098defB751B7401B5f6d8976F or bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq';
  const res = scanTextForAddresses(html, 'index.html');
  assert.equal(res.length, 2);
  assert.equal(res[0].status, 'valid');
  assert.equal(res[1].status, 'valid');
});

test('flags truncated EVM-like payout address', () => {
  const html = 'Payout: 0x71C7656EC7ab88b098defB751B74';
  const res = scanTextForAddresses(html, 'donate.html');
  assert.equal(res.some((f) => f.status === 'suspect_truncated'), true);
});

test('flags TON address for memo verification', () => {
  const html = 'TON: EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c';
  const res = scanTextForAddresses(html, 'treasury.html');
  assert.equal(res[0].chain, 'ton');
  assert.equal(res[0].status, 'valid_check_memo');
});
