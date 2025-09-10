"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hash = hash;
exports.confirmHash = confirmHash;
const bcrypt_1 = __importDefault(require("bcrypt"));
/**
 * @description Returns a hashed text from a given text.
 * @param text The text data that needs to be hashed.
 * @param customSaltRounds Determines the cost factor of the hash. The default is 10.
 *
 * @example
 * let hashedText = hash(text);
 * let hashedTextWithSaltRounds = hash(text, 5);
 **/
function hash(text, customSaltRounds = null) {
    let saltRounds = 10;
    if (customSaltRounds != null) {
        saltRounds = customSaltRounds;
    }
    let hashedText = bcrypt_1.default.hashSync(text, saltRounds);
    return hashedText;
}
/**
 * @description Returns true if the text is comparable to the hashed version.
 * @param text The unhashed version of the text
 * @param hashedText The hashed version of the text.
 *
 * @example
 * if(confirmHash(data.password, user[0].password) == true){
 *   console.log('user authenticated');
 * }
 *
 **/
function confirmHash(text, hashedText) {
    let isHashedSame = bcrypt_1.default.compareSync(text, hashedText);
    return isHashedSame;
}
//# sourceMappingURL=bcrypt.js.map