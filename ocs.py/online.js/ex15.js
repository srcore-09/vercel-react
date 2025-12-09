function groupByParity(numbers) {
  var result = {
    even: [],
    odd: []
  };
  
  for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      result.even.push(numbers[i]);
    } else {
      result.odd.push(numbers[i]);
    }
  }
  
  return result;
}

console.log(groupByParity([1, 2, 3, 4, 5]));

console.log('Exercise 15 zakonchen');
