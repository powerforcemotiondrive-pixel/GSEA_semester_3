#!/usr/bin/env node
/**
 * V2 Design System Audit Gate
 * Scans src/js/*.js, src/template.html, and admin.html for banned V1 classes/styles.
 * Exits with code 1 if any real violation is found.
 */

const fs = require('fs');
const path = require('path');

const jsDir = path.join(__dirname, '..', 'src', 'js');
const jsFiles = fs.readdirSync(jsDir)
  .filter(f => f.endsWith('.js'))
  .sort()
  .map(f => path.join('src', 'js', f));

const targets = [...jsFiles, 'src/template.html', 'admin.html'];

const RULES = [
  { name: 'banned_color', regex: /\b(?:amber|yellow|orange|emerald|indigo|purple|blue|teal|pink|violet)-\d+\b/g },
  { name: 'rounded_corner', regex: /\brounded-(?:xl|2xl|3xl|lg|md|sm|full)\b/g },
  { name: 'shadow', regex: /\bshadow-(?:xs|2xs|sm|md|lg|xl|2xl|inner)\b/g },
  { name: 'heavy_font', regex: /\bfont-(?:black|extrabold)\b/g },
  { name: 'theme_inline', regex: /theme\.(?:primary|accent)/g },
  { name: 'decorative_emoji', regex: /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu },
];

function stripCommentsPreserveUrls(line, inBlockComment) {
  let out = '';
  let i = 0;
  while (i < line.length) {
    if (inBlockComment) {
      if (line[i] === '*' && line[i + 1] === '/') {
        inBlockComment = false;
        i += 2;
      } else {
        i += 1;
      }
      continue;
    }
    if (line[i] === '/' && line[i + 1] === '*') {
      inBlockComment = true;
      i += 2;
      continue;
    }
    // Only strip // comments when not preceded by ':' (preserves http:// and https://)
    if (line[i] === '/' && line[i + 1] === '/' && (i === 0 || line[i - 1] !== ':')) {
      break;
    }
    out += line[i];
    i += 1;
  }
  return { cleaned: out, inBlockComment };
}

let totalViolations = 0;

for (const relPath of targets) {
  const fullPath = path.join(__dirname, '..', relPath);
  if (!fs.existsSync(fullPath)) continue;

  const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);
  let inBlockComment = false;
  let inCultureCorner = false;

  lines.forEach((rawLine, idx) => {
    const lineNum = idx + 1;
    if (relPath === 'src/js/03-core-deck.js') {
      if (rawLine.includes('Zone 4 — Culture Corner')) inCultureCorner = true;
      else if (rawLine.includes('Zone 5 — Teaching Team')) inCultureCorner = false;
    }
    if (rawLine.includes('v2-audit-ignore')) {
      return;
    }

    const { cleaned, inBlockComment: nextBlock } = stripCommentsPreserveUrls(rawLine, inBlockComment);
    inBlockComment = nextBlock;

    for (const rule of RULES) {
      rule.regex.lastIndex = 0;
      let match;
      while ((match = rule.regex.exec(cleaned)) !== null) {
        // Allowlist: amber-* only inside Noticeboard Culture Corner in src/js/03-core-deck.js
        if (
          inCultureCorner &&
          rule.name === 'banned_color' &&
          match[0].startsWith('amber-')
        ) {
          continue;
        }
        // Allowlist: .moodle-deck-canvas shadow-sm in src/template.html
        if (
          relPath === 'src/template.html' &&
          rule.name === 'shadow' &&
          match[0] === 'shadow-sm' &&
          cleaned.includes('moodle-deck-canvas')
        ) {
          continue;
        }
        console.error(`[V2 AUDIT FAIL] ${relPath}:${lineNum} (${rule.name}): ${match[0]}`);
        totalViolations += 1;
      }
    }
  });
}

if (totalViolations > 0) {
  console.error(`\n❌ V2 Audit failed with ${totalViolations} violation(s).`);
  process.exit(1);
}

console.log('✅ V2 Audit passed: 0 violations across all templates.');
