import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';

import parentConfig from '../../eslint.config.js';

export default [
    ...parentConfig,
    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        languageOptions: {
            parserOptions: { tsconfigRootDir: import.meta.dirname },
        },
        settings: {
            'import-x/resolver-next': [
                createTypeScriptImportResolver({
                    project: `${import.meta.dirname}/tsconfig.app.json`,
                }),
            ],
        },
    },
];
