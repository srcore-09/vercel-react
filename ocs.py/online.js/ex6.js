function getPositiveNumbers(numbers) {
	var result = [];
	for (var i = 0; i < numbers.length; i++) {
		if (numbers[i] > 0) {
			result.push(numbers[i]);
		}
	}
	return result;
}

console.log(getPositiveNumbers([-3, 0, 2, 5, -1])); 
console.log(getPositiveNumbers([-1, -2]));         

console.log('Exercise 06 zakonchen');

