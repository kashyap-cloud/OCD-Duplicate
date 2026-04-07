// @ts-nocheck
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GOOGLE_API_KEY = "AIzaSyDgyWwwmHOROsPZclCm-LGzZs_uoYNhVDk";

// Complete list of target languages based on the requirement
const targetLanguages = [
    // Core globals
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'de', name: 'German' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'zh', name: 'Mandarin Chinese' }, // Using 'zh' (simplified) usually mapped from 'zh-CN'
    { code: 'ja', name: 'Japanese' },

    // High-growth additions
    { code: 'id', name: 'Indonesian' },
    { code: 'tr', name: 'Turkish' },
    { code: 'vi', name: 'Vietnamese' },
    { code: 'ko', name: 'Korean' },
    { code: 'ru', name: 'Russian' },
    { code: 'it', name: 'Italian' },
    { code: 'pl', name: 'Polish' },
    { code: 'th', name: 'Thai' },
    { code: 'tl', name: 'Filipino/Tagalog' } // tl or fil
];

const sourceFile = path.join(__dirname, '..', 'src', 'i18n', 'locales', 'en.json');
const localesDir = path.join(__dirname, '..', 'src', 'i18n', 'locales');

async function translateText(text, targetLang) {
    // If text uses interpolation like {{location}}, temporarly mask it so Google Translate doesn't break it
    const maskMap = new Map();
    let maskedText = text;
    let matches = text.match(/{{([^}]+)}}/g);
    if (matches) {
        matches.forEach((match, i) => {
            const mask = `___MASK${i}___`;
            maskMap.set(mask, match);
            maskedText = maskedText.replace(match, mask);
        });
    }

    const response = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            q: maskedText,
            source: 'en',
            target: targetLang,
            format: 'text'
        })
    });

    const data = await response.json();
    if (!response.ok) {
        console.error("Google Translate Error details:", JSON.stringify(data, null, 2));
        throw new Error(`Google API Error: ${data.error?.message}`);
    }

    let translated = data.data.translations[0].translatedText;

    // Restore masks
    maskMap.forEach((original, mask) => {
        translated = translated.replace(mask, original);
    });

    return translated;
}

// Deep clone and recursively translate values
async function translateObject(obj, targetLang, progress) {
    const result = {};
    const entries = Object.entries(obj);

    for (let i = 0; i < entries.length; i++) {
        const [key, value] = entries[i];
        if (typeof value === 'object' && value !== null) {
            result[key] = await translateObject(value, targetLang, progress);
        } else if (typeof value === 'string') {
            try {
                result[key] = await translateText(value, targetLang);
            } catch (err) {
                console.error(`Failed to translate "${value}" to ${targetLang}:`, err);
                result[key] = value; // fallback to English
            }
        } else {
            result[key] = value;
        }
    }
    return result;
}

async function run() {
    console.log('Starting bulk translation...');

    if (!fs.existsSync(sourceFile)) {
        console.error(`English source file not found at ${sourceFile}`);
        process.exit(1);
    }

    if (!fs.existsSync(localesDir)) {
        fs.mkdirSync(localesDir, { recursive: true });
    }

    const enData = JSON.parse(fs.readFileSync(sourceFile, 'utf8'));

    for (const { code, name } of targetLanguages) {
        const targetPath = path.join(localesDir, `${code}.json`);

        if (fs.existsSync(targetPath)) {
            console.log(`[Skipping] ${name} (${code}.json) already exists.`);
            continue;
        }

        console.log(`[Translating] ${name} (${code})...`);
        try {
            const translatedData = await translateObject(enData, code, { name });
            fs.writeFileSync(targetPath, JSON.stringify(translatedData, null, 2), 'utf8');
            console.log(`[Success] Saved ${code}.json`);
        } catch (e) {
            console.error(`[Error] Failed processing ${code}:`, e);
        }

        // Add a small delay to respect API rate limits
        await new Promise(r => setTimeout(r, 500));
    }

    console.log('Bulk translation complete!');
}

run();
