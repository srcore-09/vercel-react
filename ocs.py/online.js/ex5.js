function indexOfElement(arr, value) {
	for (var i = 0; i < arr.length; i++) {
		if (arr[i] === value) {
			return i;
		}
	}
	return -1;
}

console.log(indexOfElement(["a", "b", "c"], "b")); 
console.log(indexOfElement([10, 20, 30], 5));           

console.log('Exercise 05 zakonchen');

