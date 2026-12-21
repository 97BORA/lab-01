import { useEffect, useState } from 'react';

import { appConfig } from '../../appConfig';

const {
    forceInitialPhase,
    initialPhase,
    loadingTimeMs,
    introTimeMs,
    fadeOutTimeMs,
} = appConfig.pageLoaderConfig;

export default function usePageLoader() {
    const [showPageLoader, setShowPageLoader] = useState(true);
    const [pageLoaderPhase, setPageLoaderPhase] = useState<typeof initialPhase>(
        () => {
            if (forceInitialPhase) return initialPhase;

            return document.readyState === 'complete' ? 'intro' : 'loading';
        },
    );

    // loading
    useEffect(() => {
        if (pageLoaderPhase !== 'loading') return;
        if (forceInitialPhase) {
            const loadingTimerId = window.setTimeout(() => {
                setPageLoaderPhase('intro');
            }, loadingTimeMs);

            return () => {
                window.clearTimeout(loadingTimerId);
            };
        }

        if (document.readyState === 'complete') {
            const readyTimerId = window.setTimeout(() => {
                setPageLoaderPhase('intro');
            }, 0);

            return () => {
                window.clearTimeout(readyTimerId);
            };
        }

        const handleLoad = () => {
            setPageLoaderPhase('intro');
        };

        window.addEventListener('load', handleLoad);

        return () => {
            window.removeEventListener('load', handleLoad);
        };
    }, [pageLoaderPhase]);

    // intro
    useEffect(() => {
        if (pageLoaderPhase !== 'intro') return;

        const introTimerId = window.setTimeout(() => {
            setPageLoaderPhase('fadeOut');
        }, introTimeMs);

        return () => {
            window.clearTimeout(introTimerId);
        };
    }, [pageLoaderPhase]);

    // fadeOut
    useEffect(() => {
        if (pageLoaderPhase !== 'fadeOut') return;

        const fadeOutTimerId = window.setTimeout(() => {
            setShowPageLoader(false);
        }, fadeOutTimeMs);

        return () => {
            window.clearTimeout(fadeOutTimerId);
        };
    }, [pageLoaderPhase]);

    return {
        showPageLoader,
        pageLoaderPhase,
    };
}
