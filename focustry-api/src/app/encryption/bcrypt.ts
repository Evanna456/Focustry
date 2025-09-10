import bcrypt from 'bcrypt';

/**
 * @description Returns a hashed text from a given text.
 * @param text The text data that needs to be hashed.
 * @param customSaltRounds Determines the cost factor of the hash. The default is 10.
 *
 * @example
 * let hashedText = hash(text);
 * let hashedTextWithSaltRounds = hash(text, 5);
 **/

export function hash(text: string, customSaltRounds: number = null): string {
  let saltRounds = 10;
  if (customSaltRounds != null) {
    saltRounds = customSaltRounds;
  }
  let hashedText = bcrypt.hashSync(text, saltRounds);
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

export function confirmHash(text: string, hashedText: string): boolean {
  let isHashedSame = bcrypt.compareSync(text, hashedText);
  return isHashedSame;
}
