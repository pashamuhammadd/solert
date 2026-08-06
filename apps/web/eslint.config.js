// @ts-check
import { FlatCompat } from '@eslint/eslintrc';
import base from '../../eslint.config.js';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

export default [...base, ...compat.extends('next/core-web-vitals', 'next/typescript')];
