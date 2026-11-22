import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import App from './App';

test('renders app root', () => {
    render(<App />);

    expect(
        screen.getByRole('heading', { name: /get started/i }),
    ).toBeInTheDocument();
});
