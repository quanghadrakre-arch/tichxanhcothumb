import axios from 'axios';

const CACHE_KEY = 'translation_cache';

const countryToLanguage: Record<string, string> = {
    AE: 'ar',
    AL: 'sq',
    AR: 'es',
    AT: 'de',
    AU: 'en',
    BA: 'bs',
    BD: 'bn',
    BE: 'nl',
    BG: 'bg',
    BO: 'es',
    BR: 'pt',
    BY: 'be',
    CA: 'en',
    CH: 'de',
    CL: 'es',
    CN: 'zh-CN',
    CO: 'es',
    CR: 'es',
    CU: 'es',
    CY: 'el',
    CZ: 'cs',
    DE: 'de',
    DK: 'da',
    DO: 'es',
    DZ: 'ar',
    EC: 'es',
    EE: 'et',
    EG: 'ar',
    ES: 'es',
    FI: 'fi',
    FR: 'fr',
    GB: 'en',
    GE: 'ka',
    GR: 'el',
    GT: 'es',
    HK: 'zh-TW',
    HN: 'es',
    HR: 'hr',
    HU: 'hu',
    ID: 'id',
    IE: 'ga',
    IL: 'iw',
    IN: 'hi',
    IQ: 'ar',
    IR: 'fa',
    IS: 'is',
    IT: 'it',
    JO: 'ar',
    JP: 'ja',
    KE: 'sw',
    KH: 'km',
    KR: 'ko',
    KW: 'ar',
    KZ: 'kk',
    LA: 'lo',
    LB: 'ar',
    LK: 'si',
    LT: 'lt',
    LU: 'lb',
    LV: 'lv',
    MA: 'ar',
    MD: 'ro',
    MK: 'mk',
    MM: 'my',
    MN: 'mn',
    MO: 'zh-TW',
    MT: 'mt',
    MX: 'es',
    MY: 'ms',
    NG: 'en',
    NI: 'es',
    NL: 'nl',
    NO: 'no',
    NP: 'ne',
    NZ: 'en',
    OM: 'ar',
    PA: 'es',
    PE: 'es',
    PH: 'en',
    PK: 'ur',
    PL: 'pl',
    PR: 'es',
    PT: 'pt',
    PY: 'es',
    QA: 'ar',
    RO: 'ro',
    RS: 'sr',
    RU: 'ru',
    SA: 'ar',
    SE: 'sv',
    SG: 'en',
    SI: 'sl',
    SK: 'sk',
    SV: 'es',
    SY: 'ar',
    TH: 'th',
    TN: 'ar',
    TR: 'tr',
    TW: 'zh-TW',
    UA: 'uk',
    US: 'en',
    UY: 'es',
    VE: 'es',
    VN: 'vi',
    ZA: 'en'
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
