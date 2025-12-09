function rotateRight(arr, k) {
  if (arr.length === 0) {
    return arr;
  }
  
  k = k % arr.length;
  
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    var newIndex = (i + k) % arr.length;
    result[newIndex] = arr[i];
  }
  
  return result;
}

console.log(rotateRight([1, 2, 3, 4], 1));
console.log(rotateRight([1, 2, 3, 4], 2));
console.log(rotateRight([1, 2, 3], 0));

console.log('Exercise 8 zakonchen');
