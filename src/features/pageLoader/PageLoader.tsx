import { useEffect } from 'react';

import type { PageLoaderPhase } from '@/features/pageLoader/usePageLoader';

type LoaderProps = {
    phase: PageLoaderPhase;
};

function PageLoader({ phase }: LoaderProps) {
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

        initialLoader.classList.add('initial-loader--hidden');

        window.setTimeout(() => {
            initialLoader.remove();
        }, 300);
    }, []);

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
                    <h1>Page Loader Content</h1>
                </div>
            )}
        </section>
    );
}

export default PageLoader;
