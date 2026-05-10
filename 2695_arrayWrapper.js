"use strict";
function isInteger(n) {
  return typeof n === "number" && n % 1 === 0;
}

class ArrayWrapper extends Array {
  constructor(arr) {
    super();
    for (let i = 0; i < arr.length; i++) {
      if (!isInteger(arr[i])) {
        throw new TypeError("Array must only contain integers");
      }
      this[i] = arr[i];
    }
  }

  valueOf() {
    return this.reduce((sum, curr) => sum + curr, 0);
  }

  toString() {
    return `[${super.toString()}]`;
  }
}
