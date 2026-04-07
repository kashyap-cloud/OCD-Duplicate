// @ts-nocheck
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GOOGLE_API_KEY = "AIzaSyDgyWwwmHOROsPZclCm-LGzZs_uoYNhVDk";

const targetLanguages = [
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'de', name: 'German' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'zh', name: 'Mandarin Chinese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'id', name: 'Indonesian' },
    { code: 'tr', name: 'Turkish' },
    { code: 'vi', name: 'Vietnamese' },
    { code: 'ko', name: 'Korean' },
    { code: 'ru', name: 'Russian' },
    { code: 'it', name: 'Italian' },
    { code: 'pl', name: 'Polish' },
    { code: 'th', name: 'Thai' },
    { code: 'tl', name: 'Filipino/Tagalog' }
];

const localesDir = path.join(__dirname, '..', 'src', 'i18n', 'locales');

async function translateText(text, targetLang) {
    const response = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            q: text,
            source: 'en',
            target: targetLang,
            format: 'text'
        })
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(`Google API Error: ${data.error?.message}`);
    }

    return data.data.translations[0].translatedText;
}

async function run() {
    console.log('Updating header translations...');

    const newTitleEn = "OCD Logs";
    const newSubtitleEn = "Record & Track";

    for (const { code, name } of targetLanguages) {
        const targetPath = path.join(localesDir, `${code}.json`);
        if (!fs.existsSync(targetPath)) continue;

        console.log(`[Updating] ${name} (${code})...`);
        try {
            const data = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
            
            data.index.title = await translateText(newTitleEn, code);
            data.index.subtitle = await translateText(newSubtitleEn, code);

            fs.writeFileSync(targetPath, JSON.stringify(data, null, 2), 'utf8');
            console.log(`[Success] Updated ${code}.json`);
        } catch (e) {
            console.error(`[Error] Failed processing ${code}:`, e.message);
        }

        await new Promise(r => setTimeout(r, 200));
    }

    console.log('Update complete!');
}

run();
