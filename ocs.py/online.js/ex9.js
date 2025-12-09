function secondLargest(numbers) {
  var largest = null;
  var second = null;
  
  for (var i = 0; i < numbers.length; i++) {
    var num = numbers[i];
    
    if (largest === null || num > largest) {
      second = largest;
      largest = num;
    } else if (num !== largest && (second === null || num > second)) {
      second = num;
    }
  }
  
  return second;
}

console.log(secondLargest([10, 5, 20]));
console.log(secondLargest([3, 3, 3]));
console.log(secondLargest([1]));

console.log('Exercise 9 zakonchen');
