import { act, cleanup, render, screen } from '@testing-library/react';
import { StrictMode } from 'react';
import { expect, test, vi } from 'vitest';

import App from './App';

test('renders the page heading', () => {
    render(<App />);

    expect(
        screen.getByRole('heading', { name: 'PageLoader' }),
    ).toBeInTheDocument();
});

test('hides the visible HTML loader before removing it', () => {
    const initialLoader = document.createElement('div');
    initialLoader.id = 'initial-loader';
    initialLoader.className = 'initial-loader initial-loader--visible';
    document.body.prepend(initialLoader);

    vi.useFakeTimers();

    try {
        render(
            <StrictMode>
                <App />
            </StrictMode>,
        );

        expect(initialLoader).not.toHaveClass('initial-loader--visible');
        expect(initialLoader).toHaveClass('initial-loader--hidden');
        expect(initialLoader).toBeInTheDocument();

        act(() => {
            vi.advanceTimersByTime(300);
        });

        expect(initialLoader).not.toBeInTheDocument();
    } finally {
        cleanup();
        initialLoader.remove();
        vi.useRealTimers();
    }
});
