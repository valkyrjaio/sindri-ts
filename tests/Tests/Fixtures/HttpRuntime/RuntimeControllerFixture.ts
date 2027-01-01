/*
 * This file is part of the Sindri package.
 *
 * Copyright (c) 2016-present Melech Mizrachi
 *
 * Released under the MIT License. See LICENSE.md for details.
 */

// A `../HttpRuntime/` specifier resolves from this directory and from the sibling directory that holds the compiled copy.
import { RequestMethod as RequestMethodEnum } from '@valkyrjaio/valkyrja/Http/Message/Enum/RequestMethod.ts';
import { DynamicRoute } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/DynamicRoute.ts';
import { Route } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route.ts';
import { Middleware } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/Middleware.ts';
import { Name } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/Name.ts';
import { Path } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/Path.ts';
import { RequestMethod } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod.ts';
import { Any } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Any.ts';
import { Connect } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Connect.ts';
import { Delete } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Delete.ts';
import { Get } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Get.ts';
import { Head } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Head.ts';
import { Options } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Options.ts';
import { Patch, Patch as AddPatch } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Patch.ts';
import { Post } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Post.ts';
import { Put } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Put.ts';
import { Trace } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/Route/RequestMethod/Trace.ts';

import { RuntimeHandlerFixture } from '../HttpRuntime/RuntimeHandlerFixture.ts';
import { RuntimeMiddlewareFixture } from '../HttpRuntime/RuntimeMiddlewareFixture.ts';

@Path('/runtime')
@Name('runtime')
export class RuntimeControllerFixture {
    @Route({ path: '/plain', name: 'plain', handler: [() => RuntimeHandlerFixture, 'handle'] })
    plain() {}

    @Route({ path: '/any', name: 'any', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Any()
    any() {}

    @Route({ path: '/connect', name: 'connect', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Connect()
    connect() {}

    @Route({ path: '/delete', name: 'delete', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Delete()
    delete() {}

    @Route({ path: '/get', name: 'get', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Get()
    get() {}

    @Route({ path: '/head', name: 'head', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Head()
    head() {}

    @Route({ path: '/options', name: 'options', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Options()
    options() {}

    @Route({ path: '/patch', name: 'patch', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Patch()
    patch() {}

    @Route({ path: '/post', name: 'post', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Post()
    post() {}

    @Route({ path: '/put', name: 'put', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Put()
    put() {}

    @Route({ path: '/trace', name: 'trace', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Trace()
    trace() {}

    @Route({ path: '/requestMethod', name: 'requestMethod', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @RequestMethod(RequestMethodEnum.PUT, RequestMethodEnum.PATCH)
    requestMethod() {}

    @Route({ path: '/twoDecorators', name: 'twoDecorators', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Post()
    @Put()
    twoDecorators() {}

    @Route({ path: '/optionOnly', name: 'optionOnly', handler: [() => RuntimeHandlerFixture, 'handle'], requestMethods: [RequestMethodEnum.DELETE] })
    optionOnly() {}

    @Route({ path: '/optionAndDecorator', name: 'optionAndDecorator', handler: [() => RuntimeHandlerFixture, 'handle'], requestMethods: [RequestMethodEnum.PUT] })
    @Post()
    optionAndDecorator() {}

    @Route({ path: '/repeatedMethod', name: 'repeatedMethod', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Get()
    repeatedMethod() {}

    @Route({ path: '/pathAndName', name: 'pathAndName', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Path('/suffix')
    @Name('suffix')
    pathAndName() {}

    @DynamicRoute({ path: '/dynamic/{id}', name: 'dynamic', handler: [() => RuntimeHandlerFixture, 'handle'], parameters: [{ name: 'id', regex: '[0-9]+' }] })
    @Post()
    dynamic() {}

    @Route({ path: '/middleware', name: 'middleware', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @Middleware(() => RuntimeMiddlewareFixture)
    middleware() {}

    @Route({ path: '/middlewareOption', name: 'middlewareOption', handler: [() => RuntimeHandlerFixture, 'handle'], middleware: [() => RuntimeMiddlewareFixture] })
    middlewareOption() {}

    @Route({
        path: '/anyOption',
        name: 'anyOption',
        handler: [() => RuntimeHandlerFixture, 'handle'],
        requestMethods: [RequestMethodEnum.ANY],
    })
    anyOption() {}

    @Route({ path: '/anyArgument', name: 'anyArgument', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @RequestMethod(RequestMethodEnum.ANY)
    anyArgument() {}

    @Route({ path: '/aliased', name: 'aliased', handler: [() => RuntimeHandlerFixture, 'handle'] })
    @AddPatch()
    aliased() {}
}
