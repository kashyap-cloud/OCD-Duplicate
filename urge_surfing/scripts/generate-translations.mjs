/**
 * generate-translations.mjs
 * Uses Google Translate API to translate en.json into 19 other languages
 * and writes them to src/i18n/locales/<lang>.json
 *
 * Run: node scripts/generate-translations.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_KEY = 'AIzaSyC0ZrBzIxWgc0jV7VGcAEcBRANoJVsSTiw';
const LOCALES_DIR = path.join(__dirname, '..', 'src', 'i18n', 'locales');

const LANGUAGES = [
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'de', name: 'German' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
  { code: 'bn', name: 'Bengali' },
  { code: 'zh-CN', name: 'Mandarin Chinese (Simplified)' },
  { code: 'ja', name: 'Japanese' },
  { code: 'id', name: 'Indonesian' },
  { code: 'tr', name: 'Turkish' },
  { code: 'vi', name: 'Vietnamese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ru', name: 'Russian' },
  { code: 'it', name: 'Italian' },
  { code: 'pl', name: 'Polish' },
  { code: 'th', name: 'Thai' },
  { code: 'tl', name: 'Filipino/Tagalog' },
];

// Recursively flatten a nested object to { 'a.b.c': 'value' }
function flattenObject(obj, prefix = '') {
  return Object.keys(obj).reduce((acc, key) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      Object.assign(acc, flattenObject(obj[key], fullKey));
    } else {
      acc[fullKey] = obj[key];
    }
    return acc;
  }, {});
}

// Reconstruct nested object from flat { 'a.b.c': 'value' }
function unflattenObject(flat) {
  const result = {};
  for (const [key, value] of Object.entries(flat)) {
    const parts = key.split('.');
    let obj = result;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!obj[parts[i]]) obj[parts[i]] = {};
      obj = obj[parts[i]];
    }
    obj[parts[parts.length - 1]] = value;
  }
  return result;
}

// Translate an array of texts to a target language via Google Translate REST API
async function translateBatch(texts, targetLang) {
  const url = `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`;
  const body = JSON.stringify({ q: texts, source: 'en', target: targetLang, format: 'text' });
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Google Translate API error (${res.status}): ${err}`);
  }
  const json = await res.json();
  return json.data.translations.map((t) => t.translatedText);
}

async function main() {
  const enPath = path.join(LOCALES_DIR, 'en.json');
  const enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));
  const flat = flattenObject(enData);
  const keys = Object.keys(flat);
  const values = Object.values(flat);

  console.log(`📦 Loaded ${keys.length} strings from en.json`);

  for (const lang of LANGUAGES) {
    const outPath = path.join(LOCALES_DIR, `${lang.code}.json`);
    if (fs.existsSync(outPath)) {
      console.log(`⏭  Skipping ${lang.name} (${lang.code}) — file already exists`);
      continue;
    }
    console.log(`🌍 Translating to ${lang.name} (${lang.code})…`);

    // Google Translate API has a limit of ~128 strings per request; batch in chunks
    const CHUNK_SIZE = 50;
    const translatedValues = [];
    for (let i = 0; i < values.length; i += CHUNK_SIZE) {
      const chunk = values.slice(i, i + CHUNK_SIZE);
      const results = await translateBatch(chunk, lang.code);
      translatedValues.push(...results);
    }

    // Reconstruct the nested object
    const translatedFlat = {};
    keys.forEach((k, i) => { translatedFlat[k] = translatedValues[i]; });
    const translated = unflattenObject(translatedFlat);

    fs.writeFileSync(outPath, JSON.stringify(translated, null, 2), 'utf8');
    console.log(`  ✅ Saved ${lang.code}.json`);

    // Small delay to avoid rate-limiting
    await new Promise((r) => setTimeout(r, 300));
  }

  console.log('\n🎉 All translations generated!');
}

main().catch((e) => { console.error(e); process.exit(1); });
