function isSortedAscending(numbers) {
  for (var i = 0; i < numbers.length - 1; i++) {
    if (numbers[i] > numbers[i + 1]) {
      return false;
    }
  }
  return true;
}

console.log(isSortedAscending([1, 2, 2, 3]));
console.log(isSortedAscending([3, 2, 1]));
console.log(isSortedAscending([]));

console.log('Exercise 12 zakonchen');
