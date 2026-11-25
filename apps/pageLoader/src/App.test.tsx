import { act, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

import App from './App';

test('shows the loading dots, intro, fade-out, and final screen in order', () => {
    vi.useFakeTimers();
    try {
        const { container } = render(<App />);

        expect(
            container.querySelectorAll('.page-loader-dots span'),
        ).toHaveLength(3);

        act(() => {
            vi.advanceTimersByTime(3000);
        });
        expect(
            screen.getByRole('heading', { name: 'Page Loader Content' }),
        ).toBeInTheDocument();

        act(() => {
            vi.advanceTimersByTime(3000);
        });
        expect(container.querySelector('.page-loader')).toHaveClass('fade-out');

        act(() => {
            vi.advanceTimersByTime(3000);
        });
        expect(
            screen.getByRole('heading', { name: 'PageLoader 연습' }),
        ).toBeInTheDocument();
        expect(container.querySelector('.page-loader')).toBeNull();
    } finally {
        vi.useRealTimers();
    }
});
