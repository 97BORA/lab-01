import { useEffect, useState } from 'react';

export type PageLoaderPhase = 'loading' | 'intro' | 'fadeOut';

const FORCE_LOADING = true;

const LOADING_TIME = 3000;
const INTRO_TIME = 3000;
const FADEOUT_TIME = 3000;

function usePageLoader() {
    const [loaderVisible, setLoaderVisible] = useState(true);

    const [loaderPhase, setLoaderPhase] = useState<PageLoaderPhase>(() => {
        if (FORCE_LOADING) return 'loading';

        return document.readyState === 'complete' ? 'intro' : 'loading';
    });

    // loading
    useEffect(() => {
        if (loaderPhase !== 'loading') return;

        if (FORCE_LOADING) {
            const loadingTimerId = window.setTimeout(() => {
                setLoaderPhase('intro');
            }, LOADING_TIME);

            return () => {
                window.clearTimeout(loadingTimerId);
            };
        }

        if (document.readyState === 'complete') {
            const readyStateTimerId = window.setTimeout(() => {
                setLoaderPhase('intro');
            }, 0);

            return () => {
                window.clearTimeout(readyStateTimerId);
            };
        }

        const handleWindowLoad = () => {
            setLoaderPhase('intro');
        };

        window.addEventListener('load', handleWindowLoad);

        return () => {
            window.removeEventListener('load', handleWindowLoad);
        };
    }, [loaderPhase]);

    // intro
    useEffect(() => {
        if (loaderPhase !== 'intro') return;

        const introTimerId = window.setTimeout(() => {
            setLoaderPhase('fadeOut');
        }, INTRO_TIME);

        return () => {
            window.clearTimeout(introTimerId);
        };
    }, [loaderPhase]);

    // fadeOut
    useEffect(() => {
        if (loaderPhase !== 'fadeOut') return;

        const fadeOutTimerId = window.setTimeout(() => {
            setLoaderVisible(false);
        }, FADEOUT_TIME);

        return () => {
            window.clearTimeout(fadeOutTimerId);
        };
    }, [loaderPhase]);

    return {
        loaderVisible,
        loaderPhase,
    };
}

export default usePageLoader;
