import fs from 'fs';
import path from 'path';

const LOCALES = ['en', 'ru'];

function extractKeys(obj, prefix = '') {
  let keys = [];
  for (const key in obj) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      keys = keys.concat(extractKeys(obj[key], fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

function compareLocales() {
  console.log('Comparing locales...');
  const allKeysByLocale = {};

  for (const locale of LOCALES) {
    const localePath = path.join(process.cwd(), 'src', 'i18n', 'locales', `${locale}.json`);
    const localeData = fs.readFileSync(localePath, 'utf8');
    const localeObject = JSON.parse(localeData);

    const keys = extractKeys(localeObject);
    allKeysByLocale[locale] = new Set(keys);
  }

  // merge all keys
  const allKeys = new Set();
  Object.values(allKeysByLocale).forEach(set => {
    set.forEach(k => allKeys.add(k));
  });

  // compare
  for (const locale of LOCALES) {
    const missing = [...allKeys].filter(k => !allKeysByLocale[locale].has(k));
    const extra = [...allKeysByLocale[locale]].filter(k => !allKeys.has(k)); // usually empty

    console.log(`\nLocale: ${locale}`);
    if (missing.length) {
      console.log('  ❌ Missing keys:', missing);
    } else {
      console.log('  ✅ No missing keys');
    }
    if (extra.length) {
      console.log('  ⚠️ Extra keys:', extra);
    }
  }
}

compareLocales();