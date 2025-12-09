function countEvens(numbers) {
	var count = 0;
	for (var i = 0; i < numbers.length; i++) {
		if (numbers[i] % 2 === 0) {
			count = count + 1;
		}
	}
	return count;
}

console.log(countEvens([1, 2, 3, 4, 6])); 
console.log(countEvens([1, 3, 5]));       

console.log('Exercise 03 zakonchen');

