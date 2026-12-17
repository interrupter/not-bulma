/**
 * Строковые утилиты.
 * Извлечено из common.js (фаза A рефакторинга notCommon).
 * Чистые функции без зависимостей и side effects.
 * Публичный API notCommon.* не изменён: common.js переназначает эти
 * функции как статические члены класса.
 */

/**
 * Убирает ведущий и/или завершающий слэш строки
 * @param {string} str
 * @return {string}
 */
export function trimBackslash(str) {
    if (str.indexOf("/") === 0) {
        str = str.substring(1);
    }
    if (str[str.length - 1] === "/") {
        str = str.substring(0, str.length - 1);
    }
    return str;
}

/**
 * Делает первую букву строки заглавной
 * @param {string} name
 * @return {string}
 */
export function capitalizeFirstLetter(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
}

/**
 * Делает первую букву строки строчной
 * @param {string} string
 * @return {string}
 */
export function lowerFirstLetter(string) {
    return string.charAt(0).toLowerCase() + string.slice(1);
}

/**
 * Обрезает строку до MAX_TITLE_LENGTH символов с постфиксом
 * @param {string} str
 * @param {number} [MAX_TITLE_LENGTH=50]
 * @param {string} [POST_FIX="..."]
 * @return {string}
 */
export function strLengthCap(str, MAX_TITLE_LENGTH = 50, POST_FIX = "...") {
    if (typeof str === "string" && str.length > MAX_TITLE_LENGTH) {
        return str.substr(0, MAX_TITLE_LENGTH) + POST_FIX;
    } else {
        return str;
    }
}

/**
 * Экранирует HTML-спецсимволы
 * @param {string} unsafe
 * @return {string}
 */
export function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}