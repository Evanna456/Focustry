"use strict";
/**
 * @description generate a number from a specified range
 * @param min the minimum range of the number
 * @example max the maximum range of the number
 * let myNumber = randomNumber(1,10);
 **/
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomNumber = randomNumber;
function randomNumber(min, max) {
    return Math.floor(Math.random() * max + min);
}
//# sourceMappingURL=numbers.js.map