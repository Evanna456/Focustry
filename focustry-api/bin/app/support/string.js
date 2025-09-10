"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.htmlSpecialChars = htmlSpecialChars;
exports.randomString = randomString;
exports.secureRandomString = secureRandomString;
const { randomBytes } = require('node:crypto');
/**
 * @description Sanitize text by converting special characters to html entities.
 * @param text The text data that needs to be sanitize.
 * @example
 * let firstname = htmlSpecialChars(req.body.firstname);
 **/
function htmlSpecialChars(text) {
    let newText = text
        .toString()
        .replace('&', '&amp;')
        .replace('<', '&lt;')
        .replace('>', '&gt;')
        .replace('"', '&quot;')
        .replace("'", '&#039;');
    return newText;
}
/**
 * @description generate a random string of alphanumeric characters.
 * @param length the length or how many/long is the string.
 * @example
 * let firstname = randomString(32);
 **/
function randomString(length) {
    let result = '';
    let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let it = 0; it < length; it++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}
/**
 * @description generate a secure random string of alphanumeric characters.
 * @param length the length or how many/long is the string.
 * @example
 * let firstname = secureRandomString(32);
 **/
function secureRandomString(length) {
    const byteLength = Math.ceil(length / 2);
    let randomString = randomBytes(byteLength).toString('hex').slice(0, length);
    return randomString;
}
//# sourceMappingURL=string.js.map