// @ts-ignore
import notPath from "not-path";
import {
    capitalizeFirstLetter,
    escapeHtml,
    lowerFirstLetter,
    strLengthCap,
    trimBackslash,
} from "./common/strings.js";
import { getToday, getTodayDate, localIsoDate, pad } from "./common/dates.js";
import { createLogging } from "./common/logger.js";

import deepmerge from "./common/deepmerge.js";
import { getEnvType, getTzOffset, setEnvType } from "./common/env.js";
import {
    getJSON,
    navigate as navigateUrl,
    wait,
} from "./common/net.js";
import { createAbsorb } from "./common/absorb.js";

/**
 *  Collection of common functions
 *  @class
 */
class notCommon {
    /**
     *  @static {Object} [MANAGER=null]  application manager, in some cases used to control initialization routine
     */
    static MANAGER = null;
    /**
     *  @static {string} [LOG="console"]  logger, window[LOG]
     */
    static LOG = "console";
    /**
     *  @static {function} deepMerge  function to perform deep merges of objects
     */
    static deepMerge = deepmerge;

    /**
     *  @static {function} isError  function to perform object test, if it's an error object or not
     * @param   {object}    e   object to test
     */
    static isError(e) {
        return (
            e instanceof Error ||
            // @ts-ignore
            (Object.hasOwn(e, "status") && e.status === "error")
        );
    }

    /**
     *  Смещение часового пояса в часах; вычисляется при обращении,
     *  а не при импорте модуля (фаза D).
     *  @return {number}
     */
    static get TZ_OFFSET() {
        return getTzOffset();
    }
    static DEV_ENV = "production";
    /**
     *  Тип окружения: переопределение ?? window.NOT_ENV_TYPE ?? DEV_ENV.
     *  Вычисляется при обращении, а не при импорте модуля (фаза D).
     *  Присваивание устанавливает переопределение (используется mute()).
     */
    static get ENV_TYPE() {
        return getEnvType(notCommon.DEV_ENV);
    }
    static set ENV_TYPE(value) {
        setEnvType(value);
    }
    static NOOP = () => {};

    static mute() {
        notCommon.ENV_TYPE = "production";
    }

    static pad = pad;
    /**
     *  Returns today Date object without hours, minutes, seconds
     *  @return {number}  current date with 00:00:00 in ms of unix time
     */
    static getTodayDate = getTodayDate;

    /**
     *  Returns true if object has field of name
     *   @param   {object}    obj    some object
     *  @param  {string}    name  field name
     *  @return {boolean}          if object contains field with name
     **/
    static objHas(obj, name) {
        // @ts-ignore
        return Object.hasOwn(obj, name);
    }

    /**
     * Copies object to secure it from changes
     * @param {object}   obj     original object
     * @return {object}          copy of object
     **/
    static copyObj(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    /**
     * Copies object to secure it from changes
     * @param {object}   obj     original object
     * @return {object}          copy of object
     **/
    static partCopyObj(obj, list) {
        let partObj = Object.keys(obj).reduce((prev, curr) => {
            if (list.includes(curr)) {
                prev[curr] = obj[curr];
            }
            return prev;
        }, {});
        return JSON.parse(JSON.stringify(partObj));
    }

    static compareTwoArrays(a, b) {
        return (
            a.length === b.length &&
            a.every((element, index) => element === b[index])
        );
    }

    /**
     * Test argument type to be 'function'
     * @param {any}  func    possible function
     * @return {boolean}     if this is a function
     **/
    static isFunc(func) {
        return typeof func === "function";
    }

    /**
     * Returns true if argument is Async function
     * @param {function} func  to test
     * @return {boolean}       if this function is constructed as AsyncFunction
     **/
    static isAsync(func) {
        return func.constructor.name === "AsyncFunction";
    }

    /**
     *  Executes method of object in appropriate way inside Promise
     * @param {object}   obj     original object
     * @param {string}   name    method name to execute
     * @param {Array}     params  array of params
     * @return {Promise}          results of method execution
     **/
    static async executeObjectFunction(obj, name, params) {
        if (obj) {
            // @ts-ignore
            const proc = notPath.get(":" + name, obj);
            if (notCommon.isFunc(proc)) {
                if (notCommon.isAsync(proc)) {
                    return await proc(...params);
                } else {
                    return proc(...params);
                }
            }
        }
    }

    /**
     *  Executes method of object in apropriate way inside Promise
     * @param {Object}   from     original object
     * @param {Object}   to    method name to execute
     * @param {Array}     list  array of params
     * @return {undefined}          results of method execution
     **/
    static mapBind(from, to, list) {
        list.forEach((item) => {
            if (typeof from[item] === "function") {
                to[item] = from[item].bind(from);
            }
        });
    }

    static isClass(fn) {
        return /^\s*class/.test(fn.toString());
    }

    static detectType(testie) {
        if (typeof testie !== "function") {
            return typeof testie;
        } else {
            if (notCommon.isClass(testie)) {
                return "class";
            } else {
                return "function";
            }
        }
    }

    //Проверка является ли переменная массивом
    static isArray(data) {
        return typeof data == "object" && data instanceof Array;
    }

    static localIsoDate = localIsoDate;

    static getToday = getToday;

    static trimBackslash = trimBackslash;

    /**
     *  Builds URL with structure like prefix/module/model/id/action
     * If some part absent or set to false it will be excluded from result
     *  @param {object} urlParts
     *  @param {string} [urlParts.prefix='']
     *  @param {string} [urlParts.module='']
     *  @param {string} [urlParts.model='']
     *  @param {string} [urlParts.id='']
     *  @param {string} [urlParts.action='']
     *  @return {string}  url path
     */
    static buildURL(
        { prefix, module, model, id, action } = {
            prefix: "",
            module: "",
            model: "",
            id: "",
            action: "",
        }
    ) {
        let url = ["/"];
        if (prefix) {
            url.push(encodeURIComponent(notCommon.trimBackslash(prefix)));
        }
        if (module) {
            url.push(encodeURIComponent(notCommon.trimBackslash(module)));
        }
        if (model) {
            url.push(encodeURIComponent(notCommon.trimBackslash(model)));
        }
        if (id) {
            url.push(encodeURIComponent(notCommon.trimBackslash(id)));
        }
        if (action) {
            url.push(encodeURIComponent(notCommon.trimBackslash(action)));
        }
        url = url.filter((el) => el !== "");
        return url.join("/").replace(/\/\//g, "/");
    }

    static capitalizeFirstLetter = capitalizeFirstLetter;

    static lowerFirstLetter = lowerFirstLetter;

    static strLengthCap = strLengthCap;

    static escapeHtml = escapeHtml;

    static startApp(starter) {
        document.addEventListener("DOMContentLoaded", starter);
    }

    static getApp() {
        return notCommon.get("app");
    }

    static extendAppConfig(conf, conf2) {
        return notCommon.deepMerge(conf, conf2);
    }

    static defineIfNotExists(obj, key, defaultValue) {
        // @ts-ignore
        if (!Object.hasOwn(obj, key)) {
            obj[key] = defaultValue;
        }
    }

    static registry = {};

    static register(key, val) {
        notCommon.registry[key] = val;
    }

    static get(key) {
        // @ts-ignore
        return Object.hasOwn(notCommon.registry, key)
            ? notCommon.registry[key]
            : null;
    }

    /**
     * Moves item inside array from old_index to new_index
     * @static
     * @param {Array<any>} array
     * @param {number} old_index
     * @param {number} new_index
     * @memberof notCommon
     */
    static moveItem(array, old_index, new_index) {
        const inRange = (num) => num < array.length && num > -1;
        if (inRange(new_index) && inRange(old_index)) {
            array.splice(new_index, 0, array.splice(old_index, 1)[0]);
        }
    }

    static stripProxy(obj) {
        if (typeof obj !== "undefined" && obj !== null) {
            if (obj.isProxy) {
                if (Array.isArray(obj)) {
                    obj = Array.from(obj);
                } else {
                    obj = Object.assign({}, obj);
                }
                for (let t in obj) {
                    // @ts-ignore
                    if (Object.hasOwn(obj, t)) {
                        obj[t] = notCommon.stripProxy(obj[t]);
                    }
                }
            }
        }
        return obj;
    }

    static pipe(data /* feed data */, funcs /* functions array */) {
        let result;
        for (let func of funcs) {
            result = func(result || data);
        }
        return result;
    }

    /**
     *
     *
     * @static
     * @param {string} type
     * @return {object}
     * @memberof notCommon
     */
    static getAPI(type) {
        return notCommon.getManager()?.getAPI(type) ?? null;
    }

    static setManager(v) {
        notCommon.MANAGER = v;
    }

    /**
     *
     *
     * @static
     * @return {object}
     * @memberof notCommon
     */
    static getManager() {
        return notCommon.MANAGER;
    }

    static getJSON = getJSON;

    static wait = wait;

    static registerWidgetEvents(events) {
        if (notCommon.getApp()) {
            Object.keys(events).forEach((eventName) => {
                notCommon.getApp().on(eventName, events[eventName]);
            });
        }
    }

    static navigate(url) {
        navigateUrl(notCommon, url);
    }

    static select(variantsSet, value, def) {
        if (
            variantsSet &&
            typeof variantsSet == "object" &&
            notCommon.objHas(variantsSet, value) &&
            typeof variantsSet[value] !== "undefined" &&
            variantsSet[value] !== null
        ) {
            return variantsSet[value];
        } else {
            return def;
        }
    }
}

//Логгирование вынесено в common/logger.js (фаза B); методы добавляются
//в класс здесь, до любых runtime-вызовов (в т.ч. register ниже).
Object.assign(notCommon, createLogging(notCommon));

// Absorb-функции вынесены в common/absorb.js (фаза D); связываются
// с владельцем через фабрику и регистрируются под теми же ключами.
const absorb = createAbsorb(notCommon);

notCommon.absorbModule = absorb.absorbModule;
notCommon.register("absorb.wsc", absorb.absorbWSC);
notCommon.register("absorb.services", absorb.absorbServices);
notCommon.register("absorb.uis", absorb.absorbUIs);
notCommon.register("absorb.fields", absorb.absorbFields);

export default notCommon;
