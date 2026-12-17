/**
 * Логика впитывания (absorb) модулей фреймворка — фаза D рефакторинга.
 * Перенесена из common.js без изменений логики; вызовы логгирования
 * идут через ссылку на владельца nc (notCommon), полученную фабрикой.
 */

/**
 * Создаёт absorb-функции, связные с владельцем (notCommon).
 * @param {object} nc  владелец (notCommon)
 * @return {object}    набор absorb-функций
 */
export function createAbsorb(nc) {
    function absorbModule() {
        let defaultConf, //app options
            mod, //module options
            targets = {}; //various collections
        if (arguments.length == 1) {
            targets = { ...arguments[0] };
            if (Object.hasOwnProperty.call(arguments[0], "defaultConf")) {
                defaultConf = arguments[0].defaultConf;
                delete targets.defaultConf;
            }
            if (Object.hasOwnProperty.call(arguments[0], "mod")) {
                mod = arguments[0].mod;
                delete targets.mod;
            }
        } else {
            nc.log(
                "WARNING: absorbModule format obsoleted, use object {defaultConf, mod, services, uis, wsc, etc}"
            );
            defaultConf = arguments[0];
            mod = arguments[1];
            if (arguments.length > 2) {
                targets.services = arguments[2];
            }
            if (arguments.length > 3) {
                targets.uis = arguments[3];
            }
            if (arguments.length > 4) {
                targets.wcs = arguments[4];
            }
        }
        for (let prop in mod) {
            //add manifest to other
            if (prop === "manifest") {
                defaultConf = nc.extendAppConfig(
                    defaultConf,
                    mod.manifest
                );
                continue;
            }
            if (typeof nc.get(`absorb.${prop}`) === "function") {
                // @ts-ignore
                if (!Object.hasOwn(targets, prop)) {
                    targets[prop] = {};
                    nc.log(
                        `WARNING: no accamulator object provided for '${prop}' collection`
                    );
                }
                nc.get(`absorb.${prop}`)(targets[prop], mod[prop]);
            } else if (prop.indexOf("nc") === 0) {
                // @ts-ignore
                if (!Object.hasOwn(defaultConf, "controllers")) {
                    defaultConf.controllers = {};
                }
                defaultConf.controllers[prop] = mod[prop];
            } else {
                //in case of some other stuff presented, isolating it in special var
                // @ts-ignore
                if (!Object.hasOwn(window, "notEnv")) {
                    // @ts-ignore
                    window.notEnv = {};
                }
                // @ts-ignore
                window.notEnv[prop] = mod[prop];
            }
        }
        return defaultConf;
    }

    function absorbServices(target, src) {
        if (target) {
            for (let serv in src) {
                // @ts-ignore
                if (Object.hasOwn(target, serv)) {
                    nc.logError(`services property duplication ${serv}`);
                }
                target[serv] = src[serv];
            }
        }
    }

    function extendWSClient(wcs, wscName, wscOptions) {
        // @ts-ignore
        if (!Object.hasOwn(wcs, wscName)) {
            wcs[wscName] = {
                connection: {},
                router: {
                    routes: {},
                },
                messenger: {},
            };
        }
        let target = wcs[wscName];
        // @ts-ignore
        if (Object.hasOwn(wscOptions, "router")) {
            // @ts-ignore
            if (Object.hasOwn(wscOptions.router, "routes")) {
                for (let routeType in wscOptions.router.routes) {
                    // @ts-ignore
                    if (!Object.hasOwn(target.router.routes, routeType)) {
                        target.router.routes[routeType] = {};
                    }
                    Object.assign(target.router.routes[routeType], {
                        ...wscOptions.router.routes[routeType],
                    });
                }
            }
        }
        // @ts-ignore
        if (Object.hasOwn(wscOptions, "messenger")) {
            Object.assign(target.messenger, { ...wscOptions.messenger });
        }
        // @ts-ignore
        if (Object.hasOwn(wscOptions, "connection")) {
            Object.assign(target.connection, { ...wscOptions.connection });
        }
        for (let t of ["name", "getToken", "logger", "identity", "credentials"]) {
            // @ts-ignore
            if (Object.hasOwn(wscOptions, t)) {
                target[t] = wscOptions[t];
            }
        }
    }

    function absorbWSC(target, src) {
        if (target) {
            for (let wsClientName in src) {
                extendWSClient(target, wsClientName, src[wsClientName]);
            }
        }
    }

    function absorbUIs(target, src) {
        if (target) {
            for (let ui in src) {
                // @ts-ignore
                if (Object.hasOwn(target, ui)) {
                    nc.logError(`uis property duplication ${ui}`);
                }
                target[ui] = src[ui];
            }
        }
    }

    function absorbFields(target, src) {
        if (target) {
            for (let ui in src) {
                // @ts-ignore
                if (Object.hasOwn(target, ui)) {
                    nc.logError(`fields property duplication ${ui}`);
                }
                target[ui] = src[ui];
            }
        }
    }

    return {
        absorbModule,
        absorbServices,
        extendWSClient,
        absorbWSC,
        absorbUIs,
        absorbFields,
    };
}
