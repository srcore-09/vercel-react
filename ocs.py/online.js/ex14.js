function flattenOnce(arr) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      for (var j = 0; j < arr[i].length; j++) {
        result.push(arr[i][j]);
      }
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}

console.log(flattenOnce([1, [2, 3], 4]));
console.log(flattenOnce([[1, 2], [3], 4]));
console.log(flattenOnce([1, 2, 3]));

console.log('Exercise 14 zakonchen');
