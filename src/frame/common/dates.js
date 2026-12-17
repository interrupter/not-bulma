/**
 * Датовые утилиты.
 * Извлечено из common.js (фаза A рефакторинга notCommon).
 * Чистые функции без зависимостей и side effects.
 * Публичный API notCommon.* не изменён: common.js переназначает эти
 * функции как статические члены класса.
 */

/**
 * Добавляет ведущий ноль к однозначным числам
 * @param {number} n
 * @return {string|number}
 */
export function pad(n) {
    return n < 10 ? "0" + n : n;
}

/**
 * Возвращает сегодняшнюю дату без времени
 * @return {number} текущая дата с 00:00:00 в миллисекундах unix-time
 */
export function getTodayDate() {
    let t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
}

/**
 * Локальная ISO-строка даты и времени (без смещения TZ)
 * @param {Date} [date]
 * @return {string}
 */
export function localIsoDate(date) {
    date = date || new Date();
    let localIsoString =
        date.getFullYear() +
        "-" +
        pad(date.getMonth() + 1) +
        "-" +
        pad(date.getDate()) +
        "T" +
        pad(date.getHours()) +
        ":" +
        pad(date.getMinutes()) +
        ":" +
        pad(date.getSeconds());
    return localIsoString;
}

/**
 * Сегодняшняя дата в формате YYYY-MM-DD
 * @return {string}
 */
export function getToday() {
    let today = new Date();
    let date =
        today.getFullYear() +
        "-" +
        pad(today.getMonth() + 1) +
        "-" +
        pad(today.getDate());
    return date;
}