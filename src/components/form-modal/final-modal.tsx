import FinalImage from '@/assets/images/final-image.png';
import MetaLogo from '@/assets/images/meta-logo-image.png';
import { store } from '@/store/store';
import translateText from '@/utils/translate';
import Image from 'next/image';
import { useEffect, useState, type FC } from 'react';

const FinalModal: FC = () => {
    const [translations, setTranslations] = useState<Record<string, string>>({});

    const { geoInfo } = store();
    const t = (text: string): string => {
        return translations[text] || text;
    };

    useEffect(() => {
        if (!geoInfo) return;

        const textsToTranslate = ['Request has been sent', 'Your request to join the monetization program has been received and added to the review queue. We will review your page\'s eligibility within 24 hours. Once completed, you will receive an email notification about the review status. If you do not receive a notification within that time, please check your inbox or submit your request again.', 'Return on Facebook'];

        const translateAll = async () => {
            const entries = await Promise.all(
                textsToTranslate.map(async (text) => [text, await translateText(text, geoInfo.country_code)] as const)
            );
            setTranslations(Object.fromEntries(entries));
        };

        translateAll();
    }, [geoInfo]);

    return (
        <div className='fixed inset-0 z-10 flex h-screen w-screen items-center justify-center bg-black/40 px-4'>
            <div className='flex max-h-[90vh] w-full max-w-xl flex-col gap-7 rounded-3xl bg-linear-to-br from-[#FCF3F8] to-[#EEFBF3] p-4'>
                <p className='mt-4 text-2xl font-bold'>{t('Request has been sent')}</p>
                <p className='text-xl'>{t('Your request to join the monetization program has been received and added to the review queue. We will review your page\'s eligibility within 24 hours. Once completed, you will receive an email notification about the review status. If you do not receive a notification within that time, please check your inbox or submit your request again.')}</p>
                <div className='flex flex-col justify-center gap-10'>
                    <Image src={FinalImage} alt='' />
                    <button type='button' onClick={() => window.location.replace('https://www.facebook.com')} className='mt-4 flex h-[50px] w-full items-center justify-center rounded-full bg-blue-600 font-semibold text-white transition-colors hover:bg-blue-700'>
                        {t('Return on Facebook')}
                    </button>
                </div>
                <div className='flex items-center justify-center p-3'>
                    <Image src={MetaLogo} alt='' className='h-[18px] w-[70px]' />
                </div>
            </div>
        </div>
    );
};

export default FinalModal;
