/*
 * This file is part of the Sindri package.
 *
 * Copyright (c) 2016-present Melech Mizrachi
 *
 * Released under the MIT License. See LICENSE.md for details.
 */

import { basename } from 'path';

import { SindriInvalidArgumentException } from './Abstract/SindriInvalidArgumentException.ts';

export class SindriProviderCycleException extends SindriInvalidArgumentException {
    constructor(provider: string, path: readonly string[], file: string, options?: ErrorOptions) {
        const name = basename(provider, '.ts');
        const chain = [...path.map((step) => basename(step, '.ts')), name].join(' -> ');

        super(
            `Component provider \`${name}\` names itself through its dependencies: ${chain}. The provider list in \`${file}\` closes the cycle.`,
            options,
        );
        this.name = 'SindriProviderCycleException';
    }
}
