/*
 * This file is part of the Sindri package.
 *
 * Copyright (c) 2016-present Melech Mizrachi
 *
 * Released under the MIT License. See LICENSE.md for details.
 */

import { Response } from '@valkyrjaio/valkyrja/Http/Message/Response/Response.ts';

export class RuntimeHandlerFixture {
    static handle(this: void): Response {
        return new Response();
    }
}
