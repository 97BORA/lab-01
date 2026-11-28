import { render } from '@testing-library/react';
import { expect, test } from 'vitest';

import App from './App';

test('starts with an empty screen', () => {
    const { container } = render(<App />);

    expect(container).toBeEmptyDOMElement();
});
