/*
https://github.com/TehShrike/is-mergeable-object

Included for convinience only. All rights belongs to their authors and etc.
start of my code marked.

*/

let isMergeableObject = function isMergeableObject(value) {
    return isNonNullObject(value) && !isSpecial(value);
};

function isNonNullObject(value) {
    return !!value && typeof value === "object";
}

function isSpecial(value) {
    var stringValue = Object.prototype.toString.call(value);

    return (
        stringValue === "[object RegExp]" ||
        stringValue === "[object Date]" ||
        isReactElement(value)
    );
}

// see https://github.com/facebook/react/blob/b5ac963fb791d1298e7f396236383bc955f916c1/src/isomorphic/classic/element/ReactElement.js#L21-L25
var canUseSymbol = typeof Symbol === "function" && Symbol.for;
var REACT_ELEMENT_TYPE = canUseSymbol ? Symbol.for("react.element") : 0xeac7;

function isReactElement(value) {
    return value.$$typeof === REACT_ELEMENT_TYPE;
}

/*
https://github.com/KyleAMathews/deepmerge

The MIT License (MIT)

Copyright (c) 2012 Nicholas Fisher

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/

function emptyTarget(val) {
    return Array.isArray(val) ? [] : {};
}

function cloneUnlessOtherwiseSpecified(value, optionsArgument) {
    const clone = !optionsArgument || optionsArgument.clone !== false;

    return clone && isMergeableObject(value)
        ? deepmerge(emptyTarget(value), value, optionsArgument)
        : value;
}

function defaultArrayMerge(target, source, optionsArgument) {
    return target.concat(source).map(function (element) {
        return cloneUnlessOtherwiseSpecified(element, optionsArgument);
    });
}

function mergeObject(target, source, optionsArgument) {
    const destination = {};
    if (isMergeableObject(target)) {
        Object.keys(target).forEach(function (key) {
            destination[key] = cloneUnlessOtherwiseSpecified(
                target[key],
                optionsArgument
            );
        });
    }
    Object.keys(source).forEach(function (key) {
        if (!isMergeableObject(source[key]) || !target[key]) {
            destination[key] = cloneUnlessOtherwiseSpecified(
                source[key],
                optionsArgument
            );
        } else {
            destination[key] = deepmerge(
                target[key],
                source[key],
                optionsArgument
            );
        }
    });
    return destination;
}

function deepmerge(target, source, optionsArgument) {
    const sourceIsArray = Array.isArray(source);
    const targetIsArray = Array.isArray(target);
    const options = optionsArgument || {
        arrayMerge: defaultArrayMerge,
    };
    const sourceAndTargetTypesMatch = sourceIsArray === targetIsArray;

    if (!sourceAndTargetTypesMatch) {
        return cloneUnlessOtherwiseSpecified(source, optionsArgument);
    } else if (sourceIsArray) {
        const arrayMerge = options.arrayMerge || defaultArrayMerge;
        return arrayMerge(target, source, optionsArgument);
    } else {
        return mergeObject(target, source, optionsArgument);
    }
}

deepmerge.all = function deepmergeAll(array, optionsArgument) {
    if (!Array.isArray(array)) {
        throw new Error("first argument should be an array");
    }

    return array.reduce(function (prev, next) {
        return deepmerge(prev, next, optionsArgument);
    }, {});
};

/**
 * Перенесено дословно из common.js (фаза C рефакторинга) без изменений
 * логики. Исходные авторства и лицензии сохранены в шапке файла.
 */
export default deepmerge;
