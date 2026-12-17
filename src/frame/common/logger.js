/**
 * Логгирование notCommon.
 * Извлечено из common.js (фаза B рефакторинга notCommon).
 *
 * Фабрика createLogging(nc) возвращает объект с методами логгирования,
 * связанными с владельцем (классом notCommon). Владелец доступен через
 * ссылку nc, поэтому динамические изменения nc.LOG / nc.ENV_TYPE /
 * nc.backlog учитываются во время вызова — как и в исходной реализации.
 *
 * Публичный API notCommon.* не изменён: common.js добавляет методы
 * фабрики в класс через Object.assign сразу после определения класса.
 */

/**
 * Создаёт набор методов логгирования для владельца-класс nc.
 * @param {object} nc владелец (класс notCommon)
 * @return {object} методы логгирования
 */
export function createLogging(nc) {
    function backlogAdd(msg, type = "log") {
        if (nc.get("backlog") === true) {
            nc.backlog.push({ msg, type });
        }
    }

    function dumpBacklog() {
        while (nc.backlog.length) {
            let row = nc.backlog.shift();
            window[nc.LOG][row.type](...row.msg);
        }
    }

    function logMsg() {
        let now = nc.localIsoDate();
        // eslint-disable-next-line no-console
        window[nc.LOG].log(`[${now}]: `, ...arguments);
        nc.backlogAdd([`[${now}]: `, ...arguments], "log");
    }

    function log() {
        nc.logMsg(...arguments);
    }

    //Генерация метода вывода сообщений в консоль с указанием префикса.
    function genLogMsg(prefix) {
        return function () {
            //not arrow bc of arguments special var is not available in arrow functions
            let now = nc.localIsoDate();
            // eslint-disable-next-line no-console
            window[nc.LOG].log(`[${now}]: ${prefix}::`, ...arguments);
            nc.backlogAdd([`[${now}]: ${prefix}::`, ...arguments], "log");
        };
    }

    function createLogger(prefix) {
        return {
            log: nc.genLogMsg(prefix),
            error: nc.genLogError(prefix),
            debug: nc.genLogDebug(prefix),
            report: nc.report,
        };
    }

    /**
     * Определяет является ли окружение окружением разработки
     * @returns  {boolean} true если это запущено в окружении разработки
     **/
    function isDev() {
        return nc.ENV_TYPE === nc.DEV_ENV;
    }

    function debug() {
        if (nc.isDev()) {
            return nc.logMsg(...arguments);
        } else {
            return nc.NOOP;
        }
    }

    function genLogDebug(prefix) {
        if (nc.isDev()) {
            return nc.genLogMsg(prefix);
        } else {
            return nc.NOOP;
        }
    }

    //Функция вывода сообщения об ошибке
    function logError() {
        let now = nc.localIsoDate();
        // eslint-disable-next-line no-console
        window[nc.LOG].error(`[${now}]: `, ...arguments);
        nc.backlogAdd([`[${now}]: `, ...arguments], "error");
    }

    function error() {
        nc.logError(...arguments);
    }

    function genLogError(prefix) {
        return function () {
            //do not change to arrow function, bc of arguments
            let now = nc.localIsoDate();
            // eslint-disable-next-line no-console
            window[nc.LOG].error(`[${now}]: ${prefix}::`, ...arguments);
            nc.backlogAdd([`[${now}]: ${prefix}::`, ...arguments], "error");
        };
    }

    function report(e) {
        if (nc.getApp()) {
            let reporter = nc.getApp().getService("nsErrorReporter");
            if (reporter) {
                reporter.report(e).catch(nc.error);
            }
        } else {
            if (!nc.get("production")) {
                nc.error(...arguments);
            }
        }
    }

    /**
     * Выводит трассировку стека (console.trace), если не production.
     * Исправлен скрытый баг: исходная реализация вызывала сама себя
     * (notCommon.trace(...arguments)), что приводило к бесконечной
     * рекурсии и RangeError при любом вызове вне production.
     */
    function trace() {
        if (!nc.get("production")) {
            // eslint-disable-next-line no-console
            window[nc.LOG].trace(...arguments);
        }
    }

    return {
        backlog: [],
        backlogAdd,
        dumpBacklog,
        logMsg,
        log,
        createLogger,
        genLogMsg,
        isDev,
        debug,
        genLogDebug,
        error,
        logError,
        genLogError,
        report,
        trace,
    };
}