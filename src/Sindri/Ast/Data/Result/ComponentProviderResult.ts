/*
 * This file is part of the Sindri package.
 *
 * Copyright (c) 2016-present Melech Mizrachi
 *
 * Released under the MIT License. See LICENSE.md for details.
 */

export class ComponentProviderResult {
    constructor(
        readonly componentProviders: readonly string[] = [],
        readonly serviceProviders: readonly string[] = [],
        readonly listenerProviders: readonly string[] = [],
        readonly cliRouteProviders: readonly string[] = [],
        readonly httpRouteProviders: readonly string[] = [],
    ) {}

    merge(other: ComponentProviderResult): ComponentProviderResult {
        return new ComponentProviderResult(
            [...this.componentProviders, ...other.componentProviders],
            [...this.serviceProviders, ...other.serviceProviders],
            [...this.listenerProviders, ...other.listenerProviders],
            [...this.cliRouteProviders, ...other.cliRouteProviders],
            [...this.httpRouteProviders, ...other.httpRouteProviders],
        );
    }
}
