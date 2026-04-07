import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = 'AIzaSyDgyWwwmHOROsPZclCm-LGzZs_uoYNhVDk';
const TRANSLATE_URL = `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`;

const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'de', name: 'German' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'zh-CN', name: 'Mandarin Chinese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'id', name: 'Indonesian' },
    { code: 'tr', name: 'Turkish' },
    { code: 'vi', name: 'Vietnamese' },
    { code: 'ko', name: 'Korean' },
    { code: 'ru', name: 'Russian' },
    { code: 'it', name: 'Italian' },
    { code: 'pl', name: 'Polish' },
    { code: 'th', name: 'Thai' },
    { code: 'fil', name: 'Filipino' }
];

const sourceStrings = {
    header: "OCD Tips",
    subHeader: "Gentle grounding techniques",
    tipBadge: "Tip",
    swipeHint: "swipe to continue",
    prevTip: "Previous tip",
    nextTip: "Next tip",
    tips: [
        'Notice the thought and label it gently: "This is an OCD thought."',
        "Allow uncertainty instead of trying to solve it immediately.",
        "Let uncomfortable feelings exist without judging yourself for having them.",
        "Remind yourself that thoughts are mental events, not facts or intentions.",
        'Focus on what you are doing in the present moment, not on "what if" scenarios.',
        "Practice slow breathing when anxiety rises — inhale slowly, exhale even slower.",
        "Keep a consistent sleep routine to support emotional regulation.",
        "Eat regular, balanced meals to avoid anxiety spikes from low energy.",
        "Reduce caffeine if you notice it increases restlessness or intrusive thoughts.",
        "Be kind to yourself — progress in OCD recovery happens step by step, not perfectly."
    ]
};

async function translate(textArray, targetLang) {
    if (targetLang === 'en') {
        return textArray;
    }

    try {
        const response = await fetch(TRANSLATE_URL, {
            method: 'POST',
            body: JSON.stringify({
                q: textArray,
                target: targetLang
            })
        });

        const data = await response.json();
        if (data.error) {
            console.error(`Error translating to ${targetLang}:`, data.error.message);
            return null;
        }

        return data.data.translations.map(t => t.translatedText);
    } catch (err) {
        console.error(`Fetch error for ${targetLang}:`, err.message);
        return null;
    }
}

async function run() {
    const textsToTranslate = [
        sourceStrings.header,
        sourceStrings.subHeader,
        sourceStrings.tipBadge,
        sourceStrings.swipeHint,
        sourceStrings.prevTip,
        sourceStrings.nextTip,
        ...sourceStrings.tips
    ];

    for (const lang of languages) {
        console.log(`Translating to ${lang.name} (${lang.code})...`);

        const translated = await translate(textsToTranslate, lang.code);
        if (!translated) continue;

        const result = {
            header: translated[0],
            subHeader: translated[1],
            tipBadge: translated[2],
            swipeHint: translated[3],
            prevTip: translated[4],
            nextTip: translated[5],
            tips: translated.slice(6)
        };

        const dir = path.join(__dirname, '..', 'public', 'locales', lang.code);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(
            path.join(dir, 'translation.json'),
            JSON.stringify(result, null, 2),
            'utf8'
        );

        console.log(`Saved ${lang.code}/translation.json`);
    }
}

run().catch(console.error);
