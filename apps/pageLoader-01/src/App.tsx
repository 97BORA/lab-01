import PageLoader from '@/features/pageLoader';
import usePageLoader from '@/features/usePageLoader';

function App() {
    const { showPageLoader, pageLoaderPhase } = usePageLoader();

    return (
        <>
            {showPageLoader && <PageLoader phase={pageLoaderPhase} />}

            <div>
                <h1>PageLoader</h1>
            </div>
        </>
    );
}

export default App;
