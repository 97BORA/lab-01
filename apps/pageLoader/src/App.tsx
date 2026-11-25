import PageLoader from './features/pageLoader/PageLoader';
import usePageLoader from './features/pageLoader/usePageLoader';

function App() {
    const { loaderVisible, loaderPhase } = usePageLoader();

    if (loaderVisible) {
        return <PageLoader phase={loaderPhase} />;
    }

    return (
        <main>
            <h1>PageLoader 연습</h1>
            <p>로딩이 끝났어요.</p>
        </main>
    );
}

export default App;
