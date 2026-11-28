import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import prettier from 'eslint-config-prettier/flat';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { importX } from 'eslint-plugin-import-x';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
    {
        ignores: [
            '**/dist/**',
            '**/dist-ssr/**',
            '**/coverage/**',
            '.husky/_/**',
        ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        languageOptions: {
            parserOptions: { tsconfigRootDir: import.meta.dirname },
        },
        plugins: { 'import-x': importX },
        settings: {
            'import-x/resolver-next': [
                createTypeScriptImportResolver({
                    project: `${import.meta.dirname}/tsconfig.app.json`,
                }),
            ],
        },
        rules: {
            'import-x/order': [
                'warn',
                {
                    'newlines-between': 'always',
                    alphabetize: { order: 'asc', caseInsensitive: true },
                },
            ],
            'no-console': 'warn',
        },
    },
    {
        files: ['src/**/*.{js,jsx,ts,tsx}'],
        languageOptions: { globals: globals.browser },
        plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
        rules: {
            ...reactHooks.configs.recommended.rules,
            'react-refresh/only-export-components': [
                'warn',
                { allowConstantExport: true },
            ],
        },
    },
    {
        files: ['eslint.config.js', 'vite.config.ts', 'vitest.config.ts'],
        languageOptions: { globals: globals.node },
    },
    prettier,
    {
        files: ['**/*.{jsx,tsx}'],
        plugins: { '@stylistic': stylistic },
        rules: {
            '@stylistic/jsx-self-closing-comp': [
                'warn',
                { component: true, html: true },
            ],
        },
    },
];
