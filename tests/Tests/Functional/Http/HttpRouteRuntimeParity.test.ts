/*
 * This file is part of the Sindri package.
 *
 * Copyright (c) 2016-present Melech Mizrachi
 *
 * Released under the MIT License. See LICENSE.md for details.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { ts } from 'ts-morph';

import { afterAll, describe, expect, it } from 'vitest';

import { ensureSymbolMetadata } from '@valkyrjaio/valkyrja/Http/Routing/Attribute/RouteAttributeMetadata.ts';
import { AttributeRouteCollector } from '@valkyrjaio/valkyrja/Http/Routing/Collector/AttributeRouteCollector.ts';

import { HttpRouteAttributeReader } from '../../../../src/Sindri/Ast/HttpRouteAttributeReader.ts';
import { AstHttpDataFileGenerator } from '../../../../src/Sindri/Generator/Ast/Http/AstHttpDataFileGenerator.ts';

import type { RouteContract } from '@valkyrjaio/valkyrja/Http/Routing/Data/Contract/RouteContract.ts';
import type { HttpRoutingData } from '@valkyrjaio/valkyrja/Http/Routing/Data/HttpRoutingData.ts';

/**
 * The generated routing data holds the routes that the framework collects at runtime.
 *
 * The test loads the generated file, so a value that the file names and does not import fails here.
 */

const fixtures = fileURLToPath(new URL('../../Fixtures', import.meta.url));
const controller = path.join(fixtures, 'HttpRuntime/RuntimeControllerFixture.ts');
const directory = fs.mkdtempSync(path.join(fixtures, 'generated-'));

afterAll(() => {
    fs.rmSync(directory, { recursive: true, force: true });
});

/** Compile the decorators, which the test runner cannot execute, and collect the routes. */
async function collect(): Promise<RouteContract[]> {
    const compiled = ts.transpileModule(fs.readFileSync(controller, 'utf-8'), {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
    }).outputText;
    const file = path.join(directory, 'RuntimeControllerFixture.mjs');
    fs.writeFileSync(file, compiled);

    // The compiled decorators hold metadata only when the symbol exists before the class does.
    ensureSymbolMetadata();

    const module = (await import(pathToFileURL(file).href)) as { RuntimeControllerFixture: new () => unknown };

    return new AttributeRouteCollector().getRoutes(module.RuntimeControllerFixture);
}

async function generate(): Promise<HttpRoutingData> {
    const result = new HttpRouteAttributeReader().readFile(controller);
    const generator = new AstHttpDataFileGenerator();
    generator.classImportMap = Object.fromEntries(
        Object.entries(result.importMap).map(([name, importPath]) => [name, path.relative(directory, importPath)]),
    );
    generator.generateFile(directory, 'AppHttpRoutingData', 'App.Data', result.routes, result.routeData);

    const file = path.join(directory, 'AppHttpRoutingData.ts');
    const module = (await import(pathToFileURL(file).href)) as { AppHttpRoutingData: new () => HttpRoutingData };

    return new module.AppHttpRoutingData();
}

function describeRoute(route: RouteContract): Record<string, unknown> {
    return {
        name: route.getName(),
        path: route.getPath(),
        requestMethods: [...route.getRequestMethods()].sort(),
        handler: route.getHandler(),
        routeMatched: route.getRouteMatchedMiddleware(),
        routeDispatched: route.getRouteDispatchedMiddleware(),
        throwableCaught: route.getThrowableCaughtMiddleware(),
        sendingResponse: route.getSendingResponseMiddleware(),
        responseSent: route.getResponseSentMiddleware(),
    };
}

const collected = new Map((await collect()).map((route) => [route.getName(), route]));
const generated = await generate();

describe('HttpRouteRuntimeParity', () => {
    it('holds the routes that the framework collects', () => {
        expect(Object.keys(generated.routes).sort()).toStrictEqual([...collected.keys()].sort());
    });

    it.each([...collected.keys()])('holds the route %s as the framework collects it', (name) => {
        const expected = collected.get(name) as RouteContract;

        expect(describeRoute((generated.routes[name] as () => RouteContract)())).toStrictEqual(describeRoute(expected));
    });

    it.each([...collected.values()].map((route) => [route.getName(), route] as const))(
        'indexes the route %s under each of its request methods',
        (name, route) => {
            const indexes = [generated.paths, generated.dynamicPaths];
            const methods = indexes.flatMap((index) =>
                Object.entries(index).flatMap(([method, paths]) => (Object.values(paths).includes(name) ? [method] : [])),
            );

            expect(methods.sort()).toStrictEqual([...route.getRequestMethods()].sort());
        },
    );
});
