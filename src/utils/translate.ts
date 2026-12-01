import axios from 'axios';

const CACHE_KEY = 'translation_cache';

const countryToLanguage: Record<string, string> = {
    AE: 'ar',
    AR: 'es',
    AT: 'de',
    BE: 'nl',
    BG: 'bg',
    BO: 'es',
    BR: 'pt',
    CA: 'en',
    CL: 'es',
    CO: 'es',
    CR: 'es',
    CU: 'es',
    DO: 'es',
    CY: 'el',
    CZ: 'cs',
    DE: 'de',
    DK: 'da',
    EE: 'et',
    EC: 'es',
    EG: 'ar',
    ES: 'es',
    FI: 'fi',
    FR: 'fr',
    GB: 'en',
    GR: 'el',
    GT: 'es',
    HN: 'es',
    HR: 'hr',
    HU: 'hu',
    IE: 'ga',
    IN: 'hi',
    IT: 'it',
    LT: 'lt',
    LU: 'lb',
    LV: 'lv',
    MT: 'mt',
    MX: 'es',
    MY: 'ms',
    NI: 'es',
    NL: 'nl',
    NO: 'no',
    PA: 'es',
    PE: 'es',
    PL: 'pl',
    PR: 'es',
    PT: 'pt',
    PY: 'es',
    RO: 'ro',
    SE: 'sv',
    SI: 'sl',
    SK: 'sk',
    SV: 'es',
    TH: 'th',
    TR: 'tr',
    TW: 'zh',
    US: 'en',
    UY: 'es',
    VE: 'es',
    VN: 'vi',
    JO: 'ar',
    LB: 'ar',
    QA: 'ar',
    IQ: 'ar',
    SA: 'ar',
    IL: 'iw',
    KR: 'ko'
};

const translateText = async (text: string, countryCode: string): Promise<string> => {
    const targetLang = countryToLanguage[countryCode] || 'en';
    const cached = localStorage.getItem(CACHE_KEY);
    const cache = cached ? JSON.parse(cached) : {};
    const cacheKey = `auto:${targetLang}:${text}`;

    if (cache[cacheKey]) {
        return cache[cacheKey];
    }

    try {
        const response = await axios.get('https://translate.googleapis.com/translate_a/single', {
            params: {
                client: 'gtx',
                sl: 'auto',
                tl: targetLang,
                dt: 't',
                q: text
            }
        });

        const data = response.data;

        const translatedText = data[0]
            ?.map((item: unknown[]) => item[0])
            .filter(Boolean)
            .join('');

        const result = translatedText || text;

        cache[cacheKey] = result;
        localStorage.setItem(CACHE_KEY, JSON.stringify(cache));

        return result;
    } catch {
        return text;
    }
};

export default translateText;
