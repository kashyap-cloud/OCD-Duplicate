const fs = require('fs');
const path = require('path');
const axios = require('axios');

const API_KEY = 'AIzaSyC0ZrBzIxWgc0jV7VGcAEcBRANoJVsSTiw';
const BASE_LANG = 'en';
const TARGET_LANGS = [
  'es', 'fr', 'pt', 'de', 'ar', 'hi', 'bn', 'zh', 'ja', 
  'id', 'tr', 'vi', 'ko', 'ru', 'it', 'pl', 'th', 'tl'
];

const SOURCE_PATH = path.join(__dirname, '../public/locales/en/translation.json');

async function translateText(text, target) {
  if (!text || text.trim() === '') return text;
  try {
    const response = await axios.post(
      `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`,
      {
        q: text,
        target: target,
        format: 'text'
      }
    );
    return response.data.data.translations[0].translatedText;
  } catch (error) {
    console.error(`Error translating to ${target}:`, error.response?.data || error.message);
    return text;
  }
}

async function translateObject(obj, target) {
  const result = {};
  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      result[key] = await translateText(obj[key], target);
    } else if (Array.isArray(obj[key])) {
      result[key] = await Promise.all(obj[key].map(item => translateText(item, target)));
    } else if (typeof obj[key] === 'object') {
      result[key] = await translateObject(obj[key], target);
    }
  }
  return result;
}

async function run() {
  const sourceData = JSON.parse(fs.readFileSync(SOURCE_PATH, 'utf8'));

  for (const lang of TARGET_LANGS) {
    console.log(`Translating to ${lang}...`);
    const translatedData = await translateObject(sourceData, lang);
    const langDir = path.join(__dirname, `../public/locales/${lang}`);
    if (!fs.existsSync(langDir)) {
      fs.mkdirSync(langDir, { recursive: true });
    }
    fs.writeFileSync(
      path.join(langDir, 'translation.json'),
      JSON.stringify(translatedData, null, 2),
      'utf8'
    );
    console.log(`Finished ${lang}`);
  }
}

run();
