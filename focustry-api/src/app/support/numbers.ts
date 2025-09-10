/**
 * @description generate a number from a specified range
 * @param min the minimum range of the number
 * @example max the maximum range of the number
 * let myNumber = randomNumber(1,10);
 **/

export function randomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * max + min);
}
