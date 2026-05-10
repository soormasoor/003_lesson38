"use strict";
// function chunk(arr, size) {
//   if (size === 0 || arr.length === 0) {
//     return [];
//   }

//   const result = [[]];

//   while (arr.length) {
//     const value = arr.shift();
//     const currchunk = result[result.length - 1];

//     if (currchunk.length === size) {
//       result.push([value]);
//     } else {
//       currchunk.push(value);
//     }
//   }
//   return result;
// }

function chunk(arr, size) {
  if (arr.length === 0 || size === 0) {
    return [];
  }

  return arr.reduce(
    (acc, _, i) => (i % size === 0 ? [...acc, arr.slice(i, i + size)] : acc),
    [],
  );
}

const arr = ["a", null, 12, 4, 5, 66, 7, 8, 8, 8];
console.log(chunk(arr, 3));
