import { useEffect } from 'react';

import type { appConfig } from '../../appConfig';

type PageLoaderProps = {
    phase: typeof appConfig.pageLoaderConfig.initialPhase;
};

export default function PageLoader({ phase }: PageLoaderProps) {
    useEffect(() => {
        window.__initialLoaderTimers?.forEach((timerId) => {
            window.clearTimeout(timerId);
        });
        delete window.__initialLoaderTimers;

        const initialLoader = document.getElementById('initial-loader');

        if (
            !initialLoader ||
            initialLoader.classList.contains('initial-loader--hidden')
        ) {
            return;
        }

        initialLoader.classList.remove('initial-loader--visible');
        initialLoader.classList.add('initial-loader--hidden');

        window.setTimeout(() => {
            initialLoader.remove();
        }, 300);
    }, []);

    // return
    return (
        <section
            className={`page-loader ${phase === 'fadeOut' ? 'fade-out' : ''}`}
        >
            {phase === 'loading' ? (
                <div className="page-loader-dots">
                    <span />
                    <span />
                    <span />
                </div>
            ) : (
                <div className="page-loader-content">
                    <h1>page Loader Content</h1>
                </div>
            )}
        </section>
    );
}
