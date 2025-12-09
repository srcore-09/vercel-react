function mergeAndSort(a, b) {
  var result = [];
  for (var i = 0; i < a.length; i++) {
    result.push(a[i]);
  }
  for (var i = 0; i < b.length; i++) {
    result.push(b[i]);
  }
  
  for (var i = 0; i < result.length - 1; i++) {
    for (var j = 0; j < result.length - i - 1; j++) {
      if (result[j] > result[j + 1]) {
        var temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }
  
  return result;
}

console.log(mergeAndSort([3, 1], [4, 2]));
console.log(mergeAndSort([], [5, 1]));

console.log('Exercise 10 zakonchen');
