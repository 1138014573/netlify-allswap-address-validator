const fs = require('node:fs');
const path = require('node:path');

const ADDRESS_PATTERNS = [
  { chain: 'bitcoin_bech32', regex: /\bbc1[ac-hj-np-z02-9]{11,71}\b/g, memoRecommended: false },
  { chain: 'evm', regex: /\b0x[a-fA-F0-9]{40}\b/g, memoRecommended: false },
  { chain: 'tron', regex: /\bT[1-9A-HJ-NP-Za-km-z]{33}\b/g, memoRecommended: false },
  { chain: 'ton', regex: /\b(?:EQ|UQ)[A-Za-z0-9_-]{46}\b/g, memoRecommended: true }
];

const SUSPICIOUS_TRUNCATED_EVM = /\b0x[a-fA-F0-9]{6,39}\b/g;

function scanTextForAddresses(content, filePath = 'inline') {
  const findings = [];
  for (const rule of ADDRESS_PATTERNS) {
    const matches = content.match(rule.regex) || [];
    for (const addr of matches) {
      findings.push({
        file: filePath,
        chain: rule.chain,
        address: addr,
        status: rule.memoRecommended ? 'valid_check_memo' : 'valid'
      });
    }
  }

  const truncated = content.match(SUSPICIOUS_TRUNCATED_EVM) || [];
  for (const candidate of truncated) {
    // Ignore short hex literals like 0x1a2b3c (<= 10 chars) commonly used in CSS/JS
    if (candidate.length >= 16) {
      findings.push({
        file: filePath,
        chain: 'evm',
        address: candidate,
        status: 'suspect_truncated'
      });
    }
  }
  return findings;
}

function scanDirectory(dirPath, exts = new Set(['.html', '.js', '.json', '.md', '.txt'])) {
  if (!fs.existsSync(dirPath)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...scanDirectory(full, exts));
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      const content = fs.readFileSync(full, 'utf8');
      results.push(...scanTextForAddresses(content, full));
    }
  }
  return results;
}

module.exports = {
  scanTextForAddresses,
  scanDirectory
};
