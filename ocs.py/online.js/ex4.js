function reverseArray(arr) {
  var result = [];
  for (var i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

console.log(reverseArray([1, 2, 3]));      
console.log(reverseArray(["a", "b"]));   

console.log('Exercise 04 zakonchen');
