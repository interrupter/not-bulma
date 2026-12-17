/**
 * Сетевые вспомогательные функции для notCommon (фаза D рефакторинга).
 * Перенесены из common.js без изменений логики; navigate принимает
 * ссылку на владельца (notCommon) первым аргументом, так как обращается
 * к getApp() во время вызова.
 */

/**
 * Загружает URL и разбирает ответ как JSON.
 * @param {string} url
 * @return {Promise<any>}
 */
export function getJSON(url) {
    return fetch(url).then((response) => response.json());
}

/**
 * Promise, разрешающийся по истечении заданного числа секунд.
 * @param {number} sec  длительность в секундах
 * @return {Promise}
 */
export function wait(sec) {
    return new Promise((res) => {
        setTimeout(res, sec * 1000);
    });
}

/**
 * Перенаправляет маршрутизатор приложения на URL (если приложение есть).
 * @param {object} nc   владелец с методом getApp() (notCommon)
 * @param {string} url
 */
export function navigate(nc, url) {
    nc.getApp() && nc.getApp().getWorking("router").navigate(url);
}