/*
 * This file is part of the Sindri package.
 *
 * Copyright (c) 2016-present Melech Mizrachi
 *
 * Released under the MIT License. See LICENSE.md for details.
 */

// The collector reads each stage from the prototype, and Sindri reads it from the `implements` clause.
import type { ResponseSentMiddlewareContract } from '@valkyrjaio/valkyrja/Http/Middleware/Contract/ResponseSentMiddlewareContract.ts';
import type { RouteMatchedMiddlewareContract } from '@valkyrjaio/valkyrja/Http/Middleware/Contract/RouteMatchedMiddlewareContract.ts';

export class RuntimeMiddlewareFixture implements RouteMatchedMiddlewareContract, ResponseSentMiddlewareContract {
    routeMatched(...args: Parameters<RouteMatchedMiddlewareContract['routeMatched']>) {
        return args[1];
    }

    responseSent(): void {}
}
