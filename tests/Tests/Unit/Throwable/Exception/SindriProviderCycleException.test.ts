/*
 * This file is part of the Sindri package.
 *
 * Copyright (c) 2016-present Melech Mizrachi
 *
 * Released under the MIT License. See LICENSE.md for details.
 */

import { describe, expect, it } from 'vitest';

import { SindriInvalidArgumentException } from '../../../../../src/Sindri/Throwable/Exception/Abstract/SindriInvalidArgumentException.ts';
import { SindriProviderCycleException } from '../../../../../src/Sindri/Throwable/Exception/SindriProviderCycleException.ts';

describe('SindriProviderCycleException', () => {
    it('names the provider and the path without their directories, and the file', () => {
        const cause = new Error('cause');
        const exception = new SindriProviderCycleException('/app/A.ts', ['/app/A.ts', 'B'], '/app/B.ts', { cause });

        expect(exception).toBeInstanceOf(SindriInvalidArgumentException);
        expect(exception.name).toBe('SindriProviderCycleException');
        expect(exception.message).toBe(
            'Component provider `A` names itself through its dependencies: A -> B -> A. The provider list in `/app/B.ts` closes the cycle.',
        );
        expect(exception.cause).toBe(cause);
    });
});
