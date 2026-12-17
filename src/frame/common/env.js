/**
 * Окружение времени выполнения для notCommon (фаза D рефакторинга).
 *
 * Значения вычисляются при обращении, а не при импорте: ранее ENV_TYPE
 * и TZ_OFFSET вычислялись один раз при загрузке модуля common.js,
 * а чтение window.NOT_ENV_TYPE на этапе импорта делало невозможным
 * импорт common.js вне браузера (например, в тестах node).
 */

let envTypeOverride = null;

/**
 * Разрешает ENV_TYPE: сначала переопределение (mute() или прямое
 * присваивание notCommon.ENV_TYPE), затем window.NOT_ENV_TYPE,
 * затем devEnv как значение по умолчанию.
 * @param {string} devEnv  значение по умолчанию (notCommon.DEV_ENV)
 * @return {string}        тип окружения
 */
export function getEnvType(devEnv) {
    // @ts-ignore
    return envTypeOverride ?? globalThis.window?.NOT_ENV_TYPE ?? devEnv;
}

/**
 * Устанавливает переопределение ENV_TYPE, перекрывающее
 * window.NOT_ENV_TYPE.
 * @param {string} value
 */
export function setEnvType(value) {
    envTypeOverride = value;
}

/**
 * Смещение часового пояса в часах (положительное к востоку от UTC).
 * Вычисляется при каждом обращении.
 * @return {number}
 */
export function getTzOffset() {
    return (new Date().getTimezoneOffset() / 60) * -1;
}